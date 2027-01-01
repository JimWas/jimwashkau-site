export type WidgetType =
  | 'weather'
  | 'bookmarks'
  | 'notes'
  | 'clock'
  | 'rss'
  | 'todo'
  | 'stocks'
  | 'pomodoro'
  | 'calendar'
  | 'quote'
  | 'github'
  | 'radio'
  | 'updates'
  | 'iss'
  | 'youtube'
  | 'spacetoday'
  | 'markup';

export type WidgetColumn = 0 | 1 | 2;

export interface WidgetInstance {
  id: string;
  type: WidgetType;
  title: string;
  column: WidgetColumn;
  collapsed?: boolean;
  settings: Record<string, unknown>;
}

export interface DashboardTab {
  id: string;
  name: string;
  widgets: WidgetInstance[];
}

export interface DashboardState {
  activeTabId: string;
  searchEngine: 'google' | 'duckduckgo';
  tabs: DashboardTab[];
}

export interface BookmarkItem {
  id: string;
  label: string;
  url: string;
}

export interface ClockCity {
  id: string;
  label: string;
  timeZone: string;
}
