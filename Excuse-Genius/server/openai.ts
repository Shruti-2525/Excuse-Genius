import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = process.env.OPENAI_API_KEY 
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

interface ExcuseGenerationParams {
  category: string;
  context: string;
  tone: string;
  believability: number;
}

interface GeneratedExcuse {
  excuse: string;
  tips?: string[];
}

export async function generateExcuse(params: ExcuseGenerationParams): Promise<GeneratedExcuse> {
  const { category, context, tone, believability } = params;

  // Fallback for when OpenAI API key is not available
  if (!openai) {
    const fallbackExcuses: Record<string, string[]> = {
      work: [
        "I apologize for the short notice, but I need to handle an urgent personal matter that came up unexpectedly. I'll make sure to catch up on everything as soon as I return.",
        "Unfortunately, I'm dealing with a minor medical situation that requires my immediate attention. I'll keep you updated on my availability.",
        "I have a scheduling conflict with a previously overlooked commitment. I'll ensure to complete any pending tasks remotely if possible.",
      ],
      school: [
        "I'm experiencing some technical difficulties with my computer that I need to resolve before I can continue with my work. I'll submit everything as soon as it's fixed.",
        "I'm not feeling well today and think it's best if I rest to recover quickly. I'll catch up on the material I missed.",
        "A family emergency requires my presence today. I'll coordinate with classmates to get notes and complete any assignments.",
      ],
      social: [
        "Something unexpected came up with my family that I need to take care of. I'm really sorry to miss this, but I hope we can reschedule soon.",
        "I'm feeling under the weather and don't want to risk spreading anything. Rain check?",
        "Work has been overwhelming lately and I need some time to decompress. Can we plan for another time?",
      ],
      family: [
        "I have a work commitment that I wasn't able to reschedule. I'll make it up to everyone soon.",
        "I'm dealing with some personal matters that need my immediate attention. I'll be in touch soon.",
        "Travel complications have come up and I won't be able to make it. I'm really sorry about this.",
      ],
      emergency: [
        "An urgent situation has come up that requires my immediate attention. I'll provide more details when I can.",
        "I'm dealing with an unexpected emergency and need to step away. I'll keep you informed.",
        "Something critical has happened that I need to address right away. I apologize for any inconvenience.",
      ],
    };

    const excuses = fallbackExcuses[category] || fallbackExcuses.work;
    const randomExcuse = excuses[Math.floor(Math.random() * excuses.length)];

    return {
      excuse: randomExcuse,
      tips: ["Deliver with confidence", "Keep it brief and don't over-explain"],
    };
  }

  const believabilityDescription = 
    believability >= 80 ? "highly believable and realistic" :
    believability >= 60 ? "moderately believable" :
    believability >= 40 ? "somewhat creative but still plausible" :
    "creative and unusual";

  const toneInstructions = {
    professional: "Use formal language, be concise and respectful",
    casual: "Use informal, friendly language as if speaking to a friend",
    urgent: "Convey urgency and importance, make it sound time-sensitive",
    apologetic: "Express sincere regret and understanding",
    emotional: "Include emotional appeals and express feelings",
  };

  const prompt = `You are an expert at crafting believable excuses. Generate an excuse based on the following parameters:

Category: ${category}
Situation: ${context}
Tone: ${tone} - ${toneInstructions[tone as keyof typeof toneInstructions] || "Be natural and appropriate"}
Believability Level: ${believabilityDescription}

Requirements:
1. The excuse should be ${believabilityDescription}
2. It should be appropriate for the ${category} context
3. It should sound natural and not overly elaborate
4. Include specific but vague details that add credibility
5. Make it concise - 2-4 sentences maximum

Respond with JSON in this exact format:
{
  "excuse": "The generated excuse text here",
  "tips": ["Optional tip for delivery", "Optional tip for follow-up"]
}`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are a helpful assistant that generates context-aware, believable excuses. Always respond with valid JSON.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 500,
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error("No content in response");
    }

    const result = JSON.parse(content);
    return {
      excuse: result.excuse,
      tips: result.tips,
    };
  } catch (error) {
    console.error("Error generating excuse:", error);
    throw new Error("Failed to generate excuse. Please try again.");
  }
}

export async function generateExcuseVariation(originalExcuse: string, category: string, tone: string): Promise<GeneratedExcuse> {
  // Fallback for when OpenAI API key is not available
  if (!openai) {
    const variations = [
      "A similar situation has come up, but this time it's slightly different. I need to handle it with care and will keep you posted.",
      "Unfortunately, I'm facing a comparable issue that requires my attention. I'll do my best to resolve it quickly.",
      "I find myself in a similar predicament again. I'm working on addressing it and will update you soon.",
    ];
    return {
      excuse: variations[Math.floor(Math.random() * variations.length)],
      tips: ["Vary your delivery each time"],
    };
  }

  const prompt = `The user has used a similar excuse before. Generate a fresh variation that conveys the same general idea but with different wording and details.

Original excuse: "${originalExcuse}"
Category: ${category}
Tone: ${tone}

Requirements:
1. Keep the core reason but change the specific details
2. Use different phrasing and structure
3. Make it sound like a completely new excuse
4. Keep it believable and natural

Respond with JSON in this exact format:
{
  "excuse": "The new variation here",
  "tips": ["Optional tip"]
}`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are a helpful assistant that generates excuse variations. Always respond with valid JSON.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 500,
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error("No content in response");
    }

    const result = JSON.parse(content);
    return {
      excuse: result.excuse,
      tips: result.tips,
    };
  } catch (error) {
    console.error("Error generating excuse variation:", error);
    throw new Error("Failed to generate excuse variation. Please try again.");
  }
}
