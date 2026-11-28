import { useReducer, useState } from "react";
import { Task } from "../types";

// Action kertoo reducerille millainen tehtävälistan muutos tehdään
type Action =
  | { type: "add"; task: Task }
  | { type: "toggle"; id: string }
  | { type: "remove"; id: string };

// Reducer muuttaa tehtävälistan tilaa actionin tyypin perusteella
function todoReducer(state: Task[], action: Action): Task[] {
  if (action.type === "add") {
    // Lisääminen tekee uuden taulukon, eikä muuta nykyistä tilaa suoraan
    return [...state, action.task];
  }

  if (action.type === "remove") {
    // Poistaminen jättää listaan kaikki paitsi valitun tehtävän
    return state.filter((task) => task.id !== action.id);
  }

  if (action.type === "toggle") {
    // map muuttaa vain tehtävää, jonka id vastaa actionin id:tä
    return state.map((task) =>
      task.id === action.id ? { ...task, done: !task.done } : task
    );
  }

  return state;
}

export function useTodos() {
  
  // dispatch lähettää actionit reducerille
  const [tasks, dispatch] = useReducer(todoReducer, []);
  // Tekstikenttä tarvitsee edelleen tavallisen useState-tilan
  const [text, setText] = useState("");

  // Tyhjää tehtävää ei lisätä listaan
  function addTask() {
    const trimmedText = text.trim();

    if (trimmedText.length === 0) {
      return;
    }

    dispatch({
      type: "add",
      task: {
        id: Date.now().toString(),
        text: trimmedText,
        done: false
      }
    });
    // Onnistuneen lisäyksen jälkeen syötekenttä tyhjennetään
    setText("");
  }

  // Valmis/ei valmis -vaihto toteutetaan "toggle"-actionina
  function toggleTask(id: string) {
    dispatch({ type: "toggle", id });
  }

  // Lähettää poistettavan tehtävän id:n reducerille
  function removeTask(id: string) {
    dispatch({ type: "remove", id });
  }

  // Hook kokoaa tilan ja toiminnot yhteen palautusobjektiin
  // AsyncStoragea ei käytetä: sivulle tehty data säilyy vain sovelluksen muistissa
  return {
    tasks,
    text,
    setText,
    addTask,
    toggleTask,
    removeTask
  };
}
