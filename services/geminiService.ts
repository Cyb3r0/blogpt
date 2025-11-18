import { GoogleGenAI, Type, Schema } from "@google/genai";
import { BlogPost, Tone, Length } from "../types";

const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.error("API_KEY is missing from environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy-key-for-types' });

const blogPostSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: "A catchy, SEO-optimized title for the blog post in Arabic.",
    },
    contentHtml: {
      type: Type.STRING,
      description: "The full blog post content formatted as semantic HTML (using <h2>, <h3>, <p>, <ul>, <li>, <strong>). Do not include <html>, <head>, or <body> tags, just the inner content body suitable for Blogger editor.",
    },
    seoDescription: {
      type: Type.STRING,
      description: "A concise meta description (approx 150 characters) for search engines in Arabic.",
    },
    tags: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of 5-8 relevant tags/labels for Blogger.",
    },
    suggestedImagePrompt: {
      type: Type.STRING,
      description: "A detailed prompt in English to generate a relevant thumbnail image for this post.",
    },
  },
  required: ["title", "contentHtml", "seoDescription", "tags", "suggestedImagePrompt"],
};

export const generateBlogPost = async (
  topic: string,
  tone: Tone,
  length: Length
): Promise<BlogPost> => {
  try {
    const prompt = `
      You are an expert professional blogger and SEO specialist for the Arabic market.
      Create a high-quality blog post for Blogger about the following topic: "${topic}".
      
      Requirements:
      1. Language: Arabic (Modern Standard Arabic).
      2. Tone: ${tone}.
      3. Approximate Length: ${length}.
      4. Format: The content must be well-structured HTML. Use proper headings (h2, h3), paragraphs, and bullet points. Make key phrases bold for readability.
      5. SEO: Optimize the title and content for search engines based on the topic.
      
      Return the result strictly as a JSON object matching the defined schema.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: blogPostSchema,
        temperature: 0.7,
      },
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("No content generated from Gemini.");
    }

    const data = JSON.parse(responseText) as BlogPost;
    return data;

  } catch (error) {
    console.error("Error generating blog post:", error);
    throw error;
  }
};