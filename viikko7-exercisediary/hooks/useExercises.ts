import { useEffect, useState } from "react";
import { Exercise } from "../types";

const EXERCISES_URL =
  "https://exercisediarytomppa.azurewebsites.net/api/harjoitteet";

export function useExercises() {
  // Ladatut harjoitteet pidetään muistissa, jotta suodatus ei tee uusia pyyntöjä.
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function loadExercises(refreshing = false) {
    refreshing ? setIsRefreshing(true) : setIsLoading(true);
    setErrorMessage("");

    try {
      // Harjoitteet haetaan yhdellä kertaa Azure App Service -rajapinnasta.
      const response = await fetch(EXERCISES_URL);

      if (!response.ok) {
        throw new Error(`HTTP-virhe ${response.status}`);
      }

      const data: unknown = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Palvelin palautti odottamattoman vastauksen.");
      }

      setExercises(data as Exercise[]);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Tuntematon verkkovirhe";
      setErrorMessage(`Harjoitteiden haku epäonnistui. ${message}`);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }

  useEffect(() => {
    // Ensimmäinen haku tehdään sovelluksen käynnistyessä.
    loadExercises();
  }, []);

  return {
    exercises,
    errorMessage,
    isLoading,
    isRefreshing,
    loadExercises
  };
}
