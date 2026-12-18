import {
  typography,
  useColors,
  type TextColor,
  type TextVariant,
} from "@/theme/theme";
import { Text, type TextProps } from "react-native";

type AppTextProps = TextProps & {
  variant?: TextVariant;
  color?: TextColor;
};

export function AppText({
  variant = "body",
  color = "primary",
  style,
  ...rest
}: AppTextProps) {
  const colors = useColors();
  return (
    <Text
      maxFontSizeMultiplier={1.6}
      {...rest}
      style={[typography[variant], { color: colors.text[color] }, style]}
    />
  );
}
