const DATA_FILES = {
  articles: "./data/articles.json",
  apis: "./data/apis.json",
  videos: "./data/videos.json"
};

async function getJson(path) {
  const response = await fetch(path);

  if (!response.ok) {
    throw new Error(`No se pudo cargar ${path}`);
  }

  return response.json();
}

export async function getBlogData() {
  const [articles, apis, videos] = await Promise.all([
    getJson(DATA_FILES.articles),
    getJson(DATA_FILES.apis),
    getJson(DATA_FILES.videos)
  ]);

  return {
    articles,
    apis,
    videos,
    technologies: buildTechnologies(apis)
  };
}

function buildTechnologies(apis) {
  return apis.reduce((items, api) => {
    items[api.tech] = {
      label: api.label,
      color: api.color
    };
    return items;
  }, {});
}
