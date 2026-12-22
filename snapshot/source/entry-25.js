let local_657db3b7;
let local_657db3b7_2;
function fn_02908f21(arg) {
  if (!local_657db3b7) {
    local_657db3b7 = document.createElement("div");
    local_657db3b7.className = "ne-snackbar";
    local_657db3b7.setAttribute("role", "status");
    document.body.append(local_657db3b7);
  }
  local_657db3b7.textContent = arg;
  requestAnimationFrame(() => local_657db3b7?.setAttribute("data-open", ""));
  clearTimeout(local_657db3b7_2);
  local_657db3b7_2 = setTimeout(
    () => local_657db3b7?.removeAttribute("data-open"),
    4000,
  );
}
const local_6b46a035 = (arg) => void arg.play().catch(() => {});
function fn_17382a10(arg) {
  if (arg.paused) {
    local_6b46a035(arg);
  } else {
    arg.pause();
  }
}
const local_0859979b =
  "data:audio/wav;base64,UklGRkQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==";
async function fn_c53905fb() {
  let local = navigator.getAutoplayPolicy?.("mediaelement");
  if (local !== undefined) {
    return local === "allowed";
  }
  return new Audio(local_0859979b).play().then(
    () => true,
    () => false,
  );
}
function fn_31ee8fe6() {
  window.dispatchEvent(new CustomEvent("ne:yatz"));
}
function fn_3bd921b7() {
  let local = [];
  for (let local of document.querySelectorAll("yt-lockup-view-model")) {
    let local = local.querySelector("a.ytLockupMetadataViewModelTitle");
    let local_2 = local.querySelector("a.ytLockupViewModelContentImage");
    let local_3 = local_2?.querySelector("img");
    let local_4 = local && new URL(local.href).searchParams.get("v");
    if (local && local_2 && local_3 && local_4) {
      local.push({
        id: local_4,
        title: local,
        thumbnailLink: local_2,
        thumbnail: local_3,
      });
    }
  }
  return local;
}
function fn_8d30595f() {
  return document.querySelector("yt-decorated-avatar-view-model");
}
function fn_68d55874() {
  return [...document.querySelectorAll("yt-image-banner-view-model img")];
}
const local_0ee216bb = (arg) =>
  `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="${arg}"/></svg>`;
const local_87409dc3 = local_0ee216bb(
  "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",
);
const local_28ca52ca = local_0ee216bb(
  "M18 8h-1V6A5 5 0 0 0 7 6v2H6a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zm-6 9a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm3.1-9H8.9V6a3.1 3.1 0 0 1 6.2 0v2z",
);
function fn_19f48dc2(arg) {
  let local = Math.max(0, Math.ceil((arg - performance.now()) / 1000));
  return `${Math.floor(local / 60)}:${String(local % 60).padStart(2, "0")}`;
}
const local_e25e696b = (arg) => arg <= performance.now();
function fn_88a65670(arg) {
  let local = document.createElement("span");
  local.className = "ne-exile-swap";
  let local_2 = document.createElement("b");
  let local_3;
  arg.append(local);
  return {
    show(arg, arg_2) {
      let local = arg?.state && !local_e25e696b(arg.until) ? arg.until : 0;
      let local_2 = local ? arg.state : local_e25e696b(arg_2) ? "" : "mine";
      if (local_2 !== local_3) {
        local_3 = local_2;
        local.innerHTML =
          local_2 === "rest" || local_2 === "mine"
            ? local_28ca52ca
            : local_87409dc3;
        if (local_2) {
          local.append(local_2);
        }
        local.dataset.state = local_2;
      }
      if (local_2) {
        local_2.textContent = fn_19f48dc2(local_2 === "mine" ? arg_2 : local);
      }
    },
    refuse() {
      local.animate(
        [
          {
            translate: "0",
          },
          {
            translate: "-4px",
          },
          {
            translate: "4px",
          },
          {
            translate: "0",
          },
        ],
        {
          duration: 220,
        },
      );
      local.animate(
        [
          {
            opacity: 1,
          },
          {
            opacity: 1,
            offset: 0.9,
          },
          {},
        ],
        {
          duration: 2000,
        },
      );
    },
  };
}
const local_f6f090e9 = "./assets/diss.mp4";
function fn_6ac04ecc() {
  let local = document.createElement("video");
  local.className = "ne-exile-clip";
  local.playsInline = true;
  local.loop = true;
  local.preload = "auto";
  local.disablePictureInPicture = true;
  local.src = local_f6f090e9;
  fn_68d55874()[0]?.after(local);
  local.addEventListener("playing", () => local.setAttribute("data-on", ""));
  local.addEventListener("pause", () => local.removeAttribute("data-on"));
  return local;
}
const local_62faa018 =
  location.hostname.includes("twitch") || location.hostname === "localhost"
    ? "twitch"
    : "youtube";
document.documentElement.dataset.neSite = local_62faa018;
const local_41c79988 =
  '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="m12.71 12 8.15 8.15-.71.71L12 12.71l-8.15 8.15-.71-.71L11.29 12 3.15 3.85l.71-.71L12 11.29l8.15-8.15.71.71L12.71 12z"/></svg>';
function fn_452a37f5(arg) {
  let local = document.createElement("dialog");
  local.className = "ne-dialog";
  local.dataset.size = arg.size ?? "default";
  local.setAttribute("aria-label", arg.label);
  if (arg.heading !== false && arg.size !== "plain") {
    let local = document.createElement("h2");
    local.className = "ne-dialog-title";
    local.textContent = arg.label;
    local.append(local);
  }
  if (arg.dismissible !== false) {
    let local = document.createElement("button");
    local.type = "button";
    local.className = "ne-dialog-close";
    local.setAttribute("aria-label", "Закрыть");
    local.innerHTML = local_41c79988;
    local.addEventListener("click", () => local_3());
    local.append(local);
  }
  local.append(arg.content);
  document.body.append(local);
  let local_2 = false;
  let local_3 = () => {
    if (local_2) {
      return;
    }
    local_2 = true;
    local.removeAttribute("data-open");
    let local = () => {
      local.close();
      local.remove();
      document.documentElement.style.removeProperty("overflow");
      arg.onClose?.();
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      local();
    } else {
      setTimeout(local, 130);
    }
  };
  local.addEventListener("cancel", (arg) => {
    arg.preventDefault();
    if (arg.dismissible !== false) {
      local_3();
    }
  });
  local.addEventListener("click", (arg) => {
    if (arg.target === local && arg.dismissible !== false) {
      local_3();
    }
  });
  document.documentElement.style.overflow = "hidden";
  local.showModal();
  requestAnimationFrame(() => local.setAttribute("data-open", ""));
  return {
    element: local,
    close: local_3,
  };
}
const local_842c4337 = {
  words: [
    "24 ЧАСА",
    "10 ЧАСОВ",
    "ВЕСЬ ДЕНЬ",
    "НОЧЬ",
    "НЕДЕЛЮ",
    "ТРИ СЕКУНДЫ",
    "ДО УТРА",
    "В",
    "НА",
    "ПОД",
    "БЕЗ",
    "И",
    "С",
    "У",
    "ЗА",
    "НЕ",
    "ИЛИ",
    "ПОКА",
    "ЧТОБЫ",
    "ПОТОМУ ЧТО",
    "КАК",
    "ПОЧЕМУ",
    "КТО",
    "ГДЕ",
    "Я",
    "ОН",
    "МЫ",
    "МНЕ",
    "МЕНЯ",
    "СЕБЯ",
    "МОЙ",
    "ЭТО",
    "ВСЕ",
    "НИКТО",
    "NOWKIE",
    "ЭКСАЙЛ",
    "ДК",
    "MARSHMELLO",
    "МАМА",
    "БАБУШКА",
    "СОСЕД",
    "ПОДПИСЧИК",
    "ЗРИТЕЛЬ",
    "МОНТАЖЁР",
    "ДИДЖЕЙ",
    "КОТ",
    "НОВКИ",
    "ДИСС",
    "ДИСС В ОТВЕТ",
    "БИТ",
    "ТЕКСТ",
    "ПРИПЕВ",
    "КУПЛЕТ",
    "АВТОТЮН",
    "ТРЕК",
    "КОНЦЕРТ",
    "ПИАНИНО",
    "АНИМЕ",
    "ШАМПУНЬ",
    "ПРЯТКИ",
    "ШКАФ",
    "ШЛЯПА",
    "ДИВАН",
    "ХОЛОДИЛЬНИК",
    "ПЕЛЬМЕНИ",
    "ШАУРМА",
    "ПОДВАЛ",
    "ЯХТА",
    "ВОДЫ",
    "ДЕНЬГИ",
    "КРЕДИТ",
    "МИЛЛИОН",
    "0 РУБЛЕЙ",
    "ПРОСМОТРЫ",
    "КЛИКБЕЙТ",
    "ПРЕВЬЮ",
    "НОВЫЙ КАНАЛ",
    "ЮТУБ",
    "СЛУШАЮ",
    "УДАЛЯЮ",
    "ИЩУ",
    "ПЛАЧУ",
    "ТАНЦУЮ",
    "ПОЮ",
    "СПЛЮ",
    "ЕМ",
    "ЧИТАЮ",
    "ПРЯЧУСЬ",
    "ЗВОНЮ",
    "ИЗВИНЯЮСЬ",
    "ПРОИГРАЛ",
    "ВЫИГРАЛ",
    "ЗАБЫЛ",
    "ПРИЗНАЛСЯ",
    "ПОТЕРЯЛ",
    "КУПИЛ",
    "СЪЕЛ",
    "СЛОМАЛ",
    "НАШЁЛ",
    "ОБИДЕЛСЯ",
    "ПОВЕРИЛ",
    "УШЁЛ",
    "ВЕРНУЛСЯ",
    "НАПИСАЛ",
    "УСНУЛ",
    "ПРОВЕРИЛ",
    "УЗНАЛ ПРАВДУ",
    "ПОПРОБУЙ",
    "НАУЧИЛСЯ",
    "ПОЛУЧИТ",
    "НАЙДИ",
    "УГАДАЙ",
    "ПОСЛЕДНИЙ",
    "ПЕРВЫЙ",
    "ЛУЧШИЙ",
    "НАСТОЯЩИЙ",
    "ТАЙНЫЙ",
    "СТРАШНЫЙ",
    "ГРУСТНЫЙ",
    "БЕСПЛАТНЫЙ",
    "ОГРОМНЫЙ",
    "ХУДШИЙ",
    "НАКОНЕЦ-ТО",
    "СНОВА",
    "НАВСЕГДА",
    "СЛУЧАЙНО",
    "МОЛЧА",
    "НА СПОР",
    "В ЗАКРЫТОМ",
    "ПОД ДОЖДЁМ",
    "В ТЕМНОТЕ",
    "НА СКОРОСТИ 2Х",
    "С ЗАКРЫТЫМИ ГЛАЗАМИ",
    "СО СТРИМЕРАМИ",
    "С МАМОЙ",
    "БЕЗ МОНТАЖА",
    "ЗА ДОНАТ",
    "(РЕАЛЬНО)",
    "(НЕ КЛИКБЕЙТ)",
    "(СЛИТО)",
    "(УДАЛЯТ)",
    "(Я ПЛАКАЛ)",
    "(МАМА В КАДРЕ)",
    "(ЧАСТЬ 47)",
    "(18+)",
    "feat. DK",
    "feat. NOWKIE",
    "prod. МАМА",
    "VS",
    "!",
    "?",
    "...",
    "№1",
  ],
  titles: {
    "UTG-tTZ8-1o":
      "Мафия в Реальной Жизни! Найди Предателя (Сатир, Коваль, Парадеич, Кореш, Генсуха, Сабина)",
    HdPxmg_Xds4: "Угадай Мем - Получи Деньги! Я Собрал Все Легендарные Мемы!",
    U3ruAbbbvj4:
      "Угадай Настоящего Музыканта! Взрослые Угадывают MADK1D (Сатир, Янчик, Эмир, Сабина, Кокошка, Карен)",
    e4xjMogUUrU:
      "Кто Лучше Сделает Блюдо МИШЛЕН Для ЗНАМЕНИТОСТЕЙ - Получит 500.000 !",
    YqMRXdZBD_I: "Прятки В Огромном Парке Аттракционов !",
    JE1IHuxL08Y:
      "Кто Больше Встретит Знаменитостей в США! (Бустер, Парадеич, Сатир, Кокошка, Кореш)",
    x6bA2BLaf10: "ПРЯТКИ в ОГРОМНОМ Особняке за Миллионы Денег!",
    Fdtbk9zKF4Y: "ПРЯТКИ В АКВАПАРКЕ!",
    y6XCA5Ak2Iw: "ПРЯТКИ НА ОГРОМНОМ КОРАБЛЕ СО СТРИМЕРАМИ!",
    YAM1HR7lWbg: "ПРЯТКИ В ДОМЕ С ПРИВИДЕНИЯМИ!",
    lksm74knEP0:
      "ПРЯТКИ В АКВАПАРКЕ! 24 ЧАСА В ЗАКРЫТОМ АКВАПАРКЕ! (часов 5 там были на самом деле)",
    hD1sGI2LsEQ:
      "ПРЯТКИ В ОГРОМНОМ КРЫТОМ ПАРКЕ АТТРАКЦИОНОВ СО СТРИМЕРАМИ! Остров мечты",
    _nv9i2VIjDw:
      "Проверка Лайфхаков, Экспериментов из Тик Ток, ну и не только... Кореш, Парадеич, ФрамеТамер",
    "nY-4bxMl-4k":
      "ПРОВЕРКА ЛАЙФХАКОВ И МИФОВ! РАЗРУШИТЕЛИ ЛЕГЕНД! Клей момент реально держит? (feat. Кореш, Парадеич)",
    o5m_jYXUxm8: "ПРОВЕРКА ГЛУПЫХ ЛАЙФХАКОВ! МОЖНО ЛИ ПЛАВАТЬ НА АРБУЗАХ?",
    BsI5y59IZKc:
      "ПРОВЕРКА ЛАЙФХАКОВ! БРАСЛЕТ, ДАЮЩИЙ СИЛУ! (feat. Кореш, Парадеич, ФрамеТамер)",
    yPTjpMaFzmA:
      "БЕЗУМНЫЙ ЛАЙФХАК С ЭЛЕКТРИЧЕСТВОМ ИЗ ТИК ТОК! ПРОВЕРКА ЛАЙФХАКОВ! (Кореш, Парадеич, Андрей Из Уфы)",
    eNaiiLY9FVU:
      "БЕЗУМНЫЙ ЛАЙФХАК ДЛЯ ПОХУДЕНИЯ ИЗ ТИК ТОК! ПРОВЕРКА ЛАЙФХАКОВ (feat. Кореш, Парадеич)",
  },
};
const local_f06debfc = 16;
const local_f06debfc_2 = 100;
const local_2cae01a0 = local_842c4337.words;
const local_41369b8a = (arg) => arg.join("./entry-25.js");
const local_29273e59 = (arg) =>
  arg.length <= local_f06debfc &&
  [...local_41369b8a(arg)].length <= local_f06debfc_2;
const local_4108d4a6 = (arg) => arg.trim().split(/\s+/);
const local_9326ccfc = (arg) => Object.hasOwn(local_842c4337.titles, arg);
const local_f06debfc_3 = 6;
const local_f06debfc_4 = 28;
const local_29e32235 = (arg) =>
  [...arg.children].map((arg) => arg.textContent ?? "");
function fn_413e4914(arg) {
  let local = document.createElement("button");
  local.type = "button";
  local.className = "ne-exile-chip";
  local.textContent = arg;
  return local;
}
function fn_20a7f2a8(arg, arg_2) {
  let local = new Map(
    [...arg.children].map((arg) => [arg, arg.getBoundingClientRect()]),
  );
  arg_2();
  for (let local of arg.children) {
    let local = local.get(local);
    let local_2 = local.getBoundingClientRect();
    if (!local || (local.left === local_2.left && local.top === local_2.top)) {
      continue;
    }
    local.animate(
      [
        {
          translate: `${local.left - local_2.left}px ${local.top - local_2.top}px`,
        },
        {
          translate: "0 0",
        },
      ],
      {
        duration: 180,
        easing: "cubic-bezier(0.2, 0, 0, 1)",
      },
    );
  }
}
function fn_fa3d2559(arg, arg_2, arg_3, arg_4) {
  for (let local of arg.children) {
    if (local === arg_2) {
      continue;
    }
    let local = local.getBoundingClientRect();
    if (
      arg_4 < local.top ||
      (arg_4 <= local.bottom && arg_3 < local.left + local.width / 2)
    ) {
      return local;
    }
  }
  return null;
}
function fn_632a1fb0(arg, arg_2, arg_3, arg_4, arg_5) {
  arg_3.replaceChildren(...arg_4.map(fn_413e4914));
  let local = () =>
    void arg_2.animate(
      [
        {
          translate: "0",
        },
        {
          translate: "-4px",
        },
        {
          translate: "4px",
        },
        {
          translate: "0",
        },
      ],
      {
        duration: 220,
      },
    );
  let local_2 = () => arg_5(local_29e32235(arg_2));
  let local_3 = (arg) => local_29273e59([...local_29e32235(arg_2), arg]);
  function fn(arg) {
    if (arg.parentElement === arg_2) {
      fn_20a7f2a8(arg_2, () => arg.remove());
    } else if (local_3(arg.textContent)) {
      fn_20a7f2a8(arg_2, () => arg_2.append(fn_413e4914(arg.textContent)));
    } else {
      return local();
    }
    local_2();
  }
  function fn_2(arg, arg_2) {
    let local = arg.getBoundingClientRect();
    let local_2 = arg.textContent;
    let local_3 = arg.parentElement === arg_2;
    let local_4 = local_29e32235(arg_2);
    let local_5;
    let local_6;
    let local_7 = () => {
      local_5 = local_3 ? arg : fn_413e4914(local_2);
      local_5.dataset.lifted = "";
      local_6 = fn_413e4914(local_2);
      local_6.classList.add("ne-exile-ghost");
      arg.append(local_6);
    };
    let local_8 = (arg) => {
      if (arg.pointerId !== arg_2.pointerId) {
        return;
      }
      let local = arg.clientX - arg_2.clientX;
      let local_2 = arg.clientY - arg_2.clientY;
      if (!local_6 && Math.hypot(local, local_2) < local_f06debfc_3) {
        return;
      }
      if (!local_6) {
        local_7();
      }
      local_6.style.translate = `${local.left + local}px ${local.top + local_2}px`;
      let local_3 = arg_2.getBoundingClientRect();
      let { clientX: local_4, clientY: local_5 } = arg;
      if (!(
        local_4 > local_3.left - local_f06debfc_4 &&
        local_4 < local_3.right + local_f06debfc_4 &&
        local_5 > local_3.top - local_f06debfc_4 &&
        local_5 < local_3.bottom + local_f06debfc_4
      )) {
        if (local_5.isConnected) {
          fn_20a7f2a8(arg_2, () => local_5.remove());
        }
        return;
      }
      if (!local_5.isConnected && !local_3(local_2)) {
        return;
      }
      let local_6 = fn_fa3d2559(arg_2, local_5, local_4, local_5);
      if (!local_5.isConnected || local_5.nextElementSibling !== local_6) {
        fn_20a7f2a8(arg_2, () => arg_2.insertBefore(local_5, local_6));
      }
    };
    let local_9 = (arg) => {
      if (arg.pointerId !== arg_2.pointerId) {
        return;
      }
      removeEventListener("pointermove", local_8);
      removeEventListener("pointerup", local_9);
      removeEventListener("pointercancel", local_9);
      if (!local_6) {
        if (arg.type === "pointerup") {
          fn(arg);
        }
        return;
      }
      local_6.remove();
      delete local_5.dataset.lifted;
      if (arg.type === "pointercancel") {
        arg_2.replaceChildren(...local_4.map(fn_413e4914));
      }
      local_2();
    };
    addEventListener("pointermove", local_8);
    addEventListener("pointerup", local_9);
    addEventListener("pointercancel", local_9);
  }
  for (let local of [arg_2, arg_3]) {
    local.addEventListener("pointerdown", (arg) => {
      let local = arg.target.closest(".ne-exile-chip");
      if (!local || arg.button !== 0 || !arg.isPrimary) {
        return;
      }
      arg.preventDefault();
      fn_2(local, arg);
    });
    local.addEventListener("click", (arg) => {
      let local = arg.target.closest(".ne-exile-chip");
      if (local && arg.detail === 0) {
        fn(local);
      }
    });
  }
  return {
    set(arg) {
      fn_20a7f2a8(arg_2, () => arg_2.replaceChildren(...arg.map(fn_413e4914)));
      local_2();
    },
  };
}
const local_f06debfc_5 = 10000;
function fn_44d4f445(arg, arg_2, arg_3, arg_4, arg_5) {
  let local = local_4108d4a6(arg.original.title);
  let local_2 = arg_2.length ? arg_2 : local;
  let local_3 = local_2;
  let local_4 = document.createElement("div");
  local_4.className = "ne-exile-editor";
  local_4.innerHTML = `
    <img class="ne-exile-preview" alt="">
    <div class="ne-exile-line"></div>
    <div class="ne-exile-tray"></div>
    <div class="ne-exile-actions">
      <b class="ne-exile-clock"></b>
      <button type="button" class="ne-button" data-action="restore"></button>
      <button type="button" class="ne-button" data-variant="primary" data-action="save"></button>
    </div>`;
  let local_5 = (arg) => local_4.querySelector(arg);
  local_5(".ne-exile-preview").src = arg.original.cover;
  let local_6 = local_5('[data-action="save"]');
  let local_7 = local_5('[data-action="restore"]');
  local_6.textContent = arg_4.save;
  local_7.textContent = arg_4.restore;
  let local_8 = (arg) => local_41369b8a(arg) === local_41369b8a(local);
  let local_9 = () => {
    local_7.style.visibility = local_8(local_3) ? "hidden" : "";
    local_6.disabled =
      local_3.length === 0 ||
      local_41369b8a(local_3) === local_41369b8a(local_2);
  };
  let local_10 = local_5(".ne-exile-clock");
  let local_11 = fn_452a37f5({
    label: arg_4.label,
    heading: false,
    content: local_4,
    size: "wide",
    onClose() {
      clearInterval(local_13);
      arg_5.close();
    },
  });
  let local_12 = () => {
    local_10.textContent = fn_19f48dc2(arg_3);
    local_10.toggleAttribute(
      "data-hurry",
      arg_3 - performance.now() <= local_f06debfc_5,
    );
    if (local_e25e696b(arg_3)) {
      local_11.close();
    }
  };
  let local_13 = setInterval(local_12, 250);
  local_12();
  let local_14 = [...new Set([...local_2cae01a0, ...local])];
  let local_15 = fn_632a1fb0(
    local_11.element,
    local_5(".ne-exile-line"),
    local_5(".ne-exile-tray"),
    local_14,
    (arg) => {
      if (local_41369b8a(local_3) !== local_41369b8a(arg)) {
        arg_5.draft(local_8(arg) ? [] : arg);
      }
      local_3 = arg;
      local_9();
    },
  );
  local_15.set(local_3);
  local_7.addEventListener("click", () => local_15.set(local));
  local_6.addEventListener("click", async () => {
    local_6.disabled = true;
    if (await arg_5.save(local_8(local_3) ? [] : local_3)) {
      return local_11.close();
    }
    local_6.textContent = arg_4.failed;
    local_6.disabled = false;
  });
}
const local_99b9de68 = (arg) => new Promise((arg) => setTimeout(arg, arg));
const local_70e2cb1e = matchMedia("(prefers-reduced-motion: reduce)").matches;
const local_f06debfc_6 = 520;
function fn_a83472c7(arg, arg_2) {
  if (local_70e2cb1e) {
    return;
  }
  let local = new IntersectionObserver(
    ([arg]) => {
      if (!arg?.isIntersecting) {
        return;
      }
      local.disconnect();
      fn_5a51c6a3(arg_2);
    },
    {
      threshold: 1,
    },
  );
  local.observe(arg);
}
async function fn_5a51c6a3(arg) {
  await local_99b9de68(700);
  let local = arg.textContent ?? "";
  let [local_2, local_3, ...local_4] = local.split("./entry-25.js");
  if (!local_2 || !local_3) {
    return;
  }
  let local_5 = [local_2, local_3].map((arg) =>
    Object.assign(document.createElement("span"), {
      className: "ne-exile-hint",
      textContent: arg,
    }),
  );
  arg.replaceChildren(
    local_5[0],
    "./entry-25.js",
    local_5[1],
    local_4.length ? ` ${local_4.join("./entry-25.js")}` : "",
  );
  let local_6 = local_5.map((arg) => arg.getBoundingClientRect());
  let local_7 =
    local_6[0].top === local_6[1].top
      ? [local_6[1].right - local_6[0].right, local_6[0].left - local_6[1].left]
      : [];
  if (local_7.length) {
    await Promise.all(
      local_5.map((arg, arg_2) => {
        let local = {
          translate: `${local_7[arg_2]}px 0`,
        };
        return arg.animate(
          [
            {
              translate: "0 0",
            },
            {
              ...local,
              offset: 0.3,
            },
            {
              ...local,
              offset: 0.7,
            },
            {
              translate: "0 0",
            },
          ],
          {
            duration: local_f06debfc_6 * 4,
            easing: "cubic-bezier(0.2, 0, 0, 1)",
          },
        ).finished;
      }),
    );
  }
  if (local_5[0].parentElement === arg) {
    arg.textContent = local;
  }
}
const local_5a24e7b9 = {
  play: "M8 5v14l11-7z",
  pause: "M6 19h4V5H6v14zm8-14v14h4V5h-4z",
  volume:
    "M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z",
  muted:
    "M3 9v6h4l5 5V4L7 9H3zm13.59 3 2.7-2.71-1.41-1.41-2.71 2.7-2.71-2.7-1.41 1.41 2.7 2.71-2.7 2.71 1.41 1.41 2.71-2.7 2.71 2.7 1.41-1.41L16.59 12z",
};
const local_b31a25b9 = (arg) =>
  `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="${arg}"/></svg>`;
function fn_2d21cb35(arg, arg_2, arg_3) {
  let local = document.createElement("div");
  local.className = "ne-exile-player";
  local.setAttribute("role", "region");
  local.setAttribute("aria-label", arg_2.title);
  local.innerHTML = `
    <span class="ne-exile-track"><b></b><span></span></span>
    <button type="button" class="ne-exile-icon-button" data-action="toggle"></button>
    <span class="ne-exile-volume">
      <button type="button" class="ne-exile-icon-button" data-action="mute"></button>
      <input type="range" min="0" max="1" step="0.01">
    </span>
    <span class="ne-exile-progress" aria-hidden="true"><i></i></span>`;
  local.querySelector("b").textContent = arg_2.title;
  local.querySelector(".ne-exile-track span").textContent = arg_2.artist;
  let local_2 = local.querySelector('[data-action="toggle"]');
  let local_3 = local.querySelector(".ne-exile-progress i");
  let local_4 = local.querySelector('[data-action="mute"]');
  let local_5 = local.querySelector(".ne-exile-volume input");
  local_5.setAttribute("aria-label", arg_2.volume);
  let local_6 = local_4.parentElement;
  let local_7 = matchMedia("(hover: none)").matches;
  document.addEventListener("pointerdown", (arg) => {
    if (!local_6.contains(arg.target)) {
      local_6.removeAttribute("data-open");
    }
  });
  local_4.addEventListener("click", () => {
    if (local_7 && !local_6.hasAttribute("data-open")) {
      local_6.setAttribute("data-open", "");
      return;
    }
    arg.muted = !arg.muted;
    if (!arg.muted && arg.volume === 0) {
      arg.volume = 0.5;
    }
  });
  local_5.addEventListener("input", () => {
    arg.volume = Number(local_5.value);
    arg.muted = arg.volume === 0;
  });
  let local_8 = () => {
    let local = arg.muted ? 0 : arg.volume;
    local_5.value = String(local);
    local_5.style.setProperty("--level", `${local * 100}%`);
    local_4.innerHTML = local_b31a25b9(
      local === 0 ? local_5a24e7b9.muted : local_5a24e7b9.volume,
    );
    local_4.setAttribute("aria-label", local === 0 ? arg_2.unmute : arg_2.mute);
  };
  arg.addEventListener("volumechange", local_8);
  local_8();
  local_2.addEventListener("click", arg_3);
  document.body.append(local);
  let local_9 = () => {
    let local = !arg.paused;
    local.toggleAttribute("data-playing", local);
    local_2.innerHTML = local_b31a25b9(
      local ? local_5a24e7b9.pause : local_5a24e7b9.play,
    );
    local_2.setAttribute("aria-label", local ? arg_2.pause : arg_2.play);
  };
  local_9();
  arg.addEventListener("playing", () => {
    local_9();
    local.setAttribute("data-open", "");
  });
  arg.addEventListener("pause", local_9);
  arg.addEventListener("timeupdate", () => {
    local_3.style.transform = `scaleX(${arg.duration ? arg.currentTime / arg.duration : 0})`;
  });
}
const local_02632928 = (arg = 0) => performance.now() + arg;
function fn_107ebe30(arg) {
  let local;
  let local_2 = 5000;
  let local_3 = () => {
    local?.close();
    let local = new EventSource("/_ne/api/remix/stream");
    local = local;
    let local_2 = true;
    local.onopen = () => {
      local_2 = true;
      local_2 = 5000;
    };
    local.onmessage = ({ data: arg }) => {
      let local;
      try {
        local = JSON.parse(arg);
      } catch {
        return;
      }
      let local_2 = Object.fromEntries(
        Object.entries(local.cards).map(
          ([arg, { words: arg_2, state: arg_3, left: arg_4 }]) => [
            arg,
            {
              words: arg_2,
              state: arg_3,
              until: local_02632928(arg_4),
            },
          ],
        ),
      );
      arg(local_2, local_2, local_2 ? local_02632928(local.me) : undefined);
      local_2 = false;
    };
    local.onerror = () => {
      if (local.readyState !== EventSource.CLOSED) {
        return;
      }
      setTimeout(
        () => local === local && !document.hidden && local_3(),
        local_2,
      );
      local_2 = Math.min(local_2 * 2, 60000);
    };
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      return local?.close();
    }
    return local_3();
  });
  if (!document.hidden) {
    local_3();
  }
}
async function fn_2197981c(arg, arg_2) {
  let local = await fetch(`/_ne/api/remix/${arg}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(arg_2),
    keepalive: true,
  });
  let local_2 = await local.json().catch(() => ({}));
  return {
    isDone: local.ok,
    reply: local_2,
  };
}
async function fn_6bcb2404(arg) {
  let { isDone: local, reply: local_2 } = await fn_2197981c("lock", {
    video: arg,
  });
  if (local && local_2.token) {
    return {
      turn: {
        video: arg,
        token: local_2.token,
        until: local_02632928(local_2.left),
      },
    };
  }
  return {
    freeAt: local_2.me ? local_02632928(local_2.me) : undefined,
  };
}
function fn_b7277951({ video: arg, token: arg_2 }) {
  let local;
  let local_2 = [];
  let local_3 = -300;
  let local_4 = () => {
    local = undefined;
    local_3 = performance.now();
    fn_2197981c("draft", {
      video: arg,
      token: arg_2,
      words: local_2,
    }).catch(() => {});
  };
  return {
    send(arg) {
      local_2 = arg;
      local ??= setTimeout(
        local_4,
        Math.max(0, local_3 + 300 - performance.now()),
      );
    },
    stop: () => clearTimeout(local),
  };
}
async function fn_819ff535(arg, { video: arg_2, token: arg_3 }, arg_4) {
  let { isDone: local, reply: local_2 } = await fn_2197981c(arg, {
    video: arg_2,
    token: arg_3,
    words: arg_4,
  });
  return {
    isDone: local,
    freeAt: local_02632928(local_2.left ?? local_2.me),
  };
}
const local_d692256c = (arg, arg_2) => fn_819ff535("save", arg, arg_2);
const local_d6fe17d0 = (arg) => fn_819ff535("release", arg, []);
const local_f06debfc_7 = 360;
const local_1dc1217a = (arg) => {
  if (arg instanceof HTMLImageElement) {
    return arg.src;
  }
  return arg.poster;
};
function fn_6de9678d(arg, arg_2) {
  if (arg instanceof HTMLVideoElement) {
    arg.poster = arg_2.cover;
    return;
  }
  if (arg_2.srcset) {
    arg.srcset = arg_2.srcset;
  } else {
    arg.removeAttribute("srcset");
  }
  arg.src = arg_2.cover;
}
async function fn_aef25e36(arg, arg_2) {
  let local = new Image();
  local.src = arg_2.cover;
  await local.decode();
  if (arg instanceof HTMLImageElement) {
    local.className = arg.className;
  }
  local.classList.add("ne-exile-next");
  arg.after(local);
  await local.animate(
    [
      {
        opacity: 0,
      },
      {
        opacity: 1,
      },
    ],
    {
      duration: local_f06debfc_7,
      easing: "ease-out",
    },
  ).finished;
  fn_6de9678d(arg, arg_2);
  if (arg instanceof HTMLImageElement) {
    await arg.decode().catch(() => {});
  } else {
    await new Promise((arg) => setTimeout(arg, 100));
  }
  local.remove();
}
function fn_50b9acb6(arg) {
  arg.animate(
    [
      {
        opacity: 0.4,
        transform: "translateY(2px)",
      },
      {
        opacity: 1,
        transform: "none",
      },
    ],
    {
      duration: 240,
      easing: "ease-out",
    },
  );
}
function fn_798ac2d6(arg, arg_2, arg_3) {
  let local = arg.querySelector("span") ?? arg;
  let local_2 = arg.closest("[title]");
  let local_3 = {
    title: local.textContent ?? "",
    cover: local_1dc1217a(arg_2),
    srcset: arg_2.getAttribute("srcset"),
  };
  let local_4 = local_3;
  let local_5 = Promise.resolve();
  return {
    original: local_3,
    card: arg_3,
    title: local,
    picture: arg_2,
    show(arg) {
      if (arg.title !== local_4.title) {
        local.textContent = arg.title;
        if (local_2) {
          local_2.title = arg.title;
        }
        fn_50b9acb6(arg);
      }
      let local = arg.cover !== local_4.cover;
      local_4 = arg;
      if (local) {
        local_5 = local_5
          .then(() => {
            if (local_4 === arg) {
              return fn_aef25e36(arg_2, arg);
            }
          })
          .catch(() => {});
      }
    },
  };
}
function fn_1d9fee16() {
  let local = fn_3bd921b7().map((arg) =>
    fn_798ac2d6(arg.title, arg.thumbnail, arg),
  );
  let local_2 = document.querySelector(
    "ytd-channel-video-player-renderer video",
  );
  let local_3 = document.querySelector(
    "ytd-channel-video-player-renderer #title a",
  );
  if (local_2 && local_3) {
    local.push(fn_798ac2d6(local_3, local_2));
  }
  for (let local of document.querySelectorAll("ytm-shorts-lockup-view-model")) {
    let local = local.querySelector("h3 a");
    let local_2 = local.querySelector("yt-thumbnail-view-model img");
    if (local && local_2) {
      local.push(fn_798ac2d6(local, local_2));
    }
  }
  return local;
}
function fn_e302a6a2(arg) {
  let local = arg.querySelector("img");
  local.parentElement.classList.add("ne-exile-vinyl");
  let local_2 = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let local_3 = local.animate(
    [
      {
        rotate: "0deg",
      },
      {
        rotate: "360deg",
      },
    ],
    {
      duration: 2400,
      iterations: Infinity,
    },
  );
  local_3.pause();
  let local_4 = 0;
  let local_5 = 0;
  function fn(arg) {
    cancelAnimationFrame(local_5);
    let local = local_4;
    let local_2 = performance.now();
    let local_3 = (arg) => {
      let local = Math.min(1, (arg - local_2) / 900);
      local_4 = local + (arg - local) * (1 - (1 - local) ** 3);
      local_3.playbackRate = Math.max(local_4, 0.0001);
      if (local < 1) {
        local_5 = requestAnimationFrame(local_3);
      } else if (arg === 0) {
        local_3.pause();
      }
    };
    if (arg > 0) {
      local_3.play();
    }
    local_5 = requestAnimationFrame(local_3);
  }
  return (arg) => {
    if (!local_2) {
      fn(arg ? 1 : 0);
    }
  };
}
const local_231edf53 = {
  saved: "Теперь так у всех",
  dissTitle:
    "nowkie - Дисс на Эксайла (feat. DK, Palmdropov, prod by retroyse)",
  edit: "Изменить название",
  editor: {
    label: "Название",
    save: "Сохранить",
    failed: "Не вышло, ещё раз",
    restore: "Вернуть как было",
  },
  player: {
    title: "Дисс на Эксайла",
    artist: "nowkie feat. DK, Palmdropov",
    play: "Включить дисс",
    pause: "Пауза",
    mute: "Отключить звук",
    unmute: "Включить звук",
    volume: "Громкость",
  },
};
const local_b6ac17ff = "./assets/diss.jpg";
const local_dcb987ac = ["pointerdown", "keydown", "touchend"];
const local_f06debfc_8 = 30;
const local_f06debfc_9 = 250;
const local_f06debfc_10 = 35;
const local_ce9f9c1f = fn_1d9fee16();
const local_0f018a95 = [];
let local_603ced16 = {};
let local_9b12006c = false;
let local_9b12006c_2 = false;
let local_f06debfc_11 = 0;
const local_890144c6 = (arg) =>
  (arg.card && local_603ced16[arg.card.id]?.words) ?? [];
function fn_a81bf68a(arg) {
  if (local_9b12006c) {
    return {
      title: local_231edf53.dissTitle,
      cover: local_b6ac17ff,
    };
  }
  let local = local_890144c6(arg);
  if (local.length) {
    return {
      ...arg.original,
      title: local_41369b8a(local),
    };
  }
  return arg.original;
}
const local_89f43653 = () => local_0f018a95.forEach((arg) => arg());
const local_59fe3e7e = () =>
  local_ce9f9c1f.forEach((arg) => arg.show(fn_a81bf68a(arg)));
const local_9efa15d3 = () =>
  local_ce9f9c1f.forEach((arg, arg_2) =>
    setTimeout(() => arg.show(fn_a81bf68a(arg)), arg_2 * local_f06debfc_10),
  );
function fn_b095065a() {
  fn_107ebe30((arg, arg_2, arg_3) => {
    local_603ced16 = arg_2
      ? arg
      : {
          ...local_603ced16,
          ...arg,
        };
    if (arg_3 !== undefined) {
      local_f06debfc_11 = arg_3;
    }
    local_89f43653();
    if (!local_9b12006c) {
      local_59fe3e7e();
    }
  });
}
function fn_d65115c5(arg, arg_2) {
  let local = fn_b7277951(arg_2);
  let local_2 = () => void local_d6fe17d0(arg_2).catch(() => {});
  let local_3 = false;
  window.addEventListener("pagehide", local_2, {
    once: true,
  });
  fn_44d4f445(arg, local_890144c6(arg), arg_2.until, local_231edf53.editor, {
    draft: local.send,
    async save(arg) {
      local.stop();
      let local = await local_d692256c(arg_2, arg).catch(() => {});
      if (!local?.isDone) {
        return false;
      }
      local_3 = true;
      local_f06debfc_11 = local.freeAt;
      fn_02908f21(local_231edf53.saved);
      return true;
    },
    close() {
      local.stop();
      window.removeEventListener("pagehide", local_2);
      if (!local_3) {
        local_d6fe17d0(arg_2).then(
          (arg) => (local_f06debfc_11 = arg.freeAt),
          () => {},
        );
      }
    },
  });
}
async function fn_f92e3da3(arg, arg_2, arg_3) {
  if (local_9b12006c_2) {
    return;
  }
  let local = local_603ced16[arg_2];
  if (
    !local_e25e696b(local_f06debfc_11) ||
    (local?.state && !local_e25e696b(local.until))
  ) {
    return arg_3();
  }
  local_9b12006c_2 = true;
  try {
    let { turn: local, freeAt: local_2 } = await fn_6bcb2404(arg_2);
    if (local_2 !== undefined) {
      local_f06debfc_11 = local_2;
    }
    if (local) {
      fn_d65115c5(arg, local);
    } else {
      arg_3();
    }
  } catch {
    arg_3();
  } finally {
    local_9b12006c_2 = false;
    local_89f43653();
  }
}
function fn_78cb6c10(arg) {
  let { card: local } = arg;
  if (!local || !local_9326ccfc(local.id)) {
    return;
  }
  local.title.classList.add("ne-exile-title");
  local.thumbnailLink.classList.add("ne-exile-thumbnail");
  local.thumbnailLink.removeAttribute("aria-hidden");
  local.thumbnailLink.tabIndex = 0;
  local.thumbnailLink.setAttribute("aria-label", local_231edf53.edit);
  let local_2 = fn_88a65670(local.thumbnailLink);
  local_0f018a95.push(() =>
    local_2.show(local_603ced16[local.id], local_f06debfc_11),
  );
  for (let local of [local.title, local.thumbnailLink]) {
    local.addEventListener("click", (arg) => {
      arg.preventDefault();
      if (!local_9b12006c) {
        fn_f92e3da3(arg, local.id, local_2.refuse);
      }
    });
  }
}
function fn_d35d2527() {
  let local = local_ce9f9c1f.find(({ card: arg }) => {
    let local = arg?.title.getBoundingClientRect();
    return (
      local && local.width > 0 && local.left >= 0 && local.right <= innerWidth
    );
  });
  if (local?.card) {
    fn_a83472c7(local.card.title, local.title);
  }
}
function fn_91798756(arg, arg_2) {
  let local = false;
  let local_2 = (arg) => {
    if (local_9b12006c === arg) {
      return;
    }
    local_9b12006c = arg;
    document.documentElement.toggleAttribute("data-ne-exile-taken", arg);
    local_9efa15d3();
  };
  arg.addEventListener("playing", () => local_2(!local));
  arg.addEventListener("pause", () => local_2(false));
  arg.addEventListener("timeupdate", () => {
    if (local || arg_2() || arg.currentTime < local_f06debfc_8) {
      return;
    }
    local = true;
    local_2(false);
    fn_31ee8fe6();
    setTimeout(fn_d35d2527, 1500);
  });
}
function fn_ed06ccf0() {
  let local = fn_6ac04ecc();
  let local_2 = fn_8d30595f();
  let local_3 = local_2 && fn_e302a6a2(local_2);
  local.addEventListener("playing", () => local_3?.(true));
  local.addEventListener("pause", () => local_3?.(false));
  let local_4 = false;
  fn_91798756(local, () => local_4);
  let local_5 = false;
  let local_6 = (arg) => {
    if (!local.paused && !local_4) {
      return;
    }
    if (arg.target?.closest?.(".ne-exile-volume")) {
      return;
    }
    if (arg.type === "pointerdown") {
      local_5 = true;
      document.addEventListener("click", () => (local_5 = false), {
        once: true,
      });
    }
    if (local_4) {
      local.muted = false;
      local.currentTime = 0;
    }
    local.play().then(local_7, local_8);
  };
  let local_7 = () => {
    local_4 = false;
    for (let local of local_dcb987ac) {
      document.removeEventListener(local, local_6, true);
    }
  };
  let local_8 = () => {
    local_4 = true;
    local.muted = true;
    local.play().catch(() => {});
  };
  local.addEventListener("volumechange", () => {
    if (local_4 && !local.muted) {
      local_7();
    }
  });
  for (let local of local_dcb987ac) {
    document.addEventListener(local, local_6, {
      capture: true,
      passive: true,
    });
  }
  fn_c53905fb().then((arg) => {
    if (arg) {
      return local.play().then(local_7, local_8);
    }
    return local_8();
  });
  let local_9 = () => {
    if (!local_5) {
      fn_17382a10(local);
    }
  };
  fn_2d21cb35(local, local_231edf53.player, local_9);
  local_2?.classList.add("ne-exile-avatar");
  local_2?.addEventListener("click", local_9);
}
local_ce9f9c1f.forEach(fn_78cb6c10);
fn_ed06ccf0();
new Image().src = local_b6ac17ff;
local_89f43653();
setInterval(local_89f43653, local_f06debfc_9);
fn_b095065a();
addEventListener("pageshow", (arg) => arg.persisted && location.reload());
