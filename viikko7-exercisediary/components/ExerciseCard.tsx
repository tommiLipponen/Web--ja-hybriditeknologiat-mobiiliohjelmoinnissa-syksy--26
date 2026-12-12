import { StyleSheet, Text, View } from "react-native";
import { Exercise } from "../types";

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("fi-FI");
}

function formatDistance(meters: number | null) {
  if (meters === null) {
    return "Ei matkaa";
  }

  return meters >= 1000
    ? `${(meters / 1000).toFixed(1)} km`
    : `${meters} m`;
}

type ExerciseCardProps = {
  exercise: Exercise;
};

export default function ExerciseCard({ exercise }: ExerciseCardProps) {
  // App.tsx välittää yhden harjoitteen tämän komponentin propsina.
  // Kortti muotoilee harjoitteen tiedot lukukelpoiseen näkymään.
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>{exercise.exerciseType.exerciseName}</Text>
          <Text style={styles.location}>
            {exercise.location.place}, {exercise.location.city}
          </Text>
        </View>
        <Text style={styles.date}>{formatDate(exercise.startTime)}</Text>
      </View>

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{exercise.duration ?? "-"} min</Text>
          <Text style={styles.statLabel}>Kesto</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>
            {formatDistance(exercise.metersTraveled)}
          </Text>
          <Text style={styles.statLabel}>Matka</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>
            {exercise.caloriesBurned ?? "-"} kcal
          </Text>
          <Text style={styles.statLabel}>Energia</Text>
        </View>
      </View>

      <Text style={styles.notes}>
        {exercise.notes || "Ei muistiinpanoja"}
      </Text>
      <Text style={styles.heartRate}>
        Keskimääräinen syke: {exercise.bmpCount ?? "-"} bpm
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#dbe3ee",
    borderRadius: 8,
    backgroundColor: "#ffffff"
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between"
  },
  titleContainer: {
    flex: 1,
    paddingRight: 8
  },
  title: {
    color: "#0f172a",
    fontSize: 20,
    fontWeight: "bold"
  },
  location: {
    marginTop: 3,
    color: "#475569"
  },
  date: {
    color: "#1d4ed8",
    fontWeight: "bold"
  },
  stats: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#e2e8f0"
  },
  stat: {
    flex: 1
  },
  statValue: {
    color: "#0f172a",
    fontSize: 16,
    fontWeight: "bold"
  },
  statLabel: {
    marginTop: 2,
    color: "#64748b",
    fontSize: 12
  },
  notes: {
    marginTop: 12,
    color: "#334155",
    fontSize: 15
  },
  heartRate: {
    marginTop: 8,
    color: "#64748b",
    fontSize: 13
  }
});
