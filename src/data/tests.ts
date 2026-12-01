import type { FitnessTest } from "@/lib/types";

export const fitnessTests: FitnessTest[] = [
 {
  "id": "baseline-fitness",
  "name": "Baseline Fitness Assessment",
  "description": "Comprehensive test of overall fitness level",
  "exercises": [
   {
    "exerciseId": "push-ups",
    "targetReps": 30,
    "measurement": "reps"
   },
   {
    "exerciseId": "bodyweight-squats",
    "targetReps": 50,
    "measurement": "reps"
   },
   {
    "exerciseId": "plank-hold",
    "targetTime": 120,
    "measurement": "time"
   }
  ],
  "scoring": {
   "beginner": 30,
   "intermediate": 60,
   "advanced": 80,
   "elite": 95
  }
 },
 {
  "id": "strength-test",
  "name": "Strength Assessment",
  "description": "Test of muscular strength and endurance",
  "exercises": [
   {
    "exerciseId": "push-ups",
    "targetReps": 40,
    "measurement": "reps"
   },
   {
    "exerciseId": "pull-ups",
    "targetReps": 15,
    "measurement": "reps"
   },
   {
    "exerciseId": "bodyweight-squats",
    "targetReps": 60,
    "measurement": "reps"
   }
  ],
  "scoring": {
   "beginner": 25,
   "intermediate": 55,
   "advanced": 75,
   "elite": 90
  }
 },
 {
  "id": "endurance-test",
  "name": "Cardio Endurance Test",
  "description": "Assessment of cardiovascular fitness",
  "exercises": [
   {
    "exerciseId": "burpees",
    "targetReps": 20,
    "measurement": "reps"
   },
   {
    "exerciseId": "mountain-climbers",
    "targetTime": 60,
    "measurement": "time"
   },
   {
    "exerciseId": "jumping-jacks",
    "targetTime": 120,
    "measurement": "time"
   }
  ],
  "scoring": {
   "beginner": 35,
   "intermediate": 65,
   "advanced": 85,
   "elite": 100
  }
 },
 {
  "id": "core-stability-test",
  "name": "Core Stability Test",
  "description": "Measures trunk control through static and dynamic core work.",
  "exercises": [
   {
    "exerciseId": "side-plank",
    "targetTime": 60,
    "measurement": "time"
   },
   {
    "exerciseId": "dead-bug",
    "targetReps": 20,
    "measurement": "reps"
   },
   {
    "exerciseId": "hollow-body-hold",
    "targetTime": 60,
    "measurement": "time"
   }
  ],
  "scoring": {
   "beginner": 30,
   "intermediate": 60,
   "advanced": 80,
   "elite": 95
  }
 },
 {
  "id": "lower-body-power-test",
  "name": "Lower Body Power Test",
  "description": "Assesses leg power, single-leg control, and repeated effort.",
  "exercises": [
   {
    "exerciseId": "bodyweight-squats",
    "targetReps": 50,
    "measurement": "reps"
   },
   {
    "exerciseId": "walking-lunges",
    "targetReps": 30,
    "measurement": "reps"
   },
   {
    "exerciseId": "box-jumps",
    "targetReps": 20,
    "measurement": "reps"
   }
  ],
  "scoring": {
   "beginner": 30,
   "intermediate": 60,
   "advanced": 80,
   "elite": 95
  }
 },
 {
  "id": "upper-body-endurance-test",
  "name": "Upper Body Endurance Test",
  "description": "Tests pressing, pulling, and shoulder endurance.",
  "exercises": [
   {
    "exerciseId": "push-ups",
    "targetReps": 35,
    "measurement": "reps"
   },
   {
    "exerciseId": "inverted-rows",
    "targetReps": 20,
    "measurement": "reps"
   },
   {
    "exerciseId": "pike-push-ups",
    "targetReps": 15,
    "measurement": "reps"
   }
  ],
  "scoring": {
   "beginner": 30,
   "intermediate": 60,
   "advanced": 80,
   "elite": 95
  }
 },
 {
  "id": "mobility-screen-test",
  "name": "Mobility Screen",
  "description": "A simple movement screen for hip, shoulder, and thoracic mobility.",
  "exercises": [
   {
    "exerciseId": "worlds-greatest-stretch",
    "targetTime": 90,
    "measurement": "time"
   },
   {
    "exerciseId": "thoracic-rotations",
    "targetReps": 20,
    "measurement": "reps"
   },
   {
    "exerciseId": "cat-cow-stretch",
    "targetReps": 20,
    "measurement": "reps"
   }
  ],
  "scoring": {
   "beginner": 30,
   "intermediate": 60,
   "advanced": 80,
   "elite": 95
  }
 },
 {
  "id": "agility-test",
  "name": "Agility and Coordination Test",
  "description": "Combines lateral movement, balance, and fast footwork.",
  "exercises": [
   {
    "exerciseId": "skaters",
    "targetTime": 60,
    "measurement": "time"
   },
   {
    "exerciseId": "high-knees",
    "targetTime": 60,
    "measurement": "time"
   },
   {
    "exerciseId": "bear-crawl",
    "targetTime": 45,
    "measurement": "time"
   }
  ],
  "scoring": {
   "beginner": 30,
   "intermediate": 60,
   "advanced": 80,
   "elite": 95
  }
 }
];
