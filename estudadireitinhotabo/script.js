// Acessa a caixa de texto usando o ID que criamos
const dailySummaryText = document.getElementById('daily-summary-text');

// 1. Carrega o texto salvo quando a página é carregada
document.addEventListener('DOMContentLoaded', () => {
    // Pega o texto do LocalStorage (se existir)
    const savedText = localStorage.getItem('dailySummary');

    // Se houver texto salvo, coloque-o na caixa de texto
    if (savedText) {
        dailySummaryText.value = savedText;
    }
});

// 2. Salva o texto toda vez que o usuário digita
dailySummaryText.addEventListener('input', () => {
    // Salva o valor atual da caixa de texto no LocalStorage
    localStorage.setItem('dailySummary', dailySummaryText.value);
});