import {
  b as imported,
  symbol_020 as imported_2,
  symbol_001 as imported_3,
  symbol_002 as imported_4,
  symbol_041 as imported_5,
  symbol_035 as imported_6,
  symbol_042 as imported_7,
  symbol_031 as imported_8,
  symbol_037 as imported_9,
  symbol_044 as imported_10,
  symbol_021 as imported_11,
} from "./anniversary-app.js";
import {
  symbol_019 as imported_12,
  symbol_007 as imported_13,
  symbol_001 as imported_14,
  symbol_005 as imported_15,
} from "./werewolf.js";
import { r as imported_16, symbol_004 as imported_17 } from "./contracts.js";
import {
  symbol_001 as imported_18,
  r as imported_19,
} from "./events-module.js";
import {
  symbol_004 as imported_20,
  symbol_005 as imported_21,
  symbol_015 as imported_22,
  symbol_002 as imported_23,
  symbol_016 as imported_24,
  symbol_003 as imported_25,
  symbol_014 as imported_26,
  symbol_006 as imported_27,
} from "./assets.js";
import {
  symbol_003 as imported_28,
  symbol_002 as imported_29,
  symbol_006 as imported_30,
} from "./chunk-3d909e8e2e2e.js";
import { symbol_001 as imported_31 } from "./store.js";
function fn_91cb9f29({ image: arg, onCall: arg_2 }) {
  return imported(imported_2, {
    children: [
      imported("div", {
        className: imported_12.moonlight,
        "aria-hidden": "true",
      }),
      imported("button", {
        type: "button",
        className: imported_12.moon,
        style: {
          backgroundImage: `url(${arg})`,
        },
        "aria-label": "Луна",
        onClick: (arg) => {
          const local = arg.currentTarget;
          for (const local of local.getAnimations()) {
            local.cancel();
          }
          if (!imported_16()) {
            local.animate(
              [
                {
                  rotate: "0deg",
                },
                {
                  rotate: "-12deg",
                },
                {
                  rotate: "9deg",
                },
                {
                  rotate: "0deg",
                },
              ],
              {
                duration: 450,
              },
            );
          }
          arg_2();
        },
      }),
    ],
  });
}
const local_30acc5f3 = "yr26_NtkmgGED";
const local_2c391b44 = "yr26_7-4-r9So";
const local_cc4deb47 = "yr26_rDZ26rhi";
const local_0242e9ed = "yr26_srZ05PZH";
const local_370a1a37 = "yr26_eeHwCodA";
const local_a85abe71 = {
  webs: local_30acc5f3,
  corner: local_2c391b44,
  topRight: local_cc4deb47,
  bottomLeft: local_0242e9ed,
  moonlight: local_370a1a37,
};
function fn_614cc172({ image: arg }) {
  return imported("div", {
    className: local_a85abe71.webs,
    "aria-hidden": "true",
    children: [
      imported("div", {
        className: local_a85abe71.moonlight,
        children: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((arg) =>
          imported(
            "i",
            {
              style: {
                "--i": arg,
              },
            },
            arg,
          ),
        ),
      }),
      imported("img", {
        className: `${local_a85abe71.corner} ${local_a85abe71.topRight}`,
        src: arg,
        alt: "",
      }),
      imported("img", {
        className: `${local_a85abe71.corner} ${local_a85abe71.bottomLeft}`,
        src: arg,
        alt: "",
      }),
    ],
  });
}
const local_a8d1846a = "yr26_WcSc-deH";
const local_06e9164e = "yr26_itupDU8y";
const local_9bc26cf1 = "yr26_Uh0TfmEt";
const local_3a84a6ec = "yr26_F3NWdo58";
const local_1f735dd5 = "yr26_EuAjlJKy";
const local_231d50a0 = "yr26_yXKb30BP";
const local_edc0448f = {
  stack: local_a8d1846a,
  toast: local_06e9164e,
  body: local_9bc26cf1,
  actions: local_3a84a6ec,
  secondary: local_1f735dd5,
  close: local_231d50a0,
};
function fn_83f1acfa({ list: arg, className: arg_2 = "", onHold: arg_3 }) {
  if (arg.length) {
    return imported_3(
      imported("div", {
        className: `${local_edc0448f.stack} ${arg_2}`,
        children: arg.map((arg) =>
          imported(
            "div",
            {
              className: local_edc0448f.toast,
              role: "status",
              onPointerEnter: arg_3 && (() => arg_3(arg.id, true)),
              onPointerLeave: arg_3 && (() => arg_3(arg.id, false)),
              children: [
                arg.img &&
                  imported("img", {
                    src: arg.img,
                    alt: "",
                  }),
                imported("div", {
                  className: local_edc0448f.body,
                  children: [
                    imported("b", {
                      children: arg.title,
                    }),
                    arg.sub &&
                      imported("span", {
                        children: arg.sub,
                      }),
                    !!arg.actions?.length &&
                      imported("div", {
                        className: local_edc0448f.actions,
                        children: arg.actions.map((arg, arg_2) =>
                          imported(
                            "button",
                            {
                              type: "button",
                              className: arg_2 ? local_edc0448f.secondary : "",
                              onClick: () => {
                                imported_13(arg.id);
                                arg.run();
                              },
                              children: arg.label,
                            },
                            arg.label,
                          ),
                        ),
                      }),
                  ],
                }),
                !!arg.actions?.length &&
                  imported("button", {
                    type: "button",
                    className: local_edc0448f.close,
                    "aria-label": "Закрыть",
                    onClick: () => {
                      imported_13(arg.id);
                      arg.onClose?.();
                    },
                    children: "×",
                  }),
              ],
            },
            arg.id,
          ),
        ),
      }),
      document.body,
    );
  }
  return null;
}
function fn_04894990({ prefix: arg = "hw" }) {
  return imported("svg", {
    width: "0",
    height: "0",
    style: {
      position: "absolute",
    },
    "aria-hidden": "true",
    children: [
      imported("filter", {
        id: `${arg}-wobble`,
        children: [
          imported("feTurbulence", {
            type: "fractalNoise",
            baseFrequency: "0.01 0.05",
            numOctaves: 1,
            seed: 3,
          }),
          imported("feDisplacementMap", {
            in: "SourceGraphic",
            scale: 2.5,
          }),
        ],
      }),
      imported("filter", {
        id: `${arg}-wobble2`,
        children: [
          imported("feTurbulence", {
            type: "fractalNoise",
            baseFrequency: "0.012 0.06",
            numOctaves: 1,
            seed: 5,
          }),
          imported("feDisplacementMap", {
            in: "SourceGraphic",
            scale: 3,
          }),
        ],
      }),
      imported("filter", {
        id: `${arg}-wobble3`,
        children: [
          imported("feTurbulence", {
            type: "fractalNoise",
            baseFrequency: "0.016 0.08",
            numOctaves: 2,
            seed: 9,
          }),
          imported("feDisplacementMap", {
            in: "SourceGraphic",
            scale: 4,
          }),
        ],
      }),
    ],
  });
}
function fn_3bc02848() {
  const [local, local_2] = imported_8(0);
  const [local_3, local_4] = imported_8("new");
  imported_6(() => {
    if (local_3 !== "visible") {
      return;
    }
    const local = window.setTimeout(() => local_4("seen"), 4800);
    return () => clearTimeout(local);
  }, [local_3]);
  const local_5 = imported_9();
  const local_6 = imported(fn_91cb9f29, {
    image: imported_19("../assets/moon.webp"),
    onCall: () => local_2((arg) => arg + 1),
  });
  return imported(imported_2, {
    children: [
      local_5 &&
        imported("span", {
          className: imported_18.moonDock,
          children: local_6,
        }),
      imported_3(
        imported(imported_2, {
          children: [
            imported(fn_04894990, {
              prefix: "recap-hw",
            }),
            imported(fn_614cc172, {
              image: imported_19("../assets/web-corner.webp"),
            }),
            !local_5 && local_6,
            imported("div", {
              onTouchEnd: (arg) => {
                if (arg.cancelable) {
                  arg.preventDefault();
                }
              },
              children: imported(imported_14, {
                moon: true,
                batCall: local,
                onReplayCatch: () =>
                  local_4((arg) => {
                    if (arg === "new") {
                      return "visible";
                    }
                    return arg;
                  }),
              }),
            }),
            local_3 === "visible" &&
              imported(fn_83f1acfa, {
                className: imported_18.batNotice,
                list: [
                  {
                    id: 0,
                    ...imported_15,
                    img: imported_19("../assets/bat.webp"),
                  },
                ],
              }),
          ],
        }),
        document.body,
      ),
    ],
  });
}
function fn_f9db91cf({ tour: arg, onReturn: arg_2 }) {
  const local = imported_4(null);
  const { addToast: local_2, removeToast: local_3 } = imported_5();
  imported_6(() => {
    if (arg.theme !== "alice") {
      return;
    }
    const local = local_2({
      notificationType: "bell",
      message: "Прозвенел школьный звонок!",
      autoDismissMs: 5500,
    });
    return () => local_3(local);
  }, [arg, local_2, local_3]);
  imported_7(() => {
    if (arg.theme !== "halloween") {
      return;
    }
    const local = window.scrollY;
    const local_2 = requestAnimationFrame(() => {
      const local = local.current;
      const local_2 = local
        ?.closest("[data-recap-tour]")
        ?.querySelector('[data-recap-row="halloween"] [data-haunt-bar] button');
      if (!local || !local_2 || window.scrollY !== local) {
        return;
      }
      const local_3 = local_2.getBoundingClientRect();
      const local_4 = local.getBoundingClientRect();
      if (
        local_3.top < local_4.bottom &&
        local_3.bottom > local_4.top &&
        local_3.right > local_4.left &&
        local_3.left < local_4.right
      ) {
        window.scrollBy({
          top: Math.ceil(local_3.bottom - local_4.top) + 12,
          behavior: "instant",
        });
      }
    });
    return () => cancelAnimationFrame(local_2);
  }, [arg]);
  imported_7(() => {
    local.current?.focus({
      preventScroll: true,
    });
    const local = (arg) => {
      if (
        arg.key === "Escape" &&
        !document.querySelector('[aria-modal="true"]')
      ) {
        arg.preventDefault();
        arg_2();
      }
    };
    document.addEventListener("keydown", local);
    return () => document.removeEventListener("keydown", local);
  }, [arg_2]);
  return imported(imported_2, {
    children: imported("div", {
      className: imported_18.returnPanel,
      children: [
        arg.theme === "halloween" && imported(fn_3bc02848, {}),
        imported("button", {
          ref: local,
          className: imported_18.returnButton,
          type: "button",
          onClick: arg_2,
          children: [
            imported("span", {
              "aria-hidden": "true",
              children: "‹",
            }),
            " Вернуться в итоги",
          ],
        }),
      ],
    }),
  });
}
const local_723d2efb = {
  held: false,
  helper: false,
};
const local_d73ab038 = {
  userId: "anniversary-helper",
  username: null,
  displayName: "Помощник",
  avatar: "🎃",
};
const local_e38643e1 = {
  kind: "ordinary",
};
function fn_6222128e({ tour: arg, post: arg_2, edge: arg_3 }) {
  const local = imported_10();
  const [local_2, local_3] = imported_8(
    () => arg.ghostHolds.get(arg_2.id) ?? local_723d2efb,
  );
  const [local_4] = imported_8(() => new Date(imported_24()).toISOString());
  function fn(arg) {
    const local = arg.ghostHolds.get(arg_2.id) ?? local_723d2efb;
    if (local[arg]) {
      return;
    }
    const local_2 = {
      ...local,
      [arg]: true,
    };
    if (local_2.held && local_2.helper) {
      local_2.endedAt = imported_24();
    }
    arg.ghostHolds.set(arg_2.id, local_2);
    local_3(local_2);
  }
  const local_5 = [];
  if (local_2.held) {
    local_5.push({
      userId: local?.id ?? "anniversary-visitor",
      username: null,
      displayName: local?.displayName || "Ты",
      avatar: local?.avatar ?? null,
    });
  }
  if (local_2.helper) {
    local_5.push(local_d73ab038);
  }
  const local_6 = {
    id: `anniversary-${arg_2.id}`,
    spawnedAt: local_4,
    takenAt: local_4,
    stage: "calm",
    threshold: 2,
    edge: arg_3,
    mist: "cloud",
    holders: local_5,
    heldByMe: local_2.held,
    weakness: 0,
    ...(local_2.endedAt
      ? imported_22("exorcised", local_5, local_2.endedAt)
      : {}),
  };
  return imported(imported_23, {
    postId: arg_2.id,
    authorUsername: arg_2.author.username ?? arg_2.author.id,
    possession: local_6,
    replay: {
      hold: () => fn("held"),
      callFriends: () => fn("helper"),
      helper: local_2.helper,
    },
  });
}
function fn_8cb472e3(arg, arg_2, arg_3) {
  if (arg_3 % 2) {
    return local_e38643e1;
  }
  if (arg_3 % 4 === 2) {
    return {
      kind: "night",
      badge: imported(imported_17.Provider, {
        value: imported_19,
        children: imported(imported_21, {
          wolf: {
            night: true,
          },
          own: false,
          flipped: false,
        }),
      }),
      overlay: imported(imported_17.Provider, {
        value: imported_19,
        children: imported(imported_20, {
          postId: `anniversary-${arg_2.id}`,
          night: true,
        }),
      }),
    };
  }
  return {
    kind: "ghost",
    overlay: imported(imported_17.Provider, {
      value: imported_19,
      children: imported(
        fn_6222128e,
        {
          tour: arg,
          post: arg_2,
          edge: arg_3 % 8 === 0 ? "right" : "left",
        },
        arg_2.id,
      ),
    }),
  };
}
const local_e87672bc = [
  "ботан",
  "ржавый",
  "очкарик",
  "душнила",
  "любимчик",
  "краш",
  "тюбик",
  "сигма",
  "суетолог",
  "чёлкарь",
  "нефор",
  "шептун",
  "усатый",
  "длинный",
  "сонный",
  "староста",
  "спортсмен",
  "дрыщ",
  "гном",
  "лысый",
  "шпала",
  "циркуль",
  "буфет",
  "физик",
  "математик",
  "мажор",
  "актёр",
  "актриса",
  "амбал",
  "музыкант",
  "жадина",
  "бошка",
  "умник",
  "профессор",
  "сын маминой подруги",
  "сын директора",
  "энциклопедия",
  "четырёхглазый",
  "калькулятор",
  "ашка",
  "подик",
  "тихоня",
  "картавый",
  "шепелявый",
  "Космос",
  "Пчела",
  "Белый",
  "Фил",
  "адидас",
  "турбо",
  "зима",
  "маратик",
  "жёлтый",
  "зелёный",
  "младший",
  "старший",
  "старый",
  "малой",
  "чушпан",
  "сквозняк",
  "портфель",
  "галстук",
  "пиджак",
  "рубашка",
  "пельмень",
  "батон",
  "пончик",
  "модник",
];
function fn_64214ca9(arg, arg_2) {
  let local = arg_2 ^ 2166136261;
  for (let local = 0; local < arg.length; local++) {
    local = Math.imul(local ^ arg.charCodeAt(local), 16777619);
  }
  return local >>> 0;
}
function fn_7135343c(arg, arg_2) {
  const local = fn_64214ca9(arg, arg_2) % local_e87672bc.length;
  return {
    id: `school_nickname_${String(local + 1).padStart(3, "0")}`,
    label: local_e87672bc[local],
    styleKey: "school_gold",
    eventId: "year-recap-alice",
    expiresAt: "",
    stateVersion: 0,
  };
}
const local_64ed3987 = {
  щас: ["сейчас"],
  спс: ["спасибо"],
  пж: ["пожалуйста"],
  ваще: ["вообще"],
  канешно: ["конечно"],
  кароче: ["короче"],
  незнаю: ["не знаю"],
  вобщем: ["в общем"],
  пожалуста: ["пожалуйста"],
  спосибо: ["спасибо"],
  извените: ["извините"],
  превет: ["привет"],
  прийдёт: ["придёт"],
  прийдет: ["придет"],
  севодня: ["сегодня"],
  сегодя: ["сегодня"],
  сегодняя: ["сегодня"],
  очен: ["очень"],
  оченьь: ["очень"],
  очинь: ["очень"],
  прив: ["привет"],
  пасиба: ["спасибо"],
  пажалуйста: ["пожалуйста"],
  хочю: ["хочу"],
  жыть: ["жить"],
  сдесь: ["здесь"],
  вообщем: ["в общем"],
  всмысле: ["в смысле"],
  поидее: ["по идее"],
  потомучто: ["потому что"],
  опаздал: ["опоздал"],
  щетаю: ["считаю"],
  thier: ["their"],
  teh: ["the"],
  recieve: ["receive"],
  becuase: ["because"],
  wierd: ["weird"],
};
const local_ec87b7b0 = {
  привет: ["здравствуй", "приветик"],
  ребята: ["друзья"],
  test: ["Тест"],
  hello: ["Привет"],
};
const local_03582270 = new Set([
  "link",
  "mention",
  "hashtag",
  "spoiler",
  "monospace",
  "code",
  "quote",
  "strike",
]);
const local_e5eb7afa = (arg, arg_2) =>
  arg.start < arg_2.end && arg_2.start < arg.end;
function fn_3dd61e0b(arg, arg_2) {
  if (arg_2 === arg_2.toLocaleUpperCase("ru")) {
    return arg.toLocaleUpperCase("ru");
  }
  if (arg_2[0] === arg_2[0].toLocaleUpperCase("ru")) {
    return arg[0].toLocaleUpperCase("ru") + arg.slice(1);
  }
  return arg;
}
function fn_3d84c76b(arg, arg_2, arg_3) {
  const local = arg.slice(0, 1200);
  const local_2 = arg_2
    .filter((arg) => local_03582270.has(arg.type))
    .map((arg) => ({
      start: arg.offset,
      end: arg.offset + arg.length,
    }));
  for (const local of local.matchAll(
    /(?:https?:\/\/|www\.)[^\s<>]+|[\p{L}\p{N}._%+-]+@[\p{L}\p{N}.-]+\.[\p{L}]{2,}|[@#][\p{L}\p{N}_-]+/giu,
  )) {
    local_2.push({
      start: local.index,
      end: local.index + local[0].length,
    });
  }
  const local_3 = [];
  const local_4 = [];
  let local_5 = "";
  const local_6 = new Set();
  for (const local of local.matchAll(
    /[\p{L}\p{N}_]+(?:[-’'][\p{L}\p{N}_]+)*/gu,
  )) {
    const local = local[0];
    const local_2 = local.toLocaleLowerCase("ru");
    const local_3 = {
      start: local.index,
      end: local.index + local.length,
      text: local,
    };
    const local_4 = local_5;
    local_5 = local_2;
    if (
      local_2.some((arg) => local_e5eb7afa(local_3, arg)) ||
      (local_3.end === local.length && local.length < arg.length)
    ) {
      continue;
    }
    let local_5 = Object.hasOwn(local_64ed3987, local_2)
      ? local_64ed3987[local_2]
      : undefined;
    if (
      !local_5 &&
      Object.hasOwn(local_ec87b7b0, local_2) &&
      ((local_2 !== "test" && local_2 !== "hello") ||
        arg
          .trim()
          .replace(/[.!?]+$/u, "")
          .toLowerCase() === local_2)
    ) {
      local_5 = local_ec87b7b0[local_2];
    }
    if (local_2 === "здоровье" && local_4 === "как") {
      local_5 = ["самочувствие"];
    }
    if (local_2 === "нового" && local_4 === "что") {
      local_5 = ["интересного"];
    }
    if (local_2 === "дела" && local_4 === "как") {
      local_5 = ["успехи"];
    }
    if (
      local_2 === "type" &&
      /^\s+your\s+text\s+here\b/i.test(
        local.slice(local_3.end, local_3.end + 28),
      )
    ) {
      local_5 = ["write"];
    }
    if (local_5) {
      const local =
        fn_64214ca9(local_2, arg_3 + local_3.start) % local_5.length;
      local_3.push({
        ...local_3,
        replacement: fn_3dd61e0b(local_5[local], local),
      });
    }
    if (
      (local_4 === local_2 && local_2.length >= 2) ||
      /^(?:кстати|собственно|значится|короче)$/u.test(local_2) ||
      (local_2 === "ну" &&
        (local_3.start === 0 ||
          /[.!?]\s*$/u.test(
            local.slice(Math.max(0, local_3.start - 6), local_3.start),
          ))) ||
      (local_2 === "вот" && (local_4 === "ну" || local_6.has(local_2)))
    ) {
      local_4.push(local_3);
    }
    local_6.add(local_2);
  }
  function fn(arg) {
    return (
      (arg.start < 115 ? 0 : arg.start < 280 ? 1 : 2) +
      fn_64214ca9(String(arg.start), arg_3) / 4294967296
    );
  }
  const local_7 = [];
  for (const local of local_3.sort((arg, arg_2) => fn(arg) - fn(arg_2))) {
    if (
      !local_7.some((arg) => Math.abs(arg.start - local.start) < 26) &&
      (local_7.push({
        id: `replay-pen-${local.start}`,
        start: local.start,
        end: local.end,
        replacement: local.replacement,
      }),
      local_7.length === 2)
    ) {
      break;
    }
  }
  const local_8 = local_4
    .filter((arg) => !local_7.some((arg) => local_e5eb7afa(arg, arg)))
    .sort((arg, arg_2) => fn(arg) - fn(arg_2))
    .slice(0, 2);
  return {
    corrections: local_7,
    marks: local_8.map((arg) => ({
      id: `replay-stroke-${arg_3}-${arg.start}`,
      start: arg.start,
      end: arg.end,
    })),
  };
}
function fn_7a6e1fb9(arg, arg_2) {
  const local = [0, 0];
  arg.slice(0, 8).forEach((arg, arg_2) => {
    const { marks: local, corrections: local_2 } = fn_3d84c76b(
      (arg.text ?? "").slice(0, 250),
      arg.spans ?? [],
      arg_2,
    );
    const local_3 = arg.attachments.some((arg) => arg.type === "poll");
    local[arg_2 % 2] +=
      ((local.length ? 2 : 0) + (local_2.length ? 4 : 0) + (local_3 ? 1 : 0)) /
      (1 + arg_2);
  });
  if (local[1] > local[0]) {
    return 1;
  }
  return 0;
}
const local_0f018a95 = [];
function fn_4a0ae038({
  text: arg,
  spans: arg_2 = local_0f018a95,
  seed: arg_3,
  revealed: arg_4,
}) {
  const local = imported_4(null);
  const [, local_2] = imported_8(0);
  const { corrections: local_3, marks: local_4 } = imported_11(
    () => fn_3d84c76b(arg, arg_2, arg_3),
    [arg, arg_2, arg_3],
  );
  const local_5 = (arg, arg_2) => {
    arg.preventDefault();
    arg.stopPropagation();
    if (arg_4.has(arg_2)) {
      arg_4.delete(arg_2);
    } else {
      arg_4.add(arg_2);
    }
    local_2((arg) => arg + 1);
  };
  return imported("span", {
    className: `${imported_26.textLayer} ${imported_18.notebookText}`,
    "data-replay-text": true,
    "data-short": arg.length <= 32 || undefined,
    "data-has-red-pen": local_3.length > 0 || undefined,
    children: [
      imported("span", {
        ref: local,
        "data-corrector-text": true,
        children: imported(imported_28, {
          text: arg,
          spans: arg_2,
          correctorMarks: local_4,
          renderCorrectorMark: (arg, arg_2, arg_3, arg_4) => {
            const local = arg_4.has(arg);
            return imported(
              "span",
              {
                role: "button",
                tabIndex: 0,
                className:
                  imported_18.paperStroke +
                  (local ? "" : ` ${imported_30.corrector}`),
                "data-ink": "tape",
                "data-corrector-variant": arg_3,
                "aria-pressed": local,
                "aria-label": local
                  ? `Снова замазать: ${arg_2}`
                  : "Показать замазанное слово",
                style: local
                  ? undefined
                  : {
                      backgroundImage: `url("${imported_29[arg_3]}")`,
                    },
                onMouseDown: (arg) => arg.stopPropagation(),
                onClick: (arg) => local_5(arg, arg),
                onKeyDown: (arg) => {
                  if (arg.key === "Enter" || arg.key === "./tour-ui.js") {
                    local_5(arg, arg);
                  }
                },
                children: imported("span", {
                  "aria-hidden": !local,
                  children: arg_2,
                }),
              },
              arg_4,
            );
          },
        }),
      }),
      local_3.length > 0 &&
        imported(imported_25, {
          root: local,
          corrections: local_3,
        }),
    ],
  });
}
function fn_1004e275(arg, arg_2) {
  const local = fn_64214ca9(arg_2, arg.seed);
  return {
    seed: local,
    paper: local % 2 ? "grid" : "ruled",
    Text: fn_4a0ae038,
    revealed: arg.revealed,
  };
}
function fn_ef1fb205() {
  if (
    document.hidden ||
    imported_31.getState().settings?.soundEnabled === false
  ) {
    return;
  }
  const local = new Audio(imported_27);
  local.volume = 0.65;
  let local_2 = false;
  let local_3 = 0;
  const local_4 = () => {
    window.removeEventListener("pointerdown", local_7);
    window.removeEventListener("keydown", local_7);
    window.clearTimeout(local_3);
  };
  const local_5 = () => {
    if (!local_2) {
      local_2 = true;
      local_4();
      document.removeEventListener("visibilitychange", local_6);
      local.removeEventListener("ended", local_5);
      local.pause();
    }
  };
  const local_6 = () => {
    if (document.hidden) {
      local_5();
    }
  };
  const local_7 = () => {
    local_4();
    if (
      !local_2 &&
      !document.hidden &&
      imported_31.getState().settings?.soundEnabled !== false
    ) {
      local.play().catch(local_5);
    }
  };
  document.addEventListener("visibilitychange", local_6);
  local.addEventListener("ended", local_5);
  local.play().catch((arg) => {
    if (!local_2) {
      if (!(arg instanceof DOMException) || arg.name !== "NotAllowedError") {
        local_5();
        return;
      }
      window.addEventListener("pointerdown", local_7, {
        once: true,
      });
      window.addEventListener("keydown", local_7, {
        once: true,
      });
      local_3 = window.setTimeout(local_5, 4000);
    }
  });
  return local_5;
}
const symbol_001 = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      TourLayer: fn_f9db91cf,
      alicePostReplay: fn_1004e275,
      halloweenPostReplay: fn_8cb472e3,
      notebookParity: fn_7a6e1fb9,
      playSchoolBell: fn_ef1fb205,
      schoolNickname: fn_7135343c,
    },
    Symbol.toStringTag,
    {
      value: "Module",
    },
  ),
);
export { symbol_001 };
