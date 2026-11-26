const { EmbedBuilder } = require('discord.js');

const corEmbed = '#F3C064';

const perguntasEmbed = new EmbedBuilder()
    .setColor(corEmbed)
    .setTitle('˗ˏˋ ℙ𝒆𝒓𝒈𝒖𝒏𝒕𝒂𝒔 𝔾𝒆𝒓𝒂𝒊𝒔 ˎˊ˗')
    .setDescription(
        '**✧˚ ℚual é o tema do servidor? ୭ ˎˊ˗**\n' +
        '╰ O servidor tem como tema a mitologia grega, onde pessoas de diferentes épocas e universos se encontram em um mesmo mundo.\n\n' +
        '**✧˚ℚual é a versão do servidor? ୭ ˎˊ˗**\n' +
        '╰ O servidor funciona na versão Java 1.20.1 e aceita tanto contas originais quanto pirateadas.\n\n' +
        '**✧˚ℚuantos mods tem o modpack? ୭ ˎˊ˗**\n' +
        '╰ Nosso modpack conta com quase 250 mods.\n\n' +
        '**✧˚ℚuanto de RAM preciso ter para jogar? ୭ ˎˊ˗**\n' +
        '╰ É necessário ter pelo menos 8 GB de RAM alocada para conseguir jogar.\n\n' +
        '**✧˚ℍá vagas abertas para players ou staff? ୭ ˎˊ˗**\n' +
        '╰ As vagas disponíveis serão sempre anunciadas no canal [ANUNCIOS](https://discord.com/channels/1570088352957337700/1570193057666568192).\n\n' +
        '**✧˚ℚuantas vagas tem no servidor? ୭ ˎˊ˗**\n' +
        '╰ O servidor conta com 65 vagas no total, sendo 5 vagas disponíveis para cada chalé.'
    )
    .setImage('https://media.discordapp.net/attachments/1542213434022563850/1575202572485271633/F84CE0D5-3C79-45B8-8392-481D96684DD1.gif?ex=6b0915f7&is=6b07c477&hm=718e6fc9e5a1f0a8caf3c43acb91fa392248ed944d3a337e9382ff213d673448');

const perguntasLoreEmbed = new EmbedBuilder()
    .setColor(corEmbed)
    .setTitle('˗ˏˋ ℙ𝒆𝒓𝒈𝒖𝒏𝒕𝒂𝒔 𝒅𝒆 𝕃𝒐𝒓𝒆 ˎˊ˗')
    .setDescription(
        '**✧˚ℙosso criar um personagem de qualquer época histórica? ୭ ˎˊ˗**\n' +
        '╰ Sim! Você pode criar um personagem inspirado em qualquer época histórica ou universo. Não existem restrições quanto à origem ou ao período em que ele viveu.\n\n' +
        '**✧˚ℂomo funciona a relação entre os deuses e semideuses? ୭ ˎˊ˗**\n' +
        '╰ Antes de chegar ao acampamento, nenhum personagem tem conhecimento comprovado da existência dos deuses. Eles podem conhecer mitologias ou ler sobre elas em livros, mas nada que confirme que realmente existem.\n' +
        '╰ Além disso, os personagens não são filhos biológicos dos deuses. Sua ligação com eles funciona de outra maneira, que será explicada conforme a lore do servidor se desenvolve.\n\n' +
        '**✧˚ℙosso ser de alguma raça diferente? ୭ ˎˊ˗**\n' +
        '╰ Sim! Qualquer raça é permitida, desde que esteja dentro dos limites do servidor. Não serão aceitas raças com poderes extremos ou absolutos, como divindades ou seres de poder semelhante.\n' +
        '╰ Lembrando que as raças terão apenas função estética, sem conceder habilidades, vantagens ou efeitos extras aos personagens.\n\n' +
        '**✧˚𝔼xiste alguma estética recomendada para as skins dos jogadores? ୭ ˎˊ˗**\n' +
        '╰ Não existe uma estética específica para as skins. Como cada personagem vem de seu próprio universo, época e história, vocês têm liberdade para manter o visual que combina com seus personagens.\n\n' +
        '**✧˚𝕃ores em conjunto são permitidas? ୭ ˎˊ˗**\n' +
        '╰ Sim! Lores em conjunto são permitidas, mas cada formulário será avaliado individualmente.'
    )
    .setImage('https://media.discordapp.net/attachments/1542213434022563850/1575202572858425446/7C7F9E6A-D8BD-4504-9DE2-2ECDB1A65FEF.gif?ex=6b0915f7&is=6b07c477&hm=874459b278c7c961a7ed47c78dd39e8a998559eed62c12f5aca31b9484270478');

module.exports = {
    perguntasEmbed,
    perguntasLoreEmbed
};