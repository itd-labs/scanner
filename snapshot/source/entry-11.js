function fn_31ee8fe6() {
  window.dispatchEvent(new CustomEvent("ne:yatz"));
}
const local_f06debfc = 18;
const local_f06debfc_2 = 0.97;
const local_f06debfc_3 = 0.02;
const local_67e7f76d =
  '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M6 8a6 6 0 1 1 7.025 5.913l.012.036A3 3 0 0 0 15.883 16H17a4 4 0 0 1 4 4v2h-2v-2a2 2 0 0 0-2-2h-1.117A5 5 0 0 1 12 16.15 5 5 0 0 1 8.117 18H7a2 2 0 0 0-2 2v2H3v-2a4 4 0 0 1 4-4h1.117a3 3 0 0 0 2.846-2.051l.012-.036A6.002 6.002 0 0 1 6 8Zm6 4a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z" clip-rule="evenodd"/></svg>';
const local_ad144ca5 = [
  [1000000000000000, "квадрлн"],
  [1000000000000, "трлн"],
  [1000000000, "млрд"],
  [1000000, "млн"],
];
const local_16402df4 = [
  [Infinity, "Смотрят все. Вообще все"],
  [1000000000000000, "Подтянулись параллельные вселенные"],
  [1000000000000, "Инопланетяне донатят"],
  [10000000000, "Вся Земля и немного Марса"],
  [100000000, "Смотрит вся Россия. Дважды"],
  [1000000, "Твич начал что-то подозревать"],
  [10000, "Ещё, ещё"],
  [0, ""],
];
function fn_87ec6621(arg, arg_2) {
  if (arg >= local_f06debfc_2) {
    return Infinity;
  }
  return Math.round(
    arg_2 + 10 ** ((arg / local_f06debfc_2) * local_f06debfc) - 1,
  );
}
function fn_7eebba23(arg) {
  if (arg === Infinity) {
    return "∞";
  }
  for (let [local, local_2] of local_ad144ca5) {
    if (arg >= local) {
      return `${(arg / local).toLocaleString("ru-RU", {
        maximumFractionDigits: 1,
      })} ${local_2}`;
    }
  }
  return arg.toLocaleString("ru-RU");
}
function fn_f225364c(arg) {
  return local_16402df4.find(([arg]) => arg >= arg)[1];
}
function fn_8d61a631(arg) {
  if (arg >= 1000000) {
    return "зрителей";
  }
  let local = Math.floor(arg) % 100;
  if (local >= 11 && local <= 14) {
    return "зрителей";
  }
  if (local % 10 === 1) {
    return "зритель";
  }
  if (local % 10 >= 2 && local % 10 <= 4) {
    return "зрителя";
  }
  return "зрителей";
}
const local_58ab0f9a = document.documentElement.hasAttribute("data-ne-mobile");
function fn_2339a0d9(arg) {
  let local = document.createElement("div");
  local.className = "ne-tv-offline-slot ne-tv-phone-slot";
  arg.after(local);
  return local;
}
function fn_e3457c2c() {
  document
    .querySelectorAll(".ne-tv-offline, .ne-tv-offline-slot")
    .forEach((arg) => arg.remove());
  let local = document.querySelector('main [data-a-target="tw-stat-value"]');
  if (local) {
    let local = local;
    while (
      local.parentElement &&
      !local.nextElementSibling?.querySelector('[data-a-target="video-player"]')
    ) {
      local = local.parentElement;
    }
    return {
      count: local,
      icon: local.previousElementSibling,
      slot: fn_2339a0d9(local),
      start: Number(local.textContent?.replace(/\D/g, "")) || 0,
      describe: () => {},
    };
  }
  let local_2 = [
    ...(document
      .querySelector("main h1")
      ?.parentElement?.parentElement?.querySelectorAll("p") ?? []),
  ].find((arg) => arg.textContent?.includes("фоллов"));
  if (!local_2) {
    return null;
  }
  let local_3 = document.createElement("div");
  local_3.className = "ne-tv-offline";
  local_3.innerHTML = `<span class="ne-tv-offline-icon">${local_67e7f76d}</span><strong class="ne-tv-offline-count"></strong><span class="ne-tv-offline-word"></span>`;
  let local_4 = fn_2339a0d9(local_2.closest("main > * > *:has(h1)") ?? local_2);
  local_4.append(local_3);
  return {
    count: local_3.querySelector("strong"),
    icon: local_3.querySelector(".ne-tv-offline-icon"),
    slot: local_4,
    start: 0,
    describe: (arg, arg_2) =>
      (local_3.querySelector(".ne-tv-offline-word").textContent = arg_2),
  };
}
function fn_79db33eb() {
  if (local_58ab0f9a) {
    return fn_e3457c2c();
  }
  let local = document.querySelector(
    '[data-a-target="animated-channel-viewers-count"]',
  );
  if (local?.parentElement?.parentElement) {
    let local = local.parentElement;
    return {
      count: local,
      icon: local.querySelector('[role="presentation"]'),
      slot: local.parentElement,
      narrowSlot: local.closest(":has(> * .tw-tag)") ?? undefined,
      start: Number(local.textContent?.replace(/\D/g, "")) || 0,
      describe: (arg, arg_2) => {
        let local = local.nextElementSibling;
        if (local?.tagName === "P") {
          local.textContent = `${arg} ${arg_2}`;
        }
      },
    };
  }
  document
    .querySelectorAll(".ne-tv-offline, .ne-tv-offline-slot")
    .forEach((arg) => arg.remove());
  let local_2 = [
    ...(document
      .querySelector("h1.tw-title")
      ?.closest("a")
      ?.parentElement?.querySelectorAll("p") ?? []),
  ].find((arg) => arg.textContent?.includes("фоллов"));
  if (!local_2) {
    return null;
  }
  let local_3 = document
    .querySelector('[data-a-target="home-live-overlay-button"]')
    ?.querySelector("span");
  let local_4 = local_3?.nextSibling;
  let local_5 = Number(local_3?.textContent?.replace(/\D/g, "")) || 0;
  let local_6 = document.createElement("div");
  local_6.className = "ne-tv-offline";
  local_6.innerHTML = `<span class="ne-tv-offline-icon">${local_67e7f76d}</span><strong class="ne-tv-offline-count"></strong><span class="ne-tv-offline-word"></span>`;
  let local_7 = document.createElement("div");
  local_7.className = "ne-tv-offline-slot";
  local_2.parentElement.classList.add("ne-tv-offline-host");
  local_2.after(local_6, local_7);
  return {
    count: local_6.querySelector("strong"),
    icon: local_6.querySelector(".ne-tv-offline-icon"),
    slot: local_7,
    start: local_5,
    describe: (arg, arg_2) => {
      local_6.querySelector(".ne-tv-offline-word").textContent = arg_2;
      if (!local_3 || local_4?.nodeType !== Node.TEXT_NODE) {
        return;
      }
      local_3.textContent = arg;
      local_4.textContent = `  ${arg_2 === "зритель" ? "зрителем" : "зрителями"}`;
    },
  };
}
function fn_b7211a73() {
  let local = document.createElement("div");
  local.className = "ne-tv";
  local.innerHTML = `
    <div class="ne-tv-slider" role="slider" tabindex="0" aria-label="Зрители" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
      <div class="ne-tv-track"><div class="ne-tv-fill"></div></div>
      <div class="ne-tv-thumb"></div>
    </div>
    <p class="ne-tv-caption" aria-live="polite"></p>`;
  return {
    root: local,
    thumb: local.querySelector(".ne-tv-slider"),
    caption: local.querySelector(".ne-tv-caption"),
  };
}
function fn_fabdd0c5() {
  let local = fn_79db33eb();
  if (!local) {
    return;
  }
  let local_2 = local;
  let { root: local_3, thumb: local_4, caption: local_5 } = fn_b7211a73();
  let local_6 = () => {
    local_2.slot.classList.add("ne-tv-slot");
    local_2.count.classList.add("ne-tv-count");
    local_2.icon?.classList.add("ne-tv-icon");
    local_2.slot.append(local_3);
    local_3.removeAttribute("data-flow");
    if (!local_2.narrowSlot) {
      return;
    }
    let local = local_3.getBoundingClientRect();
    if (
      ![...local_2.narrowSlot.querySelectorAll(".tw-tag, h1, h2, p")].some(
        (arg) => {
          let local = arg.getBoundingClientRect();
          return (
            local.width > 0 &&
            local.left < local.right &&
            local.right > local.left &&
            local.top < local.bottom &&
            local.bottom > local.top
          );
        },
      )
    ) {
      return;
    }
    local_2.narrowSlot.after(local_3);
    local_3.setAttribute("data-flow", "");
  };
  addEventListener("resize", local_6);
  local_6();
  let local_7 = 0;
  let local_8 = "";
  let local_9 = false;
  let local_10 = (arg) => {
    local_7 = Math.min(1, Math.max(0, arg));
    let local = fn_87ec6621(local_7, local_2.start);
    let local_2 = fn_7eebba23(local);
    local_3.style.setProperty("--ne-tv-t", String(local_7));
    local_2.count.textContent = local_2;
    local_2.describe(local_2, fn_8d61a631(local));
    local_4.setAttribute("aria-valuenow", String(Math.round(local_7 * 100)));
    local_4.setAttribute("aria-valuetext", `${local_2} ${fn_8d61a631(local)}`);
    local_2.icon?.style.setProperty(
      "--ne-tv-beat",
      `${Math.max(0.25, 1.2 - local_7)}s`,
    );
    local_2.icon?.toggleAttribute(
      "data-beating",
      local_7 > 0 && local_3.hasAttribute("data-dragging"),
    );
    local_3.toggleAttribute("data-max", local === Infinity);
    local_2.count.toggleAttribute("data-infinite", local === Infinity);
    let local_3 = local_7 > 0 ? fn_f225364c(local) : "";
    if (local_3 !== local_8) {
      if (local_8 && local_3) {
        local_2.count.animate(
          [
            {
              transform: "translateY(-5px)",
              color: "#bf94ff",
            },
            {
              transform: "none",
            },
          ],
          {
            duration: 200,
            easing: "ease-out",
          },
        );
      }
      local_8 = local_3;
      local_5.textContent = local_3;
    }
    if (local === Infinity && !local_9) {
      local_9 = true;
      fn_31ee8fe6();
    }
  };
  let local_11 = (arg) => {
    let local = local_4.querySelector(".ne-tv-track").getBoundingClientRect();
    local_10((arg.clientX - local.left) / local.width);
  };
  local_4.addEventListener("pointerdown", (arg) => {
    arg.preventDefault();
    local_4.setPointerCapture(arg.pointerId);
    local_4.focus({
      preventScroll: true,
    });
    local_3.setAttribute("data-dragging", "");
    local_11(arg);
  });
  local_4.addEventListener("pointermove", (arg) => {
    if (local_4.hasPointerCapture(arg.pointerId)) {
      local_11(arg);
    }
  });
  let local_12 = () => {
    local_3.removeAttribute("data-dragging");
    local_2.icon?.removeAttribute("data-beating");
  };
  local_4.addEventListener("pointerup", local_12);
  local_4.addEventListener("pointercancel", local_12);
  local_4.addEventListener("click", (arg) => {
    arg.preventDefault();
    arg.stopPropagation();
  });
  local_4.addEventListener("keydown", (arg) => {
    let local = {
      ArrowRight: local_f06debfc_3,
      ArrowUp: local_f06debfc_3,
      ArrowLeft: -local_f06debfc_3,
      ArrowDown: -local_f06debfc_3,
      PageUp: local_f06debfc_3 * 5,
      PageDown: -local_f06debfc_3 * 5,
      Home: -1,
      End: 1,
    };
    if (!(arg.key in local)) {
      return;
    }
    arg.preventDefault();
    local_10(local_7 + local[arg.key]);
  });
  addEventListener("ne:live", ({ detail: arg }) => {
    let local = fn_79db33eb();
    if (!local || !arg) {
      return;
    }
    if (local.count !== local_2.count) {
      local_2 = local;
      local_6();
    }
    local_2.start = arg.viewers;
    local_10(
      document.documentElement.hasAttribute("data-ne-tl-onair") ? 0 : local_7,
    );
  });
  local_10(0);
}
fn_fabdd0c5();
