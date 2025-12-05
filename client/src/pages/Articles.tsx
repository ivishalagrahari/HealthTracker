import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Clock, BookOpen } from 'lucide-react';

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
Use this as an opportunity to explore other forms of physical intimacy and connection. Many couples find this strengthens their overall relationship.

**Getting Professional Help Together**
Consider couples counseling if communication remains difficult. A professional can provide a safe space and effective tools for both of you.`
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
Studies show that 30 minutes of cardio can improve blood vessel function for up to 24 hours afterward. Daily movement keeps this benefit constant.

**Combining with Strength Training**
Don't neglect resistance training. Muscle mass improves metabolic health and circulation. Aim for 2-3 strength sessions per week alongside cardio.`
  },
  { 
    id: 6, 
    title: "Meditation & Mindfulness for Confidence", 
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
As you develop mindfulness skills, you'll notice increased ability to stay calm under pressure and reduced negative self-talk. This translates directly to greater confidence in all areas of life.

**Recommended Practice Schedule:**
- Morning: 10-minute seated meditation
- Midday: 2-minute breathing break
- Evening: 5-minute body scan before bed`
  },
  { 
    id: 7, 
    title: "Hydration & Vascular Health", 
    category: "Nutrition", 
    readTime: "4 min",
    content: `Proper hydration is fundamental to vascular health and optimal blood flow. Water makes up a significant portion of your blood volume and affects its viscosity.

**How Dehydration Affects You:**
Even mild dehydration (2% body weight loss) can impair blood flow and physical performance. Chronic under-hydration stresses your cardiovascular system.

**The Blood Flow Connection**
Well-hydrated blood flows more easily through vessels. Dehydrated blood becomes thicker, making your heart work harder and reducing circulation to extremities.

**Daily Hydration Guidelines:**

**General Rule**
Aim for half your body weight in ounces daily. For a 180-pound person, that's about 90 ounces (2.7 liters).

**Factors That Increase Needs:**
- Exercise and sweating
- Hot weather
- High altitude
- Caffeine and alcohol consumption
- High-protein diets

**Best Hydration Practices:**

**1. Start Your Day with Water**
Drink 16 oz upon waking to rehydrate after sleep and jumpstart your metabolism.

**2. Consistent Intake**
Spread water consumption throughout the day rather than chugging large amounts at once.

**3. Eat Your Water**
Water-rich foods (cucumbers, watermelon, oranges) contribute to hydration while providing nutrients.

**4. Monitor Your Output**
Pale yellow urine indicates good hydration. Dark yellow means you need more fluids.

**5. Pre-Exercise Hydration**
Drink 16-20 oz of water 2-3 hours before exercise for optimal performance.

**Beyond Plain Water:**
- Herbal teas count toward hydration
- Coconut water provides electrolytes
- Limit sugary drinks and excessive caffeine
- Alcohol is dehydrating—match each drink with water

**Creating a Hydration Habit:**
Keep a water bottle visible as a constant reminder. Set phone reminders if needed until the habit becomes automatic.`
  },
  { 
    id: 8, 
    title: "Quality Sleep & Hormonal Balance", 
    category: "Health", 
    readTime: "5 min",
    content: `Quality sleep is when most of your hormonal production occurs. Optimizing your sleep environment and habits can significantly impact your overall health.

**The Hormonal Symphony**
During sleep, your body orchestrates a complex dance of hormones. Growth hormone peaks during deep sleep, testosterone production occurs primarily at night, and cortisol levels reset.

**Impact of Poor Sleep:**
- Reduced testosterone production
- Elevated cortisol (stress hormone)
- Impaired insulin sensitivity
- Decreased growth hormone
- Weakened immune function

**Creating the Perfect Sleep Environment:**

**Temperature**
Keep your bedroom between 65-68°F (18-20°C). Your body needs to cool down to initiate sleep.

**Darkness**
Any light exposure can disrupt melatonin production. Use blackout curtains and eliminate LED lights from devices.

**Sound**
Consistent ambient noise (white noise, fan) can improve sleep quality by masking disruptive sounds.

**Air Quality**
Good ventilation and possibly an air purifier can improve breathing and sleep quality.

**Pre-Sleep Routine:**

**1. Wind Down Period**
Start relaxing activities 1-2 hours before bed. Dim lights and avoid stimulating content.

**2. Consistent Timing**
Your body's clock thrives on consistency. Aim for the same bedtime and wake time daily.

**3. Limit Evening Fluids**
Reduce liquids 2-3 hours before bed to minimize nighttime bathroom trips.

**4. Relaxation Techniques**
Progressive muscle relaxation, deep breathing, or gentle stretching can prepare your body for sleep.

**Sleep Tracking**
Consider tracking your sleep to identify patterns and areas for improvement. Many apps and devices can provide helpful insights.`
  },
  { 
    id: 9, 
    title: "Strength Training & Stamina", 
    category: "Fitness", 
    readTime: "7 min",
    content: `Strength training builds not just muscle, but confidence, stamina, and hormonal health. Here's how to incorporate it effectively into your routine.

**Benefits Beyond Muscle:**
- Increased testosterone production
- Better insulin sensitivity
- Improved bone density
- Enhanced metabolic rate
- Greater physical confidence
- Reduced anxiety and depression

**Key Exercises for Men's Health:**

**1. Squats**
The king of exercises. Squats work your largest muscle groups and trigger significant hormonal response.

**2. Deadlifts**
Builds total body strength and promotes healthy testosterone levels through compound movement.

**3. Hip Thrusts**
Directly targets glutes and pelvic muscles, improving hip drive and blood flow to the pelvic region.

**4. Rows and Pull-ups**
Build a strong back, improve posture, and balance out pushing movements.

**5. Core Work**
A strong core improves stability, posture, and overall physical capability.

**Training Guidelines:**

**Frequency**
Train 3-4 days per week with rest days between sessions for recovery.

**Sets and Reps**
For strength and hormonal benefit: 3-4 sets of 6-12 reps per exercise.

**Progressive Overload**
Gradually increase weight or reps to continue making progress.

**Form First**
Never sacrifice form for heavier weight. Poor form leads to injury and reduces effectiveness.

**Sample Weekly Split:**
- Day 1: Lower body (squats, hip thrusts, leg curls)
- Day 2: Rest or light cardio
- Day 3: Upper body (rows, presses, core)
- Day 4: Rest
- Day 5: Full body (deadlifts, squats, rows)
- Days 6-7: Active recovery

**The Hormonal Response**
Compound exercises that use large muscle groups (squats, deadlifts) trigger the greatest testosterone response. Include these in every training week.`
  },
  { 
    id: 10, 
    title: "Building Intimate Connections", 
    category: "Relationships", 
    readTime: "6 min",
    content: `Strong emotional intimacy forms the foundation for physical connection. Building and maintaining intimate connections requires intentional effort and presence.

**The Intimacy Spectrum**
Intimacy isn't just physical—it encompasses emotional, intellectual, and spiritual connection. Strengthening all dimensions creates a more fulfilling relationship.

**Emotional Intimacy:**

**Active Listening**
Give your full attention when your partner speaks. Put away phones, make eye contact, and show genuine interest.

**Vulnerability**
Share your fears, dreams, and struggles. Vulnerability builds trust and deepens connection.

**Appreciation**
Regularly express gratitude for your partner. Specific appreciation ("I love how you..." ) is more impactful than generic thanks.

**Physical Intimacy Beyond Intercourse:**

**Touch Throughout the Day**
Small touches—holding hands, a hand on the back, a hug—maintain physical connection and release oxytocin.

**Massage**
Taking turns giving massage builds physical intimacy without performance pressure.

**Cuddling**
Extended physical closeness without agenda builds security and connection.

**Creating Connection Time:**

**Date Nights**
Regular dedicated time together maintains relationship priority amidst busy lives.

**Shared Activities**
Find hobbies or interests you both enjoy and do them together.

**Unplugged Time**
Spend time without phones or screens, fully present with each other.

**Navigating Challenges Together:**
When facing health or relationship challenges, frame them as "us versus the problem" rather than allowing issues to create division. You're on the same team.

**Rekindling Connection:**
If intimacy has waned, start small. Hold hands more often. Have longer conversations. Build physical touch gradually. Connection often returns incrementally.`
  },
  { 
    id: 11, 
    title: "Managing Stress & Cortisol Levels", 
    category: "Wellness", 
    readTime: "5 min",
    content: `Chronic stress elevates cortisol, which negatively impacts nearly every aspect of your health, including hormonal balance and vascular function.

**Understanding Cortisol**
Cortisol is your body's primary stress hormone. In short bursts, it's helpful—providing energy and focus. Chronically elevated, it wreaks havoc on your health.

**Effects of Chronic Stress:**
- Suppressed testosterone production
- Impaired blood vessel function
- Increased blood pressure
- Weight gain (especially abdominal)
- Poor sleep quality
- Reduced immune function

**Effective Stress Management:**

**1. Exercise**
Physical activity is one of the most effective cortisol-reducers. Even a 20-minute walk can significantly lower stress hormones.

**2. Deep Breathing**
Slow, deep breathing activates your parasympathetic nervous system, countering the stress response within minutes.

**3. Sleep Prioritization**
Adequate sleep helps regulate cortisol. Poor sleep increases stress hormones and reduces your ability to cope.

**4. Social Connection**
Time with supportive friends and family triggers oxytocin release, which counters cortisol.

**5. Limit Caffeine**
While moderate caffeine is fine, excessive consumption increases cortisol production.

**6. Mindfulness Practice**
Regular meditation reduces baseline cortisol levels and improves stress resilience.

**Quick Stress Relievers:**
- 5 deep breaths (inhale 4 counts, exhale 6)
- 2-minute walk outside
- Progressive muscle relaxation
- Listen to calming music
- Pet an animal
- Laugh (even forced laughter helps)

**Building Long-term Resilience:**
Stress management isn't about eliminating stress—that's impossible. It's about building resilience through consistent healthy habits, so stress affects you less and you recover faster.

**When to Seek Help:**
If stress feels overwhelming or persistent, consider speaking with a mental health professional. Therapy can provide tools for managing chronic stress effectively.`
  },
  { 
    id: 12, 
    title: "When to Seek Professional Help", 
    category: "Health", 
    readTime: "5 min",
    content: `While many issues can be addressed through lifestyle changes, some situations benefit from or require professional medical attention. Knowing when to seek help is important.

**Signs to See a Doctor:**

**Persistent Symptoms**
If issues persist despite lifestyle improvements for 2-3 months, it's time to consult a healthcare provider.

**Sudden Changes**
Any sudden, unexplained changes warrant medical evaluation to rule out underlying conditions.

**Associated Symptoms**
Symptoms accompanied by pain, numbness, or other concerning signs should be evaluated promptly.

**Underlying Conditions**
If you have diabetes, heart disease, or other chronic conditions, professional guidance is especially important.

**Types of Healthcare Providers:**

**Primary Care Physician**
Your first point of contact. They can assess your situation and refer to specialists if needed.

**Urologist**
Specialists in the male reproductive and urinary systems. They have specific expertise in men's health issues.

**Endocrinologist**
Hormone specialists who can evaluate and treat hormonal imbalances.

**Sex Therapist**
Specially trained therapists who address psychological aspects of sexual health.

**What to Expect:**

**Initial Consultation**
Be prepared to discuss your symptoms, medical history, lifestyle, and any medications you take.

**Possible Tests**
Blood work to check hormone levels and other markers may be ordered. Physical examination is often part of the assessment.

**Treatment Options**
Depending on findings, treatment might include lifestyle modifications, therapy, medication, or a combination.

**Preparing for Your Appointment:**

**Be Honest**
Provide complete, honest information. Doctors have heard it all and are there to help, not judge.

**Bring Information**
Note your symptoms, when they started, what makes them better or worse, and any treatments you've tried.

**Ask Questions**
Write down questions beforehand so you don't forget them during the appointment.

**Remember:**
Seeking help is a sign of strength, not weakness. Healthcare providers are trained professionals who want to help you feel your best. Early intervention often leads to better outcomes.`
  },
];

export default function Articles() {
  const [activeArticle, setActiveArticle] = useState<number | null>(null);
  const currentArticle = ARTICLES.find(a => a.id === activeArticle);

  if (activeArticle && currentArticle) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] pb-24">
        <div className="sticky top-0 z-20 bg-[#0A1A2F]/95 backdrop-blur-sm border-b border-white/10">
          <div className="p-4 flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setActiveArticle(null)}
              className="text-white hover:bg-white/10"
              data-testid="button-back-article"
            >
              <ChevronLeft />
            </Button>
            <span className="text-sm text-[#B0C4DE] truncate">{currentArticle.category}</span>
          </div>
        </div>

        <div className="px-6 py-8">
          <div className="mb-6">
            <span className="inline-block px-3 py-1 bg-[#1A66FF] text-white text-xs font-bold rounded-full mb-4">
              {currentArticle.category}
            </span>
            
            <h1 className="text-2xl font-bold text-white mb-4 leading-tight">{currentArticle.title}</h1>
            
            <div className="flex items-center gap-4 text-sm text-[#B0C4DE]">
              <span className="flex items-center gap-1">
                <Clock size={14} />
                {currentArticle.readTime} read
              </span>
              <span className="flex items-center gap-1">
                <BookOpen size={14} />
                Expert Guide
              </span>
            </div>
          </div>

          <div className="prose prose-invert prose-sm max-w-none">
            {currentArticle.content.split('\n\n').map((paragraph, idx) => {
              if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                return (
                  <h3 key={idx} className="text-lg font-bold text-[#F2B43B] mt-6 mb-3">
                    {paragraph.replace(/\*\*/g, '')}
                  </h3>
                );
              }
              if (paragraph.startsWith('**')) {
                const parts = paragraph.split('**');
                return (
                  <p key={idx} className="text-gray-300 mb-4 leading-relaxed">
                    {parts.map((part, i) => 
                      i % 2 === 1 ? <strong key={i} className="text-white">{part}</strong> : part
                    )}
                  </p>
                );
              }
              if (paragraph.startsWith('- ')) {
                const items = paragraph.split('\n');
                return (
                  <ul key={idx} className="list-disc list-inside text-gray-300 mb-4 space-y-1">
                    {items.map((item, i) => (
                      <li key={i}>{item.replace('- ', '')}</li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={idx} className="text-gray-300 mb-4 leading-relaxed">{paragraph}</p>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] pb-24 pt-6 px-6">
      <h1 className="text-3xl font-bold text-white mb-2">Learn</h1>
      <p className="text-[#B0C4DE] mb-6">Expert articles to help you on your journey</p>

      <div className="space-y-4">
        {ARTICLES.map((article) => (
          <Card 
            key={article.id}
            className="overflow-hidden bg-white/5 border-white/10 hover:bg-white/10 hover:border-[#1A66FF]/30 transition-all cursor-pointer"
            onClick={() => setActiveArticle(article.id)}
            data-testid={`card-article-${article.id}`}
          >
            <div className="p-4">
              <span className="text-[10px] font-bold text-[#1A66FF] uppercase tracking-wide mb-2 block">
                {article.category}
              </span>
              <h3 className="font-bold text-white text-base leading-tight mb-2">{article.title}</h3>
              <span className="text-xs text-[#B0C4DE] flex items-center gap-1">
                <Clock size={12} />
                {article.readTime} read
              </span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
