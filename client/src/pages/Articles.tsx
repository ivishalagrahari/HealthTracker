import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Clock, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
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
  { 
    id: 5, 
    title: "Exercise & Cardiovascular Health", 
    category: "Fitness", 
    readTime: "5 min", 
    img: art3,
    content: `
Regular cardiovascular exercise is one of the most effective ways to improve blood flow and overall vascular health. Here's what you need to know.

**Why Cardio Matters**

Cardiovascular exercise strengthens your heart, improves blood vessel function, and increases oxygen delivery throughout your body. This directly supports overall sexual health and performance.

**Best Cardio Exercises**

1. Running or jogging - 30-45 minutes, 3-4 times per week
2. Cycling - Great low-impact option for building endurance
3. Swimming - Full-body workout with minimal joint stress
4. Brisk walking - Accessible and effective
5. Rowing - Excellent for cardiovascular and muscle endurance

**Duration & Frequency**

- Aim for 150 minutes of moderate cardio per week
- Or 75 minutes of vigorous cardio per week
- Spread workouts across 3-5 days

**Progressive Training**

Start at a comfortable level and gradually increase:
- Week 1-2: Establish routine
- Week 3-4: Increase duration by 5-10 minutes
- Week 5+: Add intensity intervals

**Measuring Progress**

Track your resting heart rate - it should decrease over time as fitness improves.
    `
  },
  { 
    id: 6, 
    title: "Meditation & Mindfulness for Confidence", 
    category: "Wellness", 
    readTime: "6 min", 
    img: art4,
    content: `
Meditation and mindfulness practices are powerful tools for building confidence and managing anxiety around intimate situations.

**How Meditation Works**

Meditation trains your mind to focus and reduces the constant stream of anxious thoughts. Regular practice creates lasting changes in brain structure related to stress and anxiety.

**Beginner's Meditation Routine**

1. Find a quiet space
2. Sit comfortably with good posture
3. Focus on your breath
4. When your mind wanders, gently return focus to breathing
5. Start with 5 minutes daily and increase to 10-20 minutes

**Benefits for Sexual Health**

- Reduces performance anxiety
- Increases body awareness
- Improves focus and presence
- Enhances emotional connection
- Decreases cortisol (stress hormone)

**Mindfulness in Daily Life**

- Eat slowly and mindfully
- Notice sensations without judgment
- Practice gratitude
- Stay present during intimate moments

**Consistent Practice**

The benefits of meditation accumulate over time. Commit to 30 days of daily practice to notice significant changes.
    `
  },
  { 
    id: 7, 
    title: "Hydration & Vascular Health", 
    category: "Nutrition", 
    readTime: "4 min", 
    img: art5,
    content: `
Proper hydration is fundamental to vascular health and blood flow. Even mild dehydration can significantly impact performance.

**Why Hydration Matters**

Water maintains blood volume, supports nutrient transport, and helps regulate body temperature. Dehydration causes blood vessels to constrict, reducing blood flow efficiency.

**Daily Hydration Guidelines**

- Minimum: 8-10 glasses per day (64-80 ounces)
- Optimal: Half your body weight in ounces
- Example: 200 lb person should drink 100 ounces daily

**Hydration Throughout the Day**

- Morning: 16 oz upon waking
- Before exercise: 17-20 oz
- During exercise: 7-10 oz every 10 minutes
- After exercise: 24 oz per pound lost

**Signs of Dehydration**

- Dark urine
- Dry mouth
- Fatigue
- Dizziness
- Reduced performance

**Hydration Boost**

Add electrolytes through:
- Coconut water
- Electrolyte supplements
- Fruits and vegetables
- Sports drinks (for intense exercise)

**Pro Tip**

Drink water consistently throughout the day rather than large amounts at once.
    `
  },
  { 
    id: 8, 
    title: "Quality Sleep & Hormonal Balance", 
    category: "Health", 
    readTime: "5 min", 
    img: art6,
    content: `
Quality sleep is when most of your hormonal production occurs. Poor sleep directly undermines sexual health and performance.

**Sleep & Hormones**

- Testosterone peaks during REM sleep
- Growth hormone releases during deep sleep
- Cortisol (stress hormone) rises with sleep deprivation
- Sleep deprivation reduces nitric oxide production

**Sleep Architecture**

A complete sleep cycle lasts 90 minutes:
- Light sleep (Stage 1-2): 60 minutes
- Deep sleep (Stage 3): 20 minutes
- REM sleep: 10 minutes

Aim for 5-6 complete cycles nightly.

**Optimizing Sleep**

1. Maintain consistent sleep schedule
2. Sleep in a cool (65-68°F), dark room
3. Avoid screens 1-2 hours before bed
4. Limit caffeine after 2 PM
5. Exercise regularly (but not before bed)
6. Reduce stress through relaxation techniques

**Tracking Sleep Quality**

- Time to fall asleep (should be 10-20 minutes)
- Number of awakenings
- Total sleep duration
- Morning alertness

**Professional Help**

If you snore or suspect sleep apnea, seek evaluation. Untreated sleep apnea significantly impacts performance.
    `
  },
  { 
    id: 9, 
    title: "Strength Training & Stamina", 
    category: "Fitness", 
    readTime: "7 min", 
    img: art7,
    content: `
Strength training builds physical confidence, improves endurance, and directly enhances sexual performance through muscle engagement.

**Benefits of Strength Training**

- Increased energy and stamina
- Improved muscle control
- Better body confidence
- Enhanced testosterone production
- Increased blood flow during activity

**Essential Muscle Groups**

1. Pelvic floor muscles - Direct benefits
2. Core muscles - Stability and control
3. Leg muscles - Endurance and power
4. Glutes - Power and endurance
5. Upper body - Overall strength

**Beginner's Routine (3x per week)**

Monday: Lower Body
- Squats: 3 sets x 10-12 reps
- Lunges: 3 sets x 10 each side
- Deadlifts: 3 sets x 8-10 reps

Wednesday: Upper Body
- Push-ups: 3 sets x 10-15 reps
- Rows: 3 sets x 10-12 reps
- Pull-ups or assisted pull-ups: 3 sets x 8-10 reps

Friday: Full Body
- Mix of compound movements with lighter weight

**Progressive Overload**

Gradually increase weight or reps to continue building strength. Avoid plateau by changing variables every 4-6 weeks.

**Recovery**

Allow 48 hours between training the same muscle group.
    `
  },
  { 
    id: 10, 
    title: "Building Intimate Connections", 
    category: "Relationships", 
    readTime: "6 min", 
    img: art8,
    content: `
Strong emotional intimacy forms the foundation for satisfying physical intimacy. Here's how to deepen your connection.

**Emotional Intimacy Components**

1. Vulnerability - Being authentic and open
2. Trust - Feeling safe to be yourself
3. Empathy - Understanding your partner's perspective
4. Attunement - Being aware of your partner's needs

**Daily Connection Practices**

- Spend 10 minutes daily discussing your day
- Make eye contact during conversations
- Hold hands or touch frequently
- Express appreciation daily
- Show interest in your partner's thoughts and feelings

**Deepening Physical Connection**

- Start with non-sexual touch
- Build anticipation through affection
- Explore sensations without pressure
- Communicate about what feels good
- Create rituals around intimacy

**Overcoming Disconnection**

If you've drifted:
1. Schedule dedicated time together
2. Put away distractions (phones, work)
3. Revisit activities you used to enjoy
4. Consider couples therapy if needed
5. Practice patience - reconnection takes time

**Quality Time Ideas**

- Cook a meal together
- Take a walk without devices
- Give each other massages
- Share a bath or shower
- Have deep conversations

**Long-Term Investment**

Intimacy is an ongoing practice. The couples who maintain strong connections prioritize their relationship consistently.
    `
  },
  { 
    id: 11, 
    title: "Managing Stress & Cortisol Levels", 
    category: "Wellness", 
    readTime: "5 min", 
    img: art9,
    content: `
Chronic stress elevates cortisol, which directly suppresses sexual function and reduces performance. Learning stress management is crucial.

**How Stress Affects Performance**

High cortisol levels:
- Reduce blood flow to genital areas
- Suppress testosterone production
- Trigger anxiety responses
- Impair focus and presence
- Decrease libido

**Stress Management Techniques**

1. Deep Breathing - 4-7-8 technique
   - Inhale for 4 counts
   - Hold for 7 counts
   - Exhale for 8 counts

2. Progressive Muscle Relaxation
   - Tense muscle groups for 5 seconds
   - Release and notice the relaxation
   - Work through entire body

3. Mindfulness Meditation
   - 10-20 minutes daily
   - Focus on present moment
   - Allow thoughts to pass without judgment

4. Physical Activity
   - Reduces stress hormones
   - Improves mood through endorphins
   - 30 minutes daily is effective

5. Sleep
   - 7-9 hours nightly
   - Allows cortisol to reset

**Quick Stress Relief (2-5 minutes)**

- Box breathing during anxiety
- Brief walk outside
- Cold water splash on face
- Stretching
- Guided breathing audio

**Identifying Stressors**

Keep a stress journal to identify patterns and triggers. Address what you can control and practice acceptance for what you cannot.
    `
  },
  { 
    id: 12, 
    title: "When to Seek Professional Help", 
    category: "Health", 
    readTime: "5 min", 
    img: art10,
    content: `
While many issues can be addressed through lifestyle changes and self-help, professional guidance is sometimes necessary. Here's when to reach out.

**Signs You Should Seek Help**

**Medical Issues:**
- Persistent erectile difficulties despite lifestyle changes
- Premature ejaculation causing distress
- Pain during or after sexual activity
- Significant decrease in sexual interest
- Hormonal imbalances (fatigue, mood changes)

**Psychological Issues:**
- Severe anxiety or depression
- Trauma affecting intimacy
- Relationship conflicts you can't resolve
- Obsessive thoughts about performance

**When to See Each Professional**

**Primary Care Physician:**
- For initial evaluation
- Medical history and physical exam
- Hormone level testing
- Rule out underlying conditions
- Medication review

**Urologist:**
- Specialized sexual health issues
- Persistent erectile dysfunction
- Premature ejaculation treatment
- Physical examination if needed

**Sex Therapist:**
- Performance anxiety
- Communication issues with partner
- Desire or arousal concerns
- Trauma-related sexual issues

**Psychologist/Psychiatrist:**
- Depression or anxiety
- Mental health support
- Cognitive behavioral therapy
- Medication management if needed

**Finding Professional Help**

- Ask your primary care doctor for referrals
- Check directories like AASECT (sex therapist certification)
- Verify insurance coverage before scheduling
- Many therapists offer telehealth options
- Initial consultations are often short and non-invasive

**What to Expect**

- Confidential and non-judgmental environment
- Thorough history taking
- Discussion of concerns and goals
- Treatment recommendations
- Follow-up monitoring

**Remember**

Seeking help is a sign of strength, not weakness. Many successful men have benefited from professional guidance.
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