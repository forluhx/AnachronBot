require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');
const { regrasGeraisEmbed, regrasGameEmbed, regrasLoreEmbed } = require('./regras');
const { guiaEmbed } = require('./guia');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.once('ready', () => {
    console.log(`Bot online como ${client.user.tag}!`);
});

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    if (message.content === '!regras') {
        await message.delete().catch(() => {});

        await message.channel.send({ embeds: [regrasGeraisEmbed] });
        await message.channel.send({ embeds: [regrasGameEmbed] });
        await message.channel.send({ embeds: [regrasLoreEmbed] });
    }

    if (message.content === '!guia') {
        await message.delete().catch(() => {});

        await message.channel.send({ embeds: [guiaEmbed] });
    }
});

client.login(process.env.DISCORD_TOKEN);