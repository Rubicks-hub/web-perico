(() => {
  const book = document.querySelector("#book");
  const spread = document.querySelector("#spread");
  const coverButton = document.querySelector("#open-book");
  const closeButton = document.querySelector("#close-book");
  const controls = document.querySelector("#book-controls");
  const keyboardHint = document.querySelector("#keyboard-hint");
  const previousButton = document.querySelector("#previous-page");
  const nextButton = document.querySelector("#next-page");
  const pageStatus = document.querySelector("#page-status");
  const pages = [...document.querySelectorAll(".page[data-page]")];
  const birdCount = document.querySelector("#bird-count");
  const birdProgress = document.querySelector("#bird-progress");
  const birdProgressFill = document.querySelector("#bird-progress-fill");
  const birdDialogue = document.querySelector("#bird-dialogue");
  const birdDialogueName = document.querySelector("#bird-dialogue-name");
  const birdDialogueMessage = document.querySelector("#bird-dialogue-message");
  const birdGrid = document.querySelector("#bird-grid");
  const collectiveMessage = document.querySelector("#collective-message");
  const chapterContinuation = document.querySelector("#chapter-continuation");
  const birdTargets = [...document.querySelectorAll("[data-bird-id]")];
  const desktopLayout = window.matchMedia("(min-width: 900px)");
  const discoveryStorageKey = "farix-book-discovered-birds";

  const birds = [
    {
      id: "filosofo",
      name: "FILÓSOFO",
      message: "«Lo único que debés temer es al paso del tiempo. Es malo... no te espera para que cumplas tus sueños»."
    },
    {
      id: "asustadizo",
      name: "ASUSTADIZO",
      message: "«¡Vine a desearte un feliz cumple, pero ese perico me asustó! ¡Y feliz cumple!»."
    },
    {
      id: "artista",
      name: "ARTISTA",
      message: "«¡Oye! ¿Y cuándo vas a dibujarme? ¡Exijo un retrato! ¡Tengo un perfil precioso!»."
    },
    {
      id: "sonador",
      name: "SOÑADOR",
      message: "«Nunca dejes de imaginar mundos nuevos. Quién sabe... quizás algún día alguien pueda vivir dentro de uno de tus dibujos»."
    },
    {
      id: "mensajero",
      name: "MENSAJERO",
      message: "«¡Psst! Antes de irme... todos los periquitos queríamos decirte algo: que nunca te falten motivos para sonreír, sueños por cumplir y personas que quieran verte feliz. ¡Te queremos, Farix!»."
    },
    {
      id: "aventurero",
      name: "AVENTURERO",
      message: "«¡Por fin llegaste! Llevo todo el día esperando para emprender una aventura. ¿Qué decís? ¡El mundo es demasiado grande para quedarse quietos!»."
    },
    {
      id: "bromista",
      name: "BROMISTA",
      message: "«¡Eh, vos! ¿Sabías que hoy es un día muy importante? ¡Es el cumpleaños de alguien increíble! Aunque, entre nosotros, creo que se le están escapando algunos años...»."
    },
    {
      id: "romantico",
      name: "ROMÁNTICO DE LOS CUENTOS",
      message: "«Dicen que los mejores cuentos tienen magia, personajes inolvidables y finales felices. Pero yo creo que los más bonitos son los que todavía tienen muchas páginas por escribir»."
    },
    {
      id: "guardian",
      name: "GUARDIÁN",
      message: "«He vigilado este árbol durante mucho tiempo y he visto pasar muchas estaciones. Pero hoy tenemos algo especial que proteger: ¡la sonrisa de nuestra cumpleañera!»."
    },
    {
      id: "mensajero-suenos",
      name: "MENSAJERO DE LOS SUEÑOS",
      message: "«Antes de que sigas tu camino, recordá algo: no importa cuántas páginas tenga tu historia, siempre habrá espacio para una nueva aventura. ¡Que nunca se termine tu imaginación!»."
    }
  ];

  const birdIds = new Set(birds.map((bird) => bird.id));
  const birdsById = new Map(birds.map((bird) => [bird.id, bird]));
  const discoveredBirds = readDiscoveredBirds();

  let currentPage = 1;
  let animationTimer;
  let birdAnimationTimer;

  function readDiscoveredBirds() {
    try {
      const saved = JSON.parse(window.sessionStorage.getItem(discoveryStorageKey) || "[]");
      if (!Array.isArray(saved)) return new Set();
      return new Set(saved.filter((birdId) => birdIds.has(birdId)));
    } catch {
      return new Set();
    }
  }

  function saveDiscoveredBirds() {
    try {
      window.sessionStorage.setItem(discoveryStorageKey, JSON.stringify([...discoveredBirds]));
    } catch {
      // Discovery still works for the current page session if storage is unavailable.
    }
  }

  function visiblePageNumbers() {
    if (!desktopLayout.matches) return [currentPage];
    if (currentPage === 1) return [1];
    if (currentPage <= 3) return [2, 3];
    return [4, 5];
  }

  function updatePageStatus(visiblePages) {
    if (visiblePages.length === 1) {
      pageStatus.textContent = `Página ${visiblePages[0]} de 5`;
      return;
    }
    pageStatus.textContent = `Páginas ${visiblePages[0]} y ${visiblePages[1]} de 5`;
  }

  function renderPages({ animate = false, moveFocus = false } = {}) {
    const visiblePages = visiblePageNumbers();

    pages.forEach((page) => {
      const isVisible = visiblePages.includes(Number(page.dataset.page));
      page.hidden = !isVisible;
      if (isVisible) page.setAttribute("aria-current", "page");
      else page.removeAttribute("aria-current");
      if (isVisible && animate) page.scrollTop = 0;
    });

    updatePageStatus(visiblePages);
    previousButton.disabled = currentPage === 1;
    nextButton.disabled = desktopLayout.matches ? currentPage >= 4 : currentPage >= 5;

    if (animate) {
      window.clearTimeout(animationTimer);
      book.classList.remove("is-turning");
      void spread.offsetWidth;
      book.classList.add("is-turning");
      animationTimer = window.setTimeout(() => book.classList.remove("is-turning"), 500);
    }

    if (moveFocus) {
      const heading = pages.find((page) => visiblePages.includes(Number(page.dataset.page)))?.querySelector("h1");
      heading?.focus({ preventScroll: false });
    }
  }

  function updateDiscoveryProgress() {
    const foundCount = discoveredBirds.size;
    birdCount.textContent = String(foundCount);
    birdProgress.setAttribute("aria-valuenow", String(foundCount));
    birdProgressFill.style.width = `${(foundCount / birds.length) * 100}%`;

    birdTargets.forEach((target) => {
      const isDiscovered = discoveredBirds.has(target.dataset.birdId);
      target.classList.toggle("is-discovered", isDiscovered);
      target.setAttribute("aria-pressed", String(isDiscovered));
    });

    const complete = foundCount === birds.length;
    collectiveMessage.hidden = !complete;
    chapterContinuation.hidden = !complete;
  }

  function showBirdMessage(bird) {
    birdDialogueName.textContent = bird.name;
    birdDialogueMessage.textContent = bird.message;
    birdDialogue.hidden = false;

    const illustratedTarget = birdGrid.querySelector(`[data-bird-id="${bird.id}"]`);
    if (illustratedTarget) {
      window.clearTimeout(birdAnimationTimer);
      illustratedTarget.classList.remove("is-fluttering");
      void illustratedTarget.offsetWidth;
      illustratedTarget.classList.add("is-fluttering");
      birdAnimationTimer = window.setTimeout(() => illustratedTarget.classList.remove("is-fluttering"), 620);
    }
  }

  function discoverBird(target) {
    const bird = birdsById.get(target.dataset.birdId);
    if (!bird) return;

    if (!discoveredBirds.has(bird.id)) {
      discoveredBirds.add(bird.id);
      saveDiscoveredBirds();
      updateDiscoveryProgress();
    }

    showBirdMessage(bird);
  }

  function openBook() {
    if (book.dataset.state === "open") return;
    currentPage = 1;
    spread.hidden = false;
    controls.hidden = false;
    keyboardHint.hidden = false;
    book.dataset.state = "open";
    book.classList.add("is-open");
    coverButton.setAttribute("aria-expanded", "true");
    coverButton.setAttribute("tabindex", "-1");
    renderPages({ moveFocus: true });
  }

  function closeBook() {
    if (book.dataset.state !== "open") return;
    book.dataset.state = "closed";
    book.classList.remove("is-open", "is-turning");
    controls.hidden = true;
    keyboardHint.hidden = true;
    spread.hidden = true;
    coverButton.setAttribute("aria-expanded", "false");
    coverButton.removeAttribute("tabindex");
    coverButton.focus();
  }

  function goNext() {
    if (book.dataset.state !== "open") return;
    if (desktopLayout.matches) {
      if (currentPage === 1) currentPage = 2;
      else if (currentPage === 2 || currentPage === 3) currentPage = 4;
      else return;
    } else {
      if (currentPage >= 5) return;
      currentPage += 1;
    }
    renderPages({ animate: true, moveFocus: true });
  }

  function goPrevious() {
    if (book.dataset.state !== "open") return;
    if (desktopLayout.matches) {
      if (currentPage >= 4) currentPage = 2;
      else if (currentPage >= 2) currentPage = 1;
      else return;
    } else {
      if (currentPage <= 1) return;
      currentPage -= 1;
    }
    renderPages({ animate: true, moveFocus: true });
  }

  coverButton.addEventListener("click", openBook);
  closeButton.addEventListener("click", closeBook);
  previousButton.addEventListener("click", goPrevious);
  nextButton.addEventListener("click", goNext);

  document.querySelector(".aviary").addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const target = event.target.closest("[data-bird-id]");
    if (!target) return;
    discoverBird(target);
  });

  document.addEventListener("keydown", (event) => {
    if (book.dataset.state !== "open" || event.altKey || event.ctrlKey || event.metaKey) return;
    const target = event.target;

    if (event.key === "Escape") {
      closeBook();
      return;
    }

    if (target instanceof HTMLElement && target.closest("button, summary, input, textarea, select, [contenteditable='true']")) return;

    if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrevious();
    }
  });

  desktopLayout.addEventListener("change", () => renderPages());
  updateDiscoveryProgress();
})();
