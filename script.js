(() => {
  const config = window.KETY_CONFIG || {};
  const $ = (id) => document.getElementById(id);

  // Conteúdo editável via config.js


  Object.entries(config.memories || {}).forEach(([key, value]) => {
    const node = document.querySelector(`[data-edit="${key}"]`);
    if (node && value) node.textContent = value;
  });
  if (config.futureMessage) $("futureMessage").querySelector("p").textContent = config.futureMessage;

  // Menu mobile
  const menuToggle = $("menuToggle");
  const mobileNav = $("mobileNav");
  menuToggle.addEventListener("click", () => {
    const open = mobileNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.textContent = open ? "×" : "☰";
  });
  mobileNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  }));

  // Revelação de seções ao rolar
  if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(section => observer.observe(section));
  }

  // Terminal e seção 404
  $("terminalSuccess").textContent = "> TODAS AS MEMÓRIAS FORAM SALVAS.";
  $("findButton").addEventListener("click", () => {
    $("findResult").textContent = "> CONEXÃO LOCALIZADA. A AMIZADE CONTINUA ATIVA.";
    $("findButton").textContent = "CONEXÃO RESTABELECIDA ✓";
  });

  // Cápsula do tempo
  $("envelopeButton").addEventListener("click", () => {
    const message = $("futureMessage");
    const open = message.hidden;
    message.hidden = !open;
    $("envelopeButton").setAttribute("aria-expanded", String(open));
    $("envelopeButton").querySelector(".envelope-label").textContent = open ? "MENSAGEM REVELADA" : "TOQUE PARA ABRIR";
  });
})();

(() => { const a=document.getElementById('matildaAudio'), b=document.getElementById('lilyPlay'), s=document.getElementById('audioStatus'); if(!a||!b)return; const play=()=>a.play().catch(()=>{s.textContent='Toque no lírio para ouvir.'}); b.addEventListener('click',()=>a.paused?play():a.pause()); const update=()=>{b.classList.toggle('is-playing',!a.paused); b.setAttribute('aria-label',a.paused?'Reproduzir Matilda':'Pausar Matilda'); s.textContent=a.paused?'Toque no lírio para ouvir.':'Reproduzindo Matilda';}; a.addEventListener('play',update); a.addEventListener('pause',update); a.addEventListener('ended',update); a.addEventListener('error',()=>{s.textContent='Não foi possível carregar o áudio.'}); play(); })();
