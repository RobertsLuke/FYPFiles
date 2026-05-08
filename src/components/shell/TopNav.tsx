import { ResponsiveBrand } from "../ui/BrandLogo";
import { Icon, type IconName } from "../ui/Icon";
import { useAuth, type Roles } from "../../contexts/AuthContext";
import "./TopNav.css";

export type NavSection = "home" | "store" | "learn" | "teach" | "create" | "analyse" | "teaching-analysis" | "profile" | "session";

interface NavItem {
  key: NavSection;
  label: string;
  icon: IconName;
}

const ITEMS: NavItem[] = [
  { key: "home",    label: "Home",    icon: "house.fill" },
  { key: "store",   label: "Store",   icon: "books.vertical.fill" },
  { key: "learn",   label: "Learn",   icon: "rectangle.stack.fill" },
  { key: "teach",   label: "Teach",   icon: "calendar" },
  { key: "create",  label: "Create",  icon: "play.fill" },
  { key: "analyse", label: "Analyse", icon: "chart.bar.fill" },
  { key: "teaching-analysis", label: "Teaching", icon: "building.2" },
];

interface Props {
  active: NavSection;
  roles: Roles;
  onChange: (s: NavSection) => void;
  onProfileClick: () => void;
  onSettingsClick: () => void;
}

export function TopNav({ active, onChange, onProfileClick, onSettingsClick }: Props) {
  const { profile } = useAuth();

  // Create is excluded from v1.
  const visible = ITEMS.filter((it) => {
    if (it.key === "create") return false;
    return true;
  });

  return (
    <header className="kw-topnav">
      <button className="kw-topnav-brand" onClick={() => onChange("home")} aria-label="KASM home">
        <ResponsiveBrand />
      </button>

      <nav className="kw-topnav-tabs">
        {visible.map((it) => (
          <button
            key={it.key}
            className={`kw-topnav-tab${active === it.key ? " active" : ""}`}
            onClick={() => onChange(it.key)}
          >
            <Icon name={it.icon} size={17} />
            <span>{it.label}</span>
          </button>
        ))}
      </nav>

      <div className="kw-topnav-right">
        <button className="kw-topnav-icon" onClick={onSettingsClick} aria-label="Settings">
          <Icon name="gear" size={18} />
        </button>
        <button className="kw-topnav-profile" onClick={onProfileClick} aria-label="Profile">
          <span className="avatar">{profile?.avatarInitial ?? "?"}</span>
        </button>
      </div>
    </header>
  );
}
