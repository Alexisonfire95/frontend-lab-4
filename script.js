const element7 = document.getElementById("element-7");
const element8 = document.querySelector(".element-8");

function toggleTheme(element, firstClass, secondClass) {
  if (!element.classList.contains(firstClass) && !element.classList.contains(secondClass)) {
    element.classList.add(firstClass);
    return;
  }

  element.classList.toggle(firstClass);
  element.classList.toggle(secondClass);
}

element7.addEventListener("click", () => {
  toggleTheme(element7, "theme-a", "theme-b");
});

element8.addEventListener("click", () => {
  toggleTheme(element8, "theme-c", "theme-d");
});

const imageContainer = document.getElementById("city-images");
const controls = document.getElementById("image-controls");

const DEFAULT_WIDTH = 600;
const SIZE_STEP = 50;
const MIN_WIDTH = 150;
const MAX_WIDTH = 1000;

function createCityImageLink() {
  const link = document.createElement("a");
  link.className = "city-link";
  link.href = "https://omr.gov.ua/";
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  const img = document.createElement("img");
  img.src = "./imgs/odesa.jpg";
  img.alt = "Одеський національний академічний театр опери та балету";
  img.width = DEFAULT_WIDTH;

  link.appendChild(img);
  return link;
}

controls.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const { action } = button.dataset;

  if (action === "add") {
    imageContainer.appendChild(createCityImageLink());
    return;
  }

  const lastImage = imageContainer.querySelector(".city-link:last-of-type img");
  if (!lastImage) return;

  if (action === "delete") {
    lastImage.closest(".city-link").remove();
    return;
  }

  const currentWidth = lastImage.clientWidth || lastImage.width || DEFAULT_WIDTH;

  if (action === "increase") {
    const nextWidth = Math.min(MAX_WIDTH, currentWidth + SIZE_STEP);
    lastImage.style.width = `${nextWidth}px`;
  }

  if (action === "decrease") {
    const nextWidth = Math.max(MIN_WIDTH, currentWidth - SIZE_STEP);
    lastImage.style.width = `${nextWidth}px`;
  }
});
