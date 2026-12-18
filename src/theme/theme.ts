import { useColorScheme } from "react-native";
import { fonts, palette } from "./tokens";

const light = {
  bg: { canvas: palette.white50, surface: palette.white },
  text: {
    primary: palette.gray900,
    muted: palette.gray600,
    onAccent: palette.white,
  },
  border: { subtle: palette.white100 },
  accent: { primary: palette.primaryBlue, secondary: palette.secondaryBlue },
  status: { error: palette.errorRed },
};

export type ThemeColors = typeof light;

const dark: ThemeColors = {
  bg: { canvas: palette.gray300, surface: palette.black },
  text: {
    primary: palette.white100,
    muted: palette.white50,
    onAccent: palette.black,
  },
  border: { subtle: palette.white50 },
  accent: { primary: palette.primaryBlue, secondary: palette.secondaryBlue },
  status: { error: palette.errorRed },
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
