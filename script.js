// =========================================================================
// CONFIGURAÇÃO RÁPIDA: Troque apenas o número abaixo (55 + DDD + Número)
// =========================================================================
const TELEFONE_CLINICA = "5589981522953";

document.querySelectorAll(".js-wa-btn").forEach((botao) => {
  botao.addEventListener("click", function (evento) {
    evento.preventDefault();

    // 1. Dispara o evento de conversão para o Pixel da Meta (se estiver instalado)
    if (typeof fbq === "function") {
      fbq("track", "Contact");
    }

    // 2. Monta o link do WhatsApp com a mensagem personalizada de cada botão
    const texto = this.getAttribute("data-msg") || "Olá! Vim pelo site e gostaria de mais informações.";
    const mensagemCodificada = encodeURIComponent(texto);
    const urlWhatsApp = "https://wa.me/" + TELEFONE_CLINICA + "?text=" + mensagemCodificada;

    // 3. Abre o WhatsApp em nova aba
    window.open(urlWhatsApp, "_blank");
  });
});
