const SYMPTOMS = {
  ache: {
    doctor: "Врач: стоматолог-терапевт / хирург",
    price: "от 3 500 – 6 800 ₽ (демо-ориентир)",
    title: "Что сделает врач на первом визите",
    body: "Проведёт осмотр и сделает прицельный снимок, чтобы понять, задет ли нерв. При острой боли снимет воспаление и поставит лекарство или проведёт лечение канала под местной анестезией.",
    prep: "Запомните, какое обезболивающее и во сколько вы пили. Возьмите паспорт — если боль острая, скажите об этом администратору, чтобы найти ближайшее окно.",
  },
  chip: {
    doctor: "Врач: стоматолог-терапевт",
    price: "от 3 500 ₽ (демо-ориентир)",
    title: "Восстановление скола или пломбы",
    body: "Уберём размягчённые ткани под старой пломбой и послойно восстановим форму зуба световым композитом в цвет вашей эмали.",
    prep: "Не нагружайте отколотый зуб твёрдой пищей до приёма. Перекусите за час до визита — после анестезии есть нельзя 2 часа.",
  },
  crown: {
    doctor: "Врач: стоматолог-ортопед",
    price: "от 11 500 ₽ за коронку (демо-ориентир)",
    title: "Оценка опор и выбор конструкции",
    body: "Врач проверит состояние корня, сделает снимок и предложит варианты: временную и постоянную металлокерамическую коронку, мостовидный или съёмный протез.",
    prep: "Если сохранились прошлые снимки или выписки, возьмите их с собой. Точный план и сроки изготовления назовём сразу после осмотра.",
  },
  clean: {
    doctor: "Врач: гигиенист / терапевт",
    price: "от 3 800 ₽ (демо-ориентир)",
    title: "Ультразвуковая чистка и полировка",
    body: "Аккуратно снимем твёрдый зубной камень и пигментированный налёт, отполируем эмаль и при желании подберём бережное отбеливание.",
    prep: "Специальная подготовка не нужна. Если есть повышенная чувствительность эмали или кровоточивость дёсен, предупредите врача до начала процедуры.",
  },
  child: {
    doctor: "Врач: детский стоматолог-терапевт",
    price: "от 2 200 ₽ (демо-ориентир)",
    title: "Бережный детский приём",
    body: "Знакомство в спокойном темпе без спешки: осмотр, лечение молочных и постоянных зубов или герметизация фиссур для защиты от кариеса.",
    prep: "Возьмите свидетельство о рождении ребёнка и паспорт родителя. Лучше записываться на первую половину дня, когда ребёнок не устал.",
  },
};

const COMPARE_OPTIONS = {
  filling: {
    when: "Показание: кариес, небольшой скол, замена пломбы",
    price: "от 3 500 ₽ · демо-ориентир",
    title: "Световая пломба за один визит",
    desc: "Врач убирает только поражённые ткани, изолирует зуб и послойно восстанавливает форму композитом под оттенок вашей эмали.",
    visitsVal: "1 визит (45–60 мин)",
    visitsBar: "34%",
    loadVal: "Средняя (для небольших полостей)",
    loadBar: "60%",
    lifeVal: "5–7 лет",
    lifeBar: "55%",
  },
  crown: {
    when: "Показание: разрушение от 50%, зуб после лечения каналов",
    price: "от 11 500 ₽ · демо-ориентир",
    title: "Металлокерамическая коронка",
    desc: "Когда пломба уже не удержит стенки зуба, ортопед снимает слепок и закрывает зуб прочной коронкой, равномерно распределяющей нагрузку.",
    visitsVal: "2–3 визита (7–10 дней)",
    visitsBar: "72%",
    loadVal: "Высокая (полная защита стенок)",
    loadBar: "92%",
    lifeVal: "10–15 лет",
    lifeBar: "90%",
  },
  bridge: {
    when: "Показание: отсутствие одного или нескольких зубов",
    price: "после осмотра ортопеда",
    title: "Мостовидный или съёмный протез",
    desc: "Восстанавливает жевательную функцию и не даёт соседним зубам смещаться. Конструкцию подбираем после оценки опорных зубов и прикуса.",
    visitsVal: "3–4 визита (10–14 дней)",
    visitsBar: "95%",
    loadVal: "Восстанавливает зубной ряд",
    loadBar: "85%",
    lifeVal: "7–12 лет",
    lifeBar: "80%",
  },
};

const TOUR_ITEMS = {
  cabinet: {
    img: "assets/clinic-hero.jpg",
    alt: "Современный стоматологический кабинет (демо-фото)",
    title: "Светлый терапевтический кабинет",
    text: "Чистое рабочее пространство, изоляция рабочего поля и индивидуальный подбор анестезии перед лечением.",
  },
  consult: {
    img: "assets/dentist-exam.jpg",
    alt: "Врач разбирает с пациентом снимок на мониторе (демо-фото)",
    title: "Разбор снимка вместе с врачом",
    text: "Вы видите состояние каждого зуба на экране и понимаете, за что именно платите, ещё до начала лечения.",
  },
  chair: {
    img: "assets/clinic-chair.jpg",
    alt: "Стоматологическое кресло и освещение (демо-фото)",
    title: "Комфортное кресло без спешки",
    text: "Закладываем достаточно времени на приём, чтобы не торопиться даже при сложном лечении каналов или протезировании.",
  },
};

// Подсветка сегодняшнего дня в расписании и статус в верхней полосе
const todayDay = new Date().getDay();
const weekList = document.getElementById("week-list");
if (weekList) {
  const row = weekList.querySelector(`[data-day="${todayDay}"]`);
  if (row) row.classList.add("is-today");
}

const liveStatus = document.getElementById("live-status");
if (liveStatus) {
  const now = new Date();
  const minutes = now.getHours() * 60 + now.getMinutes();
  const openH = todayDay === 6 ? 10 : todayDay === 0 ? 9 : 8;
  const closeH = todayDay === 6 || todayDay === 0 ? 19 : 20;
  if (minutes >= openH * 60 && minutes < closeH * 60) {
    liveStatus.textContent = `Сегодня открыто до ${closeH}:00`;
  }
}

// Мобильное меню
const burger = document.querySelector(".bar-burger");
const mobileNav = document.getElementById("mobile-nav");
if (burger && mobileNav) {
  burger.addEventListener("click", () => {
    const isOpen = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", String(!isOpen));
    mobileNav.hidden = isOpen;
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      burger.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    });
  });

  matchMedia("(min-width: 941px)").addEventListener("change", (e) => {
    if (e.matches) {
      burger.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    }
  });
}

// Компас симптомов
const symTabs = document.querySelectorAll("[data-sym-tab]");
const ansDoctor = document.getElementById("ans-doctor");
const ansPrice = document.getElementById("ans-price");
const ansTitle = document.getElementById("ans-title");
const ansBody = document.getElementById("ans-body");
const ansPrep = document.getElementById("ans-prep");

function selectSymptom(key) {
  const data = SYMPTOMS[key] || SYMPTOMS.ache;
  symTabs.forEach((tab) => {
    tab.setAttribute("aria-selected", String(tab.dataset.symTab === key));
  });
  if (ansDoctor) ansDoctor.textContent = data.doctor;
  if (ansPrice) ansPrice.textContent = data.price;
  if (ansTitle) ansTitle.textContent = data.title;
  if (ansBody) ansBody.textContent = data.body;
  if (ansPrep) ansPrep.textContent = data.prep;
}

symTabs.forEach((tab) => {
  tab.addEventListener("click", () => selectSymptom(tab.dataset.symTab));
});

document.querySelectorAll("[data-symptom]").forEach((chip) => {
  chip.addEventListener("click", () => {
    selectSymptom(chip.dataset.symptom);
    document.getElementById("compass")?.scrollIntoView({ behavior: "smooth" });
  });
});

// Интерактивное сравнение способов восстановления зуба
const cmpTabs = document.querySelectorAll("[data-cmp]");
const cmpWhen = document.getElementById("cmp-when");
const cmpPrice = document.getElementById("cmp-price");
const cmpTitle = document.getElementById("cmp-title");
const cmpDesc = document.getElementById("cmp-desc");
const cmpVisitsVal = document.getElementById("cmp-visits-val");
const cmpVisitsBar = document.getElementById("cmp-visits-bar");
const cmpLoadVal = document.getElementById("cmp-load-val");
const cmpLoadBar = document.getElementById("cmp-load-bar");
const cmpLifeVal = document.getElementById("cmp-life-val");
const cmpLifeBar = document.getElementById("cmp-life-bar");

cmpTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const item = COMPARE_OPTIONS[tab.dataset.cmp];
    if (!item) return;
    cmpTabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
    if (cmpWhen) cmpWhen.textContent = item.when;
    if (cmpPrice) cmpPrice.textContent = item.price;
    if (cmpTitle) cmpTitle.textContent = item.title;
    if (cmpDesc) cmpDesc.textContent = item.desc;
    if (cmpVisitsVal) cmpVisitsVal.textContent = item.visitsVal;
    if (cmpVisitsBar) cmpVisitsBar.style.width = item.visitsBar;
    if (cmpLoadVal) cmpLoadVal.textContent = item.loadVal;
    if (cmpLoadBar) cmpLoadBar.style.width = item.loadBar;
    if (cmpLifeVal) cmpLifeVal.textContent = item.lifeVal;
    if (cmpLifeBar) cmpLifeBar.style.width = item.lifeBar;
  });
});

// Фото-тур
const tourTabs = document.querySelectorAll("[data-tour]");
const tourImg = document.getElementById("tour-img");
const tourCapTitle = document.getElementById("tour-cap-title");
const tourCapText = document.getElementById("tour-cap-text");

tourTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const item = TOUR_ITEMS[tab.dataset.tour];
    if (!item) return;
    tourTabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
    if (tourImg) {
      tourImg.src = item.img;
      tourImg.alt = item.alt;
    }
    if (tourCapTitle) tourCapTitle.textContent = item.title;
    if (tourCapText) tourCapText.textContent = item.text;
  });
});

// Копирование номера
const copyBtn = document.getElementById("copy-phone-btn");
const copyNote = document.getElementById("copy-note");
if (copyBtn && copyNote) {
  copyBtn.addEventListener("click", async () => {
    const phone = "+7 (49232) 6-33-33";
    try {
      await navigator.clipboard.writeText(phone);
      copyNote.textContent = "Номер +7 (49232) 6-33-33 скопирован в буфер обмена.";
    } catch {
      copyNote.textContent = "Скопируйте номер вручную: +7 (49232) 6-33-33";
    }
  });
}

// Появление при скролле
const revealEls = document.querySelectorAll(".reveal");
function revealVisible() {
  const y = window.innerHeight * 0.95;
  revealEls.forEach((el) => {
    if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top <= y) {
      el.classList.add("is-visible");
    }
  });
}

if (matchMedia("(prefers-reduced-motion: no-preference)").matches && "IntersectionObserver" in window) {
  const obs = new IntersectionObserver(
    (entries, o) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          o.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  revealEls.forEach((el) => obs.observe(el));
  window.addEventListener("scroll", revealVisible, { passive: true });
  revealVisible();
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}
