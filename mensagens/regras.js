const { EmbedBuilder } = require('discord.js');

const corEmbed = '#F3C064';

const regrasGeraisEmbed = new EmbedBuilder()
.setColor(corEmbed)
.setTitle('˗ˏˋ ℝ𝒆𝒈𝒓𝒂𝒔 𝔾𝒆𝒓𝒂𝒊𝒔 ˎˊ˗')
.setDescription(
    'Onde os destinos se cruzam, a ordem precisa ser mantida. Sob o olhar dos deuses, cada escolha importa. __Leia com atenção as leis deste lugar.__\n\n' +
    '✦•┈๑⋅⋯ ✵⃝⃟✮ ⋯⋅๑┈•✦\n\n' +
    '╰ **˚Respeito ୭ ˎˊ˗**\n' +
    'Respeite todos os membros, independentemente de suas opiniões ou identidades. Ofensas, provocações e preconceito não serão permitidos. __Mantenha uma boa convivência com todos.__\n\n' +
    '╰ **˚Divulgação ୭ ˎˊ˗**\n' +
    'É proibido divulgar outros servidores ou links privados sem a autorização da administração. Isso também inclui enviar convites diretamente aos membros por mensagens privadas.\n\n' +
    '╰ **˚Conteúdos +18 ୭ ˎˊ˗**\n' +
    'O servidor é destinado a pessoas de diferentes idades. Por isso, conteúdos sexuais, explícitos ou com violência gráfica são proibidos.\n\n' +
    '╰ **˚Spam ୭ ˎˊ˗**\n' +
    'É proibido enviar mensagens repetidas ou em excesso, fazer floods, ataques de raid ou qualquer outra ação que atrapalhe o funcionamento dos chats e das chamadas.\n\n' +
    '╰ **˚Canais ୭ ˎˊ˗**\n' +
    'Utilize cada canal para o assunto indicado. Evite enviar mensagens em locais inadequados para manter o servidor organizado e facilitar a comunicação.\n\n' +
    '╰ **˚On-RP e Off-RP ୭ ˎˊ˗**\n' +
    'Não misture On-RP com Off-RP. Conflitos entre personagens devem permanecer dentro da interpretação, assim como problemas pessoais não devem afetar a história.\n\n' +
    '╰ **˚Respeito à Staff ୭ ˎˊ˗**\n' +
    'Respeite e colabore com a equipe e evite marcar membros da Staff sem necessidade. Caso não concorde com alguma decisão, procure resolver a situação por meio de um ticket.\n\n' +
    '╰ **˚Privacidade ୭ ˎˊ˗**\n' +
    'É proibido compartilhar informações pessoais de outro membro sem sua autorização. Respeite a privacidade de todos e informe a administração caso encontre alguma violação.\n\n' +
    '╰ **˚Conteúdos Proibidos ୭ ˎˊ˗**\n' +
    'É proibido apoiar ou divulgar conteúdos discriminatórios, como racismo, nazismo, intolerância religiosa, pedofilia ou qualquer outra forma de preconceito.'
);

const regrasGameEmbed = new EmbedBuilder()
.setColor(corEmbed)
.setTitle('˗ˏˋ ℝ𝒆𝒈𝒓𝒂𝒔 𝒊𝒏 𝔾𝒂𝒎𝒆 ˎˊ˗')
.setDescription(
    'Os deuses deram a estas terras suas próprias leis. Cabe a quem nelas vive respeitar seus limites e cuidar daquilo que foi construído.\n\n' +
    '✦•┈๑⋅⋯ ✵⃝⃟✮ ⋯⋅๑┈•✦\n\n' +
    '╰ **˚Destruição de Estruturas ୭ ˎˊ˗**\n' +
    'É proibido destruir, modificar ou prejudicar de propósito as construções, propriedades e plantações de outros jogadores sem autorização. A regra também se aplica a locais importantes da lore e a baús encontrados em dungeons.\n\n' +
    '╰ **˚Hacks e Bugs ୭ ˎˊ˗**\n' +
    'É proibido utilizar hacks ou aproveitar falhas do jogo para conseguir vantagens. Caso encontre algum bug, informe a administração em vez de utilizá-lo em benefício próprio.\n\n' +
    '╰ **˚Farms Automáticas e AFK ୭ ˎˊ˗**\n' +
    'É proibido construir farms que produzam recursos ou itens automaticamente, assim como utilizar métodos para acumular recursos enquanto estiver ausente do jogo.\n\n' +
    '╰ **˚Rushar Modpack ୭ ˎˊ˗**\n' +
    'O foco do servidor está na interpretação e no desenvolvimento da história, não em avançar rapidamente no modpack. Evite buscar equipamentos e vantagens de forma acelerada, deixando a proposta do servidor de lado.\n\n' +
    '╰ **˚Roubo ୭ ˎˊ˗**\n' +
    'É proibido pegar itens dos inventários ou corpos de outros jogadores sem autorização ou sem que a situação seja permitida pelas regras da lore.'
);

const regrasLoreEmbed = new EmbedBuilder()
.setColor(corEmbed)
.setTitle('˗ˏˋ ℝ𝒆𝒈𝒓𝒂𝒔 𝒅𝒆 𝕃𝒐𝒓𝒆 ˎˊ˗')
.setDescription(
    'Cada alma possui sua própria vontade e seus próprios limites. Respeite a história dos outros, pois nenhum destino deve ser decidido por mãos alheias.\n\n' +
    '✦•┈๑⋅⋯ ✵⃝⃟✮ ⋯⋅๑┈•✦\n\n' +
    '╰ **˚Hard RP ୭ ˎˊ˗**\n' +
    'O servidor segue a proposta de Hard RP. Por isso, mantenha a interpretação do seu personagem durante a história. Suas ações devem combinar com sua personalidade, seus conhecimentos, suas habilidades e suas limitações.\n\n' +
    '╰ **˚Ataques e Mortes ୭ ˎˊ˗**\n' +
    'É proibido atacar ou matar outro personagem sem um motivo dentro da história. Brigas e combates devem ter um contexto e fazer sentido na narrativa.\n\n' +
    '╰ **˚Metagaming ୭ ˎˊ˗**\n' +
    'É proibido usar informações que você descobriu fora do RP para ajudar seu personagem dentro da história. Conversas privadas, transmissões e informações de outros jogadores não podem ser usadas sem uma justificativa dentro da lore.\n\n' +
    '╰ **˚Vidas ୭ ˎˊ˗**\n' +
    'Seu personagem deve valorizar a própria vida e agir com cuidado diante do perigo. Evite atitudes sem sentido ou que ignorem os riscos envolvidos. A sobrevivência do personagem deve ser importante durante a interpretação.\n\n' +
    '╰ **˚Dark RP ୭ ˎˊ˗**\n' +
    'Interpretações que envolvam temas sensíveis ou situações difíceis devem respeitar os limites definidos pela administração e ter o consentimento de todos os envolvidos. Conteúdos explícitos ou proibidos pelas regras gerais continuam não sendo permitidos.\n\n' +
    '╰ **˚Combat Logging ୭ ˎˊ˗**\n' +
    'É proibido sair do servidor ou desconectar durante uma situação de RP para evitar suas consequências, como combates e perseguições. Caso a desconexão aconteça sem intenção, avise a administração.\n\n' +
    '╰ **˚Powergaming ୭ ˎˊ˗**\n' +
    'É proibido realizar ações impossíveis, ignorar os limites do próprio personagem ou decidir o resultado de uma ação que envolva outro personagem sem dar a ele a chance de reagir. __Nenhum personagem é invencível.__'
);

module.exports = {
    regrasGeraisEmbed,
    regrasGameEmbed,
    regrasLoreEmbed
};