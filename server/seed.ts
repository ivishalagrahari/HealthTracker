import { db } from "./db";
import { exercises } from "@shared/schema";

const seedExercises = [
  // ED Exercises
  {
    title: "Kegel Holds",
    duration: "2 min",
    type: "Strength",
    description: "Build pelvic floor strength with controlled holds",
    instructions: "Contract pelvic floor muscles for 5 seconds, then relax for 5 seconds. Repeat 10 times.",
    condition: "ED",
    level: 1,
  },
  {
    title: "Reverse Kegels",
    duration: "3 min",
    type: "Relaxation",
    description: "Release tension in pelvic muscles",
    instructions: "Gently push down as if trying to urinate. Hold for 3 seconds, relax. Repeat 10 times.",
    condition: "ED",
    level: 1,
  },
  {
    title: "Deep Breathing",
    duration: "5 min",
    type: "Mindfulness",
    description: "Reduce stress and improve blood flow",
    instructions: "Breathe deeply through nose for 4 counts, hold for 4, exhale for 6. Repeat.",
    condition: "BOTH",
    level: 1,
  },
  {
    title: "Pelvic Tilts",
    duration: "4 min",
    type: "Strength",
    description: "Strengthen core and pelvic connection",
    instructions: "Lie on back, tilt pelvis up and down gently. 15 reps.",
    condition: "ED",
    level: 2,
  },
  // PE Exercises
  {
    title: "Start-Stop Training",
    duration: "10 min",
    type: "Control",
    description: "Build ejaculatory control awareness",
    instructions: "Stimulate until 7/10 arousal, stop completely. Wait 30 seconds. Repeat 3 times.",
    condition: "PE",
    level: 1,
  },
  {
    title: "Squeeze Technique",
    duration: "8 min",
    type: "Control",
    description: "Delay ejaculation using squeeze method",
    instructions: "When nearing climax, squeeze tip firmly for 5 seconds. Arousal should drop.",
    condition: "PE",
    level: 2,
  },
  {
    title: "Edging Practice",
    duration: "15 min",
    type: "Control",
    description: "Advanced control training",
    instructions: "Bring yourself to 8/10 arousal, back off. Repeat for duration.",
    condition: "PE",
    level: 3,
  },
  {
    title: "Sensate Focus",
    duration: "5 min",
    type: "Sensation",
    description: "Reduce performance anxiety",
    instructions: "Focus on sensations without goal. Explore touch mindfully.",
    condition: "BOTH",
    level: 1,
  },
];

export async function seedDatabase() {
  console.log("🌱 Seeding database...");
  
  try {
    // Check if exercises already exist
    const existing = await db.select().from(exercises);
    
    if (existing.length > 0) {
      console.log("✅ Database already seeded, skipping.");
      return;
    }

    // Insert seed exercises
    await db.insert(exercises).values(seedExercises);
    
    console.log("✅ Database seeded successfully!");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  }
}

// Run seed if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}
