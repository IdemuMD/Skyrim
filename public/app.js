const themeToggle = document.querySelector("#themeToggle");
const savedTheme = localStorage.getItem("skyrim-theme");

if (savedTheme) {
  document.body.dataset.theme = savedTheme;
}

themeToggle?.addEventListener("click", () => {
  const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";
  document.body.dataset.theme = nextTheme;
  localStorage.setItem("skyrim-theme", nextTheme);
});
