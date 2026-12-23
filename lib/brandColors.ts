export const brandColors = {
  blue: "#17549A",
  navy: "#0E3769",
  orange: "#F28C28",
  red: "#D63E2E",
  background: "#FFFFFF",
  softBackground: "#EEF3FA",
  border: "#D5DFEC",
  bodyText: "#1E293B",
  mutedText: "#475569",
  darkBackground: "#0B1E3A",
  darkSurface: "#12294D",
  darkText: "#FFFFFF",
  darkMutedText: "#B6C6DE",
  darkBlue: "#4C93E0",
  darkOrange: "#F59A3C",
  darkRed: "#E8503F",
  orangeText: "#B45309",
  success: "#15803D",
  successDark: "#86EFAC",
  error: "#B91C1C",
  errorDark: "#FCA5A5",
} as const;

export function withAlpha(hex: string, alpha: number) {
  const value = hex.replace("#", "");
  const red = Number.parseInt(value.slice(0, 2), 16);
  const green = Number.parseInt(value.slice(2, 4), 16);
  const blue = Number.parseInt(value.slice(4, 6), 16);

  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}
