import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

// Komponentti saa tekstin ja tapahtumat propseina useTodos-hookilta
type TodoInputProps = {
  text: string;
  onChangeText: (text: string) => void;
  onAddTask: () => void;
};

export default function TodoInput({
  text,
  onChangeText,
  onAddTask
}: TodoInputProps) {
  return (
    <View style={styles.container}>
      {/* Syötteestä lähetetään teksti hookin tilaan */}
      <TextInput
        style={styles.input}
        placeholder="Add a new task"
        value={text}
        onChangeText={onChangeText}
        onSubmitEditing={onAddTask}
        returnKeyType="done"
      />
      {/* Add kutsuu hookissa määriteltyä addTask-funktiota */}
      <Pressable style={styles.button} onPress={onAddTask}>
        <Text style={styles.buttonText}>Add</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 16,
    backgroundColor: "#ffffff"
  },
  input: {
    flex: 1,
    height: 44,
    marginRight: 10,
    paddingHorizontal: 10,
    borderColor: "#cccccc",
    borderWidth: 1,
    borderRadius: 4,
    backgroundColor: "#ffffff"
  },
  button: {
    height: 44,
    paddingHorizontal: 16,
    justifyContent: "center",
    borderRadius: 4,
    backgroundColor: "#2e8b57"
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "bold"
  }
});
