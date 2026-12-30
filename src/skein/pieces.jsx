const ICONS = {
  work: "M3 7h13v11H3zM7 7V4h14v11h-5M3 14l4-3 3 3 2-2 4 3",
  download: "M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 20h14",
  hire: "M3 8h18v11H3zM9 8V5h6v3M3 13h18M12 12v2",
  back: "M15 5l-7 7 7 7",
  send: "M12 19.5V5M5.5 11.5L12 5l6.5 6.5",
  sound: "M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11",
  muted: "M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5",
  close: "M6 6l12 12M18 6L6 18",
};

export function Icon({ name, size = 24, stroke = 2 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

// Lets the light inside a glass pill follow the pointer (see .sk-option in skein.css).
export const followLight = (e, el = e.currentTarget) => {
  const b = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${(((e.clientX - b.left) / b.width) * 100).toFixed(1)}%`);
  el.style.setProperty("--my", `${(((e.clientY - b.top) / b.height) * 100).toFixed(1)}%`);
};

export function OptionPill({ as: Tag = "button", icon, label, text, innerRef, ...rest }) {
  return (
    <Tag ref={innerRef} className="sk-option sk-out" onPointerMove={(e) => followLight(e)} {...rest}>
      <span className="sk-option-icon">
        <Icon name={icon} size={25} stroke={1.7} />
      </span>
      <span>
        <span className="sk-option-label">{label}</span>
        <span className="sk-option-text">{text}</span>
      </span>
    </Tag>
  );
}

export function BackButton({ children = "Back", className = "", ...rest }) {
  return (
    <button type="button" className={`sk-back ${className}`} {...rest}>
      <Icon name="back" size={20} />
      {children}
    </button>
  );
}

// A case study's picture. `contain` is for device mockups with clear space around
// them; photos and full-bleed artwork fill the frame.
export const coverFit = (slug) => (slug === "fitlyn" ? "contain" : "cover");

export function Cover({ study, innerRef, className = "", alt = "", eager = false }) {
  return (
    <span ref={innerRef} className={`sk-cover ${className}`} data-fit={coverFit(study.slug)}>
      <img src={encodeURI(study.heroImage)} alt={alt} loading={eager ? "eager" : "lazy"} />
    </span>
  );
}

// A click we should handle in the app, as opposed to "open in a new tab".
export const plainClick = (e) =>
  !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1);
