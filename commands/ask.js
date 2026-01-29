import { SlashCommandBuilder } from 'discord.js';
import { getAIResponse } from '../handlers/aiHandler.js';

export const data = new SlashCommandBuilder()
  .setName('ask')
  .setDescription('Ask the FTC bot a question about rules, scouting, or strategy')
  .addStringOption(option =>
    option
      .setName('question')
      .setDescription('Your question about FTC rules or strategy')
      .setRequired(true)
  );

export async function execute(interaction) {
  const question = interaction.options.getString('question');

  await interaction.deferReply();

  try {
    const response = await getAIResponse(question);
    
    // Split long messages (Discord has 2000 char limit)
    if (response.length > 2000) {
      const chunks = response.match(/[\s\S]{1,1900}/g);
      await interaction.editReply(chunks[0]);
      for (let i = 1; i < chunks.length; i++) {
        await interaction.followUp(chunks[i]);
      }
    } else {
      await interaction.editReply(response);
    }
  } catch (error) {
    console.error('AI Handler Error:', error);
    await interaction.editReply('❌ Sorry, I encountered an error processing your question. Please try again later.');
  }
}
