import { useState } from "react";
import { View, TextInput, Pressable, Text } from "react-native";

type Props = {
  onSearch: (login: string) => void;
};

export function SearchBar({ onSearch }: Props) {
  const [login, setLogin] = useState("");

  const submit = () => onSearch(login.trim());

  return (
    <View className="w-full flex-row items-center gap-2">
      <TextInput
        className="flex-1 rounded-lg border border-slate-300 px-4 py-3 text-base text-slate-900"
        placeholder="Entrer un login 42"
        placeholderTextColor="#94a3b8"
        autoCapitalize="none"
        autoCorrect={false}
        value={login}
        onChangeText={setLogin}
        onSubmitEditing={submit}
        returnKeyType="search"
      />
      <Pressable className="rounded-lg bg-slate-900 px-4 py-3" onPress={submit}>
        <Text className="font-semibold text-white">Rechercher</Text>
      </Pressable>
    </View>
  );
}
