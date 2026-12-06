import { buildLegacyTheme } from "sanity";

const props = {
  "--db-white": "#ffffff",
  "--db-surface": "#faf8f5",
  "--db-ink": "#1a1816",
  "--db-muted": "#6e665e",
  "--db-bronze": "#9a7653",
  "--db-bronze-dark": "#7d5d3f",
  "--db-border": "#eae4dc",
  "--db-danger": "#b91c1c",
  "--db-success": "#15803d",
  "--db-warn": "#b45309",
};

export const studioTheme = buildLegacyTheme({
  "--black": props["--db-ink"],
  "--white": props["--db-white"],

  "--gray": props["--db-muted"],
  "--gray-base": props["--db-muted"],

  "--component-bg": props["--db-white"],
  "--component-text-color": props["--db-ink"],

  "--brand-primary": props["--db-bronze"],

  "--default-button-color": props["--db-ink"],
  "--default-button-primary-color": props["--db-bronze"],
  "--default-button-success-color": props["--db-success"],
  "--default-button-warning-color": props["--db-warn"],
  "--default-button-danger-color": props["--db-danger"],

  "--state-info-color": props["--db-bronze"],
  "--state-success-color": props["--db-success"],
  "--state-warning-color": props["--db-warn"],
  "--state-danger-color": props["--db-danger"],

  "--main-navigation-color": props["--db-surface"],
  "--main-navigation-color--inverted": props["--db-ink"],

  "--focus-color": props["--db-bronze-dark"],
});
