
/*
  script.js - Mini Chat de Atendimento com IA
  Comentários detalhados em português para você entender cada parte.

  Funcionalidades implementadas:
  - Envio de mensagens pelo formulário
  - Renderização de mensagens (usuário e assistente)
  - Modo MOCK (respostas locais) para rodar sem API
  - Exemplo comentado de integração com OpenAI (fetch)
  - Alternar modo via checkbox
  - Limpar histórico
  - Scroll automático e A11Y básico (aria-live)
*/

// ---------------------- Configurações / Dados ---------------------- //

// Aqui você pode ajustar palavras-chave e respostas do modo MOCK.
// É uma base simples, mas já dá um comportamento mais natural.
const MOCK_RESPONSES = [
  { matches: ['horário','horario','quando'], response: 'Nosso horário de atendimento é de segunda a sexta, das 8h às 17h.' },
  { matches: ['preço','valor','custo'], response: 'Os preços variam conforme o serviço. Para um orçamento, informe o tipo de serviço.' },
  { matches: ['oi','ola','olá','eae'], response: 'Olá! Como posso ajudar você hoje?' },
  { matches: ['suporte','problema','erro'], response: 'Sinto muito pelo problema. Poderia descrever com mais detalhes o que aconteceu?' },
  { matches: ['ajuda','help'], response: 'Claro — descreva o que você precisa e farei o possível para ajudar.' },
  { matches: ['obrigado','valeu','brigado'], response: 'Por nada! Se precisar de algo mais, estou por aqui.' }
];

// Exemplo de configuração para integração com OpenAI (comentado).
// Para ativar, crie uma rota do lado servidor que proteja sua API KEY e chame essa rota daqui.
// Nunca exponha a API KEY diretamente no frontend!
// const OPENAI_API_ENDPOINT = '/api/openai-chat'; // rota do seu backend

// ---------------------- Seleção de elementos ---------------------- //
const chatForm = document.getElementById('chatForm');
const inputMessage = document.getElementById('inputMessage');
const messagesContainer = document.getElementById('messages');
const modeToggle = document.getElementById('modeToggle');
const modeLabel = document.getElementById('modeLabel');
const clearBtn = document.getElementById('clearBtn');

// Estado simples para controlar o modo (true = MOCK, false = API real)
let useMock = modeToggle.checked;

// Atualiza o label do modo na interface
function updateModeLabel() {
  modeLabel.textContent = useMock ? 'Modo: Mock IA (sem API)' : 'Modo: Integração com API (ver README)';
}
updateModeLabel();

// ---------------------- Funções utilitárias ---------------------- //

/**
 * Adiciona uma mensagem na tela.
 * @param {string} text - Texto da mensagem
 * @param {'user'|'assistant'|'system'} role - Quem enviou a mensagem (usa classes para estilizar)
 */
function addMessage(text, role='assistant') {
  const el = document.createElement('div');
  el.classList.add('msg', role);
  el.textContent = text;
  messagesContainer.appendChild(el);

  // Scroll até o final
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

/**
 * Procura uma resposta no MOCK_RESPONSES com base na mensagem do usuário.
 * Faz uma verificação simples de palavras-chave (case-insensitive).
 * @param {string} text - Texto do usuário
 * @returns {string|null} - Resposta encontrada ou null se não houver.
 */
function getMockResponse(text) {
  const lower = text.toLowerCase();
  for (const item of MOCK_RESPONSES) {
    for (const m of item.matches) {
      if (lower.includes(m)) {
        return item.response;
      }
    }
  }
  return null;
}

// ---------------------- Fluxo principal do envio ---------------------- //

/*
  Quando o formulário é enviado:
  1. Previmos o comportamento padrão para não recarregar a página.
  2. Pegamos o texto do input, validamos e mostramos a mensagem do usuário.
  3. Em seguida, dependendo do modo, obtemos a resposta via MOCK ou via API.
  4. Mostramos a resposta do assistente.
*/
chatForm.addEventListener('submit', async function(event) {
  event.preventDefault();

  const text = inputMessage.value.trim();
  if (!text) return; // não envia mensagens vazias

  // Mostrar a mensagem do usuário na interface
  addMessage(text, 'user');

  // Limpa o campo de input
  inputMessage.value = '';
  inputMessage.focus();

  // Mostrar uma "mensagem de carregando" enquanto processamos a resposta
  const loadingEl = document.createElement('div');
  loadingEl.classList.add('msg','assistant');
  loadingEl.textContent = 'Pensando...';
  messagesContainer.appendChild(loadingEl);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;

  try {
    let assistantReply = null;

    if (useMock) {
      // Modo MOCK: gerar resposta localmente
      assistantReply = getMockResponse(text) || "Desculpe, não entendi. Você pode reformular ou digitar 'ajuda' para ver opções.";
    } else {
      // Modo API real: exemplo de chamada a um endpoint seu que aciona a OpenAI.
      // A função abaixo contém um exemplo comentado. Leia o README para instruções.
      assistantReply = await askOpenAI(text);
    }

    // Remover o "Pensando..." e adicionar a resposta real
    loadingEl.remove();
    addMessage(assistantReply, 'assistant');
  } catch (err) {
    // Em caso de erro, removemos o loading e mostramos mensagem de erro
    loadingEl.remove();
    console.error('Erro ao obter resposta:', err);
    addMessage('Ocorreu um erro ao processar sua mensagem. Tente novamente mais tarde.', 'assistant');
  }
});

// ---------------------- Alternar modo e limpar chat ---------------------- //

modeToggle.addEventListener('change', () => {
  useMock = modeToggle.checked;
  updateModeLabel();
});

clearBtn.addEventListener('click', (e) => {
  e.preventDefault();
  // Limpa as mensagens (mantemos uma mensagem de sistema)
  messagesContainer.innerHTML = '<div class="msg system">Chat limpo — comece uma nova conversa.</div>';
});

// ---------------------- Exemplo: integração com OpenAI ---------------------- //

/*
  Observações IMPORTANTES sobre integração com OpenAI (ou qualquer API que use API KEY):
  - Nunca coloque sua API KEY diretamente no código cliente (frontend). Isso expõe sua chave
    e outras pessoas podem usá-la. Sempre crie uma rota no backend que contenha a chave.
  - Aqui mostramos apenas um exemplo de como chamar a rota do seu backend. O backend, por sua vez,
    faz a chamada para a OpenAI e retorna a resposta para o frontend.
  - Se você não tiver um backend, pode usar serviços como Vercel/Netlify/Render para criar uma pequena função serverless
    que recebe o `prompt` e chama a OpenAI. Pesquise "serverless function openai" no Google para tutoriais.

  Exemplo de função askOpenAI(prompt) que chama uma rota /api/openai-chat (essa rota é responsabilidade sua):
*/
async function askOpenAI(prompt) {
  // Exemplo de payload que você poderá enviar ao seu backend.
  const payload = { prompt };

  // Chamamos o endpoint local /api/openai-chat (exemplo) que você deverá implementar em backend.
  // O backend deve fazer a chamada a OpenAI (com a API KEY armazenada em variável de ambiente)
  // e retornar um JSON no formato: { reply: "texto de resposta" }
  //
  // Exemplo de fetch (descomentado para instrução):
  //
  // const res = await fetch('/api/openai-chat', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(payload)
  // });
  // if (!res.ok) throw new Error('Falha na requisição ao backend');
  // const data = await res.json();
  // return data.reply;
  //
  // -----------------------------
  // Como não temos backend aqui, lançamos um erro para informar
  throw new Error('Modo API selecionado, mas nenhuma rota /api/openai-chat foi configurada. Veja README para instruções.');
}

// ---------------------- Fim do script ---------------------- //
