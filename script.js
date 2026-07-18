console.log("JavaScript is working!");

function greet(name) {
  console.log("Hello, I'm " + name + "!");
}
greet("Aethel");

const button = document.querySelector(".btn");
button.addEventListener("click", function() {
  document.querySelector("#projects").scrollIntoView({
    behavior: "smooth"
  });
});

const themeToggle = document.querySelector(".theme-toggle");
themeToggle.addEventListener("click", function() {
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {
    themeToggle.textContent = "🌙 Dark Mode";
  } else {
    themeToggle.textContent = "☀️ Light Mode";
  }
});

const sections = document.querySelectorAll("section");
sections.forEach(function(section) {
  section.classList.add("section-hidden");
});
const observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.remove("section-hidden");
      entry.target.classList.add("section-visible");
    }
  });
});

sections.forEach(function(section) {
  observer.observe(section);
});