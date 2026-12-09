document.addEventListener("DOMContentLoaded", () => {
  // 1. Category Filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");

      projectCards.forEach((card) => {
        const categories = card.getAttribute("data-category");
        if (filter === "all" || categories.includes(filter)) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // 2. In-Page Quick View Modal
  const modal = document.getElementById("projectModal");
  const closeModalBtn = document.getElementById("closeModal");
  const backdrop = document.querySelector(".modal-backdrop");

  const modalImg = document.getElementById("modalImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalRole = document.getElementById("modalRole");
  const modalTools = document.getElementById("modalTools");
  const modalDesc = document.getElementById("modalDesc");
  const modalFigmaBtn = document.getElementById("modalFigmaBtn");

  const previewButtons = document.querySelectorAll(".preview-btn");

  previewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      modalTitle.textContent = btn.dataset.title;
      modalRole.textContent = btn.dataset.role;
      modalTools.textContent = btn.dataset.tools;
      modalDesc.textContent = btn.dataset.desc;
      modalImg.src = btn.dataset.img;
      modalFigmaBtn.href = btn.dataset.figma;

      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  };

  closeModalBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", closeModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });
});