(function () {
  "use strict";

  const TELEGRAM_BOT_TOKEN = "9165206790:AAEewW8S__eir3iN6skgiuSXQTeW-MzWABQ";
  const TELEGRAM_CHAT_ID = "6772542707";

  const SERVICE_DETAILS = {
    botox: {
      cat: "Инъекционная косметология",
      title: "Ботулинотерапия",
      procedureValue: "Ботулинотерапия",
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
    meso: {
      cat: "Инъекционная косметология",
      title: "Мезотерапия и биоревитализация",
      procedureValue: "Мезотерапия и биоревитализация",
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
    contour: {
      cat: "Инъекционная косметология",
      title: "Контурная пластика",
      procedureValue: "Контурная пластика",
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
    threads: {
      cat: "Нитевой лифтинг",
      title: "Нитевой лифтинг (COG, MONO, мезонити)",
      procedureValue: "Нитевой лифтинг (COG, MONO, White Ever)",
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
    "white-ever": {
      cat: "Нитевой лифтинг",
      title: "Армирование лица нитями White Ever",
      procedureValue: "Армирование лица нитями White Ever",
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
    cleaning: {
      cat: "Эстетика и уход",
      title: "Чистка лица, массажи, маски и депиляция",
      procedureValue: "Чистка лица, массажи, маски и депиляция",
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
    peelings: {
      cat: "Эстетика и уход",
      title: "Химические пилинги и лечение гиперпигментации",
      procedureValue: "Химические пилинги и лечение гиперпигментации",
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
    hardware: {
      cat: "Аппаратные методики",
      title: "Аппаратная косметология и диагностика кожи",
      procedureValue: "Аппаратная косметология и диагностика кожи",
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
  };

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

  // Filter tabs helper
  function setupFilterTabs(tabContainerId, itemSelector, tabAttr, itemAttr) {
    const tabContainer = document.getElementById(tabContainerId);
    if (!tabContainer) return;

    const tabs = tabContainer.querySelectorAll("[" + tabAttr + "]");
    const items = document.querySelectorAll(itemSelector);

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        const filterValue = tab.getAttribute(tabAttr);

        tabs.forEach(function (t) {
          t.classList.remove("is-active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("is-active");
        tab.setAttribute("aria-selected", "true");

        items.forEach(function (item) {
          const itemCategory = item.getAttribute(itemAttr);
          const matches = filterValue === "all" || itemCategory === filterValue;
          item.classList.toggle("is-hidden", !matches);
        });
      });
    });
  }

  setupFilterTabs("serviceTabs", "#servicesGrid .service-box", "data-service-filter", "data-category");
  setupFilterTabs("certTabs", "#certGrid .cert-item", "data-cert-filter", "data-cert-cat");

  // FAQ accordion
  document.querySelectorAll(".faq-item__trigger").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      const panel = trigger.nextElementSibling;
      trigger.setAttribute("aria-expanded", String(!expanded));
      if (panel) {
        panel.hidden = expanded;
      }
    });
  });

  // Service Info Modal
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
  let activeServiceProcedure = "";

  function openServiceInfoModal(serviceKey) {
    const info = SERVICE_DETAILS[serviceKey];
    if (!info || !serviceInfoModal) return;

    serviceInfoCat.textContent = info.cat;
    serviceInfoTitle.textContent = info.title;
    serviceInfoDesc.textContent = info.desc;
    serviceInfoMethod.textContent = info.method;
    serviceInfoDuration.textContent = info.duration;
    serviceInfoCourse.textContent = info.course;
    serviceInfoNote.textContent = info.note;
    activeServiceProcedure = info.procedureValue;

    serviceInfoIndications.innerHTML = "";
    info.indications.forEach(function (item) {
      const li = document.createElement("li");
      li.textContent = item;
      serviceInfoIndications.appendChild(li);
    });

    serviceInfoModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeServiceInfoModal() {
    if (!serviceInfoModal) return;
    serviceInfoModal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-service]").forEach(function (el) {
    el.addEventListener("click", function (event) {
      if (event.target.closest("[data-open-booking]")) return;
      event.stopPropagation();
      const key = el.getAttribute("data-open-service");
      openServiceInfoModal(key);
    });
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

  // Booking modal
  const bookingModal = document.getElementById("bookingModal");
  const modalProcedureSelect = document.getElementById("modalProcedureSelect");

  function openBookingModal(procedureName) {
    if (!bookingModal) return;
    if (procedureName && modalProcedureSelect) {
      const options = Array.from(modalProcedureSelect.options);
      const match = options.find(function (opt) {
        return opt.value === procedureName;
      });
      if (match) {
        modalProcedureSelect.value = procedureName;
      }
    }
    bookingModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeBookingModal() {
    if (!bookingModal) return;
    bookingModal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-booking]").forEach(function (el) {
    el.addEventListener("click", function (event) {
      event.stopPropagation();
      openBookingModal(el.getAttribute("data-procedure"));
    });
  });

  document.querySelectorAll("[data-close-booking]").forEach(function (el) {
    el.addEventListener("click", closeBookingModal);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      if (serviceInfoModal && !serviceInfoModal.hidden) {
        closeServiceInfoModal();
      }
      if (bookingModal && !bookingModal.hidden) {
        closeBookingModal();
      }
    }
  });

  // Send booking request to Telegram Bot
  async function sendToTelegram(payload) {
    const lines = [
      "Новая заявка с сайта Cosmetolog Sara",
      "",
      "Имя: " + payload.name,
      "Телефон: " + payload.phone,
      "Процедура: " + payload.procedure,
      "Комментарий: " + (payload.comment || "—"),
      "Время отправки: " + new Date().toLocaleString("ru-RU")
    ];

    const url = "https://api.telegram.org/bot" + TELEGRAM_BOT_TOKEN + "/sendMessage";
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: lines.join("\n")
      })
    });

    if (!response.ok) {
      throw new Error("Telegram API error: " + response.status);
    }

    const data = await response.json();
    if (!data.ok) {
      throw new Error(data.description || "Telegram send failed");
    }
    return data;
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

      try {
        await sendToTelegram({ name: name, phone: phone, procedure: procedure, comment: comment });
        statusBox.textContent =
          "Спасибо, " +
          name +
          "! Заявка на «" +
          procedure +
          "» отправлена. Сарвиноз скоро свяжется с вами.";
        statusBox.className = "form-status is-success";
        form.reset();
      } catch (err) {
        statusBox.textContent =
          "Не удалось отправить автоматически. Пожалуйста, позвоните +998 (77) 500-21-12 или напишите в Telegram @sara_sara_21.";
        statusBox.className = "form-status is-error";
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
})();
