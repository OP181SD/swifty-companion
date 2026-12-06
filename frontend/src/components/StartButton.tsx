import { Pressable, Text } from "react-native";

type Props = {
  onPress: () => void;
};

export function StartButton({ onPress }: Props) {
  return (
    <Pressable className="rounded-lg bg-slate-900 px-8 py-4" onPress={onPress}>
      <Text className="text-lg font-semibold text-white">Commencer</Text>
    </Pressable>
  );
}
