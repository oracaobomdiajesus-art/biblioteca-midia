# Biblioteca de Mídia

Site simples com atalhos para playlists do YouTube (louvor, músicas e vídeos).

## Como adicionar uma playlist

1. Abra o arquivo `playlists.js` (no GitHub, clique no arquivo e depois no lápis ✏️ para editar).
2. Copie um bloco `{ ... },` e cole antes do `];` no final.
3. Troque o título, a descrição, a categoria, o tipo ("Vídeo" ou "Áudio") e o link.
4. Clique em **Commit changes**. Em um ou dois minutos o site é atualizado.

## Como adicionar uma música ou hino

1. Abra o arquivo `indice.js` e clique no lápis ✏️.
2. Acrescente uma linha no formato `#SIGLA/cantor/música/trecho`, por exemplo
   `#HI/Fernanda Brum/#?/Espírito Santo, ora por mim`.
3. Use `HI` para hino, `MU` para música e `#?` (dúvida) quando não souber a informação.
4. Clique em **Commit changes**.

As siglas ficam na Central de Legendas, no arquivo `legendas.js`. Uma sigla nova criada lá aparece sozinha no site.

## Arquivos

- `index.html` – a página
- `playlists.js` – **a lista de playlists (o único arquivo que você precisa editar)**
- `indice.js` – **o índice de músicas e hinos**
- `legendas.js` – a central de legendas (siglas HI, MU, #? e as ações M, N, V, S)
- `estilo.css` – cores e aparência
- `app.js` e `indice-app.js` – montam os cartões, a busca e os filtros
