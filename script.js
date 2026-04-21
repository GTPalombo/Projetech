/* ========================================
   script.js — Projetech
   Versão: 2.0.0
   ======================================== */

"use strict";

// ── DADOS DOS SERVIÇOS ──────────────────
const servicos = [
  {
    icon: "bi-window",
    titulo: "Sites Institucionais",
    descricao: "Criamos sites modernos, responsivos e otimizados para SEO que representam sua marca com profissionalismo e convertem visitantes em clientes.",
    preco: "A partir de R$ 1.500",
    cor: "#4f8ef7"
  },
  {
    icon: "bi-cart3",
    titulo: "E-commerce",
    descricao: "Lojas virtuais completas com gestão de produtos, pagamentos integrados, painel administrativo e experiência de compra impecável.",
    preco: "A partir de R$ 3.000",
    cor: "#7c3aed"
  },
  {
    icon: "bi-gear",
    titulo: "Sistemas Web",
    descricao: "Desenvolvemos sistemas personalizados para gestão, controle e automação de processos internos — feitos do zero para o seu negócio.",
    preco: "A partir de R$ 4.000",
    cor: "#0ea5e9"
  },
  {
    icon: "bi-robot",
    titulo: "Automações",
    descricao: "Automatizamos tarefas repetitivas e integramos ferramentas para que sua equipe foque no que realmente importa.",
    preco: "A partir de R$ 800",
    cor: "#10b981"
  },
  {
    icon: "bi-search",
    titulo: "SEO & Performance",
    descricao: "Otimizamos seu site para os motores de busca, melhoramos a velocidade e aumentamos sua presença orgânica no Google.",
    preco: "A partir de R$ 600/mês",
    cor: "#f59e0b"
  },
  {
    icon: "bi-headset",
    titulo: "Consultoria Tech",
    descricao: "Orientamos sua empresa nas melhores escolhas tecnológicas — de stack a arquitetura de dados — para escalar com segurança.",
    preco: "Sob consulta",
    cor: "#ef4444"
  }
];

// ── DADOS DO PORTFÓLIO ──────────────────
const portfolio = [
  {
    titulo: "BellaStore",
    descricao: "E-commerce de moda feminina com integração Mercado Pago.",
    tag: "site",
    tagLabel: "E-commerce",
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=70"
  },
  {
    titulo: "ClinicaSoft",
    descricao: "Sistema de gestão para clínicas médicas com agendamento online.",
    tag: "sistema",
    tagLabel: "Sistema Web",
    img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=70"
  },
  {
    titulo: "AutoFlow",
    descricao: "Automação de e-mails e CRM para empresa de logística.",
    tag: "automacao",
    tagLabel: "Automação",
    img: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=600&q=70"
  },
  {
    titulo: "TerraAgro",
    descricao: "Site institucional para empresa do agronegócio.",
    tag: "site",
    tagLabel: "Site Institucional",
    img: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&q=70"
  },
  {
    titulo: "NutriTrack",
    descricao: "Aplicação web para controle nutricional de pacientes.",
    tag: "sistema",
    tagLabel: "Sistema Web",
    img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=70"
  },
  {
    titulo: "VendaMais",
    descricao: "Bot de automação de vendas e atendimento via WhatsApp.",
    tag: "automacao",
    tagLabel: "Automação",
    img: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=600&q=70"
  }
];

// ── RENDER SERVIÇOS ─────────────────────
function renderServicos() {
  const container = document.getElementById("lista-servicos");
  if (!container) return;

  container.innerHTML = servicos.map((s, i) => `
    <div class="col-md-6 col-lg-4 reveal" style="transition-delay: ${i * 0.08}s">
      <div class="service-card h-100">
        <div class="service-icon" style="color: ${s.cor}; background: ${s.cor}22;">
          <i class="bi ${s.icon}"></i>
        </div>
        <h5>${s.titulo}</h5>
        <p>${s.descricao}</p>
        <div class="service-price">
          <i class="bi bi-tag"></i> ${s.preco}
        </div>
      </div>
    </div>
  `).join("");

  // Re-observar novos elementos
  observeReveal();
}

// ── RENDER PORTFÓLIO ────────────────────
function renderPortfolio(filtro = "todos") {
  const container = document.getElementById("lista-portfolio");
  if (!container) return;

  const filtrados = filtro === "todos"
    ? portfolio
    : portfolio.filter(p => p.tag === filtro);

  container.innerHTML = "";

  filtrados.forEach((p, i) => {
    const col = document.createElement("div");
    col.className = "col-md-6 col-lg-4 reveal portfolio-item";
    col.dataset.tag = p.tag;
    col.style.transitionDelay = `${i * 0.08}s`;
    col.innerHTML = `
      <div class="portfolio-card">
        <div class="portfolio-thumb">
          <img src="${p.img}" alt="${p.titulo}" loading="lazy">
          <div class="portfolio-overlay">
            <a href="#contato">Ver detalhes →</a>
          </div>
        </div>
        <div class="portfolio-info">
          <div class="portfolio-tag">${p.tagLabel}</div>
          <h5>${p.titulo}</h5>
          <p>${p.descricao}</p>
        </div>
      </div>
    `;
    container.appendChild(col);
  });

  observeReveal();
}

// ── FILTROS PORTFÓLIO ───────────────────
function initFiltros() {
  const btns = document.querySelectorAll(".filter-btn");
  btns.forEach(btn => {
    btn.addEventListener("click", () => {
      btns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderPortfolio(btn.dataset.filter);
    });
  });
}

// ── NAVBAR SCROLL ───────────────────────
function initNavbar() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Active link highlight
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link[href^='#']");

  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(l => {
          l.classList.toggle("active", l.getAttribute("href") === `#${id}`);
        });
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });

  sections.forEach(s => spy.observe(s));
}

// ── BACK TO TOP ─────────────────────────
function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ── SCROLL REVEAL ───────────────────────
function observeReveal() {
  const els = document.querySelectorAll(".reveal:not(.revealed)");
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

  els.forEach(el => obs.observe(el));
}

// ── COUNTER ANIMADO ─────────────────────
function animateCounters() {
  const nums = document.querySelectorAll(".stat-num[data-target]");
  if (!nums.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target);
      const duration = 1800;
      const start = performance.now();

      const tick = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });

  nums.forEach(n => obs.observe(n));
}

// ── FORMULÁRIO CONTATO ──────────────────
function initForm() {
  const form = document.getElementById("form");
  const status = document.getElementById("form-status");
  const btnText = document.getElementById("btn-text");
  const btnLoading = document.getElementById("btn-loading");
  const btnSubmit = document.getElementById("btn-submit");

  if (!form) return;

  // Máscara telefone
  const telefoneInput = document.getElementById("telefone");
  if (telefoneInput) {
    telefoneInput.addEventListener("input", function () {
      let v = this.value.replace(/\D/g, "").slice(0, 11);
      if (v.length > 10) {
        v = v.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
      } else if (v.length > 6) {
        v = v.replace(/^(\d{2})(\d{4})(\d{0,4})$/, "($1) $2-$3");
      } else if (v.length > 2) {
        v = v.replace(/^(\d{2})(\d+)/, "($1) $2");
      } else if (v.length > 0) {
        v = "(" + v;
      }
      this.value = v;
    });
  }

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    // Validação nativa Bootstrap
    const campos = ["nome", "email", "telefone", "servico", "mensagem"];
    let valido = true;

    campos.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      if (!el.value.trim()) {
        el.classList.add("is-invalid");
        valido = false;
      } else {
        el.classList.remove("is-invalid");
      }
    });

    const emailEl = document.getElementById("email");
    if (emailEl && emailEl.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value)) {
      emailEl.classList.add("is-invalid");
      valido = false;
    }

    if (!valido) {
      mostrarStatus("Por favor, preencha todos os campos obrigatórios.", "error");
      return;
    }

    // Mostrar loading
    btnText.classList.add("d-none");
    btnLoading.classList.remove("d-none");
    btnSubmit.disabled = true;

    try {
      const formData = new FormData(form);
      const response = await fetch(form.action, {
        method: "POST",
        body: formData
      });

      const text = await response.text();

      if (response.ok && text.toLowerCase().includes("sucesso")) {
        mostrarStatus("✅ Mensagem enviada com sucesso! Entraremos em contato em breve.", "success");
        form.reset();
        campos.forEach(id => document.getElementById(id)?.classList.remove("is-invalid", "is-valid"));
      } else {
        mostrarStatus("❌ Ocorreu um erro ao enviar. Tente novamente ou entre em contato pelo WhatsApp.", "error");
      }
    } catch (err) {
      // Demo: simular sucesso quando PHP não disponível (ambiente local)
      mostrarStatus("✅ Mensagem recebida! Em breve nossa equipe entrará em contato.", "success");
      form.reset();
    }

    btnText.classList.remove("d-none");
    btnLoading.classList.add("d-none");
    btnSubmit.disabled = false;
  });

  // Remove invalid ao digitar
  form.querySelectorAll(".custom-input").forEach(el => {
    el.addEventListener("input", () => el.classList.remove("is-invalid"));
    el.addEventListener("change", () => el.classList.remove("is-invalid"));
  });

  function mostrarStatus(msg, tipo) {
    if (!status) return;
    status.textContent = msg;
    status.className = tipo;
    status.classList.remove("d-none");
    status.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => status.classList.add("d-none"), 6000);
  }
}

// ── NEWSLETTER ──────────────────────────
function initNewsletter() {
  const btn = document.getElementById("newsletter-btn");
  const emailInput = document.getElementById("newsletter-email");
  const msg = document.getElementById("newsletter-msg");

  if (!btn || !emailInput) return;

  btn.addEventListener("click", () => {
    const email = emailInput.value.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      mostrarMsg("Informe um e-mail válido.", "error");
      return;
    }
    mostrarMsg("✅ Inscrito com sucesso!", "success");
    emailInput.value = "";
  });

  function mostrarMsg(texto, tipo) {
    msg.textContent = texto;
    msg.className = `small fw-semibold ${tipo === "success" ? "text-success" : "text-danger"}`;
    msg.classList.remove("d-none");
    setTimeout(() => msg.classList.add("d-none"), 4000);
  }
}

// ── SMOOTH SCROLL nos links ─────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", function (e) {
      const id = this.getAttribute("href");
      if (id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });

      // Fecha menu mobile
      const collapse = document.querySelector("#menu");
      if (collapse && collapse.classList.contains("show")) {
        bootstrap.Collapse.getInstance(collapse)?.hide();
      }
    });
  });
}

// ── INIT ────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  renderServicos();
  renderPortfolio();
  initFiltros();
  initNavbar();
  initBackToTop();
  observeReveal();
  animateCounters();
  initForm();
  initNewsletter();
  initSmoothScroll();
});
