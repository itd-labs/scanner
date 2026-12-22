const local_57c2566b = new Set([
  "Escape",
  "Shift",
  "Control",
  "Alt",
  "Meta",
  "CapsLock",
]);
const local_e5c95ba5 = (arg) => !local_57c2566b.has(arg);
function fn_31ee8fe6() {
  window.dispatchEvent(new CustomEvent("ne:yatz"));
}
function fn_68d55874() {
  return [...document.querySelectorAll("yt-image-banner-view-model img")];
}
function fn_5b849aae(arg) {
  return fn_68d55874().map((arg) => {
    let local = arg();
    local.classList.add("ne-banner-overlay");
    arg.after(local);
    return local;
  });
}
const local_99b9de68 = (arg) => new Promise((arg) => setTimeout(arg, arg));
const local_70e2cb1e = matchMedia("(prefers-reduced-motion: reduce)").matches;
const local_bd57a61f = "./assets/kris-banner.webp";
const local_dd19ebf3 = "./assets/kris-lie.webp";
const local_84f9fed6 = "./assets/kris-point.webp";
const local_a7c3e52c = "./assets/kris-pose.webp";
const local_45a0c4f7 = "./assets/novki-banner.webp";
const local_572e2134 = "./assets/novki-lie.webp";
const local_38844c47 = "./assets/novki-pose.webp";
const local_2229ff7e = "./assets/novki-squat.webp";
const local_310ed985 = "./assets/rice.mp3";
const local_336acec2 = "./assets/water.mp3";
const local_f06debfc = 0.3;
function fn_81843a8b(arg, arg_2) {
  return Object.assign(document.createElement("p"), {
    className: arg,
    textContent: arg_2,
  });
}
function fn_55d105bb(arg, arg_2) {
  return Object.assign(new Image(), {
    src: arg,
    alt: "",
    className: arg_2,
    draggable: false,
  });
}
function fn_0dd46f1a(arg) {
  let local = document.createElement("div");
  let local_2 = document.createElement("div");
  local_2.className = "ne-beast-shade";
  let local_3 = document.createElement("div");
  local_3.className = "ne-beast-letter ne-banner-enter";
  local_3.append(
    fn_81843a8b("ne-beast-greeting", arg.greeting),
    fn_81843a8b("ne-beast-message", arg.message),
    fn_81843a8b("ne-beast-signature", arg.signature),
  );
  local.append(
    local_2,
    local_3,
    fn_55d105bb(
      local_45a0c4f7,
      "ne-beast-stand ne-beast-novki ne-banner-enter",
    ),
    fn_55d105bb(local_bd57a61f, "ne-beast-stand ne-beast-kris ne-banner-enter"),
  );
  return local;
}
const local_72868016 = (arg) => {
  let local = arg?.getBoundingClientRect();
  if (
    local &&
    local.width > 0 &&
    local.left >= 0 &&
    local.right <= innerWidth
  ) {
    return local;
  }
};
const local_0a5adee1 = (arg) =>
  [...document.querySelectorAll(arg)].map(local_72868016).find(Boolean);
function fn_ea3fb2e4() {
  return [...document.querySelectorAll("ytd-item-section-renderer")].flatMap(
    (arg) => {
      let local = arg.getBoundingClientRect();
      let local_2 = [...(arg.querySelector("#items")?.children ?? [])].filter(
        (arg) => {
          let local = local_72868016(arg);
          return local && local.right <= local.right + 1;
        },
      );
      if (!local_2.length || !local.height) {
        return [];
      }
      let local_3 = local_2[0].getBoundingClientRect().top;
      let local_4 = local_2.filter(
        (arg) => Math.abs(arg.getBoundingClientRect().top - local_3) < 2,
      );
      return [
        {
          box: local,
          heading: local_72868016(arg.querySelector("h2")),
          title: local_72868016(arg.querySelector("h2 span")),
          cards: local_4,
        },
      ];
    },
  );
}
const local_8f248688 = (arg) => arg[Math.floor((arg.length - 1) / 2)];
const local_1bf5e81b = () =>
  [...document.querySelectorAll("yt-decorated-avatar-view-model img")].find(
    (arg) => local_72868016(arg),
  );
const local_108da8d1 = (arg) => {
  let local = fn_ea3fb2e4()[2]?.cards[arg]?.querySelector("img");
  if (local?.currentSrc) {
    return local;
  }
};
const local_f1c5aa21 = (arg, arg_2) => (arg, arg_2) => {
  let local = fn_ea3fb2e4()[arg];
  let local_2 =
    local &&
    local_72868016(
      arg_2(local.cards)?.querySelector("a.ytLockupViewModelContentImage"),
    );
  if (!local || !local_2) {
    return;
  }
  let local_3 = arg_2 ? 0 : 8;
  let local_4 = Math.min(
    local_2.width * 0.8,
    (local_2.top - local.box.top + local_3 - 6) / arg,
  );
  let local_5 = (arg_2 ? local.title : local.heading)?.right ?? 0;
  let local_6 = Math.max(
    local_2.left + local_2.width * 0.45,
    local_5 + 12 + local_4 * 0.36,
  );
  let local_7 = arg_2 ? innerWidth - 8 : local_2.right + 12;
  if (local_6 + local_4 * 0.64 > local_7) {
    return undefined;
  }
  return {
    x: local_6,
    y: local_2.top + local_3,
    height: local_4 * arg,
  };
};
const local_774ad5cb = [
  {
    src: local_a7c3e52c,
    contact: {
      x: 0.51,
      y: 0.99,
      span: 0.8,
    },
    holds: {
      from: () => local_108da8d1(1),
      palms: [
        {
          x: 0.43,
          y: 0.056,
        },
        {
          x: 0.13,
          y: 0.38,
        },
      ],
      head: {
        x: 0.5,
        y: 0.225,
      },
    },
    host: () => local_1bf5e81b()?.closest("#page-header") ?? null,
    at: (arg, arg_2) => {
      let local = local_1bf5e81b()
        ?.closest("yt-decorated-avatar-view-model")
        ?.getBoundingClientRect();
      let local_2 = local_0a5adee1("#tabsContainer");
      if (arg_2 || !local || !local_2) {
        return;
      }
      let local_3 = local_2.top - local.top;
      return {
        x: local_2.right - 0.49 * (local_3 / arg) - 24,
        y: local_2.top,
        height: local_3,
      };
    },
  },
  {
    src: local_84f9fed6,
    contact: {
      x: 0.33,
      y: 0.97,
      span: 0.7,
    },
    at: (arg, arg_2) => {
      let local = local_0a5adee1("ytd-channel-video-player-renderer");
      if (arg_2 || !local || local.width < 1000) {
        return;
      }
      let local_2 = local.height * 0.5;
      return {
        x: local.right - local_2 * 0.67 - 16,
        y: local.bottom,
        height: local_2 * arg,
      };
    },
  },
  {
    src: local_572e2134,
    contact: {
      x: 0.36,
      y: 0.96,
      span: 0.75,
    },
    at: local_f1c5aa21(0, local_8f248688),
  },
  {
    src: local_dd19ebf3,
    contact: {
      x: 0.345,
      y: 0.96,
      span: 0.75,
    },
    at: local_f1c5aa21(1, (arg) => arg.at(-2) ?? arg[0]),
  },
  {
    src: local_38844c47,
    contact: {
      x: 0.17,
      y: 0.99,
      span: 0.3,
    },
    holds: {
      from: () => local_108da8d1(0),
      palms: [
        {
          x: 0.64,
          y: 0.057,
        },
        {
          x: 0.117,
          y: 0.39,
        },
      ],
      head: {
        x: 0.455,
        y: 0.2,
      },
    },
    at: (arg, arg_2) => {
      let local = fn_ea3fb2e4()[2];
      let local_2 = local_72868016(local?.cards[0]?.querySelector("img"));
      let local_3 = local_72868016(local?.cards[0]?.querySelector("button"));
      if (arg_2 || !local || !local_2 || !local_3) {
        return;
      }
      let local_4 = local_2.left - 4;
      let local_5 = Math.min(
        local_3.bottom - local.box.top - 12,
        (local_4 - local.box.left + 44) * arg,
      );
      return {
        x: local_4 - 0.83 * (local_5 / arg),
        y: local_3.bottom,
        height: local_5,
      };
    },
  },
  {
    src: local_2229ff7e,
    contact: {
      x: 0.5,
      y: 0.82,
      span: 0.8,
    },
    at: () => {
      let local = fn_ea3fb2e4()[3];
      let local_2 = local && local_72868016(local.cards[0]);
      if (!local || !local_2) {
        return;
      }
      return {
        x: local_2.left + local_2.width / 2,
        y: local_2.top,
        height: Math.min(90, (local_2.top - local.box.top) / 0.82 - 6),
      };
    },
  },
];
async function fn_4a258991() {
  let local = document.createElement("div");
  local.className = "ne-beast-guests";
  document.body.append(local);
  let local_2 = await Promise.all(
    local_774ad5cb.map(async (arg, arg_2) => {
      let local = fn_55d105bb(arg.src, "ne-beast-guest ne-banner-enter");
      let local_2 = document.createElement("div");
      local_2.className = "ne-beast-contact ne-banner-enter";
      let local_3 =
        arg.holds && fn_55d105bb("", "ne-beast-held ne-banner-enter");
      let local_4 = local_3 ? [local_2, local_3, local] : [local_2, local];
      for (let local of local_4) {
        local.style.setProperty("--ne-delay", `${300 + arg_2 * 140}ms`);
      }
      await local.decode().catch(() => {});
      return {
        guest: arg,
        image: local,
        shadow: local_2,
        held: local_3,
        nodes: local_4,
        aspect: local.naturalHeight / local.naturalWidth || 1,
      };
    }),
  );
  let local_3 = new Map();
  let local_4 = () => {
    let local = innerWidth < 700;
    for (let {
      guest: local,
      image: local_2,
      shadow: local_3,
      held: local_4,
      nodes: local_5,
      aspect: local_6,
    } of local_2) {
      let local = local.at(local_6, local);
      let local_2 = local.host?.() ?? local;
      let local_3 = local.holds?.from();
      if (local_3.get(local) !== local_3) {
        local_3.get(local)?.classList.remove("ne-beast-robbed");
      }
      if (!local || local.height < 24 || (local.holds && !local_3)) {
        local_5.forEach((arg) => arg.remove());
        local_3.get(local)?.classList.remove("ne-beast-robbed");
        local_3.delete(local);
        continue;
      }
      if (local_3) {
        local_3.classList.add("ne-beast-robbed");
        local_3.set(local, local_3);
      }
      if (local_2.parentElement !== local_2) {
        local_2.append(...local_5);
      }
      let local_4 =
        local_2 === local
          ? {
              left: -scrollX,
              top: -scrollY,
            }
          : local_2.getBoundingClientRect();
      let local_5 = local.height / local_6;
      let local_6 = local.x - local_4.left;
      let local_7 = local.y - local_4.top;
      let local_8 = {
        left: local_6 - local.contact.x * local_5,
        top: local_7 - local.contact.y * local.height,
        height: local.height,
      };
      Object.assign(local_2.style, {
        left: `${local_8.left}px`,
        top: `${local_8.top}px`,
        height: `${local_8.height}px`,
      });
      if (local.holds && local_4 && local_3) {
        let [local, local_2] = local.holds.palms.map((arg) => ({
          x: arg.x * local_5,
          y: arg.y * local.height,
        }));
        let local_3 = {
          x: local.holds.head.x * local_5,
          y: local.holds.head.y * local.height,
        };
        let local_4 = Math.hypot(local.x - local_2.x, local.y - local_2.y) / 2;
        let local_5 = {
          x: (local_2.y - local.y) / (2 * local_4),
          y: (local.x - local_2.x) / (2 * local_4),
        };
        let local_6 = {
          x: (local.x + local_2.x) / 2,
          y: (local.y + local_2.y) / 2,
        };
        if (
          (local_3.x - local_6.x) * local_5.x +
            (local_3.y - local_6.y) * local_5.y >
          0
        ) {
          local_5 = {
            x: -local_5.x,
            y: -local_5.y,
          };
        }
        let local_7 = Math.hypot(local_4, local_4 * 0.5);
        if (local_4.src !== local_3.currentSrc) {
          local_4.src = local_3.currentSrc;
        }
        Object.assign(local_4.style, {
          left: `${local_8.left + local_6.x + local_5.x * local_4 * 0.5 - local_7}px`,
          top: `${local_8.top + local_6.y + local_5.y * local_4 * 0.5 - local_7}px`,
          width: `${local_7 * 2}px`,
        });
      }
      let local_9 = local_5 * local.contact.span;
      Object.assign(local_3.style, {
        left: `${local_6 - local_9 / 2}px`,
        top: `${local_7 - 4}px`,
        width: `${local_9}px`,
      });
    }
  };
  local_4();
  new ResizeObserver(local_4).observe(document.body);
  addEventListener("resize", local_4);
  addEventListener("scroll", local_4, {
    capture: true,
    passive: true,
  });
}
function fn_b24a46a8() {
  let local = Object.assign(new Audio(local_310ed985), {
    loop: true,
    volume: local_f06debfc,
  });
  let local_2 = new AbortController();
  let local_3 = () =>
    void local.play().then(
      () => local_2.abort(),
      () => {},
    );
  addEventListener("pointerdown", local_3, {
    capture: true,
    signal: local_2.signal,
  });
  addEventListener(
    "keydown",
    (arg) => arg.isTrusted && local_e5c95ba5(arg.key) && local_3(),
    {
      capture: true,
      signal: local_2.signal,
    },
  );
}
function fn_e3c686f1() {
  let local = new Audio(local_336acec2);
  document.addEventListener("click", (arg) => {
    if (!arg.target.closest?.(".ne-beast-stand, .ne-beast-guest")) {
      return;
    }
    local.currentTime = 0;
    local.play().catch(() => {});
  });
}
const local_b6aab1c4 = await fetch(
  new URL("./assets/text.json", import.meta.url),
).then((arg) => arg.json());
await local_99b9de68(700);
fn_5b849aae(() => fn_0dd46f1a(local_b6aab1c4));
fn_4a258991();
fn_b24a46a8();
fn_e3c686f1();
fn_31ee8fe6();
