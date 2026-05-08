import { useEffect, useState } from "react";
import {
  popularCourses,
  sidebarGroups,
  slides,
  type Slide,
} from "../../data/products";
import "./styles.css";

const slideClass: Record<Slide["theme"], string> = {
  ios: "kw-store-slide-ios",
  arthur: "kw-store-slide-arthur",
  live: "kw-store-slide-live",
  game: "kw-store-slide-game",
};

export function Store() {
  const [activeSide, setActiveSide] = useState<string>("showcase");
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSlideIndex((i) => (i + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="kw-store-root">
      <div className="kw-store-layout">
        <aside className="kw-store-side">
          {sidebarGroups.map((group) => (
            <div key={group.id}>
              <div className="kw-store-side-group-title">{group.title}</div>
              {group.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={
                    "kw-store-side-btn" +
                    (activeSide === item.id ? " kw-store-is-active" : "")
                  }
                  onClick={() => setActiveSide(item.id)}
                >
                  <span>{item.label}</span>
                  {item.count !== undefined && (
                    <span className="kw-store-side-count">{item.count}</span>
                  )}
                </button>
              ))}
            </div>
          ))}
        </aside>

        <div>
          <div className="kw-store-showcase">
            <div
              className="kw-store-showcase-track"
              style={{ transform: `translateX(-${slideIndex * 100}%)` }}
            >
              {slides.map((slide) => (
                <div
                  key={slide.id}
                  className={`kw-store-slide ${slideClass[slide.theme]}`}
                >
                  <div>
                    <div className="kw-store-slide-eyebrow">
                      {slide.eyebrow}
                    </div>
                    <div
                      className="kw-store-slide-name"
                      dangerouslySetInnerHTML={{ __html: slide.nameHtml }}
                    />
                    <div className="kw-store-slide-tagline">
                      {slide.tagline}
                    </div>
                    <div className="kw-store-slide-actions">
                      <button
                        type="button"
                        className="kw-store-btn kw-store-btn-lg kw-store-btn-white"
                      >
                        {slide.cta}
                      </button>
                    </div>
                  </div>
                  <div className="kw-store-slide-visual">{slide.visual}</div>
                </div>
              ))}
            </div>
            <div className="kw-store-show-controls">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Go to slide ${i + 1}`}
                  className={
                    "kw-store-show-dot" +
                    (i === slideIndex ? " kw-store-is-on" : "")
                  }
                  onClick={() => setSlideIndex(i)}
                />
              ))}
            </div>
          </div>

          <div className="kw-store-sec">
            <span>Popular courses</span>
            <span className="kw-store-sec-link">See all</span>
          </div>
          <div className="kw-store-course-grid">
            {popularCourses.map((c) => (
              <div key={c.id} className="kw-store-course-card">
                <div className={`kw-store-cover kw-store-cover-${c.color}`}>
                  {c.emoji}
                </div>
                <div className="kw-store-ttl">{c.title}</div>
                <div className="kw-store-meta">
                  {c.teacher} &middot; {c.lessons} lessons
                </div>
                <div className="kw-store-row">
                  <span
                    className={
                      "kw-store-price" +
                      (c.price === "Free" ? " kw-store-price-free" : "")
                    }
                  >
                    {c.price}
                  </span>
                  <button
                    type="button"
                    className={
                      "kw-store-add" +
                      (c.added ? " kw-store-is-added" : "")
                    }
                  >
                    {c.added ? "\u2713 Added" : "+ Add"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
