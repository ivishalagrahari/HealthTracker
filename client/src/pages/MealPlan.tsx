import { useState } from 'react';
import { Apple, Utensils, Flame, ChevronDown, Clock, Leaf, Droplets, Zap, Heart } from 'lucide-react';

const MEAL_PLANS = [
  {
    id: 1,
    name: 'Power Breakfast',
    time: '7:00 AM',
    category: 'breakfast',
    meals: [
      { item: 'Greek Yogurt with Honey', calories: 150, protein: '15g', icon: '🥛', description: 'High protein, probiotics for gut health' },
      { item: 'Mixed Berries & Granola', calories: 180, protein: '4g', icon: '🫐', description: 'Antioxidants & fiber boost' },
      { item: 'Green Tea', calories: 0, protein: '0g', icon: '🍵', description: 'Metabolism booster, L-theanine for focus' }
    ],
    benefits: 'Boosts testosterone production & mental clarity',
    tips: 'Eat within 1 hour of waking for optimal hormone balance'
  },
  {
    id: 2,
    name: 'Mid-Morning Fuel',
    time: '10:00 AM',
    category: 'snack',
    meals: [
      { item: 'Raw Almonds (handful)', calories: 160, protein: '6g', icon: '🥜', description: 'Zinc & healthy fats for hormone support' },
      { item: 'Fresh Apple', calories: 95, protein: '0.5g', icon: '🍎', description: 'Natural energy, fiber for digestion' },
      { item: 'Lemon Water', calories: 5, protein: '0g', icon: '🍋', description: 'Hydration & vitamin C' }
    ],
    benefits: 'Maintains steady blood sugar & energy levels',
    tips: 'Avoid processed snacks - they spike cortisol'
  },
  {
    id: 3,
    name: 'Performance Lunch',
    time: '1:00 PM',
    category: 'lunch',
    meals: [
      { item: 'Grilled Salmon Fillet', calories: 280, protein: '25g', icon: '🐟', description: 'Omega-3s improve blood flow & reduce inflammation' },
      { item: 'Quinoa or Brown Rice', calories: 215, protein: '8g', icon: '🍚', description: 'Complex carbs for sustained energy' },
      { item: 'Steamed Broccoli & Spinach', calories: 65, protein: '5g', icon: '🥦', description: 'Nitrates boost nitric oxide production' }
    ],
    benefits: 'Supports muscle recovery, stamina & circulation',
    tips: 'Salmon 3x/week significantly improves cardiovascular health'
  },
  {
    id: 4,
    name: 'Afternoon Power Snack',
    time: '4:00 PM',
    category: 'snack',
    meals: [
      { item: 'Dark Chocolate (70%+)', calories: 170, protein: '2g', icon: '🍫', description: 'Flavonoids improve blood vessel function' },
      { item: 'Banana', calories: 105, protein: '1g', icon: '🍌', description: 'Potassium for muscle function & energy' },
      { item: 'Handful of Walnuts', calories: 185, protein: '4g', icon: '🌰', description: 'Arginine precursor for nitric oxide' }
    ],
    benefits: 'Improves blood flow, mood & afternoon energy',
    tips: 'Dark chocolate before exercise enhances performance'
  },
  {
    id: 5,
    name: 'Recovery Dinner',
    time: '7:00 PM',
    category: 'dinner',
    meals: [
      { item: 'Grilled Chicken Breast', calories: 165, protein: '31g', icon: '🍗', description: 'Lean protein for overnight muscle repair' },
      { item: 'Roasted Sweet Potato', calories: 103, protein: '2g', icon: '🥔', description: 'Complex carbs & vitamin A' },
      { item: 'Mixed Green Salad', calories: 45, protein: '2g', icon: '🥗', description: 'Micronutrients & fiber' }
    ],
    benefits: 'Light yet nutritious - supports overnight recovery',
    tips: 'Finish dinner 3 hours before bed for better sleep'
  },
  {
    id: 6,
    name: 'Night Recovery Snack',
    time: '9:00 PM',
    category: 'snack',
    meals: [
      { item: 'Cottage Cheese', calories: 110, protein: '14g', icon: '🧀', description: 'Casein protein for slow overnight release' },
      { item: 'Pumpkin Seeds', calories: 150, protein: '7g', icon: '🎃', description: 'Zinc & magnesium for testosterone' },
      { item: 'Chamomile Tea', calories: 0, protein: '0g', icon: '🫖', description: 'Relaxation & better sleep quality' }
    ],
    benefits: 'Supports deep sleep & overnight hormone production',
    tips: 'Magnesium-rich foods before bed improve sleep quality'
  }
];

const SUPERFOODS = [
  { name: 'Oysters', benefit: 'Highest zinc content for testosterone', icon: '🦪' },
  { name: 'Pomegranate', benefit: 'Increases nitric oxide by 30%', icon: '🍎' },
  { name: 'Watermelon', benefit: 'Natural L-citrulline source', icon: '🍉' },
  { name: 'Spinach', benefit: 'Nitrates boost blood flow', icon: '🥬' },
  { name: 'Eggs', benefit: 'Complete protein & vitamin D', icon: '🥚' },
  { name: 'Garlic', benefit: 'Improves circulation & heart health', icon: '🧄' },
];

export default function MealPlan() {
  const [expandedMeal, setExpandedMeal] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'meals' | 'superfoods'>('meals');

  const totalDailyCalories = MEAL_PLANS.reduce((sum, plan) => 
    sum + plan.meals.reduce((mealSum, meal) => mealSum + meal.calories, 0), 0
  );

  const totalDailyProtein = MEAL_PLANS.reduce((sum, plan) => 
    sum + plan.meals.reduce((mealSum, meal) => mealSum + parseInt(meal.protein), 0), 0
  );

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="bg-card border-b border-border px-5 py-6">
        <h1 className="text-2xl font-bold text-foreground mb-1">Nutrition Plan</h1>
        <p className="text-muted-foreground text-sm">Optimized diet for male performance</p>
      </div>

      <div className="px-4 py-4">
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-card border border-border rounded-xl p-4 text-center">
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Flame size={20} className="text-orange-500" />
            </div>
            <p className="text-xl font-bold text-foreground">{totalDailyCalories}</p>
            <p className="text-xs text-muted-foreground">Calories</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-4 text-center">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Zap size={20} className="text-blue-500" />
            </div>
            <p className="text-xl font-bold text-foreground">{totalDailyProtein}g</p>
            <p className="text-xs text-muted-foreground">Protein</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-4 text-center">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Utensils size={20} className="text-green-500" />
            </div>
            <p className="text-xl font-bold text-foreground">6</p>
            <p className="text-xs text-muted-foreground">Meals</p>
          </div>
        </div>

        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setActiveTab('meals')}
            className={`flex-1 py-3 rounded-xl font-medium transition-colors ${
              activeTab === 'meals' 
                ? 'bg-primary text-white' 
                : 'bg-muted text-muted-foreground'
            }`}
            data-testid="tab-meals"
          >
            Daily Meals
          </button>
          <button
            onClick={() => setActiveTab('superfoods')}
            className={`flex-1 py-3 rounded-xl font-medium transition-colors ${
              activeTab === 'superfoods' 
                ? 'bg-primary text-white' 
                : 'bg-muted text-muted-foreground'
            }`}
            data-testid="tab-superfoods"
          >
            Superfoods
          </button>
        </div>

        {activeTab === 'meals' && (
          <div className="space-y-3">
            {MEAL_PLANS.map((plan) => {
              const isExpanded = expandedMeal === plan.id;
              const mealCalories = plan.meals.reduce((sum, m) => sum + m.calories, 0);
              const mealProtein = plan.meals.reduce((sum, m) => sum + parseInt(m.protein), 0);

              return (
                <div
                  key={plan.id}
                  className="bg-card border border-border rounded-xl overflow-hidden"
                  data-testid={`meal-card-${plan.id}`}
                >
                  <button
                    onClick={() => setExpandedMeal(isExpanded ? null : plan.id)}
                    className="w-full p-4 text-left"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                          <span className="text-2xl">{plan.meals[0].icon}</span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">{plan.name}</h3>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock size={14} />
                            <span>{plan.time}</span>
                            <span className="text-primary">•</span>
                            <span>{mealCalories} cal</span>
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
                    <div className="px-4 pb-4 border-t border-border pt-4">
                      <div className="space-y-3 mb-4">
                        {plan.meals.map((meal, idx) => (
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

                      <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className="bg-orange-50 border border-orange-200 rounded-xl p-3">
                          <p className="text-xs text-orange-600 mb-1">Total Calories</p>
                          <p className="text-lg font-bold text-orange-600">{mealCalories}</p>
                        </div>
                        <div className="bg-blue-50 border border-blue-200 rounded-xl p-3">
                          <p className="text-xs text-blue-600 mb-1">Total Protein</p>
                          <p className="text-lg font-bold text-blue-600">{mealProtein}g</p>
                        </div>
                      </div>

                      <div className="bg-green-50 border border-green-200 rounded-xl p-3 mb-3">
                        <div className="flex items-start gap-2">
                          <Heart size={16} className="text-green-600 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-green-700">{plan.benefits}</p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
                        <div className="flex items-start gap-2">
                          <Leaf size={16} className="text-amber-600 mt-0.5" />
                          <div>
                            <p className="text-xs text-amber-600 font-medium">Pro Tip</p>
                            <p className="text-sm text-amber-700">{plan.tips}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'superfoods' && (
          <div className="space-y-3">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-4 mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Leaf size={20} className="text-green-600" />
                <h3 className="font-semibold text-green-800">Performance Superfoods</h3>
              </div>
              <p className="text-sm text-green-700">
                These foods are scientifically proven to support male health, improve blood flow, and boost natural hormone production.
              </p>
            </div>

            {SUPERFOODS.map((food, idx) => (
              <div 
                key={idx} 
                className="bg-card border border-border rounded-xl p-4 flex items-center gap-4"
                data-testid={`superfood-${idx}`}
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                  <span className="text-3xl">{food.icon}</span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{food.name}</h4>
                  <p className="text-sm text-muted-foreground">{food.benefit}</p>
                </div>
              </div>
            ))}

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mt-4">
              <div className="flex items-center gap-2 mb-2">
                <Droplets size={20} className="text-blue-600" />
                <h3 className="font-semibold text-blue-800">Hydration Reminder</h3>
              </div>
              <p className="text-sm text-blue-700">
                Drink at least 8 glasses (2L) of water daily. Proper hydration is essential for blood flow and overall performance.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
