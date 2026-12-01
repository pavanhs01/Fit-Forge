import type { Exercise } from "@/lib/types";

export const exercises: Exercise[] = [
 {
  "id": "push-ups",
  "name": "Push-Ups",
  "description": "Classic bodyweight exercise targeting chest, shoulders, and triceps.",
  "muscleGroups": [
   "chest",
   "shoulders",
   "triceps"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "none"
  ],
  "instructions": [
   "Start in a plank position with hands shoulder-width apart",
   "Lower your body until chest nearly touches the floor",
   "Push back up to starting position",
   "Keep core tight throughout the movement"
  ],
  "tips": [
   "Keep elbows at 45-degree angle",
   "Don't let hips sag",
   "Breathe in on descent, out on push"
  ],
  "sets": 3,
  "reps": "8-15",
  "restSeconds": 60
 },
 {
  "id": "dumbbell-bench-press",
  "name": "Dumbbell Bench Press",
  "description": "Upper body compound movement for chest development.",
  "muscleGroups": [
   "chest",
   "shoulders",
   "triceps"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "dumbbells",
   "bench"
  ],
  "instructions": [
   "Lie flat on bench with dumbbells at shoulder level",
   "Press dumbbells up until arms are fully extended",
   "Lower with control to starting position",
   "Keep feet planted firmly on ground"
  ],
  "tips": [
   "Maintain slight arch in lower back",
   "Don't lock elbows at top",
   "Control the negative"
  ],
  "sets": 3,
  "reps": "8-12",
  "restSeconds": 90
 },
 {
  "id": "incline-push-ups",
  "name": "Incline Push-Ups",
  "description": "Elevated push-up variation that targets upper chest.",
  "muscleGroups": [
   "upper-chest",
   "shoulders",
   "triceps"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "bench",
   "platform"
  ],
  "instructions": [
   "Place hands on elevated surface",
   "Perform push-up with body at an angle",
   "Lower chest to surface level",
   "Push back to starting position"
  ],
  "tips": [
   "Higher elevation = easier",
   "Keep body in straight line",
   "Focus on upper chest squeeze"
  ],
  "sets": 3,
  "reps": "10-15",
  "restSeconds": 60
 },
 {
  "id": "bodyweight-squats",
  "name": "Bodyweight Squats",
  "description": "Fundamental lower body exercise targeting quadriceps and glutes.",
  "muscleGroups": [
   "quadriceps",
   "glutes",
   "hamstrings"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "none"
  ],
  "instructions": [
   "Stand with feet shoulder-width apart",
   "Lower hips back and down as if sitting in chair",
   "Keep chest up and knees tracking over toes",
   "Drive through heels to stand back up"
  ],
  "tips": [
   "Go as low as mobility allows",
   "Keep weight in heels",
   "Don't let knees cave inward"
  ],
  "sets": 3,
  "reps": "12-20",
  "restSeconds": 60
 },
 {
  "id": "walking-lunges",
  "name": "Walking Lunges",
  "description": "Dynamic leg exercise for strength and stability.",
  "muscleGroups": [
   "quadriceps",
   "glutes",
   "hamstrings"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "none"
  ],
  "instructions": [
   "Step forward into lunge position",
   "Lower back knee toward ground",
   "Push through front heel to step forward",
   "Alternate legs with each step"
  ],
  "tips": [
   "Keep torso upright",
   "Don't let front knee go past toe",
   "Take controlled steps"
  ],
  "sets": 3,
  "reps": "10-12 each leg",
  "restSeconds": 90
 },
 {
  "id": "goblet-squats",
  "name": "Goblet Squats",
  "description": "Weighted squat variation holding weight at chest.",
  "muscleGroups": [
   "quadriceps",
   "glutes",
   "core"
  ],
  "category": "strength",
  "difficulty": "intermediate",
  "equipment": [
   "dumbbell",
   "kettlebell"
  ],
  "instructions": [
   "Hold weight close to chest with both hands",
   "Squat down keeping chest up",
   "Elbows should track inside knees at bottom",
   "Drive through heels to stand"
  ],
  "tips": [
   "Keep weight close to body",
   "Use goblet to counterbalance",
   "Maintain upright torso"
  ],
  "sets": 3,
  "reps": "10-12",
  "restSeconds": 90
 },
 {
  "id": "romanian-deadlifts",
  "name": "Romanian Deadlifts",
  "description": "Hip hinge movement targeting posterior chain.",
  "muscleGroups": [
   "hamstrings",
   "glutes",
   "lower-back"
  ],
  "category": "strength",
  "difficulty": "intermediate",
  "equipment": [
   "dumbbells",
   "barbell"
  ],
  "instructions": [
   "Stand with feet hip-width apart, slight knee bend",
   "Hinge at hips pushing them back",
   "Lower weight along front of legs",
   "Feel stretch in hamstrings, then return to start"
  ],
  "tips": [
   "Keep back neutral throughout",
   "Don't round shoulders",
   "Focus on hip movement not knee bend"
  ],
  "sets": 3,
  "reps": "8-12",
  "restSeconds": 90
 },
 {
  "id": "bulgarian-split-squats",
  "name": "Bulgarian Split Squats",
  "description": "Single-leg exercise for unilateral leg strength.",
  "muscleGroups": [
   "quadriceps",
   "glutes",
   "hamstrings"
  ],
  "category": "strength",
  "difficulty": "intermediate",
  "equipment": [
   "bench"
  ],
  "instructions": [
   "Place back foot on bench behind you",
   "Lower into lunge position",
   "Front thigh should reach parallel to ground",
   "Drive through front heel to stand"
  ],
  "tips": [
   "Start with bodyweight",
   "Keep front knee stable",
   "Focus on balance"
  ],
  "sets": 3,
  "reps": "8-12 each leg",
  "restSeconds": 90
 },
 {
  "id": "pull-ups",
  "name": "Pull-Ups",
  "description": "Upper body pulling exercise targeting back and biceps.",
  "muscleGroups": [
   "back",
   "biceps",
   "shoulders"
  ],
  "category": "strength",
  "difficulty": "advanced",
  "equipment": [
   "pull-up-bar"
  ],
  "instructions": [
   "Hang from bar with overhand grip",
   "Pull body up until chin clears bar",
   "Lower with control to full arm extension",
   "Keep core engaged throughout"
  ],
  "tips": [
   "Start with assisted if needed",
   "Full range of motion matters",
   "Lead with chest"
  ],
  "sets": 3,
  "reps": "3-10",
  "restSeconds": 120
 },
 {
  "id": "inverted-rows",
  "name": "Inverted Rows",
  "description": "Horizontal pulling exercise using bodyweight.",
  "muscleGroups": [
   "back",
   "biceps",
   "rear-delts"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "bar",
   "trx",
   "table"
  ],
  "instructions": [
   "Lie under bar with overhand grip",
   "Pull chest up to bar",
   "Squeeze shoulder blades together",
   "Lower with control"
  ],
  "tips": [
   "Lower bar = harder",
   "Keep body straight",
   "Pull to lower chest"
  ],
  "sets": 3,
  "reps": "8-15",
  "restSeconds": 90
 },
 {
  "id": "dumbbell-rows",
  "name": "Single-Arm Dumbbell Rows",
  "description": "Unilateral back exercise for lat development.",
  "muscleGroups": [
   "lats",
   "rhomboids",
   "biceps"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "dumbbell",
   "bench"
  ],
  "instructions": [
   "Support upper body on bench",
   "Pull dumbbell to hip level",
   "Squeeze lat at top of movement",
   "Lower with control"
  ],
  "tips": [
   "Pull toward hip not shoulder",
   "Don't rotate torso excessively",
   "Full stretch at bottom"
  ],
  "sets": 3,
  "reps": "10-12 each arm",
  "restSeconds": 60
 },
 {
  "id": "pike-push-ups",
  "name": "Pike Push-Ups",
  "description": "Bodyweight shoulder press variation.",
  "muscleGroups": [
   "shoulders",
   "triceps",
   "upper-chest"
  ],
  "category": "strength",
  "difficulty": "intermediate",
  "equipment": [
   "none"
  ],
  "instructions": [
   "Start in downward dog position",
   "Lower head toward ground by bending elbows",
   "Keep elbows tucked",
   "Push back to starting position"
  ],
  "tips": [
   "Elevate feet for more difficulty",
   "Look at hands not forward",
   "Control the descent"
  ],
  "sets": 3,
  "reps": "6-12",
  "restSeconds": 90
 },
 {
  "id": "dumbbell-shoulder-press",
  "name": "Dumbbell Shoulder Press",
  "description": "Overhead pressing movement for shoulder development.",
  "muscleGroups": [
   "shoulders",
   "triceps",
   "core"
  ],
  "category": "strength",
  "difficulty": "intermediate",
  "equipment": [
   "dumbbells"
  ],
  "instructions": [
   "Start with dumbbells at shoulder height",
   "Press overhead until arms extended",
   "Don't lock elbows",
   "Lower with control"
  ],
  "tips": [
   "Brace core tight",
   "Don't arch lower back excessively",
   "Palms facing forward"
  ],
  "sets": 3,
  "reps": "8-12",
  "restSeconds": 90
 },
 {
  "id": "lateral-raises",
  "name": "Lateral Raises",
  "description": "Isolation exercise for side deltoids.",
  "muscleGroups": [
   "side-delts"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "dumbbells"
  ],
  "instructions": [
   "Hold dumbbells at sides",
   "Raise arms out to sides until shoulder height",
   "Slight bend in elbows throughout",
   "Lower slowly with control"
  ],
  "tips": [
   "Use lighter weight for control",
   "Don't swing",
   "Lead with elbows"
  ],
  "sets": 3,
  "reps": "12-15",
  "restSeconds": 60
 },
 {
  "id": "plank-hold",
  "name": "Plank Hold",
  "description": "Isometric core exercise for overall stability.",
  "muscleGroups": [
   "core",
   "shoulders"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "none"
  ],
  "instructions": [
   "Start in forearm plank position",
   "Keep body in straight line from head to heels",
   "Engage core and glutes",
   "Hold position for time"
  ],
  "tips": [
   "Don't let hips sag or pike up",
   "Breathe normally",
   "Focus on tight core"
  ],
  "duration": 30,
  "sets": 3,
  "restSeconds": 60
 },
 {
  "id": "bicycle-crunches",
  "name": "Bicycle Crunches",
  "description": "Dynamic ab exercise targeting obliques.",
  "muscleGroups": [
   "core",
   "obliques"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "none"
  ],
  "instructions": [
   "Lie on back, hands behind head",
   "Bring opposite elbow to knee",
   "Rotate through torso not just arms",
   "Alternate sides in pedaling motion"
  ],
  "tips": [
   "Don't pull on neck",
   "Rotate fully through trunk",
   "Control the movement"
  ],
  "sets": 3,
  "reps": "20 total",
  "restSeconds": 45
 },
 {
  "id": "russian-twists",
  "name": "Russian Twists",
  "description": "Rotational core exercise for obliques.",
  "muscleGroups": [
   "core",
   "obliques"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "none",
   "weight"
  ],
  "instructions": [
   "Sit with knees bent, lean back slightly",
   "Rotate torso side to side",
   "Touch hands to ground each side",
   "Keep feet elevated for difficulty"
  ],
  "tips": [
   "Move through torso not arms",
   "Keep chest up",
   "Control the twist"
  ],
  "sets": 3,
  "reps": "20 total",
  "restSeconds": 45
 },
 {
  "id": "leg-raises",
  "name": "Hanging Leg Raises",
  "description": "Advanced core exercise targeting lower abs.",
  "muscleGroups": [
   "lower-abs",
   "hip-flexors"
  ],
  "category": "strength",
  "difficulty": "advanced",
  "equipment": [
   "pull-up-bar"
  ],
  "instructions": [
   "Hang from bar with straight arms",
   "Raise legs until parallel to ground",
   "Control the lowering phase",
   "Avoid swinging"
  ],
  "tips": [
   "Bend knees to make easier",
   "Don't swing",
   "Focus on lower abs doing work"
  ],
  "sets": 3,
  "reps": "8-12",
  "restSeconds": 60
 },
 {
  "id": "reverse-crunches",
  "name": "Reverse Crunches",
  "description": "Lower-ab isolation move that drives the pelvis upward for a tighter midsection.",
  "muscleGroups": [
   "lower-abs",
   "core"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "mat"
  ],
  "instructions": [
   "Lie on your back with knees bent and feet flat",
   "Lift your hips off the floor by curling the pelvis up",
   "Pause briefly at the top with your lower back neutral",
   "Lower slowly and repeat with control"
  ],
  "tips": [
   "Keep your shoulders relaxed",
   "Avoid pulling on your neck",
   "Move only through your lower abs"
  ],
  "sets": 3,
  "reps": "15-20",
  "restSeconds": 30
 },
 {
  "id": "flutter-kicks",
  "name": "Flutter Kicks",
  "description": "Low-ab endurance drill that targets the lower midsection while keeping the torso stable.",
  "muscleGroups": [
   "lower-abs",
   "core"
  ],
  "category": "strength",
  "difficulty": "intermediate",
  "equipment": [
   "mat"
  ],
  "instructions": [
   "Lie on your back with legs extended and hands under glutes",
   "Lift your lower back slightly off the floor",
   "Alternate small up-and-down leg kicks rapidly",
   "Keep the movement tight and controlled"
  ],
  "tips": [
   "Keep your lower back pressed lightly down",
   "Small clean kicks beat big sloppy kicks",
   "Breathe steadily"
  ],
  "sets": 3,
  "duration": 30,
  "restSeconds": 30
 },
 {
  "id": "hollow-body-hold",
  "name": "Hollow Body Hold",
  "description": "Advanced isometric abs exercise for deep core tension and six-pack definition.",
  "muscleGroups": [
   "upper-abs",
   "lower-abs",
   "core"
  ],
  "category": "strength",
  "difficulty": "advanced",
  "equipment": [
   "mat"
  ],
  "instructions": [
   "Lie on your back with arms overhead and legs straight",
   "Lift shoulders and legs slightly off the floor",
   "Keep your lower back gently pressed into the mat",
   "Hold the hollow position with ribs down"
  ],
  "tips": [
   "The longer the tension, the better",
   "Keep chin tucked",
   "If it arches, shorten the range"
  ],
  "sets": 3,
  "duration": 20,
  "restSeconds": 45
 },
 {
  "id": "v-ups",
  "name": "V-Ups",
  "description": "Explosive ab movement that trains both the upper abs and lower abs through a full-body lift.",
  "muscleGroups": [
   "upper-abs",
   "lower-abs",
   "core"
  ],
  "category": "strength",
  "difficulty": "advanced",
  "equipment": [
   "mat"
  ],
  "instructions": [
   "Sit with legs straight and arms on the floor behind you",
   "Lift your torso and legs into a V-shape",
   "Reach toward your toes at the top",
   "Lower slowly with control"
  ],
  "tips": [
   "Keep the movement from the core",
   "Reach away from the floor to reduce momentum",
   "Use a slow eccentric"
  ],
  "sets": 3,
  "reps": "10-12",
  "restSeconds": 45
 },
 {
  "id": "ab-wheel-rollout",
  "name": "Ab Wheel Rollout",
  "description": "One of the most effective abs builders for deep core control and full extension.",
  "muscleGroups": [
   "core",
   "shoulders",
   "upper-abs"
  ],
  "category": "strength",
  "difficulty": "advanced",
  "equipment": [
   "ab-wheel"
  ],
  "instructions": [
   "Kneel with the ab wheel on the floor in front of you",
   "Brace the core and roll the wheel forward",
   "Extend as far as you can with a flat back",
   "Pull back by bracing through the abs"
  ],
  "tips": [
   "Stop before your back starts to arch",
   "Control the return",
   "Shorter range is better for technique"
  ],
  "sets": 3,
  "reps": "6-10",
  "restSeconds": 60
 },
 {
  "id": "cable-crunches",
  "name": "Cable Crunches",
  "description": "Weighted crunch variation that isolates the upper abs for stronger, more defined core control.",
  "muscleGroups": [
   "upper-abs",
   "core"
  ],
  "category": "strength",
  "difficulty": "intermediate",
  "equipment": [
   "cable-machine"
  ],
  "instructions": [
   "Set the pulley high and kneel facing away from the machine",
   "Hold the attachment behind your head or neck",
   "Crunch forward by bringing your elbows toward your knees",
   "Lower slowly to full extension"
  ],
  "tips": [
   "Keep the movement focused on the abs",
   "Avoid pulling the head forward",
   "Full squeeze at the top"
  ],
  "sets": 3,
  "reps": "12-15",
  "restSeconds": 45
 },
 {
  "id": "toe-touches",
  "name": "Toe Touches",
  "description": "Simple core move that develops abdominal control and helps build an athletic six-pack look.",
  "muscleGroups": [
   "upper-abs",
   "lower-abs",
   "core"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "mat"
  ],
  "instructions": [
   "Lie on your back with legs extended and arms overhead",
   "Lift your shoulders and upper back off the floor",
   "Reach for your toes or ankles with your hands",
   "Lower back down with control"
  ],
  "tips": [
   "Keep the chin tucked",
   "Move through the abs, not the neck",
   "Pause briefly at the top"
  ],
  "sets": 3,
  "reps": "12-15",
  "restSeconds": 30
 },
 {
  "id": "mountain-climbers",
  "name": "Mountain Climbers",
  "description": "Dynamic core exercise with cardio element.",
  "muscleGroups": [
   "core",
   "shoulders",
   "hip-flexors"
  ],
  "category": "strength",
  "difficulty": "intermediate",
  "equipment": [
   "none"
  ],
  "instructions": [
   "Start in plank position",
   "Drive one knee toward chest",
   "Quickly switch legs",
   "Maintain plank position throughout"
  ],
  "tips": [
   "Keep hips low",
   "Quick but controlled",
   "Breathe rhythmically"
  ],
  "sets": 3,
  "reps": "30 seconds",
  "restSeconds": 30
 },
 {
  "id": "jumping-jacks",
  "name": "Jumping Jacks",
  "description": "Classic cardio exercise for warming up.",
  "muscleGroups": [
   "full-body"
  ],
  "category": "cardio",
  "difficulty": "beginner",
  "equipment": [
   "none"
  ],
  "instructions": [
   "Start with feet together, arms at sides",
   "Jump feet apart while raising arms overhead",
   "Jump back to starting position",
   "Maintain steady rhythm"
  ],
  "tips": [
   "Land softly on balls of feet",
   "Keep arms straight",
   "Find your rhythm"
  ],
  "sets": 3,
  "duration": 45,
  "restSeconds": 15
 },
 {
  "id": "burpees",
  "name": "Burpees",
  "description": "Full body cardio and strength exercise.",
  "muscleGroups": [
   "full-body"
  ],
  "category": "cardio",
  "difficulty": "intermediate",
  "equipment": [
   "none"
  ],
  "instructions": [
   "Start standing, drop to squat position",
   "Kick feet back to plank",
   "Do push-up (optional)",
   "Jump feet forward and explosively jump up"
  ],
  "tips": [
   "Pace yourself",
   "Modify by stepping instead of jumping",
   "Breathe consistently"
  ],
  "sets": 3,
  "reps": "8-12",
  "restSeconds": 60
 },
 {
  "id": "high-knees",
  "name": "High Knees",
  "description": "Running in place with high knee drive.",
  "muscleGroups": [
   "legs",
   "core"
  ],
  "category": "cardio",
  "difficulty": "beginner",
  "equipment": [
   "none"
  ],
  "instructions": [
   "Run in place",
   "Drive knees up to waist level",
   "Pump arms in running motion",
   "Stay on balls of feet"
  ],
  "tips": [
   "Maintain upright posture",
   "Quick ground contact",
   "Drive knees high"
  ],
  "sets": 3,
  "duration": 30,
  "restSeconds": 30
 },
 {
  "id": "jump-rope",
  "name": "Jump Rope",
  "description": "Cardio exercise improving coordination and endurance.",
  "muscleGroups": [
   "calves",
   "shoulders",
   "core"
  ],
  "category": "cardio",
  "difficulty": "beginner",
  "equipment": [
   "jump-rope"
  ],
  "instructions": [
   "Hold rope handles at hip height",
   "Rotate wrists to swing rope",
   "Jump with both feet as rope passes",
   "Stay light on feet"
  ],
  "tips": [
   "Use wrists not arms",
   "Small hops",
   "Find your rhythm"
  ],
  "sets": 5,
  "duration": 60,
  "restSeconds": 30
 },
 {
  "id": "box-jumps",
  "name": "Box Jumps",
  "description": "Explosive plyometric exercise for power.",
  "muscleGroups": [
   "quadriceps",
   "glutes",
   "calves"
  ],
  "category": "cardio",
  "difficulty": "intermediate",
  "equipment": [
   "box",
   "platform"
  ],
  "instructions": [
   "Stand in front of box",
   "Swing arms and jump onto box",
   "Land softly with full feet on box",
   "Step or jump back down"
  ],
  "tips": [
   "Start with low box",
   "Land softly",
   "Focus on hip extension"
  ],
  "sets": 3,
  "reps": "6-10",
  "restSeconds": 90
 },
 {
  "id": "skaters",
  "name": "Ice Skaters",
  "description": "Lateral movement cardio exercise.",
  "muscleGroups": [
   "legs",
   "glutes"
  ],
  "category": "cardio",
  "difficulty": "beginner",
  "equipment": [
   "none"
  ],
  "instructions": [
   "Leap side to side",
   "Land on one foot with opposite leg behind",
   "Swing arms in opposition",
   "Move quickly side to side"
  ],
  "tips": [
   "Stay low in athletic stance",
   "Push off explosively",
   "Land softly"
  ],
  "sets": 3,
  "duration": 45,
  "restSeconds": 30
 },
 {
  "id": "cat-cow-stretch",
  "name": "Cat-Cow Stretch",
  "description": "Spinal mobility exercise for warm-up or cool-down.",
  "muscleGroups": [
   "spine",
   "core"
  ],
  "category": "flexibility",
  "difficulty": "beginner",
  "equipment": [
   "none"
  ],
  "instructions": [
   "Start on hands and knees",
   "Arch back lifting head (cow)",
   "Round spine tucking chin (cat)",
   "Flow between positions smoothly"
  ],
  "tips": [
   "Move with breath",
   "Go slowly",
   "Focus on spinal movement"
  ],
  "sets": 1,
  "duration": 60,
  "restSeconds": 0
 },
 {
  "id": "worlds-greatest-stretch",
  "name": "World's Greatest Stretch",
  "description": "Full body mobility exercise.",
  "muscleGroups": [
   "hips",
   "hamstrings",
   "thoracic-spine"
  ],
  "category": "flexibility",
  "difficulty": "intermediate",
  "equipment": [
   "none"
  ],
  "instructions": [
   "Step forward into lunge",
   "Place same side hand as front leg inside foot",
   "Rotate torso reaching arm to sky",
   "Return and switch sides"
  ],
  "tips": [
   "Breathe deeply",
   "Hold stretch briefly",
   "Move slowly"
  ],
  "sets": 2,
  "reps": "5 each side",
  "restSeconds": 30
 },
 {
  "id": "hip-flexor-stretch",
  "name": "Hip Flexor Stretch",
  "description": "Static stretch for tight hip flexors.",
  "muscleGroups": [
   "hip-flexors",
   "quadriceps"
  ],
  "category": "flexibility",
  "difficulty": "beginner",
  "equipment": [
   "none"
  ],
  "instructions": [
   "Kneel on one knee",
   "Push hips forward gently",
   "Squeeze glute of back leg",
   "Hold and breathe"
  ],
  "tips": [
   "Don't arch lower back",
   "Tuck pelvis slightly",
   "Hold 30-60 seconds"
  ],
  "sets": 2,
  "duration": 45,
  "restSeconds": 15
 },
 {
  "id": "hamstring-stretch",
  "name": "Seated Hamstring Stretch",
  "description": "Static stretch for hamstrings.",
  "muscleGroups": [
   "hamstrings"
  ],
  "category": "flexibility",
  "difficulty": "beginner",
  "equipment": [
   "none"
  ],
  "instructions": [
   "Sit with one leg extended",
   "Hinge forward at hips",
   "Reach toward toes",
   "Keep back straight"
  ],
  "tips": [
   "Don't round back",
   "Pull toes toward you",
   "Hold 30-60 seconds"
  ],
  "sets": 2,
  "duration": 45,
  "restSeconds": 15
 },
 {
  "id": "thoracic-rotations",
  "name": "Thoracic Spine Rotations",
  "description": "Mobility exercise for upper back.",
  "muscleGroups": [
   "thoracic-spine"
  ],
  "category": "flexibility",
  "difficulty": "beginner",
  "equipment": [
   "none"
  ],
  "instructions": [
   "Start on hands and knees",
   "Place one hand behind head",
   "Rotate elbow toward opposite arm",
   "Open chest rotating elbow to sky"
  ],
  "tips": [
   "Move through upper back only",
   "Keep lower back stable",
   "Follow elbow with eyes"
  ],
  "sets": 2,
  "reps": "8 each side",
  "restSeconds": 15
 },
 {
  "id": "tricep-dips",
  "name": "Tricep Dips",
  "description": "Bodyweight exercise for tricep strength.",
  "muscleGroups": [
   "triceps",
   "shoulders"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "chair",
   "bench"
  ],
  "instructions": [
   "Sit on edge of chair, hands gripping edge",
   "Slide hips off chair",
   "Lower body by bending elbows",
   "Push back up"
  ],
  "tips": [
   "Keep elbows pointing back",
   "Don't go too low",
   "Straight legs for more difficulty"
  ],
  "sets": 3,
  "reps": "10-15",
  "restSeconds": 60
 },
 {
  "id": "wall-sit",
  "name": "Wall Sit",
  "description": "Isometric leg exercise.",
  "muscleGroups": [
   "quadriceps",
   "glutes"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "wall"
  ],
  "instructions": [
   "Lean against wall slide down",
   "Thighs parallel to ground",
   "Hold position",
   "Keep back flat against wall"
  ],
  "tips": [
   "90 degree knee angle",
   "Don't put hands on thighs",
   "Breathe normally"
  ],
  "sets": 3,
  "duration": 30,
  "restSeconds": 60
 },
 {
  "id": "glute-bridge",
  "name": "Glute Bridge",
  "description": "Hip extension exercise for glutes.",
  "muscleGroups": [
   "glutes",
   "hamstrings",
   "core"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "none"
  ],
  "instructions": [
   "Lie on back, knees bent",
   "Drive hips up squeezing glutes",
   "Hold briefly at top",
   "Lower with control"
  ],
  "tips": [
   "Don't arch lower back",
   "Squeeze glutes at top",
   "Single leg for difficulty"
  ],
  "sets": 3,
  "reps": "12-15",
  "restSeconds": 60
 },
 {
  "id": "superman-hold",
  "name": "Superman Hold",
  "description": "Back extension exercise.",
  "muscleGroups": [
   "lower-back",
   "glutes",
   "hamstrings"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "none"
  ],
  "instructions": [
   "Lie face down",
   "Lift arms and legs off ground",
   "Hold position",
   "Keep neck neutral"
  ],
  "tips": [
   "Lift chest and thighs",
   "Don't strain neck",
   "Hold for time"
  ],
  "sets": 3,
  "duration": 20,
  "restSeconds": 30
 },
 {
  "id": "calf-raises",
  "name": "Standing Calf Raises",
  "description": "Calf strengthening exercise.",
  "muscleGroups": [
   "calves"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "none",
   "step"
  ],
  "instructions": [
   "Stand with balls of feet on edge",
   "Lower heels below level",
   "Rise up on toes",
   "Hold briefly at top"
  ],
  "tips": [
   "Full range of motion",
   "Slow eccentric",
   "Add weight for difficulty"
  ],
  "sets": 3,
  "reps": "15-20",
  "restSeconds": 45
 },
 {
  "id": "side-plank",
  "name": "Side Plank",
  "description": "Isometric core exercise for obliques.",
  "muscleGroups": [
   "obliques",
   "core",
   "shoulders"
  ],
  "category": "strength",
  "difficulty": "intermediate",
  "equipment": [
   "none"
  ],
  "instructions": [
   "Lie on side, elbow under shoulder",
   "Lift hips off ground",
   "Keep body in straight line",
   "Hold position"
  ],
  "tips": [
   "Don't let hips sag",
   "Stack feet or stagger",
   "Breathe normally"
  ],
  "sets": 3,
  "duration": 20,
  "restSeconds": 30
 },
 {
  "id": "dead-bug",
  "name": "Dead Bug",
  "description": "Core stability exercise.",
  "muscleGroups": [
   "core",
   "hip-flexors"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "none"
  ],
  "instructions": [
   "Lie on back, arms up, legs up",
   "Lower opposite arm and leg",
   "Don't let lower back arch",
   "Return and alternate"
  ],
  "tips": [
   "Keep lower back pressed to floor",
   "Move slowly",
   "Breathe out as you extend"
  ],
  "sets": 3,
  "reps": "10 each side",
  "restSeconds": 30
 },
 {
  "id": "bird-dog",
  "name": "Bird Dog",
  "description": "Core and stability exercise.",
  "muscleGroups": [
   "core",
   "lower-back",
   "glutes"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "none"
  ],
  "instructions": [
   "Start on hands and knees",
   "Extend opposite arm and leg",
   "Keep hips level",
   "Return and alternate"
  ],
  "tips": [
   "Don't arch back",
   "Hold briefly at extension",
   "Move slowly with control"
  ],
  "sets": 3,
  "reps": "10 each side",
  "restSeconds": 30
 },
 {
  "id": "inchworms",
  "name": "Inchworms",
  "description": "Full body mobility and strength exercise.",
  "muscleGroups": [
   "full-body",
   "hamstrings",
   "shoulders"
  ],
  "category": "strength",
  "difficulty": "intermediate",
  "equipment": [
   "none"
  ],
  "instructions": [
   "Start standing, fold forward",
   "Walk hands out to plank",
   "Do push-up optional",
   "Walk hands back and stand"
  ],
  "tips": [
   "Keep legs straight",
   "Walk hands as far as possible",
   "Move slowly"
  ],
  "sets": 3,
  "reps": "8-10",
  "restSeconds": 60
 },
 {
  "id": "bear-crawl",
  "name": "Bear Crawl",
  "description": "Quadruped movement for full body strength.",
  "muscleGroups": [
   "full-body",
   "core",
   "shoulders"
  ],
  "category": "strength",
  "difficulty": "intermediate",
  "equipment": [
   "none"
  ],
  "instructions": [
   "Start on hands and knees hovering",
   "Move opposite arm and leg forward",
   "Keep hips low and back flat",
   "Move in controlled manner"
  ],
  "tips": [
   "Knees just off ground",
   "Don't rock hips",
   "Move slowly with control"
  ],
  "sets": 3,
  "duration": 30,
  "restSeconds": 60
 },
 {
  "id": "t-push-ups",
  "name": "T-Push-Ups",
  "description": "Push-up variation with rotation for core.",
  "muscleGroups": [
   "chest",
   "shoulders",
   "core"
  ],
  "category": "strength",
  "difficulty": "intermediate",
  "equipment": [
   "none"
  ],
  "instructions": [
   "Do push-up",
   "Rotate to side plank at top",
   "Reach arm to sky",
   "Return and alternate sides"
  ],
  "tips": [
   "Keep core tight",
   "Rotate fully",
   "Control the rotation"
  ],
  "sets": 3,
  "reps": "6 each side",
  "restSeconds": 60
 },
 {
  "id": "spiderman-push-ups",
  "name": "Spiderman Push-Ups",
  "description": "Push-up with knee drive for core and mobility.",
  "muscleGroups": [
   "chest",
   "core",
   "hip-flexors"
  ],
  "category": "strength",
  "difficulty": "advanced",
  "equipment": [
   "none"
  ],
  "instructions": [
   "As you lower, bring knee to elbow",
   "Push back up",
   "Alternate legs each rep",
   "Keep core engaged"
  ],
  "tips": [
   "Knee to outside of elbow",
   "Don't rush",
   "Maintain push-up form"
  ],
  "sets": 3,
  "reps": "8-10 total",
  "restSeconds": 60
 },
 {
  "id": "kettlebell-swings",
  "name": "Kettlebell Swings",
  "description": "Explosive hip hinge exercise.",
  "muscleGroups": [
   "glutes",
   "hamstrings",
   "core"
  ],
  "category": "strength",
  "difficulty": "intermediate",
  "equipment": [
   "kettlebell",
   "dumbbell"
  ],
  "instructions": [
   "Start with weight between legs",
   "Hinge at hips swinging weight back",
   "Explosively extend hips swinging forward",
   "Let momentum carry weight to chest height"
  ],
  "tips": [
   "Power comes from hips not arms",
   "Keep back neutral",
   "Snap hips forward"
  ],
  "sets": 4,
  "reps": "15-20",
  "restSeconds": 90
 },
 {
  "id": "turkish-get-up",
  "name": "Turkish Get-Up",
  "description": "Complex full body movement.",
  "muscleGroups": [
   "full-body",
   "shoulders",
   "core"
  ],
  "category": "strength",
  "difficulty": "advanced",
  "equipment": [
   "kettlebell",
   "dumbbell"
  ],
  "instructions": [
   "Start lying with weight overhead",
   "Roll to elbow then hand",
   "Lift hips and sweep leg through",
   "Stand up keeping weight overhead"
  ],
  "tips": [
   "Keep arm straight throughout",
   "Move slowly and controlled",
   "Watch weight always"
  ],
  "sets": 3,
  "reps": "3-5 each side",
  "restSeconds": 120
 },
 {
  "id": "farmers-carry",
  "name": "Farmer's Carry",
  "description": "Loaded carry for grip and core strength.",
  "muscleGroups": [
   "grip",
   "core",
   "traps"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "dumbbells",
   "kettlebells"
  ],
  "instructions": [
   "Hold heavy weights at sides",
   "Walk with good posture",
   "Keep shoulders back",
   "Walk for distance or time"
  ],
  "tips": [
   "Don't lean to either side",
   "Take controlled steps",
   "Heavy as possible with good form"
  ],
  "sets": 3,
  "duration": 45,
  "restSeconds": 60
 },
 {
  "id": "step-ups",
  "name": "Step-Ups",
  "description": "Unilateral leg exercise.",
  "muscleGroups": [
   "quadriceps",
   "glutes"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "bench",
   "box"
  ],
  "instructions": [
   "Step onto platform with one foot",
   "Drive through heel to stand",
   "Bring other foot up",
   "Step back down controlled"
  ],
  "tips": [
   "Push through heel not toe",
   "Don't push off back foot",
   "Control the descent"
  ],
  "sets": 3,
  "reps": "10 each leg",
  "restSeconds": 60
 },
 {
  "id": "hip-thrusts",
  "name": "Hip Thrusts",
  "description": "Glute-focused hip extension exercise.",
  "muscleGroups": [
   "glutes",
   "hamstrings"
  ],
  "category": "strength",
  "difficulty": "intermediate",
  "equipment": [
   "bench",
   "barbell",
   "dumbbell"
  ],
  "instructions": [
   "Upper back on bench, feet planted",
   "Lower hips toward ground",
   "Drive through heels to extend hips",
   "Squeeze glutes at top"
  ],
  "tips": [
   "Keep chin tucked",
   "Don't arch back at top",
   "Hold squeeze for 2 seconds"
  ],
  "sets": 3,
  "reps": "10-12",
  "restSeconds": 90
 },
 {
  "id": "face-pulls",
  "name": "Face Pulls",
  "description": "Rear delt and upper back exercise.",
  "muscleGroups": [
   "rear-delts",
   "upper-back",
   "rotator-cuff"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "bands",
   "cable"
  ],
  "instructions": [
   "Pull attachment toward face",
   "Elbows high and wide",
   "Squeeze shoulder blades together",
   "Return with control"
  ],
  "tips": [
   "Use light weight",
   "External rotate at end",
   "Focus on rear delts"
  ],
  "sets": 3,
  "reps": "15-20",
  "restSeconds": 45
 },
 {
  "id": "band-pull-aparts",
  "name": "Band Pull-Aparts",
  "description": "Shoulder health and posture exercise.",
  "muscleGroups": [
   "rear-delts",
   "upper-back"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "resistance-band"
  ],
  "instructions": [
   "Hold band at shoulder width",
   "Pull band apart squeezing shoulder blades",
   "Control return to start",
   "Keep shoulders down"
  ],
  "tips": [
   "Don't shrug shoulders",
   "Light band high reps",
   "Great warm-up exercise"
  ],
  "sets": 3,
  "reps": "15-20",
  "restSeconds": 30
 },
 {
  "id": "copenhagen-plank",
  "name": "Copenhagen Plank",
  "description": "Advanced side plank for adductor strength.",
  "muscleGroups": [
   "adductors",
   "obliques",
   "core"
  ],
  "category": "strength",
  "difficulty": "advanced",
  "equipment": [
   "bench"
  ],
  "instructions": [
   "Side plank with top foot on bench",
   "Lift hips off ground",
   "Keep body in straight line",
   "Hold position"
  ],
  "tips": [
   "Start with modified version",
   "Very challenging",
   "Build up gradually"
  ],
  "sets": 3,
  "duration": 15,
  "restSeconds": 45
 },
 {
  "id": "front-squats",
  "name": "Front Squats",
  "description": "Quad-dominant squat variation with barbell at front.",
  "muscleGroups": [
   "quadriceps",
   "glutes",
   "core"
  ],
  "category": "strength",
  "difficulty": "intermediate",
  "equipment": [
   "barbell",
   "dumbbells"
  ],
  "instructions": [
   "Hold barbell at shoulder level in front",
   "Keep elbows up and chest tall",
   "Squat down keeping torso upright",
   "Drive through heels to stand"
  ],
  "tips": [
   "Keep elbows high",
   "Core tight throughout",
   "More upright than back squat"
  ],
  "sets": 4,
  "reps": "6-10",
  "restSeconds": 120
 },
 {
  "id": "sumo-squats",
  "name": "Sumo Squats",
  "description": "Wide stance squat targeting inner thighs and glutes.",
  "muscleGroups": [
   "inner-thighs",
   "glutes",
   "quadriceps"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "dumbbell"
  ],
  "instructions": [
   "Take wide stance with toes pointing out",
   "Hold dumbbell at chest level",
   "Squat down keeping chest up",
   "Drive through heels to stand"
  ],
  "tips": [
   "Keep knees tracking over toes",
   "Go as low as flexibility allows",
   "Squeeze glutes at top"
  ],
  "sets": 3,
  "reps": "12-15",
  "restSeconds": 60
 },
 {
  "id": "leg-press",
  "name": "Leg Press",
  "description": "Machine-based leg exercise for quadriceps and glutes.",
  "muscleGroups": [
   "quadriceps",
   "glutes",
   "hamstrings"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "leg-press-machine"
  ],
  "instructions": [
   "Sit in leg press machine",
   "Place feet shoulder-width on platform",
   "Lower weight by bending knees",
   "Press through heels to extend legs"
  ],
  "tips": [
   "Don't lock knees at top",
   "Full range of motion",
   "Control the negative"
  ],
  "sets": 4,
  "reps": "10-15",
  "restSeconds": 90
 },
 {
  "id": "hack-squat",
  "name": "Hack Squat",
  "description": "Machine squat that targets quadriceps with back support.",
  "muscleGroups": [
   "quadriceps",
   "glutes"
  ],
  "category": "strength",
  "difficulty": "intermediate",
  "equipment": [
   "hack-squat-machine"
  ],
  "instructions": [
   "Position shoulders under pads",
   "Place feet on platform",
   "Squat down by bending knees",
   "Drive through heels to stand"
  ],
  "tips": [
   "Keep lower back flat",
   "Knees track over toes",
   "Controlled tempo"
  ],
  "sets": 4,
  "reps": "8-12",
  "restSeconds": 90
 },
 {
  "id": "sissy-squat",
  "name": "Sissy Squat",
  "description": "Advanced bodyweight exercise isolating quadriceps.",
  "muscleGroups": [
   "quadriceps"
  ],
  "category": "strength",
  "difficulty": "advanced",
  "equipment": [
   "none",
   "sissy-squat-bench"
  ],
  "instructions": [
   "Stand with heels elevated or held down",
   "Lean back keeping body straight",
   "Bend knees lowering body",
   "Extend knees to return to start"
  ],
  "tips": [
   "Start with support",
   "Very quad-focused",
   "Advanced movement"
  ],
  "sets": 3,
  "reps": "8-12",
  "restSeconds": 90
 },
 {
  "id": "bicep-curls",
  "name": "Bicep Curls",
  "description": "Classic bicep isolation exercise with dumbbells.",
  "muscleGroups": [
   "biceps",
   "arms"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "dumbbells"
  ],
  "instructions": [
   "Stand with dumbbells at sides",
   "Curl weights up toward shoulders",
   "Squeeze biceps at top",
   "Lower with control"
  ],
  "tips": [
   "Keep elbows stationary",
   "No swinging",
   "Full range of motion"
  ],
  "sets": 3,
  "reps": "10-15",
  "restSeconds": 60
 },
 {
  "id": "hammer-curls",
  "name": "Hammer Curls",
  "description": "Neutral grip curl targeting brachialis and forearms.",
  "muscleGroups": [
   "biceps",
   "forearms",
   "arms"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "dumbbells"
  ],
  "instructions": [
   "Hold dumbbells with palms facing each other",
   "Curl weights up toward shoulders",
   "Keep thumbs pointing up",
   "Lower with control"
  ],
  "tips": [
   "Neutral grip throughout",
   "Squeeze at top",
   "Control the lowering"
  ],
  "sets": 3,
  "reps": "10-12",
  "restSeconds": 60
 },
 {
  "id": "tricep-pushdowns",
  "name": "Tricep Pushdowns",
  "description": "Cable exercise isolating the triceps.",
  "muscleGroups": [
   "triceps",
   "arms"
  ],
  "category": "strength",
  "difficulty": "beginner",
  "equipment": [
   "cable-machine"
  ],
  "instructions": [
   "Stand at cable machine with bar attachment",
   "Start with elbows at 90 degrees",
   "Push bar down extending arms",
   "Return to start with control"
  ],
  "tips": [
   "Keep elbows at sides",
   "Full extension at bottom",
   "Control the return"
  ],
  "sets": 3,
  "reps": "12-15",
  "restSeconds": 60
 },
 {
  "id": "concentration-curls",
  "name": "Concentration Curls",
  "description": "Seated bicep curl for maximum isolation.",
  "muscleGroups": [
   "biceps",
   "arms"
  ],
  "category": "strength",
  "difficulty": "intermediate",
  "equipment": [
   "dumbbell"
  ],
  "instructions": [
   "Sit on bench with legs spread",
   "Rest elbow on inner thigh",
   "Curl dumbbell toward shoulder",
   "Lower with control"
  ],
  "tips": [
   "Isolate the bicep",
   "No momentum",
   "Squeeze at peak contraction"
  ],
  "sets": 3,
  "reps": "10-12 each arm",
  "restSeconds": 60
 },
 {
  "id": "close-grip-push-ups",
  "name": "Close Grip Push-Ups",
  "description": "Push-up variation targeting triceps.",
  "muscleGroups": [
   "triceps",
   "chest",
   "arms"
  ],
  "category": "strength",
  "difficulty": "intermediate",
  "equipment": [
   "none"
  ],
  "instructions": [
   "Start in plank with hands close together",
   "Lower chest to floor",
   "Push back up to start",
   "Keep elbows close to body"
  ],
  "tips": [
   "Diamond hand position",
   "Elbows tucked",
   "Core tight"
  ],
  "sets": 3,
  "reps": "8-15",
  "restSeconds": 60
 }
];

export const exerciseVideos: Record<string, { id: string; title: string }> = {
 "push-ups": {
  "id": "IODxDxX7oi4",
  "title": "Push-up form tutorial"
 },
 "dumbbell-bench-press": {
  "id": "VmB1G1K7v94",
  "title": "Dumbbell bench press form tutorial"
 },
 "incline-push-ups": {
  "id": "cfns5VDVVvk",
  "title": "Incline push-up form tutorial"
 },
 "bodyweight-squats": {
  "id": "aclHkVaku9U",
  "title": "Bodyweight squat form tutorial"
 },
 "goblet-squats": {
  "id": "MeIiIdhvXT4",
  "title": "Goblet squat form tutorial"
 },
 "romanian-deadlifts": {
  "id": "JCXUYuzwNrM",
  "title": "Romanian deadlift form tutorial"
 },
 "bulgarian-split-squats": {
  "id": "2C-uNgKwPLE",
  "title": "Bulgarian split squat form tutorial"
 },
 "pull-ups": {
  "id": "eGo4IYlbE5g",
  "title": "Pull-up form tutorial"
 },
 "dumbbell-rows": {
  "id": "roCP6wCXPqo",
  "title": "Single-arm dumbbell row form tutorial"
 },
 "lateral-raises": {
  "id": "3VcKaXpzqRo",
  "title": "Lateral raise form tutorial"
 },
 "bicycle-crunches": {
  "id": "9FGilxCbdz8",
  "title": "Bicycle crunch form tutorial"
 },
 "russian-twists": {
  "id": "wkD8rjkodUI",
  "title": "Russian twist form tutorial"
 },
 "leg-raises": {
  "id": "Q_8No4kN3GE",
  "title": "How To Do Hanging Leg Raises Correctly"
 },
 "mountain-climbers": {
  "id": "nmwgirgXLYM",
  "title": "Mountain climber form tutorial"
 },
 "jumping-jacks": {
  "id": "iSSAk4XCsRA",
  "title": "Jumping jack form tutorial"
 },
 "burpees": {
  "id": "auBLPXO8Fww",
  "title": "Burpee form tutorial"
 },
 "high-knees": {
  "id": "oDdkytliOqE",
  "title": "High knees form tutorial"
 },
 "jump-rope": {
  "id": "u3zgHI8QnqE",
  "title": "Jump rope form tutorial"
 },
 "cat-cow-stretch": {
  "id": "kqnua4rHVVA",
  "title": "Cat-cow form tutorial"
 },
 "hip-flexor-stretch": {
  "id": "4aa2Yp_3HKU",
  "title": "Hip flexor stretch tutorial"
 },
 "wall-sit": {
  "id": "y-wV4Venusw",
  "title": "Wall sit form tutorial"
 },
 "superman-hold": {
  "id": "cc6UVRS7PW4",
  "title": "Superman hold form tutorial"
 },
 "calf-raises": {
  "id": "-qsRtp_PbVM",
  "title": "Standing calf raise form tutorial"
 },
 "side-plank": {
  "id": "NXr4Fw8q60o",
  "title": "Side plank form tutorial"
 },
 "bicep-curls": {
  "id": "in7PaeYlhrM",
  "title": "Bicep curl form tutorial"
 },
 "walking-lunges": {
  "id": "2MbSPOB24XQ",
  "title": "Walking Lunges | Proper Form & Lower Body Exercise Demo"
 },
 "inverted-rows": {
  "id": "NXHOZPkn6R0",
  "title": "Introduction to Calisthenics - Inverted Rows"
 },
 "pike-push-ups": {
  "id": "pHR5yG6xBps",
  "title": "Pike Push Up Tutorial For Beginners"
 },
 "dumbbell-shoulder-press": {
  "id": "fuQpuu--bMI",
  "title": "Seated Dumbbell Shoulder Press Guide"
 },
 "plank-hold": {
  "id": "mwlp75MS6Rg",
  "title": "How to do a Plank | Proper Form & Technique"
 },
 "reverse-crunches": {
  "id": "Avp7Dz3XuNk",
  "title": "How To Do A Reverse Crunch Exercise Perfectly"
 },
 "flutter-kicks": {
  "id": "6D23AyECRGQ",
  "title": "How to Do Flutter Kicks"
 },
 "hollow-body-hold": {
  "id": "HAfUt2Cco74",
  "title": "Hollow Body Position Tutorial"
 },
 "v-ups": {
  "id": "DfVArP2V6kg",
  "title": "V-Ups Tutorial For Beginners"
 },
 "ab-wheel-rollout": {
  "id": "NbudTqiwguk",
  "title": "Ab Wheel Rollout - Proper Form & Technique"
 },
 "cable-crunches": {
  "id": "809A_MuZ2PY",
  "title": "How to Do Cable Crunches"
 },
 "toe-touches": {
  "id": "rHEzFsLf4-o",
  "title": "Toe Touches | Proper Form Tutorial"
 },
 "box-jumps": {
  "id": "3INzGHuk23U",
  "title": "How to Do a Box Jump"
 },
 "skaters": {
  "id": "2_S1sk9uYTo",
  "title": "Ice Skater Exercise: Explosive Lateral Plyometric"
 },
 "worlds-greatest-stretch": {
  "id": "T6j7BpxeqqU",
  "title": "World's Greatest Stretch Tutorial"
 },
 "hamstring-stretch": {
  "id": "uvMx3BmgE88",
  "title": "Seated Hamstring Stretch"
 },
 "thoracic-rotations": {
  "id": "FeORipksAlU",
  "title": "Thoracic Spine Mobility / Rotation Drill"
 },
 "tricep-dips": {
  "id": "07-CGKrJy38",
  "title": "How To Do Tricep Dips Correctly"
 },
 "glute-bridge": {
  "id": "n6JiF2jp2Ns",
  "title": "How to Do the Glute Bridge Properly"
 },
 "dead-bug": {
  "id": "bxn9FBrt4-A",
  "title": "How to do a Dead Bug"
 },
 "bird-dog": {
  "id": "wiFNA3sqjCA",
  "title": "How to Do the Bird Dog Exercise"
 },
 "inchworms": {
  "id": "VSp0z7Mp5IU",
  "title": "How to Do an Inchworm"
 },
 "bear-crawl": {
  "id": "rHDYv63a-VM",
  "title": "Bear Crawl Core Exercise Proper Form Tutorial"
 },
 "t-push-ups": {
  "id": "-SgeUqvNzag",
  "title": "T-Push Ups Tutorial"
 },
 "spiderman-push-ups": {
  "id": "HnrnLfymru0",
  "title": "Spider-Man Push Up Tutorial"
 },
 "kettlebell-swings": {
  "id": "YNwvx12oV2M",
  "title": "How to Kettlebell Swing Properly"
 },
 "turkish-get-up": {
  "id": "sgd8n917Zv0",
  "title": "How to Do a Turkish Get-Up"
 },
 "farmers-carry": {
  "id": "VBobkldqqvk",
  "title": "How To Do The Farmer's Walk Correctly"
 },
 "step-ups": {
  "id": "URHdW9js6DM",
  "title": "Understanding Proper Step Up Form and Technique"
 },
 "hip-thrusts": {
  "id": "hCm-70-9_XE",
  "title": "Hip Thrust Instructional Video"
 },
 "face-pulls": {
  "id": "eTCBSFlCJ_s",
  "title": "How to do a Face Pull"
 },
 "band-pull-aparts": {
  "id": "WqdNDTTe-9g",
  "title": "Resistance Band Pull Apart"
 },
 "copenhagen-plank": {
  "id": "48wlc5zn02A",
  "title": "Copenhagen Plank | Proper Form Tutorial"
 },
 "front-squats": {
  "id": "tm4CNhyMIHA",
  "title": "How To Front Squat"
 },
 "sumo-squats": {
  "id": "sqDGkIBYPAk",
  "title": "How to do Sumo Squats"
 },
 "leg-press": {
  "id": "XNvaNipSycI",
  "title": "Leg Press Tutorial"
 },
 "hack-squat": {
  "id": "GIbsUV1-O2I",
  "title": "Hack Squat Machine Tutorial"
 },
 "sissy-squat": {
  "id": "4Y30vn1IIe8",
  "title": "Proper Sissy Squat Form and Technique"
 },
 "hammer-curls": {
  "id": "zC3nLlEvin4",
  "title": "Dumbbell Hammer Curl Tutorial"
 },
 "tricep-pushdowns": {
  "id": "2-LAMcpzODU",
  "title": "Tricep Pushdown (Cable) Tutorial"
 },
 "concentration-curls": {
  "id": "ZcU2hN76UyA",
  "title": "Concentration Curls - Biceps Exercise"
 },
 "close-grip-push-ups": {
  "id": "0LZF3OY87uU",
  "title": "Close Grip Push-Up Proper Form Tutorial"
 }
};
