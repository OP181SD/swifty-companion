import { View, Text } from "react-native";
import type { Project } from "../types/user";

export function ProjectItem({ project }: { project: Project }) {
  const inProgress = project.passed === null;
  const markColor = project.passed ? "text-[#5cb85c]" : "text-red-600";

  return (
    <View className="flex-row items-center justify-between border-b border-slate-100 py-4">
      <Text
        className="flex-1 pr-3 text-base font-semibold text-[#00babc]"
        numberOfLines={1}
      >
        {project.name}
      </Text>

      {inProgress ? (
        <Text className="text-lg text-slate-400">◷</Text>
      ) : (
        <View className="flex-row items-center">
          <Text className={`mr-1 text-base ${markColor}`}>
            {project.passed ? "✓" : "✗"}
          </Text>
          <Text className={`text-base font-bold ${markColor}`}>
            {project.mark ?? "—"}
          </Text>
        </View>
      )}
    </View>
  );
}
