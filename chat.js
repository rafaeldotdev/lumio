import 'dotenv/config';
import OpenAI from 'openai';
import readline from 'node:readline/promises';   // lê o que você digita no terminal

const client = new OpenAI();
const terminal = readline.createInterface({ input: process.stdin, output: process.stdout });

// O histórico da conversa: é ISTO que dá "memória" à IA
const historico = [
  { role: 'system', content: 'Você é o Lumio, assistente de logística. Respostas curtas.' }
];

while (true) {
  const pergunta = await terminal.question('Você: ');
  if (pergunta === 'sair') break;                       // digite "sair" para encerrar

  historico.push({ role: 'user', content: pergunta });   // guarda sua pergunta

  const resposta = await client.chat.completions.create({
    model: 'gpt-6-luna',     // o mesmo nome que funcionou no ola.js
    messages: historico      // manda a conversa INTEIRA de novo
  });

  const texto = resposta.choices[0].message.content;
  historico.push({ role: 'assistant', content: texto }); // guarda a resposta
  console.log('Lumio:', texto, `\n(tokens: ${resposta.usage.total_tokens})\n`);
}

terminal.close();