// Lê o índice (indice.js) usando a Central de Legendas (legendas.js). Não precisa editar aqui.
(function () {
  const DESC = LEGENDAS.desconhecido.sigla;

  // Separa as linhas: cada uma começa com #SIGLA/ (ex.: #HI/ ou #MU/). O "#?" não separa.
  function lerIndice(texto) {
    return texto
      .split(/#(?=[A-Za-z]+\/)/)
      .map((t) => t.trim().replace(/#$/, "").trim())
      .filter(Boolean)
      .map((t) => {
        const c = t.split("/").map((x) => x.trim());
        const sigla = c[0].toUpperCase();
        let cantor = DESC, musica = DESC, trecho = "";
        if (c.length >= 4) {
          [cantor, musica] = [c[1], c[2]];
          trecho = c.slice(3).join("/");
        } else if (c.length === 3) {
          cantor = c[1]; // falta um campo: o último é o trecho e a música fica como "não sei"
          trecho = c[2];
        } else if (c.length === 2) {
          trecho = c[1];
        }
        return { sigla, cantor, musica, trecho };
      });
  }

  const itens = lerIndice(INDICE);
  const lista = document.getElementById("indice-lista");
  const busca = document.getElementById("indice-busca");
  const filtros = document.getElementById("indice-filtros");
  const contador = document.getElementById("indice-contador");
  let tipoAtual = "Todos";

  const semAcento = (t) =>
    (t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const nomeTipo = (s) => (LEGENDAS.tipos[s] ? LEGENDAS.tipos[s].nome : s);
  const conhecido = (v) => v && v !== DESC;

  ["Todos", ...new Set(itens.map((i) => i.sigla))].forEach((s) => {
    const b = document.createElement("button");
    b.type = "button";
    b.dataset.sigla = s;
    b.textContent = s === "Todos" ? "Todos" : nomeTipo(s) + "s";
    b.addEventListener("click", () => { tipoAtual = s; desenhar(); });
    filtros.appendChild(b);
  });

  function campo(rotulo, valor) {
    const d = document.createElement("div");
    d.className = "campo";
    const r = document.createElement("span");
    r.className = "rotulo";
    r.textContent = rotulo;
    const v = document.createElement("span");
    if (conhecido(valor)) v.textContent = valor;
    else { v.textContent = DESC; v.className = "desconhecido"; v.title = LEGENDAS.desconhecido.nome; }
    d.append(r, v);
    return d;
  }

  function desenhar() {
    const termo = semAcento(busca.value.trim());
    [...filtros.children].forEach((b) => b.classList.toggle("ativo", b.dataset.sigla === tipoAtual));
    const vis = itens.filter((i) =>
      (tipoAtual === "Todos" || i.sigla === tipoAtual) &&
      semAcento([nomeTipo(i.sigla), i.cantor, i.musica, i.trecho].join(" ")).includes(termo)
    );

    lista.innerHTML = "";
    vis.forEach((i) => {
      const card = document.createElement("article");
      card.className = "cartao musica";

      const icone = document.createElement("div");
      icone.className = "icone";
      icone.textContent = LEGENDAS.tipos[i.sigla] ? LEGENDAS.tipos[i.sigla].icone : "🎶";
      icone.title = nomeTipo(i.sigla);

      const corpo = document.createElement("div");
      corpo.className = "corpo";
      const h2 = document.createElement("h2");
      const temNome = conhecido(i.musica);
      // Sem o nome da música, o trecho vira o título do cartão.
      h2.textContent = temNome ? i.musica : (i.trecho ? "“" + i.trecho + "”" : DESC);
      if (!temNome) h2.className = "trecho";
      const trecho = document.createElement("p");
      trecho.className = "trecho";
      trecho.textContent = temNome && i.trecho ? "“" + i.trecho + "”" : "";
      const campos = document.createElement("div");
      campos.className = "campos";
      campos.append(campo("Tipo", i.sigla + " · " + nomeTipo(i.sigla)), campo("Cantor", i.cantor), campo("Música", i.musica));
      corpo.append(h2, trecho, campos);

      const q = [i.cantor, i.musica].filter(conhecido).join(" ") || i.trecho;
      const link = document.createElement("a");
      link.className = "abrir";
      link.href = "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Procurar ▶";

      card.append(icone, corpo, link);
      lista.appendChild(card);
    });
    contador.textContent = vis.length === 1 ? "1 música" : vis.length + " músicas";
    if (!vis.length) lista.innerHTML = '<p class="vazio">Nenhuma música encontrada.</p>';
  }

  // Central de legendas
  const central = document.getElementById("central-legendas");
  const linhas = [
    ...Object.entries(LEGENDAS.tipos).map(([s, t]) => [s, t.icone + " " + t.nome, "Tipo de áudio"]),
    ...Object.entries(LEGENDAS.acoes || {}).map(([s, n]) => [s, n, "Ação"]),
    [DESC, LEGENDAS.desconhecido.nome, "Qualquer campo"],
    ["🎬", "Vídeo", "Tipo de playlist"],
    ["🎵", "Áudio", "Tipo de playlist"],
  ];
  const tbody = central.querySelector("tbody");
  linhas.forEach((l) => {
    const tr = document.createElement("tr");
    l.forEach((v, k) => {
      const td = document.createElement("td");
      td.textContent = v;
      if (k === 0) td.className = "sigla";
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
  const ordem = document.getElementById("ordem-campos");
  LEGENDAS.ordem.forEach((o) => {
    const li = document.createElement("li");
    li.textContent = o;
    ordem.appendChild(li);
  });

  busca.addEventListener("input", desenhar);
  desenhar();
})();
