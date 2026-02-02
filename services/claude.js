const Anthropic = require('@anthropic-ai/sdk');

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
});

async function repurposeContent(content, contentType) {
  const prompt = `You are a social media content expert. Take this ${contentType} and repurpose it into multiple social media formats.

Original Content:
${content}

Generate the following formats and return as JSON:

{
  "twitterThread": [
    "Tweet 1 (Hook - max 280 chars, make it attention-grabbing)",
    "Tweet 2-9 (Key insights - max 280 chars each)",
    "Tweet 10 (CTA - max 280 chars)"
  ],
  "linkedinPost": "Professional LinkedIn post (max 1300 chars). Include line breaks for readability. End with engagement question.",
  "instagramCaption": "Instagram caption (max 150 chars engaging hook) + 5 relevant hashtags",
  "youtubeDescription": "YouTube video description (300-500 chars). Include timestamps placeholder and CTA."
}

Guidelines:
- Twitter: Use numbers, bold claims, conversational tone. Thread should tell a story. Generate 8-12 tweets.
- LinkedIn: Professional but personal. Share insights with industry relevance.
- Instagram: Casual, visual language. Hashtags should be relevant and searchable.
- YouTube: SEO-friendly, include timestamps placeholder [00:00], and call-to-action.

Return ONLY valid JSON, no other text.`;

  try {
    const response = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2000,
      messages: [{ role: 'user', content: prompt }]
    });

    const text = response.content[0].text;
    const jsonMatch = text.match(/\{[\s\S]*\}/);

    if (!jsonMatch) {
      throw new Error('No valid JSON in response');
    }

    return JSON.parse(jsonMatch[0]);
  } catch (error) {
    console.error('Claude API Error:', error);
    throw error;
  }
}

module.exports = { repurposeContent };
