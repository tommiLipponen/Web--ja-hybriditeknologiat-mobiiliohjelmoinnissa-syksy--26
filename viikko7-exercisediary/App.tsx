import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View
} from "react-native";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";
import ExerciseCard from "./components/ExerciseCard";
import ExerciseFilters from "./components/ExerciseFilters";
import { useExercises } from "./hooks/useExercises";

export default function App() {
  return (
    <SafeAreaProvider>
      <ExerciseDiary />
    </SafeAreaProvider>
  );
}

function ExerciseDiary() {
  // Turva-alueet estävät sisältöä peittämästä puhelimen järjestelmäpalkkeja.
  const insets = useSafeAreaInsets();
  const {
    // Hook hoitaa lataustilan, virheet ja Azuresta saadut harjoitteet.
    exercises,
    errorMessage,
    isLoading,
    isRefreshing,
    loadExercises
  } = useExercises();
  const [sportFilter, setSportFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");

  const sportOptions = Array.from(
    new Set(exercises.map((exercise) => exercise.exerciseType.exerciseName))
  ).sort((a, b) => a.localeCompare(b, "fi"));
  const locationOptions = Array.from(
    new Set(
      exercises.map(
        (exercise) =>
          `${exercise.location.place}, ${exercise.location.city}`
      )
    )
  ).sort((a, b) => a.localeCompare(b, "fi"));
  // Suodatus tehdään paikallisesti jo ladatusta harjoitetaulukosta.
  const filteredExercises = exercises.filter((exercise) => {
    const location = `${exercise.location.place}, ${exercise.location.city}`;

    return (
      (!sportFilter || exercise.exerciseType.exerciseName === sportFilter) &&
      (!locationFilter || location === locationFilter)
    );
  });

  function clearFilters() {
    setSportFilter("");
    setLocationFilter("");
  }

  return (
    <View
      style={[
        styles.safeArea,
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom + 20
        }
      ]}
    >
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.title}>Exercise diary</Text>
        <Text style={styles.subtitle}>Harjoitteet Azure-palvelimelta</Text>
      </View>

      <ExerciseFilters
        // Komponentti saa vaihtoehdot ja palauttaa valinnat App.tsx:n tilaan.
        filteredCount={filteredExercises.length}
        locationFilter={locationFilter}
        locationOptions={locationOptions}
        onClear={clearFilters}
        onLocationChange={setLocationFilter}
        onSportChange={setSportFilter}
        sportFilter={sportFilter}
        sportOptions={sportOptions}
        totalCount={exercises.length}
      />

      {isLoading ? (
        <View style={styles.centered}>
          <ActivityIndicator color="#1d4ed8" size="large" />
          <Text style={styles.loadingText}>Haetaan harjoitteita...</Text>
        </View>
      ) : errorMessage ? (
        <View style={styles.centered}>
          <Text style={styles.errorText}>{errorMessage}</Text>
          <Pressable onPress={() => loadExercises()} style={styles.retryButton}>
            <Text style={styles.retryButtonText}>Yritä uudelleen</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          // Näytetään vain suodatetut harjoitteet ja jokainen harjoite omassa kortissaan.
          contentContainerStyle={styles.listContent}
          data={filteredExercises}
          keyExtractor={(item) => item.exerciseId}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              Hakuehdoilla ei löytynyt harjoitteita.
            </Text>
          }
          refreshControl={
            <RefreshControl
              onRefresh={() => loadExercises(true)}
              refreshing={isRefreshing}
            />
          }
          renderItem={({ item }) => <ExerciseCard exercise={item} />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#ffffff"
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 18,
    backgroundColor: "#1d4ed8"
  },
  title: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "bold"
  },
  subtitle: {
    marginTop: 4,
    color: "#dbeafe",
    fontSize: 14
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#f1f5f9"
  },
  loadingText: {
    marginTop: 12,
    color: "#475569"
  },
  errorText: {
    marginBottom: 16,
    color: "#b91c1c",
    fontSize: 16,
    textAlign: "center"
  },
  retryButton: {
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 6,
    backgroundColor: "#1d4ed8"
  },
  retryButtonText: {
    color: "#ffffff",
    fontWeight: "bold"
  },
  listContent: {
    padding: 12,
    paddingBottom: 28,
    backgroundColor: "#f1f5f9"
  },
  emptyText: {
    marginTop: 32,
    color: "#475569",
    fontSize: 16,
    textAlign: "center"
  }
});
