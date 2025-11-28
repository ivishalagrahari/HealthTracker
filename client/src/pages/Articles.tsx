import { Card } from '@/components/ui/card';
import art1 from '@assets/generated_images/article_nutrition.png';
import art2 from '@assets/generated_images/article_mindset.png';

const ARTICLES = [
  { id: 1, title: "Top 10 Foods for Blood Flow", category: "Nutrition", readTime: "5 min", img: art1 },
  { id: 2, title: "Overcoming Performance Anxiety", category: "Mindset", readTime: "7 min", img: art2 },
  { id: 3, title: "Sleep & Testosterone: The Link", category: "Health", readTime: "4 min", img: art1 },
  { id: 4, title: "Partner Communication Guide", category: "Relationships", readTime: "6 min", img: art2 },
];

export default function Articles() {
  return (
    <div className="min-h-screen bg-background pb-24 pt-6 px-6">
      <h1 className="text-2xl font-bold text-white mb-6">Expert Articles</h1>

      <div className="space-y-4">
        {ARTICLES.map((article) => (
          <Card key={article.id} className="flex overflow-hidden bg-card border-border/50 hover:bg-card/80 transition-colors cursor-pointer h-24">
            <div className="w-24 h-full shrink-0">
              <img src={article.img} alt={article.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-3 flex flex-col justify-center">
              <span className="text-[10px] font-bold text-primary uppercase tracking-wide mb-1">{article.category}</span>
              <h3 className="font-bold text-white text-sm leading-tight line-clamp-2 mb-2">{article.title}</h3>
              <span className="text-[10px] text-muted-foreground">{article.readTime} read</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}