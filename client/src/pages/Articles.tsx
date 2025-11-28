import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Clock, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import art1 from '@assets/generated_images/article_nutrition.png';
import art2 from '@assets/generated_images/article_mindset.png';

const ARTICLES = [
  { 
    id: 1, 
    title: "Top 10 Foods for Better Blood Flow", 
    category: "Nutrition", 
    readTime: "5 min", 
    img: art1,
    content: `
Proper nutrition plays a crucial role in supporting healthy blood flow and overall vascular health. Here are the top foods you should incorporate into your diet:

**1. Dark Chocolate**
Rich in flavonoids, dark chocolate helps dilate blood vessels and improve circulation. Aim for 70% cacao or higher.

**2. Citrus Fruits**
Oranges, lemons, and grapefruits are packed with vitamin C which strengthens blood vessel walls.

**3. Fatty Fish**
Salmon, mackerel, and sardines contain omega-3 fatty acids that reduce inflammation and improve blood flow.

**4. Beets**
Natural nitrates in beets convert to nitric oxide, which relaxes blood vessels and enhances circulation.

**5. Leafy Greens**
Spinach, kale, and collard greens are high in nitrates and antioxidants.

**6. Nuts and Seeds**
Walnuts, almonds, and sunflower seeds provide healthy fats and vitamin E.

**7. Watermelon**
Contains citrulline, an amino acid that helps produce nitric oxide.

**8. Garlic**
Has sulfur compounds that help blood vessels relax and improve blood flow.

**9. Pomegranate**
High in antioxidants that protect blood vessel linings.

**10. Turmeric**
Contains curcumin which has anti-inflammatory properties that support vascular health.

**Daily Tips:**
- Drink plenty of water
- Limit sodium intake
- Avoid processed foods
- Exercise regularly to complement your diet
    `
  },
  { 
    id: 2, 
    title: "Overcoming Performance Anxiety", 
    category: "Mindset", 
    readTime: "7 min", 
    img: art2,
    content: `
Performance anxiety is one of the most common psychological factors affecting intimate experiences. Here's how to overcome it:

**Understanding the Problem**

Performance anxiety creates a cycle of worry that interferes with natural responses. The fear of failure itself becomes the cause of the issue.

**Key Strategies**

**1. Reframe Your Thinking**
Instead of focusing on performance, shift attention to connection and pleasure. Intimacy is about sharing an experience, not achieving a specific outcome.

**2. Practice Mindfulness**
Stay present in the moment rather than worrying about the future. Focus on sensations, not thoughts.

**3. Communicate Openly**
Talk to your partner about your feelings. Understanding and support can significantly reduce anxiety.

**4. Start Slowly**
Remove pressure by taking penetration off the table temporarily. Focus on touch, massage, and other forms of intimacy.

**5. Physical Relaxation**
- Deep breathing exercises
- Progressive muscle relaxation
- Regular exercise to reduce overall anxiety

**6. Cognitive Techniques**
- Challenge negative thoughts
- Replace "I must perform" with "I want to connect"
- Accept that some anxiety is normal

**Building Confidence**

Confidence grows through positive experiences. Start with low-pressure situations and gradually build up. Remember that setbacks are normal and part of the process.

**When to Seek Help**

If anxiety persists despite self-help strategies, consider speaking with a therapist who specializes in sexual health.
    `
  },
  { 
    id: 3, 
    title: "Sleep & Testosterone: The Connection", 
    category: "Health", 
    readTime: "4 min", 
    img: art1,
    content: `
Sleep quality directly impacts hormone production, including testosterone. Understanding this connection can help optimize your health.

**The Science**

Testosterone production primarily occurs during deep sleep cycles. Poor sleep can reduce testosterone levels by up to 15%.

**Sleep Recommendations**

- Aim for 7-9 hours per night
- Maintain a consistent sleep schedule
- Create a dark, cool sleeping environment
- Avoid screens 1 hour before bed
- Limit caffeine after 2 PM

**Warning Signs of Low Testosterone**

- Fatigue and low energy
- Reduced motivation
- Difficulty concentrating
- Mood changes

**Improving Sleep Quality**

1. Establish a bedtime routine
2. Exercise regularly (but not close to bedtime)
3. Manage stress through relaxation techniques
4. Avoid alcohol before bed
5. Consider a sleep study if you snore heavily
    `
  },
  { 
    id: 4, 
    title: "Partner Communication Guide", 
    category: "Relationships", 
    readTime: "6 min", 
    img: art2,
    content: `
Open communication with your partner is essential for a healthy intimate relationship. Here's how to have these important conversations.

**Creating the Right Environment**

- Choose a relaxed, private setting
- Pick a time when you're both calm
- Avoid having discussions during or immediately after intimacy

**Starting the Conversation**

Use "I" statements instead of "you" statements:
- "I feel..." instead of "You make me feel..."
- "I would like..." instead of "You should..."

**Topics to Discuss**

1. Your needs and desires
2. What feels good
3. Any concerns or anxieties
4. Boundaries and comfort levels
5. New things you'd like to try

**Active Listening**

- Give full attention
- Don't interrupt
- Ask clarifying questions
- Show empathy and understanding

**Handling Sensitive Topics**

Be patient and non-judgmental. These conversations take practice and trust builds over time.
    `
  },
];

export default function Articles() {
  const [activeArticle, setActiveArticle] = useState<number | null>(null);

  const currentArticle = ARTICLES.find(a => a.id === activeArticle);

  // Article Detail View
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

        {/* Hero Image */}
        <div className="relative h-48">
          <img src={currentArticle.img} alt={currentArticle.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>

        {/* Content */}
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
            {currentArticle.content.split('\n').map((paragraph, index) => {
              if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                return (
                  <h3 key={index} className="text-lg font-bold text-white mt-6 mb-3">
                    {paragraph.replace(/\*\*/g, '')}
                  </h3>
                );
              }
              if (paragraph.startsWith('- ')) {
                return (
                  <li key={index} className="text-gray-300 ml-4">
                    {paragraph.substring(2)}
                  </li>
                );
              }
              if (paragraph.match(/^\d+\./)) {
                return (
                  <p key={index} className="text-gray-300 ml-4 mb-2">
                    {paragraph}
                  </p>
                );
              }
              if (paragraph.trim()) {
                return (
                  <p key={index} className="text-gray-300 mb-4 leading-relaxed">
                    {paragraph}
                  </p>
                );
              }
              return null;
            })}
          </div>
        </div>
      </div>
    );
  }

  // Article List View
  return (
    <div className="min-h-screen bg-background pb-24 pt-6 px-6">
      <h1 className="text-2xl font-bold text-white mb-6">Expert Articles</h1>

      <div className="space-y-4">
        {ARTICLES.map((article, index) => (
          <motion.div
            key={article.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card 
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
          </motion.div>
        ))}
      </div>
    </div>
  );
}