import { UserInput, BrandPlaybook, Style, ContentPillar, BrandVoice, Roast } from './types';

export function generateBrandPlaybook(input: UserInput): BrandPlaybook {
  const skillsArray = input.skills.split(',').map((s) => s.trim()).filter(Boolean);
  const primarySkill = skillsArray[0] || 'your expertise';

  return {
    positioning: generatePositioning(input, primarySkill),
    contentStrategy: generateContentStrategy(input, skillsArray),
    postIdeas: generatePostIdeas(input, primarySkill),
    brandVoice: generateBrandVoice(input),
    roast: generateRoast(input),
  };
}

function generatePositioning(input: UserInput, primarySkill: string): string {
  const { role, audience, style } = input;
  
  if (style === 'Bold') {
    return `No-BS ${role} arming ${audience} with ${primarySkill} to win.`;
  }
  if (style === 'Founder') {
    return `Building the future of ${primarySkill} for ${audience} as a ${role}.`;
  }
  if (style === 'Minimal') {
    return `${role}. Helping ${audience} via ${primarySkill}.`;
  }
  // Analytical
  return `Data-driven ${role} helping ${audience} achieve predictable outcomes using ${primarySkill}.`;
}

function generateContentStrategy(input: UserInput, skills: string[]): ContentPillar[] {
  const { style, role } = input;
  const pillars: ContentPillar[] = [];

  const topSkill = skills[0] || 'Industry Insights';
  const midSkill = skills[1] || 'Tactical Breakdowns';
  const softSkill = skills[2] || 'Mindset';

  // Pillar 1: Authority
  pillars.push({
    topic: `Mastering ${topSkill}`,
    angle: style === 'Bold' ? 'Contrarian takes on standard practices' : 'Deep-dive tutorials and frameworks',
    exampleIdea: style === 'Bold' ? `Why your approach to ${topSkill} is costing you revenue.` : `A step-by-step framework to implement ${topSkill}.`
  });

  // Pillar 2: Actionable
  pillars.push({
    topic: `Tactics for ${midSkill}`,
    angle: 'Actionable tips and how-tos',
    exampleIdea: `My exact workflow for ${midSkill} that saves 10 hours a week.`
  });

  // Pillar 3: Personal/Journey
  pillars.push({
    topic: `Life as a ${role}`,
    angle: style === 'Founder' ? 'Building in public, sharing metrics' : 'Lessons learned on the job',
    exampleIdea: style === 'Founder' ? `How I scaled my ${role} consultancy to $10k MRR.` : `3 mistakes I made early in my career as a ${role}.`
  });
  
  // Pillar 4: Ecosystem
  pillars.push({
    topic: `Future of ${topSkill}`,
    angle: 'Trend analysis and predictions',
    exampleIdea: `Why ${topSkill} won't exist in 5 years (and what replaces it).`
  });

  // Pillar 5: Mindset 
  pillars.push({
    topic: `${softSkill} & Performance`,
    angle: 'Mental models and productivity',
    exampleIdea: `The one habit that separates top 1% ${role}s from the rest.`
  });

  return pillars;
}

function generatePostIdeas(input: UserInput, primarySkill: string): string[] {
  const { role, audience, style } = input;
  
  if (style === 'Bold') {
    return [
      `Hook: Stop doing ${primarySkill} like everyone else. Insight: Unpopular opinion here. Takeaway: Do this instead.`,
      `Hook: Most ${audience} are doing it wrong. Insight: The real secret is focusing on fundamentals. Takeaway: Start optimizing your daily output.`,
      `Hook: I spent 5 years as a ${role}. Insight: 90% of your time is wasted on low-leverage tasks. Takeaway: Automate. Delegate. Eliminate.`,
      `Hook: What if everything you knew about ${primarySkill} was a lie? Insight: The counter-intuitive approach works better. Takeaway: Try the inverse strategy.`,
      `Hook: They told you to play it safe. Insight: Safe is the new risky. Takeaway: Make bolder bets today.`
    ];
  }

  // Default / other styles
  return [
    `Hook: How I approach ${primarySkill} as a ${role}. Insight: It's not about the tools, it's about the process. Takeaway: Build systems, not just goals.`,
    `Hook: 3 resources every ${audience} should know. Insight: Discovering these changed my trajectory. Takeaway: Bookmark these tools.`,
    `Hook: A common mistake I see with ${primarySkill}. Insight: Overcomplicating the basics leads to burnout. Takeaway: Simplify your approach.`,
    `Hook: The ultimate guide for ${audience} aiming to level up. Insight: Consistent micro-actions compound. Takeaway: Start small today.`,
    `Hook: A day in the life of a ${role}. Insight: The unglamorous reality of the grind. Takeaway: Consistency over intensity.`
  ];
}

function generateBrandVoice(input: UserInput): BrandVoice {
  const { style, role } = input;

  if (style === 'Bold') {
    return {
      tone: 'Sharp, confident, slightly aggressive',
      rules: ['Short, punchy sentences', 'Contrarian hooks', 'No jargon or fluff', 'Use polarizing statements']
    };
  }
  if (style === 'Founder') {
    return {
      tone: 'Visionary, transparent, inspiring',
      rules: ['Share numbers and metrics', 'Focus on the "why"', 'Admit failures quickly', 'Inspire action']
    };
  }
  if (style === 'Minimal') {
    return {
      tone: 'Restrained, exact, calm',
      rules: ['One sentence per line', 'Zero exclamation marks', 'Let the facts speak', 'Focus on elegance']
    };
  }
  // Analytical
  return {
    tone: 'Logical, data-backed, objective',
    rules: ['Use statistics', 'Explain the mechanics', 'Step-by-step logic', 'Avoid emotional language']
  };
}

function generateRoast(input: UserInput): Roast {
  const { style, role, audience } = input;

  // Adaptive roast
  if (style === 'Minimal') {
    return {
      critique: `Your brand feels a bit too quiet. Minimal doesn't mean invisible. Right now, it sounds like every other generic ${role}.`,
      suggestion: `Add slightly more friction. Introduce an opinion that ${audience} cares about, even if told in 5 words.`
    };
  }
  if (style === 'Bold') {
    return {
      critique: `You sound like an angry Twitter bro. Bold is good, but without substance, you're just yelling at ${audience} for no reason.`,
      suggestion: `Back up the bold claims with actual numbers or extremely specific insights about being a ${role}.`
    };
  }
  if (style === 'Founder') {
    return {
      critique: `Too much focus on yourself. Building in public is great, but ${audience} only cares regarding what's in it for them.`,
      suggestion: `Reframe your journey so the reader is the hero, not you. Make your startup's lessons tactical for others.`
    };
  }
  
  // Analytical
  return {
    critique: `It reads like a whitepaper. You are a ${role}, not a textbook. ${audience} will fall asleep before the hook ends.`,
    suggestion: `Lead with the outcome, not the process. Introduce a startling stat, then back it up with your mechanics.`
  };
}
