import type { CSSProperties } from "react";
import * as stylex from "@stylexjs/stylex";
import { astryxTokens } from "@dontkwo/astryx-ui/tokens.stylex";

export function sx(
  extraClass: string,
  ...styles: ReadonlyArray<stylex.StyleXStyles>
): { className?: string; style?: CSSProperties } {
  const res = stylex.props(...styles);
  const merged = [res.className, extraClass].filter(Boolean).join(" ");
  return { ...res, className: merged || undefined };
}

export const portfolioStyles = stylex.create({
  topActions: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: astryxTokens.sp2,
  },
  searchInput: {
    minHeight: astryxTokens.ctlMin,
    minWidth: astryxTokens.paneMin,
    padding: astryxTokens.padControl,
    borderRadius: astryxTokens.radius,
    borderWidth: astryxTokens.borderW,
    borderStyle: "solid",
    borderColor: astryxTokens.border,
    backgroundColor: astryxTokens.surfaceAlt,
    color: astryxTokens.text,
  },
  actionBtn: {
    minHeight: astryxTokens.ctlMin,
    padding: astryxTokens.padControl,
    borderRadius: astryxTokens.radius,
    borderWidth: astryxTokens.borderW,
    borderStyle: "solid",
    borderColor: astryxTokens.border,
    backgroundColor: astryxTokens.surfaceAlt,
    color: astryxTokens.text,
    cursor: "pointer",
    fontWeight: 500,
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  },
  primaryLink: {
    minHeight: astryxTokens.ctlMin,
    padding: astryxTokens.padControl,
    borderRadius: astryxTokens.radius,
    borderWidth: 0,
    backgroundColor: astryxTokens.accent,
    color: astryxTokens.accentText,
    cursor: "pointer",
    fontWeight: 600,
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  },
  filterRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: astryxTokens.sp2,
    paddingBottom: astryxTokens.sp2,
    borderBottomWidth: astryxTokens.borderW,
    borderBottomStyle: "solid",
    borderBottomColor: astryxTokens.border,
  },
  chipActive: {
    backgroundColor: astryxTokens.accent,
    borderColor: astryxTokens.accent,
    color: astryxTokens.accentText,
  },
  listPanel: {
    borderRadius: astryxTokens.radius,
    backgroundColor: astryxTokens.surface,
    borderWidth: astryxTokens.borderW,
    borderStyle: "solid",
    borderColor: astryxTokens.border,
  },
  appRow: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: astryxTokens.sp3,
    padding: astryxTokens.sp3,
    borderBottomWidth: astryxTokens.borderW,
    borderBottomStyle: "solid",
    borderBottomColor: astryxTokens.border,
  },
  appIdentity: {
    display: "flex",
    alignItems: "flex-start",
    gap: astryxTokens.sp3,
    flex: "1 1 var(--pane-min)",
    minWidth: 0,
  },
  appIcon: {
    width: astryxTokens.markSize,
    height: astryxTokens.markSize,
    borderRadius: astryxTokens.radius,
    objectFit: "cover",
    flexShrink: 0,
    backgroundColor: astryxTokens.surfaceAlt,
  },
  appTitle: {
    margin: 0,
    fontSize: astryxTokens.textMd,
    fontWeight: 600,
    color: astryxTokens.text,
  },
  appMeta: {
    fontSize: astryxTokens.textSm,
    color: astryxTokens.muted,
    marginTop: astryxTokens.sp1,
  },
  appDesc: {
    margin: 0,
    marginTop: astryxTokens.sp1,
    fontSize: astryxTokens.textSm,
    color: astryxTokens.text,
  },
  footer: {
    paddingTop: astryxTokens.sp2,
    fontSize: astryxTokens.textSm,
    color: astryxTokens.muted,
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: astryxTokens.sp2,
  },
});
