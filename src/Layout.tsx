import React from 'react';
type LayoutProps = {
  children: React.ReactNode;
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-shell">
      <header className="app-header">
        <span className="app-title">Break Timer</span>
      </header>
      <main>
        {children}
      </main>
    </div>
  );
}