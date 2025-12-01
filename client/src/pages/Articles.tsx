import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Clock } from 'lucide-react';
import art1 from '@assets/generated_images/article_nutrition.png';
import art2 from '@assets/generated_images/article_mindset.png';
import art3 from '@assets/generated_images/exercise_for_cardiovascular_health.png';
import art4 from '@assets/generated_images/meditation_&_mindfulness_practice.png';
import art5 from '@assets/generated_images/hydration_&_nutrition_tips.png';
import art6 from '@assets/generated_images/quality_sleep_&_recovery.png';
import art7 from '@assets/generated_images/strength_training_benefits.png';
import art8 from '@assets/generated_images/building_intimate_connections.png';
import art9 from '@assets/generated_images/understanding_performance_anxiety.png';
import art10 from '@assets/generated_images/when_to_seek_professional_help.png';
import art11 from '@assets/generated_images/cardio_workouts_explained.png';
import art12 from '@assets/generated_images/balanced_diet_for_health.png';

const ARTICLES = [
  { id: 1, title: "Top 10 Foods for Better Blood Flow", category: "Nutrition", readTime: "5 min", img: art1, content: "Proper nutrition plays a crucial role in supporting healthy blood flow..." },
  { id: 2, title: "Overcoming Performance Anxiety", category: "Mindset", readTime: "7 min", img: art2, content: "Performance anxiety is one of the most common psychological factors..." },
  { id: 3, title: "Sleep & Testosterone: The Connection", category: "Health", readTime: "4 min", img: art1, content: "Sleep quality directly impacts hormone production..." },
  { id: 4, title: "Partner Communication Guide", category: "Relationships", readTime: "6 min", img: art2, content: "Open communication with your partner is essential..." },
  { id: 5, title: "Exercise & Cardiovascular Health", category: "Fitness", readTime: "5 min", img: art3, content: "Regular cardiovascular exercise is one of the most effective ways..." },
  { id: 6, title: "Meditation & Mindfulness for Confidence", category: "Wellness", readTime: "6 min", img: art4, content: "Meditation and mindfulness practices are powerful tools..." },
  { id: 7, title: "Hydration & Vascular Health", category: "Nutrition", readTime: "4 min", img: art5, content: "Proper hydration is fundamental to vascular health..." },
  { id: 8, title: "Quality Sleep & Hormonal Balance", category: "Health", readTime: "5 min", img: art6, content: "Quality sleep is when most of your hormonal production occurs..." },
  { id: 9, title: "Strength Training & Stamina", category: "Fitness", readTime: "7 min", img: art7, content: "Strength training builds physical confidence..." },
  { id: 10, title: "Building Intimate Connections", category: "Relationships", readTime: "6 min", img: art8, content: "Strong emotional intimacy forms the foundation..." },
  { id: 11, title: "Managing Stress & Cortisol Levels", category: "Wellness", readTime: "5 min", img: art9, content: "Chronic stress elevates cortisol..." },
  { id: 12, title: "When to Seek Professional Help", category: "Health", readTime: "5 min", img: art10, content: "While many issues can be addressed through lifestyle changes..." },
];

export default function Articles() {
  const [activeArticle, setActiveArticle] = useState<number | null>(null);
  const currentArticle = ARTICLES.find(a => a.id === activeArticle);

  if (activeArticle && currentArticle) {
    return (
      <div className="min-h-screen bg-background pb-24">
        <div className="sticky top-0 z-20 bg-background/95 backdrop-blur-sm border-b border-border">
          <div className="p-4 flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => setActiveArticle(null)}>
              <ChevronLeft />
            </Button>
            <span className="text-sm text-muted-foreground truncate">{currentArticle.category}</span>
          </div>
        </div>

        <div className="relative h-48">
          <img src={currentArticle.img} alt={currentArticle.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>

        <div className="px-6 -mt-8 relative z-10">
          <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full mb-3">
            {currentArticle.category}
          </span>
          
          <h1 className="text-2xl font-bold text-white mb-3 leading-tight">{currentArticle.title}</h1>
          
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
            <span className="flex items-center gap-1">
              <Clock size={14} />
              {currentArticle.readTime} read
            </span>
          </div>

          <div className="prose prose-invert prose-sm max-w-none">
            <p className="text-gray-300 mb-4 leading-relaxed">{currentArticle.content}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24 pt-6 px-6">
      <h1 className="text-2xl font-bold text-white mb-6">Expert Articles</h1>

      <div className="space-y-4">
        {ARTICLES.map((article) => (
          <Card 
            key={article.id}
            className="flex overflow-hidden bg-card border-border/50 hover:bg-card/80 hover:border-primary/30 transition-all cursor-pointer h-28"
            onClick={() => setActiveArticle(article.id)}
          >
            <div className="w-28 h-full shrink-0">
              <img src={article.img} alt={article.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-3 flex flex-col justify-center flex-1">
              <span className="text-[10px] font-bold text-primary uppercase tracking-wide mb-1">{article.category}</span>
              <h3 className="font-bold text-white text-sm leading-tight line-clamp-2 mb-2">{article.title}</h3>
              <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                <Clock size={10} />
                {article.readTime} read
              </span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
