import { type ReactNode } from "react";
import { BrandRow } from "./BrandRow";
import { BottomNav, type NavTab } from "./BottomNav";
import "./AppShell.css";

interface AppShellProps {
  userName: string;
  activeTab: NavTab;
  onTabChange: (t: NavTab) => void;
  onScan: () => void;
  onProfileClick: () => void;
  /** Hide the brand row (e.g. during AR/chat/deck). Nav still renders unless hideNav. */
  hideBrand?: boolean;
  hideNav?: boolean;
  children: ReactNode;
}

export function AppShell({
  userName,
  activeTab,
  onTabChange,
  onScan,
  onProfileClick,
  hideBrand,
  hideNav,
  children,
}: AppShellProps) {
  return (
    <div className="kasm-shell">
      {!hideBrand && <BrandRow userName={userName} onProfileClick={onProfileClick} />}
      <main className={`kasm-page${hideNav ? " no-nav" : ""}`}>{children}</main>
      {!hideNav && <BottomNav active={activeTab} onChange={onTabChange} onScan={onScan} />}
    </div>
  );
}
