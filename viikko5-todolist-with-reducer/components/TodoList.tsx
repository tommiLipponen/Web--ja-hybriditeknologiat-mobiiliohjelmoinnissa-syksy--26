import { FlatList, StyleSheet, Text, View } from "react-native";
import { Task } from "../types";
import TodoRow from "./TodoRow";

// Lista vastaanottaa reducerin tilan ja komennot sen muuttamiseen
type TodoListProps = {
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onRemoveTask: (id: string) => void;
};

export default function TodoList({
  tasks,
  onToggleTask,
  onRemoveTask
}: TodoListProps) {
  return (
    // FlatList piirtää reducerin tehtävätaulukon riveinä
    <FlatList
      data={tasks}
      keyExtractor={(task) => task.id}
      contentContainerStyle={styles.list}
      // Tehtävän oma id välitetään oikealle hook-funktiolle
      renderItem={({ item }) => (
        <TodoRow
          task={item}
          onToggle={() => onToggleTask(item.id)}
          onRemove={() => onRemoveTask(item.id)}
        />
      )}
      // Tämä näyttö näkyy vain silloin, kun reducerissa ei ole tehtäviä
      ListEmptyComponent={
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No tasks yet</Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 16
  },
  emptyContainer: {
    paddingVertical: 16,
    alignItems: "center"
  },
  emptyText: {
    color: "#777777"
  }
});
