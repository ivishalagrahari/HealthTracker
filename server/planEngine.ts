// Plan Generation Engine - Analyzes assessment answers and generates personalized 30-day plans

interface AssessmentAnswers {
  [key: number]: string;
}

interface Exercise {
  type: 'kegel' | 'breathing' | 'yoga';
  count: number;
  duration: string;
  description: string;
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
  exercises?: Exercise[];
  foods?: FoodItem[];
}

export function generatePersonalizedPlan(
  condition: string,
  answers: AssessmentAnswers
): { plans: DayPlan[] } {
  // Analyze assessment answers to extract key factors
  const severity = analyzeSeverity(condition, answers);
  const pelvicFloorStrength = analyzePelvicFloorStrength(condition, answers);
  const stressLevel = analyzeStressLevel(answers);
  const sleepQuality = analyzeSleepQuality(answers);
  const pornUsage = analyzePornUsage(condition, answers);
  const confidence = analyzeConfidence(answers);
  const pornography = analyzePornUsage(condition, answers);

  const plans: DayPlan[] = [];

  // Generate 30 days based on condition and analysis
  if (condition === 'ED') {
    return { plans: generateEDPlan(severity, pelvicFloorStrength, stressLevel, sleepQuality, pornUsage, confidence) };
  } else {
    return { plans: generatePEPlan(severity, pelvicFloorStrength, stressLevel, sleepQuality, pornUsage, confidence) };
  }
}

function analyzeSeverity(condition: string, answers: AssessmentAnswers): 'mild' | 'moderate' | 'severe' {
  if (condition === 'ED') {
    const hardness = answers[1];
    const morning = answers[2];
    if (hardness === 'Marshmallow' || morning === 'Never') return 'severe';
    if (hardness === 'Soft (Tofu)' || morning === 'Rarely') return 'moderate';
    return 'mild';
  } else {
    const duration = answers[1];
    const control = answers[2];
    if (duration === '< 1 min' || control === 'Never') return 'severe';
    if (duration === '1-2 mins' || control === 'Rarely') return 'moderate';
    return 'mild';
  }
}

function analyzePelvicFloorStrength(condition: string, answers: AssessmentAnswers): 'weak' | 'moderate' | 'strong' {
  if (condition === 'PE') {
    const awareness = answers[9];
    if (awareness === 'What is that?' || awareness === 'No idea') return 'weak';
    if (awareness === 'Vaguely') return 'moderate';
    return 'strong';
  }
  return 'moderate';
}

function analyzeStressLevel(answers: AssessmentAnswers): 'low' | 'medium' | 'high' {
  const stress = answers[3];
  if (stress === 'Always' || stress === 'High') return 'high';
  if (stress === 'Often' || stress === 'Moderate') return 'medium';
  return 'low';
}

function analyzeSleepQuality(answers: AssessmentAnswers): 'poor' | 'okay' | 'great' {
  const sleep = answers[9];
  if (sleep === 'Great (7-8hrs)') return 'great';
  if (sleep === 'Okay (5-6hrs)') return 'okay';
  return 'poor';
}

function analyzePornUsage(condition: string, answers: AssessmentAnswers): 'low' | 'moderate' | 'high' {
  const porn = answers[4];
  if (porn === 'Daily') return 'high';
  if (porn === 'Weekly') return 'moderate';
  return 'low';
}

function analyzeConfidence(answers: AssessmentAnswers): 'low' | 'medium' | 'high' {
  const conf = answers[7];
  if (conf === 'Anxious' || conf === 'Not Confident') return 'low';
  if (conf === 'Somewhat Confident') return 'medium';
  return 'high';
}

const foodDatabase: { [key: string]: FoodItem[] } = {
  'nitric_oxide': [
    { name: 'Beets', emoji: '🍓', imageUrl: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=200', benefit: 'Improves blood flow' },
    { name: 'Spinach', emoji: '🥬', imageUrl: 'https://images.unsplash.com/photo-1511621776486-a01980e01a18?w=200', benefit: 'Rich in nitric oxide' },
    { name: 'Pomegranate', emoji: '🍎', imageUrl: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd5a0d7?w=200', benefit: 'Boosts circulation' }
  ],
  'zinc': [
    { name: 'Oysters', emoji: '🦪', imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=200', benefit: 'High in zinc' },
    { name: 'Pumpkin Seeds', emoji: '🎃', imageUrl: 'https://images.unsplash.com/photo-1585644156929-51fa2e7b2d25?w=200', benefit: 'Testosterone boost' },
    { name: 'Beef', emoji: '🥩', imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200', benefit: 'Protein & zinc' }
  ],
  'magnesium': [
    { name: 'Dark Leafy Greens', emoji: '🥗', imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200', benefit: 'Relaxation' },
    { name: 'Almonds', emoji: '🌰', imageUrl: 'https://images.unsplash.com/photo-1585518419759-ce22f2ac9ca9?w=200', benefit: 'Stress relief' }
  ],
  'arginine': [
    { name: 'Nuts', emoji: '🥜', imageUrl: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=200', benefit: 'Blood flow' },
    { name: 'Seeds', emoji: '🌾', imageUrl: 'https://images.unsplash.com/photo-1599599810620-f5e5b5e9d4f0?w=200', benefit: 'Energy' },
    { name: 'Chicken', emoji: '🍗', imageUrl: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=200', benefit: 'Lean protein' }
  ]
};

function generateEDPlan(
  severity: 'mild' | 'moderate' | 'severe',
  pelvicFloor: 'weak' | 'moderate' | 'strong',
  stress: 'low' | 'medium' | 'high',
  sleep: 'poor' | 'okay' | 'great',
  porn: 'low' | 'moderate' | 'high',
  confidence: 'low' | 'medium' | 'high'
): DayPlan[] {
  const plans: DayPlan[] = [];

  // Days 1-7: Foundation Phase
  for (let day = 1; day <= 7; day++) {
    const baseExercises: Exercise[] = [
      { type: 'kegel', count: 2, duration: '5 min', description: 'Gentle pelvic floor awareness' },
      { type: 'breathing', count: 3, duration: '5 min', description: '4-7-8 breathing technique' },
      { type: 'yoga', count: 2, duration: '10 min', description: 'Gentle stretching' }
    ];
    plans.push({
      dayNumber: day,
      phase: 'foundation',
      morning: 'Gentle 5-minute breathing (deep diaphragm breaths)',
      mainExercise: day === 1 ? 'Introduction to Pelvic Floor Awareness (5 min)' : `Gentle Kegel Introduction - Day ${day}`,
      pelvicFloorTraining: pelvicFloor === 'weak' ? 'Gentle floor awareness, no holds' : 'Light 3-second holds, 5 reps',
      breathing: '4-7-8 breathing technique (3x daily)',
      dailyTask: stress === 'high' ? 'Journal one stressor and acknowledge it' : 'Note energy level throughout day',
      nutrition: 'Increase nitric-oxide foods: beets, spinach, pomegranate',
      foodToAvoid: porn === 'high' ? 'Avoid overstimulating content' : 'Limit caffeine after 2pm',
      evening: '10-minute guided meditation for relaxation',
      affirmation: 'My body is healing and becoming stronger every day',
      progressReason: 'Building awareness and establishing baseline habits for gradual improvement',
      exercises: baseExercises,
      foods: foodDatabase['nitric_oxide']
    });
  }

  // Days 8-15: Strengthening Phase
  for (let day = 8; day <= 15; day++) {
    const dayInPhase = day - 7;
    const strengthExercises: Exercise[] = [
      { type: 'kegel', count: 3 + dayInPhase, duration: '10 min', description: `Progressive Kegel Training Level ${Math.ceil(dayInPhase / 2)}` },
      { type: 'breathing', count: 4, duration: '5 min', description: 'Box breathing (4-4-4-4)' },
      { type: 'yoga', count: 3, duration: '15 min', description: 'Progressive stretching & core' }
    ];
    plans.push({
      dayNumber: day,
      phase: 'strengthening',
      morning: '5-minute energizing breathwork',
      mainExercise: `Progressive Kegel Training - Level ${Math.ceil(dayInPhase / 2)}`,
      pelvicFloorTraining: `Kegels: ${3 + dayInPhase} second holds, ${5 + dayInPhase} reps`,
      breathing: 'Box breathing (4-4-4-4) during exercises',
      dailyTask: 'Morning erection awareness check',
      nutrition: 'Zinc-rich foods: oysters, pumpkin seeds, beef',
      foodToAvoid: porn === 'high' ? 'Eliminate pornography (Day ${day - 7} of detox)' : 'Reduce alcohol',
      evening: 'Progressive relaxation exercise (10 min)',
      affirmation: 'My confidence and strength grow with each passing day',
      progressReason: 'Increasing pelvic floor strength gradually improves blood flow and erectile function',
      exercises: strengthExercises,
      foods: foodDatabase['zinc']
    });
  }

  // Days 16-25: Performance Phase
  for (let day = 16; day <= 25; day++) {
    const dayInPhase = day - 15;
    const performExercises: Exercise[] = [
      { type: 'kegel', count: 4 + dayInPhase, duration: '15 min', description: `Advanced Kegel Protocol Day ${dayInPhase}` },
      { type: 'breathing', count: 5, duration: '7 min', description: 'Rhythmic breathing during arousal' },
      { type: 'yoga', count: 4, duration: '20 min', description: 'Dynamic flow & strengthening' }
    ];
    plans.push({
      dayNumber: day,
      phase: 'performance',
      morning: '7-minute dynamic breathing + light exercise',
      mainExercise: `Advanced Kegel Protocol - Day ${dayInPhase}`,
      pelvicFloorTraining: `Power holds: ${8 + dayInPhase} seconds, ${8 + dayInPhase} reps`,
      breathing: 'Rhythmic breathing during arousal practice (supervised)',
      dailyTask: 'Confidence-building micro-practice',
      nutrition: 'L-Arginine foods: nuts, seeds, chicken',
      foodToAvoid: porn === 'high' ? 'Continue abstinence' : 'Minimize processed foods',
      evening: 'Visualization of success (5 min)',
      affirmation: 'I am reclaiming my sexual health and confidence',
      progressReason: 'Combined physical training with psychological strengthening creates sustainable improvement',
      exercises: performExercises,
      foods: foodDatabase['arginine']
    });
  }

  // Days 26-30: Stabilization Phase
  for (let day = 26; day <= 30; day++) {
    const stabilityExercises: Exercise[] = [
      { type: 'kegel', count: 5, duration: '10 min', description: 'Maintenance Kegel Protocol' },
      { type: 'breathing', count: 3, duration: '5 min', description: 'Integrated daily breathing' },
      { type: 'yoga', count: 3, duration: '15 min', description: 'Maintenance flow & balance' }
    ];
    plans.push({
      dayNumber: day,
      phase: 'stabilization',
      morning: 'Full wellness routine (breathwork + light stretching)',
      mainExercise: 'Maintenance Kegel Protocol - Long-term integration',
      pelvicFloorTraining: 'Sustainable routine: daily maintenance holds',
      breathing: 'Integrated breathing into daily activities',
      dailyTask: 'Review progress and plan next 30 days',
      nutrition: 'Continue nitric-oxide and nutrient-dense foods',
      foodToAvoid: 'Maintain healthy lifestyle choices',
      evening: 'Gratitude practice and reflection',
      affirmation: 'My improvements are permanent and I am in control',
      progressReason: 'Building lasting habits ensures sustained erectile function improvements',
      exercises: stabilityExercises,
      foods: foodDatabase['nitric_oxide']
    });
  }

  return plans;
}

function generatePEPlan(
  severity: 'mild' | 'moderate' | 'severe',
  pelvicFloor: 'weak' | 'moderate' | 'strong',
  stress: 'low' | 'medium' | 'high',
  sleep: 'poor' | 'okay' | 'great',
  porn: 'low' | 'moderate' | 'high',
  confidence: 'low' | 'medium' | 'high'
): DayPlan[] {
  const plans: DayPlan[] = [];

  // Days 1-7: Foundation Phase
  for (let day = 1; day <= 7; day++) {
    const peFoundationExercises: Exercise[] = [
      { type: 'kegel', count: 2, duration: '5 min', description: 'Reverse Kegels - relaxation focus' },
      { type: 'breathing', count: 3, duration: '5 min', description: '4-7-8 breathing for anxiety' },
      { type: 'yoga', count: 2, duration: '10 min', description: 'Relaxation & flexibility' }
    ];
    plans.push({
      dayNumber: day,
      phase: 'foundation',
      morning: 'Awareness breathing (5 min)',
      mainExercise: day === 1 ? 'Sensitivity Awareness Introduction' : `Daily Sensitivity Training - Day ${day}`,
      pelvicFloorTraining: 'Reverse Kegels - relaxation focus (light)',
      breathing: '4-7-8 breathing for anxiety management',
      dailyTask: 'Track arousal levels throughout day',
      nutrition: 'Magnesium-rich foods: dark leafy greens, almonds',
      foodToAvoid: porn === 'high' ? 'Begin masturbation frequency reduction' : 'Limit spicy foods',
      evening: 'Guided relaxation (8 min)',
      affirmation: 'I am learning to listen to and control my body',
      progressReason: 'Building awareness is the foundation for ejaculation control',
      exercises: peFoundationExercises,
      foods: foodDatabase['magnesium']
    });
  }

  // Days 8-15: Strengthening Phase
  for (let day = 8; day <= 15; day++) {
    const dayInPhase = day - 7;
    const peStrengthExercises: Exercise[] = [
      { type: 'kegel', count: 3 + dayInPhase, duration: '10 min', description: `Start-Stop Technique Training Session ${dayInPhase}` },
      { type: 'breathing', count: 4, duration: '5 min', description: 'Arousal-control breathing' },
      { type: 'yoga', count: 3, duration: '15 min', description: 'Core strengthening & flexibility' }
    ];
    plans.push({
      dayNumber: day,
      phase: 'strengthening',
      morning: 'Energizing breathwork + stretching',
      mainExercise: `Start-Stop Technique Training - Session ${dayInPhase}`,
      pelvicFloorTraining: `Reverse Kegels: ${5 + dayInPhase} reps, focus on relaxation`,
      breathing: 'Arousal-control breathing practice',
      dailyTask: 'Practice stop-start technique (solo practice)',
      nutrition: 'Zinc-rich foods: oysters, seeds, lean meats',
      foodToAvoid: porn === 'high' ? `Day ${dayInPhase} of porn reduction protocol` : 'Reduce caffeine',
      evening: 'Anxiety reduction meditation (10 min)',
      affirmation: 'My pelvic muscles respond to my commands',
      progressReason: 'The start-stop method rewires arousal response and builds lasting control',
      exercises: peStrengthExercises,
      foods: foodDatabase['zinc']
    });
  }

  // Days 16-25: Performance Phase
  for (let day = 16; day <= 25; day++) {
    const dayInPhase = day - 15;
    const pePerformExercises: Exercise[] = [
      { type: 'kegel', count: 4 + dayInPhase, duration: '15 min', description: `Squeeze Technique Advanced Day ${dayInPhase}` },
      { type: 'breathing', count: 5, duration: '7 min', description: 'Deep breathing during arousal' },
      { type: 'yoga', count: 4, duration: '20 min', description: 'Power & confidence building' }
    ];
    plans.push({
      dayNumber: day,
      phase: 'performance',
      morning: 'Dynamic breathing + warm-up',
      mainExercise: `Squeeze Technique Advanced - Day ${dayInPhase}`,
      pelvicFloorTraining: `Kegel power building: ${7 + dayInPhase} second holds`,
      breathing: 'Deep breathing during arousal',
      dailyTask: 'Progressive intensity practice',
      nutrition: 'L-Theanine foods: green tea, amino acids',
      foodToAvoid: porn === 'high' ? 'Continue abstinence' : 'Avoid alcohol before intimacy',
      evening: 'Confidence visualization (7 min)',
      affirmation: 'My control is real and my confidence is growing',
      progressReason: 'Combining multiple techniques ensures comprehensive ejaculation control',
      exercises: pePerformExercises,
      foods: foodDatabase['arginine']
    });
  }

  // Days 26-30: Stabilization Phase
  for (let day = 26; day <= 30; day++) {
    const peStabilityExercises: Exercise[] = [
      { type: 'kegel', count: 5, duration: '10 min', description: 'Maintenance Protocol' },
      { type: 'breathing', count: 3, duration: '5 min', description: 'Natural breathing practice' },
      { type: 'yoga', count: 3, duration: '15 min', description: 'Maintenance & balance' }
    ];
    plans.push({
      dayNumber: day,
      phase: 'stabilization',
      morning: 'Integrated wellness routine',
      mainExercise: 'Maintenance Protocol - Long-term integration',
      pelvicFloorTraining: 'Balanced pelvic floor: strength + relaxation',
      breathing: 'Natural breathing during intimate moments',
      dailyTask: 'Celebrate progress and set future goals',
      nutrition: 'Maintain balanced, nutrient-dense diet',
      foodToAvoid: 'Continue healthy lifestyle',
      evening: 'Gratitude and reflection practice',
      affirmation: 'I have mastered my body and my confidence is unshakeable',
      progressReason: 'Lasting improvements come from consistent application and lifestyle changes',
      exercises: peStabilityExercises,
      foods: foodDatabase['magnesium']
    });
  }

  return plans;
}
