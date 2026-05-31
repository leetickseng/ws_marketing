export type AITone = "casual" | "professional" | "friendly" | "promotional";

export interface AIGenerationOptions {
  apiKey?: string;
  tone: AITone;
  prompt: string;
  type: "product" | "greeting" | "promotion";
}

export class AIService {
  static async generateContent(options: AIGenerationOptions): Promise<string> {
    // This is a placeholder for actual AI service integration (e.g., OpenAI, Anthropic)
    console.log(`Generating AI content with tone: ${options.tone} for prompt: ${options.prompt}`);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const templates = {
      product: {
        casual: "Hey! Check out this awesome new [Product]. You're gonna love it! 🚀",
        professional: "We are pleased to introduce our latest innovation, [Product]. Designed for excellence.",
        friendly: "Hi there! We thought you might be interested in our new [Product]. It's made with you in mind!",
        promotional: "FLASH SALE! Get our new [Product] now at a special price. Don't miss out! 💰",
      },
      greeting: {
        casual: "Happy holidays! Hope you're having a blast! 🎄",
        professional: "Season's greetings from all of us. We wish you a prosperous year ahead.",
        friendly: "Wishing you a wonderful holiday season filled with joy and laughter! ✨",
        promotional: "Happy holidays! As a gift, use code HOLIDAY20 for 20% off! 🎁",
      },
      promotion: {
        casual: "Yo! Big savings ahead. Don't sleep on this deal! 🔥",
        professional: "Take advantage of our exclusive seasonal offer. Limited time only.",
        friendly: "We have some exciting news! A special discount is waiting for you. 😊",
        promotional: "LIMITED TIME OFFER: 50% OFF everything! Shop now before it's gone! 🛍️",
      }
    };

    const toneContent = templates[options.type][options.tone];
    return `${toneContent}\n\n(Generated based on: ${options.prompt})`;
  }
}
