import { Client, GatewayIntentBits, Collection } from 'discord.js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { readdir } from 'fs/promises';
import { join } from 'path';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.DirectMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.commands = new Collection();

// Load command files
const commandsPath = join(__dirname, 'commands');
try {
  const commandFiles = await readdir(commandsPath);
  
  for (const file of commandFiles) {
    if (file.endsWith('.js')) {
      const filePath = join(commandsPath, file);
      const command = await import(`file://${filePath}`);
      if (command.data && command.execute) {
        client.commands.set(command.data.name, command);
      }
    }
  }
} catch (err) {
  console.log('Commands directory not found yet, skipping...');
}

// Bot ready event
client.once('ready', () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
});

// Handle interactions (slash commands)
client.on('interactionCreate', async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  const command = client.commands.get(interaction.commandName);
  
  if (!command) {
    await interaction.reply('Command not found!');
    return;
  }

  try {
    await command.execute(interaction);
  } catch (error) {
    console.error('Command error:', error);
    await interaction.reply({
      content: 'There was an error executing this command!',
      ephemeral: true
    });
  }
});

// Handle regular messages
client.on('messageCreate', async (message) => {
  // Ignore bot messages
  if (message.author.bot) return;

  // Respond to mentions
  if (message.mentions.has(client.user)) {
    await message.reply('👋 Hey! I\'m the FTC Discord Bot. Use `/ask` to ask me rules questions or about FTC strategy!');
  }
});

client.login(process.env.DISCORD_TOKEN);
