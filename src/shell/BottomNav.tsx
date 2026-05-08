import { Icon, type IconName } from "../components/ui/Icon";
import "./BottomNav.css";

export type NavTab = "home" | "library" | "scan" | "decks" | "stats";

interface BottomNavProps {
  active: NavTab;
  onChange: (tab: NavTab) => void;
  onScan: () => void;
}

interface NavItem {
  key: NavTab;
  icon: IconName;
  label: string;
  cam?: boolean;
}

const ITEMS: NavItem[] = [
  { key: "home",    icon: "house.fill",            label: "Home" },
  { key: "library", icon: "books.vertical.fill",   label: "Library" },
  { key: "scan",    icon: "camera.fill",           label: "Scan", cam: true },
  { key: "decks",   icon: "rectangle.stack.fill",  label: "Decks" },
  { key: "stats",   icon: "chart.bar.fill",        label: "Stats" },
];

export function BottomNav({ active, onChange, onScan }: BottomNavProps) {
  return (
    <nav className="kasm-nav">
      {ITEMS.map((it) => {
        const isActive = active === it.key;
        return (
          <button
            key={it.key}
            className={`kasm-nav-btn${isActive && !it.cam ? " active" : ""}${it.cam ? " cam" : ""}`}
            onClick={() => (it.cam ? onScan() : onChange(it.key))}
          >
            <Icon name={it.icon} size={22} />
            <div className="kasm-nav-lbl">{it.label}</div>
          </button>
        );
      })}
    </nav>
  );
}
