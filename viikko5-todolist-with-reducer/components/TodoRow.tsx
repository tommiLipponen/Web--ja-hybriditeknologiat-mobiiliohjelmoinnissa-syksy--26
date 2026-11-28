import { Pressable, StyleSheet, Text, View } from "react-native";
import { Task } from "../types";

type TodoRowProps = {
  task: Task;
  onToggle: () => void;
  onRemove: () => void;
};

export default function TodoRow({
  task,
  onToggle,
  onRemove
}: TodoRowProps) {
  return (
    <View style={styles.row}>
      {/* Tehtävän tekstiä painamalla tila vaihtuu tehdyksi tai tekemättömäksi */}
      <Pressable style={styles.taskButton} onPress={onToggle}>
        <Text style={[styles.taskText, task.done && styles.doneText]}>
          {task.text}
        </Text>
      </Pressable>
      {/* Remove lähettää poistokäskyn reducerille */}
      <Pressable onPress={onRemove}>
        <Text style={styles.removeText}>Remove</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 48,
    marginBottom: 8,
    paddingHorizontal: 12,
    borderRadius: 4,
    backgroundColor: "#ffffff"
  },
  taskButton: {
    flex: 1,
    paddingVertical: 12
  },
  taskText: {
    color: "#222222",
    fontSize: 16
  },
  doneText: {
    color: "#999999",
    textDecorationLine: "line-through"
  },
  removeText: {
    marginLeft: 12,
    color: "#c62828"
  }
});
