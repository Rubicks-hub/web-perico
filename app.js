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
  const desktopLayout = window.matchMedia("(min-width: 900px)");

  let currentPage = 1;
  let animationTimer;

  function visiblePageNumbers() {
    if (!desktopLayout.matches) return [currentPage];
    if (currentPage === 1) return [1];
    if (currentPage <= 3) return [2, 3];
    return [4, 5];
  }

  function updateStatus(visiblePages) {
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

    updateStatus(visiblePages);
    previousButton.disabled = currentPage === 1;
    nextButton.disabled = desktopLayout.matches ? currentPage >= 4 : currentPage >= 5;

    if (animate) {
      window.clearTimeout(animationTimer);
      book.classList.remove("is-turning");
      // Restart the short visual transition without delaying navigation.
      void spread.offsetWidth;
      book.classList.add("is-turning");
      animationTimer = window.setTimeout(() => book.classList.remove("is-turning"), 500);
    }

    if (moveFocus) {
      const heading = pages.find((page) => visiblePages.includes(Number(page.dataset.page)))?.querySelector("h1");
      heading?.focus({ preventScroll: false });
    }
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

  document.addEventListener("keydown", (event) => {
    if (book.dataset.state !== "open" || event.altKey || event.ctrlKey || event.metaKey) return;
    const target = event.target;
    if (target instanceof HTMLElement && (target.closest("summary, input, textarea, select, [contenteditable='true']"))) return;

    if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrevious();
    } else if (event.key === "Escape") {
      closeBook();
    }
  });

  desktopLayout.addEventListener("change", () => renderPages());
})();
