import { Pressable, Text, ViewStyle } from "react-native";

type Props = {
  children: string;
  onPress?: () => void;
  disabled?: boolean;
  style?: ViewStyle;
  variant?: "primary" | "ghost";
};

export default function Button({
  children,
  onPress,
  disabled,
  style,
  variant = "primary"
}: Props) {
  const base =
    "px-5 py-3 rounded-2xl text-center font-semibold " +
    (variant === "primary"
      ? "bg-brand text-white"
      : "bg-transparent text-white border border-neutral-700");
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={`${base} ${disabled ? "opacity-50" : ""}`}
      style={style}
    >
      <Text>{children}</Text>
    </Pressable>
  );
}
