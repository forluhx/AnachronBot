require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');
const { regrasGeraisEmbed, regrasGameEmbed, regrasLoreEmbed } = require('./mensagens/regras');
const { guiaEmbed } = require('./mensagens/guia');
const { perguntasEmbed, perguntasLoreEmbed } = require('./mensagens/perguntas');
const { loreEmbed } = require('./mensagens/lore');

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

    if (message.content === '!perguntas') {
        await message.delete().catch(() => {});

        await message.channel.send({ embeds: [perguntasEmbed] });
        await message.channel.send({ embeds: [perguntasLoreEmbed] });
    }

    if (message.content === '!lore') {
        await message.delete().catch(() => {});

        await message.channel.send({ embeds: [loreEmbed] });
    }
});

client.login(process.env.DISCORD_TOKEN);