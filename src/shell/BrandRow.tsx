import { useEffect, useRef } from "react";
import { Logo } from "../components/ui/Logo";
import { Icon } from "../components/ui/Icon";
import "./BrandRow.css";

interface BrandRowProps {
  userName: string;
  onProfileClick?: () => void;
}

function greetingFor(d = new Date()): string {
  const h = d.getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export function BrandRow({ userName, onProfileClick }: BrandRowProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const target = el.querySelector<HTMLSpanElement>(".kasm-greet-typed");
    if (!target) return;

    const greet = greetingFor();
    const full = `${greet} ${userName}`;
    let i = 0;
    let timer: number | null = null;

    const tick = () => {
      const shown = full.slice(0, i);
      if (i > greet.length) {
        target.innerHTML = `<span class="kasm-greet-muted">${shown.slice(0, greet.length)}</span>${shown.slice(greet.length)}`;
      } else {
        target.innerHTML = `<span class="kasm-greet-muted">${shown}</span>`;
      }
      if (i > full.length) {
        el.querySelector(".kasm-greet-caret")?.classList.add("done");
        return;
      }
      i++;
      timer = window.setTimeout(tick, 55 + Math.random() * 40);
    };
    const start = window.setTimeout(tick, 200);
    return () => {
      window.clearTimeout(start);
      if (timer) window.clearTimeout(timer);
    };
  }, [userName]);

  return (
    <div ref={ref} className="kasm-brand-row">
      <Logo size="md" />
      <div className="kasm-greet">
        <span className="kasm-greet-typed"></span>
        <span className="kasm-greet-caret"></span>
      </div>
      <button className="kasm-profile-btn" onClick={onProfileClick} aria-label="Profile">
        <Icon name="person.crop.circle.fill" size={22} />
      </button>
    </div>
  );
}
