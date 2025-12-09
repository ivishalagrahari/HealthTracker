import React, { useState, useMemo, useEffect } from 'react';
import { Flame, ChevronDown, Clock, Leaf, Droplets, Zap, Heart, Calendar, ChevronLeft, ChevronRight, AlertCircle } from 'lucide-react';
import { useApp } from '@/lib/app-context';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';

interface Meal {
  item: string;
  calories: number;
  protein: string;
  icon: string;
  description: string;
}

const ED_MEAL_TEMPLATES = [
  {
    breakfast: [
      { item: 'Eggs with Spinach & Tomatoes', calories: 280, protein: '20g', icon: '🍳', description: 'Choline & nitrates boost blood flow' },
      { item: 'Pomegranate Juice (1 glass)', calories: 120, protein: '0g', icon: '🍹', description: 'Increases nitric oxide by 30%' },
    ],
    snack1: [
      { item: 'Watermelon Slices', calories: 80, protein: '1g', icon: '🍉', description: 'Natural L-citrulline source' },
      { item: 'Handful of Almonds', calories: 160, protein: '6g', icon: '🥜', description: 'Zinc & healthy fats' },
    ],
    lunch: [
      { item: 'Grilled Salmon with Quinoa', calories: 420, protein: '35g', icon: '🐟', description: 'Omega-3s reduce inflammation & improve blood flow' },
      { item: 'Steamed Broccoli & Spinach', calories: 65, protein: '5g', icon: '🥦', description: 'Nitrates boost nitric oxide production' },
    ],
    snack2: [
      { item: 'Dark Chocolate (70%+)', calories: 170, protein: '2g', icon: '🍫', description: 'Flavonoids improve blood vessel function' },
      { item: 'Brazil Nuts (3 pieces)', calories: 100, protein: '2g', icon: '🌰', description: 'Selenium for hormone balance' },
    ],
    dinner: [
      { item: 'Grass-fed Beef Steak', calories: 350, protein: '32g', icon: '🥩', description: 'Zinc & B12 for testosterone production' },
      { item: 'Roasted Sweet Potato', calories: 103, protein: '2g', icon: '🥔', description: 'Complex carbs & vitamin A' },
      { item: 'Mixed Green Salad', calories: 45, protein: '2g', icon: '🥗', description: 'Fiber & micronutrients' },
    ],
    evening: [
      { item: 'Pumpkin Seeds', calories: 150, protein: '7g', icon: '🎃', description: 'Magnesium & zinc for overnight recovery' },
      { item: 'Chamomile Tea', calories: 0, protein: '0g', icon: '🫖', description: 'Reduces cortisol for better sleep' },
    ],
  },
  {
    breakfast: [
      { item: 'Oatmeal with Berries & Walnuts', calories: 350, protein: '12g', icon: '🥣', description: 'L-arginine & antioxidants for circulation' },
      { item: 'Beet Juice Shot', calories: 50, protein: '1g', icon: '🧃', description: 'Nitrates for blood flow' },
    ],
    snack1: [
      { item: 'Celery Sticks with Almond Butter', calories: 180, protein: '6g', icon: '🥬', description: 'Nitrates & healthy fats' },
      { item: 'Green Tea', calories: 0, protein: '0g', icon: '🍵', description: 'Antioxidants & L-theanine' },
    ],
    lunch: [
      { item: 'Oysters (6 pieces)', calories: 170, protein: '16g', icon: '🦪', description: 'Highest zinc content for testosterone' },
      { item: 'Brown Rice', calories: 215, protein: '5g', icon: '🍚', description: 'Complex carbs for sustained energy' },
      { item: 'Asparagus', calories: 40, protein: '4g', icon: '🌿', description: 'Folate & vitamin E' },
    ],
    snack2: [
      { item: 'Pomegranate Seeds', calories: 90, protein: '2g', icon: '🍎', description: 'Antioxidants for vascular health' },
      { item: 'Mixed Nuts', calories: 180, protein: '6g', icon: '🥜', description: 'Arginine & zinc' },
    ],
    dinner: [
      { item: 'Lamb Chops', calories: 300, protein: '24g', icon: '🍖', description: 'Iron & zinc for blood health' },
      { item: 'Grilled Zucchini', calories: 35, protein: '2g', icon: '🥒', description: 'Low calorie, high nutrients' },
      { item: 'Garlic Mashed Potatoes', calories: 180, protein: '3g', icon: '🥔', description: 'Garlic improves circulation' },
    ],
    evening: [
      { item: 'Cottage Cheese', calories: 110, protein: '14g', icon: '🧀', description: 'Casein protein for overnight recovery' },
      { item: 'Tart Cherry Juice', calories: 80, protein: '0g', icon: '🍒', description: 'Melatonin for better sleep' },
    ],
  },
  {
    breakfast: [
      { item: 'Avocado Toast with Eggs', calories: 380, protein: '18g', icon: '🥑', description: 'Healthy fats for hormone production' },
      { item: 'Fresh Orange Juice', calories: 110, protein: '2g', icon: '🍊', description: 'Vitamin C for blood vessel health' },
    ],
    snack1: [
      { item: 'Greek Yogurt with Honey', calories: 180, protein: '15g', icon: '🥛', description: 'Probiotics & zinc' },
      { item: 'Blueberries', calories: 60, protein: '1g', icon: '🫐', description: 'Antioxidants for vascular health' },
    ],
    lunch: [
      { item: 'Tuna Steak', calories: 280, protein: '30g', icon: '🐟', description: 'Vitamin D & omega-3' },
      { item: 'Quinoa Salad', calories: 220, protein: '8g', icon: '🥗', description: 'Complete protein & fiber' },
      { item: 'Roasted Beets', calories: 75, protein: '3g', icon: '🍠', description: 'Nitrates for blood flow' },
    ],
    snack2: [
      { item: 'Banana', calories: 105, protein: '1g', icon: '🍌', description: 'Potassium for muscle function' },
      { item: 'Walnuts', calories: 185, protein: '4g', icon: '🌰', description: 'Omega-3 & arginine' },
    ],
    dinner: [
      { item: 'Shrimp Stir-fry', calories: 320, protein: '28g', icon: '🦐', description: 'Zinc, iodine & protein' },
      { item: 'Brown Rice Noodles', calories: 190, protein: '4g', icon: '🍜', description: 'Complex carbs' },
      { item: 'Bok Choy', calories: 25, protein: '2g', icon: '🥬', description: 'Calcium & vitamins' },
    ],
    evening: [
      { item: 'Pistachios', calories: 160, protein: '6g', icon: '🥜', description: 'Arginine for blood flow' },
      { item: 'Warm Milk with Honey', calories: 120, protein: '8g', icon: '🥛', description: 'Tryptophan for sleep' },
    ],
  },
];

const PE_MEAL_TEMPLATES = [
  {
    breakfast: [
      { item: 'Turkey Bacon & Scrambled Eggs', calories: 320, protein: '24g', icon: '🥓', description: 'Tryptophan for serotonin production' },
      { item: 'Whole Grain Toast with Honey', calories: 180, protein: '5g', icon: '🍯', description: 'Complex carbs for steady energy' },
    ],
    snack1: [
      { item: 'Banana', calories: 105, protein: '1g', icon: '🍌', description: 'Potassium & magnesium calm nervous system' },
      { item: 'Cashews', calories: 160, protein: '5g', icon: '🥜', description: 'Zinc & magnesium for relaxation' },
    ],
    lunch: [
      { item: 'Turkey Breast Sandwich', calories: 380, protein: '32g', icon: '🥪', description: 'Tryptophan-rich for serotonin' },
      { item: 'Sweet Potato Fries (baked)', calories: 180, protein: '2g', icon: '🍟', description: 'Complex carbs for steady mood' },
      { item: 'Side Salad', calories: 45, protein: '2g', icon: '🥗', description: 'Fiber & vitamins' },
    ],
    snack2: [
      { item: 'Dark Chocolate', calories: 170, protein: '2g', icon: '🍫', description: 'Endorphin release & mood boost' },
      { item: 'Green Tea', calories: 0, protein: '0g', icon: '🍵', description: 'L-theanine for calm focus' },
    ],
    dinner: [
      { item: 'Grilled Chicken Breast', calories: 280, protein: '30g', icon: '🍗', description: 'Lean protein & B vitamins' },
      { item: 'Mashed Sweet Potato', calories: 150, protein: '3g', icon: '🥔', description: 'Complex carbs for evening calm' },
      { item: 'Steamed Green Beans', calories: 35, protein: '2g', icon: '🌱', description: 'Fiber & magnesium' },
    ],
    evening: [
      { item: 'Warm Milk with Turmeric', calories: 140, protein: '8g', icon: '🥛', description: 'Tryptophan & anti-inflammatory' },
      { item: 'Walnuts', calories: 180, protein: '4g', icon: '🌰', description: 'Natural melatonin for better sleep' },
    ],
  },
  {
    breakfast: [
      { item: 'Oatmeal with Almonds & Banana', calories: 380, protein: '14g', icon: '🥣', description: 'Complex carbs & magnesium for calm' },
      { item: 'Herbal Tea', calories: 0, protein: '0g', icon: '🫖', description: 'Calming nervous system' },
    ],
    snack1: [
      { item: 'Greek Yogurt with Walnuts', calories: 220, protein: '15g', icon: '🥛', description: 'Omega-3 for nerve health' },
      { item: 'Strawberries', calories: 50, protein: '1g', icon: '🍓', description: 'Vitamin C & antioxidants' },
    ],
    lunch: [
      { item: 'Salmon with Brown Rice', calories: 450, protein: '32g', icon: '🐟', description: 'Omega-3 for nerve function & mood' },
      { item: 'Steamed Spinach', calories: 40, protein: '5g', icon: '🥬', description: 'Magnesium for muscle relaxation' },
    ],
    snack2: [
      { item: 'Sunflower Seeds', calories: 160, protein: '6g', icon: '🌻', description: 'Vitamin E for nerve health' },
      { item: 'Chamomile Tea', calories: 0, protein: '0g', icon: '🫖', description: 'Natural calming effect' },
    ],
    dinner: [
      { item: 'Baked Cod with Lemon', calories: 260, protein: '26g', icon: '🐟', description: 'Low-fat protein & omega-3' },
      { item: 'Roasted Vegetables', calories: 120, protein: '3g', icon: '🥕', description: 'Fiber & vitamins' },
      { item: 'Quinoa', calories: 180, protein: '7g', icon: '🍚', description: 'Complete protein & magnesium' },
    ],
    evening: [
      { item: 'Cottage Cheese with Honey', calories: 140, protein: '14g', icon: '🧀', description: 'Slow-release protein' },
      { item: 'Passionflower Tea', calories: 0, protein: '0g', icon: '🫖', description: 'Natural anxiety relief' },
    ],
  },
  {
    breakfast: [
      { item: 'Whole Grain Pancakes with Berries', calories: 350, protein: '10g', icon: '🥞', description: 'Serotonin-boosting carbs' },
      { item: 'Turkey Sausage', calories: 180, protein: '14g', icon: '🌭', description: 'Tryptophan for mood' },
    ],
    snack1: [
      { item: 'Almonds & Dried Apricots', calories: 200, protein: '6g', icon: '🥜', description: 'Magnesium & potassium' },
      { item: 'Lemon Water', calories: 5, protein: '0g', icon: '🍋', description: 'Hydration & vitamin C' },
    ],
    lunch: [
      { item: 'Chicken & Quinoa Bowl', calories: 420, protein: '35g', icon: '🥗', description: 'Complete protein & B vitamins' },
      { item: 'Avocado Slices', calories: 120, protein: '2g', icon: '🥑', description: 'Healthy fats for brain' },
    ],
    snack2: [
      { item: 'Pumpkin Seeds', calories: 150, protein: '7g', icon: '🎃', description: 'Zinc & magnesium' },
      { item: 'Green Tea', calories: 0, protein: '0g', icon: '🍵', description: 'L-theanine for focus' },
    ],
    dinner: [
      { item: 'Turkey Meatballs', calories: 320, protein: '28g', icon: '🍝', description: 'Tryptophan for relaxation' },
      { item: 'Whole Wheat Pasta', calories: 200, protein: '7g', icon: '🍝', description: 'Complex carbs for evening calm' },
      { item: 'Marinara Sauce', calories: 70, protein: '2g', icon: '🍅', description: 'Lycopene & antioxidants' },
    ],
    evening: [
      { item: 'Warm Almond Milk', calories: 80, protein: '2g', icon: '🥛', description: 'Magnesium for relaxation' },
      { item: 'Lavender Honey', calories: 60, protein: '0g', icon: '🍯', description: 'Calming before sleep' },
    ],
  },
];

const PHASES = [
  { name: 'Foundation', days: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], color: 'blue', focus: 'Building nutritional foundation & eliminating harmful foods' },
  { name: 'Build', days: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20], color: 'green', focus: 'Optimizing nutrient intake for performance' },
  { name: 'Mastery', days: [21, 22, 23, 24, 25, 26, 27, 28, 29, 30], color: 'purple', focus: 'Peak nutrition for maximum results' },
];

function getPhaseForDay(day: number) {
  return PHASES.find(p => p.days.includes(day)) || PHASES[0];
}

function getDayMealPlan(condition: 'ED' | 'PE' | null, day: number) {
  const templates = condition === 'PE' ? PE_MEAL_TEMPLATES : ED_MEAL_TEMPLATES;
  const phase = getPhaseForDay(day);
  
  // Use different template combinations based on day and phase for more variety
  const baseTemplate = (day - 1) % templates.length;
  const altTemplate = (day) % templates.length;
  
  // Mix meals from different templates based on day for 30 unique days
  const base = templates[baseTemplate];
  const alt = templates[altTemplate];
  
  // Determine which sections to swap based on day number for variety
  const swapBreakfast = day % 5 === 0;
  const swapLunch = day % 3 === 0;
  const swapDinner = day % 4 === 0;
  
  return {
    breakfast: swapBreakfast ? alt.breakfast : base.breakfast,
    snack1: day % 2 === 0 ? alt.snack1 : base.snack1,
    lunch: swapLunch ? alt.lunch : base.lunch,
    snack2: day % 2 === 1 ? alt.snack2 : base.snack2,
    dinner: swapDinner ? alt.dinner : base.dinner,
    evening: day % 3 === 0 ? alt.evening : base.evening,
  };
}

function getPersonalizedTips(condition: 'ED' | 'PE' | null, day: number, stressLevel: number, sleepQuality: number): string[] {
  const phase = getPhaseForDay(day);
  const tips: string[] = [];
  
  if (condition === 'ED') {
    tips.push('Focus on nitric oxide-boosting foods: beets, pomegranate, watermelon');
    if (phase.name === 'Foundation') tips.push('Eliminate processed foods and reduce sugar intake');
    if (phase.name === 'Build') tips.push('Increase zinc intake with oysters, pumpkin seeds, beef');
    if (phase.name === 'Mastery') tips.push('Add pomegranate juice 30 min before exercise for max circulation');
  } else {
    tips.push('Focus on serotonin-boosting foods: turkey, bananas, complex carbs');
    if (phase.name === 'Foundation') tips.push('Reduce caffeine intake, switch to green tea');
    if (phase.name === 'Build') tips.push('Increase magnesium-rich foods for nerve calming');
    if (phase.name === 'Mastery') tips.push('Evening magnesium supplements help with control');
  }

  if (stressLevel >= 2) {
    tips.push('High stress: Add chamomile tea, reduce sugar, increase omega-3');
  }
  if (sleepQuality >= 2) {
    tips.push('Sleep issues: Avoid eating 3 hours before bed, try tart cherry juice');
  }

  return tips;
}

export default function MealPlan() {
  const [, setLocation] = useLocation();
  const { condition, currentDay, completedDays } = useApp();
  const [selectedDay, setSelectedDay] = useState(currentDay || 1);
  const [expandedSection, setExpandedSection] = useState<string | null>('breakfast');

  // Sync selectedDay with currentDay when it changes
  useEffect(() => {
    if (currentDay && currentDay !== selectedDay) {
      setSelectedDay(currentDay);
    }
  }, [currentDay]);

  const { stressLevel, sleepQuality } = useMemo(() => {
    try {
      const data = localStorage.getItem('primemen_answers');
      if (data) {
        const parsed = JSON.parse(data);
        const answers = parsed.answers || {};
        // Question 7: Stress levels (edScore: 0=Very low, 1=Moderate, 2=High, 3=Extremely high)
        // Question 16: Sleep quality (edScore: 0=Excellent, 1=Good, 2=Fair, 3=Poor)
        const stress = answers[7]?.edScore ?? 1;
        const sleep = answers[16]?.edScore ?? 1;
        return { stressLevel: stress, sleepQuality: sleep };
      }
      return { stressLevel: 1, sleepQuality: 1 };
    } catch {
      return { stressLevel: 1, sleepQuality: 1 };
    }
  }, []);

  const effectiveCondition = condition || 'ED';
  const dayMeals = useMemo(() => getDayMealPlan(effectiveCondition, selectedDay), [effectiveCondition, selectedDay]);
  const tips = useMemo(() => getPersonalizedTips(effectiveCondition, selectedDay, stressLevel, sleepQuality), [effectiveCondition, selectedDay, stressLevel, sleepQuality]);

  const phase = getPhaseForDay(selectedDay);
  
  const allMeals = [
    ...dayMeals.breakfast,
    ...dayMeals.snack1,
    ...dayMeals.lunch,
    ...dayMeals.snack2,
    ...dayMeals.dinner,
    ...dayMeals.evening,
  ];
  
  const totalCalories = allMeals.reduce((sum, m) => sum + m.calories, 0);
  const totalProtein = allMeals.reduce((sum, m) => sum + parseInt(m.protein), 0);

  const mealSections = [
    { key: 'breakfast', title: 'Breakfast', time: '7:00 AM', meals: dayMeals.breakfast },
    { key: 'snack1', title: 'Mid-Morning Snack', time: '10:00 AM', meals: dayMeals.snack1 },
    { key: 'lunch', title: 'Lunch', time: '1:00 PM', meals: dayMeals.lunch },
    { key: 'snack2', title: 'Afternoon Snack', time: '4:00 PM', meals: dayMeals.snack2 },
    { key: 'dinner', title: 'Dinner', time: '7:00 PM', meals: dayMeals.dinner },
    { key: 'evening', title: 'Evening Snack', time: '9:00 PM', meals: dayMeals.evening },
  ];

  const phaseColor = phase.color === 'blue' ? 'bg-blue-100 text-blue-700 border-blue-200' 
    : phase.color === 'green' ? 'bg-green-100 text-green-700 border-green-200'
    : 'bg-purple-100 text-purple-700 border-purple-200';

  if (!condition) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle size={32} className="text-amber-600" />
          </div>
          <h2 className="text-xl font-bold text-foreground mb-2">Complete Assessment First</h2>
          <p className="text-muted-foreground mb-6">
            We need to understand your goals to create a personalized nutrition plan.
          </p>
          <Button onClick={() => setLocation('/assessment')} className="bg-primary text-white">
            Start Assessment
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="bg-card border-b border-border px-5 py-4">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1 className="text-xl font-bold text-foreground">Your Nutrition Plan</h1>
            <p className="text-sm text-muted-foreground">
              Personalized for {condition === 'PE' ? 'lasting longer' : 'erectile health'}
            </p>
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-medium border ${phaseColor}`}>
            {phase.name}
          </div>
        </div>
      </div>

      <div className="bg-card border-b border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setSelectedDay(Math.max(1, selectedDay - 1))}
            disabled={selectedDay <= 1}
            className="p-2 rounded-full bg-muted disabled:opacity-30"
            data-testid="button-prev-day"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex items-center gap-2">
            <Calendar size={18} className="text-primary" />
            <span className="font-semibold text-foreground">Day {selectedDay}</span>
            <span className="text-muted-foreground">of 30</span>
          </div>
          <button
            onClick={() => setSelectedDay(Math.min(30, selectedDay + 1))}
            disabled={selectedDay >= 30}
            className="p-2 rounded-full bg-muted disabled:opacity-30"
            data-testid="button-next-day"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="px-4 py-4">
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-card border border-border rounded-xl p-3 text-center">
            <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-1">
              <Flame size={16} className="text-orange-500" />
            </div>
            <p className="text-lg font-bold text-foreground">{totalCalories}</p>
            <p className="text-xs text-muted-foreground">Calories</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-3 text-center">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-1">
              <Zap size={16} className="text-blue-500" />
            </div>
            <p className="text-lg font-bold text-foreground">{totalProtein}g</p>
            <p className="text-xs text-muted-foreground">Protein</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-3 text-center">
            <div className="w-8 h-8 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-1">
              <Droplets size={16} className="text-cyan-500" />
            </div>
            <p className="text-lg font-bold text-foreground">2L</p>
            <p className="text-xs text-muted-foreground">Water</p>
          </div>
        </div>

        {tips.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4">
            <div className="flex items-start gap-2">
              <Leaf size={16} className="text-amber-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs font-medium text-amber-700 mb-1">Today's Tips</p>
                {tips.map((tip, idx) => (
                  <p key={idx} className="text-sm text-amber-700">• {tip}</p>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {mealSections.map((section) => {
            const isExpanded = expandedSection === section.key;
            const sectionCalories = section.meals.reduce((sum, m) => sum + m.calories, 0);

            return (
              <div
                key={section.key}
                className="bg-card border border-border rounded-xl overflow-hidden"
                data-testid={`meal-section-${section.key}`}
              >
                <button
                  onClick={() => setExpandedSection(isExpanded ? null : section.key)}
                  className="w-full p-4 text-left"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                        <span className="text-xl">{section.meals[0]?.icon}</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{section.title}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock size={14} />
                          <span>{section.time}</span>
                          <span className="text-primary">•</span>
                          <span>{sectionCalories} cal</span>
                        </div>
                      </div>
                    </div>
                    <ChevronDown 
                      size={20} 
                      className={`text-muted-foreground transition-transform ${isExpanded ? 'rotate-180' : ''}`} 
                    />
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 border-t border-border pt-3 space-y-2">
                    {section.meals.map((meal, idx) => (
                      <div key={idx} className="flex items-start gap-3 bg-muted/50 rounded-xl p-3">
                        <span className="text-2xl">{meal.icon}</span>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-foreground">{meal.item}</p>
                            <div className="text-right">
                              <p className="text-sm text-primary font-medium">{meal.calories} cal</p>
                              <p className="text-xs text-muted-foreground">{meal.protein} protein</p>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">{meal.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-4 mt-4">
          <div className="flex items-center gap-2 mb-2">
            <Heart size={18} className="text-blue-600" />
            <h3 className="font-semibold text-blue-800">{phase.name} Phase Focus</h3>
          </div>
          <p className="text-sm text-blue-700">{phase.focus}</p>
        </div>
      </div>
    </div>
  );
}
