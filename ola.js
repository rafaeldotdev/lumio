// Carrega a chave que está no .env
import 'dotenv/config';
import OpenAI from 'openai';

// Cria o "telefone" para falar com a OpenAI
const client = new OpenAI();

// Envia a mensagem e espera a resposta
const resposta = await client.chat.completions.create({
  model: 'gpt-6-luna', // copie o nome EXATO que aparece no Playground
  messages: [
    { role: 'system', content: 'Você é o Lumio, um assistente de logística. Responda em no máximo 2 frases.' },
    { role: 'user', content: 'Olá! Se apresente.' }
  ]
});

// Mostra a resposta da IA
console.log(resposta.choices[0].message.content);

// Mostra quantos tokens foram gastos (é assim que se calcula o custo)
console.log('Tokens:', resposta.usage);