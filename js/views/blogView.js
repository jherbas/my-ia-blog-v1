const fallbackTech = {
  label: "Tecnologia",
  color: "#f05a28"
};

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function techMeta(technologies, tech) {
  return technologies[tech] ?? fallbackTech;
}

function arrowIcon() {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>';
}

export function renderFilters(container, technologies, activeFilter) {
  const filterItems = [
    {
      id: "all",
      label: "Todo"
    },
    ...Object.entries(technologies).map(([id, meta]) => ({
      id,
      label: meta.label
    }))
  ];

  container.innerHTML = filterItems.map((filter) => `
    <button class="filter-chip" type="button" data-filter="${escapeHtml(filter.id)}" aria-pressed="${filter.id === activeFilter}">
      ${escapeHtml(filter.label)}
    </button>
  `).join("");
}

export function renderArticles({ container, count, emptyState, articles, technologies }) {
  container.innerHTML = articles.map((article) => {
    const meta = techMeta(technologies, article.tech);

    return `
      <article class="article-card" style="--tech-color: ${escapeHtml(meta.color)}">
        <div class="article-color" aria-hidden="true"></div>
        <div class="article-content">
          <div class="meta">
            <span class="pill">${escapeHtml(meta.label)}</span>
            <span>${escapeHtml(article.date)}</span>
            <span>${escapeHtml(article.time)}</span>
          </div>
          <h3>${escapeHtml(article.title)}</h3>
          <p>${escapeHtml(article.summary)}</p>
          <a class="read-link" href="${escapeHtml(article.referenceTarget ?? "#referencias")}" aria-label="Ver referencias para ${escapeHtml(meta.label)}">
            Ver referencias ${arrowIcon()}
          </a>
        </div>
      </article>
    `;
  }).join("");

  count.textContent = `${articles.length} ${articles.length === 1 ? "articulo" : "articulos"}`;
  emptyState.style.display = articles.length ? "none" : "block";
}

export function renderApiReferences(container, apis) {
  container.innerHTML = apis.map((api) => `
    <article class="reference-card" style="--tech-color: ${escapeHtml(api.color)}">
      <div class="reference-icon" aria-hidden="true">${escapeHtml(api.icon)}</div>
      <h3>${escapeHtml(api.name)}</h3>
      <p>${escapeHtml(api.description)}</p>
      <ul class="reference-list">
        ${api.links.map((link) => `
          <li>
            <a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(link.label)}<span>↗</span>
            </a>
          </li>
        `).join("")}
      </ul>
    </article>
  `).join("");
}

export function renderVideos(container, videos, technologies) {
  container.innerHTML = videos.map((video) => {
    const meta = techMeta(technologies, video.tech);
    const embedUrl = video.embedUrl ?? `https://www.youtube.com/embed/${video.youtubeId}`;

    return `
      <article class="video-card" style="--tech-color: ${escapeHtml(meta.color)}">
        <div class="video-frame">
          <iframe
            src="${escapeHtml(embedUrl)}"
            title="${escapeHtml(video.title)}"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen>
          </iframe>
        </div>
        <div class="video-body">
          <div class="meta"><span class="pill">${escapeHtml(meta.label)}</span></div>
          <h3>${escapeHtml(video.title)}</h3>
          <p>${escapeHtml(video.description)}</p>
        </div>
      </article>
    `;
  }).join("");
}

export function showLoadError(container, message) {
  container.insertAdjacentHTML("afterbegin", `
    <p class="empty load-error">
      ${escapeHtml(message)}
    </p>
  `);
}
