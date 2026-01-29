# FTC Discord Bot - Quick Reference

## Project Structure

```
ftc-discord-bot/
├── index.js                 # Main bot entry point
├── package.json             # Dependencies
├── .env                     # Your credentials (DO NOT COMMIT)
├── .env.example             # Template for .env
├── commands/
│   └── ask.js              # /ask slash command
├── handlers/
│   └── aiHandler.js        # Claude API integration
├── prompts/
│   └── ftcSystemPrompt.js  # FTC expert system prompt
├── config/
│   └── integration.js      # Web app integration config
├── .vscode/
│   └── tasks.json          # VS Code run tasks
└── SETUP.md                # Setup instructions
```

## Current Features

✅ **Discord Bot Framework** - Ready for commands
✅ **Claude AI Integration** - Rules Q&A working
✅ **FTC System Prompt** - Configured with DECODE 2025 rules
✅ **Slash Commands** - `/ask` command ready to use

## To Get Started

1. **Add your tokens to `.env`**:
   ```
   DISCORD_TOKEN=your_discord_token
   CLAUDE_API_KEY=your_claude_key
   ```

2. **Start the bot**:
   ```bash
   npm start
   ```

3. **Test in Discord**:
   ```
   /ask What are the ranking points for winning a match?
   ```

## Architecture

**Discord Bot Layer** (Phase 1 - Current)
- Handles Discord interactions
- Sends questions to Claude AI
- Returns answers to Discord

```
[Discord User] → [Bot: /ask command] → [Claude API] → [Response in Discord]
```

**Web App Layer** (Phase 2 - Coming Later)
- Scouting dashboards
- Team data management
- Alliance predictions
- Connected to same Claude AI backend

## Cost Estimate (Phase 1)

- Discord Hosting: $0/month (runs on your machine)
- Claude API: ~$1-5/month (very cheap!)
- **Total: $1-5/month**

## Next Steps

After bot is working:
1. Share invite link with FTC teams
2. Gather feedback on questions they ask
3. Add more specific commands as needed
4. Plan Phase 2 (web app) based on demand

## Support

If something breaks:
1. Check `.env` has correct tokens
2. Verify Discord Developer Portal settings
3. Check console for error messages
4. Restart the bot: `npm start`
