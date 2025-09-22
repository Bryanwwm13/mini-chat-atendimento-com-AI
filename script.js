// Referências aos elementos da interface
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

/**
 * Adiciona uma mensagem na tela do chat
 * @param {string} message - Texto da mensagem
 * @param {string} sender - Identificação do remetente ("user" ou "bot")
 */
function addMessage(message, sender) {
    const messageElement = document.createElement("div");
    messageElement.classList.add("message", sender);
    messageElement.textContent = message;
    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight; // Mantém rolagem sempre no final
}

/**
 * Simula a resposta da AI com base no input do usuário
 * @param {string} userMessage - Mensagem digitada pelo usuário
 * @returns {string} Resposta automática do sistema
 */
function getBotResponse(userMessage) {
    const msg = userMessage.toLowerCase();

    if (msg.includes("oi") || msg.includes("olá")) {
        return "Olá! Como posso te ajudar hoje?";
    } else if (msg.includes("horário") || msg.includes("funcionamento")) {
        return "Nosso atendimento funciona de segunda a sexta, das 08h às 18h.";
    } else if (msg.includes("obrigado") || msg.includes("valeu")) {
        return "De nada! Estou sempre à disposição.";
    } else {
        return "Desculpe, ainda não entendi sua solicitação. Pode reformular?";
    }
}

/**
 * Processa o envio da mensagem do usuário e gera a resposta do bot
 */
function handleSendMessage() {
    const message = userInput.value.trim();
    if (message === "") return;

    // Exibe a mensagem do usuário
    addMessage(message, "user");
    userInput.value = "";

    // Gera e exibe a resposta do bot com atraso simulando digitação
    setTimeout(() => {
        const botResponse = getBotResponse(message);
        addMessage(botResponse, "bot");
    }, 600);
}

// Envio da mensagem ao clicar no botão
sendBtn.addEventListener("click", handleSendMessage);

// Envio da mensagem ao pressionar Enter
userInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        handleSendMessage();
    }
});
