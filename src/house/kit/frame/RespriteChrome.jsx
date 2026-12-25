// The Resprite frame's chrome rows (owner, 2026-11-28: "roll full steam
// ahead with the Resprite formatting"). Built to the Resprite Prototype
// (/mnt/project-files/pixel-ui/shell-spec/resprite-prototype.src.html):
//
//   ToolRow   a dense row of icon tools under the header (bevelled chrome)
//   Rail      the pages, top to bottom down the left edge, with Support
//             on it (one tap away on every screen) and "Every page" at
//             the foot
//   ToolCorner Home, where the tool row meets the rail
//   ToolButton one 44 px tool: an icon, an optional short label, its name
//             as its accessible name and tooltip
//
// Colours come from the house roles (panel, outline, bevels), so the cream
// theme and Night both paint it; the layout never changes with the theme.

import React from "react";
import { Link } from "react-router-dom";
import HouseIcon from "@/house/tokens/HouseIcon";
import "./resprite.css";

export function ToolButton({ icon, label, name, text, onClick, to, current = false, pressed, expanded, haspopup, tour, disabledReason, className = "" }) {
  const off = !!disabledReason;
  const body = (
    <>
      <HouseIcon icon={icon} size="tool" />
      {text ? <span className="hk-tool-text">{text}</span> : null}
      {/* The name under the icon, drawn only while the bar is dragged big
          enough to hold it (resprite.css); the button is always named. */}
      {text ? null : <span className="hk-tool-name" aria-hidden="true">{name || label}</span>}
    </>
  );
  const common = {
    className: `hk-tool${text ? " hk-tool--text" : ""}${className ? ` ${className}` : ""}`,
    title: off ? `${label}: ${disabledReason}` : label,
    "aria-label": text && text === label ? undefined : label,
    "data-current": current || undefined,
    "data-tour": tour,
  };
  if (to) return <Link {...common} to={to} aria-current={current ? "page" : undefined}>{body}</Link>;
  return (
    <button type="button" {...common} aria-pressed={pressed} aria-expanded={expanded} aria-haspopup={haspopup}
      aria-disabled={off || undefined}
      onClick={(e) => { if (off) { e.preventDefault(); return; } onClick?.(e); }}>
      {body}
      {off ? <span className="hk-sr">{disabledReason}</span> : null}
    </button>
  );
}

// The File menu's door: the logo art at the left of the header (owner,
// 2026-11-28: "the logo = the File menu": every page, search, quick jump).
// Over the sprite wave the logo is part of the art; without it (wave off
// or smooth) the button draws the logo itself (`children`).
export function FileButton({ label, expanded, onClick, children }) {
  return (
    <button type="button" className="hk-file" data-tour="house-file" data-own={children ? "" : undefined} title={label} aria-label={label}
      aria-haspopup="dialog" aria-expanded={expanded} onClick={onClick}>
      {children}
    </button>
  );
}

export const ToolSep = () => <span className="hk-tool-sep" aria-hidden="true" />;
/** Home, in the corner where the tool row meets the side bar (owner's drawing). */
export const ToolCorner = ({ children }) => <span className="hk-tool-corner">{children}</span>;
export const ToolPush = () => <span className="hk-tool-push" aria-hidden="true" />;

export function ToolRow({ label, side, children }) {
  return <div className="hk-toolrow" data-bar="tools" data-side={side} role="toolbar" aria-label={label}>{children}</div>;
}

export function Rail({ label = "Pages", children }) {
  return <nav className="hk-rail" data-bar="rail" aria-label={label}>{children}</nav>;
}
