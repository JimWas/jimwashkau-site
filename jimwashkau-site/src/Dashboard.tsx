import { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  Calendar,
  CheckSquare,
  Clock,
  CloudSun,
  Download,
  FileText,
  GitBranch,
  Newspaper,
  PenLine,
  Plus,
  Quote,
  Radio,
  Rocket,
  RotateCcw,
  Rss,
  Satellite,
  Search,
  Timer,
  TrendingUp,
  Video,
  X,
} from 'lucide-react';
import { useDashboardState } from './dashboard/useDashboardState';
import WidgetShell from './dashboard/WidgetShell';
import WeatherWidget from './dashboard/widgets/WeatherWidget';
import WorldClockWidget from './dashboard/widgets/WorldClockWidget';
import BookmarksWidget from './dashboard/widgets/BookmarksWidget';
import NotesWidget from './dashboard/widgets/NotesWidget';
import RssWidget from './dashboard/widgets/RssWidget';
import TodoWidget from './dashboard/widgets/TodoWidget';
import StocksWidget from './dashboard/widgets/StocksWidget';
import PomodoroWidget from './dashboard/widgets/PomodoroWidget';
import CalendarWidget from './dashboard/widgets/CalendarWidget';
import QuoteWidget from './dashboard/widgets/QuoteWidget';
import GithubWidget from './dashboard/widgets/GithubWidget';
import RadioWidget from './dashboard/widgets/RadioWidget';
import UpdatesWidget from './dashboard/widgets/UpdatesWidget';
import IssWidget from './dashboard/widgets/IssWidget';
import YoutubeWidget from './dashboard/widgets/YoutubeWidget';
import MarkupWidget from './dashboard/widgets/MarkupWidget';
import type { WidgetColumn, WidgetInstance, WidgetType } from './dashboard/types';

const WIDGET_CATALOG: { type: WidgetType; label: string; description: string }[] = [
  { type: 'weather', label: 'Weather', description: 'Current conditions & 3-day forecast' },
  { type: 'rss', label: 'RSS / Atom Feed', description: 'Headlines from any RSS or Atom URL' },
  { type: 'todo', label: 'Daily Checklist', description: 'Checkable tasks saved locally' },
  { type: 'stocks', label: 'Stocks & Crypto', description: 'Compact watchlist with % change' },
  { type: 'pomodoro', label: 'Focus Timer', description: '25/5 minute Pomodoro timer' },
  { type: 'calendar', label: 'Calendar', description: 'Month-at-a-glance mini calendar' },
  { type: 'quote', label: 'Daily Quote', description: 'Minimal daily inspiration' },
  { type: 'github', label: 'GitHub Releases', description: 'Track latest releases for any repo' },
  { type: 'bookmarks', label: 'Quick Links', description: 'Compact bookmark grid with favicons' },
  { type: 'notes', label: 'Scratchpad', description: 'Auto-saving local notes & TODOs' },
  { type: 'clock', label: 'World Clock', description: 'Multiple timezones at a glance' },
  { type: 'radio', label: 'JimWashkau Radio', description: 'Quick link to live stream & player' },
  { type: 'markup', label: 'Markup Tool', description: 'Quick launch for /markup annotator' },
  { type: 'updates', label: 'Site Updates', description: 'Latest posts & updates from this site' },
  { type: 'iss', label: 'ISS Live Position', description: 'Real-time International Space Station tracker' },
  { type: 'spacetoday', label: 'Space Today', description: 'Latest space news from spacetoday.net' },
  { type: 'youtube', label: 'YouTube Subscriptions', description: 'Newest videos from channels you follow' },
];

function widgetIcon(type: WidgetType) {
  switch (type) {
    case 'weather':
      return <CloudSun className="h-3.5 w-3.5" />;
    case 'rss':
      return <Rss className="h-3.5 w-3.5" />;
    case 'todo':
      return <CheckSquare className="h-3.5 w-3.5" />;
    case 'stocks':
      return <TrendingUp className="h-3.5 w-3.5" />;
    case 'pomodoro':
      return <Timer className="h-3.5 w-3.5" />;
    case 'calendar':
      return <Calendar className="h-3.5 w-3.5" />;
    case 'quote':
      return <Quote className="h-3.5 w-3.5" />;
    case 'github':
      return <GitBranch className="h-3.5 w-3.5" />;
    case 'bookmarks':
      return <Bookmark className="h-3.5 w-3.5" />;
    case 'notes':
      return <FileText className="h-3.5 w-3.5" />;
    case 'clock':
      return <Clock className="h-3.5 w-3.5" />;
    case 'radio':
      return <Radio className="h-3.5 w-3.5" />;
    case 'updates':
      return <Newspaper className="h-3.5 w-3.5" />;
    case 'iss':
      return <Satellite className="h-3.5 w-3.5" />;
    case 'youtube':
      return <Video className="h-3.5 w-3.5" />;
    case 'spacetoday':
      return <Rocket className="h-3.5 w-3.5" />;
    case 'markup':
      return <PenLine className="h-3.5 w-3.5" />;
  }
}

export default function Dashboard() {
  const {
    state,
    activeTab,
    setActiveTab,
    setSearchEngine,
    addTab,
    removeTab,
    addWidget,
    removeWidget,
    updateWidget,
    moveWidgetToColumn,
    reorderWidget,
    resetToDefaults,
  } = useDashboardState();

  const [query, setQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTabName, setNewTabName] = useState('');
  const [addingTab, setAddingTab] = useState(false);
  const [refreshKeys, setRefreshKeys] = useState<Record<string, number>>({});
  const [draggedWidgetId, setDraggedWidgetId] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    const base =
      state.searchEngine === 'duckduckgo'
        ? 'https://duckduckgo.com/?q='
        : 'https://www.google.com/search?q=';
    window.open(`${base}${encodeURIComponent(trimmed)}`, '_blank', 'noopener,noreferrer');
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dashboard-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderWidgetBody = (widget: WidgetInstance) => {
    const refreshKey = refreshKeys[widget.id] || 0;
    const onUpdateSettings = (settings: Record<string, unknown>) =>
      updateWidget(widget.id, (w) => ({ ...w, settings }));

    switch (widget.type) {
      case 'weather':
        return <WeatherWidget widget={widget} refreshKey={refreshKey} />;
      case 'clock':
        return <WorldClockWidget widget={widget} onUpdateSettings={onUpdateSettings} />;
      case 'bookmarks':
        return <BookmarksWidget widget={widget} onUpdateSettings={onUpdateSettings} />;
      case 'notes':
        return <NotesWidget widget={widget} onUpdateSettings={onUpdateSettings} />;
      case 'rss':
      case 'spacetoday':
        return <RssWidget widget={widget} refreshKey={refreshKey} />;
      case 'todo':
        return <TodoWidget widget={widget} onUpdateSettings={onUpdateSettings} />;
      case 'stocks':
        return <StocksWidget widget={widget} refreshKey={refreshKey} />;
      case 'pomodoro':
        return <PomodoroWidget widget={widget} />;
      case 'calendar':
        return <CalendarWidget />;
      case 'quote':
        return <QuoteWidget refreshKey={refreshKey} />;
      case 'github':
        return <GithubWidget widget={widget} refreshKey={refreshKey} />;
      case 'radio':
        return <RadioWidget />;
      case 'updates':
        return <UpdatesWidget widget={widget} />;
      case 'markup':
        return <MarkupWidget />;
      case 'iss':
        return <IssWidget refreshKey={refreshKey} />;
      case 'youtube':
        return (
          <YoutubeWidget
            widget={widget}
            refreshKey={refreshKey}
            onUpdateSettings={onUpdateSettings}
          />
        );
    }
  };

  const renderWidgetSettings = (widget: WidgetInstance) => {
    if (widget.type === 'rss') {
      return (
        <div className="space-y-2">
          <label className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
            Title
            <input
              type="text"
              value={widget.title}
              onChange={(e) => updateWidget(widget.id, (w) => ({ ...w, title: e.target.value }))}
              className="mt-1 w-full rounded border border-zinc-200 bg-white px-2 py-1 text-xs dark:border-zinc-700 dark:bg-zinc-900"
            />
          </label>
          <label className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
            Feed URL
            <input
              type="url"
              value={(widget.settings.feedUrl as string) || ''}
              onChange={(e) =>
                updateWidget(widget.id, (w) => ({
                  ...w,
                  settings: { ...w.settings, feedUrl: e.target.value },
                }))
              }
              className="mt-1 w-full rounded border border-zinc-200 bg-white px-2 py-1 text-xs dark:border-zinc-700 dark:bg-zinc-900"
            />
          </label>
        </div>
      );
    }

    if (widget.type === 'weather') {
      return (
        <div className="space-y-2">
          <label className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
            City Label
            <input
              type="text"
              value={(widget.settings.city as string) || ''}
              onChange={(e) =>
                updateWidget(widget.id, (w) => ({
                  ...w,
                  settings: { ...w.settings, city: e.target.value },
                }))
              }
              className="mt-1 w-full rounded border border-zinc-200 bg-white px-2 py-1 text-xs dark:border-zinc-700 dark:bg-zinc-900"
            />
          </label>
          <div className="grid grid-cols-2 gap-2">
            <label className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
              Latitude
              <input
                type="number"
                step="0.01"
                value={Number(widget.settings.latitude ?? 29.76)}
                onChange={(e) =>
                  updateWidget(widget.id, (w) => ({
                    ...w,
                    settings: { ...w.settings, latitude: Number(e.target.value) },
                  }))
                }
                className="mt-1 w-full rounded border border-zinc-200 bg-white px-2 py-1 text-xs dark:border-zinc-700 dark:bg-zinc-900"
              />
            </label>
            <label className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
              Longitude
              <input
                type="number"
                step="0.01"
                value={Number(widget.settings.longitude ?? -95.37)}
                onChange={(e) =>
                  updateWidget(widget.id, (w) => ({
                    ...w,
                    settings: { ...w.settings, longitude: Number(e.target.value) },
                  }))
                }
                className="mt-1 w-full rounded border border-zinc-200 bg-white px-2 py-1 text-xs dark:border-zinc-700 dark:bg-zinc-900"
              />
            </label>
          </div>
        </div>
      );
    }

    if (widget.type === 'stocks') {
      const symbols = (widget.settings.symbols as string[]) || ['SPY', 'AAPL', 'BTC-USD'];
      return (
        <label className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
          Symbols (comma-separated)
          <input
            type="text"
            value={symbols.join(', ')}
            onChange={(e) =>
              updateWidget(widget.id, (w) => ({
                ...w,
                settings: {
                  ...w.settings,
                  symbols: e.target.value
                    .split(',')
                    .map((s) => s.trim().toUpperCase())
                    .filter(Boolean),
                },
              }))
            }
            className="mt-1 w-full rounded border border-zinc-200 bg-white px-2 py-1 text-xs dark:border-zinc-700 dark:bg-zinc-900"
          />
        </label>
      );
    }

    if (widget.type === 'github') {
      return (
        <label className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
          Repository (owner/repo)
          <input
            type="text"
            value={(widget.settings.repo as string) || 'facebook/react'}
            onChange={(e) =>
              updateWidget(widget.id, (w) => ({
                ...w,
                settings: { ...w.settings, repo: e.target.value },
              }))
            }
            className="mt-1 w-full rounded border border-zinc-200 bg-white px-2 py-1 text-xs dark:border-zinc-700 dark:bg-zinc-900"
          />
        </label>
      );
    }

    if (widget.type === 'clock') {
      const hour12 = Boolean(widget.settings.hour12);
      return (
        <div className="flex items-center justify-between text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
          <span>Time Format</span>
          <div className="flex gap-1 rounded-md bg-zinc-200/70 p-0.5 dark:bg-zinc-800">
            <button
              type="button"
              onClick={() =>
                updateWidget(widget.id, (w) => ({
                  ...w,
                  settings: { ...w.settings, hour12: true },
                }))
              }
              className={`rounded px-2 py-0.5 ${
                hour12
                  ? 'bg-white text-zinc-900 shadow-2xs dark:bg-zinc-700 dark:text-zinc-100'
                  : 'text-zinc-500'
              }`}
            >
              AM / PM
            </button>
            <button
              type="button"
              onClick={() =>
                updateWidget(widget.id, (w) => ({
                  ...w,
                  settings: { ...w.settings, hour12: false },
                }))
              }
              className={`rounded px-2 py-0.5 ${
                !hour12
                  ? 'bg-white text-zinc-900 shadow-2xs dark:bg-zinc-700 dark:text-zinc-100'
                  : 'text-zinc-500'
              }`}
            >
              24h Military
            </button>
          </div>
        </div>
      );
    }

    return null;
  };

  const todayLabel = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      {/* Top Navigation & Tab Bar */}
      <header className="border-b border-zinc-200/80 bg-white/80 backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-900/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-4">
            <a
              href="/"
              className="text-xs font-semibold tracking-tight text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              jimwashkau.com
            </a>

            <nav className="flex items-center gap-1">
              {state.tabs.map((tab) => (
                <div key={tab.id} className="group flex items-center">
                  <button
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                      tab.id === activeTab.id
                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                        : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {tab.name}
                  </button>
                  {state.tabs.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeTab(tab.id)}
                      className="ml-0.5 hidden rounded p-0.5 text-zinc-400 hover:text-red-500 group-hover:inline-flex"
                      title="Close tab"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>
              ))}

              {addingTab ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    addTab(newTabName);
                    setNewTabName('');
                    setAddingTab(false);
                  }}
                  className="flex items-center gap-1"
                >
                  <input
                    type="text"
                    autoFocus
                    placeholder="Tab name"
                    value={newTabName}
                    onChange={(e) => setNewTabName(e.target.value)}
                    onBlur={() => setAddingTab(false)}
                    className="w-24 rounded border border-zinc-300 bg-white px-2 py-0.5 text-xs outline-none dark:border-zinc-700 dark:bg-zinc-900"
                  />
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setAddingTab(true)}
                  className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800"
                  title="New tab"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 shadow-2xs transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Widget
            </button>
            <button
              type="button"
              onClick={handleExport}
              className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800"
              title="Export layout JSON"
            >
              <Download className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={resetToDefaults}
              className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800"
              title="Reset to defaults"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {/* Command / Search Row */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm font-medium text-zinc-600 dark:text-zinc-400">{todayLabel}</div>

          <form onSubmit={handleSearch} className="flex w-full max-w-md items-center gap-1.5">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${state.searchEngine === 'duckduckgo' ? 'DuckDuckGo' : 'Google'}... (press /)`}
                className="w-full rounded-lg border border-zinc-200 bg-white py-1.5 pr-3 pl-8 text-xs text-zinc-900 shadow-2xs outline-none transition-colors focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-zinc-600"
              />
            </div>
            <button
              type="button"
              onClick={() =>
                setSearchEngine(state.searchEngine === 'google' ? 'duckduckgo' : 'google')
              }
              className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
              title="Switch search engine"
            >
              {state.searchEngine === 'google' ? 'G' : 'DDG'}
            </button>
          </form>
        </div>

        {/* 3-Column Widget Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {([0, 1, 2] as WidgetColumn[]).map((colIndex) => {
            const colWidgets = activeTab.widgets.filter((w) => w.column === colIndex);
            return (
              <div
                key={colIndex}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  if (draggedWidgetId) {
                    reorderWidget(draggedWidgetId, colIndex);
                    setDraggedWidgetId(null);
                  }
                }}
                className="min-h-[120px] space-y-4"
              >
                {colWidgets.map((widget) => (
                  <WidgetShell
                    key={widget.id}
                    title={widget.title}
                    icon={widgetIcon(widget.type)}
                    collapsed={widget.collapsed}
                    column={widget.column}
                    onToggleCollapse={() =>
                      updateWidget(widget.id, (w) => ({ ...w, collapsed: !w.collapsed }))
                    }
                    onRemove={() => removeWidget(widget.id)}
                    onMoveColumn={(col) => moveWidgetToColumn(widget.id, col)}
                    onDragStart={() => setDraggedWidgetId(widget.id)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (draggedWidgetId) {
                        reorderWidget(draggedWidgetId, colIndex, widget.id);
                        setDraggedWidgetId(null);
                      }
                    }}
                    onRefresh={
                      widget.type === 'weather' ||
                      widget.type === 'rss' ||
                      widget.type === 'stocks' ||
                      widget.type === 'github' ||
                      widget.type === 'quote' ||
                      widget.type === 'iss' ||
                      widget.type === 'youtube' ||
                      widget.type === 'spacetoday'
                        ? () =>
                            setRefreshKeys((prev) => ({
                              ...prev,
                              [widget.id]: (prev[widget.id] || 0) + 1,
                            }))
                        : undefined
                    }
                    settingsContent={renderWidgetSettings(widget)}
                  >
                    {renderWidgetBody(widget)}
                  </WidgetShell>
                ))}
              </div>
            );
          })}
        </div>
      </main>

      {/* Add Widget Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-xl border border-zinc-200 bg-white p-4 shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold">Add Widget to {activeTab.name}</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded p-1 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-2">
              {WIDGET_CATALOG.map((item) => (
                <button
                  key={item.type}
                  type="button"
                  onClick={() => {
                    addWidget(item.type, 0);
                    setShowAddModal(false);
                  }}
                  className="flex w-full items-center gap-3 rounded-lg border border-zinc-200/80 p-2.5 text-left transition-colors hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/60"
                >
                  <span className="rounded-md bg-zinc-100 p-2 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                    {widgetIcon(item.type)}
                  </span>
                  <div>
                    <div className="text-xs font-semibold">{item.label}</div>
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      {item.description}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
