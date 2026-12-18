// Frame-buster classico no <head>: roda antes do modulo da aplicacao
// (auditoria quintupla 17/12, melhoria 4). Pages nao permite header de
// framing; CSP script-src 'self' permite este arquivo da propria origem.
// Falha silenciosa: console zero (A39). Sandbox sem allow-top-navigation
// impede a saida; nesse caso o jogo segue rotulado como simulacao e a
// CSP continua valendo.
try {
  if (window.top && window.top !== window.self) {
    window.top.location.href = window.self.location.href;
  }
} catch (erro) {
  void erro;
}
