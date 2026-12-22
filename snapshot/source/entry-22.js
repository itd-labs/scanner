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
const local_70e2cb1e = matchMedia("(prefers-reduced-motion: reduce)").matches;
const local_5a0c9e4f = new Intl.PluralRules("ru");
const local_31ac27a0 = (arg, arg_2) =>
  `${arg} ${arg_2[local_5a0c9e4f.select(arg)] ?? arg_2.many}`;
function fn_ee2a7135(arg) {
  let local = Math.floor(arg / 3600);
  let local_2 = Math.floor((arg % 3600) / 60);
  let local_3 = arg % 60;
  let local_4 = (arg) => String(arg).padStart(2, "0");
  let local_5 = [
    local &&
      local_31ac27a0(local, {
        one: "час",
        few: "часа",
        many: "часов",
      }),
    local_2 &&
      local_31ac27a0(local_2, {
        one: "минута",
        few: "минуты",
        many: "минут",
      }),
    local_3 &&
      local_31ac27a0(local_3, {
        one: "секунда",
        few: "секунды",
        many: "секунд",
      }),
  ].filter(Boolean);
  return {
    badge: local
      ? `${local}:${local_4(local_2)}:${local_4(local_3)}`
      : `${local_2}:${local_4(local_3)}`,
    label: local_5.join("./entry-22.js"),
  };
}
function fn_e36cfc8d(arg, arg_2) {
  let local = fn_ee2a7135(arg_2.seconds);
  let local_2 = arg.querySelector("a.ytLockupMetadataViewModelTitle");
  let local_3 = arg.querySelector("a.ytLockupViewModelContentImage img");
  let local_4 = arg.querySelector("badge-shape");
  let local_5 = arg.querySelectorAll(
    ".ytContentMetadataViewModelMetadataRow:last-child .ytContentMetadataViewModelMetadataText",
  );
  for (let local of arg.querySelectorAll('a[href*="watch?v="]')) {
    local.href = arg_2.href;
  }
  local_2?.closest("h3")?.setAttribute("title", arg_2.title);
  local_2?.setAttribute("aria-label", `${arg_2.title} ${local.label}`);
  let local_6 = local_2?.querySelector("span");
  if (local_6) {
    local_6.textContent = arg_2.title;
  }
  if (local_3) {
    local_3.removeAttribute("srcset");
    local_3.src = arg_2.thumbnail;
  }
  local_4?.setAttribute("aria-label", local.label);
  let local_7 = local_4?.querySelector(".ytBadgeShapeText");
  if (local_7) {
    local_7.textContent = local.badge;
  }
  let [local_8, local_9] = [...local_5].slice(-2);
  if (local_8) {
    local_8.textContent = arg_2.views.text;
    local_8.setAttribute("aria-label", arg_2.views.label);
  }
  if (local_9) {
    local_9.textContent = arg_2.date;
    local_9.setAttribute("aria-label", arg_2.date);
  }
}
function fn_ce83af35() {
  let local = [
    ...document.querySelectorAll("yt-page-header-renderer span"),
  ].find(
    (arg) =>
      arg.childElementCount === 0 && /^\d+ видео$/.test(arg.textContent ?? ""),
  );
  if (!local) {
    return;
  }
  local.textContent = `${Number.parseInt(local.textContent, 10) + 1} видео`;
  if (local_70e2cb1e) {
    return;
  }
  local.animate(
    [
      {
        opacity: 0.4,
        translate: "0 3px",
      },
      {
        opacity: 1,
        translate: "0 0",
      },
    ],
    {
      duration: 160,
      easing: "ease-out",
    },
  );
}
function fn_6cbce308() {
  let local = document.querySelector("ytd-rich-grid-renderer #contents");
  let local_2 = local?.querySelector(
    ":scope > ytd-rich-item-renderer:not([data-ne-ad]):has(yt-lockup-view-model)",
  );
  if (!local || !local_2) {
    return null;
  }
  let local_3 = local_2.cloneNode(true);
  let local_4 = () => [
    ...local.querySelectorAll(":scope > ytd-rich-item-renderer"),
  ];
  return {
    async publish(arg, { dropLast: arg_2 = false } = {}) {
      let local = new Image();
      local.src = arg.thumbnail;
      await local.decode().catch(() => {});
      let local_2 = local_3.cloneNode(true);
      let local_3 = local_2.querySelector("yt-lockup-view-model");
      fn_e36cfc8d(local_3, arg);
      let local_4 = local_4().map((arg) =>
        arg.hasAttribute("is-in-first-column"),
      );
      let local_5 = new Map(
        local_4().map((arg) => [arg, arg.getBoundingClientRect()]),
      );
      local
        .querySelector(":scope > ytd-rich-item-renderer:not([data-ne-ad])")
        ?.before(local_2);
      if (arg_2) {
        local_4().at(-1)?.remove();
      }
      local_4().forEach((arg, arg_2) =>
        arg.toggleAttribute("is-in-first-column", local_4[arg_2] ?? false),
      );
      fn_ce83af35();
      if (!local_70e2cb1e) {
        local_2.animate(
          [
            {
              opacity: 0,
              transform: "scale(0.97)",
            },
            {
              opacity: 1,
              transform: "none",
            },
          ],
          {
            duration: 520,
            easing: "cubic-bezier(0.2, 0, 0, 1)",
          },
        );
        for (let [local, local_2] of local_5) {
          if (!local.isConnected) {
            continue;
          }
          let local = local.getBoundingClientRect();
          if (local_2.left === local.left && local_2.top === local.top) {
            continue;
          }
          if (
            Math.abs(local_2.top - local.top) > 1 &&
            Math.abs(local_2.left - local.left) > 1
          ) {
            local.animate(
              [
                {
                  opacity: 0,
                },
                {
                  opacity: 1,
                },
              ],
              {
                duration: 520,
                easing: "cubic-bezier(0.2, 0, 0, 1)",
              },
            );
            continue;
          }
          local.animate(
            [
              {
                transform: `translate(${local_2.left - local.left}px, ${local_2.top - local.top}px)`,
              },
              {
                transform: "none",
              },
            ],
            {
              duration: 520,
              easing: "cubic-bezier(0.2, 0, 0, 1)",
            },
          );
        }
      }
      return local_3;
    },
  };
}
function fn_31ee8fe6() {
  window.dispatchEvent(new CustomEvent("ne:yatz"));
}
const local_39432dff = [
  {
    id: "gCXmp2HEAcI",
    channel: "nowkie",
    title: "Я сделал СВОЙ МЕССЕНДЖЕР, чтобы проверить что будет (реально)",
    duration: 1482,
  },
  {
    id: "XwAnAtRs0pc",
    channel: "nowkie",
    title: "ОВЕРДОЗ — 1 СЕРИЯ (пилот нашего мульта)",
    duration: 536,
  },
  {
    id: "uw5XstQDLbQ",
    channel: "nowkie",
    title: "Я создал свой собственный МУЛЬТФИЛЬМ (реально)",
    duration: 2565,
  },
  {
    id: "qe7ClbknRk4",
    channel: "nowkie",
    title: "самый обычный влог из Японии)))",
    duration: 2616,
  },
  {
    id: "_QlRFhczyys",
    channel: "nowkie",
    title: "ПЕЧЕНЬКО ШОУ #2 🍪 Аслан Шукаша, Новки, Крис",
    duration: 4103,
  },
  {
    id: "RNttSQoaIZQ",
    channel: "nowkie",
    title: "Я спрятался НА СТРИМАХ у Популярных СТРИМЕРОВ",
    duration: 2064,
  },
  {
    id: "UTG-tTZ8-1o",
    channel: "ExileShow",
    title:
      "Мафия в Реальной Жизни! Найди Предателя (Сатир, Коваль, Парадеич, Кореш, Генсуха, Сабина)",
    duration: 5915,
  },
  {
    id: "HdPxmg_Xds4",
    channel: "ExileShow",
    title: "Угадай Мем - Получи Деньги! Я Собрал Все Легендарные Мемы!",
    duration: 5150,
  },
  {
    id: "U3ruAbbbvj4",
    channel: "ExileShow",
    title:
      "Угадай Настоящего Музыканта! Взрослые Угадывают MADK1D (Сатир, Янчик, Эмир, Сабина, Кокошка, Карен)",
    duration: 8134,
  },
  {
    id: "e4xjMogUUrU",
    channel: "ExileShow",
    title:
      "Кто Лучше Сделает Блюдо МИШЛЕН Для ЗНАМЕНИТОСТЕЙ - Получит 500.000 !",
    duration: 7593,
  },
  {
    id: "YqMRXdZBD_I",
    channel: "ExileShow",
    title: "Прятки В Огромном Парке Аттракционов !",
    duration: 6664,
  },
  {
    id: "JE1IHuxL08Y",
    channel: "ExileShow",
    title:
      "Кто Больше Встретит Знаменитостей в США! (Бустер, Парадеич, Сатир, Кокошка, Кореш)",
    duration: 8884,
  },
  {
    id: "ryjBDG2RnTg",
    channel: "A4",
    title:
      "Построили 3 СЕКРЕТНЫЕ КОМНАТЫ, Чтобы Следить за БОМБАРДИРО КРОКОДИЛО !",
    duration: 1606,
  },
  {
    id: "iiftQSWUdXo",
    channel: "A4",
    title: "Украли у БАЛЕРИНЫ КАПУЧИНО !",
    duration: 1923,
  },
  {
    id: "UxnhAdUKark",
    channel: "A4",
    title: "Экстремальный КАМУФЛЯЖ за $1 vs $100,000 !",
    duration: 3718,
  },
  {
    id: "BMOIP0uwzyY",
    channel: "A4",
    title: "Побег из Самой ОХРАНЯЕМОЙ КАРТОННОЙ ТЮРЬМЫ !",
    duration: 1278,
  },
  {
    id: "qkhb2i1JWUw",
    channel: "TheBrianMaps",
    title: "На этой заправке происходит что-то ЖУТКОЕ... | Gas Station Case",
    duration: 4857,
  },
  {
    id: "CNaBg3vMVp4",
    channel: "TheBrianMaps",
    title: "Я нашёл РЕЦЕПТ, который лучше не готовить одному..",
    duration: 1738,
  },
  {
    id: "T9qG5qdci_E",
    channel: "TheBrianMaps",
    title: "Я ПЕРЕЕЗЖАЮ! (в этот раз всё серьёзно)",
    duration: 1692,
  },
  {
    id: "M8SJwgsdGTQ",
    channel: "TheBrianMaps",
    title: "В этой фотостудии ОЧЕНЬ СТРАННЫЕ КЛИЕНТЫ | Photomaly",
    duration: 3323,
  },
  {
    id: "ekzhFl6LmBo",
    channel: "TheBrianMaps",
    title: "Я отдал СВОЙ РОЛИК 3 монтажёрам..",
    duration: 1975,
  },
  {
    id: "dPhP61TR8QQ",
    channel: "TheBrianMaps",
    title: "САМЫЕ МРАЧНЫЕ ТАЙНЫ ВИДЕОИГР",
    duration: 3829,
  },
  {
    id: "Rl3ME2-L9NI",
    channel: "sndk",
    title: "ВСЕ СОСУТ",
    duration: 763,
  },
  {
    id: "m-KON0NBBSc",
    channel: "sndk",
    title: "ХРОНИКИ ЭНЕРГОСОВ | Как весь мир подсел на энергетики",
    duration: 789,
  },
  {
    id: "56ixrGXIB2I",
    channel: "sndk",
    title: "100 лет ОБМАНА. История СНИКЕРСА",
    duration: 810,
  },
  {
    id: "XpF180RvFeU",
    channel: "sndk",
    title: "Мы нашли на помойке НЕЗНАЙКУ и потерянные мультфильмы",
    duration: 1026,
  },
  {
    id: "J51C4MmNujY",
    channel: "sndk",
    title: "ЦИРКОВОЙ ПЕРЕДОЗ | Кривые игры по Удивительному цифровому цирку",
    duration: 623,
  },
  {
    id: "z2TKCw-o_ds",
    channel: "sndk",
    title: "Иран сделал ЭТО из Губки Боба",
    duration: 727,
  },
  {
    id: "P77Bc73hIBo",
    channel: "DK",
    title: "DK - Bedlam (Альбом, 2026)",
    duration: 1371,
  },
  {
    id: "NHMuHfrUoj0",
    channel: "DK",
    title: "DK - Ночь (Клип, 2024)",
    duration: 131,
  },
  {
    id: "1V5i1_lht8E",
    channel: "DK",
    title: "DK x BRIANMAPS - Не сей любовь (Клип, 2024)",
    duration: 127,
  },
  {
    id: "bN8MdS4ZGbQ",
    channel: "DK",
    title: "Клипы, которые НИКОГДА не выйдут: ПОД ЛУНОЙ",
    duration: 694,
  },
  {
    id: "KFSVTQWYpBI",
    channel: "DK",
    title: "Написали ТРЕК на ЯХТЕ с BUSTER и TENDERLYBAE (prod. by DK)",
    duration: 1222,
  },
  {
    id: "P_66OlhXB2w",
    channel: "DK",
    title: "Купил все кроссовки Ефремова и сжег (Брак, Ложь, Грязный Хайп)",
    duration: 3792,
  },
];
const local_1a05777a = (arg) => Math.floor((arg - 54000000) / 86400000);
const local_4f8defce = (arg) => arg * 86400000 + 54000000;
const local_5a0c9e4f_2 = new Intl.PluralRules("ru");
const local_dbafda21 = (arg, arg_2, arg_3, arg_4) =>
  `${arg} ${
    {
      one: arg_2,
      few: arg_3,
    }[local_5a0c9e4f_2.select(arg)] ?? arg_4
  }`;
function fn_31c7b048(arg, arg_2) {
  let local = arg_2 - local_4f8defce(arg);
  if (local < 60000) {
    return "только что";
  }
  if (local < 3600000) {
    return `${local_dbafda21(Math.floor(local / 60000), "минуту", "минуты", "минут")} назад`;
  }
  if (local < 86400000) {
    return `${local_dbafda21(Math.floor(local / 3600000), "час", "часа", "часов")} назад`;
  }
  let local_2 = Math.floor(local / 86400000);
  if (local_2 < 7) {
    return `${local_dbafda21(local_2, "день", "дня", "дней")} назад`;
  }
  return `${local_dbafda21(Math.floor(local_2 / 7), "неделю", "недели", "недель")} назад`;
}
function fn_873cfde2(arg) {
  let local = Math.max(0, Math.ceil(arg / 1000));
  let local_2 = (arg) => String(arg).padStart(2, "0");
  return `${local_2(Math.floor(local / 3600))}:${local_2(Math.floor(local / 60) % 60)}:${local_2(local % 60)}`;
}
function fn_a733a0aa(arg) {
  let local = [...Map.groupBy(arg, (arg) => arg.channel).values()];
  let local_2 = Math.max(...local.map((arg) => arg.length));
  return Array.from(
    {
      length: local_2,
    },
    (arg, arg_2) => local.map((arg) => arg[arg_2]),
  )
    .flat()
    .filter((arg) => arg !== undefined);
}
async function fn_aaa40649() {
  let local = performance.now();
  let local_2 = await fetch("./assets/pool.json", {
    method: "HEAD",
    cache: "no-store",
  }).catch(() => {});
  let local_3 = Date.parse(local_2?.headers.get("date") ?? "");
  let local_4 = Number.isNaN(local_3)
    ? Date.now()
    : local_3 + (performance.now() - local) / 2;
  let local_5 = performance.now();
  return () => local_4 + performance.now() - local_5;
}
const local_f06debfc = 900;
const local_f06debfc_2 = 8;
const local_ede3d19c = [
  "Видео ещё обрабатывается. Третью минуту",
  "Это видео {channel}. Данкар просто выложил его первым",
  "Данкар забыл нажать «Опубликовать»",
  "Ролик пока доступен только Данкару",
  "Сначала досмотри вчерашнее",
  "{channel} уже в курсе. Наверное",
];
function fn_95f272b4(arg) {
  let local = 0;
  for (let local of arg) {
    local = (local * 31 + local.charCodeAt(0)) >>> 0;
  }
  return local;
}
function fn_9d0a46c3(arg) {
  let local = 5 + (fn_95f272b4(arg.id) % 10);
  return {
    text: `${local} тыс.`,
    label: `${local} тысяч просмотров`,
  };
}
let local_f06debfc_3 = 0;
let local_9b12006c = false;
function fn_0be5baea(arg, arg_2) {
  let local = arg.querySelector("yt-thumbnail-view-model");
  let local_2 = (arg) => {
    if (
      arg.target instanceof Element &&
      arg.target.closest(".ytLockupMetadataViewModelMenuButton")
    ) {
      return;
    }
    arg.preventDefault();
    arg.stopPropagation();
    if (arg.type !== "click" || arg.hasAttribute("data-processing")) {
      return;
    }
    arg.setAttribute("data-processing", "");
    let local = document.createElement("span");
    local.className = "ne-dankar-processing";
    local?.append(local);
    setTimeout(() => {
      local.animate(
        {
          opacity: 0,
        },
        {
          duration: 100,
          easing: "ease-out",
        },
      ).onfinish = () => local.remove();
      arg.removeAttribute("data-processing");
      fn_02908f21(
        local_ede3d19c[local_f06debfc_3++ % local_ede3d19c.length].replace(
          "{channel}",
          arg_2.channel,
        ),
      );
      if (!local_9b12006c) {
        local_9b12006c = true;
        fn_31ee8fe6();
      }
    }, local_f06debfc);
  };
  arg.addEventListener("click", local_2, true);
  arg.addEventListener("auxclick", local_2, true);
}
const local_d95e5548 = fn_a733a0aa(local_39432dff);
const local_ab665e55 = (arg) => local_d95e5548[arg % local_d95e5548.length];
const local_730e8f03 = (arg) => `/events/dankar-daily/thumbs/${arg.id}.jpg`;
const local_924e1d6d = (arg) => arg.closest("ytd-rich-item-renderer");
async function fn_3e2de16a(arg) {
  let local = new Image();
  local.src = local_730e8f03(arg);
  await local.decode().catch(() => {});
}
function fn_79f09960(arg, arg_2) {
  let local = local_ab665e55(arg);
  return {
    title: local.title,
    seconds: local.duration,
    thumbnail: local_730e8f03(local),
    href: `https://www.youtube.com/watch?v=${local.id}`,
    views: fn_9d0a46c3(local),
    date: fn_31c7b048(arg, arg_2),
  };
}
function fn_b23425ab(arg, arg_2) {
  let local = local_ab665e55(arg_2);
  let local_2 = arg.cloneNode(true);
  local_2
    .querySelector("yt-lockup-view-model")
    .classList.add("ne-dankar-premiere");
  for (let local of local_2.querySelectorAll('a[href*="watch?v="]')) {
    local.href = `https://www.youtube.com/watch?v=${local.id}`;
  }
  local_2.querySelector("h3").title = local.title;
  let local_3 = local_2.querySelector("a.ytLockupMetadataViewModelTitle");
  local_3.setAttribute("aria-label", local.title);
  local_3.querySelector("span").textContent = local.title;
  local_2.querySelector("a.ytLockupViewModelContentImage img").src =
    local_730e8f03(local);
  let local_4 = local_2.querySelector("badge-shape");
  local_4.setAttribute("aria-label", "Премьера");
  local_4.querySelector(".ytBadgeShapeText").textContent = "Премьера";
  let local_5 = local_2.querySelector(
    ".ytContentMetadataViewModelMetadataRow:last-child",
  );
  let local_6 = local_5
    .querySelector(".ytContentMetadataViewModelMetadataText")
    .cloneNode();
  let local_7 = new Date(local_4f8defce(arg_2)).toLocaleString("ru", {
    dateStyle: "short",
    timeStyle: "short",
  });
  local_6.textContent = `Премьера состоится ${local_7}`;
  local_6.removeAttribute("aria-label");
  local_5.replaceChildren(local_6);
  let local_8 = document.createElement("span");
  local_8.className = "ne-dankar-timer";
  let local_9 = document.createElement("span");
  local_9.className = "ne-dankar-timer-label";
  local_9.textContent = "Новое видео выложится через:";
  let local_10 = document.createElement("span");
  local_8.append(local_9, local_10);
  local_2.querySelector("yt-thumbnail-view-model").append(local_8);
  fn_0be5baea(local_2.querySelector("yt-lockup-view-model"), local);
  return {
    item: local_2,
    timer: local_10,
  };
}
function fn_c89691d9(arg) {
  let local = () => [
    ...arg.querySelectorAll(":scope > ytd-rich-item-renderer"),
  ];
  let local_2 = local().map((arg) => arg.hasAttribute("is-in-first-column"));
  return () =>
    local().forEach((arg, arg_2) =>
      arg.toggleAttribute("is-in-first-column", local_2[arg_2] ?? false),
    );
}
async function fn_f25ff834() {
  let local = fn_6cbce308();
  let local_2 = document.querySelector("ytd-rich-grid-renderer #contents");
  if (!local || !local_2) {
    return;
  }
  let local_3 = fn_c89691d9(local_2);
  let local_4 = new Map();
  let local_5 = await fn_aaa40649();
  let local_6 = local_1a05777a(local_5());
  let local_7 = Array.from(
    {
      length: local_f06debfc_2,
    },
    (arg, arg_2) => local_6 - local_f06debfc_2 + 1 + arg_2,
  );
  await Promise.all(
    [...local_7, local_6 + 1].map((arg) => fn_3e2de16a(local_ab665e55(arg))),
  );
  let local_8 = async (
    arg,
    { dropLast: arg_2 } = {
      dropLast: true,
    },
  ) => {
    let local = await local.publish(fn_79f09960(arg, local_5()), {
      dropLast: arg_2,
    });
    local.classList.add("ne-dankar-card");
    fn_0be5baea(local, local_ab665e55(arg));
    let local_2 = [
      ...local.querySelectorAll(".ytContentMetadataViewModelMetadataText"),
    ].at(-1);
    if (local_2) {
      local_4.set(local_2, arg);
    }
    return local;
  };
  let local_9 = (arg) => {
    let local = local_924e1d6d(arg);
    let local_2 = fn_b23425ab(local, local_6 + 1);
    local.before(local_2.item);
    local_2
      .querySelector(":scope > ytd-rich-item-renderer:last-of-type")
      ?.remove();
    local_3();
    return local_2;
  };
  let local_10;
  for (let local of local_7) {
    local_10 = await local_8(local);
    for (let local of local_2.getAnimations({
      subtree: true,
    })) {
      local.finish();
    }
  }
  let local_11 = local_9(local_10);
  let local_12 = async () => {
    let local = local_5();
    let local_2 = local_4f8defce(local_6 + 1) - local;
    local_11.timer.textContent = fn_873cfde2(local_2);
    if (local_2 <= 0) {
      local_6 = local_1a05777a(local);
      await fn_3e2de16a(local_ab665e55(local_6 + 1));
      let local = await local_8(local_6, {
        dropLast: false,
      });
      local_11.item.replaceWith(local_924e1d6d(local));
      local_11 = local_9(local);
      local_11.timer.textContent = fn_873cfde2(
        local_4f8defce(local_6 + 1) - local_5(),
      );
    }
    for (let [local, local_2] of local_4) {
      let local = fn_31c7b048(local_2, local_5());
      if (local.textContent !== local) {
        local.textContent = local;
      }
    }
    setTimeout(local_12, 1000 - (local_5() % 1000));
  };
  local_12();
  document.addEventListener("visibilitychange", async () => {
    if (document.visibilityState === "visible") {
      local_5 = await fn_aaa40649();
    }
  });
}
fn_f25ff834();
