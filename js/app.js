// ============================================================
// app.js — Jeywa Studio: все анимации и интерактивность
// GSAP + ScrollTrigger · AOS · Chart.js · Particles · Forms
// ============================================================

(function () {
  "use strict";

  // ============================
  // UTILITY
  // ============================
  const qs = (s, p = document) => p.querySelector(s);
  const qa = (s, p = document) => [...p.querySelectorAll(s)];
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = window.matchMedia("(max-width: 640px)").matches;
  const isTablet = window.matchMedia("(max-width: 1024px)").matches;

  // ============================
  // AOS INIT
  // ============================
  if (isMobile) {
    qa("#hero-stats [data-aos]").forEach((el) => {
      el.removeAttribute("data-aos");
      el.removeAttribute("data-aos-delay");
    });
  }

  AOS.init({
    duration: 800,
    easing: "ease-out-cubic",
    once: true,
    offset: 60,
    disable: prefersReducedMotion,
  });

  // ============================
  // SCROLL PROGRESS
  // ============================
  const progressBar = qs("#scroll-progress");
  function updateScrollProgress() {
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    progressBar.style.width = pct + "%";
  }
  window.addEventListener("scroll", updateScrollProgress, { passive: true });

  // ============================
  // NAVBAR SCROLL BEHAVIOUR
  // ============================
  const navbar = qs("#navbar");
  let lastScroll = 0;
  window.addEventListener("scroll", () => {
    const st = window.scrollY;
    if (st > 100 && st > lastScroll + 5) {
      navbar.style.transform = "translateY(-100%)";
    } else {
      navbar.style.transform = "translateY(0)";
    }
    navbar.style.boxShadow = st > 50 ? "0 4px 30px rgba(0,0,0,0.3)" : "none";
    lastScroll = st;
  }, { passive: true });

  // Mobile menu
  const mobileToggle = qs("#mobile-toggle");
  const mobileMenu = qs("#mobile-menu");
  let menuOpen = false;
  if (mobileToggle) {
    mobileToggle.addEventListener("click", () => {
      menuOpen = !menuOpen;
      mobileMenu.style.maxHeight = menuOpen ? mobileMenu.scrollHeight + "px" : "0";
      const spans = qa("span", mobileToggle);
      if (menuOpen) {
        spans[0].style.transform = "rotate(45deg) translate(-7px, 4px)";
        spans[1].style.transform = "rotate(-45deg) translate(2px, -13px)";
        spans[1].style.width = "24px";
        spans[2].style.opacity = "0";
      } else {
        spans[0].style.transform = "";
        spans[1].style.transform = "";
        spans[1].style.width = "";
        spans[2].style.opacity = "1";
        spans[2].style.width = "16px";
      }
    });
  }
  // Close menu on link click
  qa("#mobile-menu a").forEach((a) =>
    a.addEventListener("click", () => {
      menuOpen = false;
      if (mobileMenu) mobileMenu.style.maxHeight = "0";
    })
  );

  // ============================
  // BACK TO TOP
  // ============================
  const btt = qs("#back-to-top");
  window.addEventListener("scroll", () => {
    btt.classList.toggle("visible", window.scrollY > 600);
  }, { passive: true });
  btt.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // ============================
  // PARTICLE CANVAS
  // ============================
  const canvas = qs("#particle-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let particles = [];
  let mouseX = -1000, mouseY = -1000;
  const particlesEnabled = !prefersReducedMotion && !isMobile && !!canvas && !!ctx;
  const PARTICLE_COUNT = isTablet ? 28 : 42;
  const CONNECT_DIST = isTablet ? 110 : 140;

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  if (particlesEnabled) {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });
  }

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.35;
      this.vy = (Math.random() - 0.5) * 0.35;
      this.r = Math.random() * 2 + 0.8;
      this.alpha = Math.random() * 0.42 + 0.18;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      const dx = this.x - mouseX, dy = this.y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        this.x += dx / dist * 0.8;
        this.y += dy / dist * 0.8;
      }
      if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,244,200,${this.alpha})`;
      ctx.fill();
    }
  }

  if (particlesEnabled) {
    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());
  }

  function animateParticles() {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => { p.update(); p.draw(); });
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < CONNECT_DIST) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(255,240,190,${0.11 * (1 - d / CONNECT_DIST)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    if (particlesEnabled) requestAnimationFrame(animateParticles);
  }
  if (particlesEnabled) {
    requestAnimationFrame(animateParticles);
    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }, { passive: true });
  }

  // ============================
  // GSAP HERO ANIMATIONS
  // ============================
  if (!prefersReducedMotion && typeof gsap !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    if (!isMobile) {
      const heroTimeline = gsap.timeline({ delay: 0.15 });
      heroTimeline.from(".hero-line", {
        xPercent: -8,
        y: 56,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }
  }

  // ============================
  // COUNT-UP ANIMATION
  // ============================
  function animateCounter(el) {
    const target = parseFloat(el.dataset.target);
    const isDecimal = String(target).includes(".");
    const duration = 2000;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = isDecimal ? target.toFixed(1) : target;
    }
    requestAnimationFrame(tick);
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.3 }
  );
  qa(".counter").forEach((c) => counterObserver.observe(c));

  // ============================
  // RENDER: SERVICES
  // ============================
  const servicesGrid = qs("#services-grid");
  if (servicesGrid && typeof SERVICES !== "undefined") {
    SERVICES.forEach((s, i) => {
      const card = document.createElement("div");
      card.className = "glass-card p-8";
      card.setAttribute("data-aos", "fade-up");
      card.setAttribute("data-aos-delay", String(i * 80));
      card.innerHTML = `
        <div class="text-4xl mb-4">${s.icon}</div>
        <h3 class="text-xl font-heading font-bold mb-3">${s.title}</h3>
        <p class="text-white/40 text-sm leading-relaxed">${s.desc}</p>
      `;
      servicesGrid.appendChild(card);
    });
  }

  // ============================
  // RENDER: PORTFOLIO
  // ============================
  const portfolioGrid = qs("#portfolio-grid");
  if (portfolioGrid && typeof PORTFOLIO !== "undefined") {
    PORTFOLIO.forEach((p, i) => {
      const card = document.createElement("div");
      card.className = "portfolio-card";
      card.setAttribute("data-aos", "fade-up");
      card.setAttribute("data-aos-delay", String(i * 60));
      if (p.url) {
        card.style.cursor = "pointer";
        card.addEventListener("click", () => window.open(p.url, "_blank", "noopener,noreferrer"));
      }
      card.innerHTML = `
        <div class="card-bg" style="background-image:url('${p.image}')"></div>
        <div class="card-overlay">
          <span class="text-xs font-mono text-accent mb-2 tracking-wider uppercase">${p.category}</span>
          <h3 class="text-xl font-heading font-bold mb-1">${p.title}</h3>
          <p class="text-white/70 text-sm">${p.desc}</p>
        </div>
      `;
      portfolioGrid.appendChild(card);
    });
  }

  // ============================
  // RENDER: KPI CARDS
  // ============================
  const kpiGrid = qs("#kpi-grid");
  if (kpiGrid && typeof KPI_CARDS !== "undefined") {
    KPI_CARDS.forEach((k, i) => {
      const card = document.createElement("div");
      card.className = "kpi-card";
      card.setAttribute("data-aos", "fade-up");
      card.setAttribute("data-aos-delay", String(i * 60));
      const arrow = k.trend === "up" ? "↑" : "↓";
      card.innerHTML = `
        <div class="text-white/40 text-xs font-mono mb-2">${k.label}</div>
        <div class="text-2xl font-heading font-bold">${k.value}${k.suffix || ""}</div>
        <div class="text-sm mt-1 ${k.trend === "up" ? "kpi-trend-up" : "kpi-trend-down"}">${arrow} ${k.change}</div>
      `;
      kpiGrid.appendChild(card);
    });
  }

  // ============================
  // CHART.JS — Dashboard
  // ============================
  let lineChart, barChart, donutChart;
  let currentPeriod = "weekly";
  let chartsInitialized = false;

  // Chart.js global config + transparent background plugin
  if (typeof Chart !== "undefined") {
    Chart.defaults.color = "rgba(255,255,255,0.4)";
    Chart.defaults.borderColor = "rgba(255,255,255,0.06)";
    Chart.defaults.font.family = "'Outfit', sans-serif";
    Chart.defaults.backgroundColor = "transparent";

    // Plugin to ensure transparent canvas background
    const transparentBgPlugin = {
      id: "customCanvasBackgroundColor",
      beforeDraw: (chart) => {
        const { ctx } = chart;
        ctx.save();
        ctx.globalCompositeOperation = "destination-over";
        ctx.fillStyle = "transparent";
        ctx.fillRect(0, 0, chart.width, chart.height);
        ctx.restore();
      },
    };
    Chart.register(transparentBgPlugin);
  }

  function createCharts(period) {
    if (typeof Chart === "undefined" || typeof CHART_DATA === "undefined") return;
    const d = CHART_DATA[period];
    if (!d) return;

    // Destroy existing
    if (lineChart) { lineChart.destroy(); lineChart = null; }
    if (barChart) { barChart.destroy(); barChart = null; }
    if (donutChart) { donutChart.destroy(); donutChart = null; }

    const lineCanvas = qs("#line-chart");
    const barCanvas = qs("#bar-chart");
    const donutCanvas = qs("#donut-chart");

    if (!lineCanvas || !barCanvas || !donutCanvas) return;

    // Line chart
    lineChart = new Chart(lineCanvas.getContext("2d"), {
      type: "line",
      data: {
        labels: d.line.labels,
        datasets: d.line.datasets.map((ds) => ({
          label: ds.label,
          data: ds.data,
          borderColor: ds.color,
          backgroundColor: ds.color + "15",
          fill: true,
          tension: 0.4,
          pointRadius: 3,
          pointBackgroundColor: ds.color,
          pointBorderWidth: 0,
          borderWidth: 2,
        })),
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 800, easing: "easeOutQuart" },
        plugins: {
          legend: { position: "bottom", labels: { padding: 20, usePointStyle: true, pointStyle: "circle" } },
        },
        scales: {
          x: { grid: { display: false } },
          y: { grid: { color: "rgba(255,255,255,0.04)" }, beginAtZero: true },
        },
        interaction: { intersect: false, mode: "index" },
      },
    });

    // Bar chart
    barChart = new Chart(barCanvas.getContext("2d"), {
      type: "bar",
      data: {
        labels: d.bar.labels,
        datasets: [{
          data: d.bar.data,
          backgroundColor: "rgba(242,159,1,0.3)",
          hoverBackgroundColor: "rgba(242,159,1,0.6)",
          borderRadius: 6,
          borderSkipped: false,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 800, easing: "easeOutQuart" },
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 10 } } },
          y: { grid: { color: "rgba(255,255,255,0.04)" }, beginAtZero: true, ticks: { font: { size: 10 } } },
        },
      },
    });

    // Donut chart
    donutChart = new Chart(donutCanvas.getContext("2d"), {
      type: "doughnut",
      data: {
        labels: d.donut.labels,
        datasets: [{
          data: d.donut.data,
          backgroundColor: d.donut.colors.map((c) => c + "90"),
          hoverBackgroundColor: d.donut.colors,
          borderWidth: 0,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 800, easing: "easeOutQuart" },
        cutout: "65%",
        plugins: {
          legend: { position: "bottom", labels: { padding: 10, usePointStyle: true, pointStyle: "circle", font: { size: 10 } } },
        },
      },
    });

    chartsInitialized = true;
  }

  // Lazy init charts on scroll
  const dashboardSection = qs("#dashboard");
  if (dashboardSection) {
    const dashboardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !chartsInitialized) {
            // Small delay to ensure canvas elements are sized
            setTimeout(() => createCharts(currentPeriod), 200);
            dashboardObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );
    dashboardObserver.observe(dashboardSection);
  }

  // Filter buttons
  qa(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      qa(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentPeriod = btn.dataset.period;
      const labels = { weekly: "Неделя", monthly: "Месяц", yearly: "Год" };
      const label = qs("#chart-period-label");
      if (label) label.textContent = labels[currentPeriod] || "";
      createCharts(currentPeriod);
    });
  });

  // ============================
  // RENDER: TIMELINE / PROCESS
  // ============================
  const timelineContainer = qs("#timeline-container");
  if (timelineContainer && typeof PROCESS !== "undefined") {
    PROCESS.forEach((p, i) => {
      const isLeft = i % 2 === 0;
      const item = document.createElement("div");
      item.className = "relative flex flex-col md:flex-row items-start md:items-center gap-6 mb-16 last:mb-0";
      item.setAttribute("data-aos", "fade-up");
      item.setAttribute("data-aos-delay", String(i * 120));
      item.innerHTML = `
        <div class="timeline-dot" style="top: 12px;"></div>
        <div class="md:w-1/2 ${isLeft ? "md:pr-16 md:text-right" : "md:pl-16 md:ml-auto"} pl-12 md:pl-0">
          <span class="text-accent font-mono text-sm tracking-wider">${p.step}</span>
          <h3 class="text-xl font-heading font-bold mt-1 mb-2">${p.title}</h3>
          <p class="text-white/40 text-sm leading-relaxed">${p.desc}</p>
        </div>
      `;
      timelineContainer.appendChild(item);
    });
  }

  // ============================
  // RENDER: PRICING
  // ============================
  const pricingGrid = qs("#pricing-grid");
  if (pricingGrid && typeof PACKAGES !== "undefined") {
    PACKAGES.forEach((pkg, i) => {
      const card = document.createElement("div");
      card.className = `pricing-card ${pkg.popular ? "popular" : ""}`;
      card.setAttribute("data-aos", "fade-up");
      card.setAttribute("data-aos-delay", String(i * 120));
      card.innerHTML = `
        ${pkg.popular ? '<div class="pricing-badge">Популярный</div>' : ""}
        <h3 class="text-2xl font-heading font-bold mb-1">${pkg.name}</h3>
        <div class="text-white/35 text-xs uppercase tracking-[0.14em] mb-2">Краткое описание</div>
        <p class="text-white/70 text-sm leading-relaxed mb-4">${pkg.shortDescription || ""}</p>
        <div class="text-white/40 text-sm mb-6">Срок: ${pkg.delivery}</div>
        <div class="flex items-baseline gap-1 mb-8">
          <span class="text-4xl font-heading font-bold text-accent">${pkg.price}</span>
          <span class="text-white/40 text-lg">${pkg.currency}</span>
        </div>
        <ul class="space-y-3 mb-8">
          ${pkg.features.map((f) => `
            <li class="flex items-center gap-3 text-sm ${f.included ? "text-white/70" : "text-white/20 line-through"}">
              <span class="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs
                ${f.included ? "bg-accent/20 text-accent" : "bg-white/5 text-white/20"}">
                ${f.included ? "✓" : "×"}
              </span>
              ${f.text}
            </li>
          `).join("")}
        </ul>
        <a href="#contact" class="${pkg.popular ? "btn-primary" : "btn-outline"} w-full justify-center">Выбрать</a>
      `;
      pricingGrid.appendChild(card);
    });
  }

  // ============================
  // RENDER: TRUST STATS
  // ============================
  const profileBio = qs("#profile-bio");
  if (profileBio && typeof PROFILE !== "undefined") {
    profileBio.textContent = PROFILE.bio;
  }

  const trustGrid = qs("#trust-grid");
  if (trustGrid && typeof TRUST_STATS !== "undefined") {
    TRUST_STATS.forEach((s, i) => {
      const card = document.createElement("div");
      card.className = "glass-card p-5 text-center";
      card.setAttribute("data-aos", "fade-up");
      card.setAttribute("data-aos-delay", String(i * 60));
      card.innerHTML = `
        <div class="text-2xl mb-2">${s.icon}</div>
        <div class="text-2xl font-heading font-bold">
          <span class="counter" data-target="${parseFloat(s.value)}">${s.value.includes(".") ? "0.0" : "0"}</span>${s.suffix}
        </div>
        <div class="text-white/40 text-xs mt-1">${s.label}</div>
      `;
      trustGrid.appendChild(card);
    });
    // Observe new counters
    qa("#trust-grid .counter").forEach((c) => counterObserver.observe(c));
  }

  // ============================
  // RENDER: REVIEWS
  // ============================
  const reviewsGrid = qs("#reviews-grid");
  if (reviewsGrid && typeof REVIEWS !== "undefined") {
    REVIEWS.forEach((r, i) => {
      const card = document.createElement("div");
      card.className = "review-card";
      card.setAttribute("data-aos", "fade-up");
      card.setAttribute("data-aos-delay", String(i * 100));
      card.innerHTML = `
        <div class="flex gap-1 mb-3 text-accent">${"★".repeat(r.rating)}</div>
        <p class="text-white/60 text-sm mb-4 leading-relaxed">"${r.text}"</p>
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center text-accent font-bold text-sm">
            ${r.author.charAt(0)}
          </div>
          <div>
            <div class="text-sm font-semibold">${r.author}</div>
            <div class="text-xs text-white/30">${r.role}</div>
          </div>
        </div>
      `;
      reviewsGrid.appendChild(card);
    });
  }

  // ============================
  // RENDER: FAQ
  // ============================
  const faqList = qs("#faq-list");
  if (faqList && typeof FAQ !== "undefined") {
    FAQ.forEach((item, i) => {
      const el = document.createElement("div");
      el.className = "faq-item";
      el.setAttribute("data-aos", "fade-up");
      el.setAttribute("data-aos-delay", String(i * 80));
      el.innerHTML = `
        <div class="faq-question">
          <span class="font-medium">${item.q}</span>
          <svg class="faq-chevron" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M5 7l5 5 5-5"/>
          </svg>
        </div>
        <div class="faq-answer">
          <p class="text-white/40 text-sm leading-relaxed">${item.a}</p>
        </div>
      `;
      el.querySelector(".faq-question").addEventListener("click", () => {
        qa(".faq-item.open").forEach((o) => { if (o !== el) o.classList.remove("open"); });
        el.classList.toggle("open");
      });
      faqList.appendChild(el);
    });
  }

  // ============================
  // FORM HANDLING
  // ============================
  const form = qs("#contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameEl = qs("#form-name");
      const emailEl = qs("#form-email");
      const name = nameEl.value.trim();
      const email = emailEl.value.trim();
      let valid = true;

      if (!name) { nameEl.classList.add("error"); valid = false; }
      else nameEl.classList.remove("error");

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailEl.classList.add("error"); valid = false;
      } else emailEl.classList.remove("error");

      if (!valid) return;

      const btn = form.querySelector("button[type=submit]");
      btn.textContent = "Отправка...";
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = "Отправлено!";
        qs("#form-success").classList.remove("hidden");
        form.reset();
        setTimeout(() => {
          btn.innerHTML = 'Отправить заявку <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 10h10m-4-4 4 4-4 4"/></svg>';
          btn.disabled = false;
          qs("#form-success").classList.add("hidden");
        }, 3000);
      }, 1200);
    });

    qa(".form-input").forEach((input) => {
      input.addEventListener("focus", () => input.classList.remove("error"));
    });
  }

  // ============================
  // SMOOTH SCROLL FOR ANCHORS
  // ============================
  qa('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (href === "#") return;
      const target = qs(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // ============================
  // REFRESH AOS after dynamic content
  // ============================
  setTimeout(() => AOS.refresh(), 100);

})();
