import { BlogController, handleBootError } from "./controllers/blogController.js";
import { getBlogData } from "./models/blogRepository.js";

const elements = {
  articleGrid: document.querySelector("#articleGrid"),
  referenceGrid: document.querySelector("#referenceGrid"),
  videoGrid: document.querySelector("#videoGrid"),
  searchInput: document.querySelector("#searchInput"),
  filters: document.querySelector("#filters"),
  articleCount: document.querySelector("#articleCount"),
  emptyState: document.querySelector("#emptyState"),
  form: document.querySelector("#newsletterForm"),
  formMessage: document.querySelector("#formMessage")
};

async function app() {
  try {
    const data = await getBlogData();
    const controller = new BlogController({ data, elements });
    controller.init();
  } catch (error) {
    handleBootError(error, elements);
  }
}

app();
