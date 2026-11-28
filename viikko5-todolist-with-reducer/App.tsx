import { StatusBar } from "expo-status-bar";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import { useTodos } from "./hooks/useTodos";

export default function App() {
  // UseTodos sisältää tilan ja funktiot
  const todos = useTodos();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.title}>Simple Todo</Text>
      </View>
      {/* App välittää hookin arvot alakomponenteille propseina */}
      <TodoInput
        text={todos.text}
        onChangeText={todos.setText}
        onAddTask={todos.addTask}
      />
      {/* Reducerin tehtävälista piirretään TodoList-komponentissa */}
      <TodoList
        tasks={todos.tasks}
        onToggleTask={todos.toggleTask}
        onRemoveTask={todos.removeTask}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f3f3f3"
  },
  header: {
    height: 64,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#6750a4"
  },
  title: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "bold"
  },
});
