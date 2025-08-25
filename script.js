document.addEventListener('DOMContentLoaded', function () {
  // Variáveis de elementos
  const botaoDeAcessibilidade = document.getElementById('btn-contraste');
  const opcoesDeAcessibilidade = document.getElementById('opcoes-acessibilidade');
  const aumentaFonteBotao = document.getElementById('btn-aumentar-fonte');
  const diminuiFonteBotao = document.getElementById('btn-diminuir-fonte');
  const lerConteudoBotao = document.getElementById('btn-ler');
  
  let tamanhoFonte = 1; // Valor inicial da fonte (1rem)
  const feedbackAcessibilidade = document.getElementById('feedback-acessibilidade');
  
  // Toggler de Acessibilidade (Botão para abrir/fechar opções)
  botaoDeAcessibilidade.addEventListener('click', function () {
    botaoDeAcessibilidade.classList.toggle('rotacao-botao');
    opcoesDeAcessibilidade.classList.toggle('apresenta-lista');
    
    // Feedback visual
    const aberto = opcoesDeAcessibilidade.classList.contains('apresenta-lista');
    botaoDeAcessibilidade.setAttribute('aria-pressed', aberto.toString());
    
    // Texto de feedback
    if (aberto) {
      feedbackAcessibilidade.textContent = 'Opções de acessibilidade abertas';
    } else {
      feedbackAcessibilidade.textContent = 'Opções de acessibilidade fechadas';
    }
  });

  // Aumentar tamanho da fonte
  aumentaFonteBotao.addEventListener('click', function () {
    if (tamanhoFonte < 2) { // Limitando o aumento
      tamanhoFonte += 0.1;
      document.body.style.fontSize = `${tamanhoFonte}rem`;
      feedbackAcessibilidade.textContent = `Tamanho da fonte aumentado para ${Math.round(tamanhoFonte * 10) / 10}rem`;

      // Feedback sonoro
      new Audio('https://www.soundjay.com/button/beep-07.wav').play();
    }
  });

  // Diminuir tamanho da fonte
  diminuiFonteBotao.addEventListener('click', function () {
    if (tamanhoFonte > 0.8) { // Limitando a diminuição
      tamanhoFonte -= 0.1;
      document.body.style.fontSize = `${tamanhoFonte}rem`;
      feedbackAcessibilidade.textContent = `Tamanho da fonte diminuído para ${Math.round(tamanhoFonte * 10) / 10}rem`;

      // Feedback sonoro
      new Audio('https://www.soundjay.com/button/beep-07.wav').play();
    }
  });

  // Ler conteúdo da página (leitura em voz alta)
  lerConteudoBotao.addEventListener('click', function () {
    const textoParaLer = document.querySelector('main').innerText;

    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(textoParaLer);
      utterance.lang = 'pt-BR';
      speechSynthesis.speak(utterance);
      
      feedbackAcessibilidade.textContent = 'Iniciando leitura em voz alta';
    } else {
      alert('Leitura em voz alta não suportada neste navegador.');
    }
  });
});
