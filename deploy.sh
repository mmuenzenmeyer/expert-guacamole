#!/bin/bash

echo "🚀 FTC Discord Bot - Deployment Script"
echo "========================================"
echo ""
echo "Step 1: Check environment setup"

if [ ! -f .env ]; then
  echo "❌ .env file not found!"
  echo "Copy .env.example to .env and fill in your credentials:"
  echo "  - DISCORD_TOKEN: Get from Discord Developer Portal"
  echo "  - CLAUDE_API_KEY: Get from Anthropic Console"
  exit 1
fi

echo "✅ .env file found"

echo ""
echo "Step 2: Install/update dependencies"
npm install

echo ""
echo "Step 3: Starting bot..."
npm start

echo ""
echo "✅ Bot is running!"
echo "Check Discord for your bot and use /ask to test it!"
