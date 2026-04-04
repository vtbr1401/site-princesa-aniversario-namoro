function scrollToSection() {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  }
  
  function startExperience() {
    const music = document.getElementById("bg-music");
    if (music) {
      music.volume = 0;
      music.play().catch(() => console.log("Interação necessária para áudio"));
      
      let vol = 0;
      const fade = setInterval(() => {
        if (vol < 0.9) {
          vol += 0.1;
          music.volume = vol;
        } else {
          clearInterval(fade);
        }
      }, 200);
    }
    scrollToSection();
  }
  
  function openModal(num) {
    const modal = document.getElementById("modal");
    const img = document.getElementById("modal-img");
    const txt = document.getElementById("modal-text");
  
    if (!modal || !img || !txt) return;
  
    modal.style.display = "flex";
  
    if (num === 1) {
      img.src = "img/foto1.jpg";
      txt.innerText = "Esse foi o dia que tudo mudou... foi ali que eu percebi que era você.";
    } else if (num === 2) {
      img.src = "img/foto2.jpg";
      txt.innerText = "Você é a coisa mais especial que me aconteceu. Minha princesa 💙";
    } else if (num === 3) {
      img.src = "img/foto3.jpg";
      txt.innerText = "Não é só sobre segurar sua mão... é sobre não querer soltar nunca.";
    }
  }
  
  function closeModal() {
    const modal = document.getElementById("modal");
    if (modal) modal.style.display = "none";
  }
  
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, { threshold: 0.1 });
  
  document.querySelectorAll(".fade").forEach(el => observer.observe(el));