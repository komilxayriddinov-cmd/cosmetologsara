(function () {
  "use strict";

  const TELEGRAM_BOT_TOKEN = "9165206790:AAEewW8S__eir3iN6skgiuSXQTeW-MzWABQ";
  const TELEGRAM_CHAT_ID = "6772542707";

  const STORAGE_KEYS = {
    SERVICES: "cs_services_v1",
    BOOKINGS: "cs_bookings_v1",
    USERS: "cs_users_v1",
    SESSION: "cs_session_v1",
    VIEWS: "cs_views_v1",
    SB_CONFIG: "cs_supabase_config_v1"
  };

  const CATEGORY_LABELS = {
    injection: "Инъекционная косметология",
    threads: "Нитевой лифтинг",
    aesthetic: "Эстетика и уход",
    hardware: "Аппаратные методики"
  };

  const DEFAULT_SERVICES = [
    {
      id: "botox",
      category: "injection",
      title: "Ботулинотерапия",
      desc: "Точечная коррекция гиперактивных мимических мышц для разглаживания морщин лба, межбровья и зоны вокруг глаз с сохранением естественной мимики.",
      indications: [
        "Горизонтальные морщины лба",
        "Межбровные складки и «гусиные лапки»",
        "Профилактика заломов кожи",
        "Коррекция гипертонуса нижней трети лица"
      ],
      method: "Сертифицированные препараты Rentox, Liztox",
      duration: "30–45 минут",
      course: "1 процедура, эффект 4–6 месяцев",
      note: "Результат проявляется на 3–14 день. Не рекомендуется посещать сауну и активно заниматься спортом первые 48 часов."
    },
    {
      id: "meso",
      category: "injection",
      title: "Мезотерапия и биоревитализация",
      desc: "Глубокое увлажнение, питание и восстановление структуры дермы с помощью гиалуроновой кислоты, витаминных коктейлей и нейромезолифтинга.",
      indications: [
        "Сухость, обезвоженность и тусклый цвет лица",
        "Снижение тонуса и эластичности кожи",
        "Мелкие морщины и следы усталости",
        "Восстановление после солнца и пилингов"
      ],
      method: "Методики школ BURDA, MISSFILL, MCCM, АЗАИЛЯ",
      duration: "45–60 минут",
      course: "3–5 процедур с интервалом 10–14 дней",
      note: "Проводится с использованием местной аппликационной анестезии и строгим соблюдением норм асептики."
    },
    {
      id: "contour",
      category: "injection",
      title: "Контурная пластика",
      desc: "Безоперационное моделирование и гармонизация черт лица филлерами на основе гиалуроновой кислоты, а также глютеопластика и мезодиссолюция.",
      indications: [
        "Коррекция формы и объёма губ",
        "Заполнение носогубных складок",
        "Моделирование скул, подбородка и углов нижней челюсти",
        "Восстановление утраченных объёмов"
      ],
      method: "Техники школы Beauty Couch",
      duration: "45–60 минут",
      course: "1 процедура, результат 8–14 месяцев",
      note: "Перед процедурой проводится очная диагностика пропорций лица и исключение противопоказаний."
    },
    {
      id: "threads",
      category: "threads",
      title: "Мезонити, нити COG и MONO",
      desc: "Безоперационная подтяжка и укрепление мягких тканей лица и тела рассасывающимися нитями, формирующими прочный коллагеновый каркас.",
      indications: [
        "Опущение овала лица и брыли",
        "Снижение плотности кожи шеи и подбородка",
        "Подтяжка области груди нитями MONO",
        "Выраженный лифтинг средней и нижней трети (нити COG)"
      ],
      method: "Тредлифтинг KPROF for Professional и Beauty Couch",
      duration: "60–90 минут",
      course: "1 процедура, эффект до 1,5–2 лет",
      note: "Первичная реабилитация занимает 3–7 дней. Выдаётся подробная памятка по домашнему уходу."
    },
    {
      id: "white-ever",
      category: "threads",
      title: "Армирование лица нитями White Ever",
      desc: "Деликатное армирование тканей лица нитями White Ever для стимуляции собственного коллагена, уплотнения кожи и профилактики возрастного птоза.",
      indications: [
        "Потеря чёткости овала лица",
        "Дряблость кожи щёк и скуловой зоны",
        "Профилактика гравитационного птоза"
      ],
      method: "Сертифицированная методика White Ever",
      duration: "60 минут",
      course: "1 процедура",
      note: "Сочетается с биоревитализацией и аппаратными уходовыми протоколами."
    },
    {
      id: "cleaning",
      category: "aesthetic",
      title: "Чистка лица, массажи, маски и депиляция",
      desc: "Комплексный эстетический уход за кожей лица и тела: деликатная чистка пор, лимфодренажные и моделирующие массажи, профессиональные маски и подбор домашнего ухода.",
      indications: [
        "Закупоренные поры, комедоны и жирный блеск",
        "Отёчность и снижение тонуса кожи",
        "Акне и постакне",
        "Поддержание свежести и ухоженности кожи"
      ],
      method: "Протоколы GIGI Cosmetic Laboratories и MCCM",
      duration: "60–75 минут",
      course: "1 раз в 3–6 недель или курсом",
      note: "После приёма вы получаете индивидуальную схему домашнего ухода под ваш тип кожи."
    },
    {
      id: "peelings",
      category: "aesthetic",
      title: "Химические пилинги и лечение гиперпигментации",
      desc: "Контролируемое обновление кожи профессиональными кислотными составами и специализированными депигментирующими системами.",
      indications: [
        "Гиперпигментация, мелазма и следы постакне",
        "Неровный рельеф и тусклый тон кожи",
        "Возрастные изменения и фотостарение",
        "Проблемная кожа и расширенные поры"
      ],
      method: "Mesoestetic (Cosmelan, Dermamelan), GIGI, MCCM",
      duration: "45–60 минут",
      course: "1–4 процедуры по показаниям",
      note: "Обязательно ежедневное использование солнцезащитного крема SPF 50+ в период курса."
    },
    {
      id: "hardware",
      category: "hardware",
      title: "Аппаратная косметология и диагностика кожи",
      desc: "Применение современного косметологического оборудования для глубокого очищения, лифтинга, улучшения микроциркуляции и точной оценки состояния кожи.",
      indications: [
        "Комплексная диагностика кожи лица и тела",
        "Снижение упругости и тусклый цвет лица",
        "Подготовка и усиление эффекта уходовых программ"
      ],
      method: "Профессиональное косметологическое оборудование",
      duration: "45–60 минут",
      course: "Подбирается индивидуально после диагностики",
      note: "Аппаратные методики эффективно комбинируются с инъекционным и домашним уходом."
    }
  ];

  const DEFAULT_USERS = [
    {
      id: "admin-sara",
      name: "Кахарова Сарвиноз Хамидовна",
      login: "saraakramova21@gmail.com",
      password: "sara2026",
      role: "admin",
      createdAt: "2026-01-01"
    }
  ];

  function readStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (_e) {
      return fallback;
    }
  }

  function writeStore(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_e) {
      // Ignore storage quota errors
    }
  }

  if (!readStore(STORAGE_KEYS.SERVICES, null)) writeStore(STORAGE_KEYS.SERVICES, DEFAULT_SERVICES);
  if (!readStore(STORAGE_KEYS.USERS, null)) writeStore(STORAGE_KEYS.USERS, DEFAULT_USERS);
  if (!readStore(STORAGE_KEYS.BOOKINGS, null)) writeStore(STORAGE_KEYS.BOOKINGS, []);

  // Page views counter
  const currentViews = Number(localStorage.getItem(STORAGE_KEYS.VIEWS) || 0) + 1;
  localStorage.setItem(STORAGE_KEYS.VIEWS, String(currentViews));

  // ================= SUPABASE CLIENT =================
  let supabaseClient = null;
  let supabaseConnected = false;

  function getSupabaseConfig() {
    const saved = readStore(STORAGE_KEYS.SB_CONFIG, null);
    if (saved && saved.url && saved.anonKey) return saved;
    const globalCfg = window.COSMETOLOG_SUPABASE_CONFIG || {};
    if (globalCfg.url && globalCfg.anonKey) return globalCfg;
    return null;
  }

  function initSupabaseClient() {
    const cfg = getSupabaseConfig();
    if (!cfg || !window.supabase || !window.supabase.createClient) {
      supabaseClient = null;
      supabaseConnected = false;
      updateDbBadge();
      return null;
    }
    try {
      supabaseClient = window.supabase.createClient(cfg.url, cfg.anonKey);
      supabaseConnected = true;
    } catch (_e) {
      supabaseClient = null;
      supabaseConnected = false;
    }
    updateDbBadge();
    return supabaseClient;
  }

  function updateDbBadge() {
    const badge = document.getElementById("adminDbBadge");
    const badgeText = document.getElementById("adminDbBadgeText");
    if (!badge || !badgeText) return;
    badge.classList.toggle("is-connected", supabaseConnected);
    badgeText.textContent = supabaseConnected ? "Supabase подключена" : "Локальная БД (без Supabase)";
  }

  async function pullFromSupabase() {
    if (!supabaseClient) return;
    try {
      const svcRes = await supabaseClient.from("services").select("*").order("created_at", { ascending: true });
      if (!svcRes.error && Array.isArray(svcRes.data) && svcRes.data.length > 0) {
        const mapped = svcRes.data.map(function (row) {
          return {
            id: row.id,
            category: row.category,
            title: row.title,
            desc: row.description,
            indications: row.indications || [],
            method: row.method || "",
            duration: row.duration || "",
            course: row.course || "",
            note: row.note || ""
          };
        });
        writeStore(STORAGE_KEYS.SERVICES, mapped);
        renderServicesToPage();
      }

      const bkRes = await supabaseClient.from("bookings").select("*").order("created_at", { ascending: false });
      if (!bkRes.error && Array.isArray(bkRes.data)) {
        const mappedBk = bkRes.data.map(function (row) {
          return {
            id: row.id,
            name: row.name,
            phone: row.phone,
            procedure: row.procedure_name,
            comment: row.comment || "",
            status: row.status || "Новая",
            createdAt: new Date(row.created_at).toLocaleString("ru-RU")
          };
        });
        writeStore(STORAGE_KEYS.BOOKINGS, mappedBk);
      }

      // Increment & read remote page views
      const metricRes = await supabaseClient.from("site_metrics").select("value").eq("key", "page_views").single();
      if (!metricRes.error && metricRes.data) {
        const nextViews = Number(metricRes.data.value || 0) + 1;
        localStorage.setItem(STORAGE_KEYS.VIEWS, String(nextViews));
        await supabaseClient.from("site_metrics").update({ value: nextViews }).eq("key", "page_views");
      }
    } catch (_e) {
      // Fallback gracefully to localStorage
    }
  }

  function getServices() {
    return readStore(STORAGE_KEYS.SERVICES, DEFAULT_SERVICES);
  }

  function getBookings() {
    return readStore(STORAGE_KEYS.BOOKINGS, []);
  }

  function getUsers() {
    return readStore(STORAGE_KEYS.USERS, DEFAULT_USERS);
  }

  function getSession() {
    return readStore(STORAGE_KEYS.SESSION, null);
  }

  // ================= MOTION SCROLL REVEAL =================
  let revealObserver = null;
  function observeMotionElements(root) {
    const scope = root || document;
    const targets = scope.querySelectorAll(
      ".photo-card, .service-box, .info-card, .cert-item, .faq-item, .contact-row, .about-grid__media, .about-grid__content"
    );

    if (!("IntersectionObserver" in window)) {
      targets.forEach(function (el) { el.classList.add("is-revealed"); });
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
      );
    }

    targets.forEach(function (el, idx) {
      if (!el.classList.contains("reveal-item")) {
        el.classList.add("reveal-item");
        el.style.transitionDelay = Math.min((idx % 4) * 70, 210) + "ms";
      }
      revealObserver.observe(el);
    });
  }

  // Mobile navigation
  const burgerBtn = document.getElementById("burgerBtn");
  const mobileNav = document.getElementById("mobileNav");

  if (burgerBtn && mobileNav) {
    burgerBtn.addEventListener("click", function () {
      const isOpen = !mobileNav.hidden;
      mobileNav.hidden = isOpen;
      burgerBtn.setAttribute("aria-expanded", String(!isOpen));
    });

    mobileNav.querySelectorAll("a, button").forEach(function (el) {
      el.addEventListener("click", function () {
        mobileNav.hidden = true;
        burgerBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Services 4-card carousel
  const carouselTrack = document.getElementById("servicesCarousel");
  const prevBtn = document.getElementById("carouselPrev");
  const nextBtn = document.getElementById("carouselNext");
  let carouselIndex = 0;

  function getVisibleCardsCount() {
    if (window.innerWidth <= 640) return 1;
    if (window.innerWidth <= 1080) return 2;
    return 4;
  }

  function updateCarousel() {
    if (!carouselTrack) return;
    const cards = carouselTrack.querySelectorAll(".photo-card");
    const visible = getVisibleCardsCount();
    const maxIndex = Math.max(0, cards.length - visible);
    if (carouselIndex > maxIndex) carouselIndex = 0;
    if (carouselIndex < 0) carouselIndex = maxIndex;

    const firstCard = cards[0];
    if (!firstCard) return;
    const stepPx = firstCard.getBoundingClientRect().width + 18;
    carouselTrack.style.transform = "translateX(-" + carouselIndex * stepPx + "px)";
  }

  if (prevBtn && nextBtn && carouselTrack) {
    prevBtn.addEventListener("click", function () {
      carouselIndex -= 1;
      updateCarousel();
    });
    nextBtn.addEventListener("click", function () {
      carouselIndex += 1;
      updateCarousel();
    });
    window.addEventListener("resize", updateCarousel);
  }

  document.querySelectorAll("[data-carousel-jump]").forEach(function (link) {
    link.addEventListener("click", function () {
      carouselIndex = Number(link.getAttribute("data-carousel-jump") || 0);
      updateCarousel();
    });
  });

  // Render dynamic services grid & booking selects
  let activeServiceFilter = "all";

  function renderServicesToPage() {
    const services = getServices();
    const grid = document.getElementById("servicesGrid");
    if (grid) {
      grid.innerHTML = "";
      services.forEach(function (svc) {
        const card = document.createElement("article");
        card.className = "service-box";
        if (activeServiceFilter !== "all" && svc.category !== activeServiceFilter) {
          card.classList.add("is-hidden");
        }
        card.setAttribute("data-category", svc.category);
        card.setAttribute("data-open-service", svc.id);

        const catDiv = document.createElement("div");
        catDiv.className = "service-box__cat";
        catDiv.textContent = CATEGORY_LABELS[svc.category] || svc.category;

        const h3 = document.createElement("h3");
        h3.textContent = svc.title;

        const p = document.createElement("p");
        p.textContent = svc.desc;

        const actions = document.createElement("div");
        actions.className = "service-box__actions";

        const detailsBtn = document.createElement("button");
        detailsBtn.type = "button";
        detailsBtn.className = "service-box__btn";
        detailsBtn.textContent = "Подробнее";
        detailsBtn.setAttribute("data-open-service", svc.id);

        const bookBtn = document.createElement("button");
        bookBtn.type = "button";
        bookBtn.className = "service-box__btn service-box__btn--accent";
        bookBtn.textContent = "Записаться →";
        bookBtn.setAttribute("data-open-booking", "");
        bookBtn.setAttribute("data-procedure", svc.title);

        actions.appendChild(detailsBtn);
        actions.appendChild(bookBtn);

        card.appendChild(catDiv);
        card.appendChild(h3);
        card.appendChild(p);
        card.appendChild(actions);
        grid.appendChild(card);
      });
      observeMotionElements(grid);
    }

    document.querySelectorAll('select[name="procedure"]').forEach(function (selectEl) {
      const currentVal = selectEl.value;
      selectEl.innerHTML = "";

      const consultOpt = document.createElement("option");
      consultOpt.value = "Консультация и диагностика кожи";
      consultOpt.textContent = "Консультация и диагностика кожи";
      selectEl.appendChild(consultOpt);

      services.forEach(function (svc) {
        const opt = document.createElement("option");
        opt.value = svc.title;
        opt.textContent = svc.title;
        selectEl.appendChild(opt);
      });

      if (currentVal) selectEl.value = currentVal;
    });
  }

  const serviceTabs = document.getElementById("serviceTabs");
  if (serviceTabs) {
    const tabs = serviceTabs.querySelectorAll("[data-service-filter]");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        activeServiceFilter = tab.getAttribute("data-service-filter") || "all";
        tabs.forEach(function (t) {
          t.classList.remove("is-active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("is-active");
        tab.setAttribute("aria-selected", "true");
        renderServicesToPage();
      });
    });
  }

  const certTabs = document.getElementById("certTabs");
  if (certTabs) {
    const tabs = certTabs.querySelectorAll("[data-cert-filter]");
    const items = document.querySelectorAll("#certGrid .cert-item");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        const val = tab.getAttribute("data-cert-filter");
        tabs.forEach(function (t) {
          t.classList.remove("is-active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("is-active");
        tab.setAttribute("aria-selected", "true");
        items.forEach(function (item) {
          const match = val === "all" || item.getAttribute("data-cert-cat") === val;
          item.classList.toggle("is-hidden", !match);
        });
      });
    });
  }

  // FAQ accordion
  document.querySelectorAll(".faq-item__trigger").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      const panel = trigger.nextElementSibling;
      trigger.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });

  // Modals: Service Info & Booking
  const serviceInfoModal = document.getElementById("serviceInfoModal");
  const serviceInfoCat = document.getElementById("serviceInfoCat");
  const serviceInfoTitle = document.getElementById("serviceInfoTitle");
  const serviceInfoDesc = document.getElementById("serviceInfoDesc");
  const serviceInfoIndications = document.getElementById("serviceInfoIndications");
  const serviceInfoMethod = document.getElementById("serviceInfoMethod");
  const serviceInfoDuration = document.getElementById("serviceInfoDuration");
  const serviceInfoCourse = document.getElementById("serviceInfoCourse");
  const serviceInfoNote = document.getElementById("serviceInfoNote");
  const serviceInfoBookBtn = document.getElementById("serviceInfoBookBtn");
  const bookingModal = document.getElementById("bookingModal");
  const modalProcedureSelect = document.getElementById("modalProcedureSelect");
  let activeServiceProcedure = "";

  function openServiceInfoModal(serviceId) {
    const info = getServices().find(function (s) { return s.id === serviceId; });
    if (!info || !serviceInfoModal) return;

    serviceInfoCat.textContent = CATEGORY_LABELS[info.category] || info.category;
    serviceInfoTitle.textContent = info.title;
    serviceInfoDesc.textContent = info.desc;
    serviceInfoMethod.textContent = info.method || "Индивидуальный подбор";
    serviceInfoDuration.textContent = info.duration || "45–60 минут";
    serviceInfoCourse.textContent = info.course || "По показаниям";
    serviceInfoNote.textContent = info.note || "Необходима очная консультация специалиста.";
    activeServiceProcedure = info.title;

    serviceInfoIndications.innerHTML = "";
    (info.indications || []).forEach(function (item) {
      const li = document.createElement("li");
      li.textContent = item;
      serviceInfoIndications.appendChild(li);
    });

    smoothShow(serviceInfoModal);
  }

  function closeServiceInfoModal() {
    smoothHide(serviceInfoModal);
  }

  function openBookingModal(procedureName) {
    if (!bookingModal) return;
    if (procedureName && modalProcedureSelect) {
      const match = Array.from(modalProcedureSelect.options).find(function (opt) {
        return opt.value === procedureName;
      });
      if (match) modalProcedureSelect.value = procedureName;
    }
    smoothShow(bookingModal);
  }

  function closeBookingModal() {
    smoothHide(bookingModal);
  }

  function smoothShow(el) {
    if (!el) return;
    el.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        el.classList.add("is-open");
      });
    });
  }

  function smoothHide(el) {
    if (!el || el.hidden) return;
    el.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(function () {
      if (!el.classList.contains("is-open")) {
        el.hidden = true;
      }
    }, 300);
  }

  document.addEventListener("click", function (event) {
    const bookTrigger = event.target.closest("[data-open-booking]");
    if (bookTrigger) {
      event.stopPropagation();
      openBookingModal(bookTrigger.getAttribute("data-procedure"));
      return;
    }

    const serviceTrigger = event.target.closest("[data-open-service]");
    if (serviceTrigger) {
      event.stopPropagation();
      openServiceInfoModal(serviceTrigger.getAttribute("data-open-service"));
    }
  });

  document.querySelectorAll("[data-close-service-info]").forEach(function (el) {
    el.addEventListener("click", closeServiceInfoModal);
  });

  if (serviceInfoBookBtn) {
    serviceInfoBookBtn.addEventListener("click", function () {
      closeServiceInfoModal();
      openBookingModal(activeServiceProcedure);
    });
  }

  document.querySelectorAll("[data-close-booking]").forEach(function (el) {
    el.addEventListener("click", closeBookingModal);
  });

  // Telegram + Supabase + LocalStorage Booking Submission
  async function sendToTelegram(payload) {
    const lines = [
      "Новая заявка с сайта Cosmetolog Sara",
      "",
      "Имя: " + payload.name,
      "Телефон: " + payload.phone,
      "Процедура: " + payload.procedure,
      "Комментарий: " + (payload.comment || "—"),
      "Время отправки: " + payload.createdAt
    ];

    const url = "https://api.telegram.org/bot" + TELEGRAM_BOT_TOKEN + "/sendMessage";
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: lines.join("\n")
      })
    });

    if (!response.ok) throw new Error("Telegram API error: " + response.status);
    const data = await response.json();
    if (!data.ok) throw new Error(data.description || "Telegram send failed");
  }

  function handleBookingForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return;

    const statusBox = form.querySelector(".form-status");
    const submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      const formData = new FormData(form);
      const name = String(formData.get("name") || "").trim();
      const phone = String(formData.get("phone") || "").trim();
      const procedure = String(formData.get("procedure") || "").trim();
      const comment = String(formData.get("comment") || "").trim();

      if (name.length < 2) {
        statusBox.textContent = "Пожалуйста, укажите ваше имя.";
        statusBox.className = "form-status is-error";
        return;
      }

      const digits = phone.replace(/\D/g, "");
      if (digits.length < 9) {
        statusBox.textContent = "Пожалуйста, введите корректный номер телефона.";
        statusBox.className = "form-status is-error";
        return;
      }

      const originalBtnText = submitBtn ? submitBtn.textContent : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "ОТПРАВКА...";
      }
      statusBox.textContent = "";
      statusBox.className = "form-status";

      const bookingRecord = {
        id: "bk-" + Date.now(),
        name: name,
        phone: phone,
        procedure: procedure,
        comment: comment,
        status: "Новая",
        createdAt: new Date().toLocaleString("ru-RU")
      };

      const bookings = getBookings();
      bookings.unshift(bookingRecord);
      writeStore(STORAGE_KEYS.BOOKINGS, bookings);

      if (supabaseClient) {
        try {
          await supabaseClient.from("bookings").insert({
            id: bookingRecord.id,
            name: bookingRecord.name,
            phone: bookingRecord.phone,
            procedure_name: bookingRecord.procedure,
            comment: bookingRecord.comment,
            status: bookingRecord.status
          });
        } catch (_e) {
          // Saved locally even if network fails
        }
      }

      if (adminPanel && !adminPanel.hidden) {
        renderAdminData();
      }

      try {
        await sendToTelegram(bookingRecord);
        statusBox.textContent =
          "Спасибо, " + name + "! Заявка на «" + procedure + "» отправлена. Сарвиноз скоро свяжется с вами.";
        statusBox.className = "form-status is-success";
        form.reset();
      } catch (_err) {
        statusBox.textContent =
          "Заявка сохранена в системе. Для срочной записи позвоните +998 (77) 500-21-12 или напишите @sara_sara_21.";
        statusBox.className = "form-status is-success";
        form.reset();
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  }

  handleBookingForm("inlineBookingForm");
  handleBookingForm("modalBookingForm");

  // ================= AUTHENTICATION & ADMIN PANEL =================
  const authModal = document.getElementById("authModal");
  const openAuthBtn = document.getElementById("openAuthBtn");
  const openAdminBtn = document.getElementById("openAdminBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  const currentUserBadge = document.getElementById("currentUserBadge");
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const adminPanel = document.getElementById("adminPanel");
  const adminSidebar = document.getElementById("adminSidebar");
  const adminMobileMenuBtn = document.getElementById("adminMobileMenuBtn");
  const adminSidebarCloseBtn = document.getElementById("adminSidebarCloseBtn");
  const closeAdminBtn = document.getElementById("closeAdminBtn");
  const adminLogoutBtn = document.getElementById("adminLogoutBtn");
  const adminUserInfo = document.getElementById("adminUserInfo");

  function updateAuthUI() {
    const session = getSession();
    if (session) {
      if (currentUserBadge) {
        currentUserBadge.textContent = session.name + (session.role === "admin" ? " (Админ)" : "");
        currentUserBadge.hidden = false;
      }
      if (openAuthBtn) openAuthBtn.hidden = true;
      if (logoutBtn) logoutBtn.hidden = false;
      if (openAdminBtn) openAdminBtn.hidden = session.role !== "admin";
      if (adminUserInfo) adminUserInfo.textContent = session.name + " • " + session.login;
    } else {
      if (currentUserBadge) currentUserBadge.hidden = true;
      if (openAuthBtn) openAuthBtn.hidden = false;
      if (logoutBtn) logoutBtn.hidden = true;
      if (openAdminBtn) openAdminBtn.hidden = true;
    }
  }

  function openAuthModal() {
    smoothShow(authModal);
  }

  function closeAuthModal() {
    smoothHide(authModal);
  }

  if (openAuthBtn) openAuthBtn.addEventListener("click", openAuthModal);
  document.querySelectorAll("[data-close-auth]").forEach(function (el) {
    el.addEventListener("click", closeAuthModal);
  });

  document.querySelectorAll("[data-auth-tab]").forEach(function (tab) {
    tab.addEventListener("click", function () {
      const mode = tab.getAttribute("data-auth-tab");
      document.querySelectorAll("[data-auth-tab]").forEach(function (t) {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      if (loginForm) loginForm.hidden = mode !== "login";
      if (registerForm) registerForm.hidden = mode !== "register";
    });
  });

  if (loginForm) {
    const statusBox = loginForm.querySelector(".form-status");
    loginForm.addEventListener("submit", async function (event) {
      event.preventDefault();
      const fd = new FormData(loginForm);
      const login = String(fd.get("login") || "").trim().toLowerCase();
      const password = String(fd.get("password") || "").trim();

      if (supabaseClient && login.includes("@")) {
        try {
          const authRes = await supabaseClient.auth.signInWithPassword({ email: login, password: password });
          if (!authRes.error && authRes.data && authRes.data.user) {
            writeStore(STORAGE_KEYS.SESSION, {
              id: authRes.data.user.id,
              name: (authRes.data.user.user_metadata && authRes.data.user.user_metadata.name) || login,
              login: login,
              role: "admin"
            });
            statusBox.textContent = "";
            loginForm.reset();
            updateAuthUI();
            closeAuthModal();
            openAdminPanel();
            return;
          }
        } catch (_e) {
          // Fall back to local user check
        }
      }

      const user = getUsers().find(function (u) {
        return u.login.toLowerCase() === login && u.password === password;
      });

      if (!user) {
        statusBox.textContent = "Неверный логин или пароль.";
        statusBox.className = "form-status is-error";
        return;
      }

      writeStore(STORAGE_KEYS.SESSION, { id: user.id, name: user.name, login: user.login, role: user.role });
      statusBox.textContent = "";
      loginForm.reset();
      updateAuthUI();
      closeAuthModal();
      if (user.role === "admin") openAdminPanel();
    });
  }

  if (registerForm) {
    const statusBox = registerForm.querySelector(".form-status");
    registerForm.addEventListener("submit", async function (event) {
      event.preventDefault();
      const fd = new FormData(registerForm);
      const name = String(fd.get("name") || "").trim();
      const login = String(fd.get("login") || "").trim();
      const password = String(fd.get("password") || "").trim();
      const role = String(fd.get("role") || "client");

      if (name.length < 2 || login.length < 4 || password.length < 4) {
        statusBox.textContent = "Заполните все поля (пароль минимум 4 символа).";
        statusBox.className = "form-status is-error";
        return;
      }

      if (supabaseClient && login.includes("@") && password.length >= 6) {
        try {
          await supabaseClient.auth.signUp({
            email: login,
            password: password,
            options: { data: { name: name } }
          });
        } catch (_e) {
          // Continue with local user registration too
        }
      }

      const users = getUsers();
      const exists = users.some(function (u) { return u.login.toLowerCase() === login.toLowerCase(); });
      if (exists) {
        statusBox.textContent = "Пользователь с таким логином уже зарегистрирован.";
        statusBox.className = "form-status is-error";
        return;
      }

      const newUser = {
        id: "usr-" + Date.now(),
        name: name,
        login: login,
        password: password,
        role: role,
        createdAt: new Date().toLocaleDateString("ru-RU")
      };
      users.push(newUser);
      writeStore(STORAGE_KEYS.USERS, users);
      writeStore(STORAGE_KEYS.SESSION, { id: newUser.id, name: newUser.name, login: newUser.login, role: newUser.role });

      registerForm.reset();
      statusBox.textContent = "";
      updateAuthUI();
      closeAuthModal();
      if (newUser.role === "admin") openAdminPanel();
    });
  }

  async function logoutUser() {
    if (supabaseClient) {
      try { await supabaseClient.auth.signOut(); } catch (_e) {}
    }
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    closeAdminPanel();
    updateAuthUI();
  }

  if (logoutBtn) logoutBtn.addEventListener("click", logoutUser);
  if (adminLogoutBtn) adminLogoutBtn.addEventListener("click", logoutUser);

  async function openAdminPanel() {
    const session = getSession();
    if (!session || session.role !== "admin" || !adminPanel) return;
    if (supabaseClient) await pullFromSupabase();
    renderAdminData();
    populateSupabaseForm();
    smoothShow(adminPanel);
  }

  function closeAdminPanel() {
    if (adminSidebar) adminSidebar.classList.remove("is-open");
    smoothHide(adminPanel);
  }

  if (openAdminBtn) openAdminBtn.addEventListener("click", openAdminPanel);
  if (closeAdminBtn) closeAdminBtn.addEventListener("click", closeAdminPanel);

  if (adminMobileMenuBtn && adminSidebar) {
    adminMobileMenuBtn.addEventListener("click", function () {
      adminSidebar.classList.add("is-open");
    });
  }
  if (adminSidebarCloseBtn && adminSidebar) {
    adminSidebarCloseBtn.addEventListener("click", function () {
      adminSidebar.classList.remove("is-open");
    });
  }

  document.querySelectorAll("[data-admin-tab]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const targetTab = btn.getAttribute("data-admin-tab");
      document.querySelectorAll("[data-admin-tab]").forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      document.querySelectorAll("[data-admin-section]").forEach(function (sec) {
        sec.hidden = sec.getAttribute("data-admin-section") !== targetTab;
      });
      if (adminSidebar) adminSidebar.classList.remove("is-open");
      renderAdminData();
    });
  });

  const refreshStatsBtn = document.getElementById("refreshStatsBtn");
  if (refreshStatsBtn) {
    refreshStatsBtn.addEventListener("click", async function () {
      if (supabaseClient) await pullFromSupabase();
      renderAdminData();
    });
  }

  // Search filters inside Admin Panel
  let serviceSearchQuery = "";
  let bookingSearchQuery = "";
  const adminServiceSearch = document.getElementById("adminServiceSearch");
  const adminBookingSearch = document.getElementById("adminBookingSearch");

  if (adminServiceSearch) {
    adminServiceSearch.addEventListener("input", function () {
      serviceSearchQuery = adminServiceSearch.value.trim().toLowerCase();
      renderAdminData();
    });
  }
  if (adminBookingSearch) {
    adminBookingSearch.addEventListener("input", function () {
      bookingSearchQuery = adminBookingSearch.value.trim().toLowerCase();
      renderAdminData();
    });
  }

  // Service Editor (Add / Edit) with Supabase sync
  const addNewServiceBtn = document.getElementById("addNewServiceBtn");
  const serviceEditorForm = document.getElementById("serviceEditorForm");
  const serviceEditorTitle = document.getElementById("serviceEditorTitle");
  const cancelServiceEditBtn = document.getElementById("cancelServiceEditBtn");

  function openServiceEditor(serviceObj) {
    if (!serviceEditorForm) return;
    serviceEditorForm.hidden = false;
    if (serviceObj) {
      serviceEditorTitle.textContent = "Редактировать услугу";
      serviceEditorForm.elements.id.value = serviceObj.id;
      serviceEditorForm.elements.title.value = serviceObj.title;
      serviceEditorForm.elements.category.value = serviceObj.category;
      serviceEditorForm.elements.method.value = serviceObj.method || "";
      serviceEditorForm.elements.duration.value = serviceObj.duration || "";
      serviceEditorForm.elements.course.value = serviceObj.course || "";
      serviceEditorForm.elements.note.value = serviceObj.note || "";
      serviceEditorForm.elements.desc.value = serviceObj.desc || "";
      serviceEditorForm.elements.indications.value = (serviceObj.indications || []).join("\n");
    } else {
      serviceEditorTitle.textContent = "Добавить новую услугу";
      serviceEditorForm.reset();
      serviceEditorForm.elements.id.value = "";
    }
    serviceEditorForm.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  if (addNewServiceBtn) addNewServiceBtn.addEventListener("click", function () { openServiceEditor(null); });
  if (cancelServiceEditBtn && serviceEditorForm) {
    cancelServiceEditBtn.addEventListener("click", function () {
      serviceEditorForm.hidden = true;
      serviceEditorForm.reset();
    });
  }

  if (serviceEditorForm) {
    serviceEditorForm.addEventListener("submit", async function (event) {
      event.preventDefault();
      const fd = new FormData(serviceEditorForm);
      const id = String(fd.get("id") || "").trim();
      const title = String(fd.get("title") || "").trim();
      const category = String(fd.get("category") || "injection");
      const method = String(fd.get("method") || "").trim() || "Индивидуальный протокол";
      const duration = String(fd.get("duration") || "").trim() || "45–60 минут";
      const course = String(fd.get("course") || "").trim() || "По показаниям";
      const note = String(fd.get("note") || "").trim() || "Необходима консультация специалиста.";
      const desc = String(fd.get("desc") || "").trim();
      const indicationsRaw = String(fd.get("indications") || "").trim();
      const indications = indicationsRaw
        ? indicationsRaw.split("\n").map(function (s) { return s.trim(); }).filter(Boolean)
        : [];

      if (!title || !desc) return;

      const services = getServices();
      const svcObj = {
        id: id || "svc-" + Date.now(),
        title: title,
        category: category,
        method: method,
        duration: duration,
        course: course,
        note: note,
        desc: desc,
        indications: indications
      };

      if (id) {
        const idx = services.findIndex(function (s) { return s.id === id; });
        if (idx !== -1) services[idx] = svcObj;
      } else {
        services.push(svcObj);
      }

      writeStore(STORAGE_KEYS.SERVICES, services);

      if (supabaseClient) {
        try {
          await supabaseClient.from("services").upsert({
            id: svcObj.id,
            category: svcObj.category,
            title: svcObj.title,
            description: svcObj.desc,
            indications: svcObj.indications,
            method: svcObj.method,
            duration: svcObj.duration,
            course: svcObj.course,
            note: svcObj.note
          });
        } catch (_e) {
          // Local copy preserved
        }
      }

      serviceEditorForm.hidden = true;
      serviceEditorForm.reset();
      renderServicesToPage();
      renderAdminData();
    });
  }

  // Supabase Settings Tab Handlers
  const supabaseConfigForm = document.getElementById("supabaseConfigForm");
  const supabaseStatusBox = document.getElementById("supabaseStatusBox");
  const syncServicesToSupabaseBtn = document.getElementById("syncServicesToSupabaseBtn");
  const disconnectSupabaseBtn = document.getElementById("disconnectSupabaseBtn");

  function populateSupabaseForm() {
    if (!supabaseConfigForm) return;
    const cfg = getSupabaseConfig();
    if (cfg) {
      supabaseConfigForm.elements.url.value = cfg.url || "";
      supabaseConfigForm.elements.anonKey.value = cfg.anonKey || "";
    }
  }

  if (supabaseConfigForm) {
    supabaseConfigForm.addEventListener("submit", async function (event) {
      event.preventDefault();
      const fd = new FormData(supabaseConfigForm);
      const url = String(fd.get("url") || "").trim();
      const anonKey = String(fd.get("anonKey") || "").trim();

      if (!url || !anonKey) return;
      writeStore(STORAGE_KEYS.SB_CONFIG, { url: url, anonKey: anonKey });
      initSupabaseClient();

      if (!supabaseClient) {
        supabaseStatusBox.textContent = "Ошибка инициализации клиента Supabase. Проверьте URL и ключ.";
        supabaseStatusBox.className = "form-status is-error";
        return;
      }

      try {
        const test = await supabaseClient.from("services").select("id").limit(1);
        if (test.error) {
          supabaseStatusBox.textContent = "Ключи сохранены, но таблица services не найдена: " + test.error.message;
          supabaseStatusBox.className = "form-status is-error";
        } else {
          await pullFromSupabase();
          renderAdminData();
          supabaseStatusBox.textContent = "Supabase успешно подключена и синхронизирована!";
          supabaseStatusBox.className = "form-status is-success";
        }
      } catch (err) {
        supabaseStatusBox.textContent = "Не удалось подключиться: " + err.message;
        supabaseStatusBox.className = "form-status is-error";
      }
    });
  }

  if (syncServicesToSupabaseBtn) {
    syncServicesToSupabaseBtn.addEventListener("click", async function () {
      if (!supabaseClient) {
        supabaseStatusBox.textContent = "Сначала введите URL и ключ Supabase и нажмите «Подключить».";
        supabaseStatusBox.className = "form-status is-error";
        return;
      }
      const rows = getServices().map(function (s) {
        return {
          id: s.id,
          category: s.category,
          title: s.title,
          description: s.desc,
          indications: s.indications || [],
          method: s.method || "",
          duration: s.duration || "",
          course: s.course || "",
          note: s.note || ""
        };
      });
      const res = await supabaseClient.from("services").upsert(rows);
      if (res.error) {
        supabaseStatusBox.textContent = "Ошибка синхронизации: " + res.error.message;
        supabaseStatusBox.className = "form-status is-error";
      } else {
        supabaseStatusBox.textContent = "Успешно выгружено услуг в Supabase: " + rows.length;
        supabaseStatusBox.className = "form-status is-success";
      }
    });
  }

  if (disconnectSupabaseBtn) {
    disconnectSupabaseBtn.addEventListener("click", function () {
      localStorage.removeItem(STORAGE_KEYS.SB_CONFIG);
      initSupabaseClient();
      if (supabaseConfigForm) supabaseConfigForm.reset();
      supabaseStatusBox.textContent = "Supabase отключена. Сайт работает в локальном режиме.";
      supabaseStatusBox.className = "form-status is-success";
    });
  }

  function renderAdminData() {
    const services = getServices();
    const bookings = getBookings();
    const users = getUsers();
    const views = Number(localStorage.getItem(STORAGE_KEYS.VIEWS) || 1);

    const kpiServices = document.getElementById("kpiServices");
    const kpiBookings = document.getElementById("kpiBookings");
    const kpiNewBookings = document.getElementById("kpiNewBookings");
    const kpiUsers = document.getElementById("kpiUsers");
    const kpiViews = document.getElementById("kpiViews");
    const navBookingCount = document.getElementById("navBookingCount");

    const newCount = bookings.filter(function (b) { return b.status === "Новая"; }).length;
    if (kpiServices) kpiServices.textContent = String(services.length);
    if (kpiBookings) kpiBookings.textContent = String(bookings.length);
    if (kpiNewBookings) kpiNewBookings.textContent = "новых: " + newCount;
    if (kpiUsers) kpiUsers.textContent = String(users.length);
    if (kpiViews) kpiViews.textContent = String(views);
    if (navBookingCount) navBookingCount.textContent = String(bookings.length);

    const chartEl = document.getElementById("statsCategoryChart");
    if (chartEl) {
      chartEl.innerHTML = "";
      const maxCount = Math.max(1, services.length);
      Object.keys(CATEGORY_LABELS).forEach(function (catKey) {
        const count = services.filter(function (s) { return s.category === catKey; }).length;
        const pct = Math.round((count / maxCount) * 100);
        const row = document.createElement("div");
        row.innerHTML =
          '<div class="bar-row__top"><span>' +
          CATEGORY_LABELS[catKey] +
          "</span><strong>" +
          count +
          '</strong></div><div class="bar-row__track"><div class="bar-row__fill" style="transform:scaleX(' +
          (pct / 100).toFixed(3) +
          ')"></div></div>';
        chartEl.appendChild(row);
      });
    }

    const recentEl = document.getElementById("statsRecentBookings");
    if (recentEl) {
      recentEl.innerHTML = "";
      if (bookings.length === 0) {
        recentEl.innerHTML = '<div class="recent-item"><span>Заявок пока нет. Они появятся здесь сразу после отправки формы.</span></div>';
      } else {
        bookings.slice(0, 4).forEach(function (bk) {
          const item = document.createElement("div");
          item.className = "recent-item";
          const title = document.createElement("strong");
          title.textContent = bk.name + " — " + bk.procedure;
          const meta = document.createElement("span");
          meta.textContent = bk.phone + " • " + bk.createdAt + " • " + bk.status;
          item.appendChild(title);
          item.appendChild(meta);
          recentEl.appendChild(item);
        });
      }
    }

    const svcBody = document.getElementById("adminServicesTableBody");
    if (svcBody) {
      svcBody.innerHTML = "";
      const filteredSvc = services.filter(function (s) {
        if (!serviceSearchQuery) return true;
        const catName = (CATEGORY_LABELS[s.category] || "").toLowerCase();
        return s.title.toLowerCase().includes(serviceSearchQuery) || catName.includes(serviceSearchQuery);
      });

      filteredSvc.forEach(function (svc) {
        const tr = document.createElement("tr");
        const tdTitle = document.createElement("td");
        tdTitle.textContent = svc.title;
        const tdCat = document.createElement("td");
        tdCat.textContent = CATEGORY_LABELS[svc.category] || svc.category;
        const tdDur = document.createElement("td");
        tdDur.textContent = svc.duration || "—";

        const tdActions = document.createElement("td");
        tdActions.className = "table-actions";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "btn-sm";
        editBtn.textContent = "Редактировать";
        editBtn.addEventListener("click", function () { openServiceEditor(svc); });

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "btn-sm btn-sm--danger";
        delBtn.textContent = "Удалить";
        delBtn.addEventListener("click", async function () {
          const updated = getServices().filter(function (s) { return s.id !== svc.id; });
          writeStore(STORAGE_KEYS.SERVICES, updated);
          if (supabaseClient) {
            try { await supabaseClient.from("services").delete().eq("id", svc.id); } catch (_e) {}
          }
          renderServicesToPage();
          renderAdminData();
        });

        tdActions.appendChild(editBtn);
        tdActions.appendChild(delBtn);
        tr.appendChild(tdTitle);
        tr.appendChild(tdCat);
        tr.appendChild(tdDur);
        tr.appendChild(tdActions);
        svcBody.appendChild(tr);
      });
    }

    const bkBody = document.getElementById("adminBookingsTableBody");
    if (bkBody) {
      bkBody.innerHTML = "";
      const filteredBk = bookings.filter(function (b) {
        if (!bookingSearchQuery) return true;
        return (
          b.name.toLowerCase().includes(bookingSearchQuery) ||
          b.phone.toLowerCase().includes(bookingSearchQuery) ||
          b.procedure.toLowerCase().includes(bookingSearchQuery)
        );
      });

      if (filteredBk.length === 0) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");
        td.colSpan = 6;
        td.textContent = "Заявок пока нет.";
        tr.appendChild(td);
        bkBody.appendChild(tr);
      } else {
        filteredBk.forEach(function (bk) {
          const tr = document.createElement("tr");
          const tdDate = document.createElement("td");
          tdDate.textContent = bk.createdAt;
          const tdName = document.createElement("td");
          tdName.textContent = bk.name;
          const tdPhone = document.createElement("td");
          tdPhone.textContent = bk.phone;
          const tdProc = document.createElement("td");
          tdProc.textContent = bk.procedure;

          const tdStatus = document.createElement("td");
          const statusSel = document.createElement("select");
          statusSel.className = "status-select";
          ["Новая", "Подтверждена", "Завершена"].forEach(function (st) {
            const opt = document.createElement("option");
            opt.value = st;
            opt.textContent = st;
            if (bk.status === st) opt.selected = true;
            statusSel.appendChild(opt);
          });
          statusSel.addEventListener("change", async function () {
            const allBk = getBookings().map(function (item) {
              if (item.id === bk.id) item.status = statusSel.value;
              return item;
            });
            writeStore(STORAGE_KEYS.BOOKINGS, allBk);
            if (supabaseClient) {
              try { await supabaseClient.from("bookings").update({ status: statusSel.value }).eq("id", bk.id); } catch (_e) {}
            }
            renderAdminData();
          });
          tdStatus.appendChild(statusSel);

          const tdActions = document.createElement("td");
          const delBtn = document.createElement("button");
          delBtn.type = "button";
          delBtn.className = "btn-sm btn-sm--danger";
          delBtn.textContent = "Удалить";
          delBtn.addEventListener("click", async function () {
            const allBk = getBookings().filter(function (item) { return item.id !== bk.id; });
            writeStore(STORAGE_KEYS.BOOKINGS, allBk);
            if (supabaseClient) {
              try { await supabaseClient.from("bookings").delete().eq("id", bk.id); } catch (_e) {}
            }
            renderAdminData();
          });
          tdActions.appendChild(delBtn);

          tr.appendChild(tdDate);
          tr.appendChild(tdName);
          tr.appendChild(tdPhone);
          tr.appendChild(tdProc);
          tr.appendChild(tdStatus);
          tr.appendChild(tdActions);
          bkBody.appendChild(tr);
        });
      }
    }

    const usrBody = document.getElementById("adminUsersTableBody");
    if (usrBody) {
      usrBody.innerHTML = "";
      users.forEach(function (u) {
        const tr = document.createElement("tr");
        const tdName = document.createElement("td");
        tdName.textContent = u.name;
        const tdLogin = document.createElement("td");
        tdLogin.textContent = u.login;
        const tdRole = document.createElement("td");
        tdRole.textContent = u.role === "admin" ? "Администратор" : "Клиент";
        const tdDate = document.createElement("td");
        tdDate.textContent = u.createdAt || "—";

        tr.appendChild(tdName);
        tr.appendChild(tdLogin);
        tr.appendChild(tdRole);
        tr.appendChild(tdDate);
        usrBody.appendChild(tr);
      });
    }
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      if (serviceInfoModal && !serviceInfoModal.hidden) closeServiceInfoModal();
      if (bookingModal && !bookingModal.hidden) closeBookingModal();
      if (authModal && !authModal.hidden) closeAuthModal();
    }
  });

  // ================= 60 FPS MOTION: STAGGER WORDS, LERP MESH & MAGNETIC BUTTONS =================
  function initStaggeredHeadings() {
    const headings = document.querySelectorAll("[data-stagger-words], .section-heading h2");
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    headings.forEach(function (heading) {
      const text = (heading.textContent || "").trim();
      if (!text) return;
      const words = text.split(/\s+/);
      heading.innerHTML = "";

      words.forEach(function (word, idx) {
        const mask = document.createElement("span");
        mask.className = "word-mask";

        const inner = document.createElement("span");
        inner.className = "word-mask__inner";
        inner.textContent = word;
        inner.style.transitionDelay = (idx * 85) + "ms";

        mask.appendChild(inner);
        heading.appendChild(mask);
        if (idx < words.length - 1) {
          heading.appendChild(document.createTextNode(" "));
        }
      });

      if (reduced) {
        heading.classList.add("is-words-visible");
        return;
      }

      if (heading.hasAttribute("data-stagger-words")) {
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            heading.classList.add("is-words-visible");
          });
        });
      } else if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                heading.classList.add("is-words-visible");
                io.unobserve(heading);
              }
            });
          },
          { threshold: 0.2 }
        );
        io.observe(heading);
      } else {
        heading.classList.add("is-words-visible");
      }
    });
  }

  function initInteractiveMesh() {
    const meshBg = document.getElementById("heroMeshBg");
    if (!meshBg) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const spheres = Array.from(meshBg.querySelectorAll(".mesh-sphere"));
    if (!spheres.length) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let tick = 0;

    window.addEventListener(
      "pointermove",
      function (event) {
        targetX = (event.clientX / window.innerWidth - 0.5) * 2;
        targetY = (event.clientY / window.innerHeight - 0.5) * 2;
      },
      { passive: true }
    );

    function lerp(a, b, t) {
      return a + (b - a) * t;
    }

    function animate() {
      tick += 0.012;
      currentX = lerp(currentX, targetX, 0.055);
      currentY = lerp(currentY, targetY, 0.055);

      spheres.forEach(function (sphere, idx) {
        const depth = Number(sphere.getAttribute("data-mesh-depth") || 24);
        const floatX = Math.sin(tick + idx * 1.9) * 14;
        const floatY = Math.cos(tick * 0.85 + idx * 2.2) * 12;
        const tx = currentX * depth + floatX;
        const ty = currentY * depth + floatY;
        sphere.style.transform = "translate3d(" + tx.toFixed(2) + "px, " + ty.toFixed(2) + "px, 0)";
      });

      requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }

  function initMagneticButtons() {
    if (window.matchMedia && !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const buttons = document.querySelectorAll(".magnetic-btn, .btn--warm, .btn--accent, .scroll-top");
    buttons.forEach(function (btn) {
      btn.classList.add("magnetic-btn");

      btn.addEventListener("mousemove", function (event) {
        const rect = btn.getBoundingClientRect();
        const relX = event.clientX - (rect.left + rect.width / 2);
        const relY = event.clientY - (rect.top + rect.height / 2);
        const pullX = Math.max(-14, Math.min(14, relX * 0.28));
        const pullY = Math.max(-10, Math.min(10, relY * 0.28));

        btn.classList.add("is-magnet-active");
        btn.style.transform = "translate3d(" + pullX.toFixed(2) + "px, " + pullY.toFixed(2) + "px, 0)";
      });

      btn.addEventListener("mouseleave", function () {
        btn.classList.remove("is-magnet-active");
        btn.style.transform = "translate3d(0, 0, 0)";
      });
    });
  }

  // Boot sequence
  initSupabaseClient();
  renderServicesToPage();
  updateAuthUI();
  initStaggeredHeadings();
  initInteractiveMesh();
  initMagneticButtons();
  observeMotionElements(document);
  if (supabaseClient) {
    pullFromSupabase();
  }
})();
