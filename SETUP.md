# FTC Discord Bot - Setup Guide

## Prerequisites

You'll need two things before launching:

### 1. Discord Bot Token

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Click "New Application" and name it "FTC Bot"
3. Go to the "Bot" tab on the left
4. Click "Add Bot"
5. Click "Copy" under the TOKEN section
6. Paste this in your `.env` file as `DISCORD_TOKEN`

**Important**: In the "Privileged Gateway Intents" section, enable:
- ✅ Message Content Intent
- ✅ Server Members Intent

### 2. Claude API Key

1. Go to [Anthropic Console](https://console.anthropic.com)
2. Sign up or log in
3. Go to "API Keys" in the left sidebar
4. Click "Create Key" and name it "FTC Bot"
5. Copy the key and paste in `.env` as `CLAUDE_API_KEY`

**Cost**: Claude 3.5 Sonnet costs ~$0.003 per question (very cheap!)

## Setup Steps

1. **Create `.env` file**:
   ```bash
   cp .env.example .env
   ```

2. **Edit `.env`** with your tokens:
   ```
   DISCORD_TOKEN=your_token_here
   CLAUDE_API_KEY=your_key_here
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Start the bot**:
   ```bash
   npm start
   ```

   Or use VS Code: **Terminal → Run Task → Start FTC Bot**

## Inviting Bot to Your Server

1. Go to [Developer Portal](https://discord.com/developers/applications)
2. Select your "FTC Bot" application
3. Go to "OAuth2" → "URL Generator"
4. Select scopes:
   - ✅ `bot`
   - ✅ `applications.commands`
5. Select permissions:
   - ✅ Send Messages
   - ✅ Send Messages in Threads
   - ✅ Read Message History
6. Copy the generated URL and open it in your browser
7. Select your test server and authorize

## Testing

In Discord, type:
```
/ask What are the auto points for Classified Artifacts?
```

Expected response:
```
A Classified Artifact placed in the Specimen Net during Auto is worth 5 points.
```

## Common Issues

**Bot doesn't respond?**
- Check that MESSAGE_CONTENT intent is enabled in Developer Portal
- Make sure bot has permission to send messages in the channel
- Check that `.env` file has correct tokens

**API errors?**
- Verify Claude API key is valid
- Check that you have API credits available
- Check console for detailed error messages

**Can't see the bot?**
- Make sure you invited it to the correct server
- Bot might need `Send Messages` permission

## Next Steps

Once the Discord bot is working:
1. Test with various questions (rules, strategy, etc.)
2. Share invite link with your FTC team
3. Gather feedback on what features to add
4. Plan web app integration later (Phase 2)

## Cost Breakdown

- Discord Bot Hosting: FREE (it runs on your machine or a cheap VPS)
- Claude API: ~$0.003 per question (~$1/month for casual use)
- Total: ~$1-5/month depending on usage

## Useful Links

- [Discord.js Documentation](https://discord.js.org)
- [Claude API Docs](https://docs.anthropic.com)
- [FTC DECODE 2025 Manual](https://www.firstinspires.org/robotics/ftc)
