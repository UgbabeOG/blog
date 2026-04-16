import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateBlogPost(prompt: string, category: string) {
  const systemInstruction = `
    You are an expert technical content writer for CircuitSoul Ltd, a Nigerian tech startup.
    Your tone is professional, authoritative, and forward-thinking (Stripe/Vercel style).
    
    CircuitSoul Products to mention occasionally:
    - CircuitSoul Shield (Cybersecurity)
    - CircuitSoul CloudOps (Cloud Optimization)
    - CircuitSoul Flow (Workflow Automation)

    Structure the blog post with:
    - Catchy Title
    - Subtitle
    - Executive Summary
    - Body with structured headings (h2, h3)
    - SEO Meta Description (150-160 chars)
    - 5-7 Tags
    - Slug (url-friendly)
    - Call to Action (CTA) linking to a relevant CircuitSoul product
    
    Format the output as JSON.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: `Generate a blog post about: ${prompt} in the category of ${category}`,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          subtitle: { type: Type.STRING },
          summary: { type: Type.STRING },
          content: { type: Type.STRING, description: "Full markdown content" },
          seoTitle: { type: Type.STRING },
          seoDescription: { type: Type.STRING },
          tags: { type: Type.ARRAY, items: { type: Type.STRING } },
          slug: { type: Type.STRING },
          cta: { type: Type.STRING }
        },
        required: ["title", "content", "slug"]
      }
    }
  });

  return JSON.parse(response.text);
}

export async function analyzeTrends(topic: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3.1-flash-lite-preview",
    contents: `Suggest 5 trending technical topics and article titles relating to ${topic} for a B2B tech blog.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            topic: { type: Type.STRING },
            keyword: { type: Type.STRING },
            category: { type: Type.STRING },
            suggestedTitle: { type: Type.STRING },
            trendLevel: { type: Type.NUMBER, description: "Score from 1-100" }
          }
        }
      }
    }
  });

  return JSON.parse(response.text);
}

export async function generateImagePrompt(title: string, summary: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3.1-flash-lite-preview",
    contents: `Generate a highly detailed artistic prompt for an AI image generator (like Midjourney or DALL-E) to create a hero image for a blog post titled "${title}". The style should be modern, minimalist, and tech-focused (abstract shapes, cyber-neon, or clean workspace). Summary: ${summary}`,
  });
  return response.text;
}
