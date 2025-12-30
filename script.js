const btnTheme = document.getElementById('btn-theme');
// Seleciona a imagem DENTRO do botão
const themeIcon = btnTheme.querySelector('img');
const body = document.body;

btnTheme.addEventListener('click', () => {
    // Alterna a classe no body
    body.classList.toggle('light-mode');

    // Verifica se o modo claro está ativo agora
    if (body.classList.contains('light-mode')) {
        // Se estiver no modo claro, mostra o ícone do sol (light_mode.svg)
        themeIcon.src = "imgs/light_mode.svg";
        // Opcional: Muda o texto alternativo para acessibilidade
        themeIcon.alt = "Ativar modo escuro";
    } else {
        // Se não estiver (voltou para escuro), mostra o ícone da lua (dark_mode.svg)
        themeIcon.src = "imgs/dark_mode.svg";
        themeIcon.alt = "Ativar modo claro";
    }
});