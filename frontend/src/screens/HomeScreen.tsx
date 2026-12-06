import { useState } from "react";
import { View, Text, ActivityIndicator } from "react-native";
import { StartButton } from "../components/StartButton";
import { SearchBar } from "../components/SearchBar";
import { ProfileScreen } from "./ProfileScreen";
import { useUserSearch } from "../hooks/useUserSearch";

export function HomeScreen() {
  const [started, setStarted] = useState(false);
  const { user, error, loading, search, reset } = useUserSearch();

  function goHome() {
    reset();
    setStarted(false);
  }

  if (user) {
    return <ProfileScreen user={user} onBack={reset} onHome={goHome} />;
  }

  return (
    <View className="flex-1 items-center bg-white px-6 pt-24">
      <View className="w-full max-w-xl items-center">
        <Text className="text-4xl font-bold tracking-tight text-slate-900">
          Swifty Companion
        </Text>
        <Text className="mb-10 mt-2 text-base text-slate-500">
          Recherchez le profil d'un étudiant 42
        </Text>

        {started ? (
          <>
            <SearchBar onSearch={search} />
            {loading && <ActivityIndicator className="mt-4" color="#0f172a" />}
            {error && <Text className="mt-4 text-red-600">{error}</Text>}
          </>
        ) : (
          <StartButton onPress={() => setStarted(true)} />
        )}
      </View>
    </View>
  );
}
