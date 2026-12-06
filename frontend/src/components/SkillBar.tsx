import { View, Text } from "react-native";
import type { Skill } from "../types/user";

export function SkillBar({ skill }: { skill: Skill }) {
  const pct = Math.min(skill.percent, 100);

  return (
    <View className="mb-5">
      <View className="mb-2 flex-row items-end justify-between">
        <Text className="text-base font-semibold text-slate-800">
          {skill.name}
        </Text>
        <Text className="text-sm font-bold text-[#00babc]">
          {skill.percent.toFixed(1)}%
        </Text>
      </View>

      <View className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
        <View
          className="h-2.5 rounded-full bg-[#00babc]"
          style={{ width: `${pct}%` }}
        />
      </View>

      <Text className="mt-1 text-xs text-slate-400">
        Niveau {skill.level.toFixed(2)}
      </Text>
    </View>
  );
}
