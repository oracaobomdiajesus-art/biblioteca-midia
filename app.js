// Monta os cartões a partir de playlists.js. Não precisa editar aqui.
(function () {
  const lista = document.getElementById("lista");
  const busca = document.getElementById("busca");
  const filtros = document.getElementById("filtros");
  const contador = document.getElementById("contador");
  let categoriaAtual = "Todas";

  const semAcento = (t) =>
    (t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  const categorias = ["Todas", ...new Set(PLAYLISTS.map((p) => p.categoria).filter(Boolean))];

  categorias.forEach((cat) => {
    const b = document.createElement("button");
    b.textContent = cat;
    b.type = "button";
    b.addEventListener("click", () => {
      categoriaAtual = cat;
      desenhar();
    });
    filtros.appendChild(b);
  });

  function desenhar() {
    const termo = semAcento(busca.value.trim());
    [...filtros.children].forEach((b) =>
      b.classList.toggle("ativo", b.textContent === categoriaAtual)
    );

    const visiveis = PLAYLISTS.filter((p) => {
      const naCategoria = categoriaAtual === "Todas" || p.categoria === categoriaAtual;
      const texto = semAcento([p.titulo, p.descricao, p.categoria, p.tipo].join(" "));
      return naCategoria && texto.includes(termo);
    });

    lista.innerHTML = "";
    visiveis.forEach((p) => {
      const a = document.createElement("a");
      a.className = "cartao";
      a.href = p.link;
      a.target = "_blank";
      a.rel = "noopener";

      const icone = document.createElement("div");
      icone.className = "icone";
      icone.textContent = p.tipo === "Vídeo" ? "🎬" : "🎵";

      const corpo = document.createElement("div");
      corpo.className = "corpo";
      const h2 = document.createElement("h2");
      h2.textContent = p.titulo;
      const desc = document.createElement("p");
      desc.textContent = p.descricao || "";
      const tags = document.createElement("div");
      tags.className = "tags";
      [p.categoria, p.tipo].filter(Boolean).forEach((t) => {
        const s = document.createElement("span");
        s.textContent = t;
        tags.appendChild(s);
      });
      corpo.append(h2, desc, tags);

      const abrir = document.createElement("span");
      abrir.className = "abrir";
      abrir.textContent = "Abrir ▶";

      a.append(icone, corpo, abrir);
      lista.appendChild(a);
    });

    contador.textContent =
      visiveis.length === 1 ? "1 playlist" : visiveis.length + " playlists";
    if (!visiveis.length) {
      lista.innerHTML = '<p class="vazio">Nenhuma playlist encontrada.</p>';
    }
  }

  busca.addEventListener("input", desenhar);
  desenhar();
})();
