import {
  renderApiReferences,
  renderArticles,
  renderFilters,
  renderVideos,
  showLoadError
} from "../views/blogView.js";

export class BlogController {
  constructor({ data, elements }) {
    this.articles = data.articles;
    this.apis = data.apis;
    this.videos = data.videos;
    this.technologies = data.technologies;
    this.elements = elements;
    this.activeFilter = "all";
  }

  init() {
    renderFilters(this.elements.filters, this.technologies, this.activeFilter);
    renderApiReferences(this.elements.referenceGrid, this.apis);
    renderVideos(this.elements.videoGrid, this.videos, this.technologies);
    this.renderArticleList();
    this.bindEvents();
  }

  bindEvents() {
    this.elements.filters.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-filter]");
      if (!button) return;

      this.activeFilter = button.dataset.filter;
      renderFilters(this.elements.filters, this.technologies, this.activeFilter);
      this.renderArticleList();
    });

    this.elements.searchInput.addEventListener("input", () => {
      this.renderArticleList();
    });

    this.elements.form.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = new FormData(this.elements.form).get("email");
      this.elements.formMessage.textContent = `Listo, ${email}. Tu suscripcion quedo registrada localmente para esta demo.`;
      this.elements.form.reset();
    });
  }

  renderArticleList() {
    const articles = this.getFilteredArticles();

    renderArticles({
      container: this.elements.articleGrid,
      count: this.elements.articleCount,
      emptyState: this.elements.emptyState,
      articles,
      technologies: this.technologies
    });
  }

  getFilteredArticles() {
    const term = this.elements.searchInput.value.trim().toLowerCase();

    return this.articles.filter((article) => {
      const matchesFilter = this.activeFilter === "all" || article.tech === this.activeFilter;
      const searchable = `${article.title} ${article.tech} ${article.summary}`.toLowerCase();
      return matchesFilter && searchable.includes(term);
    });
  }
}

export function handleBootError(error, elements) {
  showLoadError(
    document.querySelector("main"),
    "No se pudieron cargar los JSON. Levanta un servidor local para usar fetch, por ejemplo: python3 -m http.server 4173"
  );
  console.error(error);
  elements.articleCount.textContent = "0 articulos";
}
