const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});


    // Simple message handler
    function sendMessage(e) {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();
      const status = document.getElementById("status");

      if (name && email && message) {
        status.style.color = "#ff7b00";
        status.innerText = "✅ Thank you, " + name + "! Your message has been sent successfully.";
        e.target.reset();
      } else {
        status.style.color = "red";
        status.innerText = "⚠️ Please fill out all fields.";
      }
    }

