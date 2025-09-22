
# Mini Chat de Atendimento com IA - Bryan Willian

Projeto simples de chat de atendimento feito para portfólio. Ideal para demonstrar habilidades em:
- HTML / CSS / JavaScript
- Lógica de front-end
- Integração (opcional) com APIs de IA (ex: OpenAI)

---

## Estrutura do projeto

- `index.html` - Interface do chat
- `style.css` - Estilos e layout
- `script.js` - Lógica do chat (comentada passo a passo)
- `.gitignore`, `LICENSE` - arquivos auxiliares

---

## Funcionalidades implementadas

1. **Modo MOCK (padrão)**: o chat responde usando uma base local de respostas (palavras-chave).
   - Vantagem: funciona offline, ótimo para portfólio e testes.
2. **Modo API (opcional)**: integração com um backend que chama a OpenAI (comentado no `script.js`).
   - Segurança: **NÃO** coloque sua API KEY no frontend. Sempre crie um backend que proteja a chave.
3. Limpar histórico, scroll automático e acessibilidade básica (aria-live).

---

## Como rodar localmente (modo mock)

1. Clone o repositório ou baixe os arquivos.
2. Abra o `index.html` no navegador (duplo clique). O chat deve funcionar em modo mock.
3. Use o checkbox para alternar entre "Mock" e "Integração com API".

---

## Como integrar com OpenAI (resumo rápido)

> **Importante**: Nunca exponha sua API KEY no código cliente! Abaixo está um passo resumido:

1. Crie um pequeno backend (Node.js, Python/Flask/FastAPI, etc.) com uma rota `/api/openai-chat`.
2. No backend, leia a API KEY da variável de ambiente (ex.: `process.env.OPENAI_API_KEY`).
3. O backend recebe `{ prompt }` do frontend, chama a API da OpenAI com a chave e retorna `{ reply }`.
4. No `script.js`, descomente o bloco `fetch('/api/openai-chat', ...)` dentro da função `askOpenAI` e ajuste conforme sua rota.
5. Faça deploy do backend (Vercel, Render, Heroku ou outro) e aponte o frontend para a URL correta.

Exemplo mínimo (Node.js + Express) - BACKEND (não é parte deste repositório):
```js
// server.js (exemplo ilustrativo)
const express = require('express');
const fetch = require('node-fetch'); // ou use OpenAI SDK
const app = express();
app.use(express.json());
app.post('/api/openai-chat', async (req, res) => {
  const { prompt } = req.body;
  // AQUI você chamaria a OpenAI real usando sua API KEY (armazenada com segurança)
  // e retornaria um JSON com { reply: 'texto' }.
  res.json({ reply: 'Este é um exemplo. Implemente chamada real à OpenAI no backend.' });
});
app.listen(process.env.PORT || 3000);
```

---

## Sugestões para deixar o projeto ainda melhor (ideias de evolução)
- Adicionar autenticação simples (usuário/admin).
- Salvar histórico no localStorage ou em um backend (para consultas futuras).
- Implementar análise de sentimento das mensagens.
- Melhorar UX com typing indicator (efeito de "digitando...") e marcação de tempo nas mensagens.
- Integrar com banco de dados e criar painel administrativo.

---

## Observações finais

- O código está com comentários explicativos no `script.js` para você estudar passo a passo.
- Se quiser, eu posso te ajudar a criar o backend serverless para ligar com a OpenAI e deixar o projeto 100% funcional com IA real.
- Boa sorte — e quando terminar, coloca o link do repositório no seu currículo!

---
