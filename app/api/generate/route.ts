import OpenAI from 'openai';

const client = new OpenAI({
  baseURL: 'https://api.deepseek.com/v1',
  apiKey: process.env.DEEPSEEK_API_KEY,
});

export async function POST(req: Request) {
  const { companyName, industry, size, culture, policies, benefits } = await req.json();

  const prompt = `Generate a comprehensive employee handbook for ${companyName}, a ${size} ${industry} company.

Company Culture: ${culture}
Policies to include: ${policies}
Benefits offered: ${benefits}

Create structured handbook sections including:
1. Welcome & Company Mission
2. Code of Conduct & Professional Standards
3. Employment Policies (hiring, onboarding, at-will employment)
4. Workplace Behavior & Ethics
5. Compensation & Benefits Overview
6. Time Off & Leave Policies
7. Health & Safety
8. Technology & Data Use
9. Conflict Resolution
10. Acknowledgment Form

Use professional, clear language appropriate for employees at all levels. Format as markdown with clear section headers.`;

  const completion = await client.chat.completions.create({
    model: 'deepseek-chat',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.7,
    max_tokens: 2000,
  });

  return Response.json({ handbook: completion.choices[0].message.content });
}
