require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');
const http = require('http'); // <-- Adicionamos isso

// Cria um servidor web "falso" apenas para o Render aprovar o deploy
http.createServer((req, res) => res.end('GrowBot online!')).listen(process.env.PORT || 3000);

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once('ready', () => {
  console.log(`✅ Bot rodando com texto sem emojis como ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot || message.channel.id !== process.env.CHANNEL_ID) return;

  try {
    await message.channel.sendTyping();

    const textoFixo = `Seja bem-vindo(a) à comunidade Growdev, <@${message.author.id}>!

É um prazer ter você aqui com a gente! Este é o seu novo espaço de convivência, aprendizado e conexão durante a sua jornada de estudos!

Queremos que você aproveite ao máximo essa experiência. Para começar com o pé direito, confira o que você vai encontrar por aqui:

- **Troca de Conhecimento:** Espaço para tirar dúvidas sobre as aulas, discutir códigos, projetos e compartilhar conteúdos relevantes.
- **Networking:** Conecte-se com pessoas que estão no mesmo momento de carreira e com quem você pode trocar ideias ou até construir projetos juntos.
- **Avisos Importantes:** Fique por dentro de prazos, lives e novidades dos cursos.

**Primeiros passos - por onde começar:**
- **Explore os canais:** Dê uma olhada nos tópicos da comunidade para entender onde postar cada tipo de dúvida ou mensagem.
- **Respeito e Colaboração:** Lembre-se de que todos estamos aprendendo. Erros fazem parte do processo e a ajuda mútua é o que fortalece nosso grupo.

Prepare o seu café, ajeite a postura e bons estudos!

Estamos muito felizes em caminhar ao seu lado nessa jornada! Se precisar de qualquer coisa, pode chamar a <@${process.env.JU_ID}>.`;

    await message.reply(textoFixo);

  } catch (error) {
    console.error("Ops! Erro ao processar mensagem:", error);
  }
});

client.login(process.env.DISCORD_TOKEN);