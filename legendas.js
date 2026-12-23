/*
  ============================================================
  CENTRAL DE LEGENDAS — o significado de cada sigla do site.
  ============================================================
  Para criar uma sigla nova, acrescente uma linha no formato
    SIGLA: { nome: "Nome por extenso", icone: "🎵" },
  e use essa sigla no arquivo indice.js.
*/

const LEGENDAS = {
  // Tipo de áudio (primeiro campo de cada linha do índice; o que não é ação pode ter mais de uma letra)
  tipos: {
    HI: { nome: "Hino", icone: "🙏" },
    MU: { nome: "Música", icone: "🎵" },
    NI: { nome: "Nicho", icone: "🏷️" },
    PERG: { nome: "Pergunta", icone: "❓" },
    REF: { nome: "Referência", icone: "🔗" },
    PASS: { nome: "Passagem bíblica", icone: "📖" },
    DF: { nome: "Definição", icone: "📝" },
  },
  // Ações (sempre uma letra só)
  acoes: {
    M: "Mandar mensagem",
    N: "Anotar",
    V: "Ver",
    S: "Pesquisar (search)",
  },
  // Marcador de dúvida (informação que ainda não sei)
  desconhecido: { sigla: "#?", nome: "Dúvida" },
  // Ordem dos campos em cada linha do índice
  ordem: ["Sigla do tipo de áudio", "Nome do cantor", "Nome da música", "Trecho da música"],
};
