import { useState } from "react";
import { View, Text, Image, ScrollView, Pressable } from "react-native";
import type { User } from "../types/user";
import { SkillBar } from "../components/SkillBar";
import { ProjectItem } from "../components/ProjectItem";
import { imageUrl, API_HEADERS } from "../services/api";

type Props = {
  user: User;
  onBack: () => void;
  onHome: () => void;
};

type Tab = "skills" | "projects";

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View className="flex-row justify-between border-b border-slate-100 py-2">
      <Text className="text-sm text-slate-500">{label}</Text>
      <Text className="text-sm font-medium text-slate-800">{value}</Text>
    </View>
  );
}

function TabButton({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      className={`flex-1 border-b-2 py-3 ${
        active ? "border-[#00babc]" : "border-slate-200"
      }`}
      onPress={onPress}
    >
      <Text
        className={`text-center text-base font-semibold ${
          active ? "text-[#00babc]" : "text-slate-400"
        }`}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function ProfileScreen({ user, onBack, onHome }: Props) {
  const [tab, setTab] = useState<Tab>("projects");

  return (
    <ScrollView
      className="flex-1 bg-white"
      contentContainerClassName="w-full max-w-2xl self-center px-6 pb-10"
    >
      <View className="flex-row items-center justify-between py-4">
        <Pressable onPress={onBack}>
          <Text className="text-base font-semibold text-slate-900">
            ← Retour
          </Text>
        </Pressable>
        <Pressable onPress={onHome}>
          <Text className="text-base font-semibold text-[#00babc]">Accueil</Text>
        </Pressable>
      </View>

      <View className="items-center">
        {user.image ? (
          <Image
            source={{
              uri: imageUrl(user.image) ?? undefined,
              headers: API_HEADERS,
            }}
            resizeMode="cover"
            style={{ width: 112, height: 112, borderRadius: 56 }}
            className="bg-slate-200"
          />
        ) : (
          <View className="h-28 w-28 rounded-full bg-slate-200" />
        )}
        <Text className="mt-3 text-2xl font-bold text-slate-900">
          {user.login}
        </Text>
        <Text className="text-sm text-slate-500">Niveau {user.level}</Text>
      </View>

      <View className="mt-6">
        <InfoRow label="Email" value={user.email} />
        <InfoRow label="Niveau" value={String(user.level)} />
        <InfoRow label="Wallet" value={`${user.wallet} ₳`} />
        <InfoRow label="Localisation" value={user.location ?? "Hors ligne"} />
      </View>

      <View className="mt-8 flex-row">
        <TabButton
          label="Projets"
          active={tab === "projects"}
          onPress={() => setTab("projects")}
        />
        <TabButton
          label="Compétences"
          active={tab === "skills"}
          onPress={() => setTab("skills")}
        />
      </View>

      <View className="mt-4">
        {tab === "projects" ? (
          user.projects.length > 0 ? (
            user.projects.map((project, index) => (
              <ProjectItem key={`${project.name}-${index}`} project={project} />
            ))
          ) : (
            <Text className="text-sm text-slate-500">Aucun projet</Text>
          )
        ) : user.skills.length > 0 ? (
          user.skills.map((skill) => <SkillBar key={skill.name} skill={skill} />)
        ) : (
          <Text className="text-sm text-slate-500">Aucune compétence</Text>
        )}
      </View>
    </ScrollView>
  );
}
