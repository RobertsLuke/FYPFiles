import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";

interface Props {
  onSend: (text: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

/**
 * Locked v4 floating pill input from lesson-input-v1. Auto-grows up to 120px,
 * send button brightens once there's text, Enter sends / Shift+Enter = newline.
 */
export function PillInput({ onSend, disabled, placeholder = "Reply to Arthur…" }: Props) {
  const taRef = useRef<HTMLTextAreaElement>(null);
  const [value, setValue] = useState("");
  const hasText = value.trim().length > 0;

  useEffect(() => {
    const ta = taRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = Math.min(ta.scrollHeight, 120) + "px";
  }, [value]);

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    const text = value.trim();
    if (!text || disabled) return;
    onSend(text);
    setValue("");
  };

  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <div className="pill-wrap">
      <form className={`pill-input${hasText ? " has-text" : ""}`} onSubmit={submit}>
        <textarea
          ref={taRef}
          rows={1}
          placeholder={disabled ? "Arthur is thinking…" : placeholder}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKey}
          disabled={disabled}
          spellCheck
        />
        <button type="submit" className="send" aria-label="Send" disabled={!hasText || disabled}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="19" x2="12" y2="5" />
            <polyline points="5 12 12 5 19 12" />
          </svg>
        </button>
      </form>
    </div>
  );
}
