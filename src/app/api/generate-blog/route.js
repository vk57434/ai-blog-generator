import OpenAI from "openai";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { keyword } = await req.json();

    if (!keyword) {
      return NextResponse.json(
        { error: "Keyword is required" },
        { status: 400 }
      );
    }

    if (!process.env.OPENROUTER_API_KEY) {
      return NextResponse.json(
        { error: "OPENROUTER_API_KEY is not configured" },
        { status: 500 }
      );
    }

    // Initialize OpenRouter client (OpenRouter is compatible with OpenAI SDK)
    // Using OpenAI SDK with OpenRouter's API endpoint
    const client = new OpenAI({
      baseURL: "https://openrouter.ai/api/v1",
      apiKey: process.env.OPENROUTER_API_KEY,
      defaultHeaders: {
        "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000", // Optional for analytics
        "X-Title": "AI Blog Generator", // Optional for analytics
      },
    });

    // Generate blog using OpenRouter
    // You can use any model available on OpenRouter (openai/gpt-3.5-turbo, anthropic/claude-3-haiku, etc.)
    const response = await client.chat.completions.create({
      model: "openai/gpt-3.5-turbo", // You can change this to any model on OpenRouter
      messages: [
        {
          role: "system",
          content: "You are an expert SEO blog writer. Write detailed, well-structured, and engaging blog posts that are SEO optimized.",
        },
        {
          role: "user",
          content: `Write a detailed, well-structured, and engaging blog post on the topic: ${keyword}. 

The blog should:
- Be comprehensive and informative
- Have proper headings and subheadings
- Be SEO optimized
- Be engaging and easy to read
- Include relevant information and insights
- Be at least 800-1000 words

Write the blog post now:`,
        },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const blog = response.choices[0]?.message?.content;

    if (!blog) {
      return NextResponse.json(
        { error: "Failed to generate blog content. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      blog: blog,
    });
  } catch (error) {
    console.error("OPENROUTER API ERROR:", error);
    
    // Extract more detailed error information
    let errorMessage = "Failed to generate blog. Please check your API key and try again.";
    
    if (error.message) {
      errorMessage = error.message;
    }
    
    // Check if it's an API key error
    if (error.message && (error.message.includes("401") || error.message.includes("API key") || error.message.includes("Unauthorized") || error.message.includes("Incorrect API key"))) {
      errorMessage = "Invalid API key. Please check your OPENROUTER_API_KEY in environment variables.";
    }
    
    // Check for rate limit errors
    if (error.message && error.message.includes("rate limit")) {
      errorMessage = "Rate limit exceeded. Please try again in a moment.";
    }
    
    // Check for quota errors
    if (error.message && (error.message.includes("quota") || error.message.includes("billing") || error.message.includes("insufficient credits"))) {
      errorMessage = "Insufficient credits or quota exceeded. Please check your OpenRouter account balance and usage limits.";
    }
    
    // Check for model errors
    if (error.message && error.message.includes("model")) {
      errorMessage = "Model not available or invalid. Please check the model name or try a different model.";
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
