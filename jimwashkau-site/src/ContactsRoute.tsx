import { Component, lazy, Suspense, useMemo, useState, type ReactNode } from 'react';

class ContactsBoundary extends Component<{ children: ReactNode; onRetry: () => void }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-black px-6 text-center text-white">
        <p className="text-lg">The address book didn’t load.</p>
        <button
          type="button"
          onClick={this.props.onRetry}
          className="border border-white px-6 py-3 text-xs font-bold uppercase tracking-[0.2em]"
        >
          Try again
        </button>
      </div>
    );
  }
}

export default function ContactsRoute() {
  const [attempt, setAttempt] = useState(0);
  const Page = useMemo(() => lazy(() => import('./Contacts')), [attempt]);
  return (
    <ContactsBoundary key={attempt} onRetry={() => setAttempt((value) => value + 1)}>
      <Suspense fallback={<div className="min-h-screen bg-black" />}>
        <Page />
      </Suspense>
    </ContactsBoundary>
  );
}
