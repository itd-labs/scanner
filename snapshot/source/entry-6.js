import {
  symbol_001 as imported,
  symbol_007 as imported_2,
  symbol_008 as imported_3,
} from "./shared/chunk-d7f8aba36fe5.js";
let local_657db3b7;
let local_657db3b7_2;
let local_657db3b7_3;
const local_88a307b5 = (arg, arg_2) => {
  for (var [local, local_2, local_3] of local_657db3b7 || []) {
    var local_4 = globalThis;
    var local_5 = local_4.document;
    var local_6;
    var local_7;
    var local_8;
    var local_9;
    var local_10;
    for (var local_11 = [arg]; (local_7 = local_11.pop());) {
      if (!local_657db3b7_2[local_7] && (local_8 = local_2[local_7])) {
        local_657db3b7_2[local_7] = 1;
        for (local_9 = 1; local_9 < local_8.length; local_9++) {
          local_11.push(local_3[local_8[local_9]]);
        }
        if (!arg_2 && local_7 !== arg && (local_6 = local_5 && local_5.head)) {
          if (local_657db3b7_3 === undefined) {
            local_657db3b7_3 =
              ((local_9 = local_5.querySelector("meta[property=csp-nonce]")) &&
                (local_9.nonce || local_9.getAttribute("nonce"))) ||
              "";
          }
          local_10 = local_5.createElement("link");
          local_10.rel = "modulepreload";
          local_10.crossOrigin = "";
          if (local_657db3b7_3) {
            local_10.nonce = local_657db3b7_3;
          }
          local_10.href = new local_4.URL(local_8[0], local);
          local_6.appendChild(local_10);
        }
      }
    }
  }
};
const local_45f79ee1 = (arg, arg_2, arg_3, arg_4) => {
  var local = {};
  for (var local_2 = 0; local_2 < arg_2.length; local_2++) {
    local[arg_2[local_2]] = arg_3[local_2];
  }
  (local_657db3b7 ||= []).push([arg, local, arg_2]);
  local_657db3b7_2 ||= {};
  local_88a307b5(arg_2[arg_4], 1);
};
local_45f79ee1(
  import.meta.url,
  ["5fw2dsf2", "9kyayx6h", "p7bya4yk"],
  [
    ["./shared/event-2.js", 2],
    ["./shared/chunk-67483ad54232.js", 2],
    ["./shared/chunk-d7f8aba36fe5.js"],
  ],
  0,
);
function fn_05bff507(arg, arg_2) {
  let local = `ne:${arg}`;
  let local_2 = arg_2;
  try {
    let local = JSON.parse(localStorage.getItem(local) ?? "null");
    if (local && typeof local === "object") {
      local_2 = local;
    }
  } catch {}
  return {
    get value() {
      return local_2;
    },
    set value(arg) {
      local_2 = arg;
    },
    save() {
      try {
        localStorage.setItem(local, JSON.stringify(local_2));
      } catch {}
    },
  };
}
const local_62faa018 =
  location.hostname.includes("twitch") || location.hostname === "localhost"
    ? "twitch"
    : "youtube";
document.documentElement.dataset.neSite = local_62faa018;
const local_41c79988 =
  '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="m12.71 12 8.15 8.15-.71.71L12 12.71l-8.15 8.15-.71-.71L11.29 12 3.15 3.85l.71-.71L12 11.29l8.15-8.15.71.71L12.71 12z"/></svg>';
const local_cfa7b6d7 = {
  game: "Размер",
  close: "Закрыть",
};
function fn_50d8c26a(arg) {
  let local = imported_2("button", "ne-dialog-close ne-es-close");
  local.type = "button";
  local.setAttribute("aria-label", local_cfa7b6d7.close);
  local.innerHTML = local_41c79988;
  local.addEventListener("click", arg);
  return local;
}
function fn_e984ec52(arg, arg_2) {
  let local = imported_2("section", "ne-es-invite");
  local.setAttribute("role", "dialog");
  local.setAttribute("aria-label", local_cfa7b6d7.game);
  let local_2 = imported_2("header", "ne-es-invite-head");
  local_2.append(
    imported_2("h2", "ne-es-invite-title", local_cfa7b6d7.game),
    fn_50d8c26a(() => local_4(false)),
  );
  local.append(local_2);
  let local_3 = false;
  let local_4 = (arg) => {
    if (arg && !local_3) {
      local.append(arg());
      local_3 = true;
    }
    local.toggleAttribute("data-closed", !arg);
    local.inert = !arg;
    arg_2(arg);
  };
  local_4(false);
  return {
    node: local,
    setOpen: local_4,
    isOpen: () => !local.hasAttribute("data-closed"),
  };
}
const local_5cf55037 = {
  title: "Мангал",
  ready: "Готово",
  record: "Рекорд",
  note: {
    raw: "Сырой, не в счёт",
    golden: "Недожарен, не в счёт",
    done: "Засчитан",
    burnt: "Сгорел, не в счёт",
  },
};
const local_70e2cb1e = matchMedia("(prefers-reduced-motion: reduce)").matches;
function fn_cf69433d(arg) {
  let local = imported_2("section", "ne-es-grill");
  local.setAttribute("aria-label", local_5cf55037.title);
  let local_2 = imported_2("div", "ne-es-stage");
  let local_3 = imported_2("div", "ne-es-score");
  let local_4 = (arg, arg_2) => {
    let local = imported_2("div", `ne-es-stat ne-es-stat-${arg_2}`);
    let local_2 = imported_2("b", "ne-es-stat-value", "0");
    local.append(local_2, imported_2("span", "ne-es-stat-name", arg));
    local_3.append(local);
    return local_2;
  };
  let local_5 = local_4(local_5cf55037.ready, "ready");
  let local_6 = local_4(local_5cf55037.record, "record");
  let local_7 = imported_2("p", "ne-es-note");
  local_7.setAttribute("aria-live", "polite");
  let local_8 = imported_2("div", "ne-es-hud");
  local_8.append(local_3, local_7);
  local.append(local_2, local_8, fn_50d8c26a(arg));
  let local_9 = fn_05bff507("evelone-shashlik", {
    record: 0,
  });
  let local_10 = 0;
  let local_11 = (arg, arg_2) => {
    let local = arg_2 > Number(arg.textContent);
    arg.textContent = String(arg_2);
    if (local && !local_70e2cb1e) {
      arg.animate(
        [
          {
            transform: "translateY(8px) scale(0.9)",
            opacity: 0,
          },
          {
            transform: "translateY(-2px) scale(1.12)",
            opacity: 1,
            offset: 0.55,
          },
          {
            transform: "none",
          },
        ],
        {
          duration: 480,
          easing: "cubic-bezier(0.2, 0, 0, 1)",
        },
      );
    }
  };
  let local_12 = () => {
    local_11(local_5, local_10);
    local_11(local_6, Math.max(Number(local_9.value.record) || 0, local_10));
  };
  local_12();
  let local_13 = 0;
  let local_14 = (arg) => {
    local_7.textContent = local_5cf55037.note[arg];
    local_7.dataset.stage = arg;
    local_7.dataset.shown = "";
    clearTimeout(local_13);
    local_13 = window.setTimeout(() => delete local_7.dataset.shown, 2600);
    if (arg !== "done") {
      return;
    }
    local_10 += 1;
    if (local_10 > (Number(local_9.value.record) || 0)) {
      local_9.value = {
        record: local_10,
      };
      local_9.save();
    }
    local_12();
  };
  let local_15;
  let local_16 = false;
  let local_17 = false;
  let local_18 = async () => {
    local_16 = true;
    let { createScene: local } = await (local_88a307b5("9kyayx6h"),
    import("./shared/chunk-67483ad54232.js"));
    local_15 = await local(local_2, local_14);
    local.dataset.ready = "";
    local_15.setRunning(local_17);
  };
  return {
    node: local,
    setRunning(arg) {
      local_17 = arg;
      if (local_15) {
        local_15.setRunning(arg);
      } else if (arg && !local_16) {
        local_18().catch(() => {
          local_16 = false;
          arg();
        });
      }
    },
  };
}
const local_b3bb93be = "./assets/grill-icon.webp";
const local_86348570 = "./assets/nose.webp";
const local_40329ded = [
  {
    id: "barrel",
    name: "бочка",
    measured: "в длину",
    isTall: false,
    metres: 0.9,
    cap: 0.4,
  },
  {
    id: "bath",
    name: "ванна",
    measured: "в длину",
    isTall: false,
    metres: 1.7,
    cap: 0.3,
  },
  {
    id: "fridge",
    name: "холодильник",
    measured: "в высоту",
    isTall: true,
    metres: 1.8,
    cap: 0.2,
  },
  {
    id: "car",
    name: "«Жигули»",
    measured: "в длину",
    isTall: false,
    metres: 4.1,
    cap: 0.1,
  },
  {
    id: "moon",
    name: "Луна",
    measured: "в поперечнике",
    isTall: false,
    metres: 3474000,
    cap: 0.01,
  },
];
const local_2cae01a0 = local_40329ded.length;
const local_f06debfc = 200;
const local_f06debfc_2 = 0.06;
const local_f06debfc_3 = 0.1;
function fn_94d3be3c(arg, arg_2) {
  return (
    Math.round(Math.min(Math.max(arg, 0.1), Math.max(arg_2, 0.1)) * 100) / 100
  );
}
function fn_31f12a0c(arg, arg_2, arg_3, arg_4) {
  let local = Math.min(arg, arg_2 * 0.6, arg_3 / (arg_4 * 1.5));
  return Number(local.toPrecision(local < 0.1 ? 1 : 2));
}
function fn_a88f3c42(arg, arg_2) {
  return arg / arg_2;
}
function fn_04ea1f32(arg, arg_2) {
  return Math.round(100 * (arg_2 / arg));
}
function fn_c8fd96bb(arg, arg_2) {
  return arg * arg_2;
}
function fn_a88f3c42_2(arg, arg_2) {
  return arg / arg_2;
}
const local_98ee55ee = "./assets/object-barrel.webp";
const local_f9c242fa = "./assets/object-bath.webp";
const local_9cb6a3f9 = "./assets/object-car.webp";
const local_56f7468b = "./assets/object-fridge.webp";
const local_2aa1852c = "./assets/object-moon.webp";
const local_a85abe71 = {
  barrel: local_98ee55ee,
  bath: local_f9c242fa,
  fridge: local_56f7468b,
  car: local_9cb6a3f9,
  moon: local_2aa1852c,
};
const local_2d3b5f59 = [1.5, 2.5, 5];
const local_f06debfc_4 = 0.9;
const local_f06debfc_5 = 1;
const local_f06debfc_6 = 1.5;
const local_f06debfc_7 = 16;
const local_f06debfc_8 = 28;
const local_f06debfc_9 = 44;
const local_f06debfc_10 = 3;
const local_f06debfc_11 = 5200;
const local_f06debfc_12 = 2600;
const local_cf5ea096 =
  '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M2 10.5a8.5 8.5 0 1 1 15.176 5.262l4.531 4.531-1.414 1.414-4.531-4.531A8.5 8.5 0 0 1 2 10.5Zm8.5 6.5a6.5 6.5 0 1 1 0-13 6.5 6.5 0 0 1 0 13Z" clip-rule="evenodd"/></svg>';
const local_70e2cb1e_2 = matchMedia("(prefers-reduced-motion: reduce)").matches;
const local_6d0ad43d = (arg, arg_2 = 1) =>
  arg.toLocaleString("ru-RU", {
    maximumFractionDigits: arg_2,
  });
const local_5122dca8 = (arg) => {
  if (!Number.isInteger(arg)) {
    return "носа";
  }
  if (arg % 10 === 1 && arg % 100 !== 11) {
    return "нос";
  }
  if (arg % 10 >= 2 && arg % 10 <= 4 && (arg % 100 < 12 || arg % 100 > 14)) {
    return "носа";
  }
  return "носов";
};
const local_1228429b = (arg) =>
  `${local_6d0ad43d(arg, 2)} ${local_5122dca8(arg)}`;
const local_2efb39dd = (arg) => {
  if (arg < 1) {
    return `${local_6d0ad43d(arg * 100, 0)} см`;
  }
  if (arg < 1000) {
    return `${local_6d0ad43d(arg, arg < 10 ? 1 : 0)} м`;
  }
  return `${local_6d0ad43d(arg / 1000, arg < 10000 ? 1 : 0)} км`;
};
const local_e9bb2af2 = (arg) =>
  arg.replace(/[а-яё]/i, (arg) => arg.toUpperCase());
const local_94a140da = {
  round: (arg) => `Раунд ${arg}/${local_2cae01a0}`,
  score: (arg) =>
    `${local_6d0ad43d(arg)} / ${local_6d0ad43d(local_2cae01a0 * local_f06debfc)}`,
  question: "Какого размера",
  nose: (arg) => `Нос Эвелона · ${local_2efb39dd(arg)}`,
  tag: (arg, arg_2) => `${local_1228429b(arg)} ${arg_2}`,
  lock: "Зафиксировать",
  next: "Дальше",
  again: "Ещё раз",
  smaller: "Меньше",
  bigger: "Больше",
  closer: "Ближе",
  farther: "Дальше",
  verdict: (arg, arg_2) => `${local_e9bb2af2(arg)}: ${local_1228429b(arg_2)}`,
  earned: (arg) => `+${arg}`,
  total: (arg) =>
    `Итог: ${local_6d0ad43d(arg)} из ${local_6d0ad43d(local_2cae01a0 * local_f06debfc)}`,
};
function fn_377f937c(arg, arg_2, arg_3, arg_4) {
  let local = imported_2("button", `ne-button ${arg}`, arg_3);
  local.type = "button";
  if (arg_2 !== arg_3) {
    local.setAttribute("aria-label", arg_2);
  }
  local.addEventListener("click", arg_4);
  return local;
}
function fn_35ca2eb2() {
  let local = imported_2("div", "ne-es-size");
  let local_2 = imported_2("span", "ne-es-size-round");
  let local_3 = imported_2("span", "ne-es-size-pips");
  for (let local = 0; local < local_2cae01a0; local += 1) {
    local_3.append(imported_2("i", "ne-es-size-pip"));
  }
  let local_4 = imported_2("span", "ne-es-size-score");
  let local_5 = imported_2("div", "ne-es-size-bar");
  local_5.append(local_2, local_3, local_4);
  let local_6 = imported_2(
    "p",
    "ne-es-size-question",
    `${local_94a140da.question} `,
  );
  let local_7 = imported_2("strong", "ne-es-size-asked");
  local_6.append(local_7, "?");
  let local_8 = imported_2("div", "ne-es-board");
  let local_9 = imported_2("span", "ne-es-tag ne-es-tag-nose");
  let local_10 = imported_3(local_86348570, "ne-es-nose");
  let local_11 = imported_2("i", "ne-es-span ne-es-span-tall");
  let local_12 = imported_3("", "ne-es-thing");
  let local_13 = imported_2("i", "ne-es-span");
  let local_14 = imported_2("span", "ne-es-tag ne-es-tag-thing");
  let local_15 = fn_377f937c("ne-es-zoom", local_94a140da.closer, "+", () =>
    fn_3(local_32 - 1),
  );
  let local_16 = fn_377f937c("ne-es-zoom", local_94a140da.farther, "−", () =>
    fn_3(local_32 + 1),
  );
  let local_17 = imported_2("div", "ne-es-zooms");
  for (let local of [local_15, local_16]) {
    local.insertAdjacentHTML("afterbegin", local_cf5ea096);
  }
  local_17.append(local_15, local_16);
  local_8.append(
    local_9,
    local_10,
    local_11,
    local_12,
    local_13,
    local_14,
    local_17,
  );
  let local_18 = imported_2("div", "ne-es-ruler");
  let local_19 = imported_2("div", "ne-es-ticks");
  let local_20 = imported_2("i", "ne-es-marker");
  local_18.append(local_19, local_20);
  let local_21 = imported_2("div", "ne-es-steps");
  local_21.append(
    fn_377f937c("ne-es-step", local_94a140da.smaller, "−", () =>
      fn_2(local_31 - local_f06debfc_3),
    ),
    fn_377f937c("ne-es-step", local_94a140da.bigger, "+", () =>
      fn_2(local_31 + local_f06debfc_3),
    ),
  );
  let local_22 = imported_2("div", "ne-es-measure");
  local_22.append(local_21, local_18);
  let local_23 = imported_2("p", "ne-es-size-verdict");
  let local_24 = imported_2("p", "ne-es-size-sub");
  let local_25 = imported_2("div", "ne-es-size-told");
  local_25.setAttribute("aria-live", "polite");
  local_25.append(local_23, local_24);
  let local_26 = fn_377f937c(
    "ne-es-lock",
    local_94a140da.lock,
    local_94a140da.lock,
    () => {
      if (local_33) {
        return fn_4();
      }
      return fn_5();
    },
  );
  local_26.dataset.variant = "primary";
  let local_27 = imported_2("div", "ne-es-size-foot");
  local_27.append(local_25, local_26);
  local.append(local_5, local_6, local_8, local_22, local_27);
  let local_28 = 0;
  let local_29 = 0;
  let local_30 = local_f06debfc_2;
  let local_31 = local_f06debfc_6;
  let local_32 = local_f06debfc_5;
  let local_33 = false;
  let local_34 = false;
  let local_35 = 0;
  let local_36 = () => local_40329ded[local_28 % local_40329ded.length];
  let local_37 = () => local_28 % local_2cae01a0;
  let local_38 = () =>
    (local_10.naturalWidth || 1) / (local_10.naturalHeight || 1);
  let local_39 = () =>
    Math.min(
      (local_8.clientWidth - 2 * local_f06debfc_7 - local_f06debfc_8) /
        (local_38() + local_2d3b5f59[local_32]),
      (local_8.clientHeight - local_f06debfc_9) * local_f06debfc_4,
    );
  let local_40 = () => local_39() * local_38();
  let local_41 = () => local_f06debfc_7 + local_40() + local_f06debfc_8;
  let local_42 = () =>
    (local_12.naturalWidth || 1) / (local_12.naturalHeight || 1);
  let local_43 = () => {
    let local = local_39();
    let local_2 = local_8.clientWidth - local_41() - local_f06debfc_7;
    let local_3 = local_8.clientHeight - local_f06debfc_9;
    return (
      Math.floor(
        fn_a88f3c42_2(
          local_36().isTall
            ? Math.min(local_3, local_2 / local_42())
            : Math.min(local_2, local_3 * local_42()),
          local,
        ) * 10,
      ) / 10
    );
  };
  let local_44 = () => {
    let local = local_39();
    let local_2 = local_41();
    local_19.replaceChildren();
    let local_3 = local >= 50 ? 0.1 : 0.5;
    for (
      let local = 0;
      local_2 + fn_c8fd96bb(local, local) <= local_18.clientWidth - 6;
      local = Math.round((local + local_3) * 10) / 10
    ) {
      let local = Number.isInteger(local);
      let local_2 = imported_2(
        "i",
        local ? "ne-es-tick ne-es-tick-whole" : "ne-es-tick",
        local && (local >= 36 || local % 2 === 0) ? String(local) : "",
      );
      local_2.style.left = `${local_2 + fn_c8fd96bb(local, local)}px`;
      local_19.append(local_2);
    }
  };
  let local_45 = () => {
    let local = local_39();
    let { isTall: local_2, measured: local_3 } = local_36();
    let local_4 = local_41();
    let local_5 = Math.max(local_f06debfc_10, fn_c8fd96bb(local_31, local));
    let local_6 = local_2 ? local_5 * local_42() : local_5;
    let local_7 = local_2 ? local_5 : local_5 / local_42();
    Object.assign(local_10.style, {
      left: `${local_f06debfc_7}px`,
      height: `${local}px`,
    });
    Object.assign(local_11.style, {
      left: `${local_f06debfc_7 + local_40() + 6}px`,
      height: `${local}px`,
    });
    Object.assign(local_12.style, {
      left: `${local_4}px`,
      width: `${local_6}px`,
      height: `${local_7}px`,
    });
    local_13.className = local_2 ? "ne-es-span ne-es-span-tall" : "ne-es-span";
    if (local_2) {
      Object.assign(local_13.style, {
        left: `${local_4 + local_6 + 6}px`,
        bottom: "0",
        width: "",
        height: `${local_7}px`,
      });
    } else {
      Object.assign(local_13.style, {
        left: `${local_4}px`,
        bottom: `${local_7 + 8}px`,
        width: `${local_6}px`,
        height: "",
      });
    }
    local_14.textContent = local_94a140da.tag(local_31, local_3);
    Object.assign(local_14.style, {
      left: `${Math.min(local_4 + local_6 + (local_2 ? 12 : 0), local_8.clientWidth - local_14.offsetWidth - 56)}px`,
      bottom: `${Math.min(local_7 + 12, local_8.clientHeight - 30)}px`,
    });
    local_20.style.left = `${local_4 + fn_c8fd96bb(local_31, local)}px`;
    local_9.textContent = local_94a140da.nose(local_30);
  };
  function fn() {
    if (!local_8.clientWidth) {
      return;
    }
    local_44();
    if (local_33) {
      local_45();
    } else {
      fn_2(local_31);
    }
  }
  function fn_2(arg) {
    if (local_33) {
      return;
    }
    local_31 = fn_94d3be3c(arg, local_43());
    local_45();
  }
  function fn_3(arg) {
    local_32 = Math.min(Math.max(arg, 0), local_2d3b5f59.length - 1);
    local_15.disabled = local_32 === 0;
    local_16.disabled = local_32 === local_2d3b5f59.length - 1;
    fn();
  }
  let local_46 = () => {
    local_2.textContent = local_94a140da.round(local_37() + 1);
    local_4.textContent = local_94a140da.score(local_29);
    [...local_3.children].forEach((arg, arg_2) =>
      arg.toggleAttribute("data-on", arg_2 <= local_37()),
    );
  };
  let local_47 = () => {
    local_33 = false;
    delete local.dataset.told;
    if (local_37() === 0) {
      local_29 = 0;
      local_30 = local_f06debfc_2;
    }
    let { id: local, name: local_2 } = local_36();
    local_7.textContent = local_2;
    local_12.src = local_a85abe71[local];
    local_26.textContent = local_94a140da.lock;
    local_31 = local_f06debfc_6;
    local_46();
    fn_3(local_f06debfc_5);
  };
  function fn_4() {
    clearTimeout(local_35);
    local_28 += 1;
    local_47();
  }
  function fn_5() {
    let { name: local, metres: local_2, cap: local_3 } = local_36();
    let local_4 = fn_31f12a0c(local_3, local_31, local_2, local_30);
    let local_5 = fn_04ea1f32(local_31, local_4);
    let local_6 = local_37() === local_2cae01a0 - 1;
    local_33 = true;
    local_34 = true;
    local.dataset.told = "";
    local_29 += local_5;
    local_30 = fn_a88f3c42(local_2, local_4);
    local_31 = local_4;
    fn_3(0);
    local_23.textContent = local_94a140da.verdict(local, local_4);
    local_24.textContent = local_6
      ? local_94a140da.total(local_29)
      : local_94a140da.earned(local_5);
    local_4.textContent = local_94a140da.score(local_29);
    local_26.textContent = local_6 ? local_94a140da.again : local_94a140da.next;
    if (!local_6) {
      local_35 = window.setTimeout(fn_4, local_f06debfc_11);
    }
  }
  let local_48;
  local_8.addEventListener("pointerdown", (arg) => {
    if (local_33 || arg.button > 0 || arg.target.closest("button")) {
      return;
    }
    local_34 = true;
    local_48 = {
      x: arg.clientX,
      guess: local_31,
      id: arg.pointerId,
    };
    local_8.setPointerCapture(arg.pointerId);
  });
  local_8.addEventListener("pointermove", (arg) => {
    if (local_48 && arg.pointerId === local_48.id) {
      fn_2(
        local_48.guess + fn_a88f3c42_2(arg.clientX - local_48.x, local_39()),
      );
    }
  });
  let local_49 = () => (local_48 = undefined);
  local_8.addEventListener("pointerup", local_49);
  local_8.addEventListener("pointercancel", local_49);
  let local_50 = false;
  let local_51 = (arg) =>
    fn_2(
      fn_a88f3c42_2(
        arg.clientX - local_18.getBoundingClientRect().left - local_41(),
        local_39(),
      ),
    );
  local_18.addEventListener("pointerdown", (arg) => {
    if (local_33 || arg.button > 0) {
      return;
    }
    local_34 = true;
    local_50 = true;
    local_18.setPointerCapture(arg.pointerId);
    local_51(arg);
  });
  local_18.addEventListener("pointermove", (arg) => {
    if (local_50) {
      local_51(arg);
    }
  });
  let local_52 = () => (local_50 = false);
  local_18.addEventListener("pointerup", local_52);
  local_18.addEventListener("pointercancel", local_52);
  for (let local of local_21.children) {
    local.addEventListener("click", () => (local_34 = true));
  }
  let local_53 = () => {
    if (local_34 || local_70e2cb1e_2 || !local_8.clientWidth) {
      return;
    }
    let local = performance.now();
    let local_2 = (arg) => {
      let local = (arg - local) / 1500;
      if (local_34 || local_33) {
        return;
      }
      fn_2(
        local_f06debfc_6 +
          (local < 1 ? Math.sin(local * Math.PI * 2) * (1 - local) : 0),
      );
      if (local < 1) {
        requestAnimationFrame(local_2);
      }
    };
    requestAnimationFrame(local_2);
  };
  window.setTimeout(local_53, local_f06debfc_12);
  local_12.addEventListener("load", fn);
  local_10.addEventListener("load", fn);
  new ResizeObserver(fn).observe(local_8);
  local_47();
  return local;
}
const local_f06debfc_13 = 900;
const local_d6e2cb85 = {
  grill: "Мангал",
  game: "Размер",
};
function fn_1bba2c01() {
  let local = document.querySelector(".home-carousel-info")?.parentElement;
  let local_2 = document.querySelector(".persistent-player");
  let local_3 = imported_2("div", "ne-es");
  let local_4 = imported_2("div", "ne-es-dock");
  let local_5 = (arg, arg_2, arg_3) => {
    let local = imported_2("button", "ne-button ne-es-opener");
    local.type = "button";
    local.append(imported_3(arg_2, "ne-es-opener-photo"), arg);
    local.addEventListener("click", arg_3);
    local_4.append(local);
    return local;
  };
  let local_6 = local_5(local_d6e2cb85.game, local_86348570, () =>
    local_7.setOpen(true),
  );
  let local_7 = fn_e984ec52(fn_35ca2eb2, (arg) => (local_6.hidden = arg));
  local_3.append(local_7.node, local_4);
  if (local) {
    let local = local_5(local_d6e2cb85.grill, local_b3bb93be, () =>
      local_5(true),
    );
    let local_2 = fn_cf69433d(() => local_5(false));
    let local_3 = () => document.documentElement.dataset.neTl === "watch";
    let local_4 = () => {
      let local = local_2.node.hidden || local_3() || document.hidden;
      local_2.setRunning(!local);
      imported(local);
    };
    let local_5 = (arg) => {
      local_2.node.hidden = !arg;
      local.hidden = arg;
      if (local_2) {
        local_2.style.visibility = arg ? "hidden" : "";
      }
      local_4();
    };
    local.style.position = "relative";
    local.append(local_2.node);
    local_5(true);
    document.addEventListener("visibilitychange", local_4);
    new MutationObserver(local_4).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-ne-tl"],
    });
  }
  document.addEventListener("keydown", (arg) => {
    if (arg.key === "Escape" && local_7.isOpen()) {
      local_7.setOpen(false);
    }
  });
  document.body.append(local_3);
  local_7.setOpen(true);
}
const local_e67e0d80 = () => setTimeout(fn_1bba2c01, local_f06debfc_13);
if (document.readyState === "complete") {
  local_e67e0d80();
} else {
  addEventListener("load", local_e67e0d80, {
    once: true,
  });
}
