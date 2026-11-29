/**
 * Prof. Lucas Leniar — Sistema Interativo, Busca Global, Laboratórios Didáticos e Motion
 * JavaScript puro sem dependências externas. 100% progressivo, acessível e compatível com GitHub Pages.
 */
(function () {
  "use strict";

  var root = document.documentElement;
  var prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isDesktopPointer =
    window.matchMedia && window.matchMedia("(pointer: fine)").matches;

  root.classList.remove("no-js");
  root.classList.add("js-ready");

  /* ========================================================================
     1. Aprimoramento do Cabeçalho: Dropdown "Educação" + Busca Rápida (Ctrl+K)
     ======================================================================== */
  var siteNav = document.querySelector(".site-nav");
  if (siteNav) {
    var eduLink = siteNav.querySelector('a[href="/educacao/"]');
    if (eduLink && !eduLink.closest(".nav-dropdown")) {
      var dropdown = document.createElement("div");
      dropdown.className = "nav-dropdown";

      eduLink.parentNode.insertBefore(dropdown, eduLink);
      eduLink.classList.add("nav-dropdown-trigger");
      eduLink.innerHTML =
        '<span>Educação</span>' +
        '<svg class="nav-dropdown-caret" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
        '<path d="M4 6L8 10L12 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>' +
        "</svg>";
      dropdown.appendChild(eduLink);

      var panel = document.createElement("div");
      panel.className = "nav-dropdown-panel";
      panel.setAttribute("aria-label", "Subseções de Educação");
      panel.innerHTML =
        '<a class="nav-dropdown-item" href="/educacao/">' +
        '  <span class="nav-dropdown-icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M3 7L12 3L21 7L12 11L3 7Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M6 9.5V15.5C6 17.2 8.7 19 12 19C15.3 19 18 17.2 18 15.5V9.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></span>' +
        '  <span><span class="nav-dropdown-title">Práticas Educacionais</span><span class="nav-dropdown-desc">Metodologias ativas, educação digital e eixos da Computação.</span></span>' +
        "</a>" +
        '<a class="nav-dropdown-item" href="/pensamento-computacional/">' +
        '  <span class="nav-dropdown-icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.7"/><rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.7"/><rect x="8.5" y="14" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.7"/><path d="M6.5 10V12H17.5V10M12 12V14" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></span>' +
        '  <span><span class="nav-dropdown-title">Pensamento Computacional</span><span class="nav-dropdown-desc">Quatro pilares e laboratório interativo de algoritmo desplugado.</span></span>' +
        "</a>" +
        '<a class="nav-dropdown-item" href="/robotica-educacional/">' +
        '  <span class="nav-dropdown-icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="6" y="6" width="12" height="12" rx="2" stroke="currentColor" stroke-width="1.7"/><path d="M9 3V6M15 3V6M9 18V21M15 18V21M3 9H6M3 15H6M18 9H21M18 15H21" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></span>' +
        '  <span><span class="nav-dropdown-title">Robótica Educacional</span><span class="nav-dropdown-desc">Arduino, ESP32, sensores e simulador interativo multimodo.</span></span>' +
        "</a>";
      dropdown.appendChild(panel);
    }
  }

  /* Índice completo do site para Busca Rápida (Ctrl+K) */
  var siteSearchIndex = [
    {
      title: "Início — Prof. Lucas Leniar",
      category: "Página Principal",
      url: "/",
      desc: "Apresentação institucional, retrato oficial, formação e acesso rápido às páginas do portfólio.",
      keywords: "inicio home lucas leniar reserva parana professor computacao"
    },
    {
      title: "Sobre Lucas Mercer Leniar",
      category: "Institucional",
      url: "/sobre/",
      desc: "Trajetória pessoal, formação na UTFPR, visão sobre educação e áreas de interesse.",
      keywords: "sobre biografia perfil trajetoria utfpr reserva parana visao docente"
    },
    {
      title: "Educação e Práticas Pedagógicas",
      category: "Educação",
      url: "/educacao/",
      desc: "Metodologias ativas, aprendizagem baseada em projetos, cultura digital e BNCC Computação.",
      keywords: "educacao pedagogia metodologias ativas projetos cidadania digital bncc escola"
    },
    {
      title: "Pensamento Computacional + Laboratório 5×5",
      category: "Educação · Interativo",
      url: "/pensamento-computacional/",
      desc: "Decomposição, padrões, abstração, algoritmos e simulador interativo de algoritmo desplugado.",
      keywords: "pensamento computacional decomposicao padroes abstracao algoritmos desplugada laboratorio malha"
    },
    {
      title: "Robótica Educacional + Simulador Multimodo",
      category: "Educação · Interativo",
      url: "/robotica-educacional/",
      desc: "Arduino, ESP32, sensores ultrassônico, LDR e umidade do solo com simulador em tempo real.",
      keywords: "robotica arduino esp32 sensores servo motor hc-sr04 ldr umidade simulador automacao iot"
    },
    {
      title: "Portfólio de Projetos",
      category: "Portfólio",
      url: "/projetos/",
      desc: "Catálogo filtrável com fichas pedagógicas e técnicas de robótica, tecnologia assistiva e sistemas.",
      keywords: "projetos portfolio fichas robotica assistiva sistemas web repositorio github"
    },
    {
      title: "Tecnologia Aplicada à Educação",
      category: "Tecnologia",
      url: "/tecnologia/",
      desc: "Desenvolvimento web semântico, sistemas, bancos de dados, Linux, software livre e IoT.",
      keywords: "tecnologia html css javascript linux software livre sql banco de dados git sistemas iot"
    },
    {
      title: "Scripts para Linux (.sh) — Bash & Automação",
      category: "Tecnologia · Linux",
      url: "/scripts/",
      desc: "Área protegida por senha com rotinas Bash (.sh) para automação de laboratórios GNU/Linux.",
      keywords: "scripts linux bash shell sh laboratorio automacao debian ubuntu terminal"
    },
    {
      title: "Formação Acadêmica e Técnica",
      category: "Currículo",
      url: "/formacao/",
      desc: "Licenciatura em Computação (UTFPR, prev. 2027), docência SEED-PR (PSS 2026), Linux e Full-Stack.",
      keywords: "formacao academica graduacao licenciatura computacao utfpr seed-pr pss 2026 tecnico informatica linux full-stack curriculo"
    },
    {
      title: "UTFPR — Portal Acadêmico (Licenciatura em Computação)",
      category: "Universidade · UTFPR",
      url: "/utfpr/",
      desc: "Acesso ao Portal Acadêmico UTFPR (Campus Ponta Grossa) e informações do curso de Licenciatura em Computação.",
      keywords: "utfpr ponta grossa portal academico licenciatura computacao universidade federal parana"
    },
    {
      title: "Contato e Parcerias Educacionais",
      category: "Contato",
      url: "/contato/",
      desc: "E-mail oficial lucasleniar@gmail.com, localização em Reserva/PR e envio direto de mensagens.",
      keywords: "contato email lucasleniar oficinas palestras parceria escolar reserva parana"
    },
    {
      title: "Tecnologia Assistiva e Inclusão Escolar",
      category: "Projeto · Acessibilidade",
      url: "/projetos/#tecnologia-assistiva",
      desc: "Adaptações acessíveis de baixo custo, alto contraste WCAG e dispositivos inclusivos.",
      keywords: "tecnologia assistiva inclusao acessibilidade wcag botoes tateis adaptacoes"
    }
  ];

  var headerActions = document.querySelector(".header-actions");
  var searchModal = null;
  var searchInput = null;
  var searchResultsBox = null;
  var lastFocusedBeforeModal = null;
  var activeSearchIdx = 0;

  var buildSearchModal = function () {
    if (searchModal) {
      return;
    }
    searchModal = document.createElement("div");
    searchModal.className = "modal-backdrop";
    searchModal.id = "site-search-modal";
    searchModal.setAttribute("role", "dialog");
    searchModal.setAttribute("aria-modal", "true");
    searchModal.setAttribute("aria-label", "Busca rápida no site");
    searchModal.hidden = true;

    searchModal.innerHTML =
      '<div class="modal-dialog">' +
      '  <div class="search-input-row">' +
      '    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2"/><path d="M20 20L16.2 16.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
      '    <input type="search" class="search-modal-input" id="global-search-input" placeholder="Buscar páginas, robótica, Arduino, UTFPR, projetos, laboratórios..." autocomplete="off" aria-label="Digite para buscar no site" />' +
      '    <button type="button" class="modal-close-btn" data-close-search aria-label="Fechar busca">' +
      '      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 4L12 12M12 4L4 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' +
      "    </button>" +
      "  </div>" +
      '  <div class="search-results" id="global-search-results" role="listbox" aria-label="Resultados encontrados"></div>' +
      '  <div class="search-footer">' +
      '    <span>Navegue com ↑ ↓ e pressione Enter para abrir</span>' +
      '    <span>Esc para fechar</span>' +
      "  </div>" +
      "</div>";

    document.body.appendChild(searchModal);
    searchInput = searchModal.querySelector("#global-search-input");
    searchResultsBox = searchModal.querySelector("#global-search-results");

    searchModal.addEventListener("click", function (event) {
      if (event.target === searchModal || event.target.closest("[data-close-search]")) {
        closeSearchModal();
      }
    });

    searchInput.addEventListener("input", function () {
      activeSearchIdx = 0;
      renderSearchResults(searchInput.value);
    });

    searchInput.addEventListener("keydown", function (event) {
      var links = searchResultsBox.querySelectorAll(".search-result-item");
      if (event.key === "ArrowDown" && links.length > 0) {
        event.preventDefault();
        activeSearchIdx = (activeSearchIdx + 1) % links.length;
        highlightSearchResult(links);
      } else if (event.key === "ArrowUp" && links.length > 0) {
        event.preventDefault();
        activeSearchIdx = (activeSearchIdx - 1 + links.length) % links.length;
        highlightSearchResult(links);
      } else if (event.key === "Enter" && links[activeSearchIdx]) {
        event.preventDefault();
        window.location.href = links[activeSearchIdx].getAttribute("href");
      }
    });
  };

  var normalizeText = function (str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  };

  var highlightSearchResult = function (links) {
    links.forEach(function (link, idx) {
      var active = idx === activeSearchIdx;
      link.classList.toggle("is-focused", active);
      if (active) {
        link.scrollIntoView({ block: "nearest" });
      }
    });
  };

  var renderSearchResults = function (query) {
    if (!searchResultsBox) {
      return;
    }
    var q = normalizeText(query).trim();
    var matches = siteSearchIndex.filter(function (item) {
      if (!q) {
        return true;
      }
      var hay = normalizeText(item.title + " " + item.category + " " + item.desc + " " + item.keywords);
      return hay.indexOf(q) !== -1;
    });

    if (matches.length === 0) {
      searchResultsBox.innerHTML =
        '<div class="search-empty">Nenhum conteúdo encontrado para "' +
        query.replace(/</g, "&lt;") +
        '". Tente termos como Robótica, Arduino, UTFPR, Projetos ou Linux.</div>';
      return;
    }

    searchResultsBox.innerHTML = matches
      .slice(0, 8)
      .map(function (item, idx) {
        return (
          '<a class="search-result-item' +
          (idx === activeSearchIdx ? " is-focused" : "") +
          '" href="' +
          item.url +
          '" role="option">' +
          "<div>" +
          '<span class="search-result-cat">' +
          item.category +
          "</span>" +
          '<span class="search-result-title">' +
          item.title +
          "</span>" +
          '<span class="search-result-desc">' +
          item.desc +
          "</span>" +
          "</div>" +
          '<span aria-hidden="true" style="color:var(--brand-blue);font-weight:700">→</span>' +
          "</a>"
        );
      })
      .join("");
  };

  var openSearchModal = function () {
    buildSearchModal();
    lastFocusedBeforeModal = document.activeElement;
    searchModal.hidden = false;
    window.requestAnimationFrame(function () {
      searchModal.classList.add("is-open");
    });
    activeSearchIdx = 0;
    searchInput.value = "";
    renderSearchResults("");
    searchInput.focus();
  };

  var closeSearchModal = function () {
    if (!searchModal || searchModal.hidden) {
      return;
    }
    searchModal.classList.remove("is-open");
    window.setTimeout(function () {
      searchModal.hidden = true;
      if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
        lastFocusedBeforeModal.focus();
      }
    }, 170);
  };

  if (headerActions && !headerActions.querySelector(".search-trigger")) {
    var searchBtn = document.createElement("button");
    searchBtn.type = "button";
    searchBtn.className = "search-trigger";
    searchBtn.setAttribute("aria-label", "Abrir busca rápida do site (Ctrl+K)");
    searchBtn.innerHTML =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2"/><path d="M20 20L16.2 16.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
      '<span class="search-label">Buscar</span>' +
      '<kbd class="search-kbd">Ctrl K</kbd>';
    searchBtn.addEventListener("click", openSearchModal);
    headerActions.insertBefore(searchBtn, headerActions.firstChild);
  }

  document.addEventListener("keydown", function (event) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (searchModal && !searchModal.hidden) {
        closeSearchModal();
      } else {
        openSearchModal();
      }
    } else if (event.key === "Escape") {
      closeSearchModal();
      closeProjectModal();
    }
  });

  /* ========================================================================
     2. Barra de progresso de leitura, cabeçalho sticky, parallax e voltar ao topo
     ======================================================================== */
  var header = document.querySelector(".site-header");
  var progressBar = null;
  var parallaxNodes = Array.prototype.slice.call(
    document.querySelectorAll("[data-parallax]")
  );

  var backToTopBtn = document.createElement("button");
  backToTopBtn.type = "button";
  backToTopBtn.className = "back-to-top";
  backToTopBtn.setAttribute("aria-label", "Voltar ao topo da página");
  backToTopBtn.innerHTML =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
    '<path d="M12 19V5M12 5L6 11M12 5L18 11" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
    "</svg>";
  document.body.appendChild(backToTopBtn);

  backToTopBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
  });

  if (header) {
    progressBar = document.createElement("div");
    progressBar.className = "scroll-progress";
    progressBar.setAttribute("aria-hidden", "true");
    header.appendChild(progressBar);
  }

  var timelines = Array.prototype.slice.call(document.querySelectorAll(".timeline"));
  var timelineBars = timelines.map(function (tl) {
    var existing = tl.querySelector(".timeline-progress");
    if (existing) {
      return { tl: tl, bar: existing };
    }
    var bar = document.createElement("span");
    bar.className = "timeline-progress";
    bar.setAttribute("aria-hidden", "true");
    tl.insertBefore(bar, tl.firstChild);
    return { tl: tl, bar: bar };
  });

  var scrollTicking = false;
  var updateScrollEffects = function () {
    var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    var docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    var ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

    if (header) {
      header.classList.toggle("is-scrolled", scrollTop > 14);
    }
    if (progressBar) {
      progressBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    }

    backToTopBtn.classList.toggle("is-visible", scrollTop > 420);

    var vh = window.innerHeight || 800;
    timelineBars.forEach(function (entry) {
      if (prefersReducedMotion) {
        entry.bar.style.transform = "scaleY(1)";
        return;
      }
      var rect = entry.tl.getBoundingClientRect();
      var start = vh * 0.78;
      var progress = (start - rect.top) / Math.max(rect.height, 1);
      var clamped = Math.min(Math.max(progress, 0.08), 1);
      entry.bar.style.transform = "scaleY(" + clamped.toFixed(3) + ")";
    });

    if (!prefersReducedMotion && isDesktopPointer && window.innerWidth > 920) {
      parallaxNodes.forEach(function (node) {
        var speed = parseFloat(node.getAttribute("data-parallax") || "0.06");
        var offset = Math.min(scrollTop * speed, 48);
        node.style.transform = "translate3d(0, " + offset.toFixed(1) + "px, 0)";
      });
    } else if (parallaxNodes.length > 0) {
      parallaxNodes.forEach(function (node) {
        node.style.transform = "";
      });
    }

    scrollTicking = false;
  };

  window.addEventListener(
    "scroll",
    function () {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateScrollEffects);
        scrollTicking = true;
      }
    },
    { passive: true }
  );
  updateScrollEffects();

  /* ========================================================================
     3. Canvas interativo de programação no fundo do Hero (Scratch + VS Code)
     ======================================================================== */
  var heroSection = document.querySelector(".hero");
  if (heroSection && !prefersReducedMotion) {
    var canvas = document.createElement("canvas");
    canvas.className = "hero-canvas";
    canvas.setAttribute("aria-hidden", "true");
    heroSection.insertBefore(canvas, heroSection.firstChild);

    var ctx = canvas.getContext("2d");
    if (ctx) {
      var nodes = [];
      var items = [];
      var ripples = [];
      var pointer = { x: -999, y: -999, active: false };
      var smoothPointer = { x: -999, y: -999 };
      var heroVisible = true;
      var w = 0;
      var h = 0;

      var POINTER_RADIUS = 295;
      var NODE_LINK_DIST = 185;

      var SCRATCH_DEFS = [
        { pre: "mova", slot: "10", post: "passos", fill: "#1482F6", edge: "#0E62C4" },
        { pre: "repita", slot: "10", post: "vezes", fill: "#0B2246", edge: "#07152B" },
        { pre: "gire", slot: "15°", post: "dir", fill: "#1482F6", edge: "#0E62C4" },
        { pre: "diga", slot: "Olá!", post: "", fill: "#36414B", edge: "#222B33" },
        { pre: "se", slot: "sensor", post: "então", fill: "#0B2246", edge: "#07152B" },
        { pre: "tocando", slot: "cor", post: "?", fill: "#0A7485", edge: "#075764" },
        { pre: "sempre", slot: "", post: "executar", fill: "#1482F6", edge: "#0E62C4" },
        { pre: "espere", slot: "1", post: "seg", fill: "#36414B", edge: "#222B33" }
      ];

      var VSCODE_DEFS = [
        { ln: "01", tokens: [{ t: "<", c: "#8BA1B8" }, { t: "h1", c: "#1AD8F2" }, { t: ">", c: "#8BA1B8" }, { t: "Olá!", c: "#FFFFFF" }, { t: "</", c: "#8BA1B8" }, { t: "h1", c: "#1AD8F2" }, { t: ">", c: "#8BA1B8" }] },
        { ln: "02", tokens: [{ t: "<", c: "#8BA1B8" }, { t: "p", c: "#1AD8F2" }, { t: ">", c: "#8BA1B8" }, { t: "Oi, turma!", c: "#FFFFFF" }, { t: "</", c: "#8BA1B8" }, { t: "p", c: "#1AD8F2" }, { t: ">", c: "#8BA1B8" }] },
        { ln: "03", tokens: [{ t: "<", c: "#8BA1B8" }, { t: "button", c: "#1AD8F2" }, { t: ">", c: "#8BA1B8" }, { t: "Jogar", c: "#7EEAFA" }, { t: "</", c: "#8BA1B8" }, { t: "button", c: "#1AD8F2" }, { t: ">", c: "#8BA1B8" }] },
        { ln: "04", tokens: [{ t: "print", c: "#7CC0FB" }, { t: "(", c: "#FFFFFF" }, { t: "\"Olá!\"", c: "#1AD8F2" }, { t: ")", c: "#FFFFFF" }] },
        { ln: "05", tokens: [{ t: "color", c: "#1AD8F2" }, { t: ": ", c: "#FFFFFF" }, { t: "blue", c: "#7CC0FB" }, { t: ";", c: "#FFFFFF" }] },
        { ln: "06", tokens: [{ t: "pontos", c: "#1AD8F2" }, { t: " = ", c: "#FFFFFF" }, { t: "10", c: "#7CC0FB" }] },
        { ln: "07", tokens: [{ t: "<", c: "#8BA1B8" }, { t: "img ", c: "#1AD8F2" }, { t: "src=", c: "#7CC0FB" }, { t: "\"robo.png\"", c: "#FFFFFF" }, { t: ">", c: "#8BA1B8" }] },
        { ln: "08", tokens: [{ t: "alert", c: "#7CC0FB" }, { t: "(", c: "#FFFFFF" }, { t: "\"Boa!\"", c: "#1AD8F2" }, { t: ");", c: "#FFFFFF" }] }
      ];

      var drawRoundedRect = function (c, x, y, width, height, r) {
        c.beginPath();
        c.moveTo(x + r, y);
        c.lineTo(x + width - r, y);
        c.quadraticCurveTo(x + width, y, x + width, y + r);
        c.lineTo(x + width, y + height - r);
        c.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
        c.lineTo(x + r, y + height);
        c.quadraticCurveTo(x, y + height, x, y + height - r);
        c.lineTo(x, y + r);
        c.quadraticCurveTo(x, y, x + r, y);
        c.closePath();
      };

      /* Desenha um bloco autêntico estilo Scratch com encaixe superior e inferior */
      var drawScratchBlock = function (c, item, proximity) {
        var def = item.def;
        var bw = item.bw;
        var bh = 30;
        var r = 6;
        var nx = 14;
        var nw = 18;
        var nd = 4;

        c.save();
        c.translate(item.x, item.y);
        c.rotate(item.angle + item.tiltAngle);
        var sc = item.baseScale + proximity * 0.22;
        c.scale(sc, sc);
        c.globalAlpha = Math.min(0.92, item.baseAlpha + proximity * 0.62);

        if (proximity > 0.12) {
          c.shadowColor = def.fill;
          c.shadowBlur = 14 * proximity;
        }

        var ox = -bw / 2;
        var oy = -bh / 2;

        c.beginPath();
        c.moveTo(ox + r, oy);
        c.lineTo(ox + nx, oy);
        c.lineTo(ox + nx + 3, oy + nd);
        c.lineTo(ox + nx + nw - 3, oy + nd);
        c.lineTo(ox + nx + nw, oy);
        c.lineTo(ox + bw - r, oy);
        c.quadraticCurveTo(ox + bw, oy, ox + bw, oy + r);
        c.lineTo(ox + bw, oy + bh - r);
        c.quadraticCurveTo(ox + bw, oy + bh, ox + bw - r, oy + bh);
        c.lineTo(ox + nx + nw, oy + bh);
        c.lineTo(ox + nx + nw - 3, oy + bh + nd);
        c.lineTo(ox + nx + 3, oy + bh + nd);
        c.lineTo(ox + nx, oy + bh);
        c.lineTo(ox + r, oy + bh);
        c.quadraticCurveTo(ox, oy + bh, ox, oy + bh - r);
        c.lineTo(ox, oy + r);
        c.quadraticCurveTo(ox, oy, ox + r, oy);
        c.closePath();

        c.fillStyle = def.fill;
        c.fill();
        c.shadowBlur = 0;
        c.lineWidth = 1.25;
        c.strokeStyle = def.edge;
        c.stroke();

        /* Texto + pílula interna de valor estilo Scratch */
        c.font = '600 11px "Plus Jakarta Sans", system-ui, sans-serif';
        c.textBaseline = "middle";
        var cursorX = ox + 10;
        var midY = oy + bh / 2 + 0.5;

        c.fillStyle = "#FFFFFF";
        c.fillText(def.pre, cursorX, midY);
        cursorX += c.measureText(def.pre).width + 6;

        if (def.slot) {
          var slotW = c.measureText(def.slot).width + 12;
          drawRoundedRect(c, cursorX, midY - 8.5, slotW, 17, 8.5);
          c.fillStyle = "rgba(255, 255, 255, 0.94)";
          c.fill();
          c.fillStyle = "#0B2246";
          c.fillText(def.slot, cursorX + 6, midY);
          cursorX += slotW + 6;
        }

        if (def.post) {
          c.fillStyle = "#FFFFFF";
          c.fillText(def.post, cursorX, midY);
        }

        c.restore();
      };

      /* Desenha um mini card de editor estilo Visual Studio Code */
      var drawVSCodeChip = function (c, item, proximity) {
        var def = item.def;
        var bw = item.bw;
        var bh = 32;
        var ox = -bw / 2;
        var oy = -bh / 2;

        c.save();
        c.translate(item.x, item.y);
        c.rotate(item.angle + item.tiltAngle);
        var sc = item.baseScale + proximity * 0.22;
        c.scale(sc, sc);
        c.globalAlpha = Math.min(0.94, item.baseAlpha + proximity * 0.64);

        if (proximity > 0.12) {
          c.shadowColor = "rgba(20, 130, 246, 0.55)";
          c.shadowBlur = 16 * proximity;
        }

        /* Corpo escuro do editor VS Code */
        drawRoundedRect(c, ox, oy, bw, bh, 7);
        c.fillStyle = "#0B2246";
        c.fill();
        c.shadowBlur = 0;
        c.lineWidth = proximity > 0.15 ? 1.4 : 1;
        c.strokeStyle =
          proximity > 0.15
            ? "rgba(26, 216, 242, " + (0.48 + proximity * 0.5).toFixed(2) + ")"
            : "rgba(20, 130, 246, 0.45)";
        c.stroke();

        /* Faixa lateral da marca VS Code (fita geométrica minimalista) */
        c.save();
        c.translate(ox + 11, oy + bh / 2);
        c.strokeStyle = "#1482F6";
        c.lineWidth = 1.7;
        c.lineCap = "round";
        c.lineJoin = "round";
        c.beginPath();
        c.moveTo(-4, -3.5);
        c.lineTo(3.5, 4.5);
        c.lineTo(6.5, 2.5);
        c.lineTo(6.5, -2.5);
        c.lineTo(3.5, -4.5);
        c.lineTo(-4, 3.5);
        c.stroke();
        c.restore();

        /* Número de linha discreto + separador */
        c.font = '500 10.5px "IBM Plex Mono", ui-monospace, monospace';
        c.textBaseline = "middle";
        var midY = oy + bh / 2 + 0.5;
        c.fillStyle = "rgba(26, 216, 242, 0.65)";
        c.fillText(def.ln, ox + 22, midY);

        /* Tokens com syntax highlight */
        var tx = ox + 40;
        for (var k = 0; k < def.tokens.length; k++) {
          var tok = def.tokens[k];
          c.fillStyle = tok.c;
          c.fillText(tok.t, tx, midY);
          tx += c.measureText(tok.t).width;
        }

        c.restore();
      };

      var initField = function () {
        var rect = heroSection.getBoundingClientRect();
        w = Math.max(rect.width, 320);
        h = Math.max(rect.height, 360);
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        var isCompact = w < 760;

        /* Nós luminosos da rede (paleta oficial: Azul Marinho, Azul Elétrico, Ciano Digital, Grafite) */
        var nodePalette = [
          "rgba(20, 130, 246, 0.45)",
          "rgba(26, 216, 242, 0.52)",
          "rgba(11, 34, 70, 0.36)",
          "rgba(54, 65, 75, 0.34)"
        ];
        var nodeCount = isCompact ? 16 : Math.min(Math.max(Math.floor(w / 38), 24), 38);
        nodes = [];
        for (var i = 0; i < nodeCount; i++) {
          nodes.push({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.42,
            vy: (Math.random() - 0.5) * 0.42,
            r: 2.8 + Math.random() * 2.4,
            color: nodePalette[i % nodePalette.length]
          });
        }

        /* Blocos Scratch + Chips VS Code distribuídos em grade estratificada */
        items = [];
        var cols = isCompact ? 2 : 4;
        var rows = isCompact ? 3 : 3;
        var total = cols * rows;
        var cellW = w / cols;
        var cellH = h / rows;

        for (var idx = 0; idx < total; idx++) {
          var col = idx % cols;
          var row = Math.floor(idx / cols);
          var isScratch = idx % 2 === 0;
          var def = isScratch
            ? SCRATCH_DEFS[Math.floor(idx / 2) % SCRATCH_DEFS.length]
            : VSCODE_DEFS[Math.floor(idx / 2) % VSCODE_DEFS.length];

          var bw = 128;
          if (isScratch) {
            ctx.font = '600 11px "Plus Jakarta Sans", system-ui, sans-serif';
            var sw = 20 + ctx.measureText(def.pre).width;
            if (def.slot) sw += ctx.measureText(def.slot).width + 24;
            if (def.post) sw += ctx.measureText(def.post).width + 6;
            bw = Math.max(102, Math.ceil(sw));
          } else {
            ctx.font = '500 10.5px "IBM Plex Mono", ui-monospace, monospace';
            var vw = 52;
            for (var t = 0; t < def.tokens.length; t++) {
              vw += ctx.measureText(def.tokens[t].t).width;
            }
            bw = Math.max(134, Math.ceil(vw));
          }

          items.push({
            kind: isScratch ? "scratch" : "vscode",
            def: def,
            bw: bw,
            x: col * cellW + cellW * (0.22 + Math.random() * 0.56),
            y: row * cellH + cellH * (0.22 + Math.random() * 0.56),
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.28,
            angle: (Math.random() - 0.5) * 0.14,
            tiltAngle: 0,
            baseScale: isCompact ? 0.84 : 0.94 + Math.random() * 0.12,
            baseAlpha: isCompact ? 0.24 : 0.28 + Math.random() * 0.08
          });
        }
      };

      initField();
      window.addEventListener("resize", initField);

      var updatePointer = function (clientX, clientY) {
        var r = heroSection.getBoundingClientRect();
        pointer.x = clientX - r.left;
        pointer.y = clientY - r.top;
        pointer.active = true;
        if (smoothPointer.x < -500) {
          smoothPointer.x = pointer.x;
          smoothPointer.y = pointer.y;
        }
      };

      heroSection.addEventListener("pointermove", function (e) {
        updatePointer(e.clientX, e.clientY);
      });

      heroSection.addEventListener("pointerleave", function () {
        pointer.active = false;
      });

      heroSection.addEventListener(
        "touchmove",
        function (e) {
          if (e.touches && e.touches.length > 0) {
            updatePointer(e.touches[0].clientX, e.touches[0].clientY);
          }
        },
        { passive: true }
      );

      heroSection.addEventListener("pointerdown", function (e) {
        if (e.target && e.target.closest && e.target.closest("a, button, input")) return;
        var r = heroSection.getBoundingClientRect();
        var rx = e.clientX - r.left;
        var ry = e.clientY - r.top;
        ripples.push({ x: rx, y: ry, radius: 12, maxRadius: 270, alpha: 0.45 });
        updatePointer(e.clientX, e.clientY);
      });

      if ("IntersectionObserver" in window) {
        var heroObs = new IntersectionObserver(function (entries) {
          heroVisible = entries[0].isIntersecting;
        });
        heroObs.observe(heroSection);
      }

      var renderHeroNet = function () {
        if (heroVisible) {
          ctx.clearRect(0, 0, w, h);

          if (pointer.active) {
            smoothPointer.x += (pointer.x - smoothPointer.x) * 0.18;
            smoothPointer.y += (pointer.y - smoothPointer.y) * 0.18;
          }

          var px = pointer.active ? smoothPointer.x : -999;
          var py = pointer.active ? smoothPointer.y : -999;

          /* Halo luminoso amplo acompanhando o cursor */
          if (pointer.active) {
            var halo = ctx.createRadialGradient(px, py, 0, px, py, POINTER_RADIUS);
            halo.addColorStop(0, "rgba(26, 216, 242, 0.14)");
            halo.addColorStop(0.45, "rgba(20, 130, 246, 0.08)");
            halo.addColorStop(1, "rgba(20, 130, 246, 0)");
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(px, py, POINTER_RADIUS, 0, Math.PI * 2);
            ctx.fill();
          }

          /* Ondas de clique/toque */
          for (var rp = ripples.length - 1; rp >= 0; rp--) {
            var rip = ripples[rp];
            rip.radius += 5.2;
            rip.alpha *= 0.945;
            if (rip.radius >= rip.maxRadius || rip.alpha < 0.02) {
              ripples.splice(rp, 1);
              continue;
            }
            ctx.strokeStyle = "rgba(26, 216, 242, " + rip.alpha.toFixed(3) + ")";
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
            ctx.stroke();
          }

          /* 1. Nós da rede lógica + conexões ampliadas */
          for (var i = 0; i < nodes.length; i++) {
            var a = nodes[i];
            a.x += a.vx;
            a.y += a.vy;
            if (a.x < 8 || a.x > w - 8) a.vx *= -1;
            if (a.y < 8 || a.y > h - 8) a.vy *= -1;

            var pdx = a.x - px;
            var pdy = a.y - py;
            var pdist = Math.sqrt(pdx * pdx + pdy * pdy);

            /* Leve resposta magnética ao cursor */
            if (pointer.active && pdist < POINTER_RADIUS && pdist > 1) {
              var force = (1 - pdist / POINTER_RADIUS) * 0.45;
              a.x += (pdx / pdist) * force;
              a.y += (pdy / pdist) * force;
            }

            for (var j = i + 1; j < nodes.length; j++) {
              var b = nodes[j];
              var dx = a.x - b.x;
              var dy = a.y - b.y;
              var dist = Math.sqrt(dx * dx + dy * dy);
              if (dist < NODE_LINK_DIST) {
                var alpha = (1 - dist / NODE_LINK_DIST) * 0.2;
                ctx.strokeStyle = "rgba(20, 130, 246, " + alpha.toFixed(3) + ")";
                ctx.lineWidth = 1.1;
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();
              }
            }

            if (pointer.active && pdist < POINTER_RADIUS) {
              var pAlpha = (1 - pdist / POINTER_RADIUS) * 0.46;
              ctx.strokeStyle = "rgba(26, 216, 242, " + pAlpha.toFixed(3) + ")";
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(px, py);
              ctx.stroke();
            }

            var nearFactor = pointer.active && pdist < POINTER_RADIUS ? 1 - pdist / POINTER_RADIUS : 0;
            ctx.fillStyle = nearFactor > 0.25 ? "rgba(26, 216, 242, 0.88)" : a.color;
            ctx.beginPath();
            ctx.arc(a.x, a.y, a.r + nearFactor * 3.2, 0, Math.PI * 2);
            ctx.fill();
          }

          /* 2. Conexões ponte entre blocos Scratch e chips VS Code + cursor */
          for (var m = 0; m < items.length; m++) {
            var it = items[m];
            it.x += it.vx;
            it.y += it.vy;

            var padX = it.bw * 0.5 + 10;
            if (it.x < padX) {
              it.x = padX;
              it.vx = Math.abs(it.vx);
            } else if (it.x > w - padX) {
              it.x = w - padX;
              it.vx = -Math.abs(it.vx);
            }
            if (it.y < 28) {
              it.y = 28;
              it.vy = Math.abs(it.vy);
            } else if (it.y > h - 28) {
              it.y = h - 28;
              it.vy = -Math.abs(it.vy);
            }

            var idxX = it.x - px;
            var idxY = it.y - py;
            var idist = Math.sqrt(idxX * idxX + idxY * idxY);
            var prox = pointer.active && idist < POINTER_RADIUS ? 1 - idist / POINTER_RADIUS : 0;

            /* Empurrão suave nas ondas de clique */
            for (var rIdx = 0; rIdx < ripples.length; rIdx++) {
              var rpItem = ripples[rIdx];
              var rdx = it.x - rpItem.x;
              var rdy = it.y - rpItem.y;
              var rdist = Math.sqrt(rdx * rdx + rdy * rdy);
              if (Math.abs(rdist - rpItem.radius) < 38 && rdist > 1) {
                it.x += (rdx / rdist) * 1.15;
                it.y += (rdy / rdist) * 1.15;
                prox = Math.max(prox, 0.72);
              }
            }

            /* Repulsão sutil + inclinação dinâmica ao passar o mouse */
            if (prox > 0 && idist > 1) {
              it.x += (idxX / idist) * prox * 0.65;
              it.y += (idxY / idist) * prox * 0.65;
              var targetTilt = (idxX / POINTER_RADIUS) * 0.16;
              it.tiltAngle += (targetTilt - it.tiltAngle) * 0.14;

              ctx.save();
              ctx.setLineDash([4, 5]);
              ctx.strokeStyle =
                it.kind === "scratch"
                  ? "rgba(26, 216, 242, " + (prox * 0.55).toFixed(3) + ")"
                  : "rgba(20, 130, 246, " + (prox * 0.55).toFixed(3) + ")";
              ctx.lineWidth = 1.4;
              ctx.beginPath();
              ctx.moveTo(it.x, it.y);
              ctx.lineTo(px, py);
              ctx.stroke();
              ctx.restore();
            } else {
              it.tiltAngle += (0 - it.tiltAngle) * 0.08;
            }

            /* Conecta blocos Scratch ↔ VS Code quando ficam próximos */
            for (var n = m + 1; n < items.length; n++) {
              var other = items[n];
              if (other.kind === it.kind) continue;
              var bdx = it.x - other.x;
              var bdy = it.y - other.y;
              var bdist = Math.sqrt(bdx * bdx + bdy * bdy);
              if (bdist < 240) {
                var bridgeAlpha = (1 - bdist / 240) * (0.14 + prox * 0.34);
                ctx.strokeStyle = "rgba(26, 216, 242, " + bridgeAlpha.toFixed(3) + ")";
                ctx.lineWidth = 1.15;
                ctx.beginPath();
                ctx.moveTo(it.x, it.y);
                ctx.lineTo(other.x, other.y);
                ctx.stroke();
              }
            }

            if (it.kind === "scratch") {
              drawScratchBlock(ctx, it, prox);
            } else {
              drawVSCodeChip(ctx, it, prox);
            }
          }
        }
        window.requestAnimationFrame(renderHeroNet);
      };

      window.requestAnimationFrame(renderHeroNet);
    }
  }

  /* ========================================================================
     4. Revelação progressiva ao rolar (IntersectionObserver) + Spotlight
     ======================================================================== */
  var revealElements = document.querySelectorAll("[data-reveal]");
  if (revealElements.length > 0) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealElements.forEach(function (el) {
        el.classList.add("is-visible");
      });
    } else {
      revealElements.forEach(function (el) {
        var delay = el.getAttribute("data-delay");
        if (delay) {
          el.style.setProperty("--reveal-delay", delay + "ms");
        }
      });

      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          rootMargin: "0px 0px -6% 0px",
          threshold: 0.06
        }
      );

      revealElements.forEach(function (el) {
        observer.observe(el);
      });
    }
  }

  if (!prefersReducedMotion && isDesktopPointer) {
    var interactiveCards = document.querySelectorAll(".area-card, .pillar-card");
    interactiveCards.forEach(function (card) {
      card.addEventListener("pointermove", function (event) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", Math.round(event.clientX - rect.left) + "px");
        card.style.setProperty("--my", Math.round(event.clientY - rect.top) + "px");
      });
    });
  }

  /* Inclinação 3D responsiva: mouse no desktop + giroscópio e toque no celular */
  var tiltElements = Array.prototype.slice.call(document.querySelectorAll("[data-tilt]"));
  if (!prefersReducedMotion && tiltElements.length > 0) {
    var MAX_TILT_DESKTOP = 11.5;
    var MAX_TILT_GYRO = 12.5;
    var PERSPECTIVE_PX = 820;

    var clamp = function (val, min, max) {
      return Math.max(min, Math.min(max, val));
    };

    var tiltStates = tiltElements.map(function (el) {
      var state = {
        el: el,
        targetX: 0,
        targetY: 0,
        targetScale: 1,
        targetGlare: 0,
        targetGx: 50,
        targetGy: 50,
        curX: 0,
        curY: 0,
        curScale: 1,
        curGlare: 0,
        curGx: 50,
        curGy: 50,
        rafId: null,
        pointerActive: false
      };

      var tick = function () {
        var ease = 0.16;
        state.curX += (state.targetX - state.curX) * ease;
        state.curY += (state.targetY - state.curY) * ease;
        state.curScale += (state.targetScale - state.curScale) * ease;
        state.curGlare += (state.targetGlare - state.curGlare) * ease;
        state.curGx += (state.targetGx - state.curGx) * ease;
        state.curGy += (state.targetGy - state.curGy) * ease;

        var settled =
          Math.abs(state.targetX - state.curX) < 0.02 &&
          Math.abs(state.targetY - state.curY) < 0.02 &&
          Math.abs(state.targetScale - state.curScale) < 0.0008 &&
          Math.abs(state.targetGlare - state.curGlare) < 0.005;

        if (settled && state.targetX === 0 && state.targetY === 0 && state.targetScale === 1) {
          state.curX = 0;
          state.curY = 0;
          state.curScale = 1;
          state.curGlare = 0;
          el.classList.remove("is-tilting");
          el.style.transform = "";
          el.style.setProperty("--tilt-glare", "0");
          state.rafId = null;
          return;
        }

        el.classList.add("is-tilting");
        el.style.transform =
          "perspective(" +
          PERSPECTIVE_PX +
          "px) rotateX(" +
          state.curX.toFixed(2) +
          "deg) rotateY(" +
          state.curY.toFixed(2) +
          "deg) scale3d(" +
          state.curScale.toFixed(4) +
          ", " +
          state.curScale.toFixed(4) +
          ", 1)";
        el.style.setProperty("--tilt-gx", state.curGx.toFixed(1) + "%");
        el.style.setProperty("--tilt-gy", state.curGy.toFixed(1) + "%");
        el.style.setProperty("--tilt-glare", state.curGlare.toFixed(3));

        if (!settled) {
          state.rafId = window.requestAnimationFrame(tick);
        } else {
          state.rafId = null;
        }
      };

      state.schedule = function () {
        if (!state.rafId) {
          state.rafId = window.requestAnimationFrame(tick);
        }
      };

      state.setTarget = function (rotX, rotY, scale, glare, gx, gy) {
        state.targetX = rotX;
        state.targetY = rotY;
        state.targetScale = scale;
        state.targetGlare = glare;
        state.targetGx = gx;
        state.targetGy = gy;
        state.schedule();
      };

      state.reset = function () {
        state.pointerActive = false;
        state.setTarget(0, 0, 1, 0, 50, 50);
      };

      var applyPoint = function (clientX, clientY, maxDeg) {
        var r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var nx = clamp((clientX - r.left) / r.width, 0, 1);
        var ny = clamp((clientY - r.top) / r.height, 0, 1);
        var px = nx - 0.5;
        var py = ny - 0.5;
        var rotY = clamp(px * (maxDeg * 2), -maxDeg, maxDeg);
        var rotX = clamp(-py * (maxDeg * 2), -maxDeg, maxDeg);
        state.pointerActive = true;
        state.setTarget(rotX, rotY, 1.018, 0.24, nx * 100, ny * 100);
      };

      el.addEventListener("pointermove", function (event) {
        if (event.pointerType === "touch") return;
        applyPoint(event.clientX, event.clientY, MAX_TILT_DESKTOP);
      });

      el.addEventListener("pointerleave", function () {
        state.reset();
      });

      el.addEventListener(
        "touchmove",
        function (event) {
          if (!event.touches || event.touches.length === 0) return;
          var t = event.touches[0];
          applyPoint(t.clientX, t.clientY, MAX_TILT_DESKTOP);
        },
        { passive: true }
      );

      el.addEventListener(
        "touchend",
        function () {
          state.reset();
        },
        { passive: true }
      );

      el.addEventListener(
        "touchcancel",
        function () {
          state.reset();
        },
        { passive: true }
      );

      return state;
    });

    /* Suporte a giroscópio em celulares/tablets (Android automático + permissão iOS) */
    var isTouchViewport =
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0;

    if (isTouchViewport && "DeviceOrientationEvent" in window) {
      var gyroActive = false;
      var baseBeta = null;
      var baseGamma = null;
      var gyroButtons = [];

      var getScreenAngle = function () {
        if (window.screen && window.screen.orientation && typeof window.screen.orientation.angle === "number") {
          return window.screen.orientation.angle;
        }
        return typeof window.orientation === "number" ? window.orientation : 0;
      };

      var handleDeviceOrientation = function (event) {
        if (event.gamma === null || event.beta === null) return;

        var rawGamma = event.gamma;
        var rawBeta = event.beta;
        var angle = getScreenAngle();
        var tiltLR = rawGamma;
        var tiltFB = rawBeta;

        if (angle === 90) {
          tiltLR = rawBeta;
          tiltFB = -rawGamma;
        } else if (angle === -90 || angle === 270) {
          tiltLR = -rawBeta;
          tiltFB = rawGamma;
        }

        if (baseBeta === null || baseGamma === null) {
          baseBeta = clamp(tiltFB, -65, 85);
          baseGamma = clamp(tiltLR, -35, 35);
        } else {
          /* Recalibração bem suave para acompanhar a postura natural da mão */
          baseBeta += (clamp(tiltFB, -65, 85) - baseBeta) * 0.008;
          baseGamma += (clamp(tiltLR, -35, 35) - baseGamma) * 0.006;
        }

        var dGamma = tiltLR - baseGamma;
        var dBeta = tiltFB - baseBeta;

        /* Sensibilidade responsiva: ±18° no aparelho atingem a inclinação máxima do card */
        var rotY = clamp(dGamma * 0.72, -MAX_TILT_GYRO, MAX_TILT_GYRO);
        var rotX = clamp(-dBeta * 0.68, -MAX_TILT_GYRO, MAX_TILT_GYRO);

        var gx = clamp(50 + (rotY / MAX_TILT_GYRO) * 38, 10, 90);
        var gy = clamp(50 - (rotX / MAX_TILT_GYRO) * 38, 10, 90);
        var intensity = Math.min(1, (Math.abs(rotX) + Math.abs(rotY)) / (MAX_TILT_GYRO * 1.1));
        var glare = 0.08 + intensity * 0.2;

        tiltStates.forEach(function (state) {
          if (state.pointerActive) return;
          var rect = state.el.getBoundingClientRect();
          var visible = rect.bottom > -40 && rect.top < window.innerHeight + 40;
          if (!visible) return;
          state.setTarget(rotX, rotY, 1.012, glare, gx, gy);
        });
      };

      var startGyro = function () {
        if (gyroActive) return;
        gyroActive = true;
        baseBeta = null;
        baseGamma = null;
        window.addEventListener("deviceorientation", handleDeviceOrientation, true);
        gyroButtons.forEach(function (btn) {
          if (btn && btn.parentNode) {
            btn.parentNode.removeChild(btn);
          }
        });
        gyroButtons = [];
      };

      window.addEventListener("orientationchange", function () {
        baseBeta = null;
        baseGamma = null;
      });

      var needsIOSPermission =
        typeof window.DeviceOrientationEvent.requestPermission === "function";

      if (needsIOSPermission) {
        var requestIOSGyro = function () {
          if (gyroActive) return;
          window.DeviceOrientationEvent.requestPermission()
            .then(function (permissionState) {
              if (permissionState === "granted") {
                startGyro();
              }
            })
            .catch(function () {});
        };

        tiltStates.forEach(function (state) {
          state.el.addEventListener("click", requestIOSGyro, { passive: true });
          if (state.el.parentNode) {
            var btn = document.createElement("button");
            btn.type = "button";
            btn.className = "tilt-gyro-btn";
            btn.textContent = "Ativar efeito 3D ao mover o celular";
            btn.addEventListener("click", requestIOSGyro);
            state.el.insertAdjacentElement("afterend", btn);
            gyroButtons.push(btn);
          }
        });
      } else {
        startGyro();
      }
    }
  }

  /* Desenho animado de caminhos SVG ao entrarem na viewport */
  var drawSvgs = document.querySelectorAll("[data-draw-svg]");
  if (drawSvgs.length > 0 && !prefersReducedMotion && "IntersectionObserver" in window) {
    var svgObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".svg-draw-path").forEach(function (path) {
              path.style.strokeDashoffset = "0";
            });
            svgObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    drawSvgs.forEach(function (svg) {
      svg.querySelectorAll(".svg-draw-path").forEach(function (path) {
        if (typeof path.getTotalLength === "function") {
          var len = Math.ceil(path.getTotalLength());
          path.style.strokeDasharray = String(len);
          path.style.strokeDashoffset = String(len);
        }
      });
      svgObserver.observe(svg);
    });
  }

  /* ========================================================================
     5. Menu móvel acessível (teclado, ESC e foco)
     ======================================================================== */
  var navToggle = document.querySelector("[data-nav-toggle]");
  var mobileDrawer = document.getElementById("mobile-menu");

  if (navToggle && mobileDrawer) {
    var setMenuState = function (isOpen) {
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute(
        "aria-label",
        isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"
      );
      mobileDrawer.classList.toggle("is-open", isOpen);
      mobileDrawer.hidden = !isOpen;
    };

    setMenuState(false);

    navToggle.addEventListener("click", function () {
      var currentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMenuState(!currentlyOpen);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
        setMenuState(false);
        navToggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 920 && mobileDrawer.classList.contains("is-open")) {
        setMenuState(false);
      }
    });
  }

  /* ========================================================================
     6. Filtro Bento de Ecossistema & Competências (Home e /tecnologia/)
     ======================================================================== */
  var bentoContainers = document.querySelectorAll("[data-bento-scope]");
  bentoContainers.forEach(function (scope) {
    var btns = Array.prototype.slice.call(scope.querySelectorAll("[data-bento-filter]"));
    var cards = Array.prototype.slice.call(scope.querySelectorAll("[data-bento-cat]"));
    if (btns.length === 0 || cards.length === 0) {
      return;
    }

    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-bento-filter") || "todos";
        btns.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        cards.forEach(function (card) {
          var cats = (card.getAttribute("data-bento-cat") || "").split(" ");
          card.hidden = target !== "todos" && cats.indexOf(target) === -1;
        });
      });
    });
  });

  /* ========================================================================
     7. Stepper Interativo da Metodologia Docente em 4 Fases
     ======================================================================== */
  var steppers = document.querySelectorAll("[data-method-stepper]");
  steppers.forEach(function (stepper) {
    var stepBtns = Array.prototype.slice.call(stepper.querySelectorAll("[data-method-tab]"));
    var stepPanels = Array.prototype.slice.call(stepper.querySelectorAll("[data-method-panel]"));

    var setStep = function (idx, focusTab) {
      var safe = (idx + stepBtns.length) % stepBtns.length;
      stepBtns.forEach(function (btn, i) {
        var active = i === safe;
        btn.setAttribute("aria-selected", String(active));
        btn.setAttribute("tabindex", active ? "0" : "-1");
        if (active && focusTab) {
          btn.focus();
        }
      });
      stepPanels.forEach(function (panel, i) {
        panel.hidden = i !== safe;
      });
    };

    stepBtns.forEach(function (btn, i) {
      btn.addEventListener("click", function () {
        setStep(i, false);
      });
      btn.addEventListener("keydown", function (event) {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          setStep(i + 1, true);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          setStep(i - 1, true);
        }
      });
    });
  });

  /* ========================================================================
     8. Laboratório Reativo Multi-Cenário: 4 Pilares do Pensamento Computacional
     ======================================================================== */
  var labScenarios = {
    estufa: {
      node1: ["Sensor DHT/Solo", "Umidade e Luz"],
      node2: ["Algoritmo ESP32", "Decisão Lógica"],
      node3: ["Microbomba", "Irrigação Segura"],
      steps: [
        {
          label: "Etapa 01 de 04 · Quebrar o desafio (Estufa Escolar)",
          title: "Decomposição: dividir para compreender",
          desc: "Em vez de encarar a estufa escolar inteira de uma só vez, a turma separa o problema em módulos independentes que podem ser pesquisados e testados por equipes.",
          points: [
            "Leitura do ambiente: identificar qual sensor mede umidade do solo ou luminosidade.",
            "Decisão lógica: definir em qual percentual o sistema deve irrigar ou aguardar.",
            "Ação física: acionar LED sinalizador, relé ou microbomba com segurança elétrica."
          ],
          code: "// Decomposição em módulos\nmodulo_leitura() -> lerUmidadeSolo()\nmodulo_decisao() -> compararLimiar(40%)\nmodulo_acao()    -> acionarBomba(5s)",
          highlight: 0
        },
        {
          label: "Etapa 02 de 04 · Observar regularidades (Estufa Escolar)",
          title: "Reconhecimento de padrões: aprender com os dados",
          desc: "Os estudantes registram medições durante a semana e descobrem comportamentos recorrentes entre horário do dia, incidência solar e secagem do substrato.",
          points: [
            "Comparar medições da manhã e da tarde em dias ensolarados e nublados.",
            "Perceber padrões repetitivos de queda de umidade para calibrar o protótipo.",
            "Reaproveitar a mesma lógica de leitura contínua em outros projetos ambientais."
          ],
          code: "// Padrão observado em 5 dias\n08:00 -> umidade 62% (estável)\n14:00 -> umidade 34% (solo seco)\n// Regra recorrente: irrigar se < 40%",
          highlight: 0
        },
        {
          label: "Etapa 03 de 04 · Focar no essencial (Estufa Escolar)",
          title: "Abstração: modelar o que realmente importa",
          desc: "Filtrando detalhes secundários, o grupo representa o sistema em três variáveis essenciais: entrada numérica do sensor, limiar de referência e estado do atuador.",
          points: [
            "Desenhar o diagrama de blocos antes de montar a protoboard.",
            "Transformar o fenômeno físico do solo em um número de 0 a 100%.",
            "Documentar o modelo para apresentar a estudantes de outras turmas."
          ],
          code: "// Modelo abstrato do sistema\nentrada: umidade (0..100)\nparametro: limiar = 40\nsaida: bomba (LIGADA | DESLIGADA)",
          highlight: 1
        },
        {
          label: "Etapa 04 de 04 · Construir o passo a passo (Estufa Escolar)",
          title: "Algoritmos: traduzir ideias em instruções precisas",
          desc: "A turma escreve e depura a sequência exata de passos executada pelo microcontrolador em ciclo contínuo, validando cada condição na bancada.",
          points: [
            "Ler o sensor de umidade do solo a cada intervalo programado.",
            "Se umidade < 40%, acionar a irrigação por 5 segundos e sinalizar no LED.",
            "Caso contrário, manter o atuador desligado e registrar a medição."
          ],
          code: "ENQUANTO sistema_ativo FACA\n  umidade = lerSensorSolo()\n  SE umidade < 40 ENTAO ligarBomba(5s)\n  SENAO desligarBomba()",
          highlight: 2
        }
      ]
    },
    semaforo: {
      node1: ["Botão Tátil", "Pedestre"],
      node2: ["Temporizador", "Estados Lógicos"],
      node3: ["LED + Buzzer", "Sinal Acessível"],
      steps: [
        {
          label: "Etapa 01 de 04 · Quebrar o desafio (Semáforo Acessível)",
          title: "Decomposição: separar sinal visual, sonoro e botão",
          desc: "Para projetar uma travessia escolar inclusiva, os estudantes dividem o semáforo em entrada do pedestre, controle de tempos e saídas visuais e auditivas.",
          points: [
            "Entrada: botão tátil de alto contraste para solicitação de travessia.",
            "Controle: máquina de estados definindo verde, amarelo e vermelho.",
            "Acessibilidade: sinal sonoro (buzzer) cadenciado para pessoas com deficiência visual."
          ],
          code: "// Subproblemas do semáforo acessível\n1. detectarBotaoPedestre()\n2. alternarLuzes(verde, amarelo, vermelho)\n3. emitirPulsoSonoro(frequencia)",
          highlight: 0
        },
        {
          label: "Etapa 02 de 04 · Observar regularidades (Semáforo Acessível)",
          title: "Reconhecimento de padrões: ciclos e cadência sonora",
          desc: "A turma identifica ciclos previsíveis no trânsito escolar e usa padrões sonoros distintos para diferenciar espera, travessia liberada e encerramento do tempo.",
          points: [
            "Bipes lentos indicam travessia liberada com segurança.",
            "Bipes rápidos nos últimos 3 segundos alertam o encerramento do ciclo.",
            "A mesma sequência cíclica se repete de forma determinística."
          ],
          code: "// Padrão de sinalização sonora\ntempoRestante > 3s -> bipe a cada 800ms\ntempoRestante <= 3s -> bipe a cada 250ms",
          highlight: 1
        },
        {
          label: "Etapa 03 de 04 · Focar no essencial (Semáforo Acessível)",
          title: "Abstração: tabela de estados claros",
          desc: "Os alunos abstraem o cruzamento inteiro em uma tabela enxuta de três estados, garantindo que carros e pedestres nunca recebam sinal verde simultaneamente.",
          points: [
            "Estado A: via aberta para veículos, pedestre em espera.",
            "Estado B: atenção (amarelo) preparando parada segura.",
            "Estado C: via fechada, travessia liberada com retorno visual e sonoro."
          ],
          code: "// Tabela de estados essenciais\nESTADOS = [CARRO_VERDE, ATENCAO, PEDESTRE_LIVRE]\nregra_seguranca: apenas 1 estado ativo",
          highlight: 1
        },
        {
          label: "Etapa 04 de 04 · Construir o passo a passo (Semáforo Acessível)",
          title: "Algoritmos: garantia de segurança em cada transição",
          desc: "Cada transição de luz e som é codificada passo a passo no Arduino e testada em equipe para verificar tempos adequados a todos os pedestres.",
          points: [
            "Aguardar acionamento do botão de travessia acessível.",
            "Ativar amarelo por 3 segundos antes do vermelho para veículos.",
            "Liberar travessia com sinal sonoro e retornar ao estado inicial."
          ],
          code: "SE botaoPressionado == VERDADEIRO ENTAO\n  mudarEstado(ATENCAO, 3s)\n  mudarEstado(PEDESTRE_LIVRE, 10s)\n  tocarBuzzerAcessivel()",
          highlight: 2
        }
      ]
    },
    quiz: {
      node1: ["Pergunta Local", "Banco de Dados"],
      node2: ["Validação", "Pontuação"],
      node3: ["Feedback Web", "Aprendizagem"],
      steps: [
        {
          label: "Etapa 01 de 04 · Quebrar o desafio (Quiz Interativo)",
          title: "Decomposição: estruturar um jogo educativo em partes",
          desc: "Ao construir um quiz web sobre geografia e história local, a turma divide o projeto em pesquisa de conteúdo, interface acessível, verificação de respostas e placar.",
          points: [
            "Curadoria pedagógica: elaborar perguntas com explicação formativa.",
            "Interface web: botões acessíveis por teclado e leitura clara.",
            "Lógica do jogo: avançar rodadas e registrar acertos sem punição."
          ],
          code: "// Módulos do quiz educativo\nexibirPergunta(indice)\nverificarAlternativa(escolha)\nmostrarExplicacao() e atualizarPlacar()",
          highlight: 0
        },
        {
          label: "Etapa 02 de 04 · Observar regularidades (Quiz Interativo)",
          title: "Reconhecimento de padrões: um modelo para todas as questões",
          desc: "Os estudantes percebem que todas as perguntas seguem a mesma estrutura de dados — enunciado, alternativas, resposta correta e dica — evitando duplicação de código.",
          points: [
            "Criar um único molde reutilizável para 10 ou 50 perguntas.",
            "Usar laços de repetição para renderizar alternativas dinamicamente.",
            "Permitir que outras disciplinas (Ciências, Português) reutilizem o sistema."
          ],
          code: "// Estrutura padronizada (JSON)\n{ pergunta, opcoes: [A, B, C],\n  correta: 1, explicacao: '...' }",
          highlight: 1
        },
        {
          label: "Etapa 03 de 04 · Focar no essencial (Quiz Interativo)",
          title: "Abstração: controlar o jogo com poucas variáveis",
          desc: "Todo o funcionamento da partida resume-se a acompanhar a pergunta atual, a pontuação acumulada e se a rodada já foi respondida.",
          points: [
            "Separar os dados das perguntas da lógica de exibição na tela.",
            "Definir estados claros: início, jogando, feedback e resumo final.",
            "Garantir foco automático e alto contraste para todos os alunos."
          ],
          code: "// Estado mínimo da aplicação\nindiceAtual = 0\nacertos = 0\nrespondida = FALSO",
          highlight: 1
        },
        {
          label: "Etapa 04 de 04 · Construir o passo a passo (Quiz Interativo)",
          title: "Algoritmos: resposta imediata com propósito formativo",
          desc: "O algoritmo compara a escolha do estudante, exibe a explicação do conceito independentemente de acerto ou erro e conduz o avanço da atividade.",
          points: [
            "Capturar a opção escolhida por clique ou teclado.",
            "Incrementar pontos se correta e sempre exibir a explicação didática.",
            "Ao concluir a lista, apresentar síntese de revisão para a turma."
          ],
          code: "SE escolha == questao.correta ENTAO\n  acertos = acertos + 1\n  exibirMensagem('Correto! ' + explicacao)\nSENAO exibirMensagem('Revise: ' + explicacao)",
          highlight: 2
        }
      ]
    }
  };

  var labContainers = document.querySelectorAll("[data-pillar-lab]");
  labContainers.forEach(function (lab) {
    var tabs = Array.prototype.slice.call(lab.querySelectorAll("[data-lab-tab]"));
    var panels = Array.prototype.slice.call(lab.querySelectorAll("[data-lab-panel]"));
    var nextBtn = lab.querySelector("[data-lab-next]");
    var scenarioBtns = Array.prototype.slice.call(lab.querySelectorAll("[data-lab-scenario]"));
    var codeBox = lab.querySelector("[data-lab-code]");
    var nodeEls = [
      lab.querySelector('[data-lab-node="0"]'),
      lab.querySelector('[data-lab-node="1"]'),
      lab.querySelector('[data-lab-node="2"]')
    ];
    var nodeTitles = [
      lab.querySelector('[data-lab-node-title="0"]'),
      lab.querySelector('[data-lab-node-title="1"]'),
      lab.querySelector('[data-lab-node-title="2"]')
    ];
    var nodeSubs = [
      lab.querySelector('[data-lab-node-sub="0"]'),
      lab.querySelector('[data-lab-node-sub="1"]'),
      lab.querySelector('[data-lab-node-sub="2"]')
    ];

    if (tabs.length === 0 || panels.length === 0) {
      return;
    }

    var currentScenarioKey = "estufa";
    var currentTabIdx = 0;

    var syncLabVisual = function () {
      var scenario = labScenarios[currentScenarioKey] || labScenarios.estufa;
      var stepData = scenario.steps[currentTabIdx] || scenario.steps[0];

      if (nodeTitles[0]) nodeTitles[0].textContent = scenario.node1[0];
      if (nodeSubs[0]) nodeSubs[0].textContent = scenario.node1[1];
      if (nodeTitles[1]) nodeTitles[1].textContent = scenario.node2[0];
      if (nodeSubs[1]) nodeSubs[1].textContent = scenario.node2[1];
      if (nodeTitles[2]) nodeTitles[2].textContent = scenario.node3[0];
      if (nodeSubs[2]) nodeSubs[2].textContent = scenario.node3[1];

      nodeEls.forEach(function (el, idx) {
        if (!el) return;
        el.classList.toggle("is-dimmed", idx !== stepData.highlight);
      });

      if (codeBox) {
        codeBox.textContent = stepData.code;
      }

      // Atualiza o painel ativo quando cenários estão disponíveis
      var activePanel = panels[currentTabIdx];
      if (activePanel && scenarioBtns.length > 0) {
        var stepEl = activePanel.querySelector(".lab-step-label");
        var h3El = activePanel.querySelector("h3");
        var pEl = activePanel.querySelector("p");
        var listEl = activePanel.querySelector(".lab-points");
        if (stepEl) stepEl.textContent = stepData.label;
        if (h3El) h3El.textContent = stepData.title;
        if (pEl) pEl.textContent = stepData.desc;
        if (listEl) {
          listEl.innerHTML = stepData.points
            .map(function (pt) {
              return "<li>" + pt + "</li>";
            })
            .join("");
        }
      }
    };

    var activateIndex = function (index, moveFocus) {
      currentTabIdx = (index + tabs.length) % tabs.length;
      tabs.forEach(function (tab, i) {
        var active = i === currentTabIdx;
        tab.setAttribute("aria-selected", String(active));
        tab.setAttribute("tabindex", active ? "0" : "-1");
        if (active && moveFocus) {
          tab.focus();
        }
      });

      panels.forEach(function (panel, i) {
        panel.hidden = i !== currentTabIdx;
      });
      syncLabVisual();
    };

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () {
        activateIndex(i, false);
      });

      tab.addEventListener("keydown", function (event) {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          activateIndex(i + 1, true);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          activateIndex(i - 1, true);
        }
      });
    });

    scenarioBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentScenarioKey = btn.getAttribute("data-lab-scenario") || "estufa";
        scenarioBtns.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        syncLabVisual();
      });
    });

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        activateIndex(currentTabIdx + 1, false);
      });
    }

    syncLabVisual();
  });

  /* ========================================================================
     9. Modal Editorial de Ficha Técnica de Projetos (Home e /projetos/)
     ======================================================================== */
  var projectDossiers = {
    robotica: {
      category: "Robótica Educacional · Curadoria em andamento",
      title: "Bancadas experimentais com Arduino, ESP32 e sensores",
      summary:
        "Estrutura dedicada à documentação aberta de protótipos escolares construídos com microcontroladores, sensores acessíveis e roteiros de aula reprodutíveis.",
      objectives: [
        "Conectar algoritmos e eletrônica básica em experimentos tangíveis.",
        "Estimular diagnóstico metódico de falhas de hardware e lógica.",
        "Promover colaboração entre estudantes com divisão clara de papéis."
      ],
      bncc: "Pensamento Computacional (algoritmos e modelagem) + Mundo Digital (hardware, sensores e comunicação entre dispositivos).",
      flow: "Leitura do sensor → Tratamento no microcontrolador → Decisão condicional → Acionamento seguro do atuador e registro em caderno de laboratório.",
      stack: "Arduino UNO/Nano · ESP32 · C/C++ · Programação em Blocos · Sensores ultrassônicos, LDR e ambientais",
      ctaHref: "/robotica-educacional/",
      ctaLabel: "Abrir simulador de Robótica →"
    },
    assistiva: {
      category: "Tecnologia Assistiva · Inclusão Escolar",
      title: "Recursos acessíveis e tecnologia assistiva na escola",
      summary:
        "Frente voltada à pesquisa e prototipagem de adaptações de baixo custo, interfaces de alto contraste e dispositivos acionadores que ampliam a participação de todos os estudantes.",
      objectives: [
        "Reduzir barreiras físicas e digitais em atividades escolares cotidianas.",
        "Aplicar princípios de desenho universal e WCAG 2.2 AA desde a concepção.",
        "Documentar soluções abertas replicáveis por outras escolas públicas e comunitárias."
      ],
      bncc: "Cultura Digital (inclusão, ética e acessibilidade) + Mundo Digital (interfaces adaptadas e hardware aberto).",
      flow: "Escuta da necessidade real → Prototipagem de acionador ou interface acessível → Validação pedagógica → Documentação aberta.",
      stack: "HTML5 semântico · ARIA/WCAG 2.2 · Botões táteis de alto contraste · Microcontroladores HID/USB",
      ctaHref: "/contato/",
      ctaLabel: "Propor diálogo sobre inclusão →"
    },
    pensamento: {
      category: "Pensamento Computacional · Educação Básica",
      title: "Sequências didáticas e computação desplugada",
      summary:
        "Acervo estruturado de roteiros pedagógicos que trabalham decomposição, padrões, abstração e algoritmos com materiais acessíveis, cartões lógicos e ambientes visuais.",
      objectives: [
        "Democratizar o ensino de Computação mesmo sem laboratório completo de computadores.",
        "Construir transição progressiva do raciocínio desplugado para a programação.",
        "Articular desafios lógicos com Matemática, Ciências, Geografia e Linguagens."
      ],
      bncc: "Pensamento Computacional (decomposição, reconhecimento de padrões, abstração e construção de algoritmos).",
      flow: "Desafio contextualizado → Exploração em grupo desplugada → Sistematização dos 4 pilares → Implementação digital opcional.",
      stack: "Atividades desplugadas · Fluxogramas · Malhas lógicas · Programação em blocos · Licenças abertas",
      ctaHref: "/pensamento-computacional/",
      ctaLabel: "Testar laboratório de algoritmo 5×5 →"
    },
    iot: {
      category: "Automação & IoT · Prototipagem Escolar",
      title: "Estação de monitoramento ambiental escolar com ESP32",
      summary:
        "Proposta interdisciplinar unindo ESP32, sensores de temperatura/umidade e display OLED para coleta de dados reais da escola e análise científica em sala.",
      objectives: [
        "Relacionar leitura de sensores físicos com tabelas e gráficos de Ciências e Matemática.",
        "Compreender transmissão de dados em redes locais e protocolos abertos.",
        "Exercitar registro científico, calibração e interpretação crítica de dados."
      ],
      bncc: "Mundo Digital (redes, IoT e representação de dados) + Pensamento Computacional (análise de padrões).",
      flow: "Sensor ambiental DHT → Leitura pelo ESP32 → Exibição local em OLED → Coleta para análise didática em planilha ou painel web.",
      stack: "ESP32 DevKit · Sensor DHT · Display OLED I2C · C/C++ · HTML/CSV aberto",
      ctaHref: "/tecnologia/",
      ctaLabel: "Ver base técnica em IoT →"
    },
    sistemas: {
      category: "Desenvolvimento Web & Sistemas · Software Livre",
      title: "Aplicações web semânticas e sistemas de apoio educacional",
      summary:
        "Desenvolvimento de interfaces leves, páginas institucionais, ferramentas didáticas estáticas e sistemas fundamentados em padrões web abertos e bancos de dados relacionais.",
      objectives: [
        "Construir aplicações rápidas, responsivas e sustentáveis sem dependência proprietária.",
        "Demonstrar boas práticas de semântica, acessibilidade e versionamento com Git.",
        "Apoiar organização de informações escolares e publicação de projetos estudantis."
      ],
      bncc: "Mundo Digital (arquitetura web e dados) + Cultura Digital (autoria digital e software livre).",
      flow: "Levantamento de necessidade → Modelagem de informação → Implementação em padrões abertos → Testes de acessibilidade e publicação estática.",
      stack: "HTML5 · CSS3 · JavaScript · SQL · Git/GitHub Pages · Linux",
      ctaHref: "/tecnologia/",
      ctaLabel: "Explorar competências técnicas →"
    }
  };

  var projectModalEl = null;

  var buildProjectModal = function () {
    if (projectModalEl) {
      return;
    }
    projectModalEl = document.createElement("div");
    projectModalEl.className = "modal-backdrop";
    projectModalEl.id = "project-dossier-modal";
    projectModalEl.setAttribute("role", "dialog");
    projectModalEl.setAttribute("aria-modal", "true");
    projectModalEl.setAttribute("aria-labelledby", "project-modal-title");
    projectModalEl.hidden = true;

    projectModalEl.innerHTML =
      '<div class="modal-dialog modal-dialog-wide">' +
      '  <div class="project-modal-head">' +
      '    <div>' +
      '      <span class="bento-kicker" id="project-modal-cat"></span>' +
      '      <h2 id="project-modal-title"></h2>' +
      "    </div>" +
      '    <button type="button" class="modal-close-btn" data-close-project aria-label="Fechar ficha técnica">' +
      '      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 4L12 12M12 4L4 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' +
      "    </button>" +
      "  </div>" +
      '  <div class="project-modal-body">' +
      '    <p id="project-modal-summary" style="margin:0;font-size:1rem;color:var(--ink-body)"></p>' +
      '    <div class="project-modal-grid">' +
      '      <div class="project-modal-box"><h3>Objetivos pedagógicos</h3><ul id="project-modal-objectives"></ul></div>' +
      '      <div class="project-modal-box"><h3>Eixos da Computação (BNCC)</h3><p id="project-modal-bncc"></p><h3 style="margin-top:0.9rem">Fluxo técnico e didático</h3><p id="project-modal-flow"></p></div>' +
      "    </div>" +
      '    <div class="project-modal-box"><h3>Tecnologias e recursos relacionados</h3><p id="project-modal-stack" style="font-family:var(--font-mono);font-size:0.84rem;color:var(--ink-navy)"></p></div>' +
      '    <div class="project-modal-actions">' +
      '      <span class="meta-line">Status: estrutura editorial preparada para vínculo de repositórios verificados</span>' +
      '      <a id="project-modal-cta" class="btn btn-primary btn-sm" href="/projetos/">Explorar →</a>' +
      "    </div>" +
      "  </div>" +
      "</div>";

    document.body.appendChild(projectModalEl);

    projectModalEl.addEventListener("click", function (event) {
      if (event.target === projectModalEl || event.target.closest("[data-close-project]")) {
        closeProjectModal();
      }
    });
  };

  var openProjectModal = function (key) {
    var data = projectDossiers[key];
    if (!data) {
      return;
    }
    buildProjectModal();
    lastFocusedBeforeModal = document.activeElement;

    projectModalEl.querySelector("#project-modal-cat").textContent = data.category;
    projectModalEl.querySelector("#project-modal-title").textContent = data.title;
    projectModalEl.querySelector("#project-modal-summary").textContent = data.summary;
    projectModalEl.querySelector("#project-modal-bncc").textContent = data.bncc;
    projectModalEl.querySelector("#project-modal-flow").textContent = data.flow;
    projectModalEl.querySelector("#project-modal-stack").textContent = data.stack;
    projectModalEl.querySelector("#project-modal-objectives").innerHTML = data.objectives
      .map(function (o) {
        return "<li>" + o + "</li>";
      })
      .join("");

    var cta = projectModalEl.querySelector("#project-modal-cta");
    cta.setAttribute("href", data.ctaHref);
    cta.textContent = data.ctaLabel;

    projectModalEl.hidden = false;
    window.requestAnimationFrame(function () {
      projectModalEl.classList.add("is-open");
    });
    projectModalEl.querySelector("[data-close-project]").focus();
  };

  var closeProjectModal = function () {
    if (!projectModalEl || projectModalEl.hidden) {
      return;
    }
    projectModalEl.classList.remove("is-open");
    window.setTimeout(function () {
      projectModalEl.hidden = true;
      if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
        lastFocusedBeforeModal.focus();
      }
    }, 170);
  };

  document.querySelectorAll("[data-project-modal]").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      openProjectModal(trigger.getAttribute("data-project-modal"));
    });
  });

  /* ========================================================================
     10. Simulador Didático Multimodo de Robótica (/robotica-educacional/)
     ======================================================================== */
  var simSlider = document.getElementById("sim-distance");
  if (simSlider) {
    var distLabel = document.getElementById("sim-distance-value");
    var sliderCaption = document.getElementById("sim-slider-caption");
    var stateLabel = document.getElementById("sim-state-text");
    var servoLabel = document.getElementById("sim-servo-text");
    var obstacleEl = document.getElementById("sim-obstacle");
    var servoArm = document.getElementById("sim-servo-arm");
    var ledCircle = document.getElementById("sim-led-indicator");
    var sensorTag = document.getElementById("sim-sensor-tag");
    var actuatorTag = document.getElementById("sim-actuator-tag");
    var objectTag = document.getElementById("sim-object-tag");
    var lineRead = document.getElementById("sim-line-read");
    var lineIf = document.getElementById("sim-line-if");
    var lineElse = document.getElementById("sim-line-else");
    var modeButtons = Array.prototype.slice.call(document.querySelectorAll("[data-sim-mode]"));

    var simModes = {
      ultrassonico: {
        caption: "Distância simulada do obstáculo",
        min: 5,
        max: 120,
        initial: 45,
        unit: " cm",
        sensorTag: "HC-SR04",
        actuatorTag: "Servo motor",
        objectTag: "Objeto",
        codeRead: "distancia = lerSensorUltrassonico()",
        codeIf: "SE distancia <= 30 cm ENTAO girarServo(90°)",
        codeElse: "SENAO manterServo(0°)",
        evaluate: function (val) {
          var active = val <= 30;
          return {
            active: active,
            xPos: 135 + ((val - 5) / 115) * 160,
            stateText: active ? "Obstáculo detectado (≤ 30 cm)" : "Caminho livre (> 30 cm)",
            actuatorText: active ? "90° (desvio ativado)" : "0° (posição inicial)"
          };
        }
      },
      luminosidade: {
        caption: "Nível simulado de luz ambiente (LDR)",
        min: 50,
        max: 900,
        initial: 520,
        unit: " lux",
        sensorTag: "LDR",
        actuatorTag: "Iluminação LED",
        objectTag: "Luz",
        codeRead: "luz = lerSensorLuminosidade()",
        codeIf: "SE luz < 300 lux ENTAO acenderIluminacao()",
        codeElse: "SENAO economizarEnergia(DESLIGADO)",
        evaluate: function (val) {
          var active = val < 300;
          return {
            active: active,
            xPos: 135 + ((val - 50) / 850) * 160,
            stateText: active ? "Ambiente escuro (< 300 lux)" : "Luz natural suficiente (≥ 300 lux)",
            actuatorText: active ? "Iluminação ligada (100%)" : "Iluminação desligada (economia)"
          };
        }
      },
      umidade: {
        caption: "Umidade simulada do solo na horta escolar",
        min: 10,
        max: 95,
        initial: 58,
        unit: " %",
        sensorTag: "Solo %",
        actuatorTag: "Microbomba",
        objectTag: "Solo",
        codeRead: "umidade = lerHigrometroSolo()",
        codeIf: "SE umidade < 40% ENTAO acionarIrrigacao()",
        codeElse: "SENAO manterBombaDesligada()",
        evaluate: function (val) {
          var active = val < 40;
          return {
            active: active,
            xPos: 135 + ((val - 10) / 85) * 160,
            stateText: active ? "Solo seco (< 40%)" : "Umidade adequada (≥ 40%)",
            actuatorText: active ? "Irrigação acionada (5s)" : "Em espera (solo úmido)"
          };
        }
      }
    };

    var activeSimModeKey = "ultrassonico";

    var applySimMode = function (key) {
      activeSimModeKey = simModes[key] ? key : "ultrassonico";
      var cfg = simModes[activeSimModeKey];
      simSlider.min = String(cfg.min);
      simSlider.max = String(cfg.max);
      simSlider.value = String(cfg.initial);
      if (sliderCaption) sliderCaption.textContent = cfg.caption;
      if (sensorTag) sensorTag.textContent = cfg.sensorTag;
      if (actuatorTag) actuatorTag.textContent = cfg.actuatorTag;
      if (objectTag) objectTag.textContent = cfg.objectTag;
      if (lineRead) lineRead.textContent = cfg.codeRead;
      if (lineIf) lineIf.textContent = cfg.codeIf;
      if (lineElse) lineElse.textContent = cfg.codeElse;

      modeButtons.forEach(function (btn) {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-sim-mode") === activeSimModeKey));
      });
      updateSimulator();
    };

    var updateSimulator = function () {
      var cfg = simModes[activeSimModeKey] || simModes.ultrassonico;
      var val = Number(simSlider.value) || cfg.initial;
      var res = cfg.evaluate(val);

      if (distLabel) distLabel.textContent = val + cfg.unit;
      if (obstacleEl) {
        obstacleEl.setAttribute("transform", "translate(" + Math.round(res.xPos) + ", 0)");
      }
      if (servoArm) {
        servoArm.style.transform = res.active ? "rotate(82deg)" : "rotate(0deg)";
      }
      if (ledCircle) {
        ledCircle.setAttribute("fill", res.active ? "#1AD8F2" : "#DCE5F0");
      }
      if (lineIf) lineIf.classList.toggle("is-active", res.active);
      if (lineElse) lineElse.classList.toggle("is-active", !res.active);
      if (stateLabel) stateLabel.textContent = res.stateText;
      if (servoLabel) servoLabel.textContent = res.actuatorText;
    };

    modeButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        applySimMode(btn.getAttribute("data-sim-mode"));
      });
    });

    simSlider.addEventListener("input", updateSimulator);
    applySimMode("ultrassonico");
  }

  /* ========================================================================
     11. Laboratório Interativo de Algoritmo Desplugado 5×5 (/pensamento-computacional/)
     ======================================================================== */
  var algoLab = document.querySelector("[data-algo-lab]");
  if (algoLab) {
    var boardEl = algoLab.querySelector("[data-algo-board]");
    var queueEl = algoLab.querySelector("[data-algo-queue]");
    var statusEl = algoLab.querySelector("[data-algo-status]");
    var runBtn = algoLab.querySelector("[data-algo-run]");
    var resetBtn = algoLab.querySelector("[data-algo-reset]");
    var exampleBtn = algoLab.querySelector("[data-algo-example]");
    var cmdButtons = Array.prototype.slice.call(algoLab.querySelectorAll("[data-algo-cmd]"));

    var GRID_SIZE = 5;
    var OBSTACLES = ["1,1", "2,1", "2,3", "3,3"];
    var START = { x: 0, y: 4, dir: 1 }; // 0=N, 1=E, 2=S, 3=W
    var GOAL = { x: 4, y: 0 };
    var DIRS = [
      { dx: 0, dy: -1, rot: -90 },
      { dx: 1, dy: 0, rot: 0 },
      { dx: 0, dy: 1, rot: 90 },
      { dx: -1, dy: 0, rot: 180 }
    ];
    var CMD_LABELS = {
      F: "↑ Avançar",
      L: "↺ Girar Esq.",
      R: "↻ Girar Dir."
    };

    var program = [];
    var robot = { x: START.x, y: START.y, dir: START.dir };
    var visited = {};
    var isRunning = false;
    var activeStepIndex = -1;

    var renderBoard = function (won) {
      var cellsHtml = [];
      for (var y = 0; y < GRID_SIZE; y++) {
        for (var x = 0; x < GRID_SIZE; x++) {
          var key = x + "," + y;
          var isObs = OBSTACLES.indexOf(key) !== -1;
          var isGoal = x === GOAL.x && y === GOAL.y;
          var isRobot = x === robot.x && y === robot.y;
          var isVis = Boolean(visited[key]);

          var cls = "algo-cell";
          if (isObs) cls += " is-obstacle";
          if (isGoal) cls += " is-goal";
          if (isVis && !isRobot) cls += " is-visited";
          if (isRobot) cls += won ? " is-success" : " is-robot";

          var content = "";
          if (isRobot) {
            content =
              '<span class="algo-robot-arrow" style="transform:rotate(' +
              DIRS[robot.dir].rot +
              'deg)" aria-label="Posição do robô">➜</span>';
          } else if (isGoal) {
            content = "META";
          } else if (isObs) {
            content = "■";
          } else if (x === START.x && y === START.y) {
            content = "INI";
          }

          cellsHtml.push('<div class="' + cls + '">' + content + "</div>");
        }
      }
      boardEl.innerHTML = cellsHtml.join("");
    };

    var renderQueue = function () {
      if (program.length === 0) {
        queueEl.innerHTML =
          '<span style="color:#5A6672">Nenhuma instrução adicionada. Clique nos comandos acima ou carregue um exemplo.</span>';
        return;
      }
      queueEl.innerHTML = program
        .map(function (cmd, idx) {
          return (
            '<span class="algo-step-token' +
            (idx === activeStepIndex ? " is-executing" : "") +
            '">' +
            (idx + 1) +
            ". " +
            CMD_LABELS[cmd] +
            "</span>"
          );
        })
        .join("");
    };

    var setAlgoStatus = function (msg, type) {
      statusEl.textContent = msg;
      statusEl.className = "algo-status" + (type ? " is-" + type : "");
    };

    var resetBoardOnly = function () {
      robot = { x: START.x, y: START.y, dir: START.dir };
      visited = {};
      visited[START.x + "," + START.y] = true;
      activeStepIndex = -1;
      renderBoard(false);
    };

    var resetAll = function () {
      if (isRunning) return;
      program = [];
      resetBoardOnly();
      renderQueue();
      setAlgoStatus("Monte um algoritmo para levar o marcador de INI até META desviando dos blocos.", "");
    };

    cmdButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (isRunning || program.length >= 16) return;
        program.push(btn.getAttribute("data-algo-cmd"));
        renderQueue();
        setAlgoStatus("Algoritmo com " + program.length + " instrução(ões). Clique em Executar.", "");
      });
    });

    if (exampleBtn) {
      exampleBtn.addEventListener("click", function () {
        if (isRunning) return;
        program = ["F", "F", "F", "F", "L", "F", "F", "F", "F"];
        resetBoardOnly();
        renderQueue();
        setAlgoStatus("Exemplo carregado (9 passos). Clique em Executar Algoritmo para testar.", "");
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", resetAll);
    }

    if (runBtn) {
      runBtn.addEventListener("click", function () {
        if (isRunning) return;
        if (program.length === 0) {
          setAlgoStatus("Adicione ao menos uma instrução ou clique em Carregar exemplo.", "error");
          return;
        }
        isRunning = true;
        resetBoardOnly();
        setAlgoStatus("Executando algoritmo passo a passo...", "");

        var step = 0;
        var tick = function () {
          if (step >= program.length) {
            isRunning = false;
            activeStepIndex = -1;
            renderQueue();
            if (robot.x === GOAL.x && robot.y === GOAL.y) {
              renderBoard(true);
              setAlgoStatus(
                "Objetivo alcançado em " + program.length + " instruções! Algoritmo validado com sucesso.",
                "win"
              );
            } else {
              setAlgoStatus(
                "O algoritmo terminou antes da META. Depure a sequência e tente novamente!",
                "error"
              );
            }
            return;
          }

          activeStepIndex = step;
          renderQueue();
          var cmd = program[step];

          if (cmd === "L") {
            robot.dir = (robot.dir + 3) % 4;
          } else if (cmd === "R") {
            robot.dir = (robot.dir + 1) % 4;
          } else if (cmd === "F") {
            var nx = robot.x + DIRS[robot.dir].dx;
            var ny = robot.y + DIRS[robot.dir].dy;
            if (
              nx < 0 ||
              nx >= GRID_SIZE ||
              ny < 0 ||
              ny >= GRID_SIZE ||
              OBSTACLES.indexOf(nx + "," + ny) !== -1
            ) {
              isRunning = false;
              setAlgoStatus(
                "Colisão detectada na instrução " + (step + 1) + "! Revise a rota e depure o algoritmo.",
                "error"
              );
              return;
            }
            robot.x = nx;
            robot.y = ny;
            visited[nx + "," + ny] = true;
          }

          var reachedNow = robot.x === GOAL.x && robot.y === GOAL.y;
          renderBoard(reachedNow);
          step += 1;
          window.setTimeout(tick, prefersReducedMotion ? 80 : 340);
        };

        tick();
      });
    }

    resetBoardOnly();
    renderQueue();
  }

  /* ========================================================================
     12. Filtro de projetos por categoria + busca instantânea (/projetos/)
     ======================================================================== */
  var filterButtons = document.querySelectorAll("[data-project-filter]");
  var projectCards = document.querySelectorAll("[data-project-category]");
  var filterStatus = document.getElementById("project-filter-status");
  var projectSearchInput = document.getElementById("projects-search");

  if (projectCards.length > 0 && (filterButtons.length > 0 || projectSearchInput)) {
    var activeProjectCategory = "todos";

    var applyProjectFilters = function () {
      var q = normalizeText(projectSearchInput ? projectSearchInput.value : "").trim();
      var visibleCount = 0;

      projectCards.forEach(function (card) {
        var categories = (card.getAttribute("data-project-category") || "").split(" ");
        var matchesCat =
          activeProjectCategory === "todos" || categories.indexOf(activeProjectCategory) !== -1;
        var matchesSearch = !q || normalizeText(card.textContent).indexOf(q) !== -1;
        var visible = matchesCat && matchesSearch;
        card.hidden = !visible;
        if (visible) {
          visibleCount += 1;
        }
      });

      if (filterStatus) {
        filterStatus.textContent =
          visibleCount === 0
            ? "Nenhum registro encontrado com esse filtro."
            : visibleCount === 1
            ? "Exibindo 1 registro correspondente."
            : "Exibindo " + visibleCount + " registros correspondentes.";
      }
    };

    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        activeProjectCategory = button.getAttribute("data-project-filter") || "todos";
        filterButtons.forEach(function (btn) {
          btn.setAttribute("aria-pressed", String(btn === button));
        });
        applyProjectFilters();
      });
    });

    if (projectSearchInput) {
      projectSearchInput.addEventListener("input", applyProjectFilters);
    }
  }

  /* ========================================================================
     13. Acordeão Editorial FAQ
     ======================================================================== */
  document.querySelectorAll("[data-faq]").forEach(function (faqList) {
    var triggers = Array.prototype.slice.call(faqList.querySelectorAll("[data-faq-trigger]"));
    triggers.forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        var item = trigger.closest(".faq-item");
        var panelId = trigger.getAttribute("aria-controls");
        var panel = panelId ? document.getElementById(panelId) : null;
        if (!item || !panel) return;

        var willOpen = trigger.getAttribute("aria-expanded") !== "true";
        triggers.forEach(function (other) {
          var oItem = other.closest(".faq-item");
          var oPanel = document.getElementById(other.getAttribute("aria-controls") || "");
          other.setAttribute("aria-expanded", "false");
          if (oItem) oItem.classList.remove("is-open");
          if (oPanel) oPanel.hidden = true;
        });

        trigger.setAttribute("aria-expanded", String(willOpen));
        item.classList.toggle("is-open", willOpen);
        panel.hidden = !willOpen;
      });
    });
  });

  /* ========================================================================
     14. Copiar endereço de e-mail e Formulário estático acessível (/contato/)
     ======================================================================== */
  var copyButtons = document.querySelectorAll("[data-copy-email]");
  copyButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var email = btn.getAttribute("data-copy-email");
      if (!email || !navigator.clipboard) {
        return;
      }
      navigator.clipboard.writeText(email).then(function () {
        var original = btn.textContent;
        btn.textContent = "E-mail copiado";
        window.setTimeout(function () {
          btn.textContent = original;
        }, 2200);
      });
    });
  });

  var contactForm = document.getElementById("contact-form");
  var formStatus = document.getElementById("contact-form-status");
  var formSuccess = document.getElementById("contact-form-success");
  var formSuccessSummary = document.getElementById("contact-success-summary");
  var formSuccessMeta = document.getElementById("contact-success-meta");
  var sendAnotherBtn = document.getElementById("contact-send-another");
  var submitBtn = document.getElementById("contact-submit-btn");

  if (contactForm && formStatus) {
    var nomeInput = document.getElementById("contato-nome");
    var emailInput = document.getElementById("contato-email");
    var instituicaoInput = document.getElementById("contato-instituicao");
    var assuntoInput = document.getElementById("contato-assunto");
    var mensagemInput = document.getElementById("contato-mensagem");
    var honeyInput = document.getElementById("contato-website");
    var charCountEl = document.getElementById("contato-char-count");
    var topicButtons = contactForm.querySelectorAll("[data-topic-preset]");
    var defaultBtnLabel = submitBtn ? submitBtn.querySelector(".btn-label") : null;

    var updateCharCount = function () {
      if (!mensagemInput || !charCountEl) return;
      var len = mensagemInput.value.length;
      charCountEl.textContent = len + " / 2000";
    };

    if (mensagemInput) {
      mensagemInput.addEventListener("input", updateCharCount);
      updateCharCount();
    }

    [nomeInput, emailInput, assuntoInput, mensagemInput].forEach(function (field) {
      if (!field) return;
      field.addEventListener("input", function () {
        field.classList.remove("is-invalid");
      });
    });

    topicButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var preset = btn.getAttribute("data-topic-preset") || "";
        topicButtons.forEach(function (item) {
          item.classList.remove("is-active");
          item.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        if (assuntoInput) {
          assuntoInput.value = preset;
          assuntoInput.classList.remove("is-invalid");
        }
      });
    });

    if (assuntoInput) {
      assuntoInput.addEventListener("input", function () {
        topicButtons.forEach(function (item) {
          var matches = item.getAttribute("data-topic-preset") === assuntoInput.value.trim();
          item.classList.toggle("is-active", matches);
          item.setAttribute("aria-pressed", matches ? "true" : "false");
        });
      });
    }

    var setStatus = function (type, message) {
      formStatus.hidden = false;
      formStatus.className = "form-status" + (type ? " is-" + type : "");
      formStatus.textContent = message;
    };

    var setSubmitting = function (loading) {
      if (!submitBtn) return;
      submitBtn.disabled = loading;
      submitBtn.classList.toggle("is-loading", loading);
      if (defaultBtnLabel) {
        defaultBtnLabel.textContent = loading ? "Enviando mensagem..." : "Enviar mensagem";
      }
    };

    var showFallbackError = function (recipient, subjectText, formattedBody) {
      formStatus.hidden = false;
      formStatus.className = "form-status is-error";
      formStatus.innerHTML = "";

      var msg = document.createElement("p");
      msg.style.margin = "0";
      msg.textContent =
        "Não foi possível concluir o envio automático neste momento. Tente novamente ou encaminhe diretamente pelo seu aplicativo de e-mail:";
      formStatus.appendChild(msg);

      var actions = document.createElement("div");
      actions.className = "form-fallback-actions";

      var mailtoUrl =
        "mailto:" +
        encodeURIComponent(recipient) +
        "?subject=" +
        encodeURIComponent(subjectText) +
        "&body=" +
        encodeURIComponent(formattedBody);

      var mailLink = document.createElement("a");
      mailLink.className = "btn btn-primary btn-sm";
      mailLink.href = mailtoUrl;
      mailLink.textContent = "Abrir no aplicativo de e-mail";
      actions.appendChild(mailLink);

      if (navigator.clipboard && navigator.clipboard.writeText) {
        var copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "btn btn-secondary btn-sm";
        copyBtn.textContent = "Copiar mensagem";
        copyBtn.addEventListener("click", function () {
          navigator.clipboard
            .writeText("Para: " + recipient + "\nAssunto: " + subjectText + "\n\n" + formattedBody)
            .then(function () {
              copyBtn.textContent = "Mensagem copiada";
              window.setTimeout(function () {
                copyBtn.textContent = "Copiar mensagem";
              }, 2200);
            });
        });
        actions.appendChild(copyBtn);
      }

      formStatus.appendChild(actions);
    };

    var showSuccessCard = function (nome, email, assunto, recipient) {
      contactForm.hidden = true;
      formStatus.hidden = true;
      if (formSuccess) {
        if (formSuccessSummary) {
          formSuccessSummary.textContent =
            "Obrigado pelo contato, " +
            nome +
            ". Sua mensagem foi enviada para " +
            recipient +
            " e o retorno será encaminhado para o e-mail informado.";
        }
        if (formSuccessMeta) {
          formSuccessMeta.innerHTML = "";
          var rowEmail = document.createElement("div");
          rowEmail.innerHTML = "<span>E-mail de retorno:</span> ";
          rowEmail.appendChild(document.createTextNode(email));
          var rowAssunto = document.createElement("div");
          rowAssunto.innerHTML = "<span>Assunto:</span> ";
          rowAssunto.appendChild(document.createTextNode(assunto));
          formSuccessMeta.appendChild(rowEmail);
          formSuccessMeta.appendChild(rowAssunto);
        }
        formSuccess.hidden = false;
        formSuccess.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    };

    if (sendAnotherBtn) {
      sendAnotherBtn.addEventListener("click", function () {
        contactForm.reset();
        updateCharCount();
        topicButtons.forEach(function (item) {
          item.classList.remove("is-active");
          item.setAttribute("aria-pressed", "false");
        });
        if (formSuccess) formSuccess.hidden = true;
        formStatus.hidden = true;
        contactForm.hidden = false;
        if (nomeInput) nomeInput.focus();
      });
    }

    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var nome = nomeInput ? nomeInput.value.trim() : "";
      var email = emailInput ? emailInput.value.trim() : "";
      var instituicao = instituicaoInput ? instituicaoInput.value.trim() : "";
      var assunto = assuntoInput ? assuntoInput.value.trim() : "";
      var mensagem = mensagemInput ? mensagemInput.value.trim() : "";
      var honey = honeyInput ? honeyInput.value.trim() : "";

      if (honey) {
        return;
      }

      [nomeInput, emailInput, assuntoInput, mensagemInput].forEach(function (field) {
        if (field) field.classList.remove("is-invalid");
      });

      if (!nome) {
        if (nomeInput) {
          nomeInput.classList.add("is-invalid");
          nomeInput.focus();
        }
        setStatus("error", "Por favor, informe seu nome completo.");
        return;
      }

      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!email || !emailRegex.test(email)) {
        if (emailInput) {
          emailInput.classList.add("is-invalid");
          emailInput.focus();
        }
        setStatus("error", "Informe um endereço de e-mail válido para receber a resposta.");
        return;
      }

      if (!assunto) {
        if (assuntoInput) {
          assuntoInput.classList.add("is-invalid");
          assuntoInput.focus();
        }
        setStatus("error", "Informe ou selecione o assunto da mensagem.");
        return;
      }

      if (mensagem.length < 10) {
        if (mensagemInput) {
          mensagemInput.classList.add("is-invalid");
          mensagemInput.focus();
        }
        setStatus("error", "Escreva uma mensagem com pelo menos 10 caracteres.");
        return;
      }

      var recipient = contactForm.getAttribute("data-recipient") || "lucasleniar@gmail.com";
      var endpoint =
        contactForm.getAttribute("data-endpoint") ||
        "https://formsubmit.co/ajax/" + encodeURIComponent(recipient);
      var subjectText = "[Site Prof. Lucas Leniar] " + assunto;

      var bodyLines = [
        "Nome: " + nome,
        "E-mail de retorno: " + email
      ];
      if (instituicao) {
        bodyLines.push("Escola / Instituição: " + instituicao);
      }
      bodyLines.push("", "Mensagem:", mensagem);
      var formattedBody = bodyLines.join("\n");

      var payload = {
        name: nome,
        email: email,
        _replyto: email,
        _subject: subjectText,
        _template: "table",
        _captcha: "false",
        _honey: "",
        Instituicao: instituicao || "Não informada",
        Assunto: assunto,
        Mensagem: mensagem
      };

      formStatus.hidden = true;
      setSubmitting(true);

      var controller = typeof AbortController !== "undefined" ? new AbortController() : null;
      var timeoutId = controller
        ? window.setTimeout(function () {
            controller.abort();
          }, 12000)
        : null;

      fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload),
        signal: controller ? controller.signal : undefined
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error("HTTP " + response.status);
          }
          return response.json();
        })
        .then(function (data) {
          var ok =
            data &&
            (data.success === true ||
              data.success === "true" ||
              (typeof data.message === "string" && data.message.toLowerCase().indexOf("sent") !== -1));
          if (!ok) {
            throw new Error("Delivery rejected");
          }
          setSubmitting(false);
          showSuccessCard(nome, email, assunto, recipient);
        })
        .catch(function () {
          setSubmitting(false);
          showFallbackError(recipient, subjectText, formattedBody);
        })
        .finally(function () {
          if (timeoutId) window.clearTimeout(timeoutId);
        });
    });
  }

  /* ========================================================================
     12. Repositório Protegido de Scripts para Linux (.sh)
     ======================================================================== */
  var scriptsApp = document.querySelector("[data-scripts-app]");
  if (scriptsApp) {
    var SCRIPTS_AUTH_KEY = "lucasleniar_scripts_auth";
    var SCRIPTS_PASS = "lucas123";
    var SITE_ORIGIN = "https://www.lucasleniar.com.br";

    var SCRIPT_LIST = [
      {
        id: "script",
        name: "script.sh",
        recommended: true,
        recommendedTag: "Use este script",
        recommendedNote:
          "Use este script como opção principal: ele abre um menu interativo completo no terminal para rodar wallpaper.sh, update.sh, ponto.sh ou todos em sequência com um único comando.",
        linesLabel: "75 linhas",
        shortSummary: "Menu interativo centralizado para instalar todos os scripts do laboratório",
        shortMeta: "Linux Mint · Tudo-em-um · Requer sudo",
        url: "/mint/script.sh",
        meta: ["Bash", "Recomendado", "Menu interativo", "Requer sudo"],
        subtitle: "Instalador centralizado com menu interativo (tudo-em-um)",
        desc: "Funciona como o painel principal das estações Linux Mint: exibe um menu interativo no terminal para escolher entre wallpaper.sh, update.sh, ponto.sh ou executar todos em sequência automaticamente, com detecção nativa de wget e curl.",
        cmds: {
          wget: "wget -qO- " + SITE_ORIGIN + "/mint/script.sh | sudo bash",
          audit: "wget -qO script.sh " + SITE_ORIGIN + "/mint/script.sh && less script.sh && sudo bash script.sh",
          curl: "curl -sSL " + SITE_ORIGIN + "/mint/script.sh | sudo bash"
        },
        steps: [
          {
            title: "Abertura do menu interativo no terminal",
            body: "Limpa a tela e exibe o painel colorido <code>INSTALAÇÃO DE SCRIPTS</code> com opções numeradas de <code>[1]</code> a <code>[4]</code> e <code>[0]</code> para sair."
          },
          {
            title: "Leitura interativa mesmo via pipe",
            body: "Lê a opção digitada diretamente de <code>/dev/tty</code>, garantindo funcionamento perfeito ao rodar via <code>wget -qO- ... | sudo bash</code>."
          },
          {
            title: "Execução individual ou em sequência",
            body: "Permite rodar separadamente <code>wallpaper.sh</code> (1), <code>update.sh</code> (2) ou <code>ponto.sh</code> (3), ou escolher a opção <code>[4]</code> para executar todos na ordem certa."
          },
          {
            title: "Fallback automático entre wget e curl",
            body: "Usa <code>wget -qO- ... | sudo bash</code> por padrão, alterna automaticamente para <code>curl -sSL</code> se necessário e aguarda <code>[ENTER]</code> antes de retornar ao menu."
          }
        ],
        specs: [
          { label: "Arquivo", value: "/mint/script.sh", mono: true },
          { label: "Função", value: "Menu instalador (tudo-em-um)", mono: false },
          { label: "Privilégios", value: "Root / sudo", mono: false },
          { label: "Tamanho", value: "75 linhas · 2,2 KB", mono: true }
        ],
        output:
          "==========================================\n" +
          "          INSTALAÇÃO DE SCRIPTS           \n" +
          "==========================================\n\n" +
          "  [1] Executar wallpaper.sh\n" +
          "  [2] Executar update.sh\n" +
          "  [3] Executar ponto.sh\n" +
          "  [4] Executar TODOS em sequência\n\n" +
          "  [0] Sair\n\n" +
          "==========================================\n" +
          "Escolha uma opção: 4\n\n" +
          ">>> Baixando e executando wallpaper.sh..."
      },
      {
        id: "wallpaper",
        name: "wallpaper.sh",
        linesLabel: "134 linhas",
        shortSummary: "Instalador global de wallpaper com verificação automática (10h)",
        shortMeta: "Linux Mint · systemd · Requer sudo",
        url: "/mint/wallpaper.sh",
        meta: ["Bash", "Linux Mint", "systemd timer (10h)", "Requer sudo"],
        subtitle: "Instalador global de wallpaper com atualização automática",
        desc: "Instala o verificador /usr/local/bin/lucas-wallpaper-check.sh e configura serviço e timer no systemd para checar version.txt e atualizar o papel de parede a cada 10 horas.",
        cmds: {
          wget: "wget -qO- " + SITE_ORIGIN + "/mint/wallpaper.sh | sudo bash",
          audit: "wget -qO wallpaper.sh " + SITE_ORIGIN + "/mint/wallpaper.sh && less wallpaper.sh && sudo bash wallpaper.sh",
          curl: "curl -sSL " + SITE_ORIGIN + "/mint/wallpaper.sh | sudo bash"
        },
        steps: [
          {
            title: "Validação de privilégios root",
            body: "Confere <code>$EUID -eq 0</code> e interrompe imediatamente caso o instalador não seja executado com <code>sudo</code>."
          },
          {
            title: "Preparação de diretórios e controle de versão",
            body: "Cria <code>/var/local/lucas-wallpaper</code>, inicializa <code>version.txt</code> e prepara o log em <code>/var/log/lucas-wallpaper.log</code>."
          },
          {
            title: "Instalação do verificador automático",
            body: "Grava <code>/usr/local/bin/lucas-wallpaper-check.sh</code> para comparar a versão remota em <code>/mint/version.txt</code> e aplicar novas atualizações."
          },
          {
            title: "Criação e ativação do serviço systemd",
            body: "Configura <code>lucas-wallpaper.service</code> e <code>lucas-wallpaper.timer</code> com checagem automática 5 minutos após o boot e a cada 10 horas."
          }
        ],
        specs: [
          { label: "Arquivo", value: "/mint/wallpaper.sh", mono: true },
          { label: "Privilégios", value: "Root / sudo", mono: false },
          { label: "Agendamento", value: "systemd · 10 em 10h", mono: true },
          { label: "Tamanho", value: "134 linhas · 4,3 KB", mono: true }
        ],
        output:
          "▶ Iniciando instalação do sistema de wallpaper...\n" +
          "-------------------------------------------------------\n" +
          "✅ INSTALAÇÃO CONCLUÍDA COM SUCESSO\n" +
          "⏱️ Verificação automática a cada 10 horas\n" +
          "📝 Log: /var/log/lucas-wallpaper.log\n" +
          "-------------------------------------------------------"
      },
      {
        id: "update",
        name: "update.sh",
        linesLabel: "56 linhas",
        shortSummary: "Atualização silenciosa do Linux Mint via APT e crontab",
        shortMeta: "Linux Mint · APT · Requer sudo",
        url: "/mint/update.sh",
        meta: ["Bash", "Linux Mint", "APT silencioso + Cron", "Requer sudo"],
        subtitle: "Automação de atualizações APT e sincronização de wallpaper",
        desc: "Instala /usr/local/bin/auto-update-mint.sh, agenda verificação de hora em hora no crontab do root comparando /mint/apt-version.txt e executa apt-get update, upgrade, autoremove e wallpaper.sh automaticamente.",
        cmds: {
          wget: "wget -qO- " + SITE_ORIGIN + "/mint/update.sh | sudo bash",
          audit: "wget -qO update.sh " + SITE_ORIGIN + "/mint/update.sh && less update.sh && sudo bash update.sh",
          curl: "curl -sSL " + SITE_ORIGIN + "/mint/update.sh | sudo bash"
        },
        steps: [
          {
            title: "Validação de privilégios administrativos",
            body: "Verifica <code>$EUID -eq 0</code> e garante execução segura como administrador via <code>sudo</code>."
          },
          {
            title: "Criação do script de atualização silenciosa",
            body: "Instala <code>/usr/local/bin/auto-update-mint.sh</code> com <code>DEBIAN_FRONTEND=noninteractive</code> para atualizar pacotes sem interromper o uso."
          },
          {
            title: "Checagem remota por data (apt-version.txt)",
            body: "Consulta <code>/mint/apt-version.txt</code> e só executa <code>apt-get update/upgrade/autoremove</code> + <code>wallpaper.sh</code> quando há nova data publicada."
          },
          {
            title: "Agendamento no crontab do root",
            body: "Registra execução de hora em hora (<code>0 * * * *</code>) com saída em <code>/var/log/auto-update-mint.log</code> e roda a primeira verificação na hora."
          }
        ],
        specs: [
          { label: "Arquivo", value: "/mint/update.sh", mono: true },
          { label: "Privilégios", value: "Root / sudo", mono: false },
          { label: "Agendamento", value: "crontab · 0 * * * *", mono: true },
          { label: "Tamanho", value: "56 linhas · 1,7 KB", mono: true }
        ],
        output:
          "Instalação concluída: Permissões aplicadas e automação agendada."
      },
      {
        id: "ponto",
        name: "ponto.sh",
        linesLabel: "28 linhas",
        shortSummary: "Registro de ponto e log de presença com timestamp e IP",
        shortMeta: "Linux Mint · Auditoria · Requer sudo",
        url: "/mint/ponto.sh",
        meta: ["Bash", "Linux Mint", "Auditoria de laboratório", "Requer sudo"],
        subtitle: "Registro e auditoria de presença em laboratório",
        desc: "Executa a rotina de ponto nas estações Linux Mint do laboratório a partir de /mint/ponto.sh.",
        cmds: {
          wget: "wget -qO- " + SITE_ORIGIN + "/mint/ponto.sh | sudo bash",
          audit: "wget -qO ponto.sh " + SITE_ORIGIN + "/mint/ponto.sh && less ponto.sh && sudo bash ponto.sh",
          curl: "curl -sSL " + SITE_ORIGIN + "/mint/ponto.sh | sudo bash"
        },
        steps: [
          {
            title: "Coleta de metadados da estação",
            body: "Obtém <code>date '+%Y-%m-%d %H:%M:%S'</code>, <code>whoami</code>, <code>hostname</code> e o primeiro IP de <code>hostname -I</code>."
          },
          {
            title: "Exibição do comprovante no terminal",
            body: "Imprime cabeçalho estruturado com data/hora, usuário ativo e identificação da máquina."
          },
          {
            title: "Gravação incremental no arquivo de log",
            body: "Adiciona a linha assinada com <code>EVENTO: REGISTRO_OK</code> em <code>$HOME/.registro_ponto.log</code>."
          },
          {
            title: "Auditoria imediata dos últimos 5 registros",
            body: "Exibe os registros recentes com <code>tail -n 5</code> para conferência rápida em laboratório."
          }
        ],
        specs: [
          { label: "Arquivo", value: "/mint/ponto.sh", mono: true },
          { label: "Log local", value: "$HOME/.registro_ponto.log", mono: true },
          { label: "Execução", value: "wget -qO- ... | sudo bash", mono: true },
          { label: "Pasta", value: "/mint/", mono: true }
        ],
        output:
          "==============================================\n" +
          " REGISTRO DE PONTO / PRESENÇA DE LABORATÓRIO\n" +
          "==============================================\n" +
          "Data/Hora: 2026-11-22 10:15:04\n" +
          "Usuário:   root\n" +
          "Máquina:   lab-info-07 (192.168.10.27)\n" +
          "----------------------------------------------\n" +
          "[✓] Ponto registrado com sucesso em /root/.registro_ponto.log\n\n" +
          "Últimos registros gravados:\n" +
          "[2026-11-22 10:15:04] | USUARIO: root | HOST: lab-info-07 | IP: 192.168.10.27 | EVENTO: REGISTRO_OK"
      }
    ];

    var SCRIPT_CATALOG = {};
    SCRIPT_LIST.forEach(function (item) {
      SCRIPT_CATALOG[item.id] = item;
    });

    var activeScriptId = "script";
    var activeCmdMode = "wget";
    var activeStageTab = "steps";
    var activeFilter = "";
    var isUnlocked = false;
    var sourceCache = {};

    var gateSection = scriptsApp.querySelector("[data-scripts-gate]");
    var vaultSection = scriptsApp.querySelector("[data-scripts-vault]");
    var gateCard = document.getElementById("scripts-auth-gate");
    var authForm = scriptsApp.querySelector("[data-scripts-auth-form]");
    var passInput = document.getElementById("scripts-password-input");
    var passToggleBtn = scriptsApp.querySelector("[data-toggle-password]");
    var feedbackEl = scriptsApp.querySelector("[data-scripts-feedback]");
    var lockBtn = scriptsApp.querySelector("[data-scripts-lock-btn]");

    var vaultCountEl = scriptsApp.querySelector("[data-scripts-count]");
    var sidebarCountEl = scriptsApp.querySelector("[data-sidebar-count]");
    var filterInput = document.getElementById("scripts-filter-input");
    var scriptListEl = scriptsApp.querySelector("[data-scripts-list]");
    var emptyFilterEl = scriptsApp.querySelector("[data-scripts-empty]");
    var clearFilterBtn = scriptsApp.querySelector("[data-clear-filter]");

    var modeBtns = Array.prototype.slice.call(scriptsApp.querySelectorAll("[data-cmd-mode]"));
    var tabBtns = Array.prototype.slice.call(scriptsApp.querySelectorAll("[data-stage-tab]"));
    var tabPanels = Array.prototype.slice.call(scriptsApp.querySelectorAll("[data-stage-panel]"));

    var stageMeta = scriptsApp.querySelector("[data-stage-meta]");
    var stageName = scriptsApp.querySelector("[data-stage-name]");
    var stageSubtitle = scriptsApp.querySelector("[data-stage-subtitle]");
    var stageDesc = scriptsApp.querySelector("[data-stage-desc]");
    var stageRecommended = scriptsApp.querySelector("[data-stage-recommended]");
    var stageDownload = scriptsApp.querySelector("[data-stage-download]");
    var stageSteps = scriptsApp.querySelector("[data-stage-steps]");
    var stageSpecs = scriptsApp.querySelector("[data-stage-specs]");
    var stageOutput = scriptsApp.querySelector("[data-stage-output]");
    var outputTitle = scriptsApp.querySelector("[data-output-title]");

    var runnerCode = scriptsApp.querySelector("[data-runner-code]");
    var runnerCopyBtn = scriptsApp.querySelector("[data-runner-copy]");

    var codeFilename = scriptsApp.querySelector("[data-code-filename]");
    var codeDownload = scriptsApp.querySelector("[data-code-download]");
    var codeTbody = scriptsApp.querySelector("[data-code-tbody]");
    var copySourceBtn = scriptsApp.querySelector("[data-copy-source]");

    var escapeHtml = function (str) {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    };

    var highlightBashLine = function (rawLine) {
      var trimmed = rawLine.trim();
      if (trimmed.indexOf("#") === 0) {
        return '<span class="tok-comment">' + escapeHtml(rawLine) + "</span>";
      }
      var safe = escapeHtml(rawLine);
      safe = safe.replace(/(&quot;[^&]*?&quot;|'[^']*?')/g, '<span class="tok-str">$1</span>');
      safe = safe.replace(/(\$[A-Za-z_][A-Za-z0-9_]*|\$\{[^}]+\})/g, '<span class="tok-var">$1</span>');
      safe = safe.replace(
        /\b(if|then|elif|else|fi|for|in|do|done|set|echo|exit|sudo|apt-get|curl|wget|mkdir|chown|timedatectl|systemctl|gsettings|xfconf-query|command|tail|awk|grep)\b/g,
        '<span class="tok-kw">$1</span>'
      );
      return safe || " ";
    };

    var renderCodeLines = function (source) {
      if (!codeTbody) return;
      var lines = source.replace(/\r\n/g, "\n").split("\n");
      if (lines.length > 1 && lines[lines.length - 1] === "") {
        lines.pop();
      }
      codeTbody.innerHTML = lines
        .map(function (line, index) {
          return (
            '<tr><td class="code-ln tabular">' +
            (index + 1) +
            '</td><td class="code-src">' +
            highlightBashLine(line) +
            "</td></tr>"
          );
        })
        .join("");
    };

    var loadScriptSource = function (script) {
      if (!isUnlocked || !codeTbody) return;
      if (codeFilename) codeFilename.textContent = script.url.replace(/^\//, "");
      if (codeDownload) codeDownload.setAttribute("href", script.url);

      if (sourceCache[script.id]) {
        renderCodeLines(sourceCache[script.id]);
        return;
      }

      codeTbody.innerHTML =
        '<tr><td class="code-ln tabular">1</td><td class="code-src">Carregando ' +
        escapeHtml(script.name) +
        "...</td></tr>";

      fetch(script.url)
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          return res.text();
        })
        .then(function (text) {
          sourceCache[script.id] = text;
          if (isUnlocked && activeScriptId === script.id) {
            renderCodeLines(text);
          }
        })
        .catch(function () {
          if (isUnlocked && activeScriptId === script.id) {
            renderCodeLines("# Não foi possível carregar o código. Utilize o botão Baixar .sh.");
          }
        });
    };

    var copyTextWithFeedback = function (text, buttonEl, successLabel) {
      if (!text || !buttonEl) return;
      var original = buttonEl.textContent;
      var done = function () {
        buttonEl.textContent = successLabel;
        window.setTimeout(function () {
          buttonEl.textContent = original;
        }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done);
      } else {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
          done();
        } catch (_err) {}
        document.body.removeChild(ta);
      }
    };

    var clearVaultDom = function () {
      if (scriptListEl) scriptListEl.innerHTML = "";
      if (stageMeta) stageMeta.innerHTML = "";
      if (stageName) stageName.textContent = "";
      if (stageSubtitle) stageSubtitle.textContent = "";
      if (stageDesc) stageDesc.textContent = "";
      if (stageRecommended) {
        stageRecommended.innerHTML = "";
        stageRecommended.hidden = true;
      }
      if (runnerCode) runnerCode.textContent = "";
      if (stageSteps) stageSteps.innerHTML = "";
      if (stageSpecs) stageSpecs.innerHTML = "";
      if (codeTbody) codeTbody.innerHTML = "";
      if (stageOutput) stageOutput.textContent = "";
      if (outputTitle) outputTitle.textContent = "";
      if (codeFilename) codeFilename.textContent = "";
    };

    var renderSidebarList = function () {
      if (!scriptListEl || !isUnlocked) return;
      var query = activeFilter.trim().toLowerCase();
      var visible = SCRIPT_LIST.filter(function (item) {
        if (!query) return true;
        var haystack = (
          item.name +
          " " +
          item.shortSummary +
          " " +
          item.shortMeta +
          " " +
          item.desc
        ).toLowerCase();
        return haystack.indexOf(query) !== -1;
      });

      if (vaultCountEl) {
        vaultCountEl.textContent =
          SCRIPT_LIST.length + (SCRIPT_LIST.length === 1 ? " rotina disponível" : " rotinas disponíveis");
      }
      if (sidebarCountEl) {
        sidebarCountEl.textContent = visible.length + " / " + SCRIPT_LIST.length;
      }

      if (emptyFilterEl) {
        emptyFilterEl.hidden = visible.length > 0;
      }

      if (visible.length > 0) {
        var activeStillVisible = visible.some(function (item) {
          return item.id === activeScriptId;
        });
        if (!activeStillVisible) {
          activeScriptId = visible[0].id;
        }
      }

      scriptListEl.innerHTML = visible
        .map(function (item) {
          var isActive = item.id === activeScriptId;
          var recPointer = item.recommended
            ? '<span class="script-rec-pointer">' +
              '<svg class="script-rec-arrow" width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">' +
              '<path d="M3 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />' +
              "</svg>" +
              "<span>" +
              escapeHtml(item.recommendedTag || "Use este script") +
              "</span>" +
              "</span>"
            : "";
          return (
            '<button type="button" class="script-nav-item' +
            (item.recommended ? " script-nav-item--recommended" : "") +
            (isActive ? " is-active" : "") +
            '" role="tab" aria-selected="' +
            (isActive ? "true" : "false") +
            '" data-select-script="' +
            escapeHtml(item.id) +
            '">' +
            recPointer +
            '<span class="script-nav-top">' +
            '<span class="script-nav-name">' +
            escapeHtml(item.name) +
            "</span>" +
            '<span class="script-nav-lines tabular">' +
            escapeHtml(item.linesLabel) +
            "</span>" +
            "</span>" +
            '<span class="script-nav-summary">' +
            escapeHtml(item.shortSummary) +
            "</span>" +
            '<span class="script-nav-meta">' +
            escapeHtml(item.shortMeta) +
            "</span>" +
            "</button>"
          );
        })
        .join("");

      Array.prototype.slice
        .call(scriptListEl.querySelectorAll("[data-select-script]"))
        .forEach(function (btn) {
          btn.addEventListener("click", function () {
            var nextId = btn.getAttribute("data-select-script");
            if (!nextId || !SCRIPT_CATALOG[nextId]) return;
            activeScriptId = nextId;
            renderWorkbench();
          });
        });
    };

    var renderWorkbench = function () {
      if (gateSection) gateSection.hidden = isUnlocked;
      if (vaultSection) vaultSection.hidden = !isUnlocked;

      if (!isUnlocked) {
        clearVaultDom();
        return;
      }

      renderSidebarList();

      var script = SCRIPT_CATALOG[activeScriptId] || SCRIPT_LIST[0];

      modeBtns.forEach(function (btn) {
        var active = btn.getAttribute("data-cmd-mode") === activeCmdMode;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });

      tabBtns.forEach(function (btn) {
        var active = btn.getAttribute("data-stage-tab") === activeStageTab;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });

      tabPanels.forEach(function (panel) {
        panel.hidden = panel.getAttribute("data-stage-panel") !== activeStageTab;
      });

      if (stageMeta) {
        stageMeta.innerHTML = script.meta
          .map(function (item) {
            return "<span>" + escapeHtml(item) + "</span>";
          })
          .join('<span aria-hidden="true">·</span>');
      }
      if (stageName) stageName.textContent = script.name;
      if (stageSubtitle) stageSubtitle.textContent = script.subtitle;
      if (stageDesc) stageDesc.textContent = script.desc;
      if (stageRecommended) {
        if (script.recommended && script.recommendedNote) {
          stageRecommended.hidden = false;
          stageRecommended.innerHTML =
            '<span class="stage-rec-arrow-wrap" aria-hidden="true">' +
            '<svg class="stage-rec-arrow" width="22" height="22" viewBox="0 0 24 24" fill="none">' +
            '<path d="M4 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />' +
            "</svg>" +
            "</span>" +
            '<div class="stage-rec-copy">' +
            "<strong>Recomendado — use este script!</strong>" +
            "<p>" +
            escapeHtml(script.recommendedNote) +
            "</p>" +
            "</div>";
        } else {
          stageRecommended.hidden = true;
          stageRecommended.innerHTML = "";
        }
      }
      if (stageDownload) stageDownload.setAttribute("href", script.url);

      if (runnerCode) {
        runnerCode.textContent = script.cmds[activeCmdMode] || script.cmds.wget;
      }

      if (stageSpecs) {
        stageSpecs.innerHTML = script.specs
          .map(function (spec) {
            return (
              '<div class="spec-row"><dt>' +
              escapeHtml(spec.label) +
              '</dt><dd class="' +
              (spec.mono ? "mono tabular" : "") +
              '">' +
              escapeHtml(spec.value) +
              "</dd></div>"
            );
          })
          .join("");
      }

      if (stageSteps) {
        stageSteps.innerHTML = script.steps
          .map(function (step, idx) {
            var num = idx + 1 < 10 ? "0" + (idx + 1) : String(idx + 1);
            return (
              '<li><span class="step-idx tabular">' +
              num +
              "</span><div><strong>" +
              escapeHtml(step.title) +
              "</strong><p>" +
              step.body +
              "</p></div></li>"
            );
          })
          .join("");
      }

      if (outputTitle) outputTitle.textContent = "bash " + script.name + " — saída padrão (stdout)";
      if (stageOutput) stageOutput.textContent = script.output;

      if (activeStageTab === "source") {
        loadScriptSource(script);
      }
    };

    try {
      isUnlocked = window.sessionStorage.getItem(SCRIPTS_AUTH_KEY) === "true";
    } catch (_err) {
      isUnlocked = false;
    }

    var hashKey = (window.location.hash || "").replace("#", "").toLowerCase();
    if (SCRIPT_CATALOG[hashKey]) {
      activeScriptId = hashKey;
    }

    if (passToggleBtn && passInput) {
      passToggleBtn.addEventListener("click", function () {
        var showing = passInput.type === "text";
        passInput.type = showing ? "password" : "text";
        passToggleBtn.setAttribute("aria-pressed", showing ? "false" : "true");
        passToggleBtn.setAttribute("aria-label", showing ? "Mostrar senha" : "Ocultar senha");
        passInput.focus();
      });
    }

    if (passInput) {
      passInput.addEventListener("input", function () {
        passInput.classList.remove("is-invalid");
        if (feedbackEl && !feedbackEl.hidden) {
          feedbackEl.hidden = true;
          feedbackEl.textContent = "";
        }
      });
    }

    if (authForm && passInput) {
      authForm.addEventListener("submit", function (event) {
        event.preventDefault();
        var val = (passInput.value || "").trim().toLowerCase();
        if (val === SCRIPTS_PASS) {
          isUnlocked = true;
          try {
            window.sessionStorage.setItem(SCRIPTS_AUTH_KEY, "true");
          } catch (_err) {}
          passInput.value = "";
          passInput.type = "password";
          passInput.classList.remove("is-invalid");
          if (feedbackEl) {
            feedbackEl.hidden = true;
            feedbackEl.textContent = "";
          }
          renderWorkbench();
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          passInput.classList.add("is-invalid");
          if (gateCard) {
            gateCard.classList.remove("is-shake");
            void gateCard.offsetWidth;
            gateCard.classList.add("is-shake");
          }
          if (feedbackEl) {
            feedbackEl.hidden = false;
            feedbackEl.textContent = "Senha incorreta. Verifique e tente novamente.";
          }
          passInput.focus();
        }
      });
    }

    if (lockBtn) {
      lockBtn.addEventListener("click", function () {
        isUnlocked = false;
        activeFilter = "";
        if (filterInput) filterInput.value = "";
        try {
          window.sessionStorage.removeItem(SCRIPTS_AUTH_KEY);
        } catch (_err) {}
        renderWorkbench();
        if (passInput) passInput.focus();
      });
    }

    if (filterInput) {
      filterInput.addEventListener("input", function () {
        activeFilter = filterInput.value || "";
        renderWorkbench();
      });
    }

    if (clearFilterBtn && filterInput) {
      clearFilterBtn.addEventListener("click", function () {
        activeFilter = "";
        filterInput.value = "";
        renderWorkbench();
        filterInput.focus();
      });
    }

    modeBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-cmd-mode");
        if (!mode) return;
        activeCmdMode = mode;
        renderWorkbench();
      });
    });

    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var tab = btn.getAttribute("data-stage-tab");
        if (!tab) return;
        activeStageTab = tab;
        renderWorkbench();
      });
    });

    if (runnerCopyBtn) {
      runnerCopyBtn.addEventListener("click", function () {
        var script = SCRIPT_CATALOG[activeScriptId] || SCRIPT_LIST[0];
        var cmd = script.cmds[activeCmdMode] || script.cmds.wget;
        copyTextWithFeedback(cmd, runnerCopyBtn, "Copiado");
      });
    }

    if (copySourceBtn) {
      copySourceBtn.addEventListener("click", function () {
        var src = sourceCache[activeScriptId];
        if (src) {
          copyTextWithFeedback(src, copySourceBtn, "Código copiado");
        }
      });
    }

    renderWorkbench();
  }

  /* ========================================================================
     13. Linha do Tempo Interativa de Formação (Filtros + Dark Mode + Dados)
     ======================================================================== */
  var academicSection = document.querySelector("[data-academic-timeline]");
  if (academicSection) {
    var timelineListEl = academicSection.querySelector("[data-timeline-list]");
    var filterBtns = Array.prototype.slice.call(
      academicSection.querySelectorAll("[data-timeline-filter]")
    );
    var themeToggleBtn = academicSection.querySelector("[data-timeline-theme-toggle]");
    var themeToggleLabel = academicSection.querySelector("[data-theme-toggle-label]");
    var TIMELINE_THEME_KEY = "lucasleniar_timeline_dark";

    var TIMELINE_ICONS = {
      graduation:
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none">' +
        '<path d="M22 10L12 5L2 10L12 15L22 10ZM6 12V17C6 18.66 8.69 20 12 20C15.31 20 18 18.66 18 17V12" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>' +
        "</svg>",
      book:
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none">' +
        '<path d="M2 3H8C10.21 3 12 4.79 12 7V21C12 19.34 10.66 18 9 18H2V3ZM22 3H16C13.79 3 12 4.79 12 7V21C12 19.34 13.34 18 15 18H22V3Z" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>' +
        "</svg>",
      code:
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none">' +
        '<path d="M16 18L22 12L16 6M8 6L2 12L8 18M14 4L10 20" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>' +
        "</svg>",
      award:
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none">' +
        '<circle cx="12" cy="8" r="6" stroke="currentColor" stroke-width="1.9"/>' +
        '<path d="M15.477 12.89L17 22L12 19L7 22L8.523 12.89" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>' +
        "</svg>"
    };

    var escText = function (value) {
      return String(value || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    };

    var timelineData = Array.isArray(window.ACADEMIC_TIMELINE_ITEMS)
      ? window.ACADEMIC_TIMELINE_ITEMS
      : null;

    var activeCategory = "all";

    var updateCounts = function () {
      if (!timelineData) return;
      var counts = { all: timelineData.length, graduacao: 0, docencia: 0, tecnico: 0 };
      timelineData.forEach(function (item) {
        if (counts.hasOwnProperty(item.category)) {
          counts[item.category] += 1;
        }
      });
      Object.keys(counts).forEach(function (key) {
        var el = academicSection.querySelector('[data-filter-count="' + key + '"]');
        if (el) el.textContent = String(counts[key]);
      });
    };

    var renderAcademicTimeline = function () {
      if (!timelineListEl || !timelineData) return;

      var progressBar = timelineListEl.querySelector(".timeline-progress");
      var filtered = timelineData.filter(function (item) {
        return activeCategory === "all" || item.category === activeCategory;
      });

      var itemsHtml = filtered
        .map(function (item, index) {
          var sideClass = index % 2 === 0 ? "is-left" : "is-right";
          var ongoingClass = item.statusTone === "ongoing" ? " is-ongoing" : "";
          var statusToneClass =
            item.statusTone === "ongoing"
              ? "is-ongoing"
              : item.statusTone === "active"
                ? "is-active"
                : "is-done";
          var iconSvg = TIMELINE_ICONS[item.icon] || TIMELINE_ICONS.award;
          var pulseHtml =
            item.statusTone === "ongoing" ? '<span class="at-node-pulse"></span>' : "";
          var detailHtml = item.statusDetail
            ? '<p class="at-status-detail">' + escText(item.statusDetail) + "</p>"
            : "";
          var skillsHtml = (item.skills || [])
            .map(function (skill) {
              return "<span>" + escText(skill) + "</span>";
            })
            .join('<span aria-hidden="true">·</span>');

          var mobilePeriod = item.periodSub
            ? escText(item.period) + " · " + escText(item.periodSub)
            : escText(item.period);

          return (
            '<li class="at-item ' +
            sideClass +
            ongoingClass +
            '" data-category="' +
            escText(item.category) +
            '">' +
            '<div class="at-date-col">' +
            '<span class="at-period tabular">' +
            escText(item.period) +
            "</span>" +
            (item.periodSub
              ? '<span class="at-period-sub tabular">' + escText(item.periodSub) + "</span>"
              : "") +
            "</div>" +
            '<div class="at-node" aria-hidden="true">' +
            pulseHtml +
            iconSvg +
            "</div>" +
            '<article class="at-card">' +
            '<div class="at-card-top">' +
            '<span class="at-category">' +
            escText(item.categoryLabel) +
            "</span>" +
            '<span class="at-sep" aria-hidden="true">·</span>' +
            '<span class="at-status ' +
            statusToneClass +
            '">' +
            escText(item.status) +
            "</span>" +
            "</div>" +
            '<p class="at-mobile-period tabular">' +
            mobilePeriod +
            "</p>" +
            "<h3>" +
            escText(item.title) +
            "</h3>" +
            '<p class="at-institution">' +
            escText(item.institution) +
            "</p>" +
            detailHtml +
            '<p class="at-desc">' +
            item.descriptionHtml +
            "</p>" +
            '<div class="at-skills" aria-label="Competências e áreas">' +
            skillsHtml +
            "</div>" +
            "</article>" +
            "</li>"
          );
        })
        .join("");

      timelineListEl.innerHTML = itemsHtml;
      if (progressBar) {
        timelineListEl.insertBefore(progressBar, timelineListEl.firstChild);
      }

      filterBtns.forEach(function (btn) {
        var active = btn.getAttribute("data-timeline-filter") === activeCategory;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });

      window.dispatchEvent(new Event("scroll"));
    };

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = btn.getAttribute("data-timeline-filter") || "all";
        activeCategory = next;
        renderAcademicTimeline();
      });
    });

    var applyTimelineTheme = function (isDark) {
      academicSection.classList.toggle("is-dark", isDark);
      if (themeToggleBtn) {
        themeToggleBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
      }
      if (themeToggleLabel) {
        themeToggleLabel.textContent = isDark ? "Modo claro" : "Modo escuro";
      }
    };

    var savedDark = false;
    try {
      savedDark = window.localStorage.getItem(TIMELINE_THEME_KEY) === "true";
    } catch (_err) {}
    applyTimelineTheme(savedDark);

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener("click", function () {
        var nextDark = !academicSection.classList.contains("is-dark");
        applyTimelineTheme(nextDark);
        try {
          window.localStorage.setItem(TIMELINE_THEME_KEY, nextDark ? "true" : "false");
        } catch (_err) {}
      });
    }

    updateCounts();
    renderAcademicTimeline();
  }

  /* ==========================================================================
     17. VÍDEOS OTIMIZADOS SOB DEMANDA + LIGHTBOX EDITORIAL (/sobre/)
     ========================================================================== */
  var lazyVideos = Array.prototype.slice.call(document.querySelectorAll("video[data-lazy-video]"));
  if (lazyVideos.length > 0) {
    var pauseIconSvg =
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" />' +
      '<rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />' +
      "</svg>";
    var playIconSvg =
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<path d="M7 5.5L19 12L7 18.5V5.5Z" fill="currentColor" />' +
      "</svg>";

    var syncToggleIcon = function (video) {
      var wrap = video.closest(".trajectory-media");
      var btn = wrap ? wrap.querySelector("[data-video-toggle]") : null;
      if (!btn) return;
      var paused = video.paused;
      btn.innerHTML = paused ? playIconSvg : pauseIconSvg;
      btn.setAttribute("aria-pressed", paused ? "true" : "false");
    };

    lazyVideos.forEach(function (video) {
      var wrap = video.closest(".trajectory-media");
      var btn = wrap ? wrap.querySelector("[data-video-toggle]") : null;
      if (prefersReducedMotion) {
        video.dataset.userPaused = "true";
        syncToggleIcon(video);
      }
      if (btn) {
        btn.addEventListener("click", function () {
          if (video.paused) {
            video.dataset.userPaused = "false";
            var p = video.play();
            if (p && typeof p.catch === "function") p.catch(function () {});
          } else {
            video.dataset.userPaused = "true";
            video.pause();
          }
          syncToggleIcon(video);
        });
      }
      video.addEventListener("play", function () {
        syncToggleIcon(video);
      });
      video.addEventListener("pause", function () {
        syncToggleIcon(video);
      });
    });

    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      var videoObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            var v = entry.target;
            if (v.dataset.userPaused === "true") return;
            if (entry.isIntersecting) {
              var playPromise = v.play();
              if (playPromise && typeof playPromise.catch === "function") {
                playPromise.catch(function () {});
              }
            } else {
              v.pause();
            }
          });
        },
        { threshold: 0.25 }
      );
      lazyVideos.forEach(function (v) {
        videoObserver.observe(v);
      });
    }
  }

  var galleryRoot = document.querySelector("[data-media-gallery]");
  if (galleryRoot) {
    var triggers = Array.prototype.slice.call(galleryRoot.querySelectorAll("[data-lightbox-open]"));
    var itemsMap = {};
    triggers.forEach(function (el) {
      var idx = parseInt(el.getAttribute("data-lightbox-open") || "0", 10);
      if (!itemsMap[idx]) {
        itemsMap[idx] = {
          index: idx,
          type: el.getAttribute("data-lightbox-type") || "image",
          src: el.getAttribute("data-lightbox-src") || "",
          poster: el.getAttribute("data-lightbox-poster") || "",
          kicker: el.getAttribute("data-lightbox-kicker") || "",
          title: el.getAttribute("data-lightbox-title") || "",
          desc: el.getAttribute("data-lightbox-desc") || ""
        };
      }
    });
    var galleryItems = Object.keys(itemsMap)
      .map(function (k) {
        return itemsMap[k];
      })
      .sort(function (a, b) {
        return a.index - b.index;
      });

    var lightboxEl = null;
    var activeGalleryIndex = 0;
    var lastLightboxTrigger = null;

    var ensureLightbox = function () {
      if (lightboxEl) return lightboxEl;
      lightboxEl = document.createElement("div");
      lightboxEl.className = "media-lightbox";
      lightboxEl.setAttribute("role", "dialog");
      lightboxEl.setAttribute("aria-modal", "true");
      lightboxEl.setAttribute("aria-label", "Visualização ampliada da trajetória");
      lightboxEl.hidden = true;
      lightboxEl.innerHTML =
        '<div class="media-lightbox-dialog">' +
        '  <div class="media-lightbox-stage" data-lb-stage></div>' +
        '  <div class="media-lightbox-info">' +
        '    <div class="media-lightbox-head">' +
        '      <span class="media-lightbox-kicker" data-lb-kicker></span>' +
        '      <button type="button" class="media-lightbox-close" data-lb-close aria-label="Fechar visualização">' +
        '        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
        '          <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' +
        "        </svg>" +
        "      </button>" +
        "    </div>" +
        '    <h3 data-lb-title></h3>' +
        '    <p data-lb-desc></p>' +
        '    <div class="media-lightbox-nav">' +
        '      <span class="media-lightbox-counter tabular" data-lb-counter></span>' +
        '      <div class="media-lightbox-arrows">' +
        '        <button type="button" class="media-lightbox-nav-btn" data-lb-prev>← Anterior</button>' +
        '        <button type="button" class="media-lightbox-nav-btn" data-lb-next>Próximo →</button>' +
        "      </div>" +
        "    </div>" +
        "  </div>" +
        "</div>";
      document.body.appendChild(lightboxEl);

      lightboxEl.addEventListener("click", function (ev) {
        if (ev.target === lightboxEl || ev.target.closest("[data-lb-close]")) {
          closeLightbox();
        } else if (ev.target.closest("[data-lb-prev]")) {
          showLightboxItem((activeGalleryIndex - 1 + galleryItems.length) % galleryItems.length);
        } else if (ev.target.closest("[data-lb-next]")) {
          showLightboxItem((activeGalleryIndex + 1) % galleryItems.length);
        }
      });

      document.addEventListener("keydown", function (ev) {
        if (!lightboxEl || lightboxEl.hidden) return;
        if (ev.key === "Escape") {
          closeLightbox();
        } else if (ev.key === "ArrowLeft") {
          showLightboxItem((activeGalleryIndex - 1 + galleryItems.length) % galleryItems.length);
        } else if (ev.key === "ArrowRight") {
          showLightboxItem((activeGalleryIndex + 1) % galleryItems.length);
        }
      });

      return lightboxEl;
    };

    var showLightboxItem = function (idx) {
      if (!galleryItems[idx]) return;
      activeGalleryIndex = idx;
      var item = galleryItems[idx];
      var box = ensureLightbox();
      var stage = box.querySelector("[data-lb-stage]");
      var kicker = box.querySelector("[data-lb-kicker]");
      var title = box.querySelector("[data-lb-title]");
      var desc = box.querySelector("[data-lb-desc]");
      var counter = box.querySelector("[data-lb-counter]");

      if (item.type === "video") {
        stage.innerHTML =
          '<video controls autoplay loop muted playsinline poster="' +
          item.poster +
          '">' +
          '<source src="' +
          item.src +
          '" type="video/mp4" />' +
          "</video>";
      } else {
        stage.innerHTML =
          '<img src="' +
          item.src +
          '" alt="' +
          item.title.replace(/"/g, "&quot;") +
          '" />';
      }
      kicker.textContent = item.kicker;
      title.textContent = item.title;
      desc.textContent = item.desc;
      counter.textContent = "Registro " + (idx + 1) + " de " + galleryItems.length;
    };

    var openLightbox = function (idx, triggerEl) {
      lastLightboxTrigger = triggerEl || document.activeElement;
      var box = ensureLightbox();
      showLightboxItem(idx);
      box.hidden = false;
      document.body.style.overflow = "hidden";
      var closeBtn = box.querySelector("[data-lb-close]");
      if (closeBtn) closeBtn.focus();
    };

    var closeLightbox = function () {
      if (!lightboxEl || lightboxEl.hidden) return;
      var stage = lightboxEl.querySelector("[data-lb-stage]");
      if (stage) stage.innerHTML = "";
      lightboxEl.hidden = true;
      document.body.style.overflow = "";
      if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === "function") {
        lastLightboxTrigger.focus();
      }
    };

    triggers.forEach(function (el) {
      el.addEventListener("click", function () {
        var idx = parseInt(el.getAttribute("data-lightbox-open") || "0", 10);
        openLightbox(idx, el);
      });
    });
  }

  /* ==========================================================================
     18. PORTAL ACADÊMICO UTFPR (/utfpr/) — RECARREGAR, EXPANDIR E LOADING
     ========================================================================== */
  var utfprShell = document.querySelector("[data-utfpr-frame]");
  if (utfprShell) {
    var utfprIframe = utfprShell.querySelector("[data-utfpr-iframe]");
    var reloadBtn = utfprShell.querySelector("[data-utfpr-reload]");
    var expandBtn = utfprShell.querySelector("[data-utfpr-expand]");
    var expandLabel = utfprShell.querySelector("[data-utfpr-expand-label]");

    var markLoaded = function () {
      utfprShell.classList.add("is-loaded");
    };

    if (utfprIframe) {
      utfprIframe.addEventListener("load", markLoaded);
      // Fallback seguro caso o evento load já tenha ocorrido ou demore
      window.setTimeout(markLoaded, 3200);
    }

    if (reloadBtn && utfprIframe) {
      reloadBtn.addEventListener("click", function () {
        utfprShell.classList.remove("is-loaded");
        var baseUrl = "https://utfpr.lucasleniar.com.br";
        utfprIframe.src = baseUrl;
        window.setTimeout(markLoaded, 3200);
      });
    }

    if (expandBtn) {
      expandBtn.addEventListener("click", function () {
        var expanded = utfprShell.classList.toggle("is-expanded");
        expandBtn.setAttribute("aria-pressed", expanded ? "true" : "false");
        if (expandLabel) {
          expandLabel.textContent = expanded ? "Reduzir" : "Expandir";
        }
      });
    }
  }
})();
