import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { Apple, Utensils, Flame, ChevronRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const MEAL_PLANS = [
  {
    id: 1,
    name: 'Breakfast Power Pack',
    time: '7:00 AM',
    meals: [
      { item: 'Greek Yogurt', calories: 120, icon: '🥛' },
      { item: 'Granola & Berries', calories: 150, icon: '🫐' },
      { item: 'Green Tea', calories: 0, icon: '🫖' }
    ],
    benefits: 'Boosts energy & mental clarity'
  },
  {
    id: 2,
    name: 'Mid-Morning Fuel',
    time: '10:00 AM',
    meals: [
      { item: 'Almonds', calories: 160, icon: '🥜' },
      { item: 'Apple', calories: 95, icon: '🍎' },
      { item: 'Water', calories: 0, icon: '💧' }
    ],
    benefits: 'Maintains blood sugar levels'
  },
  {
    id: 3,
    name: 'Protein Lunch',
    time: '1:00 PM',
    meals: [
      { item: 'Grilled Salmon', calories: 280, icon: '🐟' },
      { item: 'Brown Rice', calories: 215, icon: '🍚' },
      { item: 'Broccoli', calories: 55, icon: '🥦' }
    ],
    benefits: 'Supports muscle recovery & endurance'
  },
  {
    id: 4,
    name: 'Afternoon Boost',
    time: '4:00 PM',
    meals: [
      { item: 'Dark Chocolate', calories: 170, icon: '🍫' },
      { item: 'Banana', calories: 105, icon: '🍌' },
      { item: 'Water', calories: 0, icon: '💧' }
    ],
    benefits: 'Improves blood flow & mood'
  },
  {
    id: 5,
    name: 'Evening Dinner',
    time: '7:00 PM',
    meals: [
      { item: 'Chicken Breast', calories: 165, icon: '🍗' },
      { item: 'Sweet Potato', calories: 103, icon: '🥔' },
      { item: 'Spinach Salad', calories: 40, icon: '🥬' }
    ],
    benefits: 'Light yet nutritious for recovery'
  },
  {
    id: 6,
    name: 'Night Recovery',
    time: '9:00 PM',
    meals: [
      { item: 'Cottage Cheese', calories: 110, icon: '🥛' },
      { item: 'Almonds', calories: 160, icon: '🥜' },
      { item: 'Chamomile Tea', calories: 0, icon: '🫖' }
    ],
    benefits: 'Supports sleep & repair'
  }
];

export default function MealPlan() {
  const [selectedMeal, setSelectedMeal] = useState<number | null>(null);
  const selectedMealData = MEAL_PLANS.find(m => m.id === selectedMeal);
  const totalCalories = selectedMealData?.meals.reduce((sum, m) => sum + m.calories, 0) || 0;

  return (
    <motion.div className="w-full min-h-screen bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] pb-24">
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border p-6">
        <h1 className="text-2xl font-bold text-white">Nutrition Plans</h1>
        <p className="text-muted-foreground text-sm">Optimized for your health goals</p>
      </div>

      <div className="p-6 space-y-4">
        {/* Nutrition Info Cards */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <Card className="bg-gradient-to-br from-[#F2B43B]/20 to-transparent border border-[#F2B43B]/30 p-4 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Flame size={18} className="text-[#F2B43B]" />
              <p className="text-[#B0C4DE] text-xs">Daily Calories</p>
            </div>
            <p className="text-2xl font-bold text-[#F2B43B]">2,000</p>
            <p className="text-xs text-[#B0C4DE] mt-1">Target intake</p>
          </Card>

          <Card className="bg-gradient-to-br from-[#1A66FF]/20 to-transparent border border-[#1A66FF]/30 p-4 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Apple size={18} className="text-[#1A66FF]" />
              <p className="text-[#B0C4DE] text-xs">Meals Today</p>
            </div>
            <p className="text-2xl font-bold text-[#1A66FF]">6</p>
            <p className="text-xs text-[#B0C4DE] mt-1">Planned meals</p>
          </Card>
        </div>

        {/* Meals Grid */}
        <div className="space-y-3">
          {MEAL_PLANS.map((mealPlan, idx) => {
            const isSelected = selectedMeal === mealPlan.id;
            return (
              <motion.button
                key={mealPlan.id}
                onClick={() => setSelectedMeal(isSelected ? null : mealPlan.id)}
                whileHover={{ scale: 1.02 }}
                className="w-full text-left"
              >
                <Card className={`bg-gradient-to-br border rounded-xl p-4 transition-all ${
                  isSelected
                    ? 'from-[#F2B43B]/30 to-[#1A66FF]/30 border-[#F2B43B]/60'
                    : 'from-[#0D2847] to-[#0A1A2F] border-white/10 hover:border-[#F2B43B]/40'
                }`}>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-white mb-1">{mealPlan.name}</h3>
                      <p className="text-sm text-[#B0C4DE]">⏰ {mealPlan.time}</p>
                    </div>
                    <ChevronRight size={20} className={`text-[#F2B43B] transition-transform ${isSelected ? 'rotate-90' : ''}`} />
                  </div>

                  {isSelected && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      className="space-y-3 mt-4 pt-4 border-t border-white/10"
                    >
                      {mealPlan.meals.map((meal, idx) => (
                        <div key={idx} className="flex items-center justify-between bg-white/5 rounded-lg p-3">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{meal.icon}</span>
                            <div>
                              <p className="text-white font-medium">{meal.item}</p>
                              <p className="text-xs text-[#B0C4DE]">{meal.calories} cal</p>
                            </div>
                          </div>
                        </div>
                      ))}

                      <div className="bg-gradient-to-r from-[#1A66FF]/20 to-[#F2B43B]/20 rounded-lg p-3 border border-[#1A66FF]/30">
                        <p className="text-sm text-[#B0C4DE] mb-1">Total Calories</p>
                        <p className="text-2xl font-bold text-[#F2B43B]">{totalCalories}</p>
                      </div>

                      <div className="bg-gradient-to-r from-green-500/20 to-green-600/20 rounded-lg p-3 border border-green-400/30">
                        <p className="text-sm text-green-400 font-semibold">✓ {mealPlan.benefits}</p>
                      </div>

                      <Button className="w-full bg-gradient-to-r from-[#F2B43B] to-[#FFC857] hover:from-[#E5A82A] hover:to-[#FFB741] text-[#0A1A2F] font-bold rounded-lg py-2">
                        <Utensils size={18} className="mr-2" />
                        View Recipe
                      </Button>
                    </motion.div>
                  )}
                </Card>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
