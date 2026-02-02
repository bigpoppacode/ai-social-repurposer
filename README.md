# AI Social Media Content Repurposer

Transform long-form content (blog posts, video transcripts, articles) into platform-optimized social media content using Claude AI. Generate content for multiple platforms with one click.

![AI Social Media Repurposer](screenshots/app-screenshot.png)

## Features

- **Multi-Platform Output**: AI generates optimized content for 4 platforms:
  - **Twitter/X Thread** - 8-12 engaging tweets with hooks, insights, and CTAs
  - **LinkedIn Post** - Professional 1,300-character post with formatting
  - **Instagram Caption** - 150-character hook + 2,200-character caption + 5 hashtags
  - **YouTube Description** - SEO-friendly description with timestamps placeholder
- **Content Type Awareness**: Adjusts tone and style based on input type
- **Character Limits**: Automatically respects each platform's constraints
- **Copy-to-Clipboard**: One-click copy for each platform
- **Generation History**: Save and revisit previous repurposed content
- **Mobile-Responsive**: Use on any device

## Installation

```bash
cd ai-social-repurposer
npm install
```

> **Note:** The setup script runs automatically after `npm install` to create required directories (`data/`) and initialize data files.

## Configuration

### Getting Your Claude API Key

This application uses Anthropic's Claude AI. You'll need an API key:

1. Go to [console.anthropic.com](https://console.anthropic.com/)
2. Create an account or sign in
3. Navigate to **API Keys** in the dashboard
4. Click **Create Key**
5. Copy the key (it starts with `sk-ant-`)

### Environment Setup

Copy the example environment file and add your API key:

```bash
cp .env.example .env
```

Then edit `.env` with your actual API key:

```env
ANTHROPIC_API_KEY=sk-ant-your-actual-api-key-here
PORT=8324
```

## Usage

Start the server:

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

Open http://localhost:8324 in your browser.

## How It Works

1. **Paste Content**: Input your blog post, article, or video transcript (up to 10,000 characters)
2. **Select Type**: Choose the content type for optimal context
3. **Generate**: AI creates platform-specific variations
4. **Copy & Post**: One-click copy to clipboard for each platform
5. **Track History**: View previous generations in the history page

## Supported Content Types

| Type | Best For | Example |
|------|----------|---------|
| Blog Post | Written articles, tutorials | "10 Tips for Better Productivity" |
| Video Transcript | YouTube videos, webinars | Transcribed video content |
| Podcast Notes | Audio show summaries | Episode key points |
| Article | News, opinion pieces | Industry analysis |
| Newsletter | Email content | Weekly updates |
| Case Study | Success stories | Client results |

## Example Output

**Input**: 2,000-word blog post about productivity tips...

**Twitter Thread Output**:
```
🧵 I spent 10 years optimizing my productivity. Here are the 8 strategies that actually work (and 5 popular ones that don't):

1/ The 2-minute rule changed everything.

If a task takes less than 2 minutes, do it immediately. Your brain spends more energy tracking it than completing it.

I cleared my entire task backlog using this one principle.

2/ Time blocking > To-do lists

...

8/ The most productive people don't manage time. They manage energy.

Schedule your hardest work when you're at peak energy. For most people, that's 2-4 hours after waking.

🔁 Retweet if this was helpful
📌 Save for later
```

**LinkedIn Output**:
```
After 10 years of testing productivity systems, I've learned that most advice is wrong.

The 2-minute rule? Game-changer.
Time blocking? Essential.
Multitasking? A myth.

Here's what actually works...

[Full 1,300-character professional post]

#Productivity #TimeManagement #Leadership
```

## API Endpoints

### POST /api/content/repurpose
Generate repurposed content for all platforms.

**Request Body**:
```json
{
  "content": "Your long-form content here...",
  "contentType": "blog post"
}
```

**Response**:
```json
{
  "success": true,
  "id": "rep_123",
  "repurposed": {
    "twitter": {
      "thread": [
        "🧵 I spent 10 years optimizing...",
        "1/ The 2-minute rule changed everything...",
        "2/ Time blocking > To-do lists..."
      ],
      "tweetCount": 10
    },
    "linkedin": {
      "post": "After 10 years of testing productivity systems...",
      "characterCount": 1287
    },
    "instagram": {
      "hook": "The productivity hack that 10x'd my output 🚀",
      "caption": "Most productivity advice is completely wrong...",
      "hashtags": ["#Productivity", "#Mindset", "#Success", "#Motivation", "#GrowthMindset"]
    },
    "youtube": {
      "description": "In this video, I share the 8 productivity strategies...",
      "tags": ["productivity", "time management", "efficiency"]
    }
  }
}
```

### GET /api/content/history
Get generation history.

**Response**:
```json
{
  "success": true,
  "items": [
    {
      "id": "rep_123",
      "contentType": "blog post",
      "originalLength": 2500,
      "platforms": ["twitter", "linkedin", "instagram", "youtube"],
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### DELETE /api/content/:id
Delete a history item.

## Platform Specifications

| Platform | Format | Constraints |
|----------|--------|-------------|
| Twitter/X | Thread | 280 chars/tweet, 8-12 tweets |
| LinkedIn | Post | Max 3,000 chars (optimal: 1,300) |
| Instagram | Caption | 150 char hook + 2,200 body + 5 hashtags |
| YouTube | Description | 5,000 chars with timestamps |

## Technology Stack

- **Backend**: Node.js, Express
- **AI**: Anthropic Claude (claude-sonnet-4-20250514)
- **Frontend**: Vanilla JavaScript, CSS
- **Storage**: JSON file storage

## Project Structure

```
ai-social-repurposer/
├── server.js           # Express server
├── routes/
│   └── content.js      # API endpoints
├── services/
│   ├── claude.js       # Claude AI integration
│   └── storage.js      # JSON file storage
├── data/
│   └── content.json    # Generation history
├── public/
│   ├── index.html      # Generator interface
│   ├── history.html    # History view
│   ├── css/
│   │   └── style.css   # Styling
│   └── js/
│       └── app.js      # Frontend logic
├── package.json
├── .env
└── README.md
```

## Tips for Best Results

1. **Provide complete content** - More context = better output
2. **Select accurate content type** - Helps AI match tone
3. **Include key statistics** - AI will highlight them
4. **Add your unique insights** - Makes content more shareable
5. **Review and personalize** - Add your voice before posting

## Portfolio Impact

"Saved 12 hours/week on social media content creation. Content reach increased 3X across platforms. Now I can focus on creating quality long-form content and let AI handle platform-optimized distribution."

## License

MIT
