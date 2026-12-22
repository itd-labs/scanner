const local_62faa018 =
  location.hostname.includes("twitch") || location.hostname === "localhost"
    ? "twitch"
    : "youtube";
document.documentElement.dataset.neSite = local_62faa018;
function fn_31ee8fe6() {
  window.dispatchEvent(new CustomEvent("ne:yatz"));
}
const local_262a0ef1 = /^[a-z0-9-]{1,26}$/;
function fn_12603d49(arg, arg_2) {
  if (typeof arg !== "string" || !arg.trim()) {
    throw Error(`slay.json: ${arg_2} must be a non-empty string`);
  }
  return arg;
}
function fn_6f795cfc(arg, arg_2) {
  let local = fn_12603d49(arg, arg_2);
  if (!local_262a0ef1.test(local)) {
    throw Error(`slay.json: ${arg_2} "${local}" must match ${local_262a0ef1}`);
  }
  return local;
}
function fn_3e4ae3aa(arg, arg_2) {
  return {
    id: fn_6f795cfc(arg.id, `${arg_2}.id`),
    name: fn_12603d49(arg.name, `${arg_2}.name`),
    avatar:
      arg.avatar === undefined
        ? undefined
        : `/events/slay-parody/${fn_12603d49(arg.avatar, `${arg_2}.avatar`)}`,
  };
}
function fn_648a2e09(arg, arg_2) {
  let local = Array.isArray(arg.nominees) ? arg.nominees : [];
  if (!local.length) {
    throw Error(`slay.json: ${arg_2} needs a nominee`);
  }
  return {
    id: fn_6f795cfc(arg.id, `${arg_2}.id`),
    title: fn_12603d49(arg.title, `${arg_2}.title`),
    subtitle: typeof arg.subtitle === "string" ? arg.subtitle : "",
    nominees: local.map((arg, arg_2) =>
      fn_3e4ae3aa(arg, `${arg_2}.nominees[${arg_2}]`),
    ),
  };
}
async function fn_0ab3bc2d() {
  let local = await fetch("./assets/slay.json");
  if (!local.ok) {
    throw Error(`slay.json: HTTP ${local.status}`);
  }
  let local_2 = await local.json();
  let local_3 = Array.isArray(local_2.nominations) ? local_2.nominations : [];
  return {
    name: fn_12603d49(local_2.name, "name"),
    year: fn_12603d49(local_2.year, "year"),
    date: fn_12603d49(local_2.date, "date"),
    ceremony: new Date(fn_12603d49(local_2.ceremony, "ceremony")),
    nominations: local_3.map((arg, arg_2) =>
      fn_648a2e09(arg, `nominations[${arg_2}]`),
    ),
  };
}
const local_3eba29b3 = "./assets/spay-logo.webp";
const local_17bbb0a7 = "/events/slay-parody/site/page.html";
const local_f06debfc = 1500;
const local_88c6d399 = "Закрыть";
const local_139b9aa8 = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;
function fn_490b790e(arg, arg_2) {
  let local = document.createElement("button");
  local.type = "button";
  local.className = "ne-spay-reopen";
  local.hidden = true;
  local.innerHTML =
    '<img class="ne-spay-reopen-logo" alt="" width="77" height="15"><span></span>';
  local.querySelector("img").src = local_3eba29b3;
  local.querySelector("img").alt = arg.name;
  local.querySelector("span").textContent = `Голосование ${arg.year}`;
  document.body.append(local);
  let local_2;
  let local_3 = null;
  let local_4 = () => {
    if (!local_2) {
      return;
    }
    let local = local_2;
    local_2 = undefined;
    local.removeAttribute("data-open");
    document.removeEventListener("keydown", local_5);
    setTimeout(
      () => {
        local.remove();
        document.documentElement.style.removeProperty("overflow");
        local.hidden = false;
        requestAnimationFrame(() => local.setAttribute("data-open", ""));
        (local_3 ?? local).focus({
          preventScroll: true,
        });
      },
      local_139b9aa8() ? 0 : 150,
    );
  };
  let local_5 = (arg) => arg.key === "Escape" && local_4();
  let local_6 = () => {
    if (local_2) {
      return;
    }
    local_3 =
      document.activeElement instanceof HTMLElement &&
      document.activeElement !== document.body
        ? document.activeElement
        : null;
    local_2 = document.createElement("div");
    local_2.className = "ne-spay";
    local_2.setAttribute("role", "dialog");
    local_2.setAttribute("aria-modal", "true");
    local_2.setAttribute("aria-label", `${arg.name} ${arg.year}`);
    local_2.innerHTML = `<iframe class="ne-spay-frame" src="${local_17bbb0a7}"></iframe><button type="button" class="ne-spay-close" aria-label="${local_88c6d399}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M6.414 5 5 6.414l5.588 5.588L5 17.59l1.414 1.414 5.588-5.588 5.588 5.588 1.414-1.414-5.588-5.588 5.588-5.588L17.59 5l-5.588 5.588L6.414 5Z"/></svg></button>`;
    let local = local_2.querySelector("iframe");
    local.title = `${arg.name} ${arg.year}`;
    local.addEventListener("load", () => local.contentWindow?.focus(), {
      once: true,
    });
    local_2.querySelector("button").addEventListener("click", local_4);
    local.hidden = true;
    local.removeAttribute("data-open");
    document.documentElement.style.overflow = "hidden";
    document.body.append(local_2);
    document.addEventListener("keydown", local_5);
    requestAnimationFrame(() => local_2?.setAttribute("data-open", ""));
  };
  addEventListener("message", (arg) => {
    if (arg.origin !== location.origin) {
      return;
    }
    if (arg.data?.type === "spay:close") {
      local_4();
    }
    if (arg.data?.type === "spay:voted") {
      arg_2();
    }
    if (arg.data?.type === "spay:dialog") {
      local_2?.toggleAttribute("data-dialog", arg.data.open);
    }
  });
  local.addEventListener("click", local_6);
  setTimeout(local_6, local_f06debfc);
}
const local_70e2cb1e = matchMedia("(prefers-reduced-motion: reduce)").matches;
const local_1f8ef8e5 = matchMedia("(max-width: 48rem)");
function fn_1aa6cb2c(arg, arg_2, arg_3, arg_4) {
  if (arg.dataset.value === arg_2) {
    return;
  }
  let local = arg.dataset.value ?? "";
  arg.dataset.value = arg_2;
  let local_2 = arg_4 && !local_70e2cb1e && local.length === arg_2.length;
  arg.replaceChildren(
    ...Array.from(arg_2, (arg, arg_2) => {
      let local = document.createElement("span");
      local.className = `${arg_3}__digit`;
      let local_2 = document.createElement("span");
      local_2.className = `${arg_3}__glyph`;
      local_2.textContent = arg;
      if (local_2 && local[arg_2] !== arg) {
        let local = document.createElement("span");
        local.className = `${arg_3}__glyph is-leaving`;
        local.textContent = local[arg_2];
        local.setAttribute("aria-hidden", "true");
        local_2.classList.add("is-entering");
        local.append(local, local_2);
        local.addEventListener("animationend", () => local.remove(), {
          once: true,
        });
      } else {
        local.append(local_2);
      }
      return local;
    }),
  );
}
function fn_dfbab606() {
  if (local_70e2cb1e) {
    return;
  }
  for (let local of document.querySelectorAll("[data-hover-video]")) {
    let local = local.querySelector("[data-hover-video-el]");
    if (!local) {
      continue;
    }
    local.muted = true;
    let local_2 = () =>
      local.matches(
        ".swiper-button-disabled, .is-disabled, [disabled], [aria-disabled='true']",
      );
    let local_3 = () => {
      if (local_2()) {
        return;
      }
      local.currentTime = 0;
      local.play().catch(() => {});
    };
    let local_4 = () => {
      local.pause();
      if (local.readyState >= 1) {
        local.currentTime = 0;
      }
    };
    local.addEventListener("pointerenter", local_3);
    local.addEventListener("pointerleave", local_4);
    local.addEventListener("focusin", local_3);
    local.addEventListener("focusout", (arg) => {
      if (!(
        arg.relatedTarget instanceof Node && local.contains(arg.relatedTarget)
      )) {
        local_4();
      }
    });
  }
}
function fn_7999f062() {
  if (local_70e2cb1e) {
    return;
  }
  let local = [...document.querySelectorAll("[data-parallax-item]")];
  let local_2 = new Map();
  let local_3 = (arg, arg_2) => {
    let local = arg / arg_2;
    return (local / Math.sqrt(1 + local * local)) * arg_2;
  };
  let local_4 = () => {
    if (local_1f8ef8e5.matches) {
      return;
    }
    for (let local of local) {
      let local = (local.parentElement ?? local).getBoundingClientRect();
      let local_2 = Math.min(
        Number(local.dataset.range) || 64,
        Math.max(20, local.height * 0.08),
      );
      local_2.set(local, {
        speed: Number(local.dataset.speed) || 0.12,
        range: local_2,
        center: local.top + scrollY + local.height / 2,
        last: local_2.get(local)?.last ?? "",
      });
    }
  };
  let local_5 = false;
  let local_6 = () => {
    local_5 = false;
    if (local_1f8ef8e5.matches) {
      for (let local of local) {
        local.style.removeProperty("--parallax-y");
      }
      local_2.forEach((arg) => (arg.last = ""));
      return;
    }
    for (let local of local) {
      let local = local_2.get(local);
      if (!local) {
        continue;
      }
      let local_2 = local_3(
        (innerHeight / 2 - (local.center - scrollY)) * local.speed,
        local.range,
      ).toFixed(1);
      if (local.last === local_2) {
        continue;
      }
      local.last = local_2;
      local.style.setProperty("--parallax-y", `${local_2}px`);
    }
  };
  let local_7 = () => {
    if (local_5) {
      return;
    }
    local_5 = true;
    requestAnimationFrame(local_6);
  };
  let local_8 = () => {
    local_4();
    local_7();
  };
  local_4();
  local_6();
  addEventListener("scroll", local_7, {
    passive: true,
  });
  addEventListener("resize", local_8, {
    passive: true,
  });
  local_1f8ef8e5.addEventListener("change", local_8);
  addEventListener("load", local_8, {
    once: true,
  });
}
function fn_0eca3cf9() {
  let local = document.querySelectorAll("[data-reveal]");
  if (local_70e2cb1e) {
    local.forEach((arg) => arg.classList.add("is-revealed"));
    return;
  }
  let local_2 = new IntersectionObserver(
    (arg) => {
      for (let local of arg) {
        if (!local.isIntersecting) {
          continue;
        }
        local.target.classList.add("is-revealed");
        local_2.unobserve(local.target);
      }
    },
    {
      threshold: 0.35,
      rootMargin: "0px 0px -8% 0px",
    },
  );
  local.forEach((arg) => local_2.observe(arg));
}
function fn_a1ee35ad() {
  document.addEventListener("click", (arg) => {
    let local = arg.target?.closest("a[href^='#']")?.getAttribute("href");
    if (!local || local === "#") {
      return;
    }
    let local_2 = document.querySelector(local);
    if (
      !local_2 ||
      local_2.closest("[data-nominate-modal], [data-vote-flow-modal]")
    ) {
      return;
    }
    arg.preventDefault();
    local_2.scrollIntoView({
      behavior: local_70e2cb1e ? "auto" : "smooth",
      block: "start",
    });
  });
}
function fn_5466d535() {
  let local = document.querySelector(".faq__list");
  if (!local) {
    return;
  }
  let local_2 = (arg, arg_2) => {
    let local = arg.querySelector("[data-faq-trigger]");
    let local_2 = arg.querySelector("[data-faq-panel]");
    if (!local || !local_2) {
      return;
    }
    arg.classList.toggle("is-open", arg_2);
    local.setAttribute("aria-expanded", String(arg_2));
    if (arg_2) {
      local_2.style.height = "auto";
      let local = local_2.scrollHeight;
      local_2.style.height = "0px";
      local_2.getBoundingClientRect();
      local_2.style.height = `${local}px`;
      let local_2 = (arg) => {
        if (arg.propertyName !== "height") {
          return;
        }
        local_2.removeEventListener("transitionend", local_2);
        if (arg.classList.contains("is-open")) {
          local_2.style.height = "auto";
        }
      };
      local_2.addEventListener("transitionend", local_2);
    } else {
      local_2.style.height = `${local_2.scrollHeight}px`;
      local_2.getBoundingClientRect();
      requestAnimationFrame(() => (local_2.style.height = "0px"));
    }
  };
  for (let local of local.querySelectorAll("[data-faq-item]")) {
    let local = local.querySelector("[data-faq-panel]");
    if (local) {
      local.style.height = local.classList.contains("is-open") ? "auto" : "0px";
    }
  }
  local.addEventListener("click", (arg) => {
    let local = arg.target
      ?.closest("[data-faq-trigger]")
      ?.closest("[data-faq-item]");
    if (local && local.contains(local)) {
      local_2(local, !local.classList.contains("is-open"));
    }
  });
}
function fn_54b763f9() {
  let local = document.querySelector("[data-countdown]");
  if (!local) {
    return;
  }
  let local_2 = Number(local.dataset.deadlineMs);
  let local_3 = {
    days: ["день", "дня", "дней"],
    hours: ["час", "часа", "часов"],
    minutes: ["минута", "минуты", "минут"],
  };
  let local_4 = (arg, [arg_2, arg_3, arg_4]) => {
    let local = arg % 100;
    let local_2 = local % 10;
    if (local > 10 && local < 20) {
      return arg_4;
    }
    if (local_2 === 1) {
      return arg_2;
    }
    if (local_2 >= 2 && local_2 <= 4) {
      return arg_3;
    }
    return arg_4;
  };
  let local_5 = (arg) => {
    let local = Number.isFinite(local_2)
      ? Math.max(0, Math.floor((local_2 - Date.now()) / 1000))
      : 0;
    let local_2 = {
      days: Math.floor(local / 86400),
      hours: Math.floor((local % 86400) / 3600),
      minutes: Math.floor((local % 3600) / 60),
    };
    for (let local of ["days", "hours", "minutes"]) {
      let local = local.querySelector(`[data-countdown-unit="${local}"]`);
      let local_2 = local.querySelector(`[data-countdown-label="${local}"]`);
      let local_3 = String(local_2[local]).padStart(2, "0");
      if (local) {
        if (local.dataset.value !== local_3) {
          local.setAttribute("aria-label", local_3);
        }
        fn_1aa6cb2c(local, local_3, "countdown", arg);
      }
      if (local_2) {
        local_2.textContent = local_4(local_2[local], local_3[local]);
      }
    }
  };
  local_5(false);
  setInterval(() => local_5(true), 1000);
}
function fn_ae814367() {
  let local = document.querySelector("[data-header]");
  let local_2 = document.querySelector("[data-header-menu]");
  let local_3 = document.querySelector("[data-header-drawer]");
  if (!local || !local_2 || !local_3) {
    return;
  }
  let local_4 = (arg) => {
    local.classList.toggle("is-menu-open", arg);
    local_2.setAttribute("aria-expanded", String(arg));
    local_3.hidden = !arg;
    document.documentElement.classList.toggle("is-header-menu-open", arg);
  };
  local_2.addEventListener("click", () =>
    local_4(!local.classList.contains("is-menu-open")),
  );
  local_3
    .querySelectorAll("[data-header-drawer-link]")
    .forEach((arg) => arg.addEventListener("click", () => local_4(false)));
  document.addEventListener("keydown", (arg) => {
    if (arg.key === "Escape" && local.classList.contains("is-menu-open")) {
      local_4(false);
    }
  });
}
function fn_4dfa9adc() {
  let local = document.querySelector(".hero__video");
  if (!local) {
    return;
  }
  if (local_70e2cb1e) {
    local.pause();
    local.classList.add("is-hidden");
    return;
  }
  local.muted = true;
  local.addEventListener("playing", () => local.classList.add("is-playing"), {
    once: true,
  });
  local.addEventListener("error", () => local.classList.add("is-hidden"), {
    once: true,
  });
  local.play().catch(() => local.classList.add("is-hidden"));
}
function fn_30ff386b() {
  document.querySelector("[data-preloader]")?.remove();
  document.documentElement.classList.remove("is-preloading");
  fn_4dfa9adc();
  fn_ae814367();
  fn_dfbab606();
  fn_7999f062();
  fn_0eca3cf9();
  fn_a1ee35ad();
  fn_5466d535();
  fn_54b763f9();
}
const local_70e2cb1e_2 = matchMedia("(prefers-reduced-motion: reduce)").matches;
const local_1f8ef8e5_2 = matchMedia("(max-width: 48rem)");
const local_35ae939b = matchMedia("(min-width: 769px)");
function fn_a779b6e5(arg, arg_2) {
  let local = arg.length;
  arg.forEach((arg, arg_2) => {
    arg.classList.toggle("swiper-slide-active", arg_2 === arg_2);
    arg.classList.toggle(
      "swiper-slide-prev",
      arg_2 === (arg_2 - 1 + local) % local,
    );
    arg.classList.toggle("swiper-slide-next", arg_2 === (arg_2 + 1) % local);
  });
}
function fn_37d90f2c(arg, arg_2, arg_3) {
  document.querySelector(arg)?.addEventListener("click", () => arg_3.prev());
  document.querySelector(arg_2)?.addEventListener("click", () => arg_3.next());
}
function fn_261d2aea(arg) {
  let local = document.querySelector(".nominations__swiper");
  let local_2 = local?.querySelector(".swiper-wrapper");
  if (!local || !local_2) {
    return;
  }
  let local_3 = [...local_2.querySelectorAll(".swiper-slide")];
  let local_4 = local_3.length;
  let local_5 = Math.min(3, Math.floor((local_4 - 1) / 2));
  let local_6 = 900;
  let local_7 = 0;
  let local_8 = false;
  local.classList.add("swiper-initialized", "swiper-horizontal");
  let local_9 = () => {
    let local = local_35ae939b.matches ? 3 : 1.72;
    let local_2 = local_35ae939b.matches ? 0 : -28;
    let local_3 = (local.clientWidth - (local - 1) * local_2) / local;
    return {
      size: local_3,
      gap: local_2,
      offset: (local.clientWidth - local_3) / 2,
    };
  };
  let local_10 = (arg, arg_2) => {
    let { size: local, gap: local_2, offset: local_3 } = local_9();
    for (let local of local_3) {
      local.style.width = `${local}px`;
      local.style.marginRight = local_2 ? `${local_2}px` : "";
    }
    local_2.style.transitionDuration = arg_2 ? `${local_6}ms` : "0ms";
    local_2.style.transform = `translate3d(${-(local_5 + arg) * (local + local_2) + local_3}px, 0px, 0px)`;
  };
  let local_11 = () => {
    let local = Array.from(
      {
        length: local_4,
      },
      (arg, arg_2) => local_3[(local_7 - local_5 + arg_2 + local_4) % local_4],
    );
    local_2.append(...local);
    local_10(0, false);
  };
  let local_12 = (arg) => {
    if (local_8) {
      return;
    }
    local_7 = (local_7 + arg + local_4) % local_4;
    fn_a779b6e5(local_3, local_7);
    arg(local_7);
    if (local_70e2cb1e_2) {
      local_11();
      return;
    }
    local_8 = true;
    local_10(arg, true);
    let local = () => {
      local_8 = false;
      local_11();
    };
    local_2.addEventListener("transitionend", local, {
      once: true,
    });
    setTimeout(() => local_8 && local(), local_6 + 100);
  };
  fn_a779b6e5(local_3, local_7);
  local_11();
  addEventListener("resize", () => local_10(0, false));
  let local_13 = {
    prev: () => local_12(-1),
    next: () => local_12(1),
    index: () => local_7,
  };
  fn_37d90f2c(
    ".nominations__arrow--prev",
    ".nominations__arrow--next",
    local_13,
  );
  for (let local of local_3) {
    local.addEventListener("click", () => {
      let local = local_3.indexOf(local);
      if (local === (local_7 + 1) % local_4) {
        local_12(1);
      } else if (local === (local_7 - 1 + local_4) % local_4) {
        local_12(-1);
      }
    });
  }
  return local_13;
}
function fn_0114bca7() {
  let local = document.querySelector(".legends__swiper");
  let local_2 = local?.querySelector(".swiper-wrapper");
  if (!local || !local_2) {
    return;
  }
  let local_3 = [...local_2.querySelectorAll(".swiper-slide")];
  let local_4 = local_70e2cb1e_2 ? 0 : 1100;
  let local_5 = 0;
  local.classList.add(
    "swiper-fade",
    "swiper-initialized",
    "swiper-horizontal",
    "swiper-watch-progress",
    "swiper-backface-hidden",
  );
  let local_6 = () => {
    let local = local.clientWidth;
    local.classList.toggle("swiper-autoheight", local_1f8ef8e5_2.matches);
    local_3.forEach((arg, arg_2) => {
      arg.style.width = `${local}px`;
      arg.style.opacity = arg_2 === local_5 ? "1" : "0";
      arg.style.transform = `translate3d(${-arg_2 * local}px, 0px, 0px)`;
      arg.classList.toggle("swiper-slide-visible", arg_2 === local_5);
      arg.classList.toggle("swiper-slide-fully-visible", arg_2 === local_5);
    });
    local_2.style.height = local_1f8ef8e5_2.matches
      ? `${local_3[local_5].offsetHeight}px`
      : "";
  };
  let local_7 = (arg) => {
    local_5 = (local_5 + arg + local_3.length) % local_3.length;
    for (let local of local_3) {
      local.style.transitionDuration = `${local_4}ms`;
    }
    fn_a779b6e5(local_3, local_5);
    local_3[local_5].classList.remove("swiper-slide-active");
    local_3[local_5].offsetWidth;
    local_3[local_5].classList.add("swiper-slide-active");
    local_6();
  };
  fn_a779b6e5(local_3, local_5);
  local_3[(local_5 - 1 + local_3.length) % local_3.length].classList.remove(
    "swiper-slide-prev",
  );
  local_6();
  addEventListener("resize", local_6);
  addEventListener("load", local_6, {
    once: true,
  });
  fn_37d90f2c(".legends__arrow--prev", ".legends__arrow--next", {
    prev: () => local_7(-1),
    next: () => local_7(1),
    index: () => local_5,
  });
}
function fn_4333a421() {
  fn_0114bca7();
  let local = document.querySelector("[data-nominations-current]");
  let local_2 = (arg, arg_2) =>
    local &&
    fn_1aa6cb2c(local, String(arg + 1).padStart(2, "0"), "nominations", arg_2);
  local_2(0, false);
  return fn_261d2aea((arg) => local_2(arg, true));
}
function fn_3f5ba14e(arg, arg_2) {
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
const local_cb6d7458 = "/_ne/api/polls/";
const local_720ac821 = fn_3f5ba14e("slay-parody:choices", {});
class clazz_162ecf40 extends Error {}
function fn_83bbd4fb(arg) {
  let local = arg;
  let local_2 = {};
  for (let [local, local_2] of Object.entries(local?.counts ?? {})) {
    if (typeof local_2 === "number" && Number.isFinite(local_2)) {
      local_2[local] = local_2;
    }
  }
  return {
    counts: local_2,
    voted: local?.voted === true,
  };
}
async function fn_5203ee9f(arg, arg_2) {
  let local;
  try {
    local = await fetch(local_cb6d7458 + arg, arg_2);
  } catch {
    throw new clazz_162ecf40();
  }
  if (local.ok || local.status === 409) {
    return fn_83bbd4fb(await local.json());
  }
  if (local.status === 404 || local.status >= 500) {
    throw new clazz_162ecf40();
  }
  throw Error(`poll ${arg}: HTTP ${local.status}`);
}
function fn_16dbb6fc(arg) {
  let local = local_720ac821.value[arg];
  return {
    counts: local
      ? {
          [local]: 1,
        }
      : {},
    voted: Boolean(local),
  };
}
function fn_74dfe63c(arg) {
  return local_720ac821.value[arg];
}
async function fn_b817c28e(arg) {
  try {
    return await fn_5203ee9f(arg);
  } catch (error) {
    if (error instanceof clazz_162ecf40) {
      return fn_16dbb6fc(arg);
    }
    throw error;
  }
}
async function fn_4d8fc00e(arg, arg_2) {
  let local = () => {
    local_720ac821.value[arg] ??= arg_2;
    local_720ac821.save();
  };
  try {
    let local = await fn_5203ee9f(arg, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        options: [arg_2],
      }),
    });
    local();
    return local;
  } catch (error) {
    if (!(error instanceof clazz_162ecf40)) {
      throw error;
    }
    local();
    return fn_16dbb6fc(arg);
  }
}
const local_eca8e8f7 = {
  pick: "Выбрать",
  results: "Итоги",
  yours: "Твой голос",
  back: "Все номинации",
  failed: "Голос не дошёл, попробуй ещё раз",
  confirm: (arg, arg_2) =>
    `${arg} в номинации ${arg_2.includes("«") ? arg_2 : `«${arg_2}»`}`,
};
const local_70e2cb1e_3 = matchMedia("(prefers-reduced-motion: reduce)").matches;
const local_edc72796 = (arg) => `slay-${arg.id}`;
function fn_4528cfdf(arg) {
  let local = arg % 100;
  let local_2 = arg % 10;
  if (local >= 11 && local <= 14) {
    return "голосов";
  }
  if (local_2 === 1) {
    return "голос";
  }
  if (local_2 >= 2 && local_2 <= 4) {
    return "голоса";
  }
  return "голосов";
}
function fn_5d9d1608(arg, arg_2) {
  let local = arg.nominees.map((arg) => arg_2.counts[arg.id] ?? 0);
  let local_2 = local.reduce((arg, arg_2) => arg + arg_2, 0) || 1;
  let local_3 = Math.max(...local);
  let local_4 = fn_74dfe63c(local_edc72796(arg));
  return arg.nominees.map((arg, arg_2) => ({
    nominee: arg,
    votes: local[arg_2],
    share: local[arg_2] / local_2,
    leader: local_3 > 0 && local[arg_2] === local_3,
    mine: arg.id === local_4,
  }));
}
function fn_c4e048c0(arg, arg_2 = false) {
  let local = document.createElement("span");
  local.className = arg_2 ? "spay-result spay-result--compact" : "spay-result";
  local.toggleAttribute("data-mine", arg.mine);
  local.toggleAttribute("data-leader", arg.leader);
  local.innerHTML =
    '<img class="spay-result__avatar" alt="" width="44" height="44"><span class="spay-result__body"><span class="spay-result__head"><span class="spay-result__name"></span><span class="spay-result__pct"></span></span><span class="spay-bar"><span class="spay-bar__fill"></span></span><span class="spay-result__votes"></span></span>';
  let local_2 = local.querySelector("img");
  if (arg.nominee.avatar) {
    local_2.src = arg.nominee.avatar;
  } else {
    local_2.remove();
  }
  local.querySelector(".spay-result__name").textContent = arg.mine
    ? `${arg.nominee.name} · ${local_eca8e8f7.yours}`
    : arg.nominee.name;
  local.querySelector(".spay-result__pct").textContent =
    `${Math.round(arg.share * 100)}%`;
  local.querySelector(".spay-result__votes").textContent =
    `${arg.votes.toLocaleString("ru-RU")} ${fn_4528cfdf(arg.votes)}`;
  local.style.setProperty("--share", String(arg.share));
  if (arg_2) {
    local_2.remove();
    local.querySelector(".spay-result__name").remove();
  }
  return local;
}
function fn_6a0a0d38(arg) {
  if (arg.avatar) {
    let local = document.createElement("img");
    local.className = "spay-avatar";
    local.src = arg.avatar;
    local.alt = "";
    return local;
  }
  let local = document.createElement("p");
  local.className = "spay-word";
  local.textContent = arg.name;
  local.style.setProperty("--chars", String(Math.max(arg.name.length, 2)));
  return local;
}
function fn_d00409be(arg, arg_2) {
  let local = document.querySelector("[data-nominate-modal]");
  let local_2 = local.querySelector("[data-nominate-dialog]");
  let local_3 = local.querySelector(".nominate-modal__grid");
  let local_4 = local.querySelector(".nominate-modal__title");
  let local_5 = local.querySelector(".nominate-modal__lead");
  let local_6 = local_3.querySelector(".nominate-modal__card");
  let local_7 = () =>
    [local_2, local.querySelector(".nominate-modal__body")].forEach(
      (arg) => (arg.scrollTop = 0),
    );
  let local_8 = [local_6.style.getPropertyValue("--card-decor")];
  local_6.remove();
  let local_9 = local_4.textContent;
  let local_10 = local_5.textContent;
  let local_11 = document.querySelector("[data-vote-flow-modal]");
  let local_12 = local_11.querySelector("[data-vote-flow-dialog]");
  let local_13 = local_11.querySelector("[data-vote-flow-view='confirm']");
  let local_14 = local_11.querySelector("[data-vote-flow-view='success']");
  let local_15 = local_11.querySelector("[data-spay-confirm]");
  let local_16 = local_11.querySelector("[data-spay-results]");
  let local_17 = local_11.querySelector("[data-vote-flow-confirm]");
  let local_18 = local_17.querySelector(".button-gem__text");
  let local_19 = local_18.textContent;
  let local_20 = document.createElement("button");
  local_20.type = "button";
  local_20.className = "spay-back";
  local_20.textContent = local_eca8e8f7.back;
  local_20.hidden = true;
  local.querySelector(".nominate-modal__header").prepend(local_20);
  let local_21 = null;
  let local_22;
  let local_23;
  let local_24 = false;
  let local_25 = (arg, arg_2, arg_3) => {
    let local = local_6.cloneNode(true);
    let local_2 = arg_3 % 2 ? "right" : "left";
    local.classList.remove(
      "nominate-modal__card--left",
      "nominate-modal__card--right",
      "is-voted",
    );
    local.classList.add(`nominate-modal__card--${local_2}`);
    local.style.setProperty(
      "--card-decor",
      local_8[0].replace(
        /card-decor-[ab]/,
        arg_3 % 2 ? "card-decor-b" : "card-decor-a",
      ),
    );
    local.querySelector(".nominate-modal__card-title").textContent = arg;
    let local_3 = local.querySelector(".nominate-modal__card-text");
    local_3.textContent = arg_2;
    local_3.hidden = !arg_2;
    let local_4 = local.querySelector(".nominate-modal__card-btn");
    for (let local of [
      "data-nominate-action",
      "data-nominee-id",
      "data-nomination-id",
      "data-nominate-title",
    ]) {
      local_4.removeAttribute(local);
    }
    local_4.setAttribute("aria-pressed", "false");
    local_4.querySelector(".button-gem__text").textContent =
      local_eca8e8f7.pick;
    return {
      item: local,
      button: local_4,
    };
  };
  let local_26 = () => {
    local_22 = undefined;
    local_20.hidden = true;
    local_4.textContent = local_9;
    local_5.textContent = local_10;
    local_3.classList.remove("spay-nominees");
    local_3.replaceChildren(
      ...arg.nominations.map((arg, arg_2) => {
        let { item: local, button: local_2 } = local_25(
          arg.title,
          arg.subtitle,
          arg_2,
        );
        if (fn_74dfe63c(local_edc72796(arg))) {
          local.classList.add("is-voted");
          local_2.querySelector(".button-gem__text").textContent =
            local_eca8e8f7.results;
        }
        local_2.addEventListener("click", () => local_27(arg));
        return local;
      }),
    );
    local_7();
  };
  let local_27 = async (arg) => {
    local_22 = arg;
    local_20.hidden = false;
    local_4.textContent = arg.title;
    local_5.textContent = arg.subtitle;
    local_3.classList.add("spay-nominees");
    let local = arg.nominees.map((arg, arg_2) => {
      let { item: local, button: local_2 } = local_25(arg.name, "", arg_2);
      local
        .querySelector(".nominate-modal__card-content")
        .prepend(fn_6a0a0d38(arg));
      if (!arg.avatar) {
        local.querySelector(".nominate-modal__card-title").remove();
      }
      local_2.addEventListener("click", () => local_32(arg, arg));
      return {
        item: local,
        button: local_2,
        nominee: arg,
      };
    });
    local_3.replaceChildren(...local.map((arg) => arg.item));
    local_7();
    let local_2 = await fn_b817c28e(local_edc72796(arg)).catch(() => {});
    if (local_22 !== arg || !local_2?.voted) {
      return;
    }
    let local_3 = fn_5d9d1608(arg, local_2);
    local.forEach(({ item: arg, button: arg_2 }, arg_3) => {
      let local = local_3[arg_3];
      arg.classList.toggle("is-voted", local.mine);
      arg_2.disabled = true;
      arg_2.querySelector(".button-gem__text").textContent =
        local_eca8e8f7.yours;
      arg_2.style.visibility = local.mine ? "" : "hidden";
      let local_2 = arg.querySelector(".nominate-modal__card-text");
      local_2.hidden = false;
      local_2.replaceChildren(fn_c4e048c0(local, true));
    });
  };
  let local_28 = () => {
    if (local.classList.contains("is-open")) {
      return;
    }
    local_21 =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    local_26();
    local.setAttribute("aria-hidden", "false");
    document.documentElement.classList.add("is-nominate-open");
    arg_2.onDialog(true);
    requestAnimationFrame(() => {
      local.classList.add("is-open");
      local_2.focus();
    });
  };
  let local_29 = () => {
    if (!local.classList.contains("is-open")) {
      return;
    }
    local.classList.remove("is-open");
    local.setAttribute("aria-hidden", "true");
    document.documentElement.classList.remove("is-nominate-open");
    arg_2.onDialog(false);
    local_21?.focus();
  };
  let local_30 = () => {
    if (local_22) {
      return local_26();
    }
    return local_29();
  };
  let local_31 = (arg) => {
    let local = () => {
      local_13.classList.toggle("is-active", arg === "confirm");
      local_13.setAttribute("aria-hidden", String(arg !== "confirm"));
      local_14.classList.toggle("is-active", arg === "success");
      local_14.setAttribute("aria-hidden", String(arg !== "success"));
      local_12.setAttribute(
        "aria-labelledby",
        arg === "confirm" ? "vote-flow-title" : "vote-flow-success-title",
      );
    };
    if (local_70e2cb1e_3 || !local_11.classList.contains("is-open")) {
      return local();
    }
    local_11.classList.add("is-switching");
    setTimeout(() => {
      local();
      requestAnimationFrame(() => local_11.classList.remove("is-switching"));
    }, 160);
  };
  let local_32 = (arg, arg_2) => {
    local_23 = {
      nomination: arg,
      nominee: arg_2,
    };
    local_15.textContent = local_eca8e8f7.confirm(arg_2.name, arg.title);
    local_18.textContent = local_19;
    local_31("confirm");
    local_11.removeAttribute("inert");
    local_11.setAttribute("aria-hidden", "false");
    document.documentElement.classList.add("is-vote-flow-open");
    requestAnimationFrame(() => {
      local_11.classList.add("is-open");
      local_12.focus();
    });
  };
  let local_33 = () => {
    if (!local_11.classList.contains("is-open")) {
      return;
    }
    local_11.classList.remove("is-open");
    local_11.setAttribute("aria-hidden", "true");
    local_11.setAttribute("inert", "");
    document.documentElement.classList.remove("is-vote-flow-open");
    local_17.disabled = false;
    local_24 = false;
    local_23 = undefined;
    local_31("confirm");
    local_2.focus();
  };
  let local_34 = async () => {
    if (!local_23 || local_24) {
      return;
    }
    local_24 = true;
    local_17.disabled = true;
    let { nomination: local, nominee: local_2 } = local_23;
    try {
      let local = await fn_4d8fc00e(local_edc72796(local), local_2.id);
      local_16.replaceChildren(
        ...fn_5d9d1608(local, local).map((arg) => fn_c4e048c0(arg)),
      );
      local_31("success");
      local_27(local);
      arg_2.onVoted();
    } catch {
      local_15.textContent = local_eca8e8f7.failed;
    } finally {
      local_24 = false;
      local_17.disabled = false;
    }
  };
  local_20.addEventListener("click", local_26);
  document.addEventListener("click", (arg) => {
    let local = arg.target;
    if (!local) {
      return;
    }
    if (local.closest("[data-nominate-open], a[href='#nominate']")) {
      arg.preventDefault();
      local_28();
    } else if (local.closest("[data-nominate-close]")) {
      arg.preventDefault();
      local_30();
    } else if (
      local.closest("[data-vote-flow-close]") &&
      local_11.contains(local)
    ) {
      arg.preventDefault();
      local_33();
    } else if (local.closest("[data-vote-flow-confirm]")) {
      arg.preventDefault();
      local_34();
    } else if (local.closest("[data-vote-flow-home]")) {
      arg.preventDefault();
      local_33();
      local_26();
    }
  });
  document.addEventListener("keydown", (arg) => {
    if (arg.key !== "Escape") {
      return;
    }
    if (local_11.classList.contains("is-open")) {
      local_33();
    } else {
      local_30();
    }
  });
  for (let local of document.querySelectorAll(
    ".nominations__slide[data-nomination]",
  )) {
    local.addEventListener(
      "click",
      () => {
        if (!local.classList.contains("swiper-slide-active")) {
          return;
        }
        let local = arg.nominations.find(
          (arg) => arg.id === local.dataset.nomination,
        );
        if (!local) {
          return;
        }
        local_28();
        local_27(local);
      },
      {
        capture: true,
      },
    );
  }
  return {
    isOpen: () =>
      local.classList.contains("is-open") ||
      local_11.classList.contains("is-open"),
  };
}
const local_fd2c138f = Date.parse("2027-03-01T00:00:00+03:00");
function fn_cb7513ef() {
  let local = document.querySelector(".hero");
  if (!local || Date.now() >= local_fd2c138f) {
    return;
  }
  let local_2 = document.createElement("a");
  local_2.className = "ne-yatz-panel spay-yatz";
  local_2.href =
    "https://yatz.ru/?utm_source=neyoutube&utm_medium=easter-egg&utm_campaign=sley";
  local_2.target = "_blank";
  local_2.rel = "noopener";
  local_2.setAttribute(
    "aria-label",
    "Реклама. Премия YATZ 2026. Голосуй за своих блогеров до 28 февраля",
  );
  local_2.innerHTML =
    '<span class="ne-yatz-hall"></span><span class="ne-yatz-wordmark"></span><span class="ne-yatz-chip">Реклама</span>' +
    '<span class="ne-yatz-panel-copy"><span class="ne-yatz-title">Премия YATZ 2026</span><span class="ne-yatz-pitch">Голосуй за своих блогеров до 28 февраля</span></span>' +
    '<span class="ne-yatz-cta">Голосовать</span>';
  local_2.toggleAttribute("data-ne-yatz-live", true);
  local.after(local_2);
}
let local_9b12006c = false;
function fn_82e3bfcd() {
  if (local_9b12006c) {
    return;
  }
  local_9b12006c = true;
  fn_31ee8fe6();
}
function fn_2fd0cee6(arg) {
  if (parent !== window) {
    parent.postMessage(arg, location.origin);
  }
}
async function fn_446a6907() {
  fn_30ff386b();
  fn_4333a421();
  fn_cb7513ef();
  let local = fn_d00409be(await fn_0ab3bc2d(), {
    onVoted: () =>
      fn_2fd0cee6({
        type: "spay:voted",
      }),
    onDialog: (arg) =>
      fn_2fd0cee6({
        type: "spay:dialog",
        open: arg,
      }),
  });
  addEventListener(
    "keydown",
    (arg) => {
      if (
        arg.key === "Escape" &&
        !local.isOpen() &&
        !document.documentElement.classList.contains("is-header-menu-open")
      ) {
        fn_2fd0cee6({
          type: "spay:close",
        });
      }
    },
    true,
  );
}
function fn_7b065042() {
  let local = Object.assign(document.createElement("script"), {
    type: "module",
    src: "./shared/event.js",
  });
  local.addEventListener("load", fn_82e3bfcd);
  document.head.append(
    Object.assign(document.createElement("link"), {
      rel: "stylesheet",
      href: "./styles/event.css",
    }),
    local,
  );
}
if (document.documentElement.hasAttribute("data-spay")) {
  fn_446a6907();
  fn_7b065042();
} else {
  fn_0ab3bc2d().then((arg) => fn_490b790e(arg, fn_82e3bfcd));
}
