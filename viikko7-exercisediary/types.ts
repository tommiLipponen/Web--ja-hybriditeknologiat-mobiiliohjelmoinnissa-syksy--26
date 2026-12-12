export type ExerciseType = {
  exerciseTypeId: string;
  exerciseName: string;
};

export type ExerciseLocation = {
  locationId: string;
  city: string;
  place: string;
};

export type Exercise = {
  exerciseId: string;
  startTime: string;
  endTime: string;
  duration: number | null;
  bmpCount: number | null;
  caloriesBurned: number | null;
  notes: string | null;
  metersTraveled: number | null;
  exerciseType: ExerciseType;
  location: ExerciseLocation;
};
