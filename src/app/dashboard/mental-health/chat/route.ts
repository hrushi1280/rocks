import { NextRequest, NextResponse } from 'next/server';

// Initialize Gemini AI (you'll need to install @google/generative-ai)
const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    // For now, using a simple response system since Gemini AI might not be available
    // Replace this with actual Gemini AI integration when you have the API key
    
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    
    const prompt = `
      You are a compassionate mental health support assistant for students. 
      A student has shared: "${message}"
      
      Please provide:
      1. A empathetic and understanding response
      2. Gentle, practical suggestions if appropriate
      3. Encouragement to seek professional help if needed
      4. Keep response under 200 words
      5. Maintain a warm, supportive tone
      
      Remember: Do not provide medical diagnoses, just supportive guidance.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ response: text });
    
  } catch (error) {
    console.error('Gemini AI Error:', error);
    
    // Fallback responses if Gemini fails
    const fallbackResponses = [
      "I hear you, and I appreciate you sharing what's on your mind. Remember that it's okay to feel this way, and taking things one step at a time can help.",
      "Thank you for reaching out. What you're experiencing sounds challenging. Consider talking to someone you trust, and remember that professional support is always available.",
      "I'm here to listen. It takes courage to express what you're feeling. Small self-care practices like deep breathing or a short walk can sometimes help clear your mind.",
      "I understand this might be difficult. Remember that your feelings are valid, and seeking support from counselors or trusted adults can make a big difference."
    ];
    
    const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
    
    return NextResponse.json({ 
      response: randomResponse,
      note: "This is a supportive response. For personalized help, please consider speaking with a mental health professional."
    });
  }
}