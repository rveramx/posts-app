import { useColorScheme } from "react-native";
import { fonts, palette } from "./tokens";

const light = {
  bg: { canvas: palette.white50, surface: palette.white },
  text: {
    primary: palette.gray900,
    muted: palette.gray600,
    onAccent: palette.white,
    error: palette.errorRed,
  },
  border: { subtle: palette.white100 },
  accent: { primary: palette.primaryBlue, secondary: palette.secondaryBlue },
};

export type ThemeColors = typeof light;

const dark: ThemeColors = {
  bg: { canvas: palette.black, surface: palette.gray900 },
  text: {
    primary: palette.white100,
    muted: palette.gray300,
    onAccent: palette.white,
    error: palette.errorRed,
  },
  border: { subtle: palette.gray600 },
  accent: { primary: palette.secondaryBlue, secondary: palette.secondaryBlue },
};

export function useColors() {
  return useColorScheme() === "dark" ? dark : light;
}

export const typography = {
  title: { fontFamily: fonts.semibold, fontSize: 20, lineHeight: 26 },
  body: { fontFamily: fonts.regular, fontSize: 15, lineHeight: 22 },
  caption: { fontFamily: fonts.medium, fontSize: 13, lineHeight: 18 },
};

export type TextVariant = keyof typeof typography;
export type TextColor = keyof ThemeColors["text"];
