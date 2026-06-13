const { GoogleGenerativeAI } = require('@google/generative-ai');
const OpenAI = require('openai');

let genAI = null;
let openai = null;

const getProvider = () => process.env.AI_PROVIDER || 'gemini';

const initAI = () => {
  if (process.env.GEMINI_API_KEY) {
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  }
  if (process.env.OPENAI_API_KEY) {
    openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
};

const generateText = async (prompt, systemPrompt = '') => {
  const provider = getProvider();

  if (provider === 'openai' && openai) {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt || 'You are an expert career coach and placement preparation assistant.' },
        { role: 'user', content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 4096,
    });
    return response.choices[0].message.content;
  }

  if (genAI) {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
    const fullPrompt = systemPrompt ? `${systemPrompt}\n\n${prompt}` : prompt;
    const result = await model.generateContent(fullPrompt);
    return result.response.text();
  }

  throw new Error('No AI provider configured. Set GEMINI_API_KEY or OPENAI_API_KEY.');
};

const generateJSON = async (prompt, systemPrompt = '') => {
  const jsonPrompt = `${prompt}\n\nRespond ONLY with valid JSON. No markdown, no code blocks.`;
  const text = await generateText(jsonPrompt, systemPrompt);
  const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
  return JSON.parse(cleaned);
};

const analyzeResume = async (resumeText, jobDescription = '') => {
  const prompt = `Analyze this resume for ATS compatibility and provide detailed feedback.

Resume:
${resumeText}

${jobDescription ? `Target Job Description:\n${jobDescription}` : ''}

Return JSON with this exact structure:
{
  "atsScore": number (0-100),
  "missingKeywords": string[],
  "formattingIssues": string[],
  "grammarIssues": string[],
  "improvementSuggestions": string[],
  "aiFeedback": string,
  "recruiterPerspective": string,
  "optimizedSuggestions": string[],
  "strengths": string[],
  "weaknesses": string[]
}`;

  return generateJSON(prompt, 'You are an expert ATS resume analyzer and career coach.');
};

const evaluateInterview = async (type, questions, answers) => {
  const prompt = `Evaluate this ${type} mock interview.

Questions and Answers:
${questions.map((q, i) => `Q${i + 1}: ${q}\nA${i + 1}: ${answers[i] || 'No answer provided'}`).join('\n\n')}

Return JSON:
{
  "confidenceScore": number (0-100),
  "communicationScore": number (0-100),
  "technicalScore": number (0-100),
  "overallScore": number (0-100),
  "feedback": string,
  "strengths": string[],
  "weaknesses": string[],
  "improvementRoadmap": string[],
  "detailedAnalysis": string
}`;

  return generateJSON(prompt, 'You are an expert interview evaluator.');
};

const generateStudyPlan = async (userProfile) => {
  const prompt = `Create a personalized study plan for placement preparation.

Profile:
- Skill Level: ${userProfile.skillLevel}
- Target: ${userProfile.placementTarget}
- Available Hours/Day: ${userProfile.availableHours}
- Weak Areas: ${userProfile.weakAreas.join(', ')}
- Strong Areas: ${userProfile.strongAreas?.join(', ') || 'None specified'}

Return JSON:
{
  "dailyPlan": [{ "day": string, "tasks": string[], "duration": string, "focus": string }],
  "weeklyPlan": [{ "week": number, "goals": string[], "topics": string[] }],
  "monthlyPlan": [{ "month": number, "milestones": string[], "targetSkills": string[] }],
  "recommendations": string[]
}`;

  return generateJSON(prompt, 'You are an expert placement preparation strategist.');
};

const chatWithCoach = async (message, history = []) => {
  const context = history.slice(-10).map((h) => `${h.role}: ${h.content}`).join('\n');
  const prompt = `${context ? `Previous conversation:\n${context}\n\n` : ''}User: ${message}`;
  return generateText(prompt, 'You are an AI Career Coach specializing in placement preparation, resume reviews, interview tips, and career guidance. Be helpful, specific, and actionable.');
};

const generateInterviewQuestion = async (type, difficulty, topic = '') => {
  const prompt = `Generate one ${difficulty} ${type} interview question${topic ? ` about ${topic}` : ''}.
Return JSON: { "question": string, "followUp": string, "expectedPoints": string[] }`;
  return generateJSON(prompt, 'You are an expert interviewer.');
};

module.exports = {
  initAI,
  generateText,
  generateJSON,
  analyzeResume,
  evaluateInterview,
  generateStudyPlan,
  chatWithCoach,
  generateInterviewQuestion,
};
