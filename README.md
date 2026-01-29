# FTC Discord Bot

An AI-powered Discord bot for FIRST Tech Challenge teams to answer rules questions, provide scouting analysis, and help with alliance building strategies.

## Features

- **Rules Q&A**: Ask questions about FTC DECODE 2025 scoring and rules
- **Scouting Analysis**: Compare team performance against state/regional/world averages
- **Alliance Predictions**: Get recommendations for alliance partners based on team strengths
- **Strategy Advice**: Tips on match preparation and robot design

## Setup

1. Clone this repo
2. Install dependencies: `npm install`
3. Create a `.env` file with your credentials:
```
DISCORD_TOKEN=your_discord_bot_token
CLAUDE_API_KEY=your_claude_api_key
```

4. Start the bot: `npm start`

## Getting Discord Token

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Create a new application
3. Go to "Bot" section and click "Add Bot"
4. Copy the token and add to `.env`
5. Enable "Message Content Intent" in Privileged Gateway Intents

## Getting Claude API Key

1. Go to [Anthropic Console](https://console.anthropic.com)
2. Create an account and get your API key
3. Add to `.env` file

## Commands

- `/ask [question]` - Ask about FTC rules or strategy
- `/scout [team-number]` - Get scouting analysis (when web app is ready)
- `/allies [team-number]` - Get alliance recommendations (when web app is ready)

## Roadmap

- [x] Basic Discord bot setup
- [x] Claude AI integration
- [ ] Web app (scouting dashboard)
- [ ] FTC Scout API integration
- [ ] Historical data tracking
- [ ] Alliance prediction algorithms
