const whatsappNumber = "";
const filters = [...document.querySelectorAll("[data-filter]")];
const products = [...document.querySelectorAll("[data-category]")];
const resultCount = document.querySelector("#result-count");
const contactStatus = document.querySelector(".contact-status");

function filterProducts(category) {
  for (const filter of filters) {
    filter.setAttribute("aria-pressed", String(filter.dataset.filter === category));
  }

  for (const product of products) {
    product.hidden = category !== "todos" && product.dataset.category !== category;
  }

  const count = products.filter(product => !product.hidden).length;
  resultCount.textContent = count === 1 ? "1 produto encontrado." : `${count} produtos encontrados.`;
}

for (const filter of filters) {
  filter.addEventListener("click", () => filterProducts(filter.dataset.filter));
}

for (const link of document.querySelectorAll("[data-jump]")) {
  link.addEventListener("click", () => filterProducts(link.dataset.jump));
}

for (const link of document.querySelectorAll("[data-whatsapp]")) {
  const product = link.dataset.whatsapp;
  const message = product
    ? `Olá, Piso Cola! Gostaria de saber o preço e a disponibilidade de ${product}.`
    : "Olá, Piso Cola! Gostaria de pedir um orçamento para minha obra.";

  if (whatsappNumber) {
    link.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.addEventListener("click", () => {
      contactStatus.hidden = false;
      contactStatus.textContent = "O WhatsApp comercial será disponibilizado em breve.";
    });
  }
}
