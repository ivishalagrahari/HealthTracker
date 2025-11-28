import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';

interface MealCategory {
  id: string;
  category: string;
  title: string;
  icon: string;
  items: string[];
  description: string;
}

const MEAL_CATEGORIES: MealCategory[] = [
  {
    id: 'vitamins',
    category: 'VITAMINS',
    title: 'Vitamins',
    icon: '🥕',
    description: 'Essential vitamins for energy and immunity',
    items: ['Oranges', 'Spinach', 'Almonds', 'Eggs', 'Bell Peppers', 'Broccoli'],
  },
  {
    id: 'minerals',
    category: 'MINERALS',
    icon: '🥬',
    title: 'Minerals',
    description: 'Minerals for strength and endurance',
    items: ['Pumpkin Seeds', 'Dark Leafy Greens', 'Legumes', 'Shellfish', 'Beans', 'Mushrooms'],
  },
  {
    id: 'calcium',
    category: 'CALCIUM',
    icon: '🥛',
    title: 'Calcium',
    description: 'Build strong bones and muscles',
    items: ['Milk', 'Yogurt', 'Cheese', 'Sardines', 'Almonds', 'Tofu'],
  },
  {
    id: 'protein',
    category: 'PROTEIN',
    icon: '🥜',
    title: 'Protein',
    description: 'Muscle recovery and growth',
    items: ['Chicken Breast', 'Turkey', 'Salmon', 'Eggs', 'Lentils', 'Nuts'],
  },
];

export default function MealPlan() {
  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border p-6 pt-12">
        <h1 className="text-2xl font-bold text-white">Nutrition & Meal Plan</h1>
        <p className="text-muted-foreground text-sm mt-2">Eat healthy for better performance</p>
      </div>

      {/* Hero Section */}
      <div className="px-6 py-8">
        <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/30 p-6 text-center">
          <div className="text-6xl mb-4">🥗</div>
          <h2 className="text-xl font-bold text-white mb-2">Personalized Nutrition</h2>
          <p className="text-muted-foreground text-sm">
            Proper nutrition improves sexual health, energy levels, and overall wellness
          </p>
        </Card>
      </div>

      {/* Nutrition Categories */}
      <div className="px-6 space-y-6">
        <div>
          <h3 className="text-white font-bold text-lg mb-4">Essential Categories</h3>
          <div className="grid grid-cols-2 gap-4">
            {MEAL_CATEGORIES.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-card border-border hover:border-primary/50 cursor-pointer transition-all p-4 text-center group">
                  <div className="text-5xl mb-3 group-hover:scale-110 transition-transform">
                    {category.icon}
                  </div>
                  <h4 className="text-white font-bold text-sm mb-1">{category.title}</h4>
                  <p className="text-muted-foreground text-xs">{category.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Detailed Categories */}
        {MEAL_CATEGORIES.map((category, categoryIndex) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: categoryIndex * 0.15 }}
          >
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="bg-gradient-to-r from-primary/20 to-primary/5 p-4 border-b border-border">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{category.icon}</span>
                  <div>
                    <h3 className="text-white font-bold">{category.title}</h3>
                    <p className="text-muted-foreground text-xs">{category.description}</p>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-2 gap-3">
                  {category.items.map((item, itemIndex) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: itemIndex * 0.05 }}
                      className="bg-background/50 border border-border/50 rounded-lg p-3 text-center hover:border-primary/50 transition-colors"
                    >
                      <p className="text-white text-sm font-medium">{item}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Tips Section */}
        <Card className="bg-card border-border p-6">
          <h4 className="text-white font-bold mb-4">💡 Nutrition Tips</h4>
          <ul className="space-y-3">
            <li className="flex gap-3 text-sm">
              <span className="text-primary">✓</span>
              <span className="text-muted-foreground">Eat a balanced diet with variety from all categories</span>
            </li>
            <li className="flex gap-3 text-sm">
              <span className="text-primary">✓</span>
              <span className="text-muted-foreground">Stay hydrated with 8+ glasses of water daily</span>
            </li>
            <li className="flex gap-3 text-sm">
              <span className="text-primary">✓</span>
              <span className="text-muted-foreground">Avoid processed foods and excess sugar</span>
            </li>
            <li className="flex gap-3 text-sm">
              <span className="text-primary">✓</span>
              <span className="text-muted-foreground">Time your meals 2-3 hours before exercise</span>
            </li>
            <li className="flex gap-3 text-sm">
              <span className="text-primary">✓</span>
              <span className="text-muted-foreground">Include healthy fats and omega-3s for circulation</span>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}