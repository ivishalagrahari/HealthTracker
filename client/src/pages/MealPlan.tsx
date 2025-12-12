import React, { useState, useMemo, useEffect } from 'react';
import { Flame, ChevronDown, Clock, Leaf, Droplets, Zap, Heart, Calendar, ChevronLeft, ChevronRight, AlertCircle, Sparkles, Target, Coffee, Sun, Sunset, Moon, Apple, UtensilsCrossed } from 'lucide-react';
import { useApp } from '@/lib/app-context';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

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
  { name: 'Foundation', days: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], color: 'blue', focus: 'Building nutritional foundation' },
  { name: 'Build', days: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20], color: 'emerald', focus: 'Optimizing nutrient intake' },
  { name: 'Mastery', days: [21, 22, 23, 24, 25, 26, 27, 28, 29, 30], color: 'purple', focus: 'Peak nutrition for results' },
];

function getPhaseForDay(day: number) {
  return PHASES.find(p => p.days.includes(day)) || PHASES[0];
}

function getDayMealPlan(condition: 'ED' | 'PE' | null, day: number) {
  const templates = condition === 'PE' ? PE_MEAL_TEMPLATES : ED_MEAL_TEMPLATES;
  const baseTemplate = (day - 1) % templates.length;
  const altTemplate = (day) % templates.length;
  
  const base = templates[baseTemplate];
  const alt = templates[altTemplate];
  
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
    if (phase.name === 'Foundation') tips.push('Focus on nitric oxide foods: beets, pomegranate, spinach');
    if (phase.name === 'Build') tips.push('Increase zinc: oysters, pumpkin seeds, grass-fed beef');
    if (phase.name === 'Mastery') tips.push('Add pomegranate juice 30 min before intimacy');
  } else {
    if (phase.name === 'Foundation') tips.push('Reduce caffeine, switch to calming green tea');
    if (phase.name === 'Build') tips.push('More magnesium foods for nerve relaxation');
    if (phase.name === 'Mastery') tips.push('Evening magnesium helps improve control');
  }

  if (stressLevel >= 2) {
    tips.push('High stress detected: Add omega-3 rich foods');
  }
  if (sleepQuality >= 2) {
    tips.push('Sleep issues: Try tart cherry juice before bed');
  }

  return tips;
}

export default function MealPlan() {
  const [, setLocation] = useLocation();
  const { condition, currentDay } = useApp();
  const [selectedDay, setSelectedDay] = useState(currentDay || 1);
  const [expandedSection, setExpandedSection] = useState<string | null>('breakfast');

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
    { key: 'breakfast', title: 'Breakfast', time: '7:00 AM', meals: dayMeals.breakfast, icon: Coffee, gradient: 'from-amber-400 to-orange-500' },
    { key: 'snack1', title: 'Morning Snack', time: '10:00 AM', meals: dayMeals.snack1, icon: Apple, gradient: 'from-green-400 to-emerald-500' },
    { key: 'lunch', title: 'Lunch', time: '1:00 PM', meals: dayMeals.lunch, icon: Sun, gradient: 'from-yellow-400 to-amber-500' },
    { key: 'snack2', title: 'Afternoon Snack', time: '4:00 PM', meals: dayMeals.snack2, icon: Apple, gradient: 'from-teal-400 to-cyan-500' },
    { key: 'dinner', title: 'Dinner', time: '7:00 PM', meals: dayMeals.dinner, icon: Sunset, gradient: 'from-orange-400 to-rose-500' },
    { key: 'evening', title: 'Evening Snack', time: '9:00 PM', meals: dayMeals.evening, icon: Moon, gradient: 'from-indigo-400 to-purple-500' },
  ];

  const phaseStyles = {
    blue: { bg: 'bg-blue-500', light: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200' },
    emerald: { bg: 'bg-emerald-500', light: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-200' },
    purple: { bg: 'bg-purple-500', light: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-200' },
  };
  
  const currentPhaseStyle = phaseStyles[phase.color as keyof typeof phaseStyles] || phaseStyles.blue;

  if (!condition) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <Card className="bg-white p-8 text-center max-w-sm">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle size={32} className="text-amber-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Complete Assessment First</h2>
          <p className="text-gray-500 mb-6">
            We need to understand your goals to create a personalized nutrition plan.
          </p>
          <Button onClick={() => setLocation('/assessment')} className="w-full bg-blue-600 text-white">
            Start Assessment
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Hero Header */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-600 text-white px-5 pt-6 pb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold">Your Nutrition</h1>
            <p className="text-blue-100 text-sm mt-1">
              Personalized for {condition === 'PE' ? 'stamina & control' : 'blood flow & strength'}
            </p>
          </div>
          <div className={`px-3 py-1.5 rounded-full text-xs font-semibold ${currentPhaseStyle.bg} bg-opacity-30 backdrop-blur-sm border border-white/20`}>
            {phase.name} Phase
          </div>
        </div>

        {/* Day Selector */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20 rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSelectedDay(Math.max(1, selectedDay - 1))}
              disabled={selectedDay <= 1}
              className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center disabled:opacity-30 hover:bg-white/30 transition-colors"
              data-testid="button-prev-day"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2">
                <Calendar size={18} className="text-blue-200" />
                <span className="text-2xl font-bold">Day {selectedDay}</span>
              </div>
              <p className="text-blue-200 text-sm">{phase.focus}</p>
            </div>
            <button
              onClick={() => setSelectedDay(Math.min(30, selectedDay + 1))}
              disabled={selectedDay >= 30}
              className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center disabled:opacity-30 hover:bg-white/30 transition-colors"
              data-testid="button-next-day"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </Card>
      </div>

      {/* Stats Cards */}
      <div className="px-4 -mt-4">
        <div className="grid grid-cols-3 gap-3">
          <Card className="bg-white rounded-2xl p-4 text-center shadow-sm border-0">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl flex items-center justify-center mx-auto mb-2">
              <Flame size={20} className="text-white" />
            </div>
            <p className="text-xl font-bold text-gray-900">{totalCalories}</p>
            <p className="text-xs text-gray-500">Calories</p>
          </Card>
          <Card className="bg-white rounded-2xl p-4 text-center shadow-sm border-0">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-xl flex items-center justify-center mx-auto mb-2">
              <Zap size={20} className="text-white" />
            </div>
            <p className="text-xl font-bold text-gray-900">{totalProtein}g</p>
            <p className="text-xs text-gray-500">Protein</p>
          </Card>
          <Card className="bg-white rounded-2xl p-4 text-center shadow-sm border-0">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center mx-auto mb-2">
              <Droplets size={20} className="text-white" />
            </div>
            <p className="text-xl font-bold text-gray-900">2L</p>
            <p className="text-xs text-gray-500">Water</p>
          </Card>
        </div>
      </div>

      {/* Personalized Tips */}
      {tips.length > 0 && (
        <div className="px-4 mt-4">
          <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Sparkles size={16} className="text-amber-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-amber-800 mb-1">Today's Tips</p>
                {tips.map((tip, idx) => (
                  <p key={idx} className="text-sm text-amber-700 flex items-start gap-2">
                    <span className="text-amber-500 mt-0.5">•</span>
                    {tip}
                  </p>
                ))}
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Meal Sections */}
      <div className="px-4 py-4 space-y-3">
        {mealSections.map((section) => {
          const isExpanded = expandedSection === section.key;
          const sectionCalories = section.meals.reduce((sum, m) => sum + m.calories, 0);
          const IconComponent = section.icon;

          return (
            <Card
              key={section.key}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border-0"
              data-testid={`meal-section-${section.key}`}
            >
              <button
                onClick={() => setExpandedSection(isExpanded ? null : section.key)}
                className="w-full p-4 text-left"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 bg-gradient-to-br ${section.gradient} rounded-xl flex items-center justify-center`}>
                      <IconComponent size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{section.title}</h3>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Clock size={14} />
                        <span>{section.time}</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full" />
                        <span className="text-blue-600 font-medium">{sectionCalories} cal</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{section.meals[0]?.icon}</span>
                    <ChevronDown 
                      size={20} 
                      className={`text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} 
                    />
                  </div>
                </div>
              </button>

              {isExpanded && (
                <div className="px-4 pb-4 space-y-2">
                  {section.meals.map((meal, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-gray-50 rounded-xl p-3">
                      <span className="text-3xl">{meal.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">{meal.item}</p>
                            <p className="text-xs text-gray-500 mt-0.5">{meal.description}</p>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="text-sm font-semibold text-blue-600">{meal.calories} cal</p>
                            <p className="text-xs text-gray-400">{meal.protein} protein</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {/* Bottom Info */}
      <div className="px-4 pb-4">
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <Target size={20} className="text-blue-600" />
            </div>
            <div>
              <p className="font-medium text-blue-900">Why This Diet?</p>
              <p className="text-sm text-blue-700">
                {condition === 'PE' 
                  ? 'Foods rich in tryptophan & magnesium help calm your nervous system for better control.'
                  : 'Nitric oxide boosting foods improve blood flow for stronger performance.'}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
