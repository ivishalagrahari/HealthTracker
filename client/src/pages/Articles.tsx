import { useState } from 'react';
import { ChevronLeft, Clock, BookOpen } from 'lucide-react';
import { useLocation } from 'wouter';

const ARTICLES = [
  { 
    id: 1, 
    title: "Top 10 Foods for Better Blood Flow", 
    category: "Nutrition", 
    readTime: "5 min",
    content: `Good blood circulation is essential for overall health and vitality. The foods you eat play a crucial role in maintaining healthy blood vessels and optimal blood flow throughout your body.

**1. Leafy Greens**
Spinach, kale, and other leafy greens are rich in nitrates, which your body converts to nitric oxide. This compound helps relax blood vessels and improve circulation.

**2. Beets**
Beets are a powerhouse of nitrates. Studies show that beetroot juice can significantly improve blood flow and lower blood pressure within hours of consumption.

**3. Citrus Fruits**
Oranges, lemons, and grapefruits are loaded with vitamin C and flavonoids that strengthen blood vessel walls and reduce inflammation.

**4. Fatty Fish**
Salmon, mackerel, and sardines contain omega-3 fatty acids that help reduce blood clotting and improve arterial function.

**5. Dark Chocolate**
High-quality dark chocolate (70%+ cacao) contains flavanols that stimulate nitric oxide production and improve blood vessel flexibility.

**6. Garlic**
Garlic contains allicin, a compound that helps blood vessels relax and promotes healthy blood pressure levels.

**7. Pomegranates**
Rich in antioxidants and nitrates, pomegranates help improve blood flow and may help with arterial stiffness.

**8. Walnuts**
These nuts are high in alpha-linolenic acid, an omega-3 fatty acid that supports vascular health and reduces inflammation.

**9. Watermelon**
Contains citrulline, an amino acid that your body converts to arginine, which helps produce nitric oxide for better circulation.

**10. Turmeric**
The curcumin in turmeric has powerful anti-inflammatory properties that support healthy blood vessels and circulation.

**Tips for Maximum Benefit:**
- Include a variety of these foods in your daily diet
- Stay hydrated with plenty of water
- Limit processed foods and excessive sodium
- Combine good nutrition with regular exercise for optimal results`
  },
  { 
    id: 2, 
    title: "Overcoming Performance Anxiety", 
    category: "Mindset", 
    readTime: "7 min",
    content: `Performance anxiety is one of the most common psychological factors affecting men's confidence. The good news is that it's highly treatable with the right approach and mindset shifts.

**Understanding the Cycle**
Performance anxiety creates a self-reinforcing cycle: worry leads to stress, stress affects physical response, poor response increases worry. Breaking this cycle is the key to recovery.

**The Mind-Body Connection**
Your brain and body are intimately connected. When you're anxious, your nervous system shifts into "fight or flight" mode, diverting blood flow away from non-essential functions. Understanding this helps you realize that anxiety is the culprit, not your body.

**Effective Strategies:**

**1. Reframe Your Thinking**
Instead of focusing on "performance," shift your mindset to connection and enjoyment. The less pressure you put on yourself, the more naturally things flow.

**2. Practice Mindfulness**
Stay present in the moment rather than worrying about outcomes. Mindfulness meditation trains your brain to stay focused on now, reducing anticipatory anxiety.

**3. Communication is Key**
Open dialogue with your partner removes the pressure of trying to hide your concerns. Most partners are understanding and supportive when you're honest.

**4. Gradual Exposure**
Take things slowly and build confidence gradually. Small successes compound into greater confidence over time.

**5. Physical Techniques**
Deep breathing activates your parasympathetic nervous system, countering the stress response. Practice 4-7-8 breathing: inhale for 4 counts, hold for 7, exhale for 8.

**6. Focus on Pleasure, Not Pressure**
Shift your focus from "performing" to simply enjoying physical sensations and connection with your partner.

**When to Seek Help**
If anxiety persists despite self-help efforts, consider speaking with a therapist who specializes in sexual health. Cognitive behavioral therapy (CBT) has excellent success rates for performance anxiety.

Remember: This is incredibly common, and you are not alone. With patience and the right approach, you can overcome this challenge.`
  },
  { 
    id: 3, 
    title: "Sleep & Testosterone: The Connection", 
    category: "Health", 
    readTime: "4 min",
    content: `Sleep quality directly impacts testosterone production. Understanding this connection can help you optimize both your rest and your hormone levels.

**The Science**
Most testosterone is produced during deep sleep, particularly during REM cycles. Studies show that men who sleep less than 5 hours per night can have testosterone levels 10-15% lower than those who get adequate rest.

**How Sleep Affects Hormones:**

**Peak Production Hours**
Testosterone production peaks during the first 3 hours of sleep. This is why getting to sleep at a consistent time is so important.

**Sleep Cycle Importance**
You need multiple complete sleep cycles (about 90 minutes each) to reach the deep sleep phases where most hormone production occurs.

**Optimizing Sleep for Hormonal Health:**

**1. Consistent Schedule**
Go to bed and wake up at the same time daily, even on weekends. This regulates your circadian rhythm.

**2. Create a Sleep Sanctuary**
Keep your bedroom cool (65-68°F), dark, and quiet. Consider blackout curtains and white noise if needed.

**3. Limit Screen Time**
Blue light from devices suppresses melatonin production. Stop screens at least 1 hour before bed.

**4. Avoid Late Caffeine**
Caffeine has a half-life of 5-6 hours. Avoid it after 2 PM for better sleep quality.

**5. Exercise Timing**
Regular exercise improves sleep quality, but intense workouts close to bedtime can be stimulating. Aim to finish exercise 3-4 hours before sleep.

**6. Manage Stress**
High cortisol from stress interferes with both sleep and testosterone production. Practice relaxation techniques before bed.

**The 7-9 Hour Goal**
Research consistently shows that 7-9 hours of quality sleep is optimal for hormonal health in adult men. Make this a non-negotiable priority.`
  },
  { 
    id: 4, 
    title: "Partner Communication Guide", 
    category: "Relationships", 
    readTime: "6 min",
    content: `Open communication with your partner is essential for navigating health challenges together. This guide provides practical tips for having meaningful conversations.

**Why Communication Matters**
When you're dealing with health concerns, isolation and silence often make things worse. Partners who communicate openly report higher relationship satisfaction and better outcomes in addressing challenges together.

**Starting the Conversation:**

**Choose the Right Time**
Pick a calm, private moment when you're both relaxed—not during or right before intimacy. A quiet evening conversation often works well.

**Use "I" Statements**
Frame things from your perspective: "I've been feeling anxious about..." rather than "You make me feel pressured when..."

**Be Honest but Gentle**
Share what you're experiencing without catastrophizing. Partners appreciate honesty and want to understand what you're going through.

**Key Topics to Discuss:**

**1. What You're Experiencing**
Explain the physical and emotional aspects of what you're dealing with. Help your partner understand it's not about them.

**2. What Would Help**
Be specific about what kind of support you need—whether that's patience, less pressure, or trying different approaches together.

**3. Reassurance**
Let your partner know that your attraction to them isn't the issue. This is often a major concern that goes unspoken.

**4. Exploring Together**
Frame this as a journey you're taking together. Ask for their input and ideas too.

**Listening to Your Partner:**
Remember that your partner may have their own feelings and concerns. Create space for them to share and validate their emotions.

**Building Intimacy Beyond Intercourse:**
Use this as an opportunity to explore other forms of physical intimacy and connection. Many couples find this strengthens their overall relationship.`
  },
  { 
    id: 5, 
    title: "Exercise & Cardiovascular Health", 
    category: "Fitness", 
    readTime: "5 min",
    content: `Regular cardiovascular exercise is one of the most effective ways to improve blood flow and overall vascular health. Here's how to optimize your workout routine.

**The Cardiovascular Connection**
Your heart and blood vessels form an interconnected system. Strong cardiovascular fitness means better blood flow everywhere in your body, including to vital organs.

**Benefits of Cardio Exercise:**
- Improved heart efficiency
- Lower blood pressure
- Better blood vessel flexibility
- Enhanced nitric oxide production
- Reduced inflammation
- Improved cholesterol profile

**Best Cardiovascular Exercises:**

**1. Brisk Walking**
The simplest and most accessible option. Aim for 30 minutes daily at a pace where you can talk but not sing.

**2. Swimming**
Low-impact but highly effective. Great for those with joint issues while providing excellent cardiovascular benefits.

**3. Cycling**
Whether outdoor or stationary, cycling builds leg strength and improves heart health without stressing joints.

**4. Interval Training**
Alternating high and moderate intensity improves cardiovascular fitness faster than steady-state cardio.

**5. Dancing**
Fun and social while providing excellent cardio benefits. Great for motivation and consistency.

**Optimal Exercise Guidelines:**
- Aim for 150+ minutes of moderate cardio per week
- Include 2-3 sessions of higher intensity work
- Gradually increase duration and intensity
- Stay consistent—regular exercise beats occasional intense sessions

**The 30-Minute Rule**
Studies show that 30 minutes of cardio can improve blood vessel function for up to 24 hours afterward. Daily movement keeps this benefit constant.`
  },
  { 
    id: 6, 
    title: "Meditation for Confidence", 
    category: "Wellness", 
    readTime: "6 min",
    content: `Meditation and mindfulness practices are powerful tools for building confidence and reducing anxiety. Here's how to incorporate them into your daily routine.

**The Science of Mindfulness**
Regular meditation physically changes your brain. Studies show increased gray matter in areas associated with emotional regulation and decreased activity in the amygdala (your brain's fear center).

**Benefits for Confidence:**
- Reduced anxiety and stress
- Better emotional regulation
- Improved body awareness
- Enhanced ability to stay present
- Greater self-acceptance

**Getting Started with Meditation:**

**1. Start Small**
Begin with just 5 minutes daily. Consistency matters more than duration when building a habit.

**2. Find Your Space**
Choose a quiet, comfortable spot where you won't be disturbed. This becomes your meditation sanctuary.

**3. Basic Technique**
Sit comfortably, close your eyes, and focus on your breath. When thoughts arise (and they will), gently return attention to breathing without judgment.

**4. Use Guided Meditations**
Apps and audio guides can help beginners stay focused and learn proper techniques.

**Mindfulness Throughout the Day:**

**Body Scan Practice**
Take 2 minutes to mentally scan from head to toe, noticing physical sensations without trying to change them.

**Mindful Breathing Breaks**
Take three deep, conscious breaths before stressful situations. This activates your calming nervous system.

**Present-Moment Awareness**
Practice fully engaging with daily activities—eating, walking, showering—instead of being on autopilot.

**Building Confidence Through Practice:**
As you develop mindfulness skills, you'll notice increased ability to stay calm under pressure and reduced negative self-talk. This translates directly to greater confidence in all areas of life.`
  },
];

export default function Articles() {
  const [, setLocation] = useLocation();
  const [selectedArticle, setSelectedArticle] = useState<typeof ARTICLES[0] | null>(null);

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Nutrition': 'bg-green-100 text-green-700',
      'Mindset': 'bg-purple-100 text-purple-700',
      'Health': 'bg-blue-100 text-blue-700',
      'Relationships': 'bg-pink-100 text-pink-700',
      'Fitness': 'bg-orange-100 text-orange-700',
      'Wellness': 'bg-teal-100 text-teal-700',
    };
    return colors[category] || 'bg-gray-100 text-gray-700';
  };

  if (selectedArticle) {
    return (
      <div className="min-h-screen bg-white pb-24">
        <div className="bg-white border-b border-gray-100 px-4 py-3 sticky top-0 z-10">
          <button
            onClick={() => setSelectedArticle(null)}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
            data-testid="button-back-articles"
          >
            <ChevronLeft size={20} />
            <span className="font-medium">Back to Articles</span>
          </button>
        </div>
        
        <div className="px-5 py-6">
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-3 ${getCategoryColor(selectedArticle.category)}`}>
            {selectedArticle.category}
          </span>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{selectedArticle.title}</h1>
          <div className="flex items-center gap-2 text-gray-500 text-sm mb-6">
            <Clock size={14} />
            <span>{selectedArticle.readTime} read</span>
          </div>
          
          <div className="prose prose-gray max-w-none">
            {selectedArticle.content.split('\n\n').map((paragraph, index) => {
              if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                return (
                  <h3 key={index} className="text-lg font-semibold text-gray-900 mt-6 mb-3">
                    {paragraph.replace(/\*\*/g, '')}
                  </h3>
                );
              }
              if (paragraph.startsWith('**')) {
                const parts = paragraph.split('**');
                return (
                  <p key={index} className="text-gray-700 mb-4 leading-relaxed">
                    {parts.map((part, i) => 
                      i % 2 === 1 ? <strong key={i} className="text-gray-900">{part}</strong> : part
                    )}
                  </p>
                );
              }
              if (paragraph.startsWith('- ')) {
                return (
                  <ul key={index} className="list-disc list-inside text-gray-700 mb-4 space-y-1">
                    {paragraph.split('\n').map((item, i) => (
                      <li key={i}>{item.replace('- ', '')}</li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={index} className="text-gray-700 mb-4 leading-relaxed">
                  {paragraph}
                </p>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="bg-white border-b border-gray-100 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
            <BookOpen size={20} className="text-blue-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Learn & Improve</h1>
            <p className="text-sm text-gray-500">Expert guides for your health journey</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 space-y-3">
        {ARTICLES.map((article) => (
          <button
            key={article.id}
            onClick={() => setSelectedArticle(article)}
            className="w-full bg-white border border-gray-100 rounded-xl p-4 text-left hover:shadow-sm transition-shadow"
            data-testid={`article-${article.id}`}
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <BookOpen size={20} className="text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium mb-2 ${getCategoryColor(article.category)}`}>
                  {article.category}
                </span>
                <h3 className="font-semibold text-gray-900 mb-1 leading-tight">{article.title}</h3>
                <div className="flex items-center gap-1.5 text-gray-500 text-sm">
                  <Clock size={12} />
                  <span>{article.readTime} read</span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
