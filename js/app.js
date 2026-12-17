(function () {
  "use strict";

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

  // Dropdown jump to carousel slide
  document.querySelectorAll("[data-carousel-jump]").forEach(function (link) {
    link.addEventListener("click", function () {
      const target = Number(link.getAttribute("data-carousel-jump") || 0);
      carouselIndex = target;
      updateCarousel();
    });
  });

  // Reusable category filter helper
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
    el.addEventListener("click", function () {
      openBookingModal(el.getAttribute("data-procedure"));
    });
  });

  document.querySelectorAll("[data-close-booking]").forEach(function (el) {
    el.addEventListener("click", closeBookingModal);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && bookingModal && !bookingModal.hidden) {
      closeBookingModal();
    }
  });

  // Booking forms handling
  function handleBookingForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return;

    const statusBox = form.querySelector(".form-status");

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const formData = new FormData(form);
      const name = String(formData.get("name") || "").trim();
      const phone = String(formData.get("phone") || "").trim();
      const procedure = String(formData.get("procedure") || "").trim();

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

      statusBox.textContent =
        "Спасибо, " +
        name +
        "! Заявка на «" +
        procedure +
        "» принята. Для быстрой связи: +998 (77) 500-21-12.";
      statusBox.className = "form-status is-success";
      form.reset();
    });
  }

  handleBookingForm("inlineBookingForm");
  handleBookingForm("modalBookingForm");
})();
