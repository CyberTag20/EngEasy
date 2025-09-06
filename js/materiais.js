document.addEventListener("DOMContentLoaded", () => {
  const materialItems = document.querySelectorAll(".material-item");
  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("modal-img");
  const modalCaption = document.getElementById("modal-caption");
  const closeBtn = document.querySelector(".close-btn");

  // New elements for comment form
  const commentForm = document.getElementById("comment-form");
  const materialNameInput = document.getElementById("material-name");
  const commentTextInput = document.getElementById("comment-text");
  const formMessage = document.getElementById("form-message");

  materialItems.forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      const caption = item.querySelector("p");
      const materialTitle = item.closest(".materiais-container").querySelector("h2").innerText;

      if (img && caption) {
        modal.style.display = "block";
        modalImg.src = img.src;
        modalCaption.innerHTML = caption.innerHTML;
        materialNameInput.value = materialTitle; // Set the material name
        commentTextInput.value = ""; // Clear previous comment
        formMessage.innerText = ""; // Clear previous message
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      modal.style.display = "none";
    });
  }

  window.addEventListener("click", (event) => {
    if (event.target == modal) {
      modal.style.display = "none";
    }
  });

  // Handle comment form submission
  if (commentForm) {
    commentForm.addEventListener("submit", (event) => {
      event.preventDefault(); // Prevent default form submission

      const materialName = materialNameInput.value;
      const commentText = commentTextInput.value;

      if (commentText.trim() === "") {
        formMessage.style.color = "red";
        formMessage.innerText = "Por favor, digite sua dúvida.";
        return;
      }

      const engineerEmail = "engenheiro@example.com"; // Replace with the actual engineer's email
      const subject = `Dúvida sobre o material: ${materialName}`;
      const body = `Olá Engenheiro,\n\nTenho uma dúvida sobre o material \"${materialName}\":\n\n${commentText}\n\nAtenciosamente,\n[Seu Nome/Cliente]`;

      const mailtoLink = `mailto:${engineerEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      window.location.href = mailtoLink; // Open the email client

      formMessage.style.color = "green";
      formMessage.innerText = "Seu cliente de e-mail será aberto com a dúvida preenchida.";
      commentTextInput.value = ""; // Clear the textarea
    });
  }
});
