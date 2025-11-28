// Plan Generation Engine - Analyzes assessment answers and generates personalized 30-day plans

interface AssessmentAnswers {
  [key: number]: string;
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
      progressReason: 'Building awareness and establishing baseline habits for gradual improvement'
    });
  }

  // Days 8-15: Strengthening Phase
  for (let day = 8; day <= 15; day++) {
    const dayInPhase = day - 7;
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
      progressReason: 'Increasing pelvic floor strength gradually improves blood flow and erectile function'
    });
  }

  // Days 16-25: Performance Phase
  for (let day = 16; day <= 25; day++) {
    const dayInPhase = day - 15;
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
      progressReason: 'Combined physical training with psychological strengthening creates sustainable improvement'
    });
  }

  // Days 26-30: Stabilization Phase
  for (let day = 26; day <= 30; day++) {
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
      progressReason: 'Building lasting habits ensures sustained erectile function improvements'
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
      progressReason: 'Building awareness is the foundation for ejaculation control'
    });
  }

  // Days 8-15: Strengthening Phase
  for (let day = 8; day <= 15; day++) {
    const dayInPhase = day - 7;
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
      progressReason: 'The start-stop method rewires arousal response and builds lasting control'
    });
  }

  // Days 16-25: Performance Phase
  for (let day = 16; day <= 25; day++) {
    const dayInPhase = day - 15;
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
      progressReason: 'Combining multiple techniques ensures comprehensive ejaculation control'
    });
  }

  // Days 26-30: Stabilization Phase
  for (let day = 26; day <= 30; day++) {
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
      progressReason: 'Lasting improvements come from consistent application and lifestyle changes'
    });
  }

  return plans;
}
