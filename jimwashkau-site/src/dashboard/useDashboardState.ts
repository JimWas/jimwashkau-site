import { useState, useEffect, useCallback } from 'react';
import type { DashboardState, DashboardTab, WidgetColumn, WidgetInstance, WidgetType } from './types';

const STORAGE_KEY = 'jw_dashboard_state_v1';

export const DEFAULT_DASHBOARD_STATE: DashboardState = {
  activeTabId: 'home',
  searchEngine: 'google',
  tabs: [
    {
      id: 'home',
      name: 'Home',
      widgets: [
        {
          id: 'w-weather-1',
          type: 'weather',
          title: 'Weather',
          column: 0,
          settings: {
            city: 'Houston, TX',
            latitude: 29.7604,
            longitude: -95.3698,
            unit: 'fahrenheit',
          },
        },
        {
          id: 'w-clock-1',
          type: 'clock',
          title: 'World Clock',
          column: 0,
          settings: {
            cities: [
              { id: 'c1', label: 'Houston', timeZone: 'America/Chicago' },
              { id: 'c2', label: 'New York', timeZone: 'America/New_York' },
              { id: 'c3', label: 'London', timeZone: 'Europe/London' },
              { id: 'c4', label: 'Tokyo', timeZone: 'Asia/Tokyo' },
            ],
          },
        },
        {
          id: 'w-rss-1',
          type: 'rss',
          title: 'Hacker News',
          column: 1,
          settings: {
            feedUrl: 'https://hnrss.org/frontpage?count=8',
            limit: 6,
          },
        },
        {
          id: 'w-bookmarks-1',
          type: 'bookmarks',
          title: 'Quick Links',
          column: 2,
          settings: {
            links: [
              { id: 'b1', label: 'Gmail', url: 'https://mail.google.com' },
              { id: 'b2', label: 'GitHub', url: 'https://github.com' },
              { id: 'b3', label: 'Calendar', url: 'https://calendar.google.com' },
              { id: 'b4', label: 'Vercel', url: 'https://vercel.com' },
              { id: 'b5', label: 'Maps', url: 'https://maps.google.com' },
              { id: 'b6', label: 'JimWashkau', url: 'https://www.jimwashkau.com' },
            ],
          },
        },
        {
          id: 'w-notes-1',
          type: 'notes',
          title: 'Scratchpad',
          column: 2,
          settings: {
            content: '',
          },
        },
      ],
    },
    {
      id: 'news',
      name: 'News & Feeds',
      widgets: [
        {
          id: 'w-rss-2',
          type: 'rss',
          title: 'Lobsters',
          column: 0,
          settings: {
            feedUrl: 'https://lobste.rs/rss',
            limit: 8,
          },
        },
        {
          id: 'w-rss-3',
          type: 'rss',
          title: 'BBC World',
          column: 1,
          settings: {
            feedUrl: 'https://feeds.bbci.co.uk/news/world/rss.xml',
            limit: 8,
          },
        },
      ],
    },
  ],
};

function loadState(): DashboardState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_DASHBOARD_STATE;
    const parsed = JSON.parse(raw) as DashboardState;
    if (!parsed || !Array.isArray(parsed.tabs) || parsed.tabs.length === 0) {
      return DEFAULT_DASHBOARD_STATE;
    }
    return parsed;
  } catch {
    return DEFAULT_DASHBOARD_STATE;
  }
}

export function createDefaultWidget(type: WidgetType, column: WidgetColumn = 0): WidgetInstance {
  const id = `w-${type}-${Date.now().toString(36)}`;
  switch (type) {
    case 'weather':
      return {
        id,
        type,
        title: 'Weather',
        column,
        settings: { city: 'Houston, TX', latitude: 29.7604, longitude: -95.3698, unit: 'fahrenheit' },
      };
    case 'clock':
      return {
        id,
        type,
        title: 'World Clock',
        column,
        settings: {
          cities: [
            { id: 'c1', label: 'Houston', timeZone: 'America/Chicago' },
            { id: 'c2', label: 'New York', timeZone: 'America/New_York' },
            { id: 'c3', label: 'London', timeZone: 'Europe/London' },
          ],
        },
      };
    case 'bookmarks':
      return {
        id,
        type,
        title: 'Quick Links',
        column,
        settings: {
          links: [
            { id: 'b1', label: 'GitHub', url: 'https://github.com' },
            { id: 'b2', label: 'Google', url: 'https://google.com' },
          ],
        },
      };
    case 'notes':
      return {
        id,
        type,
        title: 'Scratchpad',
        column,
        settings: { content: '' },
      };
    case 'rss':
      return {
        id,
        type,
        title: 'RSS Feed',
        column,
        settings: { feedUrl: 'https://hnrss.org/frontpage?count=8', limit: 6 },
      };
    case 'todo':
      return {
        id,
        type,
        title: 'Daily Checklist',
        column,
        settings: {
          items: [
            { id: 't1', text: 'Review morning feeds', done: false },
            { id: 't2', text: 'Ship one small improvement', done: false },
          ],
        },
      };
    case 'stocks':
      return {
        id,
        type,
        title: 'Watchlist',
        column,
        settings: { symbols: ['SPY', 'AAPL', 'BTC-USD'] },
      };
    case 'pomodoro':
      return {
        id,
        type,
        title: 'Focus Timer',
        column,
        settings: { workMinutes: 25, breakMinutes: 5 },
      };
    case 'calendar':
      return {
        id,
        type,
        title: 'Calendar',
        column,
        settings: {},
      };
    case 'quote':
      return {
        id,
        type,
        title: 'Daily Note',
        column,
        settings: {},
      };
    case 'github':
      return {
        id,
        type,
        title: 'GitHub Releases',
        column,
        settings: { repo: 'facebook/react', limit: 5 },
      };
    case 'radio':
      return {
        id,
        type,
        title: 'Radio',
        column,
        settings: {},
      };
    case 'updates':
      return {
        id,
        type,
        title: 'Site Updates',
        column,
        settings: { limit: 5 },
      };
    case 'iss':
      return {
        id,
        type,
        title: 'ISS Live Position',
        column,
        settings: {},
      };
    case 'youtube':
      return {
        id,
        type,
        title: 'YouTube Subscriptions',
        column,
        settings: {
          channels: [
            { id: 'yt1', name: 'NASA', channelId: 'UCLA_DiR1FfKNvjuUpBHmylQ' },
            { id: 'yt2', name: 'Fireship', channelId: 'UCsBjURrPoezykLs9EqgamOA' },
          ],
        },
      };
    case 'spacetoday':
      return {
        id,
        type,
        title: 'Space Today',
        column,
        settings: {
          feedUrl: 'https://spacetoday.net/feed/',
          limit: 6,
        },
      };
    case 'markup':
      return {
        id,
        type,
        title: 'Markup Tool',
        column,
        settings: {},
      };
  }
}

export function useDashboardState() {
  const [state, setState] = useState<DashboardState>(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const activeTab: DashboardTab =
    state.tabs.find((t) => t.id === state.activeTabId) || state.tabs[0];

  const setActiveTab = useCallback((tabId: string) => {
    setState((prev) => ({ ...prev, activeTabId: tabId }));
  }, []);

  const setSearchEngine = useCallback((searchEngine: 'google' | 'duckduckgo') => {
    setState((prev) => ({ ...prev, searchEngine }));
  }, []);

  const addTab = useCallback((name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const id = `tab-${Date.now().toString(36)}`;
    setState((prev) => ({
      ...prev,
      activeTabId: id,
      tabs: [...prev.tabs, { id, name: trimmed, widgets: [] }],
    }));
  }, []);

  const removeTab = useCallback((tabId: string) => {
    setState((prev) => {
      if (prev.tabs.length <= 1) return prev;
      const nextTabs = prev.tabs.filter((t) => t.id !== tabId);
      const nextActive =
        prev.activeTabId === tabId ? nextTabs[0].id : prev.activeTabId;
      return { ...prev, activeTabId: nextActive, tabs: nextTabs };
    });
  }, []);

  const addWidget = useCallback((type: WidgetType, column: WidgetColumn = 0) => {
    const widget = createDefaultWidget(type, column);
    setState((prev) => ({
      ...prev,
      tabs: prev.tabs.map((tab) =>
        tab.id === prev.activeTabId
          ? { ...tab, widgets: [...tab.widgets, widget] }
          : tab,
      ),
    }));
  }, []);

  const removeWidget = useCallback((widgetId: string) => {
    setState((prev) => ({
      ...prev,
      tabs: prev.tabs.map((tab) =>
        tab.id === prev.activeTabId
          ? { ...tab, widgets: tab.widgets.filter((w) => w.id !== widgetId) }
          : tab,
      ),
    }));
  }, []);

  const updateWidget = useCallback(
    (widgetId: string, updater: (w: WidgetInstance) => WidgetInstance) => {
      setState((prev) => ({
        ...prev,
        tabs: prev.tabs.map((tab) =>
          tab.id === prev.activeTabId
            ? {
                ...tab,
                widgets: tab.widgets.map((w) => (w.id === widgetId ? updater(w) : w)),
              }
            : tab,
        ),
      }));
    },
    [],
  );

  const moveWidgetToColumn = useCallback((widgetId: string, column: WidgetColumn) => {
    updateWidget(widgetId, (w) => ({ ...w, column }));
  }, [updateWidget]);

  const reorderWidget = useCallback(
    (draggedId: string, targetColumn: WidgetColumn, targetWidgetId?: string) => {
      if (draggedId === targetWidgetId) return;
      setState((prev) => ({
        ...prev,
        tabs: prev.tabs.map((tab) => {
          if (tab.id !== prev.activeTabId) return tab;
          const dragged = tab.widgets.find((w) => w.id === draggedId);
          if (!dragged) return tab;
          const without = tab.widgets.filter((w) => w.id !== draggedId);
          const updated: WidgetInstance = { ...dragged, column: targetColumn };
          if (targetWidgetId) {
            const idx = without.findIndex((w) => w.id === targetWidgetId);
            if (idx !== -1) {
              without.splice(idx, 0, updated);
              return { ...tab, widgets: without };
            }
          }
          return { ...tab, widgets: [...without, updated] };
        }),
      }));
    },
    [],
  );

  const resetToDefaults = useCallback(() => {
    setState(DEFAULT_DASHBOARD_STATE);
  }, []);

  const importState = useCallback((jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText) as DashboardState;
      if (!parsed || !Array.isArray(parsed.tabs) || parsed.tabs.length === 0) {
        return false;
      }
      setState(parsed);
      return true;
    } catch {
      return false;
    }
  }, []);

  return {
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
    importState,
  };
}
