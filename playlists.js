/*
  ============================================================
  LISTA DE PLAYLISTS — é só editar este arquivo!
  ============================================================
  Para adicionar uma playlist, copie um bloco { ... } abaixo,
  cole no final da lista (antes do "];") e troque os textos.

  Campos:
    titulo     -> nome que aparece no cartão
    descricao  -> uma frase curta (pode deixar "")
    categoria  -> ex.: "Louvor", "Músicas", "Pregações", "Infantil"
                  (categorias novas aparecem sozinhas nos filtros)
    tipo       -> "Vídeo" ou "Áudio"
    link       -> o endereço da playlist no YouTube
                  (ex.: https://www.youtube.com/playlist?list=XXXX)

  Não esqueça da vírgula entre um bloco e outro.
*/

const PLAYLISTS = [
  {
    titulo: "Louvor e Adoração (exemplo)",
    descricao: "Troque este link pelo da sua playlist favorita.",
    categoria: "Louvor",
    tipo: "Áudio",
    link: "https://www.youtube.com/results?search_query=louvor+e+adora%C3%A7%C3%A3o",
  },
  {
    titulo: "Hinos para Oração (exemplo)",
    descricao: "Músicas calmas para o momento de oração.",
    categoria: "Músicas",
    tipo: "Áudio",
    link: "https://www.youtube.com/results?search_query=hinos+para+ora%C3%A7%C3%A3o",
  },
  {
    titulo: "Pregações (exemplo)",
    descricao: "Mensagens em vídeo.",
    categoria: "Pregações",
    tipo: "Vídeo",
    link: "https://www.youtube.com/results?search_query=prega%C3%A7%C3%A3o",
  },
];
