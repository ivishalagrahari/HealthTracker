// Advanced Plan Generation Engine
// Deeply analyzes assessment answers and generates highly personalized 30-day plans

interface AssessmentAnswers {
  [key: number]: string;
}

interface ExerciseItem {
  name: string;
  sanskritName?: string;
  duration: string;
  type: 'kegel' | 'breathing' | 'yoga';
  intensity: 'beginner' | 'intermediate' | 'advanced';
  focusArea: string;
}

interface ExerciseRound {
  round: number;
  exercises: ExerciseItem[];
}

interface FoodItem {
  name: string;
  emoji: string;
  imageUrl: string;
  benefit: string;
}

interface DayPlan {
  dayNumber: number;
  phase: string;
  morning: string;
  mainExercise: string;
  pelvicFloorTraining: string;
  breathing: string;
  dailyTask: string;
  nutrition: string;
  foodToAvoid: string;
  evening: string;
  affirmation: string;
  progressReason: string;
  exerciseRounds?: ExerciseRound[];
  foods?: FoodItem[];
  focusAreas?: string[];
  personalizedTips?: string[];
}

// ============ USER PROFILE BUILDER ============

interface UserProfile {
  condition: 'ED' | 'PE';
  severity: 'mild' | 'moderate' | 'severe';
  pelvicFloorStrength: 'weak' | 'moderate' | 'strong';
  stressLevel: 'low' | 'medium' | 'high';
  anxietyLevel: 'low' | 'medium' | 'high';
  sleepQuality: 'poor' | 'okay' | 'great';
  pornUsage: 'none' | 'low' | 'moderate' | 'high';
  masturbationFrequency: 'none' | 'low' | 'moderate' | 'high';
  confidenceLevel: 'low' | 'medium' | 'high';
  relationshipStatus: 'single' | 'dating' | 'married';
  exerciseHistory: 'none' | 'some' | 'regular';
  age: 'young' | 'middle' | 'older';
  morningErections: 'never' | 'rarely' | 'sometimes' | 'always'; // ED specific
  duration: 'very_short' | 'short' | 'moderate' | 'good'; // PE specific
  controlLevel: 'none' | 'some' | 'moderate' | 'good'; // PE specific
  focusAreas: string[];
  primaryIssues: string[];
}

// ============ ED ASSESSMENT QUESTIONS ============
// Q1: How often do you experience difficulty getting an erection?
// Q2: How would you rate the hardness of your erections?
// Q3: How often do you wake up with morning erections?
// Q4: How often do you watch pornography?
// Q5: How would you describe your stress levels?
// Q6: How many hours of sleep do you typically get?
// Q7: How confident do you feel about sexual performance?
// Q8: Do you exercise regularly?
// Q9: What is your relationship status?
// Q10: How often do you masturbate?
// Q11: Do you experience performance anxiety?
// Q12: How would you rate your overall energy levels?

// ============ PE ASSESSMENT QUESTIONS ============
// Q1: How long do you typically last during intercourse?
// Q2: How much control do you feel you have?
// Q3: How anxious do you feel before/during sex?
// Q4: How often do you watch pornography?
// Q5: How would you describe your stress levels?
// Q6: How many hours of sleep do you typically get?
// Q7: How confident do you feel about sexual performance?
// Q8: Do you exercise regularly?
// Q9: Are you aware of your pelvic floor muscles?
// Q10: How often do you masturbate?
// Q11: What is your relationship status?
// Q12: How would you rate your overall energy levels?

function buildUserProfile(condition: string, answers: AssessmentAnswers): UserProfile {
  const profile: UserProfile = {
    condition: condition as 'ED' | 'PE',
    severity: 'moderate',
    pelvicFloorStrength: 'moderate',
    stressLevel: 'medium',
    anxietyLevel: 'medium',
    sleepQuality: 'okay',
    pornUsage: 'low',
    masturbationFrequency: 'low',
    confidenceLevel: 'medium',
    relationshipStatus: 'single',
    exerciseHistory: 'some',
    age: 'middle',
    morningErections: 'sometimes',
    duration: 'moderate',
    controlLevel: 'some',
    focusAreas: [],
    primaryIssues: []
  };

  if (condition === 'ED') {
    // Q1: Difficulty frequency
    const difficultyFreq = answers[1]?.toLowerCase() || '';
    if (difficultyFreq.includes('always') || difficultyFreq.includes('every')) {
      profile.severity = 'severe';
      profile.primaryIssues.push('Consistent erectile difficulty');
    } else if (difficultyFreq.includes('often') || difficultyFreq.includes('most')) {
      profile.severity = 'moderate';
      profile.primaryIssues.push('Frequent erectile issues');
    } else {
      profile.severity = 'mild';
    }

    // Q2: Hardness rating
    const hardness = answers[2]?.toLowerCase() || '';
    if (hardness.includes('marshmallow') || hardness.includes('very soft') || hardness.includes('1') || hardness.includes('2')) {
      profile.severity = 'severe';
      profile.pelvicFloorStrength = 'weak';
      profile.focusAreas.push('Blood flow improvement');
      profile.primaryIssues.push('Low erection hardness');
    } else if (hardness.includes('soft') || hardness.includes('tofu') || hardness.includes('3') || hardness.includes('4')) {
      profile.pelvicFloorStrength = 'weak';
      profile.focusAreas.push('Pelvic floor strengthening');
    } else if (hardness.includes('firm') || hardness.includes('5') || hardness.includes('6')) {
      profile.pelvicFloorStrength = 'moderate';
    } else {
      profile.pelvicFloorStrength = 'strong';
    }

    // Q3: Morning erections
    const morning = answers[3]?.toLowerCase() || '';
    if (morning.includes('never') || morning.includes('none')) {
      profile.morningErections = 'never';
      profile.severity = 'severe';
      profile.focusAreas.push('Hormonal balance');
      profile.primaryIssues.push('No morning erections');
    } else if (morning.includes('rarely') || morning.includes('few')) {
      profile.morningErections = 'rarely';
      profile.focusAreas.push('Testosterone optimization');
    } else if (morning.includes('sometimes') || morning.includes('occasional')) {
      profile.morningErections = 'sometimes';
    } else {
      profile.morningErections = 'always';
    }

  } else {
    // PE Condition
    // Q1: Duration
    const duration = answers[1]?.toLowerCase() || '';
    if (duration.includes('< 1') || duration.includes('less than 1') || duration.includes('under 1') || duration.includes('30 sec')) {
      profile.duration = 'very_short';
      profile.severity = 'severe';
      profile.primaryIssues.push('Very short duration');
    } else if (duration.includes('1-2') || duration.includes('1 min') || duration.includes('2 min')) {
      profile.duration = 'short';
      profile.severity = 'moderate';
      profile.primaryIssues.push('Short duration');
    } else if (duration.includes('2-5') || duration.includes('3') || duration.includes('4') || duration.includes('5')) {
      profile.duration = 'moderate';
      profile.severity = 'mild';
    } else {
      profile.duration = 'good';
      profile.severity = 'mild';
    }

    // Q2: Control level
    const control = answers[2]?.toLowerCase() || '';
    if (control.includes('never') || control.includes('none') || control.includes('no control')) {
      profile.controlLevel = 'none';
      profile.severity = 'severe';
      profile.focusAreas.push('Arousal awareness');
      profile.primaryIssues.push('No ejaculation control');
    } else if (control.includes('rarely') || control.includes('little')) {
      profile.controlLevel = 'some';
      profile.focusAreas.push('Control techniques');
    } else if (control.includes('sometimes') || control.includes('moderate')) {
      profile.controlLevel = 'moderate';
    } else {
      profile.controlLevel = 'good';
    }

    // Q3: Anxiety (PE specific)
    const anxiety = answers[3]?.toLowerCase() || '';
    if (anxiety.includes('very') || anxiety.includes('extremely') || anxiety.includes('always')) {
      profile.anxietyLevel = 'high';
      profile.focusAreas.push('Anxiety management');
      profile.primaryIssues.push('High performance anxiety');
    } else if (anxiety.includes('moderate') || anxiety.includes('sometimes')) {
      profile.anxietyLevel = 'medium';
    } else {
      profile.anxietyLevel = 'low';
    }

    // Q9: Pelvic floor awareness (PE specific)
    const awareness = answers[9]?.toLowerCase() || '';
    if (awareness.includes('what') || awareness.includes('no idea') || awareness.includes("don't know")) {
      profile.pelvicFloorStrength = 'weak';
      profile.focusAreas.push('Pelvic floor awareness');
    } else if (awareness.includes('vague') || awareness.includes('somewhat')) {
      profile.pelvicFloorStrength = 'moderate';
    } else {
      profile.pelvicFloorStrength = 'strong';
    }
  }

  // Common questions for both conditions
  // Q4 (ED) / Q4 (PE): Pornography usage
  const porn = answers[4]?.toLowerCase() || '';
  if (porn.includes('daily') || porn.includes('every day') || porn.includes('multiple')) {
    profile.pornUsage = 'high';
    profile.focusAreas.push('Dopamine reset');
    profile.primaryIssues.push('High pornography consumption');
  } else if (porn.includes('weekly') || porn.includes('few times')) {
    profile.pornUsage = 'moderate';
  } else if (porn.includes('monthly') || porn.includes('rarely')) {
    profile.pornUsage = 'low';
  } else {
    profile.pornUsage = 'none';
  }

  // Q5: Stress levels
  const stress = answers[5]?.toLowerCase() || '';
  if (stress.includes('high') || stress.includes('always') || stress.includes('very')) {
    profile.stressLevel = 'high';
    profile.focusAreas.push('Stress reduction');
    profile.primaryIssues.push('High stress levels');
  } else if (stress.includes('moderate') || stress.includes('sometimes')) {
    profile.stressLevel = 'medium';
  } else {
    profile.stressLevel = 'low';
  }

  // Q6: Sleep quality
  const sleep = answers[6]?.toLowerCase() || '';
  if (sleep.includes('< 5') || sleep.includes('poor') || sleep.includes('4') || sleep.includes('3') || sleep.includes('bad')) {
    profile.sleepQuality = 'poor';
    profile.focusAreas.push('Sleep optimization');
    profile.primaryIssues.push('Poor sleep quality');
  } else if (sleep.includes('5-6') || sleep.includes('okay') || sleep.includes('decent')) {
    profile.sleepQuality = 'okay';
  } else {
    profile.sleepQuality = 'great';
  }

  // Q7: Confidence
  const confidence = answers[7]?.toLowerCase() || '';
  if (confidence.includes('not') || confidence.includes('low') || confidence.includes('anxious') || confidence.includes('nervous')) {
    profile.confidenceLevel = 'low';
    profile.focusAreas.push('Confidence building');
    profile.primaryIssues.push('Low sexual confidence');
  } else if (confidence.includes('somewhat') || confidence.includes('moderate')) {
    profile.confidenceLevel = 'medium';
  } else {
    profile.confidenceLevel = 'high';
  }

  // Q8: Exercise history
  const exercise = answers[8]?.toLowerCase() || '';
  if (exercise.includes('never') || exercise.includes('no') || exercise.includes('rarely')) {
    profile.exerciseHistory = 'none';
    profile.focusAreas.push('Physical fitness');
  } else if (exercise.includes('sometimes') || exercise.includes('occasionally')) {
    profile.exerciseHistory = 'some';
  } else {
    profile.exerciseHistory = 'regular';
  }

  // Relationship status (Q9 for ED, Q11 for PE)
  const relationshipQ = condition === 'ED' ? answers[9] : answers[11];
  const relationship = relationshipQ?.toLowerCase() || '';
  if (relationship.includes('married') || relationship.includes('long-term')) {
    profile.relationshipStatus = 'married';
  } else if (relationship.includes('dating') || relationship.includes('relationship')) {
    profile.relationshipStatus = 'dating';
  } else {
    profile.relationshipStatus = 'single';
  }

  // Masturbation frequency (Q10 for both)
  const masturbation = answers[10]?.toLowerCase() || '';
  if (masturbation.includes('daily') || masturbation.includes('multiple') || masturbation.includes('every day')) {
    profile.masturbationFrequency = 'high';
    if (profile.pornUsage === 'high') {
      profile.focusAreas.push('Sexual habit reset');
    }
  } else if (masturbation.includes('weekly') || masturbation.includes('few times')) {
    profile.masturbationFrequency = 'moderate';
  } else if (masturbation.includes('monthly') || masturbation.includes('rarely')) {
    profile.masturbationFrequency = 'low';
  } else {
    profile.masturbationFrequency = 'none';
  }

  // Performance anxiety (Q11 for ED)
  if (condition === 'ED') {
    const performanceAnxiety = answers[11]?.toLowerCase() || '';
    if (performanceAnxiety.includes('always') || performanceAnxiety.includes('yes') || performanceAnxiety.includes('very')) {
      profile.anxietyLevel = 'high';
      profile.focusAreas.push('Performance anxiety reduction');
      profile.primaryIssues.push('Performance anxiety');
    } else if (performanceAnxiety.includes('sometimes') || performanceAnxiety.includes('moderate')) {
      profile.anxietyLevel = 'medium';
    } else {
      profile.anxietyLevel = 'low';
    }
  }

  // Remove duplicates from focus areas and issues
  profile.focusAreas = Array.from(new Set(profile.focusAreas));
  profile.primaryIssues = Array.from(new Set(profile.primaryIssues));

  return profile;
}

// ============ EXERCISE DATABASES ============

const yogaExercisesDatabase = {
  bloodFlow: [
    { name: 'Downward Dog', sanskritName: 'ADHO MUKHA SVANASANA', duration: '00:45', focusArea: 'Blood circulation' },
    { name: 'Bridge Pose', sanskritName: 'SETU BANDHASANA', duration: '00:40', focusArea: 'Pelvic blood flow' },
    { name: 'Legs Up The Wall', sanskritName: 'VIPARITA KARANI', duration: '01:00', focusArea: 'Venous return' },
    { name: 'Shoulder Stand', sanskritName: 'SARVANGASANA', duration: '00:45', focusArea: 'Circulation boost' },
  ],
  pelvicStrength: [
    { name: "Celebate's Pose", sanskritName: 'BRAHMA CHARYASANA', duration: '00:30', focusArea: 'Pelvic alignment' },
    { name: 'Thunderbolt Pose', sanskritName: 'VAJRASANA', duration: '00:40', focusArea: 'Pelvic stability' },
    { name: 'Hero Pose', sanskritName: 'VIRASANA', duration: '00:40', focusArea: 'Hip flexibility' },
    { name: 'Bound Angle Pose', sanskritName: 'BADDHA KONASANA', duration: '00:45', focusArea: 'Groin opening' },
    { name: 'Garland Pose', sanskritName: 'MALASANA', duration: '00:35', focusArea: 'Pelvic floor stretch' },
  ],
  stressRelief: [
    { name: "Child's Pose", sanskritName: 'BALASANA', duration: '00:45', focusArea: 'Deep relaxation' },
    { name: 'Corpse Pose', sanskritName: 'SAVASANA', duration: '01:30', focusArea: 'Complete relaxation' },
    { name: 'Cat-Cow Pose', sanskritName: 'MARJARYASANA-BITILASANA', duration: '00:40', focusArea: 'Spine relaxation' },
    { name: 'Forward Fold', sanskritName: 'UTTANASANA', duration: '00:30', focusArea: 'Tension release' },
  ],
  coreStrength: [
    { name: 'Plank Pose', sanskritName: 'PHALAKASANA', duration: '00:30', focusArea: 'Core activation' },
    { name: 'Boat Pose', sanskritName: 'NAVASANA', duration: '00:25', focusArea: 'Core power' },
    { name: 'Warrior Pose I', sanskritName: 'VIRABHADRASANA I', duration: '00:45', focusArea: 'Strength building' },
    { name: 'Chair Pose', sanskritName: 'UTKATASANA', duration: '00:30', focusArea: 'Lower body strength' },
  ],
  flexibility: [
    { name: 'Head-to-Knee Forward Bend', sanskritName: 'JANU SIRSASANA', duration: '00:30', focusArea: 'Hamstring stretch' },
    { name: 'Pigeon Pose', sanskritName: 'KAPOTASANA', duration: '00:45', focusArea: 'Hip opening' },
    { name: 'Seated Forward Bend', sanskritName: 'PASCHIMOTTANASANA', duration: '00:40', focusArea: 'Back stretch' },
    { name: 'Supine Twist', sanskritName: 'SUPTA MATSYENDRASANA', duration: '00:35', focusArea: 'Spine mobility' },
  ],
  energizing: [
    { name: 'Sun Salutation A', sanskritName: 'SURYA NAMASKAR A', duration: '01:30', focusArea: 'Full body activation' },
    { name: 'Mountain Pose', sanskritName: 'TADASANA', duration: '00:20', focusArea: 'Grounding' },
    { name: 'Warrior Pose II', sanskritName: 'VIRABHADRASANA II', duration: '00:40', focusArea: 'Power stance' },
    { name: 'Triangle Pose', sanskritName: 'TRIKONASANA', duration: '00:35', focusArea: 'Energy flow' },
  ]
};

const kegelExercisesDatabase = {
  beginner: [
    { name: 'Pelvic Floor Awareness', duration: '00:20', focusArea: 'Muscle identification' },
    { name: 'Gentle Floor Clench', duration: '00:25', focusArea: 'Basic activation' },
    { name: 'Light Quick Pulses', duration: '00:20', focusArea: 'Muscle awareness' },
  ],
  intermediate: [
    { name: 'Pelvic Floor Clench', duration: '00:30', focusArea: 'Strength building' },
    { name: 'Quick Pulses', duration: '00:30', focusArea: 'Rapid engagement' },
    { name: 'Hold & Release', duration: '00:45', focusArea: 'Endurance training' },
    { name: 'Elevator Kegels', duration: '00:40', focusArea: 'Progressive contraction' },
  ],
  advanced: [
    { name: 'Progressive Holds', duration: '01:00', focusArea: 'Maximum strength' },
    { name: 'Power Kegels', duration: '00:45', focusArea: 'Peak performance' },
    { name: 'Sustained Contraction', duration: '01:15', focusArea: 'Ultimate endurance' },
    { name: 'Rapid Fire Protocol', duration: '00:50', focusArea: 'Speed and control' },
  ],
  reverseKegels: [
    { name: 'Reverse Kegel Basics', duration: '00:30', focusArea: 'Muscle relaxation' },
    { name: 'Pelvic Floor Relaxation', duration: '00:35', focusArea: 'Tension release' },
    { name: 'Deep Relaxation Hold', duration: '00:45', focusArea: 'Complete relaxation' },
  ]
};

const breathingExercisesDatabase = {
  calming: [
    { name: '4-7-8 Breathing', duration: '00:25', focusArea: 'Deep relaxation' },
    { name: 'Box Breathing', duration: '00:20', focusArea: 'Stress reduction' },
    { name: 'Alternate Nostril Breathing', duration: '00:30', focusArea: 'Balance' },
  ],
  energizing: [
    { name: 'Kapalbhati Pranayama', duration: '00:30', focusArea: 'Energy boost' },
    { name: 'Bhastrika Breathing', duration: '00:25', focusArea: 'Vitality' },
    { name: 'Breath of Fire', duration: '00:20', focusArea: 'Activation' },
  ],
  arousalControl: [
    { name: 'Diaphragm Breathing', duration: '00:30', focusArea: 'Core control' },
    { name: 'Rhythmic Breathing', duration: '00:25', focusArea: 'Arousal awareness' },
    { name: 'Deep Ocean Breath', duration: '00:30', focusArea: 'Control practice' },
    { name: 'Arousal Control Breath', duration: '00:35', focusArea: 'Timing control' },
  ],
  anxiety: [
    { name: 'Grounding Breath', duration: '00:25', focusArea: 'Anxiety relief' },
    { name: 'Progressive Relaxation Breath', duration: '00:40', focusArea: 'Tension release' },
    { name: 'Calming Wave Breath', duration: '00:30', focusArea: 'Peace' },
  ]
};

const foodDatabase: { [key: string]: FoodItem[] } = {
  'nitric_oxide': [
    { name: 'Beets', emoji: '🍓', imageUrl: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=200', benefit: 'Boosts nitric oxide production' },
    { name: 'Spinach', emoji: '🥬', imageUrl: 'https://images.unsplash.com/photo-1511621776486-a01980e01a18?w=200', benefit: 'Rich in nitrates for blood flow' },
    { name: 'Pomegranate', emoji: '🍎', imageUrl: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd5a0d7?w=200', benefit: 'Powerful antioxidant for circulation' },
    { name: 'Dark Chocolate', emoji: '🍫', imageUrl: 'https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=200', benefit: 'Flavanols improve blood vessel function' },
    { name: 'Watermelon', emoji: '🍉', imageUrl: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=200', benefit: 'Natural citrulline for blood flow' },
  ],
  'testosterone': [
    { name: 'Oysters', emoji: '🦪', imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=200', benefit: 'Highest zinc content for testosterone' },
    { name: 'Eggs', emoji: '🥚', imageUrl: 'https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=200', benefit: 'Cholesterol for hormone production' },
    { name: 'Tuna', emoji: '🐟', imageUrl: 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=200', benefit: 'Vitamin D boosts testosterone' },
    { name: 'Beef', emoji: '🥩', imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200', benefit: 'Zinc and protein for hormones' },
  ],
  'zinc': [
    { name: 'Pumpkin Seeds', emoji: '🎃', imageUrl: 'https://images.unsplash.com/photo-1585644156929-51fa2e7b2d25?w=200', benefit: 'High zinc for sexual health' },
    { name: 'Cashews', emoji: '🥜', imageUrl: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=200', benefit: 'Zinc and magnesium combo' },
    { name: 'Chickpeas', emoji: '🫘', imageUrl: 'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=200', benefit: 'Plant-based zinc source' },
  ],
  'magnesium': [
    { name: 'Dark Leafy Greens', emoji: '🥗', imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200', benefit: 'Calms nervous system' },
    { name: 'Almonds', emoji: '🌰', imageUrl: 'https://images.unsplash.com/photo-1585518419759-ce22f2ac9ca9?w=200', benefit: 'Reduces stress hormones' },
    { name: 'Avocado', emoji: '🥑', imageUrl: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=200', benefit: 'Healthy fats and magnesium' },
    { name: 'Banana', emoji: '🍌', imageUrl: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=200', benefit: 'Potassium and magnesium' },
  ],
  'arginine': [
    { name: 'Turkey', emoji: '🍗', imageUrl: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=200', benefit: 'L-arginine for blood flow' },
    { name: 'Walnuts', emoji: '🥜', imageUrl: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=200', benefit: 'Omega-3 and arginine' },
    { name: 'Sesame Seeds', emoji: '🌾', imageUrl: 'https://images.unsplash.com/photo-1599599810620-f5e5b5e9d4f0?w=200', benefit: 'Rich in arginine' },
  ],
  'serotonin': [
    { name: 'Salmon', emoji: '🐟', imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=200', benefit: 'Omega-3 for mood' },
    { name: 'Turkey', emoji: '🦃', imageUrl: 'https://images.unsplash.com/photo-1574672280600-4accfa5b6f98?w=200', benefit: 'Tryptophan for serotonin' },
    { name: 'Cheese', emoji: '🧀', imageUrl: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=200', benefit: 'Tryptophan source' },
  ]
};

// ============ SMART EXERCISE SELECTION ============

function selectExercisesForProfile(profile: UserProfile, day: number, phase: string): ExerciseRound[] {
  const rounds: ExerciseRound[] = [];
  let round1: ExerciseItem[] = [];
  let round2: ExerciseItem[] = [];

  // Determine exercise intensity based on day and severity
  let intensity: 'beginner' | 'intermediate' | 'advanced' = 'intermediate';
  if (phase === 'foundation' || profile.exerciseHistory === 'none') {
    intensity = 'beginner';
  } else if (phase === 'performance' || phase === 'stabilization') {
    intensity = profile.severity === 'severe' ? 'intermediate' : 'advanced';
  }

  // Select Kegel exercises based on condition and profile
  let kegelExercises: any[] = [];
  if (profile.condition === 'PE') {
    // PE needs more reverse kegels for relaxation
    if (profile.severity === 'severe' || profile.controlLevel === 'none') {
      kegelExercises = [...kegelExercisesDatabase.reverseKegels, ...kegelExercisesDatabase.beginner];
    } else {
      kegelExercises = [...kegelExercisesDatabase[intensity], ...kegelExercisesDatabase.reverseKegels.slice(0, 1)];
    }
  } else {
    // ED needs strength-focused kegels
    kegelExercises = kegelExercisesDatabase[intensity];
    if (profile.pelvicFloorStrength === 'weak') {
      kegelExercises = kegelExercisesDatabase.beginner;
    }
  }

  // Select yoga poses based on focus areas
  let yogaExercises: any[] = [];
  if (profile.focusAreas.includes('Blood flow improvement') || profile.condition === 'ED') {
    yogaExercises.push(...yogaExercisesDatabase.bloodFlow.slice(0, 2));
  }
  if (profile.focusAreas.includes('Pelvic floor strengthening') || profile.focusAreas.includes('Pelvic floor awareness')) {
    yogaExercises.push(...yogaExercisesDatabase.pelvicStrength.slice(0, 2));
  }
  if (profile.stressLevel === 'high' || profile.focusAreas.includes('Stress reduction')) {
    yogaExercises.push(...yogaExercisesDatabase.stressRelief.slice(0, 2));
  }
  if (profile.anxietyLevel === 'high') {
    yogaExercises.push(...yogaExercisesDatabase.stressRelief.slice(0, 1));
  }
  if (yogaExercises.length < 3) {
    yogaExercises.push(...yogaExercisesDatabase.flexibility.slice(0, 2));
  }

  // Select breathing exercises based on profile
  let breathingExercises: any[] = [];
  if (profile.condition === 'PE') {
    breathingExercises.push(...breathingExercisesDatabase.arousalControl.slice(0, 2));
  }
  if (profile.anxietyLevel === 'high' || profile.stressLevel === 'high') {
    breathingExercises.push(...breathingExercisesDatabase.anxiety.slice(0, 1));
    breathingExercises.push(...breathingExercisesDatabase.calming.slice(0, 1));
  }
  if (profile.sleepQuality === 'poor') {
    breathingExercises.push(...breathingExercisesDatabase.calming.slice(0, 2));
  }
  if (breathingExercises.length < 2) {
    breathingExercises.push(...breathingExercisesDatabase.calming.slice(0, 2));
  }

  // Rotate exercises based on day number to provide variety
  const dayOffset = (day - 1) % 3;

  // Build Round 1 (more intense)
  const kegel1 = kegelExercises[(dayOffset) % kegelExercises.length];
  const yoga1 = yogaExercises[(dayOffset) % yogaExercises.length];
  const yoga2 = yogaExercises[(dayOffset + 1) % yogaExercises.length];
  const breathing1 = breathingExercises[(dayOffset) % breathingExercises.length];

  round1.push({
    name: kegel1.name,
    duration: kegel1.duration,
    type: 'kegel',
    intensity,
    focusArea: kegel1.focusArea
  });
  round1.push({
    name: yoga1.name,
    sanskritName: yoga1.sanskritName,
    duration: yoga1.duration,
    type: 'yoga',
    intensity,
    focusArea: yoga1.focusArea
  });
  round1.push({
    name: breathing1.name,
    duration: breathing1.duration,
    type: 'breathing',
    intensity,
    focusArea: breathing1.focusArea
  });

  // Build Round 2 (variation)
  const kegel2 = kegelExercises[(dayOffset + 1) % kegelExercises.length];
  const yoga3 = yogaExercises[(dayOffset + 2) % yogaExercises.length];
  const breathing2 = breathingExercises[(dayOffset + 1) % breathingExercises.length];

  round2.push({
    name: kegel2.name,
    duration: kegel2.duration,
    type: 'kegel',
    intensity,
    focusArea: kegel2.focusArea
  });
  round2.push({
    name: yoga2.name,
    sanskritName: yoga2.sanskritName,
    duration: yoga2.duration,
    type: 'yoga',
    intensity,
    focusArea: yoga2.focusArea
  });
  round2.push({
    name: yoga3.name,
    sanskritName: yoga3.sanskritName,
    duration: yoga3.duration,
    type: 'yoga',
    intensity,
    focusArea: yoga3.focusArea
  });
  round2.push({
    name: breathing2.name,
    duration: breathing2.duration,
    type: 'breathing',
    intensity,
    focusArea: breathing2.focusArea
  });

  rounds.push({ round: 1, exercises: round1 });
  rounds.push({ round: 2, exercises: round2 });

  return rounds;
}

// ============ PERSONALIZED TIPS GENERATOR ============

function generatePersonalizedTips(profile: UserProfile, phase: string): string[] {
  const tips: string[] = [];

  if (profile.pornUsage === 'high') {
    tips.push('Reducing pornography exposure helps reset dopamine sensitivity for better arousal response');
  }
  if (profile.stressLevel === 'high') {
    tips.push('Practice the breathing exercises when feeling stressed - they directly impact performance');
  }
  if (profile.sleepQuality === 'poor') {
    tips.push('Aim for 7-8 hours of sleep - testosterone is produced primarily during deep sleep');
  }
  if (profile.condition === 'ED' && profile.morningErections === 'never') {
    tips.push('Track morning erections - their return is a key indicator of improvement');
  }
  if (profile.condition === 'PE' && profile.controlLevel === 'none') {
    tips.push('Focus on the reverse kegel exercises - they teach you to relax the pelvic floor');
  }
  if (profile.anxietyLevel === 'high') {
    tips.push('Performance anxiety is common - the breathing exercises will help you stay calm');
  }
  if (profile.confidenceLevel === 'low') {
    tips.push('Confidence builds with practice - each completed day strengthens your mental game');
  }
  if (profile.masturbationFrequency === 'high' && profile.condition === 'PE') {
    tips.push('Practice the start-stop technique during solo sessions to build control');
  }

  return tips.slice(0, 3); // Return max 3 tips per day
}

// ============ MAIN PLAN GENERATOR ============

export function generatePersonalizedPlan(
  condition: string,
  answers: AssessmentAnswers
): { plans: DayPlan[] } {
  // Build comprehensive user profile
  const profile = buildUserProfile(condition, answers);
  
  const plans: DayPlan[] = [];

  // Generate 30 days based on profile
  for (let day = 1; day <= 30; day++) {
    let phase: string;
    let phaseDay: number;

    // Determine phase based on severity
    if (profile.severity === 'severe') {
      // Severe cases get longer foundation phase
      if (day <= 10) {
        phase = 'foundation';
        phaseDay = day;
      } else if (day <= 20) {
        phase = 'strengthening';
        phaseDay = day - 10;
      } else if (day <= 27) {
        phase = 'performance';
        phaseDay = day - 20;
      } else {
        phase = 'stabilization';
        phaseDay = day - 27;
      }
    } else if (profile.severity === 'moderate') {
      // Standard progression
      if (day <= 7) {
        phase = 'foundation';
        phaseDay = day;
      } else if (day <= 15) {
        phase = 'strengthening';
        phaseDay = day - 7;
      } else if (day <= 25) {
        phase = 'performance';
        phaseDay = day - 15;
      } else {
        phase = 'stabilization';
        phaseDay = day - 25;
      }
    } else {
      // Mild cases can progress faster
      if (day <= 5) {
        phase = 'foundation';
        phaseDay = day;
      } else if (day <= 12) {
        phase = 'strengthening';
        phaseDay = day - 5;
      } else if (day <= 25) {
        phase = 'performance';
        phaseDay = day - 12;
      } else {
        phase = 'stabilization';
        phaseDay = day - 25;
      }
    }

    const exerciseRounds = selectExercisesForProfile(profile, day, phase);
    const tips = generatePersonalizedTips(profile, phase);

    // Select appropriate foods based on condition and phase
    let foods: FoodItem[];
    if (profile.condition === 'ED') {
      if (phase === 'foundation') {
        foods = foodDatabase['nitric_oxide'];
      } else if (phase === 'strengthening') {
        foods = [...foodDatabase['testosterone'].slice(0, 2), ...foodDatabase['zinc'].slice(0, 1)];
      } else {
        foods = [...foodDatabase['arginine'].slice(0, 2), ...foodDatabase['nitric_oxide'].slice(0, 1)];
      }
    } else {
      // PE focuses on serotonin and magnesium for control
      if (phase === 'foundation') {
        foods = foodDatabase['magnesium'];
      } else if (phase === 'strengthening') {
        foods = [...foodDatabase['serotonin'].slice(0, 2), ...foodDatabase['magnesium'].slice(0, 1)];
      } else {
        foods = [...foodDatabase['zinc'].slice(0, 2), ...foodDatabase['serotonin'].slice(0, 1)];
      }
    }

    // Generate day plan based on profile
    const dayPlan = generateDayPlan(profile, day, phase, phaseDay, exerciseRounds, foods, tips);
    plans.push(dayPlan);
  }

  return { plans };
}

function generateDayPlan(
  profile: UserProfile,
  day: number,
  phase: string,
  phaseDay: number,
  exerciseRounds: ExerciseRound[],
  foods: FoodItem[],
  tips: string[]
): DayPlan {
  // Morning routine based on profile
  let morning: string;
  if (profile.stressLevel === 'high' || profile.anxietyLevel === 'high') {
    morning = phase === 'foundation' 
      ? 'Gentle 5-minute calming breath (focus on relaxation)'
      : 'Morning anxiety-reduction breathing + light stretching';
  } else if (profile.sleepQuality === 'poor') {
    morning = 'Energizing 5-minute breathwork to boost energy';
  } else {
    morning = phase === 'foundation'
      ? 'Gentle 5-minute deep breathing practice'
      : `${5 + Math.floor(phaseDay / 2)}-minute dynamic breathing + stretching`;
  }

  // Main exercise description
  let mainExercise: string;
  if (profile.condition === 'ED') {
    if (phase === 'foundation') {
      mainExercise = day === 1 
        ? 'Pelvic Floor Awareness Introduction'
        : `Building Foundation - Day ${phaseDay}`;
    } else if (phase === 'strengthening') {
      mainExercise = `Progressive Strength Training - Level ${Math.ceil(phaseDay / 2)}`;
    } else if (phase === 'performance') {
      mainExercise = `Advanced Performance Protocol - Session ${phaseDay}`;
    } else {
      mainExercise = 'Long-term Maintenance Protocol';
    }
  } else {
    // PE specific
    if (phase === 'foundation') {
      mainExercise = day === 1
        ? 'Sensitivity Awareness & Control Introduction'
        : `Arousal Awareness Training - Day ${phaseDay}`;
    } else if (phase === 'strengthening') {
      mainExercise = `Start-Stop Technique Mastery - Session ${phaseDay}`;
    } else if (phase === 'performance') {
      mainExercise = `Squeeze Technique & Control - Level ${Math.ceil(phaseDay / 2)}`;
    } else {
      mainExercise = 'Integrated Control Maintenance';
    }
  }

  // Pelvic floor training based on condition and severity
  let pelvicFloorTraining: string;
  if (profile.condition === 'PE') {
    // PE uses more reverse kegels
    if (phase === 'foundation') {
      pelvicFloorTraining = profile.pelvicFloorStrength === 'weak'
        ? 'Reverse Kegels: gentle relaxation focus, 5 reps'
        : 'Reverse Kegels + Light holds: 3-second holds, 6 reps';
    } else {
      const holdTime = 4 + phaseDay;
      const reps = 6 + phaseDay;
      pelvicFloorTraining = `Balanced training: ${holdTime}s holds, ${reps} reps + reverse kegels`;
    }
  } else {
    // ED uses strength kegels
    if (profile.pelvicFloorStrength === 'weak') {
      if (phase === 'foundation') {
        pelvicFloorTraining = 'Gentle floor awareness - no holds yet, just identification';
      } else {
        const holdTime = 2 + phaseDay;
        pelvicFloorTraining = `Building: ${holdTime}s holds, ${4 + phaseDay} reps`;
      }
    } else {
      const holdTime = 3 + phaseDay + (phase === 'performance' ? 3 : 0);
      const reps = 5 + phaseDay;
      pelvicFloorTraining = `Kegels: ${holdTime}s holds, ${reps} reps`;
    }
  }

  // Breathing based on anxiety/stress
  let breathing: string;
  if (profile.anxietyLevel === 'high') {
    breathing = '4-7-8 breathing + grounding exercises (3x daily)';
  } else if (profile.stressLevel === 'high') {
    breathing = 'Box breathing (4-4-4-4) for stress management';
  } else if (profile.condition === 'PE') {
    breathing = 'Arousal-control breathing practice';
  } else {
    breathing = 'Deep diaphragm breathing (3x daily)';
  }

  // Daily task personalized to issues
  let dailyTask: string;
  if (profile.pornUsage === 'high') {
    if (phase === 'foundation') {
      dailyTask = `Day ${phaseDay} of pornography reduction - notice urges without acting`;
    } else {
      dailyTask = 'Continue mindful approach to sexual stimuli';
    }
  } else if (profile.condition === 'ED' && profile.morningErections === 'never') {
    dailyTask = 'Track morning erections - note any changes in a journal';
  } else if (profile.condition === 'PE') {
    dailyTask = phase === 'foundation' 
      ? 'Practice noticing arousal levels throughout the day (1-10 scale)'
      : 'Practice start-stop technique during solo sessions';
  } else if (profile.stressLevel === 'high') {
    dailyTask = 'Identify and journal one stressor today';
  } else {
    dailyTask = 'Note energy and confidence levels throughout the day';
  }

  // Nutrition based on condition
  let nutrition: string;
  if (profile.condition === 'ED') {
    if (phase === 'foundation') {
      nutrition = 'Focus on nitric-oxide boosting foods: beets, spinach, dark chocolate';
    } else if (phase === 'strengthening') {
      nutrition = 'Add testosterone-supporting foods: eggs, oysters, pumpkin seeds';
    } else {
      nutrition = 'L-Arginine rich foods: turkey, nuts, seeds for blood flow';
    }
  } else {
    if (phase === 'foundation') {
      nutrition = 'Magnesium-rich foods for relaxation: almonds, leafy greens, banana';
    } else {
      nutrition = 'Serotonin-boosting foods for mood: salmon, turkey, cheese';
    }
  }

  // Foods to avoid
  let foodToAvoid: string;
  if (profile.pornUsage === 'high') {
    foodToAvoid = 'Avoid overstimulating content + limit caffeine';
  } else if (profile.sleepQuality === 'poor') {
    foodToAvoid = 'No caffeine after 2pm, limit alcohol';
  } else if (profile.stressLevel === 'high') {
    foodToAvoid = 'Reduce sugar and processed foods';
  } else {
    foodToAvoid = profile.condition === 'ED' 
      ? 'Limit alcohol and heavy meals before intimacy'
      : 'Reduce caffeine and spicy foods';
  }

  // Evening routine
  let evening: string;
  if (profile.anxietyLevel === 'high') {
    evening = '10-minute anxiety-relief meditation + journaling';
  } else if (profile.sleepQuality === 'poor') {
    evening = '15-minute sleep preparation meditation';
  } else if (profile.confidenceLevel === 'low') {
    evening = 'Confidence visualization (7 min) + positive affirmations';
  } else {
    evening = phase === 'foundation'
      ? '10-minute guided relaxation meditation'
      : 'Evening reflection + visualization of success';
  }

  // Personalized affirmation
  let affirmation: string;
  if (profile.condition === 'ED') {
    const edAffirmations = [
      'My body is capable of powerful, sustained erections',
      'Blood flows freely through my body, energizing every part of me',
      'I am reclaiming my masculine vitality and confidence',
      'Each day my strength and control grow stronger',
      'I trust my body to perform when I need it'
    ];
    affirmation = edAffirmations[day % edAffirmations.length];
  } else {
    const peAffirmations = [
      'I am in complete control of my arousal and timing',
      'My body responds to my commands with precision',
      'I can last as long as I choose with confidence',
      'Each practice session builds my stamina and control',
      'I am mastering my body and my pleasure'
    ];
    affirmation = peAffirmations[day % peAffirmations.length];
  }

  // Progress reason
  let progressReason: string;
  if (phase === 'foundation') {
    progressReason = profile.severity === 'severe'
      ? 'Building awareness slowly ensures a strong foundation for lasting improvement'
      : 'Establishing baseline habits prepares your body for progressive training';
  } else if (phase === 'strengthening') {
    progressReason = profile.condition === 'ED'
      ? 'Progressive pelvic floor strengthening improves blood flow and erection quality'
      : 'Building control through structured practice rewires your arousal response';
  } else if (phase === 'performance') {
    progressReason = 'Combining physical and psychological training creates sustainable results';
  } else {
    progressReason = 'Integration of all techniques ensures your improvements become permanent';
  }

  return {
    dayNumber: day,
    phase,
    morning,
    mainExercise,
    pelvicFloorTraining,
    breathing,
    dailyTask,
    nutrition,
    foodToAvoid,
    evening,
    affirmation,
    progressReason,
    exerciseRounds,
    foods,
    focusAreas: profile.focusAreas,
    personalizedTips: tips
  };
}
