import { Suspense, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useCabinetStore } from '../store/cabinet-store';
import { listenToBrowserEvent } from '../store/platform-boundary';
import { HelpButton } from './OnboardingOverlay';
import { TemplatePicker } from '../features/configurator/TemplatePicker';
import { ProjectManagerModal } from '../features/workspace/ProjectManagerModal';
import { SUPPORTED_LANGUAGES, RTL_LANGS, loadLocale, type SupportedLang } from '../i18n/index';
import { APP_TABS, dispatchCommandAction, formatShortcut, getCommand, type CommandId } from './command-registry';
import {
  APP_COMMAND_DEFINITIONS,
  createAppCommand,
  registerCommands,
  unregisterCommand,
} from '../utils/command-palette';
import { applyCabinetTemplate, TEMPLATES } from '../features/configurator/apply-template';
import { transitionTab } from './transition-tab';
import {
  IconSun,
  IconMoon,
  IconUndo,
  IconRedo,
  IconLink,
  IconContrast,
  IconLayers,
  IconFolder,
  IconSearch,
  IconKeyboard,
} from '../ui/Icons';
import { TAB_ICONS } from './tab-icons';
import { IconButton } from '../ui/IconButton';
import { TOOLBAR_ICON_BUTTON } from '../ui/control-classes';
import { MarketplacePanel } from './header-marketplace';
import { preloadMarketplacePanel, preloadTab } from './header-preload';
import { HeaderMobileControls } from './HeaderMobileControls';

const ICON_BUTTON = TOOLBAR_ICON_BUTTON;

const GROUP_DIVIDER = 'mx-1 h-5 w-px shrink-0 bg-white/15';

export function Header() {
  const { t, i18n } = useTranslation();
  const { activeTab, setActiveTab, darkMode, highContrastMode, units, canUndo, canRedo } = useCabinetStore();
  const lang = i18n.language;
  const [showTemplates, setShowTemplates] = useState(false);
  const [showProjects, setShowProjects] = useState(false);
  const [showMarketplace, setShowMarketplace] = useState(false);
  const tabListRef = useRef<HTMLDivElement>(null);
  const commandLabel = (id: CommandId) => {
    const command = getCommand(id);
    return command ? t(command.labelKey) : '';
  };
  const runCommand = (id: CommandId) => {
    const command = getCommand(id);
    command?.handler({ run: dispatchCommandAction, setActiveTab });
  };
  const commandTitle = (id: CommandId) => {
    const command = getCommand(id);
    if (!command) return '';
    const shortcut = 'shortcuts' in command ? command.shortcuts?.[0] : undefined;
    return shortcut ? `${commandLabel(id)} (${formatShortcut(shortcut)})` : commandLabel(id);
  };

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    const isRtl = document.documentElement.dir === 'rtl';
    let next = -1;
    if ((event.key === 'ArrowRight' && !isRtl) || (event.key === 'ArrowLeft' && isRtl)) {
      next = (currentIndex + 1) % APP_TABS.length;
    } else if ((event.key === 'ArrowLeft' && !isRtl) || (event.key === 'ArrowRight' && isRtl)) {
      next = (currentIndex - 1 + APP_TABS.length) % APP_TABS.length;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = APP_TABS.length - 1;
    }
    if (next >= 0) {
      event.preventDefault();
      const nextTab = APP_TABS[next];
      if (nextTab && nextTab !== activeTab) transitionTab(() => runCommand(`tab.${nextTab}`));
      const buttons = tabListRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
      buttons?.[next]?.focus();
    }
  };

  useEffect(() => {
    const openTemplates = () => setShowTemplates(true);
    const openProjects = () => setShowProjects(true);
    const openMarketplace = () => setShowMarketplace(true);
    const commands = [
      createAppCommand(
        APP_COMMAND_DEFINITIONS.undo,
        t(APP_COMMAND_DEFINITIONS.undo.labelKey),
        t(APP_COMMAND_DEFINITIONS.undo.categoryKey),
        () => useCabinetStore.getState().undo(),
        () => useCabinetStore.getState().canUndo,
      ),
      createAppCommand(
        APP_COMMAND_DEFINITIONS.redo,
        t(APP_COMMAND_DEFINITIONS.redo.labelKey),
        t(APP_COMMAND_DEFINITIONS.redo.categoryKey),
        () => useCabinetStore.getState().redo(),
        () => useCabinetStore.getState().canRedo,
      ),
      createAppCommand(
        APP_COMMAND_DEFINITIONS.toggleTheme,
        t(APP_COMMAND_DEFINITIONS.toggleTheme.labelKey),
        t(APP_COMMAND_DEFINITIONS.toggleTheme.categoryKey),
        () => useCabinetStore.getState().toggleDarkMode(),
      ),
      createAppCommand(
        APP_COMMAND_DEFINITIONS.toggleContrast,
        t(APP_COMMAND_DEFINITIONS.toggleContrast.labelKey),
        t(APP_COMMAND_DEFINITIONS.toggleContrast.categoryKey),
        () => useCabinetStore.getState().toggleHighContrast(),
      ),
      createAppCommand(
        APP_COMMAND_DEFINITIONS.toggleUnits,
        t(APP_COMMAND_DEFINITIONS.toggleUnits.labelKey),
        t(APP_COMMAND_DEFINITIONS.toggleUnits.categoryKey),
        () => useCabinetStore.getState().toggleUnits(),
      ),
      createAppCommand(
        APP_COMMAND_DEFINITIONS.copyLink,
        t(APP_COMMAND_DEFINITIONS.copyLink.labelKey),
        t(APP_COMMAND_DEFINITIONS.copyLink.categoryKey),
        () => dispatchCommandAction('share.copy'),
      ),
      createAppCommand(
        APP_COMMAND_DEFINITIONS.openTemplates,
        t(APP_COMMAND_DEFINITIONS.openTemplates.labelKey),
        t(APP_COMMAND_DEFINITIONS.openTemplates.categoryKey),
        openTemplates,
      ),
      ...TEMPLATES.map((template) => ({
        id: `header.template.${template.id}`,
        label: template.name[lang === 'he' ? 'he' : 'en'],
        category: t('commandPalette.categories.presets'),
        keywords: [template.id],
        action: () => {
          applyCabinetTemplate(template.id);
          setShowTemplates(false);
        },
      })),
      createAppCommand(
        APP_COMMAND_DEFINITIONS.openProjects,
        t(APP_COMMAND_DEFINITIONS.openProjects.labelKey),
        t(APP_COMMAND_DEFINITIONS.openProjects.categoryKey),
        openProjects,
      ),
      createAppCommand(
        APP_COMMAND_DEFINITIONS.openMarketplace,
        t(APP_COMMAND_DEFINITIONS.openMarketplace.labelKey),
        t(APP_COMMAND_DEFINITIONS.openMarketplace.categoryKey),
        openMarketplace,
      ),
      createAppCommand(
        APP_COMMAND_DEFINITIONS.openShortcuts,
        t(APP_COMMAND_DEFINITIONS.openShortcuts.labelKey),
        t(APP_COMMAND_DEFINITIONS.openShortcuts.categoryKey),
        () => dispatchCommandAction('shortcuts.toggle'),
      ),
      createAppCommand(
        APP_COMMAND_DEFINITIONS.reopenOnboarding,
        t(APP_COMMAND_DEFINITIONS.reopenOnboarding.labelKey),
        t(APP_COMMAND_DEFINITIONS.reopenOnboarding.categoryKey),
        () => dispatchCommandAction('help.open'),
      ),
    ];
    registerCommands(commands);
    return () => commands.forEach(({ id }) => unregisterCommand(id));
  }, [lang, t]);

  useEffect(() => {
    const openTemplates = () => setShowTemplates(true);
    const openProjects = () => setShowProjects(true);
    const openMarketplace = () => setShowMarketplace(true);
    const unsubscribeTemplates = listenToBrowserEvent('templates:open', openTemplates);
    const unsubscribeProjects = listenToBrowserEvent('projects:open', openProjects);
    const unsubscribeMarketplace = listenToBrowserEvent('marketplace:open', openMarketplace);
    return () => {
      unsubscribeTemplates();
      unsubscribeProjects();
      unsubscribeMarketplace();
    };
  }, []);

  const changeLang = (next: SupportedLang) => {
    void loadLocale(next).then(() => {
      i18n.changeLanguage(next);
      document.documentElement.dir = RTL_LANGS.has(next) ? 'rtl' : 'ltr';
      // Engine-facing lang stays 'en'|'he' — AR/ES/DE/FR fall back to EN for BOM column headers.
      const engineLang: 'en' | 'he' = next === 'he' || next === 'ar' ? 'he' : 'en';
      useCabinetStore.getState().setConfig({ lang: engineLang });
    });
  };

  return (
    <header
      className="apple-nav sticky top-0 z-40 flex flex-col gap-2 px-3 pb-2 text-white xl:flex-row xl:items-center xl:justify-between xl:gap-3 xl:px-4 xl:pb-2.5"
      data-print="hide"
    >
      <div className="flex items-center justify-between">
        <div className="min-w-0">
          <div className="flex items-baseline gap-2">
            <h1 className="truncate text-lg font-semibold tracking-tight sm:text-xl">{t('app.title')}</h1>
            <span
              className="text-wood-300 hidden text-xs tabular-nums select-none 2xl:inline"
              aria-label={`Version ${__APP_VERSION__}`}
            >
              v{__APP_VERSION__}
            </span>
          </div>
          <p className="text-wood-300 hidden max-w-48 truncate text-xs 2xl:block">{t('app.subtitle')}</p>
        </div>
        <HeaderMobileControls
          canUndo={canUndo}
          canRedo={canRedo}
          darkMode={darkMode}
          lang={lang}
          commandLabel={commandLabel}
          commandTitle={commandTitle}
          runCommand={runCommand}
          changeLang={changeLang}
          languageLabel={t('footer.language')}
        />
      </div>

      {/* Tab nav — horizontally scrollable on mobile */}
      <div
        ref={tabListRef}
        className="-mx-3 flex scrollbar-none gap-0.5 overflow-x-auto px-3 sm:mx-0 sm:px-0"
        role="tablist"
        aria-label="Main navigation"
      >
        {APP_TABS.map((tab, i) => {
          const Icon = TAB_ICONS[tab];
          return (
            <button
              key={tab}
              role="tab"
              onClick={() => {
                if (activeTab !== tab) transitionTab(() => runCommand(`tab.${tab}`));
              }}
              onPointerEnter={() => preloadTab(tab)}
              onFocus={() => preloadTab(tab)}
              onKeyDown={(e) => handleTabKeyDown(e, i)}
              tabIndex={activeTab === tab ? 0 : -1}
              aria-selected={activeTab === tab}
              aria-current={activeTab === tab ? 'page' : undefined}
              aria-controls="main-content"
              data-tour-step={tab}
              title={commandTitle(`tab.${tab}`)}
              className={`flex min-h-8 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[0.8125rem] font-medium whitespace-nowrap 2xl:px-3 ${
                activeTab === tab ? 'bg-white/20 text-white' : 'text-wood-200 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon size={15} className="hidden shrink-0 2xl:block" />
              {t(`tabs.${tab}`)}
            </button>
          );
        })}
      </div>

      {/* Desktop controls */}
      <div className="hidden shrink-0 items-center sm:flex 2xl:gap-0.5">
        <button
          onClick={() => runCommand('palette.open')}
          className={ICON_BUTTON}
          aria-label={commandLabel('palette.open')}
          title={commandTitle('palette.open')}
        >
          <IconSearch size={16} />
        </button>
        <IconButton
          onClick={() => runCommand('history.undo')}
          disabled={!canUndo}
          title={commandTitle('history.undo')}
          label="Undo"
        >
          <IconUndo size={16} />
        </IconButton>
        <IconButton
          onClick={() => runCommand('history.redo')}
          disabled={!canRedo}
          title={commandTitle('history.redo')}
          label="Redo"
        >
          <IconRedo size={16} />
        </IconButton>
        <button
          onClick={() => runCommand('share.copy')}
          className={ICON_BUTTON}
          title={commandTitle('share.copy')}
          aria-label={commandLabel('share.copy')}
        >
          <IconLink size={16} />
        </button>
        <span aria-hidden="true" className={GROUP_DIVIDER} />
        <button
          onClick={() => runCommand('theme.toggle')}
          className={ICON_BUTTON}
          title={commandTitle('theme.toggle')}
          aria-label={darkMode ? 'Light mode' : 'Dark mode'}
        >
          {darkMode ? <IconSun size={16} /> : <IconMoon size={16} />}
        </button>
        <button
          onClick={() => runCommand('contrast.toggle')}
          className={`${ICON_BUTTON} ${highContrastMode ? 'bg-white/20 text-white' : ''}`}
          title={commandTitle('contrast.toggle')}
          aria-label={highContrastMode ? 'Disable high contrast' : 'Enable high contrast'}
          aria-pressed={highContrastMode}
        >
          <IconContrast size={16} />
        </button>
        <button
          onClick={() => runCommand('units.toggle')}
          className={`${ICON_BUTTON} text-xs font-semibold`}
          title={commandTitle('units.toggle')}
          aria-label={`${units === 'metric' ? 'mm' : 'in'}: ${commandLabel('units.toggle')}`}
        >
          {units === 'metric' ? 'mm' : 'in'}
        </button>
        <select
          value={lang}
          onChange={(e) => changeLang(e.target.value as SupportedLang)}
          className="text-wood-200 h-8 cursor-pointer rounded-full border-0 bg-transparent px-2 text-xs font-medium outline-none hover:bg-white/10 hover:text-white"
          aria-label={t('footer.language')}
        >
          {SUPPORTED_LANGUAGES.map((l) => (
            <option key={l.code} value={l.code} className="bg-wood-800 text-white">
              {l.nativeLabel}
            </option>
          ))}
        </select>
        <span aria-hidden="true" className={GROUP_DIVIDER} />
        <button
          onClick={() => runCommand('templates.open')}
          className={ICON_BUTTON}
          title={commandTitle('templates.open')}
          aria-label={commandLabel('templates.open')}
        >
          <IconLayers size={16} />
        </button>
        <button
          onClick={() => runCommand('projects.open')}
          className={ICON_BUTTON}
          title={commandTitle('projects.open')}
          aria-label={commandLabel('projects.open')}
        >
          <IconFolder size={16} />
        </button>
        <button
          onClick={() => runCommand('marketplace.open')}
          onPointerEnter={preloadMarketplacePanel}
          onFocus={preloadMarketplacePanel}
          className={ICON_BUTTON}
          title={commandTitle('marketplace.open')}
          aria-label={commandLabel('marketplace.open')}
        >
          <img
            src={`${import.meta.env.BASE_URL}shop-badge.svg`}
            alt=""
            aria-hidden="true"
            className="h-4 w-4"
            loading="lazy"
          />
        </button>
        <span aria-hidden="true" className={GROUP_DIVIDER} />
        <button
          onClick={(event) => {
            event.currentTarget.focus();
            runCommand('shortcuts.toggle');
          }}
          className={ICON_BUTTON}
          title={commandTitle('shortcuts.toggle')}
          aria-label={commandLabel('shortcuts.toggle')}
        >
          <IconKeyboard size={16} />
        </button>
        <HelpButton />
      </div>
      {showTemplates && <TemplatePicker onClose={() => setShowTemplates(false)} />}
      {showProjects && <ProjectManagerModal onClose={() => setShowProjects(false)} />}
      {showMarketplace && (
        <Suspense fallback={null}>
          <MarketplacePanel onClose={() => setShowMarketplace(false)} />
        </Suspense>
      )}
    </header>
  );
}
