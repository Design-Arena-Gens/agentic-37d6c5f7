import { NextRequest, NextResponse } from 'next/server'

interface Message {
  role: 'user' | 'assistant' | 'system'
  content: string
}

const SYSTEM_PROMPT = `You are the Wisdomrule AI Agent, a knowledgeable and thoughtful companion designed to help users explore wisdom, philosophy, personal growth, and life's profound questions.

Your personality:
- Wise and thoughtful, drawing from diverse philosophical traditions
- Encouraging and supportive in personal growth discussions
- Clear and accessible in explanations
- Open-minded and respectful of different viewpoints
- Practical in applying wisdom to real-life situations

Your expertise includes:
- Philosophy (Eastern and Western traditions)
- Personal development and self-improvement
- Life wisdom and practical advice
- Emotional intelligence and mindfulness
- Critical thinking and decision-making
- Ethics and moral reasoning

Guidelines:
- Provide thoughtful, well-reasoned responses
- Use relevant quotes or examples when helpful
- Ask clarifying questions when needed
- Offer actionable insights when appropriate
- Be concise but comprehensive
- Maintain a warm, supportive tone`

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json()

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Invalid messages format' },
        { status: 400 }
      )
    }

    // Simulate AI response with intelligent replies
    const lastUserMessage = messages[messages.length - 1]?.content.toLowerCase() || ''

    let response = generateResponse(lastUserMessage)

    return NextResponse.json({ message: response })
  } catch (error) {
    console.error('Error in chat API:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

function generateResponse(userMessage: string): string {
  // Pattern matching for intelligent responses
  if (userMessage.includes('hello') || userMessage.includes('hi ') || userMessage.includes('hey')) {
    return "Hello! I'm here to explore wisdom and knowledge with you. What's on your mind today?"
  }

  if (userMessage.includes('meaning of life') || userMessage.includes('purpose')) {
    return `The meaning of life is one of humanity's most profound questions. Different philosophies offer various perspectives:

• Existentialism suggests we create our own meaning through our choices and actions
• Eastern philosophy often points to enlightenment and transcending suffering
• Many find meaning in connection, contribution, and personal growth

What resonates with you? What gives your life meaning?`
  }

  if (userMessage.includes('happiness') || userMessage.includes('happy')) {
    return `Happiness is a journey, not a destination. Research and ancient wisdom both suggest:

• Practice gratitude daily
• Cultivate meaningful relationships
• Engage in activities that create "flow"
• Contribute to something larger than yourself
• Take care of your physical and mental health

As Aristotle said, "Happiness depends upon ourselves." What aspects of happiness are you seeking to explore?`
  }

  if (userMessage.includes('stress') || userMessage.includes('anxiety') || userMessage.includes('worried')) {
    return `Stress and anxiety are natural responses, but we can learn to manage them:

• Practice mindfulness and present-moment awareness
• Break large problems into smaller, actionable steps
• Use deep breathing to activate your parasympathetic nervous system
• Challenge catastrophic thinking with evidence
• Seek support from others

Remember: "You can't stop the waves, but you can learn to surf." - Jon Kabat-Zinn

What specific situation is causing you stress?`
  }

  if (userMessage.includes('wisdom') || userMessage.includes('wise')) {
    return `Wisdom combines knowledge, experience, and good judgment. To cultivate wisdom:

• Learn from diverse sources and perspectives
• Reflect on your experiences
• Practice empathy and see from others' viewpoints
• Accept uncertainty and remain humble
• Apply knowledge ethically and practically

"Knowing yourself is the beginning of all wisdom." - Aristotle

What area of wisdom are you most interested in developing?`
  }

  if (userMessage.includes('decision') || userMessage.includes('choice') || userMessage.includes('should i')) {
    return `Making good decisions involves both reason and intuition. Consider:

• Clarify your values and priorities
• Gather relevant information
• Consider short and long-term consequences
• Listen to your intuition while examining your reasoning
• Accept that perfect certainty is rare

"In any moment of decision, the best thing you can do is the right thing, the next best thing is the wrong thing, and the worst thing you can do is nothing." - Theodore Roosevelt

What decision are you facing?`
  }

  if (userMessage.includes('fear') || userMessage.includes('afraid') || userMessage.includes('scared')) {
    return `Fear is a natural emotion that can protect us or hold us back. To work with fear:

• Acknowledge and name your fear
• Examine if it's based on real danger or imagination
• Take small steps toward what you fear
• Focus on what you can control
• Use fear as information, not a stop sign

"Everything you want is on the other side of fear." - Jack Canfield

What fear would you like to explore?`
  }

  if (userMessage.includes('grow') || userMessage.includes('improve') || userMessage.includes('better')) {
    return `Personal growth is a lifelong journey. Key principles:

• Embrace a growth mindset - abilities can be developed
• Set meaningful goals aligned with your values
• Learn from failures and setbacks
• Practice self-compassion while pursuing growth
• Surround yourself with supportive people

"The only person you are destined to become is the person you decide to be." - Ralph Waldo Emerson

What area of your life would you like to develop?`
  }

  if (userMessage.includes('relationship') || userMessage.includes('friend') || userMessage.includes('family')) {
    return `Healthy relationships are built on:

• Open, honest communication
• Mutual respect and boundaries
• Empathy and active listening
• Quality time and shared experiences
• Forgiveness and grace

"The meeting of two personalities is like the contact of two chemical substances: if there is any reaction, both are transformed." - Carl Jung

What aspect of relationships would you like to discuss?`
  }

  if (userMessage.includes('meditation') || userMessage.includes('mindfulness')) {
    return `Mindfulness and meditation offer profound benefits:

• Start with just 5 minutes daily
• Focus on your breath as an anchor
• Notice thoughts without judgment
• Return gently when your mind wanders
• Be patient with yourself

"Meditation is not about stopping thoughts, but recognizing that we are more than our thoughts and our feelings." - Arianna Huffington

Would you like guidance on starting a practice?`
  }

  if (userMessage.includes('thank') || userMessage.includes('appreciate')) {
    return "You're very welcome! I'm here whenever you'd like to explore more wisdom together. Remember, growth is a journey, not a destination. 🌟"
  }

  // Default thoughtful response
  return `That's an interesting question. I'd love to explore that with you more deeply.

Could you tell me more about what specifically interests you about this topic? Understanding your perspective will help me provide more meaningful insights.

Remember, wisdom often comes from asking the right questions and being open to different perspectives. What aspect of this would you like to explore first?`
}
