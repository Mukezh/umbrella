const umbrellaImg = document.getElementById("umbrella-img");
const swatches = document.querySelectorAll(".swatch");
const loader = document.getElementById("loader");
const logoPreviewWrap = document.getElementById("logoPreview");
const logoImg = document.getElementById("logoImg");
const fileInput = document.getElementById("fileInput");
const errorEl = document.getElementById("error");
const uploaderRow = document.querySelector(".uploader-row");
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

function showError(msg) {
  errorEl.textContent = msg;
  errorEl.style.display = msg ? "block" : "none";
}

swatches.forEach((btn) => {
  btn.addEventListener("click", () => {
    swatches.forEach((s) => s.classList.remove("selected"));
    btn.classList.add("selected");

    loader.style.display = "block";
    const newSrc = btn.dataset.src;
    const tempImg = new Image();
    tempImg.src = newSrc;
    tempImg.onload = () => {
      umbrellaImg.src = newSrc;
      loader.style.display = "none";
    };
    const color = btn.style.background;
    uploaderRow.style.transition = "background-color 0.3s ease";
    uploaderRow.style.backgroundColor = color;
  });
});

fileInput.addEventListener("change", async (e) => {
  showError("");
  const file = e.target.files && e.target.files[0];
  if (!file) return;

  const allowed = ["image/png", "image/jpg", "image/jpeg"];
  if (!allowed.includes(file.type)) {
    showError("Only .png and .jpg files are allowed.");
    fileInput.value = "";
    return;
  }
  if (file.size > MAX_SIZE) {
    showError("File is too large. Maximum file size is 5MB.");
    fileInput.value = "";
    return;
  }

  try {
    const dataUrl = await readFileAsDataURL(file);
    logoImg.src = dataUrl;
    logoPreviewWrap.style.display = "block";
  } catch (err) {
    showError("Unable to read the file.");
    console.error(err);
  }
});

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(fr.result);
    fr.onerror = reject;
    fr.readAsDataURL(file);
  });
}

const label = document.querySelector('label[for="fileInput"]');
label.addEventListener("keydown", (ev) => {
  if (ev.key === " " || ev.key === "Enter") {
    ev.preventDefault();
    fileInput.click();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    logoPreviewWrap.style.display = "none";
    fileInput.value = "";
  }
});
