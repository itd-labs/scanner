async function fn_3544d7cd(arg) {
  try {
    let local = await fetch(`/_ne/live/${arg}`, {
      signal: AbortSignal.timeout(8000),
    });
    if (local.ok) {
      return await local.json();
    }
    return undefined;
  } catch {
    return;
  }
}
const local_c3a69915 = async (arg) => ({
  channels: {},
  top: [],
  ...(await fn_3544d7cd(arg ? `twitch/${arg}` : "twitch")),
});
const local_be18e50c = (arg) => fn_3544d7cd(`chat/${arg}`);
const local_480f8171 = async (arg) => (await local_be18e50c(arg)) ?? [];
let local_c5eaa041 = "";
let local_f06debfc = 0;
let local_9b12006c = false;
async function fn_54a3771c(arg) {
  try {
    if (Date.now() < local_f06debfc) {
      let local = await fetch(local_c5eaa041, {
        signal: AbortSignal.timeout(8000),
      });
      if (local.ok) {
        return await local.json();
      }
    }
    let local = await fetch(
      `/_ne/live/chat/${arg}/recent${local_9b12006c ? "?here" : ""}`,
      {
        signal: AbortSignal.timeout(8000),
      },
    );
    let local_2 = Number(new URL(local.url).searchParams.get("again"));
    local_c5eaa041 = local.url;
    local_f06debfc = local_2 ? Date.now() + local_2 * 1000 : 0;
    if (local.ok) {
      return await local.json();
    }
    return undefined;
  } catch {
    local_9b12006c = true;
    local_f06debfc = 0;
    return;
  }
}
const local_f06debfc_2 = 8000;
const local_f06debfc_3 = 300000;
function fn_ebec4c17(arg, arg_2, arg_3) {
  let local;
  let local_2;
  let local_3 = 0;
  let local_4 = () => {
    local?.close();
    local = undefined;
    clearTimeout(local_2);
    arg_3(false);
  };
  let local_5 = () => {
    if (local || document.hidden) {
      return;
    }
    let local = new EventSource(`/_ne/live/chat/${arg}/stream`);
    local = local;
    let local_2 = false;
    local.onopen = () => {
      if (local !== local) {
        return;
      }
      local_2 = true;
      local_3 = 0;
      arg_3(true);
    };
    local.onmessage = ({ data: arg }) => arg_2(String(arg));
    local.onerror = () => {
      if (local !== local) {
        return;
      }
      local_4();
      local_3 = local_2 ? 0 : local_3 + 1;
      local_2 = setTimeout(
        local_5,
        Math.min(local_f06debfc_2 * 2 ** local_3, local_f06debfc_3) *
          (1 + Math.random()),
      );
    };
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      return local_4();
    }
    return local_5();
  });
  local_5();
}
const local_f6122b17 = async (arg) =>
  (await fn_3544d7cd(`badges/${arg}`)) ?? {};
const local_a50b628f = (arg) => fn_3544d7cd(`home/${arg}`);
const local_2cae01a0 = document.documentElement;
const local_33db5249 = (arg, arg_2 = document) => arg_2.querySelector(arg);
const local_04ce3e42 = (arg, arg_2 = document) => [
  ...arg_2.querySelectorAll(arg),
];
function fn_95a82061(arg) {
  let local = document.createElement("template");
  local.innerHTML = arg;
  return local.content.firstElementChild;
}
function fn_9f502948(arg, arg_2) {
  if (arg && arg.textContent !== arg_2) {
    arg.textContent = arg_2;
  }
}
function fn_aa1b52f0(arg, arg_2, arg_3) {
  if (!arg) {
    return () => {};
  }
  let local = arg.className;
  arg.classList.remove(...arg_2);
  arg.classList.add(...arg_3);
  return () => (arg.className = local);
}
const local_65cd3eb6 = "Войти через ИТД";
const local_846fbd35 = {
  out: "Выйти",
  nameless: "Пользователь ИТД",
};
const local_85035420 = {
  signIn: false,
  me: null,
  banned: false,
};
let local_657db3b7;
const local_0f018a95 = [];
const local_7606a5dc = (arg) => {
  local_657db3b7 = arg;
  local_2cae01a0.toggleAttribute("data-ne-tl-in", local_92fc2ec9());
  for (let local of local_0f018a95) {
    local(arg);
  }
};
var local_92fc2ec9 = () => Boolean(local_657db3b7?.me?.signedIn);
const local_24d491de = () => Boolean(local_657db3b7?.signIn);
const local_6955aa52 = (arg) => {
  if (arg?.name) {
    return `@${arg.name}`;
  }
  return local_846fbd35.nameless;
};
function fn_103af4c0(arg) {
  local_0f018a95.push(arg);
  if (local_657db3b7) {
    arg(local_657db3b7);
  }
}
function fn_3daf4b26() {
  let local = document.createElement("form");
  local.method = "post";
  local.action = "/auth/itd/start";
  local.hidden = true;
  let local_2 = document.createElement("input");
  local_2.name = "return";
  local_2.value = location.pathname + location.search;
  local.append(local_2);
  document.body.append(local);
  local.submit();
}
function fn_6000ecac() {
  if (local_657db3b7) {
    local_7606a5dc({
      ...local_657db3b7,
      me: {
        signedIn: false,
      },
      banned: false,
      mod: false,
    });
  }
}
async function fn_7b362dc2() {
  await fetch("/auth/itd/logout", {
    method: "POST",
  });
  fn_6000ecac();
}
function fn_b1f0e7f8() {
  let local = local_33db5249('[data-a-target="user-card"]');
  let local_2 = local_33db5249(
    '[data-a-target="login-button"]',
    local ?? undefined,
  );
  let local_3 = local_33db5249(
    '[data-a-target="signup-button"]',
    local ?? undefined,
  )?.parentElement;
  let local_4 = local_33db5249(
    '[data-a-target="tw-core-button-label-text"]',
    local_2 ?? undefined,
  );
  if (!local || !local_2 || !local_4) {
    return;
  }
  let local_5 = local_4.textContent ?? "";
  let local_6 = Object.assign(document.createElement("span"), {
    className: "ne-tl-me",
    hidden: true,
  });
  local.prepend(local_6);
  local_2.addEventListener("click", (arg) => {
    if (!local_92fc2ec9()) {
      return;
    }
    arg.preventDefault();
    local_2.disabled = true;
    fn_7b362dc2().finally(() => (local_2.disabled = false));
  });
  fn_103af4c0(({ me: arg, signIn: arg_2 }) => {
    let local = Boolean(arg?.signedIn);
    local_6.hidden = !local;
    fn_9f502948(
      local_6,
      [arg?.emoji, local_6955aa52(arg)].filter(Boolean).join("./entry-13.js"),
    );
    fn_9f502948(
      local_4,
      local ? local_846fbd35.out : arg_2 ? local_65cd3eb6 : local_5,
    );
    if (local_3) {
      local_3.hidden = local || arg_2;
    }
  });
}
function fn_14f8161d(arg) {
  if (/^#itd-(in|error|cancel)$/.test(location.hash)) {
    history.replaceState(
      history.state,
      "",
      location.pathname + location.search,
    );
  }
  fn_b1f0e7f8();
  fetch(`/_ne/api/chat/${arg}`)
    .then((arg) => {
      if (arg.ok) {
        return arg.json();
      }
      return local_85035420;
    })
    .catch(() => local_85035420)
    .then(local_7606a5dc);
}
const local_099654b7 = {
  light: [241, 241, 241],
  dark: [17, 17, 17],
  red: [238, 35, 45],
};
const local_2d3b5f59 = [214, 52, 32];
const local_a1e12a9e = new Map();
const local_f06debfc_4 = 0.6;
function fn_cb1cf59e(arg) {
  let local = local_a1e12a9e.get(arg);
  if (local) {
    return local;
  }
  let local_2 = fetch(arg)
    .then((arg) => arg.blob())
    .then((arg) =>
      createImageBitmap(arg, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
      }),
    );
  local_a1e12a9e.set(arg, local_2);
  return local_2;
}
const local_3b3c0891 = () => fn_cb1cf59e("./assets/signature.webp");
const local_16468f59 = {
  width: 0.03,
  top: 0.67,
};
async function fn_a7c545cc() {
  let local = await local_3b3c0891();
  let local_2 = Math.round(local.width * 0.585);
  let local_3 = {
    premultiplyAlpha: "none",
    colorSpaceConversion: "none",
  };
  let local_4 = await createImageBitmap(
    local,
    local_2,
    0,
    local.width - local_2,
    local.height,
    local_3,
  );
  let local_5 = new OffscreenCanvas(local_4.width, local_4.height);
  let local_6 = local_5.getContext("2d");
  local_6.drawImage(local_4, 0, 0);
  let local_7 = Math.round(local_4.height * local_16468f59.top);
  local_6.clearRect(
    0,
    local_7,
    Math.round(local_4.width * local_16468f59.width),
    local_4.height - local_7,
  );
  return createImageBitmap(local_5, local_3);
}
function fn_9ef29470(arg, arg_2) {
  window.addEventListener("pointermove", (arg) => {
    if ((!arg.buttons && arg.pointerType === "mouse") || !arg.offsetWidth) {
      return;
    }
    let local = arg.getBoundingClientRect();
    let local_2 = arg.width / arg.offsetWidth;
    let local_3 = arg.clientX - local.left - local.width / 2;
    let local_4 = arg.clientY - local.top - local.height / 2;
    let local_5 = -(parseFloat(arg.style.rotate) || 0) * (Math.PI / 180);
    let local_6 =
      arg.width / 2 +
      (local_3 * Math.cos(local_5) - local_4 * Math.sin(local_5)) * local_2;
    let local_7 =
      arg.height / 2 +
      (local_3 * Math.sin(local_5) + local_4 * Math.cos(local_5)) * local_2;
    let local_8 = 16 * local_2;
    if (
      local_6 < -local_8 ||
      local_7 < -local_8 ||
      local_6 > arg.width + local_8 ||
      local_7 > arg.height + local_8
    ) {
      return;
    }
    let local_9 = arg_2.createRadialGradient(
      local_6,
      local_7,
      0,
      local_6,
      local_7,
      local_8,
    );
    local_9.addColorStop(0, "rgb(0 0 0 / 0.4)");
    local_9.addColorStop(1, "rgb(0 0 0 / 0)");
    arg_2.globalCompositeOperation = "destination-out";
    arg_2.fillStyle = local_9;
    arg_2.fillRect(
      local_6 - local_8,
      local_7 - local_8,
      local_8 * 2,
      local_8 * 2,
    );
  });
}
async function fn_705adc1e(
  arg,
  arg_2,
  arg_3,
  {
    isInstant: arg_4 = false,
    isRubbable: arg_5 = true,
    hasHair: arg_6 = false,
    from: arg_7 = 0,
  } = {},
) {
  let local = arg.getContext("2d", {
    willReadFrequently: true,
  });
  let local_2 = Math.min(
    1,
    (arg.offsetWidth * Math.max(2, devicePixelRatio)) / arg_2.width,
  );
  arg.width = Math.max(1, Math.round(arg_2.width * local_2));
  arg.height = Math.max(1, Math.round(arg_2.height * local_2));
  local.imageSmoothingQuality = "high";
  local.drawImage(arg_2, 0, 0, arg.width, arg.height);
  let local_3 = local.getImageData(0, 0, arg.width, arg.height);
  let { data: local_4 } = local_3;
  let local_5 = local_4.length / 4;
  let local_6 = new Float32Array(local_5);
  let local_7 = new Uint8Array(local_5);
  let [local_8, local_9, local_10] = local_099654b7[arg_3];
  for (let local = 0; local < local_5; local++) {
    local_6[local] =
      Math.max(0, (local_4[local * 4] / 255 - arg_7) / (1 - arg_7)) * 0.96;
    local_7[local] = local_4[local * 4 + 3];
    local_4.set(
      arg_6 && local_4[local * 4 + 1] > 127
        ? local_2d3b5f59
        : [local_8, local_9, local_10],
      local * 4,
    );
    local_4[local * 4 + 3] = 0;
  }
  let local_11 = (arg) => {
    for (let local = 0; local < local_5; local++) {
      if (local_7[local]) {
        local_4[local * 4 + 3] =
          local_7[local] *
          Math.min(1, Math.max(0, (arg - local_6[local]) / 0.04));
      }
    }
    local.putImageData(local_3, 0, 0);
  };
  let local_12 = arg_4 ? 0 : local_2889659d(arg.offsetWidth);
  let local_13 = performance.now();
  await new Promise((arg) => {
    let local = (arg) => {
      let local = local_12
        ? Math.min(1, Math.max(0, arg - local_13) / local_12)
        : 1;
      local_11(local);
      if (local < 1) {
        requestAnimationFrame(local);
      } else {
        arg();
      }
    };
    requestAnimationFrame(local);
  });
  if (arg_5) {
    fn_9ef29470(arg, local);
  }
}
var local_2889659d = (arg) => Math.min(1500, Math.max(350, (arg / 420) * 2600));
const local_f8e17045 = "./assets/banned.webp";
const local_99a4d439 = {
  title: "Канал заблокирован",
  reason: "Причина",
};
const local_f06debfc_5 = 120;
const local_70e2cb1e = matchMedia("(prefers-reduced-motion: reduce)").matches;
const local_b81634d5 = (arg, arg_2) =>
  Object.assign(document.createElement(arg), {
    className: arg_2,
  });
const local_4cfff219 = local_b81634d5("div", "ne-tl-blocked");
const local_d393668a = local_b81634d5("div", "ne-tl-blocked-backdrop");
const local_626c0f0b = local_b81634d5("h2", "ne-tl-blocked-title");
const local_925cf9ef = local_b81634d5("canvas", "ne-tl-blocked-word");
const local_7a1d3f6a = local_b81634d5("canvas", "ne-tl-blocked-chubrik");
const local_6dc70c12 = local_b81634d5("div", "ne-tl-blocked-why");
const local_0d12f485 = local_b81634d5("span", "ne-tl-blocked-label");
const local_0f1f4661 = local_b81634d5("p", "ne-tl-blocked-reason");
local_626c0f0b.ariaLabel = local_99a4d439.title;
local_626c0f0b.append(local_925cf9ef, local_7a1d3f6a);
local_0d12f485.textContent = local_99a4d439.reason;
local_6dc70c12.append(local_0d12f485, local_0f1f4661);
local_4cfff219.append(local_d393668a, local_626c0f0b, local_6dc70c12);
let local_9b12006c_2 = false;
const local_3b8c3037 = () =>
  local_6dc70c12.toggleAttribute(
    "data-scroll",
    local_6dc70c12.scrollHeight > local_6dc70c12.clientHeight + 1,
  );
new ResizeObserver(local_3b8c3037).observe(local_6dc70c12);
async function fn_d9107111() {
  local_9b12006c_2 = true;
  let [local, local_2] = await Promise.all([
    fn_cb1cf59e(local_f8e17045),
    fn_a7c545cc(),
  ]);
  local_925cf9ef.style.aspectRatio = `${local.width} / ${local.height}`;
  local_7a1d3f6a.style.aspectRatio = `${local_2.width} / ${local_2.height}`;
  local_4cfff219.toggleAttribute("data-ready", true);
  await fn_705adc1e(local_925cf9ef, local, "light", {
    isInstant: local_70e2cb1e,
    isRubbable: false,
  });
  await fn_705adc1e(local_7a1d3f6a, local_2, "light", {
    isInstant: local_70e2cb1e,
    isRubbable: false,
    hasHair: true,
    from: local_f06debfc_4,
  });
}
function fn_6c760ba7(arg, arg_2, arg_3) {
  local_2cae01a0.toggleAttribute("data-ne-tl-blocked", Boolean(arg));
  if (!arg || !arg_2) {
    local_4cfff219.remove();
    local_9b12006c_2 = false;
    return;
  }
  local_0f1f4661.textContent = arg;
  local_4cfff219.toggleAttribute("data-long", arg.length > local_f06debfc_5);
  local_d393668a.style.backgroundImage = arg_3
    ? `url(${JSON.stringify(arg_3)})`
    : "";
  if (local_4cfff219.parentElement !== arg_2) {
    arg_2.append(local_4cfff219);
  }
  local_3b8c3037();
  if (!local_9b12006c_2) {
    fn_d9107111();
  }
}
const local_221b1871 = {
  ":": ";",
  s: "./entry-13.js",
  r: "./entry-13.js",
  n: `
`,
  "\\": "\\",
};
const local_b5ce9fd2 = (arg) =>
  arg.replace(/\\(.?)/g, (arg, arg_2) => local_221b1871[arg_2] ?? arg_2);
function fn_4841aab6(arg) {
  let local = /^(?:@(\S+) )?(?::(\S+) )?(\S+)(?: (.*))?$/s.exec(arg);
  if (!local) {
    return;
  }
  let [, local_2 = "", local_3 = "", local_4 = "", local_5 = ""] = local;
  let local_6 = {};
  for (let local of local_2.split(";")) {
    let local = local.indexOf("=");
    if (local > 0) {
      local_6[local.slice(0, local)] = local_b5ce9fd2(local.slice(local + 1));
    }
  }
  let local_7 = local_5.startsWith(":") ? 0 : local_5.indexOf(" :");
  let local_8 = (local_7 < 0 ? local_5 : local_5.slice(0, local_7))
    .split("./entry-13.js")
    .filter(Boolean);
  if (local_7 >= 0) {
    local_8.push(
      local_5.slice(local_7 === 0 && local_5.startsWith(":") ? 1 : local_7 + 2),
    );
  }
  return {
    tags: local_6,
    nick: local_3.split("!")[0],
    command: local_4,
    params: local_8,
  };
}
function fn_4b0654c8(arg) {
  let local = /^\x01ACTION (.*?)\x01?$/s.exec(arg);
  if (local) {
    return {
      text: local[1],
      isAction: true,
    };
  }
  return {
    text: arg,
    isAction: false,
  };
}
const local_d47c74fb =
  /((?:https?:\/\/|www\.)[^\s]+[^\s.,!?;:)\]]|(?<![\p{L}\d_])[a-z\d-]+(?:\.[a-z\d-]+)*\.(?:com|ru|tv|me|gg|net|org|io|be|su)(?:\/[^\s]*)?(?![\p{L}\d_]))|((?<![\p{L}\d_])@[a-z\d_]{2,25})/giu;
function fn_7a346623(arg) {
  let local = [];
  let local_2 = 0;
  for (let local of arg.matchAll(local_d47c74fb)) {
    if (local.index > local_2) {
      local.push({
        text: arg.slice(local_2, local.index),
      });
    }
    let [local, local_2] = local;
    local.push(
      local_2
        ? {
            text: local,
            link: /^https?:/i.test(local_2) ? local_2 : `https://${local_2}`,
          }
        : {
            text: local,
            mention: true,
          },
    );
    local_2 = local.index + local.length;
  }
  if (local_2 < arg.length) {
    local.push({
      text: arg.slice(local_2),
    });
  }
  return local;
}
function fn_a09bdeee(arg, arg_2 = "") {
  let local = [...arg];
  let local_2 = arg_2
    .split("/")
    .flatMap((arg) => {
      let [local = "", local_2 = ""] = arg.split(":");
      return local_2.split(",").map((arg) => {
        let [local, local_2] = arg.split("-").map(Number);
        return {
          id: local,
          from: local,
          to: local_2,
        };
      });
    })
    .filter(
      ({ id: arg, from: arg_2, to: arg_3 }) =>
        /^[\w-]+$/.test(arg) && arg_2 <= arg_3 && arg_3 < local.length,
    )
    .sort((arg, arg_2) => arg.from - arg_2.from);
  let local_3 = [];
  let local_4 = 0;
  for (let { id: local, from: local_2, to: local_3 } of local_2) {
    if (local_2 < local_4) {
      continue;
    }
    if (local_2 > local_4) {
      local_3.push(...fn_7a346623(local.slice(local_4, local_2).join("")));
    }
    local_3.push({
      text: local.slice(local_2, local_3 + 1).join(""),
      emote: local,
    });
    local_4 = local_3 + 1;
  }
  if (local_4 < local.length) {
    local_3.push(...fn_7a346623(local.slice(local_4).join("")));
  }
  return local_3;
}
function fn_ce5515b8(arg, arg_2) {
  let local = {
    ...arg,
  };
  if ("slow" in arg_2) {
    local.slow = Number(arg_2.slow);
  }
  if ("followers-only" in arg_2) {
    local.followers = Number(arg_2["followers-only"]);
  }
  if ("subs-only" in arg_2) {
    local.subs = arg_2["subs-only"] === "1";
  }
  if ("emote-only" in arg_2) {
    local.emotes = arg_2["emote-only"] === "1";
  }
  return local;
}
const local_f06debfc_6 = 6000;
const local_a3e1b3a5 = [2000, 5000, 15000, 60000];
const local_f06debfc_7 = 3;
function fn_ddeb92c9(arg, arg_2, arg_3) {
  let local = 0;
  let local_2 = 0;
  let local_3 = () => {
    let local = new WebSocket("wss://irc-ws.chat.twitch.tv");
    let local_2 = false;
    let local_3 = setTimeout(() => !local_2 && local.close(), local_f06debfc_6);
    local.onopen = () => {
      local.send("CAP REQ :twitch.tv/tags twitch.tv/commands");
      local.send(`NICK justinfan${10000 + Math.floor(Math.random() * 80000)}`);
      local.send(`JOIN #${arg}`);
    };
    local.onmessage = ({ data: arg }) => {
      for (let local of String(arg).split(`\r
`)) {
        let local = local && fn_4841aab6(local);
        if (!local) {
          continue;
        }
        if (local.command === "PING") {
          local.send(`PONG :${local.params[0] ?? ""}`);
        } else if (local.command === "RECONNECT") {
          local.close();
        } else {
          if (local.command === "ROOMSTATE") {
            if (!local_2) {
              arg_3((local_2 = true));
            }
            local = 0;
            local_2 = 0;
          }
          arg_2(local);
        }
      }
    };
    local.onclose = () => {
      clearTimeout(local_3);
      arg_3(false);
      if (!local_2 && ++local >= local_f06debfc_7) {
        return;
      }
      setTimeout(
        local_3,
        local_a3e1b3a5[Math.min(local_2++, local_a3e1b3a5.length - 1)],
      );
    };
  };
  local_3();
}
const local_22f92dd6 =
  '<div class="Layout-sc-1xcs6mc-0"><div class="Layout-sc-1xcs6mc-0"><div class="chat-line__message" role="group" aria-label="В ответ melton6752 mkadore999: удачи" tabindex="0" data-a-target="chat-line-message" data-a-user="mkadore999"><div class="Layout-sc-1xcs6mc-0 glFavL"><div class="Layout-sc-1xcs6mc-0 jvJYGy chat-line__message-highlight"></div><div class="Layout-sc-1xcs6mc-0 glFavL chat-line__message-container"><div class="Layout-sc-1xcs6mc-0"><div class="Layout-sc-1xcs6mc-0 jGtuXC"><div class="ScSvgWrapper-sc-wkgzod-0 jyTdkS tw-svg"><svg width="24" height="24" viewBox="0 0 24 24"><path d="M9 10h2v2H9v-2Zm6 0h-2v2h2v-2Z"></path><path fill-rule="evenodd" d="m12 22-3-3H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4l-3 3Zm-2.172-5L12 19.172 14.172 17H19V5H5v12h4.828Z" clip-rule="evenodd"></path></svg></div><div class="Layout-sc-1xcs6mc-0 brOIRu"><p title="завтра у меня подготовка к сочинению итоговому" class="CoreText-sc-1txzju1-0 OLUUU">В ответ <span dir="auto">@melton6752</span>: <span dir="auto">завтра у меня подготовка к сочинению итоговому</span></p></div></div></div><div class="Layout-sc-1xcs6mc-0"><div class="Layout-sc-1xcs6mc-0 kBZhWz chat-line__no-background"><div class="Layout-sc-1xcs6mc-0 iinBYO"><div class="Layout-sc-1xcs6mc-0 bDKKrF chat-line__username-container chat-line__username-container--hoverable"><span><div class="InjectLayout-sc-1i43xsx-0 bvEAgn"><button data-a-target="chat-badge"><img alt="Значок «minemine »" class="chat-badge" src="/events/twitch-live/views/assets/02928c3c8ee44747.png?v=860f23f58c40"></button></div></span><span class="chat-line__username" role="button" tabindex="0"><span><span class="chat-author__display-name" data-a-target="chat-message-username" data-a-user="mkadore999" data-test-selector="message-username" style="color: rgb(219, 74, 63);">mkadore999</span></span></span></div><span aria-hidden="true">: </span><span class="" data-a-target="chat-line-message-body" dir="auto"><span class="text-fragment" data-a-target="chat-message-text">удачи</span></span></div></div></div></div><div class="Layout-sc-1xcs6mc-0 ijUWNg chat-line__icons"><div class="Layout-sc-1xcs6mc-0 EgIcq chat-line__reply-icon chat-line__icon"><div class="InjectLayout-sc-1i43xsx-0 bohlnR"><button class="ScCoreButton-sc-ocjdkq-0 eBQIRH ScButtonIcon-sc-9yap0r-0 jcYIUn InjectLayout-sc-1i43xsx-0" aria-label="Щелкните, чтобы ответить @mkadore999"><div class="ButtonIconFigure-sc-1emm8lf-0 jgYFuA"><div class="ScSvgWrapper-sc-wkgzod-0 exojMs tw-svg"><svg width="24" height="24" viewBox="0 0 24 24" focusable="false" aria-hidden="true" role="presentation"><path fill-rule="evenodd" d="M7.828 12.207 11.621 16l-1.414 1.414L4 11.207 10.207 5l1.414 1.414-3.793 3.793h5.586a7 7 0 0 1 7 7v2h-2v-2a5 5 0 0 0-5-5H7.828Z" clip-rule="evenodd"></path></svg></div></div></button></div></div></div></div></div></div></div>';
const local_5fa4e0e8 =
  '<main class="Layout-sc-1xcs6mc-0 edvErW skip-to-target" id="page-main-content-wrapper" aria-label="Основной контент" aria-hidden="false"><div class="Layout-sc-1xcs6mc-0 ScLayoutCssVars-sc-1pn65j5-0 jnA-Dod eXvLaq tw-root--theme-dark"><div class="Layout-sc-1xcs6mc-0 fDEKEC"><div class="Layout-sc-1xcs6mc-0 iKMfAB"><div class="Layout-sc-1xcs6mc-0 dHtDyv" style="padding-inline: 0px 8px; padding-block: 8px;"><div class="Layout-sc-1xcs6mc-0 fDkWfw"><div class="Layout-sc-1xcs6mc-0 gJcbHk"><button class="ScCoreButton-sc-ocjdkq-0 fUHGSu ScButtonIcon-sc-9yap0r-0 jhFpVx" aria-label="Закрыть эту трансляцию"><div class="ButtonIconFigure-sc-1emm8lf-0 jgYFuA"><div class="ScSvgWrapper-sc-wkgzod-0 cnGLHG tw-svg"><svg width="24" height="24" viewBox="0 0 24 24" focusable="false" aria-hidden="true" role="presentation"><path d="m14.207 5 1.414 1.414-5.793 5.793L15.621 18l-1.414 1.414L7 12.207 14.207 5Z"></path></svg></div></div></button></div><button class="ScInteractableBase-sc-ofisyf-0 ScInteractableDefault-sc-ofisyf-1 bPDFbr fdHQEJ tw-interactable" aria-label="Метаданные открытого канала для StRoGo"><div class="Layout-sc-1xcs6mc-0 kBZhWz"><div class="Layout-sc-1xcs6mc-0 bCIgrE"><div class="ScAvatar-sc-144b42z-0 gLWwwx tw-avatar"><img class="InjectLayout-sc-1i43xsx-0 ceDQrC tw-image-avatar" src="/events/twitch-live/views/assets/5b64da3c5170ce97.png?v=6cfdc02c2a6f" alt="" style="object-fit: cover;"></div></div><div class="Layout-sc-1xcs6mc-0 fDEmRz"><div class="ScTransitionBase-sc-hx4quq-0 fhZWme tw-transition" aria-hidden="false"><div class="Layout-sc-1xcs6mc-0 gzjrwU"><div class="Layout-sc-1xcs6mc-0 bPLZqY"><div class="Layout-sc-1xcs6mc-0 eQpFC"><p title="StRoGo" class="CoreText-sc-1txzju1-0 bUpeSS">StRoGo</p></div><div class="Layout-sc-1xcs6mc-0 cTJxpL"><div class="ScSvgWrapper-sc-wkgzod-0 geTaNQ tw-svg"><svg width="24" height="24" viewBox="0 0 24 24" aria-label="Подтвержденный партнер"><path fill-rule="evenodd" d="M19.071 19.071 22 12l-2.929-7.071L12 2 4.929 4.929 2 12l2.929 7.071L12 22l7.071-2.929ZM11 16l6-6-1.5-1.5L11 13l-2.5-2.5L7 12l4 4Z" clip-rule="evenodd"></path></svg></div></div><div class="Layout-sc-1xcs6mc-0 cTJxpL"><div class="ScSvgWrapper-sc-wkgzod-0 jeCrza tw-svg"><svg width="24" height="24" viewBox="0 0 24 24"><path fill-rule="evenodd" d="m15.621 12.207-5.207 5.207L9 16l3.793-3.793L9 8.414 10.414 7l5.207 5.207Z" clip-rule="evenodd"></path></svg></div></div></div><div class="Layout-sc-1xcs6mc-0 jWKtUn"><div class="Layout-sc-1xcs6mc-0 bgpHZG"><div class="Layout-sc-1xcs6mc-0 iuZZkJ"><div class="InjectLayout-sc-1i43xsx-0 bohlnR"><div class="ScStat-sc-omn2pd-0 jYvwjv tw-stat" tabindex="0"><div class="ScStatIcon-sc-omn2pd-1 bmFlzs tw-stat__icon"><div class="ScSvgWrapper-sc-wkgzod-0 cnGLHG tw-svg"><svg width="24" height="24" viewBox="0 0 24 24" aria-label="Зрители" role="img"><path fill-rule="evenodd" d="M6 8a6 6 0 1 1 7.025 5.913l.012.036A3 3 0 0 0 15.883 16H17a4 4 0 0 1 4 4v2h-2v-2a2 2 0 0 0-2-2h-1.117A5 5 0 0 1 12 16.15 5 5 0 0 1 8.117 18H7a2 2 0 0 0-2 2v2H3v-2a4 4 0 0 1 4-4h1.117a3 3 0 0 0 2.846-2.051l.012-.036A6.002 6.002 0 0 1 6 8Zm6 4a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z" clip-rule="evenodd"></path></svg></div></div><div class="Layout-sc-1xcs6mc-0 gdJMkN tw-stat__value" data-a-target="tw-stat-value">55&nbsp;726</div></div></div></div></div><div class="Layout-sc-1xcs6mc-0"><div class="Layout-sc-1xcs6mc-0 jdIwtN"><div class="ScChannelStatusIndicator-sc-bjn067-0 fWOmHx tw-channel-status-indicator"></div><p aria-hidden="true" class="CoreText-sc-1txzju1-0 ewKubL">9:29:11</p><p class="CoreText-sc-1txzju1-0 fJYwSz InjectLayout-sc-1i43xsx-0 hyrBH">9:29:11 с начала прямой трансляции</p></div></div></div></div></div></div></div></button></div><div class="Layout-sc-1xcs6mc-0 hhCzzy"><div class="Layout-sc-1xcs6mc-0 dgcSQg"><div class="Layout-sc-1xcs6mc-0 gJcbHk skylineIconButton--TXFJV"><button class="ScCoreButton-sc-ocjdkq-0 lbkVJK ScButtonIcon-sc-9yap0r-0 keXfIB" aria-label="Подписаться"><div class="ButtonIconFigure-sc-1emm8lf-0 dEsSMI"><div class="ScSvgWrapper-sc-wkgzod-0 cnGLHG tw-svg"><svg width="24" height="24" viewBox="0 0 24 24" focusable="false" aria-hidden="true" role="presentation"><path fill-rule="evenodd" d="M14.026 9.626 12 5.114 9.974 9.626l-4.909.514 3.666 3.28-1.029 4.815L12 15.775l4.298 2.46-1.03-4.816 3.667-3.279-4.91-.514ZM8.62 7.756l-5.525.58c-1.052.11-1.476 1.405-.69 2.109l4.127 3.691-1.153 5.395c-.22 1.028.89 1.828 1.808 1.303L12 18.08l4.812 2.755c.917.525 2.028-.275 1.808-1.303l-1.153-5.395 4.127-3.691c.787-.704.362-2-.69-2.11l-5.525-.578-2.262-5.037c-.43-.96-1.803-.96-2.234 0L8.62 7.757Z" clip-rule="evenodd"></path></svg></div></div></button></div><div class="InjectLayout-sc-1i43xsx-0 iUNIaK" style="opacity: 1;"><div class="Layout-sc-1xcs6mc-0 FQZKF"><div class="Layout-sc-1xcs6mc-0 BTpDv"><div class="Layout-sc-1xcs6mc-0 kNfAwj"><div style="opacity: 1;"><div class="Layout-sc-1xcs6mc-0 cVlXVX"><div class="Layout-sc-1xcs6mc-0 bKKFCB"><button aria-label="Отслеживать StRoGo" data-a-target="follow-button" data-test-selector="follow-button" class="ScCoreButton-sc-ocjdkq-0 gSrvQI"><div class="ScCoreButtonLabel-sc-s7h2b7-0 bfhate"><div data-a-target="tw-core-button-label-text" class="Layout-sc-1xcs6mc-0 zdujK"><div class="Layout-sc-1xcs6mc-0 fUlmtj"><div class="InjectLayout-sc-1i43xsx-0 ktiIIm" style="transition: transform; opacity: 1;"><div class="ScAnimation-sc-s60rmz-0 iALTaU tw-animation" data-a-target="tw-animation-target"><div class="Layout-sc-1xcs6mc-0 fUlmtj"><div class="InjectLayout-sc-1i43xsx-0 bohlnR"><div class="ScSvgWrapper-sc-wkgzod-0 hTIKna tw-svg"><svg width="24" height="24" viewBox="0 0 24 24"><path fill-rule="evenodd" d="m12 6.429 1.036-1.006A5.076 5.076 0 0 1 16.57 4H17c2.761 0 5 2.175 5 4.857v.417a4.788 4.788 0 0 1-1.465 3.434L12 21l-8.536-8.292A4.788 4.788 0 0 1 2 9.274v-.417C2 6.175 4.239 4 7 4h.429c1.326 0 2.597.512 3.535 1.422L12 6.429Zm-2.43.428A3.076 3.076 0 0 0 7.43 6H7C5.288 6 4 7.333 4 8.857v.417c0 .739.302 1.46.858 2L12 18.212l7.142-6.938c.556-.54.858-1.261.858-2v-.417C20 7.333 18.712 6 17 6h-.429c-.814 0-1.583.315-2.142.857L12 9.217l-2.43-2.36Z" clip-rule="evenodd"></path></svg></div></div></div></div></div></div></div></div></button></div></div></div></div></div></div></div></div></div></div></div><div class="Layout-sc-1xcs6mc-0 dKjgjc"><div class="Layout-sc-1xcs6mc-0 ScLayoutCssVars-sc-1pn65j5-0 jFyLqr dvFQyc"><div class="Layout-sc-1xcs6mc-0 fQcamJ" style="background-color: rgb(0, 0, 0); background-size: 100% 100%;"></div><div class="Layout-sc-1xcs6mc-0 hsYyaB"><div class="Layout-sc-1xcs6mc-0 fQcamJ"><div class="ScAspectRatio-sc-18km980-1 hZdzsE ErHjG InjectLayout-sc-1i43xsx-0" data-a-target="video-player"><div class="ScAspectSpacer-sc-18km980-0 iBRxFx"></div><div class="Layout-sc-1xcs6mc-0 hIWzhZ playerContainerMWeb--VmVjd"><div style="display: none;"></div><div class="Layout-sc-1xcs6mc-0" style="position: absolute; transition: visibility 0.25s, opacity 0.25s ease-in-out; width: 100%; height: 100%; right: 0px; visibility: hidden;"><div class="Layout-sc-1xcs6mc-0" style="position: absolute; top: 50%; transform: translateY(-50%); height: 90px; width: 728px; opacity: 0; background: black; right: 0px;"><div class="Layout-sc-1xcs6mc-0 dDXarh"></div></div></div><div class="Layout-sc-1xcs6mc-0 video-ref--VmVjd"><video playsinline="" webkit-playsinline="" aria-label="Видеопроигрыватель Twitch"></video></div></div></div></div></div></div><div class="Layout-sc-1xcs6mc-0 ScLayoutCssVars-sc-1pn65j5-0 fchBTl dvFQyc"></div></div><div></div><div class="Layout-sc-1xcs6mc-0 jqNcym"><div class="Layout-sc-1xcs6mc-0 gFsbSX"><div class="Layout-sc-1xcs6mc-0 fbGzbT"><div class="Layout-sc-1xcs6mc-0 fbGzbT"><div class="Layout-sc-1xcs6mc-0 hbsMFD"></div><div class="Layout-sc-1xcs6mc-0 gOvLCO"><div class="Layout-sc-1xcs6mc-0 glFavL InjectLayout-sc-1i43xsx-0 cEeCjq"><div style="display: none;"></div><div class="scrollable-area" data-a-target="chat-scroller" style="overflow-x: hidden;"><div class="Layout-sc-1xcs6mc-0 YitJG chat-scrollable-area__message-container chat-scrollable-area__message-container--candlelight" data-test-selector="chat-scrollable-area__message-container" role="log"><div class="Layout-sc-1xcs6mc-0"><div class="Layout-sc-1xcs6mc-0 chat-line__status" data-a-target="chat-welcome-message"><span class="CoreText-sc-1txzju1-0 fJYwSz">Добро пожаловать в чат strogo!</span></div></div><div class="Layout-sc-1xcs6mc-0"><div class="chat-line__message" role="group" aria-label="chingahw: в детстве" tabindex="0" data-a-target="chat-line-message" data-a-user="chingahw"><div class="Layout-sc-1xcs6mc-0 glFavL"><div class="Layout-sc-1xcs6mc-0 glFavL chat-line__message-container"><div class="Layout-sc-1xcs6mc-0"></div><div class="Layout-sc-1xcs6mc-0"><div class="Layout-sc-1xcs6mc-0 kBZhWz chat-line__no-background"><div class="Layout-sc-1xcs6mc-0 iinBYO"><div class="Layout-sc-1xcs6mc-0 bDKKrF chat-line__username-container chat-line__username-container--hoverable"><span><div class="InjectLayout-sc-1i43xsx-0 bvEAgn"><button data-a-target="chat-badge"><img alt="Значок «Итоги на Twitch&nbsp;—2023»" class="chat-badge" src="/events/twitch-live/views/assets/217fd101fad71d9d.png?v=14d91cef78e6"></button></div></span><span class="chat-line__username" role="button" tabindex="0"><span><span class="chat-author__display-name" data-a-target="chat-message-username" data-a-user="chingahw" data-test-selector="message-username" style="color: rgb(49, 154, 36);">chingahw</span></span></span></div><span aria-hidden="true">: </span><span class="" data-a-target="chat-line-message-body" dir="auto"><span class="text-fragment" data-a-target="chat-message-text">в детстве</span></span></div></div></div></div><div class="Layout-sc-1xcs6mc-0 ijUWNg chat-line__icons"></div></div></div></div><div class="Layout-sc-1xcs6mc-0"><div class="chat-line__message" role="group" aria-label="voblk98: Мажор для футов" tabindex="0" data-a-target="chat-line-message" data-a-user="voblk98"><div class="Layout-sc-1xcs6mc-0 glFavL"><div class="Layout-sc-1xcs6mc-0 glFavL chat-line__message-container"><div class="Layout-sc-1xcs6mc-0"></div><div class="Layout-sc-1xcs6mc-0"><div class="Layout-sc-1xcs6mc-0 kBZhWz chat-line__no-background"><div class="Layout-sc-1xcs6mc-0 iinBYO"><div class="Layout-sc-1xcs6mc-0 bDKKrF chat-line__username-container chat-line__username-container--hoverable"><span><div class="InjectLayout-sc-1i43xsx-0 bvEAgn"><button data-a-target="chat-badge"><img alt="Значок «IEM Major2026 Stage 3»" class="chat-badge" src="/events/twitch-live/views/assets/ad288274e92e2c98.png?v=a17282e3fe53"></button></div></span><span class="chat-line__username" role="button" tabindex="0"><span><span class="chat-author__display-name" data-a-target="chat-message-username" data-a-user="voblk98" data-test-selector="message-username" style="color: rgb(180, 84, 255);">voblk98</span></span></span></div><span aria-hidden="true">: </span><span class="" data-a-target="chat-line-message-body" dir="auto"><span class="text-fragment" data-a-target="chat-message-text">Мажор для футов</span></span></div></div></div></div><div class="Layout-sc-1xcs6mc-0 ijUWNg chat-line__icons"></div></div></div></div><div class="Layout-sc-1xcs6mc-0"><div class="chat-line__message" role="group" aria-label="yhwachbachh: а какой там ласт матч" tabindex="0" data-a-target="chat-line-message" data-a-user="yhwachbachh"><div class="Layout-sc-1xcs6mc-0 glFavL"><div class="Layout-sc-1xcs6mc-0 glFavL chat-line__message-container"><div class="Layout-sc-1xcs6mc-0"></div><div class="Layout-sc-1xcs6mc-0"><div class="Layout-sc-1xcs6mc-0 kBZhWz chat-line__no-background"><div class="Layout-sc-1xcs6mc-0 iinBYO"><div class="Layout-sc-1xcs6mc-0 bDKKrF chat-line__username-container chat-line__username-container--hoverable"><span><div class="InjectLayout-sc-1i43xsx-0 bvEAgn"><button data-a-target="chat-badge"><img alt="Значок «Playoff Major Cologne2026»" class="chat-badge" src="/events/twitch-live/views/assets/2eb36e0fdbcfda98.png?v=529a5afc1b0f"></button></div></span><span class="chat-line__username" role="button" tabindex="0"><span><span class="chat-author__display-name" data-a-target="chat-message-username" data-a-user="yhwachbachh" data-test-selector="message-username" style="color: rgb(95, 158, 160);">yhwachbachh</span></span></span></div><span aria-hidden="true">: </span><span class="" data-a-target="chat-line-message-body" dir="auto"><span class="text-fragment" data-a-target="chat-message-text">а какой там ласт матч</span></span></div></div></div></div><div class="Layout-sc-1xcs6mc-0 ijUWNg chat-line__icons"></div></div></div></div><div class="Layout-sc-1xcs6mc-0"><div class="chat-line__message" role="group" aria-label="nightezaki: на кого и сколько?" tabindex="0" data-a-target="chat-line-message" data-a-user="nightezaki"><div class="Layout-sc-1xcs6mc-0 glFavL"><div class="Layout-sc-1xcs6mc-0 glFavL chat-line__message-container"><div class="Layout-sc-1xcs6mc-0"></div><div class="Layout-sc-1xcs6mc-0"><div class="Layout-sc-1xcs6mc-0 kBZhWz chat-line__no-background"><div class="Layout-sc-1xcs6mc-0 iinBYO"><div class="Layout-sc-1xcs6mc-0 bDKKrF chat-line__username-container chat-line__username-container--hoverable"><span><div class="InjectLayout-sc-1i43xsx-0 bvEAgn"><button data-a-target="chat-badge"><img alt="Значок «Просмотр без звука»" class="chat-badge" src="/events/twitch-live/views/assets/4adc6449dc6da9fa.bin"></button></div></span><span class="chat-line__username" role="button" tabindex="0"><span><span class="chat-author__display-name" data-a-target="chat-message-username" data-a-user="nightezaki" data-test-selector="message-username" style="color: rgb(180, 84, 255);">nightezaki</span></span></span></div><span aria-hidden="true">: </span><span class="" data-a-target="chat-line-message-body" dir="auto"><span class="text-fragment" data-a-target="chat-message-text">на кого и сколько?</span></span></div></div></div></div><div class="Layout-sc-1xcs6mc-0 ijUWNg chat-line__icons"></div></div></div></div></div></div></div></div></div></div></div><div class="Layout-sc-1xcs6mc-0 QYSfT"></div><div class="Layout-sc-1xcs6mc-0 iNsphT"><div class="Layout-sc-1xcs6mc-0 lcoMkI"><div class="Layout-sc-1xcs6mc-0 fueuTY"><div class="Layout-sc-1xcs6mc-0 eQEEAT"><div class="Layout-sc-1xcs6mc-0 khENNu overlayChatInputBox--MmEwc webField--MmEwc"><div class="Layout-sc-1xcs6mc-0 bbTjtS"><button class="ScInteractableBase-sc-ofisyf-0 ScInteractableDefault-sc-ofisyf-1 bPDFbr fdHQEJ tw-interactable"><div class="Layout-sc-1xcs6mc-0 jknGoJ"><div class="Layout-sc-1xcs6mc-0" style="white-space: nowrap;">Войдите, чтобы общаться в чате</div></div></button><div class="Layout-sc-1xcs6mc-0 kcllVi"><button class="ScInteractableBase-sc-ofisyf-0 ScInteractableDefault-sc-ofisyf-1 bPDFbr fdHQEJ tw-interactable" aria-label="Сообщение Cheer"><div class="Layout-sc-1xcs6mc-0 kBZhWz"><div class="ScSvgWrapper-sc-wkgzod-0 jeCrza tw-svg"><svg width="24" height="24" viewBox="0 0 24 24"><path fill-rule="evenodd" d="m12 22-9-8 9-13 9 13-9 8Zm-4.844-6.982-1.503-1.336L12 4.514l6.347 9.168-1.503 1.336L12 13l-4.844 2.018Z" clip-rule="evenodd"></path></svg></div></div></button></div></div></div></div><div class="Layout-sc-1xcs6mc-0 iUFvqr"><div class="Layout-sc-1xcs6mc-0 gJcbHk skylineIconButton--TXFJV"><button class="ScCoreButton-sc-ocjdkq-0 hWNLSs ScButtonIcon-sc-9yap0r-0 fRLBrV" aria-label="Настройки чата"><div class="ButtonIconFigure-sc-1emm8lf-0 kDUkNo"><div class="ScSvgWrapper-sc-wkgzod-0 cnGLHG tw-svg"><svg width="24" height="24" viewBox="0 0 24 24" focusable="false" aria-hidden="true" role="presentation"><path d="M10 5a2 2 0 1 1 4 0 2 2 0 0 1-4 0Zm0 7a2 2 0 1 1 4 0 2 2 0 0 1-4 0Zm2 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"></path></svg></div></div></button></div></div></div></div></div></div><div class="Layout-sc-1xcs6mc-0 fnIdZg"></div></div> <div style="display: none;"></div></div></main>';
const local_ee0294d1 =
  '<div class="channel-root__player channel-root__player--offline"><div style="background-image: url(&quot;/events/twitch-live/views/assets/a638ed98e6a437e0.png&quot;); background-position: center center; background-size: cover; background-repeat: no-repeat;"><div class="home"><div class="Layout-sc-1xcs6mc-0 gSUdyt"><div class="Layout-sc-1xcs6mc-0 fYnZrz"><div class="Layout-sc-1xcs6mc-0 pbAuD home-offline-hero"><div style="display: none;"></div><div class="Layout-sc-1xcs6mc-0 dRJTFx"><div class="InjectLayout-sc-1i43xsx-0 home-carousel-info jbfiES"><div class="Layout-sc-1xcs6mc-0 kIlrFe"><div class="Layout-sc-1xcs6mc-0 khIcvO"><div class="Layout-sc-1xcs6mc-0 bDKKrF"><div class="Layout-sc-1xcs6mc-0 LeuHT channel-status-info channel-status-info--offline"><strong class="CoreText-sc-1txzju1-0 bpTgbP">Не в сети</strong></div></div><div class="Layout-sc-1xcs6mc-0 HoMNY"><h2 class="CoreText-sc-1txzju1-0 ScTitleText-sc-d9mj2s-0 brRaNL GsAAv tw-title">Посмотрите <a class="ScCoreLink-sc-16kq0mq-0 dKXvAZ tw-link" href="https://www.twitch.tv/videos/2944425565"><span>трансляцию</span></a> Общение (позавчера).</h2></div></div></div><div class="Layout-sc-1xcs6mc-0"><span class="CoreText-sc-1txzju1-0 dUbDic"><div class="Layout-sc-1xcs6mc-0 bPLZqY home-notify-cta"><button class="ScCoreButton-sc-ocjdkq-0 FISKx"><div class="ScCoreButtonLabel-sc-s7h2b7-0 bfhate"><div class="Layout-sc-1xcs6mc-0 bPLZqY"><div class="ScCoreButtonIcon-sc-ypak37-0 hdLxbr tw-core-button-icon"><div class="ScSvgWrapper-sc-wkgzod-0 cnGLHG tw-svg" data-a-selector="tw-core-button-icon"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M3 17h18v-2a4.619 4.619 0 0 1-2.456-3.19l-1.126-5.405a5.534 5.534 0 0 0-10.836 0l-1.126 5.406A4.619 4.619 0 0 1 3 15v2Zm13.586-4.781A6.615 6.615 0 0 0 17.894 15H6.106a6.617 6.617 0 0 0 1.308-2.781L8.54 6.813a3.534 3.534 0 0 1 6.92 0l1.126 5.406Z" clip-rule="evenodd"></path><path d="M12 22a3 3 0 0 0 3-3H9a3 3 0 0 0 3 3Z"></path></svg></div></div></div><div data-a-target="tw-core-button-label-text" class="Layout-sc-1xcs6mc-0 zdujK">Включить уведомления</div></div></button></div></span></div></div><div class="Layout-sc-1xcs6mc-0 cVhBJK home-video__wrapper" data-a-target="home-offline-carousel"><div class="Layout-sc-1xcs6mc-0 jgeszW home-video"><div class="passthrough--RXF1Z"><div class="passthrough--RXF1Z"><div class="Layout-sc-1xcs6mc-0 imqbpe channel-page__video-player channel-page__video-player--home-carousel"><div class="ScAspectRatio-sc-18km980-1 jVFDMB tw-aspect"><div class="ScAspectSpacer-sc-18km980-0 iBRxFx"></div><div data-target="persistent-player-content" class="Layout-sc-1xcs6mc-0 jxnAvX"></div><div style="display: none;"></div></div></div></div></div><div class="InjectLayout-sc-1i43xsx-0 cYBTMF" style="background-color: rgba(0, 0, 0, 0.8); background-image: url(&quot;/events/twitch-live/views/assets/00b86b835ef710f7.jpg&quot;); background-repeat: no-repeat; background-position: center center; transform: scale(1) translateX(0rem); opacity: 1; z-index: 1; background-size: cover; transform-origin: right center; transition: transform 1s, opacity 0.2s; cursor: pointer;"><div class="Layout-sc-1xcs6mc-0 gLaeyO"><p class="CoreText-sc-1txzju1-0 ekBGeN">[2021] | !winline !tg</p></div><div aria-label="Воспроизведение" class="InjectLayout-sc-1i43xsx-0 iWavwI" style="opacity: 1; transition: opacity 1s;"><div class="ScSvgWrapper-sc-wkgzod-0 hskpVO tw-svg"><svg width="24" height="24" viewBox="0 0 24 24"><path d="M7 20.528V3.472c0-.38.405-.603.703-.388L20 12 7.703 20.916c-.298.215-.703-.008-.703-.388Z"></path></svg></div></div></div></div></div></div></div></div></div></div></div></div>';
const local_68781af7 =
  '<div class="Layout-sc-1xcs6mc-0 cRxJXX chat-paused-footer"><div class="Layout-sc-1xcs6mc-0 ScLayoutCssVars-sc-1pn65j5-0 hoISqi gxifTI"><button class="ScCoreButton-sc-ocjdkq-0 ggCd"><div class="ScCoreButtonLabel-sc-s7h2b7-0 bfhate"><div data-a-target="tw-core-button-label-text" class="Layout-sc-1xcs6mc-0 zdujK"><div class="Layout-sc-1xcs6mc-0 jhxiBN chat-paused-footer--button"><div class="ScSvgWrapper-sc-wkgzod-0 cwspUC tw-svg"><svg width="24" height="24" viewBox="0 0 24 24"><path d="M10 4H5v16h5V4Zm9 0h-5v16h5V4Z"></path></svg></div><div class="Layout-sc-1xcs6mc-0 cuQvUX"><p data-a-target="chat-list-footer-text" class="CoreText-sc-1txzju1-0 fWIPBh">Чат приостановлен из-за прокрутки</p></div></div></div></div></button></div></div>';
const local_022ff9bc =
  '<div class="Layout-sc-1xcs6mc-0"><div class="Layout-sc-1xcs6mc-0 fnIdZg"><div class="Layout-sc-1xcs6mc-0 fnIdZg"><div class="Layout-sc-1xcs6mc-0 dZXbCw"><div class="Layout-sc-1xcs6mc-0"><div class="Layout-sc-1xcs6mc-0 cmdNOM"><div class="Layout-sc-1xcs6mc-0 eNjnzn"><div class="InjectLayout-sc-1i43xsx-0 iqZbWl tw-transition-group"><div class="ScTransitionBase-sc-hx4quq-0 dYrtvD tw-transition" aria-hidden="false" style="transition-property: transform, opacity; transition-timing-function: ease;"><div class="Layout-sc-1xcs6mc-0 fpdWPs"><div class="Layout-sc-1xcs6mc-0 dJsbcx"><div class="Layout-sc-1xcs6mc-0 jEniQe"><button class="ScInteractableBase-sc-ofisyf-0 ScInteractableDefault-sc-ofisyf-1 bPDFbr iTnOTE tw-interactable" aria-label="Развернуть рейтинг лучших дарителей в верхней части чата"><div class="Layout-sc-1xcs6mc-0 dAMboi marqueeAnimation--RVNWa"><div class="Layout-sc-1xcs6mc-0 bfySpM"><div class="Layout-sc-1xcs6mc-0 jIfkmz marqueeAnimation__original--RVNWa"><div class="Layout-sc-1xcs6mc-0 jBsFYV"><div class="Layout-sc-1xcs6mc-0 iHfBbZ bitsLeaderboardExpandedTopThreeEntry--cmhnc" data-testid="leaderboard-top-three-entry"><div class="Layout-sc-1xcs6mc-0 fMAGis bitsLeaderboardExpandedTopThreeEntry__container--cmhnc"><div class="Layout-sc-1xcs6mc-0 bkFWXs"><div class="Layout-sc-1xcs6mc-0 buOcuB bitsLeaderboardMedal--WVJSQ"><img alt="Ранг дарителя подписок: 1" src="/_ne/assets/7af580ce47c31a2c.png" class="InjectLayout-sc-1i43xsx-0 bitsLeaderboardMedal__small--WVJSQ"></div><div class="Layout-sc-1xcs6mc-0 TUbso bitsLeaderboardExpandedTopThreeEntry__marqueeUsername--cmhnc"><span class="CoreText-sc-1txzju1-0 hwXaXN"><strong title="miss_krishaa" class="CoreText-sc-1txzju1-0 eapLNi">miss_krishaa</strong></span></div></div><div class="Layout-sc-1xcs6mc-0 hSzYpU"><div class="Layout-sc-1xcs6mc-0 kBZhWz subGiftCount--N21Cc"><div class="Layout-sc-1xcs6mc-0 iTpDpK"><img src="/_ne/assets/e9cd9b11bd81409b.bin" class="subGiftCount__icon--N21Cc" alt="Значок подарочной подписки"></div><div class="Layout-sc-1xcs6mc-0"><strong class="CoreText-sc-1txzju1-0 hFIYzu">65</strong></div></div></div></div></div></div><div class="Layout-sc-1xcs6mc-0 jBsFYV"><div class="Layout-sc-1xcs6mc-0 iHfBbZ bitsLeaderboardExpandedTopThreeEntry--cmhnc" data-testid="leaderboard-top-three-entry"><div class="Layout-sc-1xcs6mc-0 fMAGis bitsLeaderboardExpandedTopThreeEntry__container--cmhnc"><div class="Layout-sc-1xcs6mc-0 bkFWXs"><div class="Layout-sc-1xcs6mc-0 buOcuB bitsLeaderboardMedal--WVJSQ"><img alt="Ранг дарителя подписок: 2" src="/_ne/assets/4f44effa912a628b.png" class="InjectLayout-sc-1i43xsx-0 bitsLeaderboardMedal__small--WVJSQ"></div><div class="Layout-sc-1xcs6mc-0 TUbso bitsLeaderboardExpandedTopThreeEntry__marqueeUsername--cmhnc"><span class="CoreText-sc-1txzju1-0 hwXaXN"><strong title="WSDIX" class="CoreText-sc-1txzju1-0 eapLNi">WSDIX</strong></span></div></div><div class="Layout-sc-1xcs6mc-0 hSzYpU"><div class="Layout-sc-1xcs6mc-0 kBZhWz subGiftCount--N21Cc"><div class="Layout-sc-1xcs6mc-0 iTpDpK"><img src="/_ne/assets/b1586e123719e6ab.bin" class="subGiftCount__icon--N21Cc" alt="Значок подарочной подписки"></div><div class="Layout-sc-1xcs6mc-0"><strong class="CoreText-sc-1txzju1-0 hFIYzu">11</strong></div></div></div></div></div></div><div class="Layout-sc-1xcs6mc-0 jBsFYV"><div class="Layout-sc-1xcs6mc-0 iHfBbZ bitsLeaderboardExpandedTopThreeEntry--cmhnc" data-testid="leaderboard-top-three-entry"><div class="Layout-sc-1xcs6mc-0 fMAGis bitsLeaderboardExpandedTopThreeEntry__container--cmhnc"><div class="Layout-sc-1xcs6mc-0 bkFWXs"><div class="Layout-sc-1xcs6mc-0 buOcuB bitsLeaderboardMedal--WVJSQ"><img alt="Ранг дарителя подписок: 3" src="/_ne/assets/52232bcae7263610.png" class="InjectLayout-sc-1i43xsx-0 bitsLeaderboardMedal__small--WVJSQ"></div><div class="Layout-sc-1xcs6mc-0 TUbso bitsLeaderboardExpandedTopThreeEntry__marqueeUsername--cmhnc"><span class="CoreText-sc-1txzju1-0 hwXaXN"><strong title="arisha_ryzh" class="CoreText-sc-1txzju1-0 eapLNi">arisha_ryzh</strong></span></div></div><div class="Layout-sc-1xcs6mc-0 hSzYpU"><div class="Layout-sc-1xcs6mc-0 kBZhWz subGiftCount--N21Cc"><div class="Layout-sc-1xcs6mc-0 iTpDpK"><img src="/_ne/assets/b1586e123719e6ab.bin" class="subGiftCount__icon--N21Cc" alt="Значок подарочной подписки"></div><div class="Layout-sc-1xcs6mc-0"><strong class="CoreText-sc-1txzju1-0 hFIYzu">10</strong></div></div></div></div></div></div></div><div class="Layout-sc-1xcs6mc-0 jIfkmz marqueeAnimation__wrapView--RVNWa"><div class="Layout-sc-1xcs6mc-0 jBsFYV"><div class="Layout-sc-1xcs6mc-0 iHfBbZ bitsLeaderboardExpandedTopThreeEntry--cmhnc" data-testid="leaderboard-top-three-entry"><div class="Layout-sc-1xcs6mc-0 fMAGis bitsLeaderboardExpandedTopThreeEntry__container--cmhnc"><div class="Layout-sc-1xcs6mc-0 bkFWXs"><div class="Layout-sc-1xcs6mc-0 buOcuB bitsLeaderboardMedal--WVJSQ"><img alt="Ранг дарителя подписок: 1" src="/_ne/assets/7af580ce47c31a2c.png" class="InjectLayout-sc-1i43xsx-0 bitsLeaderboardMedal__small--WVJSQ"></div><div class="Layout-sc-1xcs6mc-0 TUbso bitsLeaderboardExpandedTopThreeEntry__marqueeUsername--cmhnc"><span class="CoreText-sc-1txzju1-0 hwXaXN"><strong title="miss_krishaa" class="CoreText-sc-1txzju1-0 eapLNi">miss_krishaa</strong></span></div></div><div class="Layout-sc-1xcs6mc-0 hSzYpU"><div class="Layout-sc-1xcs6mc-0 kBZhWz subGiftCount--N21Cc"><div class="Layout-sc-1xcs6mc-0 iTpDpK"><img src="/_ne/assets/e9cd9b11bd81409b.bin" class="subGiftCount__icon--N21Cc" alt="Значок подарочной подписки"></div><div class="Layout-sc-1xcs6mc-0"><strong class="CoreText-sc-1txzju1-0 hFIYzu">65</strong></div></div></div></div></div></div><div class="Layout-sc-1xcs6mc-0 jBsFYV"><div class="Layout-sc-1xcs6mc-0 iHfBbZ bitsLeaderboardExpandedTopThreeEntry--cmhnc" data-testid="leaderboard-top-three-entry"><div class="Layout-sc-1xcs6mc-0 fMAGis bitsLeaderboardExpandedTopThreeEntry__container--cmhnc"><div class="Layout-sc-1xcs6mc-0 bkFWXs"><div class="Layout-sc-1xcs6mc-0 buOcuB bitsLeaderboardMedal--WVJSQ"><img alt="Ранг дарителя подписок: 2" src="/_ne/assets/4f44effa912a628b.png" class="InjectLayout-sc-1i43xsx-0 bitsLeaderboardMedal__small--WVJSQ"></div><div class="Layout-sc-1xcs6mc-0 TUbso bitsLeaderboardExpandedTopThreeEntry__marqueeUsername--cmhnc"><span class="CoreText-sc-1txzju1-0 hwXaXN"><strong title="WSDIX" class="CoreText-sc-1txzju1-0 eapLNi">WSDIX</strong></span></div></div><div class="Layout-sc-1xcs6mc-0 hSzYpU"><div class="Layout-sc-1xcs6mc-0 kBZhWz subGiftCount--N21Cc"><div class="Layout-sc-1xcs6mc-0 iTpDpK"><img src="/_ne/assets/b1586e123719e6ab.bin" class="subGiftCount__icon--N21Cc" alt="Значок подарочной подписки"></div><div class="Layout-sc-1xcs6mc-0"><strong class="CoreText-sc-1txzju1-0 hFIYzu">11</strong></div></div></div></div></div></div><div class="Layout-sc-1xcs6mc-0 jBsFYV"><div class="Layout-sc-1xcs6mc-0 iHfBbZ bitsLeaderboardExpandedTopThreeEntry--cmhnc" data-testid="leaderboard-top-three-entry"><div class="Layout-sc-1xcs6mc-0 fMAGis bitsLeaderboardExpandedTopThreeEntry__container--cmhnc"><div class="Layout-sc-1xcs6mc-0 bkFWXs"><div class="Layout-sc-1xcs6mc-0 buOcuB bitsLeaderboardMedal--WVJSQ"><img alt="Ранг дарителя подписок: 3" src="/_ne/assets/52232bcae7263610.png" class="InjectLayout-sc-1i43xsx-0 bitsLeaderboardMedal__small--WVJSQ"></div><div class="Layout-sc-1xcs6mc-0 TUbso bitsLeaderboardExpandedTopThreeEntry__marqueeUsername--cmhnc"><span class="CoreText-sc-1txzju1-0 hwXaXN"><strong title="arisha_ryzh" class="CoreText-sc-1txzju1-0 eapLNi">arisha_ryzh</strong></span></div></div><div class="Layout-sc-1xcs6mc-0 hSzYpU"><div class="Layout-sc-1xcs6mc-0 kBZhWz subGiftCount--N21Cc"><div class="Layout-sc-1xcs6mc-0 iTpDpK"><img src="/_ne/assets/b1586e123719e6ab.bin" class="subGiftCount__icon--N21Cc" alt="Значок подарочной подписки"></div><div class="Layout-sc-1xcs6mc-0"><strong class="CoreText-sc-1txzju1-0 hFIYzu">10</strong></div></div></div></div></div></div></div></div></div></button></div></div></div></div></div></div></div></div></div></div></div></div><div><div class="InjectLayout-sc-1i43xsx-0 jDHZxa"><div class="Layout-sc-1xcs6mc-0 jNwJCo"><div class="InjectLayout-sc-1i43xsx-0 knxtGT"></div><div class="Layout-sc-1xcs6mc-0 gUJjOO"><div class="scrollable-area community-highlight-stack__scroll-area--disable community-highlight-stack__scroll-content--disable" style="overflow-x: hidden;"><div class="InjectLayout-sc-1i43xsx-0 gsidia"><div class="ScTransitionBase-sc-hx4quq-0 hjZTbt tw-transition" aria-hidden="false"><div class="Layout-sc-1xcs6mc-0 community-highlight-stack__card community-highlight-stack__card--wide"><div class="InjectLayout-sc-1i43xsx-0 InjectLayout-sc-1i43xsx-0 ioeghE iqZbWl tw-transition-group"><div class="ScTransitionBase-sc-hx4quq-0 hjZTbt tw-transition" aria-hidden="false" style="transition-property: transform, opacity; transition-timing-function: ease;"><div class="Layout-sc-1xcs6mc-0 bYZMRh community-highlight"><div class="Layout-sc-1xcs6mc-0 pinned-chat__highlight-card"><div class="Layout-sc-1xcs6mc-0 dlBvIs"><div class="Layout-sc-1xcs6mc-0"><div class="Layout-sc-1xcs6mc-0 ifOiTg highlight"><div class="Layout-sc-1xcs6mc-0 fpOfXA"><div data-test-selector="header-content" class="Layout-sc-1xcs6mc-0 dmulkQ highlight__header"><div class="scrollable-area pinned-chat__scrollable-area pinned-chat__scrollable-area__gradient"><div class="Layout-sc-1xcs6mc-0"><div><div class="Layout-sc-1xcs6mc-0 gweVhj"><div class="Layout-sc-1xcs6mc-0 NympM pinned-chat__pinned-by"><div class="Layout-sc-1xcs6mc-0 dyxpaF"><div class="ScSvgWrapper-sc-wkgzod-0 ZuczW tw-svg"><svg width="24" height="24" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M18 4V2H6v2h2v5a3 3 0 0 0-3 3v4h14v-4a3 3 0 0 0-3-3V4h2Zm-1 10H7v-2a1 1 0 0 1 1-1h2V4h4v7h2a1 1 0 0 1 1 1v2Z" clip-rule="evenodd"></path><path d="M13 18h-2v4h2v-4Z"></path></svg></div></div><p class="CoreText-sc-1txzju1-0 hATgJf">Закреплено: <span></span></p><div class="InjectLayout-sc-1i43xsx-0 bvEAgn"><img alt="Значок «Модератор»" class="chat-badge" src="/_ne/assets/5a2f193085ae6da0.png" srcset="/_ne/assets/5a2f193085ae6da0.png 1x, /_ne/assets/896a8c574b0b1436.png 2x, /_ne/assets/1333724146450c85.png 4x"></div>nezechkaa<p></p></div><p class="CoreText-sc-1txzju1-0 ScTitleText-sc-d9mj2s-0 etlolJ GsAAv InjectLayout-sc-1i43xsx-0 pinned-chat__message tw-title"><a class="ScCoreLink-sc-16kq0mq-0 dKXvAZ link-fragment tw-link" rel="noreferrer noopener noopener noreferrer" target="_blank" href="https://10k.win/c/deepins02">https://10k.win/c/deepins02</a><span class="text-fragment" data-a-target="chat-message-text"> - лутай 10000 на WINLINE по промо DEEPINS WINLINE делает разницу | ПРАВИЛА ЧАТА - </span><a class="ScCoreLink-sc-16kq0mq-0 dKXvAZ link-fragment tw-link" rel="noreferrer noopener noopener noreferrer" target="_blank" href="https://i.mallairr.com/t/RULES.txt">https://i.mallairr.com/t/RULES.txt</a><span class="text-fragment" data-a-target="chat-message-text"> | ТГ КАНАЛ - </span><a class="ScCoreLink-sc-16kq0mq-0 dKXvAZ link-fragment tw-link" rel="noreferrer noopener noopener noreferrer" target="_blank" href="https://t.me/deepinstv">https://t.me/deepinstv</a></p></div><div class="Layout-sc-1xcs6mc-0 ivTkIz"><p class="CoreText-sc-1txzju1-0 dmGDNu"><span></span></p><div class="InjectLayout-sc-1i43xsx-0 bvEAgn"><img alt="Значок «Модератор»" class="chat-badge" src="/_ne/assets/5a2f193085ae6da0.png" srcset="/_ne/assets/5a2f193085ae6da0.png 1x, /_ne/assets/896a8c574b0b1436.png 2x, /_ne/assets/1333724146450c85.png 4x"></div><div class="InjectLayout-sc-1i43xsx-0 bvEAgn"><a data-a-target="chat-badge" class="ScCoreLink-sc-16kq0mq-0 dKXvAZ tw-link" rel="noopener noreferrer" target="_blank" href="https://www.twitch.tv/subs/deepins02"><img alt="Значок «2 года подписки»" class="chat-badge" src="/_ne/assets/3f6fe6cedfd54599.png" srcset="/_ne/assets/3f6fe6cedfd54599.png 1x, /_ne/assets/cb7b808ccfa46b30.png 2x, /_ne/assets/f4c8e94ab43caec3.png 4x"></a></div><div class="InjectLayout-sc-1i43xsx-0 bvEAgn"><img alt="Значок «Добро пожаловать в Майами»" class="chat-badge" src="/_ne/assets/bade9fd449b090f5.png" srcset="/_ne/assets/bade9fd449b090f5.png 1x, /_ne/assets/6d218674825188a1.png 2x, /_ne/assets/849854bbb68f1494.png 4x"></div><span class="chatter-name chatter-name--no-outline" role="button" tabindex="0"><span class="CoreText-sc-1txzju1-0 hwXaXN"><span style="color: rgb(255, 105, 180);">nezechkaa</span></span></span> отправлено в 09:30 PM<p></p></div></div><div class="Layout-sc-1xcs6mc-0 jVmFMh"><div class="InjectLayout-sc-1i43xsx-0 bohlnR"><button class="ScCoreButton-sc-ocjdkq-0 eBQIRH ScButtonIcon-sc-9yap0r-0 jcYIUn" aria-label="Hide for yourself"><div class="ButtonIconFigure-sc-1emm8lf-0 jgYFuA"><div class="ScSvgWrapper-sc-wkgzod-0 cnGLHG tw-svg"><svg width="24" height="24" viewBox="0 0 24 24" focusable="false" aria-hidden="true" role="presentation"><path fill-rule="evenodd" d="m2.293 3.707 18 18 1.414-1.414-3.683-3.683a7.98 7.98 0 0 0 .37-.404L22 12l-3.605-4.206A8 8 0 0 0 12.32 5h-.64a8 8 0 0 0-4.122 1.144l-3.85-3.851-1.415 1.414Zm6.738 3.91 2.45 2.45a2.003 2.003 0 0 1 2.451 2.451l2.678 2.678c.091-.094.18-.191.266-.291L19.366 12l-2.49-2.905A6 6 0 0 0 12.32 7h-.64a6 6 0 0 0-2.65.616Z" clip-rule="evenodd"></path><path d="M12.32 19c.74 0 1.469-.102 2.167-.299l-1.718-1.718a5.967 5.967 0 0 1-.449.017h-.64a6 6 0 0 1-4.556-2.095L4.634 12l1.455-1.697L4.67 8.885 2 12l3.605 4.206A8 8 0 0 0 11.68 19h.64Z"></path></svg></div></div></button></div><button class="ScCoreButton-sc-ocjdkq-0 eBQIRH ScButtonIcon-sc-9yap0r-0 jcYIUn" aria-label="Collapse"><div class="ButtonIconFigure-sc-1emm8lf-0 jgYFuA"><div class="ScSvgWrapper-sc-wkgzod-0 cnGLHG tw-svg"><svg width="24" height="24" viewBox="0 0 24 24" focusable="false" aria-hidden="true" role="presentation"><path d="m12.207 8 7.207 7.207L18 16.621l-5.793-5.793-5.793 5.793L5 15.207 12.207 8Z"></path></svg></div></div></button></div><div class="scrollable-trigger__wrapper"><div class="scrollable-trigger__trigger-area" style="height: 6px;"></div></div></div></div></div></div><div class="ScTransitionBase-sc-hx4quq-0 eDIDqh tw-transition" aria-hidden="false"><div data-test-selector="expanded-content" class="Layout-sc-1xcs6mc-0"></div></div></div></div></div></div></div></div></div></div></div><div class="scrollable-trigger__wrapper"><div class="scrollable-trigger__trigger-area" style="height: 20px;"></div></div></div></div></div></div></div><div class="Layout-sc-1xcs6mc-0 eZnXNl"><a aria-label="Пропустить чтение сообщений в чате" class="ScCoreLink-sc-16kq0mq-0 dKXvAZ tw-link" href="https://www.twitch.tv/deepins02/about#WYSIWGChatInputEditor_SkipChat"></a></div></div>';
const local_a3027c66 =
  '<div class="ScReactModalBase-sc-26ijes-0 hxQRkc tw-dialog-layer"><div class="ReactModal__Overlay ReactModal__Overlay--after-open react-modal__overlay" style="position: fixed; top: 0px; left: 0px; width: 1px; height: 1px;"><div class="ReactModal__Content ReactModal__Content--after-open react-modal__content" tabindex="-1" role="dialog" aria-modal="false" aria-labelledby="L7FFa5tkJiqdvdBI0gCy0KARwH0Ou4Cj-header" aria-describedby="L7FFa5tkJiqdvdBI0gCy0KARwH0Ou4Cj-body"><div data-popper-reference-hidden="false" data-popper-escaped="false" data-popper-placement="right-start" style="position: absolute; inset: 0px auto auto 0px; transform: translate(235px, 94px);"><div class="ScTransitionBase-sc-hx4quq-0 gfgXaz tw-transition" aria-hidden="false"><div class="Layout-sc-1xcs6mc-0 cduYYK"><div class="Layout-sc-1xcs6mc-0 egfniL" style="min-width: 0px; white-space: nowrap;"><div tabindex="0" class="Layout-sc-1xcs6mc-0 jguGVw"><div class="Layout-sc-1xcs6mc-0 bekVPP online-side-nav-channel-tooltip__body"><p class="CoreText-sc-1txzju1-0 eiWZkK">ОБНОВЛЕННАЯ ГТА 6 ЧОЧОЧОЧ ПАТЧ 2.0, ЛЮСИЯ ТЕПЕРЬ МУЖИК?</p><div class="Layout-sc-1xcs6mc-0 huDVhK"></div></div></div></div></div><div class="hidden-focusable-elem" tabindex="0" role="button" aria-label="Закрыть диалоговое окно" style="opacity: 0;"></div></div></div></div></div></div>';
const local_813301ed =
  '<div class="Layout-sc-1xcs6mc-0 iAmKWP chat-input-tray__open chat-input-tray__open--persistent"><div tabindex="0" role="button" class="chat-input-tray__clickable" data-test-selector="chat-input-tray-click-container"><div class="Layout-sc-1xcs6mc-0"><div class="Layout-sc-1xcs6mc-0 gmVVHc"><div class="Layout-sc-1xcs6mc-0 gwaYms"><div class="Layout-sc-1xcs6mc-0 dODgsZ chat-restriction-tray-icon"><div class="ScSvgWrapper-sc-wkgzod-0 ifiupy tw-svg"><svg width="24" height="24" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 1C5.925 1 1 5.925 1 12s4.925 11 11 11 11-4.925 11-11S18.075 1 12 1Zm1 5v2h-2V6h2Zm0 4v8h-2v-8h2Z" clip-rule="evenodd"></path></svg></div></div></div><div class="Layout-sc-1xcs6mc-0 czEmGI"><strong class="CoreText-sc-1txzju1-0 hFIYzu">Медленный режим</strong></div></div></div></div><div aria-live="polite" class="Layout-sc-1xcs6mc-0 exYZWV"></div></div>';
const local_9379d242 =
  '<div class="channel-root__info channel-root__info--with-chat" style="transition: transform 500ms; opacity: 1; min-height: 0px; margin-top: 484px;"><div class="channel-info-content"><section class="Layout-sc-1xcs6mc-0 skip-to-target" id="live-channel-stream-information" aria-label="Сведения о трансляции" aria-hidden="false"><div class="Layout-sc-1xcs6mc-0 gUwkId"><div class="Layout-sc-1xcs6mc-0 dhOkSg"><div></div><div class="Layout-sc-1xcs6mc-0 jrxUcj"><div class="Layout-sc-1xcs6mc-0 kzoINb"><a href="https://www.twitch.tv/stopb4n"><div class="Layout-sc-1xcs6mc-0 glFavL"><div class="ScAvatar-sc-144b42z-0 gPfuRt tw-avatar"><img class="InjectLayout-sc-1i43xsx-0 ceDQrC tw-image-avatar" src="/events/twitch-live/views/assets/7263263a0bf12a65.png?v=a97c9895e8ce" alt="stopb4n" style="object-fit: cover;"></div><div class="Layout-sc-1xcs6mc-0 ligjCk" style="bottom: -0.8rem; inset-inline-start: 50%; transform: translateX(-50%);"><div class="Layout-sc-1xcs6mc-0 ScLayoutCssVars-sc-1pn65j5-0 hoISqi gxifTI"><div class="Layout-sc-1xcs6mc-0 ScChannelStatusTextIndicatorMask-sc-qtgrnb-1 fbNkGC ddOnQd"><div class="ScChannelStatusTextIndicator-sc-qtgrnb-0 jOeezg tw-channel-status-text-indicator"><span class="CoreText-sc-1txzju1-0 dvMdqW">В ЭФИРЕ</span></div></div></div></div></div></a></div><div class="Layout-sc-1xcs6mc-0 hbESwz"><div class="Layout-sc-1xcs6mc-0 kEFEDy metadata-layout__support"><div class="Layout-sc-1xcs6mc-0 bSdXJN"><div class="Layout-sc-1xcs6mc-0 gBgfxP"><a href="https://www.twitch.tv/stopb4n"><h1 class="CoreText-sc-1txzju1-0 ScTitleText-sc-d9mj2s-0 fPJBrv GsAAv InjectLayout-sc-1i43xsx-0 kMQdEY tw-title">stopb4n</h1></a><div class="Layout-sc-1xcs6mc-0 gKROjp"><div class="Layout-sc-1xcs6mc-0 eMiCgX"><div class="Layout-sc-1xcs6mc-0 kBZhWz"><div class="Layout-sc-1xcs6mc-0 cIiBCd"></div></div></div></div></div></div><div class="Layout-sc-1xcs6mc-0 ecHdtp"><div data-target="channel-header-right" class="Layout-sc-1xcs6mc-0 eQVowo"><div class="Layout-sc-1xcs6mc-0 glFavL"><div class="Layout-sc-1xcs6mc-0 hfvMUH"><div class="InjectLayout-sc-1i43xsx-0 iUNIaK" style="opacity: 1;"><div class="Layout-sc-1xcs6mc-0 FQZKF"><div class="Layout-sc-1xcs6mc-0 BTpDv"><div class="Layout-sc-1xcs6mc-0 kNfAwj"><div style="opacity: 1;"><div class="Layout-sc-1xcs6mc-0 cVlXVX"><div class="Layout-sc-1xcs6mc-0 bKKFCB"><button aria-label="Отслеживать stopb4n" data-a-target="follow-button" data-test-selector="follow-button" class="ScCoreButton-sc-ocjdkq-0 fvjDUd"><div class="ScCoreButtonLabel-sc-s7h2b7-0 bfhate"><div data-a-target="tw-core-button-label-text" class="Layout-sc-1xcs6mc-0 zdujK"><div class="Layout-sc-1xcs6mc-0 fUlmtj"><div class="InjectLayout-sc-1i43xsx-0 gQWcIq" style="transition: transform; opacity: 1;"><div class="ScAnimation-sc-s60rmz-0 iALTaU tw-animation" data-a-target="tw-animation-target"><div class="Layout-sc-1xcs6mc-0 fUlmtj"><div class="InjectLayout-sc-1i43xsx-0 bohlnR"><div class="ScSvgWrapper-sc-wkgzod-0 cwspUC tw-svg"><svg width="24" height="24" viewBox="0 0 24 24"><path fill-rule="evenodd" d="m12 6.429 1.036-1.006A5.076 5.076 0 0 1 16.57 4H17c2.761 0 5 2.175 5 4.857v.417a4.788 4.788 0 0 1-1.465 3.434L12 21l-8.536-8.292A4.788 4.788 0 0 1 2 9.274v-.417C2 6.175 4.239 4 7 4h.429c1.326 0 2.597.512 3.535 1.422L12 6.429Zm-2.43.428A3.076 3.076 0 0 0 7.43 6H7C5.288 6 4 7.333 4 8.857v.417c0 .739.302 1.46.858 2L12 18.212l7.142-6.938c.556-.54.858-1.261.858-2v-.417C20 7.333 18.712 6 17 6h-.429c-.814 0-1.583.315-2.142.857L12 9.217l-2.43-2.36Z" clip-rule="evenodd"></path></svg></div></div></div></div></div><span><div style="transition: all; opacity: 1;">Отслеживать</div></span></div></div></div></button></div></div></div></div></div></div></div></div></div><div class="Layout-sc-1xcs6mc-0 dbwBNW"><div class="Layout-sc-1xcs6mc-0 kBZhWz"><div class="Layout-sc-1xcs6mc-0 kakmLO"><div class="InjectLayout-sc-1i43xsx-0 bohlnR"><div class="Layout-sc-1xcs6mc-0 ScLayoutCssVars-sc-1pn65j5-0 hoISqi cnwwBp tw-root--theme-dark"><button class="ScCoreButton-sc-ocjdkq-0 jRpFkX InjectLayout-sc-1i43xsx-0" aria-label="Подарить подписку" data-a-target="gift-button" data-test-selector="subscribe-button__dropdown"><div class="ScCoreButtonLabel-sc-s7h2b7-0 bfhate"><div class="Layout-sc-1xcs6mc-0 bPLZqY"><div class="ScCoreButtonIcon-sc-ypak37-0 hdLxbr tw-core-button-icon"><div class="ScSvgWrapper-sc-wkgzod-0 cnGLHG tw-svg" data-a-selector="tw-core-button-icon"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M5 5.192V7H2v8h1v7h18v-7h1V7h-3V5.192a3.192 3.192 0 0 0-5.93-1.642L12 5.333 10.93 3.55A3.193 3.193 0 0 0 5 5.192ZM17 7V5.192a1.192 1.192 0 0 0-2.215-.613L13.332 7H17Zm-6.332 0L9.215 4.579A1.192 1.192 0 0 0 7 5.192V7h3.668ZM11 9v4H4V9h7Zm2 0v4h7V9h-7Zm-8 6h6v5H5v-5Zm8 0v5h6v-5h-6Z" clip-rule="evenodd"></path></svg></div></div></div><div data-a-target="tw-core-button-label-text" class="Layout-sc-1xcs6mc-0 fBTnZT">Подарить подписку</div><div class="Layout-sc-1xcs6mc-0 bPLZqY"><div class="ScCoreButtonIcon-sc-ypak37-0 fUsRQA tw-core-button-icon"><div class="ScSvgWrapper-sc-wkgzod-0 cnGLHG tw-svg" data-a-selector="tw-core-button-icon"><svg width="24" height="24" viewBox="0 0 24 24"><path fill-rule="evenodd" d="m12.207 15.621 5.207-5.207L16 9l-3.793 3.793L8.414 9 7 10.414l5.207 5.207Z" clip-rule="evenodd"></path></svg></div></div></div></div></button></div></div></div><div class="Layout-sc-1xcs6mc-0 fOnigQ"><div class="InjectLayout-sc-1i43xsx-0 bohlnR"><button class="ScCoreButton-sc-ocjdkq-0 jRpFkX InjectLayout-sc-1i43xsx-0" aria-label="Подписаться" data-a-target="subscribe-button" data-test-selector="subscribe-button__dropdown"><div class="ScCoreButtonLabel-sc-s7h2b7-0 bfhate"><div class="Layout-sc-1xcs6mc-0 bPLZqY"><div class="ScCoreButtonIcon-sc-ypak37-0 hdLxbr tw-core-button-icon"><div class="ScSvgWrapper-sc-wkgzod-0 cnGLHG tw-svg" data-a-selector="tw-core-button-icon"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M14.026 9.626 12 5.114 9.974 9.626l-4.909.514 3.666 3.28-1.029 4.815L12 15.775l4.298 2.46-1.03-4.816 3.667-3.279-4.91-.514ZM8.62 7.756l-5.525.58c-1.052.11-1.476 1.405-.69 2.109l4.127 3.691-1.153 5.395c-.22 1.028.89 1.828 1.808 1.303L12 18.08l4.812 2.755c.917.525 2.028-.275 1.808-1.303l-1.153-5.395 4.127-3.691c.787-.704.362-2-.69-2.11l-5.525-.578-2.262-5.037c-.43-.96-1.803-.96-2.234 0L8.62 7.757Z" clip-rule="evenodd"></path></svg></div></div></div><div data-a-target="tw-core-button-label-text" class="Layout-sc-1xcs6mc-0 fBTnZT">Подписаться</div><div class="Layout-sc-1xcs6mc-0 bPLZqY"><div class="ScCoreButtonIcon-sc-ypak37-0 fUsRQA tw-core-button-icon"><div class="ScSvgWrapper-sc-wkgzod-0 cnGLHG tw-svg" data-a-selector="tw-core-button-icon"><svg width="24" height="24" viewBox="0 0 24 24"><path fill-rule="evenodd" d="m12.207 15.621 5.207-5.207L16 9l-3.793 3.793L8.414 9 7 10.414l5.207 5.207Z" clip-rule="evenodd"></path></svg></div></div></div></div></button></div></div></div></div></div></div><div class="Layout-sc-1xcs6mc-0 metadata-layout__secondary-button-spacing"></div></div><div class="Layout-sc-1xcs6mc-0 iIrguK"><div class="Layout-sc-1xcs6mc-0 daQWlX"><div class="Layout-sc-1xcs6mc-0 fNeeNK"><div class="Layout-sc-1xcs6mc-0 gLYEfl"><p data-a-target="stream-title" dir="auto" class="CoreText-sc-1txzju1-0 cmSQVt"></p></div><div><div><div class="Layout-sc-1xcs6mc-0 gtERsD"><div class="Layout-sc-1xcs6mc-0 jMVKsm"><a data-a-target="stream-game-link" class="ScCoreLink-sc-16kq0mq-0 dKXvAZ tw-link" href="https://www.twitch.tv/directory/category/just-chatting"><span class="CoreText-sc-1txzju1-0 dUbDic">Общение</span></a></div><div class="Layout-sc-1xcs6mc-0 bvtzll"><div class="InjectLayout-sc-1i43xsx-0 ftOOkz" style="position: relative;"><div style="display: none;"></div><div class="InjectLayout-sc-1i43xsx-0 iMuiJa"><a aria-label="Тег, Русский" data-a-target="Русский" class="ScTag-sc-ajnfk3-0 ifUgqT tw-tag" href="https://www.twitch.tv/directory/all/tags/%D0%A0%D1%83%D1%81%D1%81%D0%BA%D0%B8%D0%B9"><div class="ScTagContent-sc-ajnfk3-1 dwyUFI"><div class="ScTruncateText-sc-i3kjgq-0 hgrSLi"><span class="ScTruncateTextContent-sc-i3kjgq-1 fBPlaH">Русский</span></div></div></a></div><div class="InjectLayout-sc-1i43xsx-0 gAkWaq"><a aria-label="Тег, DropsВключены" data-a-target="DropsВключены" class="ScTag-sc-ajnfk3-0 ifUgqT tw-tag" href="https://www.twitch.tv/directory/all/tags/Drops%D0%92%D0%BA%D0%BB%D1%8E%D1%87%D0%B5%D0%BD%D1%8B"><div class="ScTagContent-sc-ajnfk3-1 dwyUFI"><div class="ScTruncateText-sc-i3kjgq-0 hgrSLi"><span class="ScTruncateTextContent-sc-i3kjgq-1 fBPlaH">DropsВключены</span></div></div></a></div></div></div></div></div></div></div></div><div class="Layout-sc-1xcs6mc-0 iPbijL"><div class="Layout-sc-1xcs6mc-0 iVlCZw"><div class="Layout-sc-1xcs6mc-0 bdHdbJ"><div class="Layout-sc-1xcs6mc-0 bEdcmR"><div class="Layout-sc-1xcs6mc-0 bgpHZG"><div class="Layout-sc-1xcs6mc-0 bPLZqY"><div role="presentation" class="Layout-sc-1xcs6mc-0 kaNubX"><div class="ScSvgWrapper-sc-wkgzod-0 jUftkp tw-svg"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M6 8a6 6 0 1 1 7.025 5.913l.012.036A3 3 0 0 0 15.883 16H17a4 4 0 0 1 4 4v2h-2v-2a2 2 0 0 0-2-2h-1.117A5 5 0 0 1 12 16.15 5 5 0 0 1 8.117 18H7a2 2 0 0 0-2 2v2H3v-2a4 4 0 0 1 4-4h1.117a3 3 0 0 0 2.846-2.051l.012-.036A6.002 6.002 0 0 1 6 8Zm6 4a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z" clip-rule="evenodd"></path></svg></div></div><strong data-a-target="animated-channel-viewers-count" aria-hidden="true" class="CoreText-sc-1txzju1-0 kXDhTe">1&nbsp;374</strong><p class="CoreText-sc-1txzju1-0 fJYwSz InjectLayout-sc-1i43xsx-0 hyrBH">1&nbsp;374 зрителя</p></div></div><div class="Layout-sc-1xcs6mc-0 bgpHZG"><span class="live-time"><span aria-hidden="true">3:55:02</span><p class="CoreText-sc-1txzju1-0 fJYwSz InjectLayout-sc-1i43xsx-0 hyrBH">3:55:02 с начала прямой трансляции</p></span></div></div><div class="Layout-sc-1xcs6mc-0 lbPgQn"><button class="ScCoreButton-sc-ocjdkq-0 iQpwXl ScButtonIcon-sc-9yap0r-0 lnIUQQ" data-a-target="share-button" title="Поделиться" aria-label="Поделиться" aria-expanded="false"><div class="ButtonIconFigure-sc-1emm8lf-0 jgYFuA"><div class="ScSvgWrapper-sc-wkgzod-0 cnGLHG tw-svg"><svg width="24" height="24" viewBox="0 0 24 24" focusable="false" aria-hidden="true" role="presentation"><path d="M13 6v10h-2V6L9.5 7.5 8 6l4-4 4 4-1.5 1.5L13 6Z"></path><path d="M6 8h3v2H6v10h12V10h-3V8h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2Z"></path></svg></div></div></button><button class="ScCoreButton-sc-ocjdkq-0 eBQIRH ScButtonIcon-sc-9yap0r-0 jcYIUn" aria-label="Другие параметры" title="Другие параметры" aria-expanded="false" data-a-target="report-button-more-button"><div class="ButtonIconFigure-sc-1emm8lf-0 jgYFuA"><div class="ScSvgWrapper-sc-wkgzod-0 cnGLHG tw-svg"><svg width="24" height="24" viewBox="0 0 24 24" focusable="false" aria-hidden="true" role="presentation"><path d="M10 5a2 2 0 1 1 4 0 2 2 0 0 1-4 0Zm0 7a2 2 0 1 1 4 0 2 2 0 0 1-4 0Zm2 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"></path></svg></div></div></button></div></div></div></div></div></div></div></div></div></section><div><div class="Layout-sc-1xcs6mc-0 hgGjHP"></div><div class="Layout-sc-1xcs6mc-0 dzySBZ"><div><section class="Layout-sc-1xcs6mc-0 skip-to-target" id="live-channel-about-panel" aria-label="Панель «О канале»" aria-hidden="false"><div><div style="display: none;"></div><div class="Layout-sc-1xcs6mc-0 iFXGqU"><div class="Layout-sc-1xcs6mc-0 eEQrDE about-section"><div class="Layout-sc-1xcs6mc-0 eEpDIo about-section__panel" data-a-target="about-panel" data-id="63a375dc525e"><div class="Layout-sc-1xcs6mc-0 dzSuJq"><div class="Layout-sc-1xcs6mc-0 ciNPjh"><h3 class="CoreText-sc-1txzju1-0 ScTitleText-sc-d9mj2s-0 fPJBrv GsAAv tw-title">Информация: stopb4n</h3></div></div><div class="Layout-sc-1xcs6mc-0 fVtlGP about-section__panel--content"><div class="Layout-sc-1xcs6mc-0 ljFNFH"><div class="Layout-sc-1xcs6mc-0 krCxdH"><div class="Layout-sc-1xcs6mc-0 bwLkdq"><div class="ScTokenOverrideCSSVars-sc-13alv3m-0 gkWsqm"><div class="ScAccentRegionCssVars-sc-1gab5n-0 jNvrFF"><span class="CoreText-sc-1txzju1-0 gWxOkJ"><div class="Layout-sc-1xcs6mc-0 TEjao"><div class="Layout-sc-1xcs6mc-0 dJsbcx"><span class="CoreText-sc-1txzju1-0 cmDKky InjectLayout-sc-1i43xsx-0 iiBMrE">338&nbsp;582</span> фолловера</div></div></span></div></div></div><p dir="auto" class="CoreText-sc-1txzju1-0 camYLP">РКН: https://clck.ru/3Gfxfp По вопросам рекламы и сотрудничества: TG: t.me/AleksFedosov / email: aleksf.pr@gmail.com</p></div><div class="ScTokenOverrideCSSVars-sc-13alv3m-0 gkWsqm"><div class="ScAccentRegionCssVars-sc-1gab5n-0 jNvrFF"><div class="Layout-sc-1xcs6mc-0 hKTsTR"><div class="Layout-sc-1xcs6mc-0 cxHDze"><div class="Layout-sc-1xcs6mc-0 KpFOC social-media-link"><div class="Layout-sc-1xcs6mc-0 kOcUUN social-media-link__container"><div class="Layout-sc-1xcs6mc-0 social-media-link__accent"><a role="link" class="ScCoreLink-sc-16kq0mq-0 evGayq tw-link" rel="noopener noreferrer" target="_blank" href="https://www.instagram.com/_stopban/"><div class="Layout-sc-1xcs6mc-0 kOcUUN"><div class="Layout-sc-1xcs6mc-0 bEpmlQ"><span class="CoreText-sc-1txzju1-0 fJYwSz InjectLayout-sc-1i43xsx-0 fsEGCG"><div class="ScSvgWrapper-sc-wkgzod-0 cwspUC tw-svg"><svg width="24" height="24" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 7.07a4.93 4.93 0 1 0 0 9.859 4.93 4.93 0 0 0 0-9.859Zm0 8.13a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Z" clip-rule="evenodd"></path><path d="M18.276 6.875a1.152 1.152 0 1 1-2.304 0 1.152 1.152 0 0 1 2.304 0Z"></path><path fill-rule="evenodd" d="M12 2.4c-2.608 0-2.935.011-3.959.058-1.021.046-1.719.209-2.33.446a4.702 4.702 0 0 0-1.7 1.107 4.702 4.702 0 0 0-1.107 1.7c-.237.611-.4 1.309-.446 2.33C2.41 9.066 2.4 9.393 2.4 12s.011 2.934.058 3.958c.046 1.022.209 1.72.446 2.33a4.702 4.702 0 0 0 1.107 1.7 4.707 4.707 0 0 0 1.7 1.108c.611.237 1.31.4 2.33.446 1.025.047 1.352.058 3.959.058s2.934-.011 3.958-.058c1.022-.047 1.72-.209 2.33-.446a4.704 4.704 0 0 0 1.7-1.108 4.705 4.705 0 0 0 1.108-1.7c.237-.61.4-1.308.446-2.33.047-1.024.058-1.351.058-3.958 0-2.608-.011-2.934-.058-3.958-.047-1.022-.209-1.72-.446-2.33a4.701 4.701 0 0 0-1.108-1.7 4.705 4.705 0 0 0-1.7-1.108c-.611-.237-1.309-.4-2.33-.446-1.024-.047-1.351-.058-3.959-.058Zm0 1.73c2.563 0 2.866.01 3.879.056.936.042 1.444.198 1.782.33.448.174.768.382 1.104.718.336.336.544.656.718 1.104.132.338.288.847.33 1.782.047 1.013.056 1.316.056 3.88 0 2.563-.01 2.867-.055 3.879-.043.936-.2 1.444-.33 1.783a2.978 2.978 0 0 1-.719 1.104 2.97 2.97 0 0 1-1.104.718c-.338.13-.846.287-1.782.33-1.012.046-1.316.056-3.88.056-2.563 0-2.867-.01-3.879-.056-.936-.043-1.444-.2-1.782-.33a2.978 2.978 0 0 1-1.104-.719 2.969 2.969 0 0 1-.718-1.103c-.132-.339-.288-.847-.33-1.783-.047-1.012-.056-1.316-.056-3.88 0-2.563.01-2.866.056-3.879.042-.935.198-1.444.33-1.782.174-.448.382-.768.718-1.104a2.969 2.969 0 0 1 1.104-.718c.338-.132.846-.288 1.782-.33C9.133 4.139 9.436 4.13 12 4.13Z" clip-rule="evenodd"></path></svg></div></span></div><p class="CoreText-sc-1txzju1-0 cwkUIP">INSTA</p></div></a></div></div><div class="Layout-sc-1xcs6mc-0 hCwBMy social-media-link__external-link-icon"><div class="ScSvgWrapper-sc-wkgzod-0 hmERDg tw-svg"><svg width="24" height="24" viewBox="0 0 24 24" aria-label="Внешние ссылки на социальные сети"><path fill-rule="evenodd" d="M6 4h14v14h-2V7.5L5.5 20 4 18.5 16.5 6H6V4Z" clip-rule="evenodd"></path></svg></div></div></div></div></div></div></div></div></div></div></div></div></div></section></div><div><div class="Layout-sc-1xcs6mc-0 channel-panels"><div class="channel-panels-container" data-test-selector="masonry_container_selector" style="position: relative; width: 660px; height: 971px;"><div style="position: absolute; left: 0px; top: 0px;"><div class="Layout-sc-1xcs6mc-0 KKpRw default-panel" data-test-selector="channel_panel_test_selector" data-a-target="panel-0"><a data-test-selector="link_url_test_selector" class="ScCoreLink-sc-16kq0mq-0 dKXvAZ tw-link" rel="noopener noreferrer" target="_blank" href="https://linkwb.ru/osLtI"><img data-test-selector="image_test_selector" src="/events/twitch-live/views/assets/3fab7cfc754db478.png?v=3f22deffaa8a" alt="Содержимое панели"></a></div></div><div style="position: absolute; left: 340px; top: 0px;"><div class="Layout-sc-1xcs6mc-0 KKpRw default-panel" data-test-selector="channel_panel_test_selector" data-a-target="panel-1"><a data-test-selector="link_url_test_selector" class="ScCoreLink-sc-16kq0mq-0 dKXvAZ tw-link" rel="noopener noreferrer" target="_blank" href="https://2814495.redirect.appmetrica.yandex.com/catalog/hidden-category/117428?appmetrica_tracking_id=102153858477755506&amp;referrer=reattribution%3D1&amp;Stopb4n&amp;Stopb4n"><img data-test-selector="image_test_selector" src="/events/twitch-live/views/assets/2859a6163c499a92.jpg?v=0438b26e0cc9" alt="Содержимое панели"></a></div></div><div style="position: absolute; left: 0px; top: 516px;"><div class="Layout-sc-1xcs6mc-0 KKpRw default-panel" data-test-selector="channel_panel_test_selector" data-a-target="panel-3"><a data-test-selector="link_url_test_selector" class="ScCoreLink-sc-16kq0mq-0 dKXvAZ tw-link" rel="noopener noreferrer" target="_blank" href="https://www.donationalerts.com/r/stopb4n"><img data-test-selector="image_test_selector" src="/events/twitch-live/views/assets/12025accdbdab85a.png?v=bb436be924df" alt="Содержимое панели"></a></div></div><div style="position: absolute; left: 340px; top: 616px;"><div class="Layout-sc-1xcs6mc-0 KKpRw default-panel" data-test-selector="channel_panel_test_selector" data-a-target="panel-4"><a data-test-selector="link_url_test_selector" class="ScCoreLink-sc-16kq0mq-0 dKXvAZ tw-link" rel="noopener noreferrer" target="_blank" href="https://t.me/stopbaba"><img data-test-selector="image_test_selector" src="/events/twitch-live/views/assets/029287bc19f3fd2f.png?v=19bf8a76b4e9" alt="Содержимое панели"></a></div></div></div></div></div></div></div></div></div>';
const [
  local_599f5fa5,
  local_599f5fa5_2,
  local_599f5fa5_3,
  local_599f5fa5_4,
  local_599f5fa5_5,
  local_599f5fa5_6,
  local_599f5fa5_7,
  local_599f5fa5_8,
] = [
  local_22f92dd6,
  local_5fa4e0e8,
  local_ee0294d1,
  local_68781af7,
  local_022ff9bc,
  local_a3027c66,
  local_813301ed,
  local_9379d242,
];
const local_5a0c9e4f = new Intl.PluralRules("ru");
const local_fde36742 = new Intl.NumberFormat("ru-RU");
const local_bbc6bfb3 = new Intl.RelativeTimeFormat("ru", {
  numeric: "auto",
});
const local_c1cf0d0f = (arg, arg_2, arg_3, arg_4) =>
  ({
    one: arg_2,
    few: arg_3,
  })[local_5a0c9e4f.select(arg)] ?? arg_4;
const local_2293605f = (arg) => local_fde36742.format(arg);
const local_d4bf2931 = (arg) =>
  local_c1cf0d0f(arg, "зритель", "зрителя", "зрителей");
const local_e4ec96b2 = (arg) =>
  local_c1cf0d0f(arg, "просмотр", "просмотра", "просмотров");
const local_8a22c9f0 = (arg) =>
  local_c1cf0d0f(arg, "фолловер", "фолловера", "фолловеров");
function fn_909eb54c(arg) {
  let local = Math.max(0, Math.floor(arg / 1000));
  let local_2 = (arg) => String(arg).padStart(2, "0");
  return `${Math.floor(local / 3600)}:${local_2(Math.floor(local / 60) % 60)}:${local_2(local % 60)}`;
}
function fn_74f6e990(arg, arg_2 = Date.now()) {
  let local = (arg_2 - Date.parse(arg)) / 3600000;
  if (local < 1) {
    return local_bbc6bfb3.format(
      -Math.max(1, Math.round(local * 60)),
      "minute",
    );
  }
  let local_2 = Math.round(local / 24);
  if (Math.round(local) < 24) {
    return local_bbc6bfb3.format(-Math.round(local), "hour");
  }
  if (local_2 < 30) {
    return local_bbc6bfb3.format(-local_2, "day");
  }
  let local_3 = Math.max(1, Math.round(local_2 / 30.44));
  if (local_3 < 12) {
    return local_bbc6bfb3.format(-local_3, "month");
  }
  return local_bbc6bfb3.format(-Math.round(local_2 / 365), "year");
}
const local_44b131ef = [
  "#ff0000",
  "#0000ff",
  "#008000",
  "#b22222",
  "#ff7f50",
  "#9acd32",
  "#ff4500",
  "#2e8b57",
  "#daa520",
  "#d2691e",
  "#5f9ea0",
  "#1e90ff",
  "#ff69b4",
  "#8a2be2",
  "#00ff7f",
];
const local_f06debfc_8 = 0.3;
function fn_4bea10de(arg, arg_2) {
  let local = /^#[\da-f]{6}$/i.test(arg)
    ? arg
    : local_44b131ef[
        [...arg_2].reduce((arg, arg_2) => arg + arg_2.charCodeAt(0), 0) %
          local_44b131ef.length
      ];
  let local_2 = [1, 3, 5].map(
    (arg) => parseInt(local.slice(arg, arg + 2), 16) / 255,
  );
  let local_3 = 0.299 * local_2[0] + 0.587 * local_2[1] + 0.114 * local_2[2];
  if (local_3 >= local_f06debfc_8) {
    return local;
  }
  let local_4 = (local_f06debfc_8 - local_3) / (1 - local_3);
  return `rgb(${local_2.map((arg) => Math.round((arg + (1 - arg) * local_4) * 255)).join(", ")})`;
}
const local_5bcf1641 = (arg, arg_2, arg_3 = "") =>
  Object.assign(document.createElement(arg), {
    className: arg_2,
    textContent: arg_3,
  });
function fn_cc1fefe1(arg) {
  if ("emote" in arg) {
    let local = document.createElement("img");
    local.className = "chat-line__message--emote ne-tl-emote";
    local.alt = local.title = arg.text;
    let local_2 = (arg) =>
      `https://static-cdn.jtvnw.net/emoticons/v2/${arg.emote}/default/dark/${arg}`;
    local.srcset = `${local_2("1.0")} 1x, ${local_2("2.0")} 2x, ${local_2("3.0")} 4x`;
    local.src = local_2("1.0");
    return local;
  }
  if ("link" in arg) {
    let local = local_5bcf1641(
      "a",
      "ScCoreLink-sc-16kq0mq-0 link-fragment tw-link",
      arg.text,
    );
    local.href = arg.link;
    local.target = "_blank";
    local.rel = "noreferrer noopener";
    return local;
  }
  let local = local_5bcf1641(
    "span",
    "mention" in arg ? "mention-fragment" : "text-fragment",
    arg.text,
  );
  if (!("mention" in arg)) {
    local.dataset.aTarget = "chat-message-text";
  }
  return local;
}
const local_3e31dd84 = (arg) => fn_a09bdeee(arg).map(fn_cc1fefe1);
function fn_7b94a4f0({ tags: arg, nick: arg_2 }) {
  let local = arg["display-name"] || arg.login || arg_2;
  let local_2 = arg.login || arg_2;
  if (local_2 && local.toLowerCase() !== local_2) {
    return `${local} (${local_2})`;
  }
  return local;
}
function fn_e9a2e2a1(arg, arg_2) {
  let { tags: local } = arg;
  let { text: local_2, isAction: local_3 } = fn_4b0654c8(arg.params[1] ?? "");
  let local_4 = arg.nick || local.login || "";
  let local_5 = fn_7b94a4f0(arg);
  let local_6 = local["reply-parent-display-name"];
  let local_7 = local_6 ? (/^@\S+ /.exec(local_2)?.[0] ?? "") : "";
  let local_8 = [...local_7].length;
  let local_9 = local_8
    ? (local.emotes ?? "").replace(
        /(\d+)-(\d+)/g,
        (arg, arg_2, arg_3) => `${arg_2 - local_8}-${arg_3 - local_8}`,
      )
    : local.emotes;
  let local_10 = fn_95a82061(local_599f5fa5);
  local_10.dataset.neTl = local.id ?? "";
  local_10.dataset.neTlUser = local_4;
  local_10.dataset.neTlAccount = local["user-id"] ?? "";
  let local_11 = local_33db5249(".chat-line__message", local_10);
  local_11.dataset.aUser = local_4;
  local_11.ariaLabel = `${local_5}: ${local_2}`;
  let local_12 = local_33db5249("p[title]", local_10);
  let local_13 = local_33db5249(
    ".chat-line__message-container",
    local_10,
  ).firstElementChild;
  if (local_6) {
    local_12.title = local["reply-parent-msg-body"] ?? "";
    let [local, local_2] = local_12.querySelectorAll("span");
    fn_9f502948(local, `@${local_6}`);
    fn_9f502948(local_2, local_12.title);
  } else {
    local_13.remove();
  }
  let local_14 = local_33db5249(".chat-author__display-name", local_10);
  fn_9f502948(local_14, local_5);
  local_14.dataset.aUser = local_4;
  local_14.style.color = fn_4bea10de(local.color ?? "", local_4);
  let local_15 = local_33db5249(
    ".chat-line__username-container > span",
    local_10,
  );
  let local_16 = local_15.firstElementChild;
  let local_17 = (local.badges ?? "")
    .split(",")
    .flatMap((arg) => arg_2[arg] ?? []);
  local_15.replaceChildren(
    ...local_17.map(({ image: arg, title: arg_2 }) => {
      let local = local_16.cloneNode(true);
      let local_2 = local.querySelector("img");
      local_2.src = arg;
      local_2.alt = arg_2;
      local_2.title = arg_2;
      return local;
    }),
  );
  let local_18 = local_33db5249(
    '[data-a-target="chat-line-message-body"]',
    local_10,
  );
  local_18.replaceChildren(
    ...fn_a09bdeee(local_2.slice(local_7.length), local_9).map(fn_cc1fefe1),
  );
  if (local_3) {
    local_18.style.color = local_14.style.color;
    local_18.style.fontStyle = "italic";
    fn_9f502948(local_18.previousElementSibling, "./entry-13.js");
  }
  let local_19 = local_33db5249(".chat-line__reply-icon button", local_10);
  if (local_19) {
    local_19.ariaLabel = `Щелкните, чтобы ответить @${local_5}`;
  }
  if (local["msg-id"] === "highlighted-message") {
    local_11.dataset.neTlMark = "paid";
  } else if (local["first-msg"] === "1") {
    local_11.dataset.neTlMark = "first";
  }
  return local_10;
}
const local_fe82cf4a = {
  Prime: "Prime",
  1000: "1-го уровня",
  2000: "2-го уровня",
  3000: "3-го уровня",
};
const local_5a0c9e4f_2 = new Intl.PluralRules("ru");
const local_c7dd5700 = (arg) =>
  `${local_2293605f(arg)} ${
    {
      one: "месяц",
      few: "месяца",
    }[local_5a0c9e4f_2.select(arg)] ?? "месяцев"
  }`;
const local_59398572 = (arg) =>
  `${local_2293605f(arg)} ${
    {
      one: "подписку",
      few: "подписки",
    }[local_5a0c9e4f_2.select(arg)] ?? "подписок"
  }`;
function fn_2b9a2384(arg) {
  let local = local_fe82cf4a[arg["msg-param-sub-plan"] ?? ""] ?? "";
  switch (arg["msg-id"]) {
    case "sub":
      return `оформляет подписку ${local}`;
    case "resub":
      return `продлевает подписку ${local}: уже ${local_c7dd5700(Number(arg["msg-param-cumulative-months"]) || 1)}`;
    case "subgift":
      return `дарит подписку ${local} зрителю ${arg["msg-param-recipient-display-name"] ?? ""}`;
    case "submysterygift":
      return `дарит сообществу ${local_59398572(Number(arg["msg-param-mass-gift-count"]) || 1)}`;
    case "giftpaidupgrade":
    case "primepaidupgrade":
      return "продолжает подписку за свой счёт";
    case "raid":
      return `проводит рейд. Зрителей: ${local_2293605f(Number(arg["msg-param-viewerCount"]) || 0)}`;
    case "announcement":
      return "";
    default:
      return;
  }
}
function fn_86d9cd71(arg, arg_2) {
  let local = fn_2b9a2384(arg.tags);
  if (local === undefined) {
    return;
  }
  let local_2 = local_5bcf1641("div", "ne-tl-notice");
  if (local) {
    let local = local_5bcf1641("p", "chat-line__status");
    local.append(local_5bcf1641("strong", "", fn_7b94a4f0(arg)), ` ${local}`);
    local_2.append(local);
  } else {
    local_2.append(
      local_5bcf1641("p", "chat-line__status ne-tl-notice-title", "Объявление"),
    );
  }
  if (arg.params[1]) {
    local_2.append(
      fn_e9a2e2a1(
        {
          ...arg,
          nick: arg.tags.login ?? arg.nick,
        },
        arg_2,
      ),
    );
  }
  return local_2;
}
const local_9b6a3393 = (arg) =>
  local_5bcf1641("div", "chat-line__status ne-tl-status", arg);
function fn_4ced4893(arg) {
  local_33db5249(
    '[data-a-target="chat-line-message-body"]',
    arg,
  )?.replaceChildren(
    local_5bcf1641(
      "span",
      "chat-line__message--deleted-notice ne-tl-deleted",
      "Сообщение удалено модератором.",
    ),
  );
}
const local_cbec7984 = new Intl.DateTimeFormat("en-US", {
  hour: "2-digit",
  minute: "2-digit",
});
let local_603ced16 = {};
let local_657db3b7_2;
function fn_84d80c49(arg) {
  let local = local_603ced16[arg];
  if (!local) {
    return [];
  }
  let local_2 = document.createElement("div");
  local_2.className = "ne-tl-badge";
  let local_3 = Object.assign(document.createElement("img"), {
    className: "chat-badge",
    src: local.image,
    alt: local.title,
    title: local.title,
  });
  local_2.append(local_3);
  return [local_2];
}
function fn_b30fbc7a(
  arg,
  {
    by: arg_2,
    name: arg_3,
    color: arg_4,
    badges: arg_5,
    text: arg_6,
    sentAt: arg_7,
  },
) {
  let local = local_33db5249(".pinned-chat__message", arg);
  let local_2 = local_33db5249(".pinned-chat__pinned-by p", arg);
  let local_3 = local?.parentElement?.nextElementSibling;
  if (!local || !local_2 || !local_3) {
    return;
  }
  while (local_2.nextSibling) {
    local_2.nextSibling.remove();
  }
  let local_4 = document.createElement("span");
  local_4.append(
    ...fn_84d80c49(
      arg_5.find((arg) =>
        /^(broadcaster|moderator|lead_moderator)\//.test(arg),
      ) ?? "moderator/1",
    ),
    arg_2,
  );
  local_2.replaceChildren("Закреплено: ", local_4);
  local.replaceChildren(...local_3e31dd84(arg_6));
  let local_5 = local_3.firstElementChild ?? local_3;
  while (local_5.nextSibling) {
    local_5.nextSibling.remove();
  }
  let local_6 = Object.assign(document.createElement("b"), {
    className: "ne-tl-pinned-name",
    textContent: arg_3,
  });
  local_6.style.color = fn_4bea10de(arg_4, arg_3.toLowerCase());
  let local_7 =
    local_33db5249(".pinned-chat__scrollable-area__gradient", arg) ??
    local_33db5249(".pinned-chat__scrollable-area", arg);
  local_5.replaceChildren(
    ...arg_5.flatMap(fn_84d80c49),
    local_6,
    ` отправлено в ${local_cbec7984.format(new Date(arg_7))}`,
  );
  if (local_7 && local_7.scrollHeight - local_7.clientHeight < 12) {
    local_7.classList.replace(
      "pinned-chat__scrollable-area__gradient",
      "pinned-chat__scrollable-area",
    );
  }
}
function fn_538545a7(arg) {
  let local = Object.keys(local_603ced16).flatMap((arg) => {
    if (arg.startsWith("sub-gifter/")) {
      return Number(arg.split("/")[1]);
    }
    return [];
  });
  let local_2 = Math.max(...local.filter((arg) => arg <= arg));
  return local_603ced16[`sub-gifter/${local_2}`]?.image;
}
function fn_b82c4bae(arg) {
  let local = local_04ce3e42('[data-testid="leaderboard-top-three-entry"]');
  local[0]
    ?.closest("button[aria-label]")
    ?.parentElement?.toggleAttribute("data-ne-tl-none", arg.length < 3);
  if (arg.length < 3) {
    return;
  }
  local.forEach((arg, arg_2) => {
    let { name: local, count: local_2 } = arg[arg_2 % 3];
    let [local_3, local_4] = local_04ce3e42("strong", arg);
    if (local_3) {
      local_3.textContent = local;
      local_3.title = local;
    }
    if (local_4) {
      local_4.textContent = String(local_2);
    }
    let local_5 = local_33db5249(
      'img[alt="Значок подарочной подписки"], img[class*="subGiftCount"]',
      arg,
    );
    let local_6 = fn_538545a7(local_2);
    if (local_5 && local_6) {
      local_5.src = local_6;
    }
  });
}
let local_9b12006c_3 = false;
function fn_b6a2a399() {
  let [local, local_2] = local_33db5249(".chat-room__content")?.children ?? [];
  if (local_9b12006c_3 || !local || !local_2) {
    return;
  }
  local_9b12006c_3 = true;
  let local_3 = document.createElement("template");
  local_3.innerHTML = local_599f5fa5_5;
  let [local_4, local_5] = local_3.content.children;
  local.replaceWith(local_4);
  local_2.replaceWith(local_5);
}
function fn_b87d54b6() {
  if (!local_657db3b7_2?.stream && !local_657db3b7_2?.banReason) {
    return;
  }
  fn_b6a2a399();
  let local = local_33db5249(".pinned-chat__highlight-card");
  local
    ?.closest('[class*="community-highlight-stack__card"]')
    ?.toggleAttribute("data-ne-tl-none", !local_657db3b7_2.pinned);
  if (local && local_657db3b7_2.pinned) {
    fn_b30fbc7a(local, local_657db3b7_2.pinned);
  }
  fn_b82c4bae(local_657db3b7_2.gifters ?? []);
}
function fn_63cd3bae(arg) {
  local_657db3b7_2 = arg;
  fn_b87d54b6();
}
function fn_63cd3bae_2(arg) {
  local_603ced16 = arg;
  fn_b87d54b6();
}
const local_6eb43114 = ".ne-ds, .ne-df";
const local_1cf8ed8b = ".ne-drake-stage, .ne-spay, .ne-car-veil, dialog[open]";
const local_1a00a75d = () =>
  local_2cae01a0.hasAttribute("data-ne-ds") ||
  local_2cae01a0.hasAttribute("data-ne-df") ||
  document.querySelector(local_6eb43114) !== null;
const local_7828e4b9 = () =>
  local_2cae01a0.hasAttribute("data-ne-df") ||
  document.querySelector(".ne-df") !== null;
const local_3192ecfd = () =>
  local_1a00a75d() || document.querySelector(local_1cf8ed8b) !== null;
function fn_e7f84d7a(arg) {
  let local = local_1a00a75d();
  let local_2 = new MutationObserver(() => {
    let local = local_1a00a75d();
    if (local !== local) {
      arg((local = local));
    }
  });
  local_2.observe(local_2cae01a0, {
    attributes: true,
    attributeFilter: ["data-ne-ds", "data-ne-df"],
  });
  local_2.observe(document.body, {
    childList: true,
  });
  local_2.observe(document.body, {
    attributes: true,
    attributeFilter: ["open"],
    subtree: true,
  });
}
const local_f06debfc_9 = 300;
const local_cabc5f58 = {
  placeholder: "Отправить сообщение",
  send: "Чат",
  signIn: local_65cd3eb6,
  hint: "Чат после входа",
  out: "Выйти",
  banned: "Вам закрыли чат",
  readOnly: "Сейчас чат только для чтения",
  closed: "Чат закрыт",
  replyTo: "Ответ",
  dropReply: "Отменить ответ",
};
const local_b59bef69 = {
  "too fast": "Слишком часто. Подождите пару секунд",
  same: "Вы это уже писали",
  contacts: "Ссылки и телефоны в чат не проходят",
  long: `Сообщение длиннее ${local_f06debfc_9} знаков`,
  banned: local_cabc5f58.banned,
};
const local_b46d291c = "Не отправилось, попробуйте ещё раз";
let local_9b12006c_4 = false;
let local_c64bf89d = () => {};
let local_657db3b7_3;
let local_f090a36f = fn_40cd9af9;
let local_c64bf89d_2 = () => {};
function fn_4e74e33e(arg) {
  if (local_f090a36f === fn_40cd9af9) {
    return local_c64bf89d_2();
  }
  local_657db3b7_3 = arg;
  local_f090a36f();
}
function fn_40cd9af9() {}
function fn_3c534576(arg) {
  if (arg === local_9b12006c_4) {
    return;
  }
  local_9b12006c_4 = arg;
  local_c64bf89d();
}
const local_5bcf1641_2 = (arg, arg_2, arg_3 = "") =>
  Object.assign(document.createElement(arg), {
    className: arg_2,
    textContent: arg_3,
  });
function fn_142e11bc(arg, arg_2, arg_3, arg_4) {
  let local = `/_ne/api/chat/${arg}`;
  let local_2 = local_5bcf1641_2("div", "ne-tl-say");
  let local_3 =
    local_33db5249(".chat-input__textarea", arg_2) ??
    local_33db5249('[class*="overlayChatInputBox"]', arg_2);
  if (local_3) {
    local_3.replaceWith(local_2);
  } else {
    local_33db5249(
      '[data-a-target="chat-scroller"]',
      arg_2,
    )?.parentElement?.append(local_2);
  }
  let local_4 = local_33db5249('[data-a-target="chat-send-button"]', arg_2);
  let local_5 = local_33db5249(
    '[data-test-selector="chat-input-buttons-container"]',
    arg_2,
  )?.firstElementChild;
  local_5?.classList.add("ne-tl-say-slot");
  let local_6 = (arg) => {
    local_f090a36f = fn_40cd9af9;
    local_c64bf89d_2 = () => {};
    local_2.replaceChildren(local_5bcf1641_2("p", "ne-tl-say-note", arg));
  };
  let local_7 = () => {
    let local = local_5bcf1641_2("div", "ne-tl-say-in");
    let local_2 = local_5bcf1641_2(
      "button",
      "ne-tl-say-button",
      local_cabc5f58.signIn,
    );
    local_2.type = "button";
    local.addEventListener("click", fn_3daf4b26);
    local.append(
      local_5bcf1641_2("span", "ne-tl-say-hint", local_cabc5f58.hint),
      local_2,
    );
    local_f090a36f = fn_40cd9af9;
    local_c64bf89d_2 = fn_3daf4b26;
    local_2.replaceChildren(local);
  };
  let local_8 = (arg) => {
    let local = local_5bcf1641_2("textarea", "ne-tl-say-field");
    local.rows = 1;
    local.maxLength = local_f06debfc_9;
    local.placeholder = local_cabc5f58.placeholder;
    local.setAttribute("aria-label", local_cabc5f58.placeholder);
    let local_2 = local_5bcf1641_2(
      "button",
      "ne-tl-say-button",
      local_cabc5f58.send,
    );
    local_2.type = "button";
    let local_3 = local_5bcf1641_2(
      "button",
      "ne-tl-say-out",
      local_cabc5f58.out,
    );
    local_3.type = "button";
    local_2.hidden = Boolean(local_4);
    let local_4 = local_5bcf1641_2("div", "ne-tl-say-reply");
    let local_5 = local_5bcf1641_2("span", "ne-tl-say-reply-to");
    let local_6 = local_5bcf1641_2("span", "ne-tl-say-reply-text");
    let local_7 = local_5bcf1641_2("button", "ne-tl-say-reply-drop", "×");
    local_7.type = "button";
    local_7.setAttribute("aria-label", local_cabc5f58.dropReply);
    local_4.append(local_5, local_6, local_7);
    local_f090a36f = () => {
      local_4.hidden = !local_657db3b7_3;
      local_5.textContent = local_657db3b7_3
        ? `${local_cabc5f58.replyTo} @${local_657db3b7_3.name}`
        : "";
      local_6.textContent = local_657db3b7_3?.text ?? "";
      if (local_657db3b7_3) {
        local.focus();
      }
    };
    local_7.addEventListener("click", () => {
      local_657db3b7_3 = undefined;
      local_f090a36f();
      local.focus();
    });
    let local_8 = false;
    let local_9 = async () => {
      let local = local.value.trim();
      if (!local || local_8) {
        return;
      }
      local_8 = true;
      try {
        let local = await fetch(local, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            text: local,
            reply: local_657db3b7_3?.id,
          }),
        });
        let local_2 = await local.json().catch(() => ({}));
        if (local.ok && local_2.line) {
          local.value = "";
          local_657db3b7_3 = undefined;
          local_f090a36f();
          arg_3(local_2.line);
        } else if (local.status === 401) {
          fn_6000ecac();
        } else if (local_2.error === "banned") {
          local_6(local_cabc5f58.banned);
        } else {
          arg_4(local_b59bef69[local_2.error ?? ""] ?? local_b46d291c);
        }
      } catch {
        arg_4(local_b46d291c);
      }
      local_8 = false;
      local.focus();
    };
    local.addEventListener("keydown", (arg) => {
      if (arg.key !== "Enter" || arg.shiftKey || arg.isComposing) {
        return;
      }
      arg.preventDefault();
      local_9();
    });
    local_2.addEventListener("click", () => void local_9());
    local_3.addEventListener("click", () => {
      local_3.disabled = true;
      fn_7b362dc2().catch(() => (local_3.disabled = false));
    });
    let local_10 = local_5bcf1641_2("div", "ne-tl-say-row");
    local_10.append(local_5bcf1641_2("span", "ne-tl-say-who", arg), local_3);
    if (local_5) {
      local_5.replaceChildren(local_10);
      local_2.replaceChildren(local_4, local, local_2);
    } else {
      local_10.append(local_2);
      local_2.replaceChildren(local_4, local, local_10);
    }
    local_f090a36f();
  };
  local_4?.addEventListener("click", (arg) => {
    arg.stopPropagation();
    local_2.querySelector(".ne-tl-say-button")?.click();
  });
  let local_9;
  local_c64bf89d = () => {
    local_5?.replaceChildren();
    if (!local_9) {
      return;
    }
    if (local_9b12006c_4) {
      local_6(local_cabc5f58.closed);
    } else if (!local_9.signIn) {
      local_6(local_cabc5f58.readOnly);
    } else if (local_9.banned) {
      local_6(local_cabc5f58.banned);
    } else if (local_9.me?.signedIn) {
      local_8(local_6955aa52(local_9.me));
    } else {
      local_7();
    }
  };
  fn_103af4c0((arg) => {
    local_9 = arg;
    local_c64bf89d();
  });
}
const local_f06debfc_10 = 2500;
const local_475b2602 = {
  answer: "Ответить",
  remove: "Удалить",
  ban: "Забанить",
  sure: "Точно забанить?",
  banned: "Автор забанен",
  failed: "Не получилось",
};
const local_5bcf1641_3 = (arg, arg_2, arg_3 = "") =>
  Object.assign(document.createElement(arg), {
    className: arg_2,
    textContent: arg_3,
  });
const local_8e6d5549 = (arg) => ({
  id: arg.dataset.neTl ?? "",
  name: arg.querySelector(".chat-author__display-name")?.textContent ?? "",
  text:
    arg.querySelector('[data-a-target="chat-line-message-body"]')
      ?.textContent ?? "",
});
function fn_8c280173(arg) {
  let local = false;
  arg.addEventListener("click", (arg) => {
    let local = arg.target instanceof Element ? arg.target : null;
    let local_2 = local?.closest("[data-ne-tl-account]");
    if (
      !local_2?.dataset.neTl ||
      !local_2.dataset.neTlAccount ||
      local_2.querySelector(".ne-tl-deleted")
    ) {
      return;
    }
    let local_3 = Boolean(local?.closest(".chat-line__reply-icon button"));
    let local_4 =
      arg.pointerType !== "mouse" && !local && !local?.closest("a, button");
    if (!local_3 && !local_4) {
      return;
    }
    arg.preventDefault();
    fn_4e74e33e(local_8e6d5549(local_2));
  });
  fn_103af4c0((arg) => (local = Boolean(arg.mod && arg.me?.signedIn)));
}
function fn_905a25fa(arg, arg_2, arg_3) {
  let local = local_5bcf1641_3("div", "ne-tl-mod");
  let local_2 = local_5bcf1641_3(
    "button",
    "ne-tl-mod-button",
    local_475b2602.remove,
  );
  let local_3 = local_5bcf1641_3(
    "button",
    "ne-tl-mod-button",
    local_475b2602.ban,
  );
  let local_4 = local_5bcf1641_3(
    "button",
    "ne-tl-mod-button",
    local_475b2602.answer,
  );
  local_2.type = "button";
  local_3.type = "button";
  local_4.type = "button";
  local.append(local_4, local_2, local_3);
  let local_5 = false;
  let local_6 = "";
  let local_7;
  let local_8;
  let local_9 = () => {
    clearTimeout(local_8);
    local_8 = undefined;
    local_3.textContent = local_475b2602.ban;
    local_3.removeAttribute("data-armed");
  };
  let local_10 = () => {
    local_9();
    local.remove();
    local_7 = undefined;
  };
  let local_11 = (arg, arg_2 = false) => {
    if (arg === local_7) {
      return;
    }
    local_4.hidden = !arg_2;
    local_9();
    local_7 = arg;
    local_3.hidden = local_7.dataset.neTlUser === local_6;
    let local =
      arg_2.closest(".scrollable-area")?.getBoundingClientRect().top ?? 0;
    local.toggleAttribute(
      "data-below",
      local_7.getBoundingClientRect().top - local < 40,
    );
    local_7.querySelector(".chat-line__message")?.append(local);
  };
  let local_12 = (arg) => {
    let local =
      arg instanceof Element ? arg.closest("[data-ne-tl-account]") : null;
    if (
      local?.dataset.neTl &&
      local.dataset.neTlAccount &&
      !local.querySelector(".ne-tl-deleted")
    ) {
      return local;
    }
  };
  let local_13 = async (arg) => {
    if (
      (
        await fetch(`/_ne/api/chat/${arg}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(arg),
        }).catch(() => {})
      )?.ok
    ) {
      return true;
    }
    arg_3(local_475b2602.failed);
    return false;
  };
  local_4.addEventListener("click", () => {
    let local = local_7;
    local_10();
    if (local) {
      fn_4e74e33e(local_8e6d5549(local));
    }
  });
  local_2.addEventListener("click", async () => {
    let local = local_7;
    if (!local) {
      return;
    }
    local_10();
    if (
      await local_13({
        delete: local.dataset.neTl,
      })
    ) {
      fn_4ced4893(local);
    }
  });
  local_3.addEventListener("click", async () => {
    let local = local_7;
    if (!local) {
      return;
    }
    if (!local_8) {
      local_3.textContent = local_475b2602.sure;
      local_3.setAttribute("data-armed", "");
      local_8 = setTimeout(local_9, local_f06debfc_10);
      return;
    }
    local_10();
    let local_2 = local.dataset.neTlAccount;
    if (
      !(await local_13({
        ban: local_2,
        on: true,
      }))
    ) {
      return;
    }
    local_04ce3e42(
      `[data-ne-tl-account="${CSS.escape(local_2)}"]`,
      arg_2,
    ).forEach(fn_4ced4893);
    arg_3(local_475b2602.banned);
  });
  arg_2.addEventListener("pointerover", (arg) => {
    if (!local_5 || arg.pointerType !== "mouse") {
      return;
    }
    let local = local_12(arg.target);
    if (local) {
      local_11(local);
    }
  });
  arg_2.addEventListener(
    "pointerleave",
    (arg) => arg.pointerType === "mouse" && local_10(),
  );
  arg_2.addEventListener("click", (arg) => {
    if (!local_5 || arg.pointerType === "mouse" || local.contains(arg.target)) {
      return;
    }
    let local = local_12(arg.target);
    if (local && local !== local_7) {
      local_11(local, true);
    } else {
      local_10();
    }
  });
  fn_103af4c0((arg) => {
    local_5 = Boolean(arg.mod && arg.me?.signedIn);
    local_6 = arg.me?.name?.toLowerCase() ?? "";
    if (!local_5) {
      local_10();
    }
  });
}
const local_f06debfc_11 = 150;
const local_f06debfc_12 = 1000;
const local_f06debfc_13 = 2500;
const local_f06debfc_14 = 24;
const local_f06debfc_15 = 120;
const local_f06debfc_16 = 5000;
const local_f06debfc_17 = 4;
function fn_fed6384e({
  slow: arg,
  followers: arg_2,
  subs: arg_3,
  emotes: arg_4,
}) {
  if (arg_3) {
    return "Чат только для подписчиков";
  }
  if (arg_2 !== undefined && arg_2 >= 0) {
    return "Чат только для фолловеров";
  }
  if (arg_4) {
    return "Чат только со смайликами";
  }
  if (arg) {
    return "Медленный режим";
  }
  return "";
}
const local_0cd2e2f8 = (arg) => arg.flatMap((arg) => fn_4841aab6(arg) ?? []);
function fn_defe90f4(arg, arg_2 = document, arg_3 = false) {
  let local = local_33db5249(".chat-scrollable-area__message-container", arg_2);
  let local_2 = local?.closest(".scrollable-area");
  if (!local || !local_2) {
    return;
  }
  let local_3 = {};
  let local_4 = [];
  let local_5 = false;
  let local_6 = false;
  let local_7;
  let local_8 = async (arg) => {
    local_3 = await local_f6122b17(arg);
    fn_63cd3bae_2(local_3);
    if (Object.keys(local_3).length === 0 && arg > 1) {
      setTimeout(() => void local_8(arg - 1), local_f06debfc_16);
    }
  };
  let local_9 = local_8(local_f06debfc_17);
  local.replaceChildren();
  addEventListener("ne:say", ({ detail: arg }) => {
    if (!arg) {
      return;
    }
    let { name: local, text: local_2, color: local_3, isLoud: local_4 } = arg;
    local_14(() =>
      local.append(
        fn_e9a2e2a1(
          {
            command: "PRIVMSG",
            nick: local,
            params: ["", local_2],
            tags: {
              color: local_3,
              "display-name": local,
              ...(local_4 && {
                "msg-id": "highlighted-message",
              }),
            },
          },
          local_3,
        ),
      ),
    );
  });
  let local_10 = () => (local_2.scrollTop = local_2.scrollHeight);
  let local_11 = () =>
    local_2.scrollHeight - local_2.scrollTop - local_2.clientHeight <
    local_f06debfc_14;
  let local_12 = fn_95a82061(local_599f5fa5_4);
  local_12.classList.add("ne-tl-paused");
  let local_13 = () => {
    local_7 = undefined;
    if (!local_6 || local_5 || local_7828e4b9() || local_4.length === 0) {
      return;
    }
    local_4.splice(0).forEach((arg) => arg());
    while (local.childElementCount > local_f06debfc_11) {
      local.firstElementChild.remove();
    }
    local_10();
  };
  let local_14 = (arg) => {
    local_4.push(arg);
    if (local_4.length > local_f06debfc_11) {
      local_4 = local_4.slice(-local_f06debfc_11);
    }
    local_7 ??= setTimeout(local_13, local_f06debfc_15);
  };
  let local_15 = (arg) => {
    if (arg === local_5) {
      return;
    }
    local_5 = arg;
    if (arg) {
      local_2.parentElement.append(local_12);
    } else {
      local_12.remove();
      local_10();
      local_13();
    }
  };
  let local_16 = false;
  for (let local of ["wheel", "touchmove", "pointerdown", "keydown"]) {
    local_2.addEventListener(local, () => (local_16 = true), {
      passive: true,
    });
  }
  local_2.addEventListener("scroll", () => {
    if (local_7828e4b9()) {
      return;
    }
    if (local_11()) {
      local_16 = false;
      local_15(false);
    } else if (local_16) {
      local_15(true);
    }
  });
  local_2.addEventListener(
    "load",
    () => !local_5 && !local_7828e4b9() && local_10(),
    true,
  );
  local_12.addEventListener("click", () => {
    local_16 = false;
    local_15(false);
  });
  fn_e7f84d7a((arg) => !arg && local_13());
  let local_17 = new Set();
  let local_18 = {};
  let local_19 = fn_95a82061(local_599f5fa5_7);
  let local_20 = () => {
    let local = fn_fed6384e(local_18);
    let local_2 = local_33db5249(".chat-input__textarea")?.parentElement
      ?.parentElement;
    let local_3 = local_33db5249(".chat-input-tray__open");
    if (local && !local_3) {
      local_2?.before(local_19);
    } else if (!local) {
      local_3?.remove();
    }
    fn_9f502948(local_33db5249(".chat-input-tray__open strong"), local);
  };
  let local_21 = (arg, arg_2) =>
    local_04ce3e42(`[${arg}="${CSS.escape(arg_2)}"]`, local);
  let local_22 = (arg) => {
    let local = arg.tags.id ?? "";
    if (local_17.has(local)) {
      return;
    }
    local_17.add(local);
    if (local_17.size > local_f06debfc_12) {
      local_17.delete(local_17.values().next().value);
    }
    let local_2 =
      arg.command === "PRIVMSG"
        ? fn_e9a2e2a1(arg, local_3)
        : fn_86d9cd71(arg, local_3);
    if (local_2) {
      local.append(local_2);
    }
  };
  let local_23 = true;
  let local_24;
  let local_25 = [];
  let local_26 = async () => {
    let local = document.hidden ? undefined : await fn_54a3771c(arg);
    if (local_23) {
      return;
    }
    if (local) {
      let local = local_0cd2e2f8(local);
      local.forEach((arg) => local_14(() => local_22(arg)));
      let local_2 = local.map(({ tags: arg }) => arg.id ?? "");
      let local_3 = local_2.length ? local_25.indexOf(local_2[0]) : 0;
      (local_3 < 0
        ? []
        : local_25.slice(local_3).filter((arg) => !local_2.includes(arg))
      ).forEach((arg) =>
        local_14(() => local_21("data-ne-tl", arg).forEach(fn_4ced4893)),
      );
      local_25 = local_2;
    }
    local_24 = setTimeout(
      () => void local_26(),
      local_f06debfc_13 * (0.9 + Math.random() * 0.2),
    );
  };
  let local_27 = (arg) => {
    if (arg === local_23) {
      return;
    }
    local_23 = arg;
    clearTimeout(local_24);
    local_25 = [];
    if (!arg) {
      local_26();
    }
  };
  Promise.all([local_480f8171(arg), local_9]).then(([arg]) => {
    local_0cd2e2f8(arg).forEach(local_22);
    local_6 = true;
    local_10();
    local_13();
  });
  if (arg_3) {
    local_33db5249(".chat-input-tray__open", arg_2)?.remove();
    local_33db5249(
      '[data-test-selector="chat-private-callout-queue__callout-container"]',
      arg_2,
    )?.remove();
    local_27(false);
    fn_ebec4c17(
      arg,
      (arg) =>
        local_0cd2e2f8([arg]).forEach((arg) =>
          local_14(() => {
            if (arg.command === "CLEARMSG") {
              return local_21(
                "data-ne-tl",
                arg.tags["target-msg-id"] ?? "",
              ).forEach(fn_4ced4893);
            }
            return local_22(arg);
          }),
        ),
      local_27,
    );
    let local = (arg) => local_14(() => local.append(local_9b6a3393(arg)));
    fn_142e11bc(
      arg,
      arg_2,
      (arg) =>
        local_0cd2e2f8([arg]).forEach((arg) => local_14(() => local_22(arg))),
      local,
    );
    fn_8c280173(local);
    fn_905a25fa(arg, local, local);
    requestAnimationFrame(local_10);
    return;
  }
  fn_ddeb92c9(
    arg,
    (arg) => {
      let { command: local, tags: local_2, params: local_3 } = arg;
      switch (local) {
        case "PRIVMSG":
        case "USERNOTICE":
          local_14(() => local_22(arg));
          break;
        case "CLEARMSG":
          local_14(() =>
            local_21("data-ne-tl", local_2["target-msg-id"] ?? "").forEach(
              fn_4ced4893,
            ),
          );
          break;
        case "CLEARCHAT":
          local_14(() => {
            if (local_3[1]) {
              local_21("data-ne-tl-user", local_3[1]).forEach(fn_4ced4893);
            } else {
              local.replaceChildren(local_9b6a3393("Чат очищен модератором."));
            }
          });
          break;
        case "ROOMSTATE":
          local_18 = fn_ce5515b8(local_18, local_2);
          local_20();
          break;
      }
    },
    local_27,
  );
  requestAnimationFrame(local_10);
}
const local_79be48fd = (arg) =>
  `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${arg
    .split("|")
    .map((arg) => `<path fill-rule="evenodd" clip-rule="evenodd" d="${arg}"/>`)
    .join("")}</svg>`;
const local_20fc5a97 = {
  play: local_79be48fd(
    "M7 20.528V3.472c0-.38.405-.603.703-.388L20 12 7.703 20.916c-.298.215-.703-.008-.703-.388Z",
  ),
  pause: local_79be48fd("M10 4H5v16h5V4Zm9 0h-5v16h5V4Z"),
  muted: local_79be48fd(
    "M12.146 2.857 7 8.004H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h3l5.146 5.146a.5.5 0 0 0 .854-.353V3.21a.5.5 0 0 0-.854-.354ZM20.5 15.5l-2-2-2 2L15 14l2-2-2-2 1.5-1.5 2 2 2-2L22 10l-2 2 2 2-1.5 1.5Z",
  ),
  sound: local_79be48fd(
    "m7 8.004 5.146-5.147a.5.5 0 0 1 .854.354v17.586a.5.5 0 0 1-.854.353L7 16.004H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h3Zm8 1a3 3 0 1 1 0 6v-6Z",
  ),
  settings: local_79be48fd(
    "M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z|M10.9 1h2.2v.228a3.362 3.362 0 0 0 5.739 2.378L19 3.444l1.556 1.555-.161.162a3.362 3.362 0 0 0 2.377 5.739H23v2.2h-.228a3.362 3.362 0 0 0-2.377 5.74l.161.16L19 20.557l-.16-.161a3.362 3.362 0 0 0-5.74 2.377V23h-2.2v-.228a3.362 3.362 0 0 0-5.74-2.377l-.16.16L3.444 19l.161-.16a3.362 3.362 0 0 0-2.377-5.74H1v-2.2h.228a3.362 3.362 0 0 0 2.377-5.739L3.445 5 5 3.444l.161.161A3.362 3.362 0 0 0 10.9 1.228V1ZM4.929 12 7 17l5 2.07L17 17l2.071-5L17 7l-5-2.071-5 2.07-2.071 5Z",
  ),
  theatre: local_79be48fd(
    "M2 5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5Zm14 0h4v14h-4V5Zm-2 0H4v14h10V5Z",
  ),
  fullscreen: local_79be48fd(
    "M8 3v2H3.996v4H2V3h6ZM2 15v6h6v-2H4v-4H2Zm18.002 0-.024 4H16v2h6v-6h-1.998ZM22 9V3h-5.993v2H20l.002 4H22Z",
  ),
  exitFullscreen: local_79be48fd(
    "M16 3h-2v7h8V8h-6V3ZM2 14v2h6v5h2v-7H2Zm12 0v7h2v-5h6v-2h-8ZM2 10V8h6V3h2v7H2Z",
  ),
  close: local_79be48fd(
    "M6.414 5 5 6.414l5.588 5.588L5 17.59l1.414 1.414 5.588-5.588 5.588 5.588 1.414-1.414-5.588-5.588 5.588-5.588L17.59 5l-5.588 5.588L6.414 5Z",
  ),
  list: local_79be48fd(
    "M6 3H2v4h4V3Zm0 7H2v4h4v-4Zm-4 7h4v4H2v-4ZM22 4H8v2h14V4ZM8 11h14v2H8v-2Zm14 7H8v2h14v-2Z",
  ),
  right: local_79be48fd(
    "M13.793 12.207 8 6.414 9.414 5l7.207 7.207-7.207 7.207L8 18l5.793-5.793Z",
  ),
};
const local_027c0e73 = "Автоматически";
const local_4e002259 = [
  ["Пробел / k", "Пауза"],
  ["m", "Выключить звук"],
  ["f", "На весь экран"],
  ["alt + t", "Режим кинотеатра"],
  ["↑ ↓", "Громкость"],
];
const local_f62d7bf9 = (arg) =>
  arg.replace(/[&<>"]/g, (arg) => `&#${arg.charCodeAt(0)};`);
const local_10dc4b72 = (arg, arg_2, arg_3 = "") =>
  `<button type="button" data-item="${arg}"><span>${arg_2}</span><em>${local_f62d7bf9(arg_3)}</em>${local_20fc5a97.right}</button>`;
function fn_f63337f4(arg, arg_2, { stream: arg_3, channel: arg_4 }) {
  let local;
  let local_2 = () => {
    local?.remove();
    local = undefined;
  };
  let local_3 = () =>
    (arg_3()?.levels() ?? [])
      .map((arg, arg_2, { length: arg_3 }) => ({
        n: arg_2,
        name: arg_2 === arg_3 - 1 ? `${arg} (Источник)` : arg,
      }))
      .reverse();
  let local_4 = {
    main: () => {
      let local = arg_3()?.isAuto()
        ? local_027c0e73
        : (local_3().find(({ n: arg }) => arg === arg_3()?.level())?.name ??
          local_027c0e73);
      return `<button type="button" data-item="close">${local_20fc5a97.close}<span>Закрыть</span></button><hr>${local_10dc4b72("quality", "Качество", local)}${local_10dc4b72("hotkeys", "Показать горячие клавиши")}<button type="button" data-item="popout"><span>Открыть в отдельном окне</span></button>`;
    },
    quality: () => {
      let local = arg_3();
      let local_2 = (arg, arg_2, arg_3) =>
        `<button type="button" role="radio" aria-checked="${arg_3}" data-level="${arg}"><i></i><span>${local_f62d7bf9(arg_2)}</span></button>`;
      return `<button type="button" data-item="main" data-back>${local_20fc5a97.right}<span>Назад к настройкам видеопроигрывателя</span></button><h5>Качество видео</h5><hr>${local_2(-1, local_027c0e73, local?.isAuto() ?? true)}${local_3()
        .map(({ n: arg, name: arg_2 }) =>
          local_2(arg, arg_2, !local?.isAuto() && local?.level() === arg),
        )
        .join("")}`;
    },
    hotkeys: () =>
      `<button type="button" data-item="main" data-back>${local_20fc5a97.right}<span>Назад к настройкам видеопроигрывателя</span></button><h5>Горячие клавиши</h5><hr>${local_4e002259.map(([arg, arg_2]) => `<p><span>${arg_2}</span><em>${arg}</em></p>`).join("")}`,
  };
  let local_5 = (arg) => {
    if (!local) {
      local = document.createElement("div");
      local.className = "ne-tl-menu";
      local.addEventListener("click", fn);
      arg.append(local);
    }
    local.innerHTML = local_4[arg]();
  };
  function fn(arg) {
    arg.stopPropagation();
    let local = arg.target.closest("button");
    if (!local) {
      return;
    }
    let { item: local_2, level: local_3 } = local.dataset;
    if (local_3 !== undefined) {
      arg_3()?.choose(Number(local_3));
      local_2();
    } else if (local_2 === "close") {
      local_2();
    } else if (local_2 === "popout") {
      open(
        `https://www.twitch.tv/popout/${arg_4()}/player`,
        "_blank",
        "popup,width=850,height=480",
      );
      local_2();
    } else if (local_2) {
      local_5(local_2);
    }
  }
  arg_2.addEventListener("click", () => {
    if (local) {
      return local_2();
    }
    return local_5("main");
  });
  document.addEventListener(
    "pointerdown",
    ({ target: arg }) =>
      local &&
      arg instanceof Node &&
      !local_33db5249(".ne-tl-menu", arg)?.contains(arg) &&
      !arg_2.contains(arg) &&
      !arg.contains(arg) &&
      local_2(),
  );
  return {
    isOpen: () => local !== undefined,
    close: local_2,
  };
}
const local_f06debfc_18 = 3000;
const local_c5b03a25 = (arg, arg_2, arg_3) =>
  `<button type="button" class="ne-tl-button" data-ne-tl-act="${arg}" aria-label="${arg_2}" data-tip="${arg_2}">${local_20fc5a97[arg_3]}</button>`;
const local_7033adc3 = `<div class="ne-tl-ui">
  <div class="ne-tl-spinner"></div>
  <div class="ne-tl-top"><span class="ne-tl-live">В ЭФИРЕ</span></div>
  <div class="ne-tl-bottom">
    <div class="ne-tl-row">
      ${local_c5b03a25("play", "Пауза (пробел/k)", "pause")}
      <div class="ne-tl-sound">${local_c5b03a25("mute", "Выкл. звук (m)", "sound")}<div class="ne-tl-volume"><i></i><b></b></div></div>
      <div class="ne-tl-gap"></div>
      ${local_c5b03a25("settings", "Настройки", "settings")}
      ${local_c5b03a25("theatre", "Режим кинотеатра (alt+t)", "theatre")}
      ${local_c5b03a25("fullscreen", "На весь экран (f)", "fullscreen")}
    </div>
  </div>
</div>`;
function fn_c450361a() {
  local_2cae01a0.toggleAttribute("data-ne-tl-theatre");
  dispatchEvent(new Event("resize"));
}
function fn_3a498468(arg, arg_2) {
  if (document.fullscreenElement) {
    document.exitFullscreen();
  } else if (arg.requestFullscreen) {
    arg.requestFullscreen().catch(() => {});
  } else {
    arg_2.webkitEnterFullscreen?.();
  }
}
function fn_67baf1e6(arg, arg_2) {
  let local = ({ clientX: arg }) => {
    let { left: local, width: local_2 } = arg.getBoundingClientRect();
    arg_2(Math.min(1, Math.max(0, (arg - local) / local_2)));
  };
  arg.addEventListener("pointerdown", (arg) => {
    arg.preventDefault();
    arg.setPointerCapture(arg.pointerId);
    local(arg);
  });
  arg.addEventListener(
    "pointermove",
    (arg) => arg.hasPointerCapture(arg.pointerId) && local(arg),
  );
}
function fn_e9fb299b(arg, arg_2, arg_3) {
  let local = fn_95a82061(local_7033adc3);
  let local_2 = (arg) => local_33db5249(`[data-ne-tl-act="${arg}"]`, local);
  let local_3 = fn_f63337f4(local, local_2("settings"), arg_3);
  let local_4;
  let local_5 = (arg, arg_2, arg_3) => {
    let local = local_2(arg);
    if (local.dataset.tip === arg_2) {
      return;
    }
    local.dataset.tip = arg_2;
    local.ariaLabel = arg_2;
    local.innerHTML = local_20fc5a97[arg_3];
  };
  let local_6 = () => {
    local_5(
      "play",
      arg_2.paused ? "Воспроизведение (пробел/k)" : "Пауза (пробел/k)",
      arg_2.paused ? "play" : "pause",
    );
    let local = arg_2.muted || arg_2.volume === 0;
    local_5(
      "mute",
      local ? "Вкл. звук (m)" : "Выкл. звук (m)",
      local ? "muted" : "sound",
    );
    let local_2 = document.fullscreenElement !== null;
    local_5(
      "fullscreen",
      local_2 ? "Выход из полноэкранного режима (f)" : "На весь экран (f)",
      local_2 ? "exitFullscreen" : "fullscreen",
    );
    local.style.setProperty("--volume", String(local ? 0 : arg_2.volume));
    local.toggleAttribute(
      "data-waiting",
      !arg_2.paused && arg_2.readyState < 3,
    );
  };
  let local_7 = () => {
    if (!local_3.isOpen()) {
      delete local.dataset.awake;
    }
  };
  let local_8 = () => {
    local.dataset.awake = "";
    clearTimeout(local_4);
    local_4 = setTimeout(local_7, local_f06debfc_18);
  };
  local.addEventListener("pointermove", local_8);
  local.addEventListener(
    "pointerleave",
    ({ pointerType: arg }) => arg === "mouse" && local_7(),
  );
  local.addEventListener("click", ({ target: arg, detail: arg_2 }) => {
    let local = arg.closest("[data-ne-tl-act]")?.dataset.neTlAct;
    local_8();
    if (local === "play") {
      arg_3.toggle();
    } else if (local === "mute") {
      arg_3.mute();
    } else if (local === "theatre") {
      fn_c450361a();
    } else if (local === "fullscreen") {
      fn_3a498468(arg, arg_2);
    } else if (arg === local && local_3.isOpen()) {
      local_3.close();
    } else if (
      arg === local &&
      matchMedia("(hover: hover)").matches &&
      arg_2 === 1
    ) {
      arg_3.toggle();
    }
    local_6();
  });
  local.addEventListener("dblclick", ({ target: arg }) => {
    if (arg !== local) {
      return;
    }
    arg_3.toggle();
    fn_3a498468(arg, arg_2);
  });
  fn_67baf1e6(local_33db5249(".ne-tl-volume", local), (arg) => {
    arg_3.volume(arg);
    local_6();
  });
  for (let local of ["play", "pause", "volumechange", "waiting", "playing"]) {
    arg_2.addEventListener(local, local_6);
  }
  document.addEventListener("fullscreenchange", local_6);
  return {
    element: local,
    render: local_6,
    wake: local_8,
  };
}
const local_fde3eb8a = "https://www.twitch.tv";
const local_eb2b2457 =
  '[data-a-target="follow-button"], [data-a-target="gift-button"], [data-a-target="subscribe-button"], [data-a-target="login-button"], [data-a-target="chat-send-button"], [data-a-target="chat-input"], .chat-input__textarea, .home-notify-cta button, [data-a-target="bits-button"], .community-points-summary button, .chat-line__reply-icon button, [class*="overlayChatInputBox"] button';
const local_7bb6002d =
  '[data-a-target="signup-button"], #twilight-sticky-footer-root button, [data-a-target="consent-banner-accept"]';
const local_0a7b0e5a =
  '[data-a-target="share-button"], [data-a-target="report-button-more-button"], [data-a-target="chat-settings"], [data-a-target="emote-picker-button"], [data-test-selector="chat-viewer-list"], .chat-author__display-name, [data-a-target="chat-badge"], [data-a-target^="player-"], .tw-callout-message ~ * button, .chat-input-tray__clickable';
const local_92ddeb73 = (arg, arg_2) => {
  arg.preventDefault();
  location.assign(arg_2);
};
function fn_38a2de47(arg) {
  addEventListener("click", (arg) => {
    let { target: local } = arg;
    if (arg.defaultPrevented || !(local instanceof Element)) {
      return;
    }
    if (local_2cae01a0.hasAttribute("data-ne-tl-own")) {
      if (local.closest(".chat-input, .ne-tl-say")) {
        return;
      }
      if (
        local_24d491de() &&
        local.closest(`${local_eb2b2457}, ${local_7bb6002d}`)
      ) {
        arg.preventDefault();
        if (!local_92fc2ec9()) {
          fn_3daf4b26();
        }
        return;
      }
    }
    if (local.closest(local_eb2b2457)) {
      local_92ddeb73(
        arg,
        `${local_fde3eb8a}/login?redirect-on-login=${encodeURIComponent(`/${arg}`)}`,
      );
    } else if (local.closest(local_7bb6002d)) {
      local_92ddeb73(arg, `${local_fde3eb8a}/signup`);
    } else if (local.closest('[data-a-target="side-nav-show-more-button"]')) {
      local_92ddeb73(arg, `${local_fde3eb8a}/directory/all`);
    } else if (
      local.closest(
        '[data-a-target="user-menu-toggle"], [data-a-target="prime-offers-icon"], [data-a-target="top-nav-more-button"], [aria-keyshortcuts="alt+p"], button[aria-label="Выбор раздела"], [data-a-target="ellipsis-button"]',
      )
    ) {
      local_92ddeb73(arg, local_fde3eb8a);
    } else if (local.closest(".tw-callout__close")) {
      local
        .closest(
          '[data-test-selector="chat-private-callout-queue__callout-container"]',
        )
        ?.remove();
    } else if (local.closest(local_0a7b0e5a)) {
      local_92ddeb73(arg, `${local_fde3eb8a}/${arg}`);
    }
  });
  let local = () => {
    let local = local_04ce3e42(
      'input[type="search"], [data-a-target="tw-input"]',
    )
      .map(({ value: arg }) => arg.trim())
      .find(Boolean);
    location.assign(
      local
        ? `${local_fde3eb8a}/search?term=${encodeURIComponent(local)}`
        : `${local_fde3eb8a}/search`,
    );
  };
  for (let local of local_04ce3e42(
    'input[type="search"], [data-a-target="tw-input"]',
  )) {
    local.addEventListener("keydown", (arg) => {
      if (arg.key !== "Enter") {
        return;
      }
      arg.preventDefault();
      local();
    });
  }
  for (let local of local_04ce3e42(
    '[data-a-target="nav-search-button"], button[aria-label="Кнопка поиска"], button[title="Поиск"]',
  )) {
    local.addEventListener("click", (arg) => {
      arg.preventDefault();
      local();
    });
  }
}
function fn_03e51524(arg) {
  for (let local of local_04ce3e42(`a[href^="${local_fde3eb8a}/"]`)) {
    let local = new URL(local.href).pathname.slice(1).toLowerCase();
    if (arg[local]?.id) {
      local.href = `/${local}`;
      local.removeAttribute("target");
    }
  }
}
const local_fde3eb8a_2 = "https://www.twitch.tv";
const local_f06debfc_19 = 300000;
const local_f06debfc_20 = 3000;
const local_f06debfc_21 = 300;
const local_f06debfc_22 = 180;
const local_149ffd61 = "Может включать:";
const local_7aa6a98c = {
  pages: [
    "5opka",
    "stopb4n",
    "drakeoffc",
    "mazellovvv",
    "buster",
    "deepins02",
    "dkincc",
  ],
  banners: ["drakeoffc", "deepins02", "stopb4n", "buster", "dkincc", "5opka"],
};
let local_657db3b7_4;
const local_2d238833 = local_2cae01a0.hasAttribute("data-ne-tl-guest");
let local_f06debfc_23 = 0;
let local_f06debfc_24 = 0;
const local_f06debfc_25 = 5;
const local_c6ce0a0f = (arg, arg_2, arg_3) => {
  for (let local of local_04ce3e42(arg_2, arg)) {
    if (local.href !== arg_3) {
      local.href = arg_3;
    }
  }
};
const local_f26fa370 = (arg, arg_2, arg_3) => {
  if (!arg) {
    return;
  }
  if (arg.src !== arg_2) {
    arg.src = arg_2;
  }
  arg.alt = arg_3;
};
const local_86b35c8d = (arg) => fn_909eb54c(arg * 1000).replace(/^0:0?/, "");
const local_3a84d049 = (arg) =>
  arg.textContent?.includes(local_149ffd61) ?? false;
function fn_f4808cb3(arg, arg_2, arg_3) {
  let local = arg_3.isClip
    ? `${local_fde3eb8a_2}/${arg_2}/clip/${arg_3.id}`
    : `${local_fde3eb8a_2}/videos/${arg_3.id}`;
  local_c6ce0a0f(
    arg,
    'a[data-a-target="preview-card-image-link"], a:has(> h4)',
    local,
  );
  let local_2 = local_33db5249("h4", arg);
  fn_9f502948(local_2, arg_3.title);
  if (local_2) {
    local_2.title = arg_3.title;
  }
  let local_3 = `${local_fde3eb8a_2}/directory/category/${arg_3.gameSlug}`;
  local_c6ce0a0f(
    arg,
    '[data-a-target="preview-card-game-link"], [data-a-target="preview-card-boxart-link"]',
    local_3,
  );
  fn_9f502948(
    local_33db5249('[data-a-target="preview-card-game-link"]', arg),
    arg_3.game,
  );
  local_f26fa370(
    local_33db5249('[data-a-target="preview-card-boxart-link"] img', arg),
    arg_3.gameArt,
    arg_3.game,
  );
  if (arg_3.curator) {
    local_c6ce0a0f(
      arg,
      '[data-a-target="preview-card-clip-curator-link"]',
      `${local_fde3eb8a_2}/${arg_3.curator}`,
    );
    fn_9f502948(
      local_33db5249('[data-a-target="preview-card-clip-curator-link"]', arg),
      `Автор клипа: ${arg_3.curator}`,
    );
  }
  local_f26fa370(
    local_33db5249(
      ".preview-card-thumbnail__image img, [data-a-target=preview-card-image-link] img",
      arg,
    ),
    arg_3.picture,
    arg_3.title,
  );
  let [local_4, local_5, local_6] = local_04ce3e42(".tw-media-card-stat", arg);
  fn_9f502948(local_4, local_86b35c8d(arg_3.seconds));
  fn_9f502948(
    local_5,
    `${local_2293605f(arg_3.views)} ${local_e4ec96b2(arg_3.views)}`,
  );
  fn_9f502948(local_6, fn_74f6e990(arg_3.at));
}
function fn_4be1a44f(arg, arg_2, arg_3) {
  let local = local_04ce3e42("article", arg);
  let [local_2] = local;
  if (
    !local_2 ||
    arg_3.length === 0 ||
    arg_3[0].isClip !==
      (local_33db5249(
        '[data-a-target="preview-card-clip-curator-link"]',
        local_2,
      ) !== null || undefined)
  ) {
    return false;
  }
  let local_3 = local_2.parentElement.parentElement;
  let local_4 = local.map((arg) => arg.parentElement);
  arg_3.forEach((arg, arg_2) => {
    let local = (arg.labels?.length ?? 0) > 0;
    let local_2 = (arg) => local_3a84d049(arg) === local;
    let local_3 = local_4[arg_2];
    if (!local_3 || !local_2(local_3)) {
      let local = (local_4.find(local_2) ?? local_4[0]).cloneNode(true);
      if (local_3) {
        local_3.replaceWith(local);
      } else {
        local_3.insertBefore(local, local_4[arg_2 - 1]?.nextSibling ?? null);
      }
      local_4[arg_2] = local;
      local_3 = local;
    }
    fn_f4808cb3(local_33db5249("article", local_3), arg_2, arg);
  });
  local_4.splice(arg_3.length).forEach((arg) => arg.remove());
  return true;
}
function fn_f4184164(arg, arg_2, arg_3) {
  let local = local_04ce3e42(".tw-tower", arg).find(
    (arg) => (arg.querySelector(".game-card") !== null) === arg_2,
  );
  while (local && local !== arg && !local.querySelector("h3")) {
    local = local.parentElement;
  }
  if (local && local !== arg) {
    local.hidden = !arg_3;
  }
}
function fn_dc6859c3() {
  if (!local_657db3b7_4) {
    return;
  }
  for (let local of local_04ce3e42(".tw-tower", local_657db3b7_4)) {
    if (local.closest(".preview-card-carousel")) {
      continue;
    }
    let local = Math.max(
      1,
      Math.floor(
        local.clientWidth /
          (local.querySelector(".game-card")
            ? local_f06debfc_22
            : local_f06debfc_21),
      ),
    );
    [...local.children].forEach((arg, arg_2) =>
      arg.toggleAttribute("data-ne-tl-none", arg_2 >= local),
    );
  }
}
function fn_604f7f1e(arg, arg_2, arg_3) {
  let local = local_04ce3e42(".game-card", arg).map((arg) => arg.parentElement);
  while (local[0] && local.length < arg_3.length) {
    let local = local[0].cloneNode(true);
    local.at(-1).after(local);
    local.push(local);
  }
  local.splice(arg_3.length).forEach((arg) => arg.remove());
  local.forEach((arg, arg_2) => {
    let local = arg_3[arg_2];
    local_c6ce0a0f(
      arg,
      "a",
      `${local_fde3eb8a_2}/${arg_2}/videos?filter=archives&category=${local.id}`,
    );
    local_f26fa370(
      local_33db5249("img", arg),
      local.picture,
      `Изображение обложки ${local.name}`,
    );
    let local_2 = local_33db5249("h2", arg);
    fn_9f502948(local_2, local.name);
    if (local_2) {
      local_2.title = local.name;
    }
  });
}
async function fn_ee0e098f(arg) {
  if (!local_657db3b7_4 || Date.now() - local_f06debfc_23 < local_f06debfc_19) {
    return;
  }
  local_f06debfc_23 = Date.now();
  let local = await local_a50b628f(arg);
  if (!local?.items) {
    local_f06debfc_23 = Date.now() - local_f06debfc_19 + local_f06debfc_20;
    if (local_f06debfc_24++ < local_f06debfc_25) {
      setTimeout(() => void fn_ee0e098f(arg), local_f06debfc_20 + 100);
    }
    return;
  }
  let local_2 = fn_4be1a44f(local_657db3b7_4, arg, local.items);
  if (local.categories?.length) {
    fn_604f7f1e(local_657db3b7_4, arg, local.categories);
  }
  if (local_2d238833) {
    fn_f4184164(local_657db3b7_4, false, local_2);
    fn_f4184164(local_657db3b7_4, true, Boolean(local.categories?.length));
  }
  fn_dc6859c3();
  local_c6ce0a0f(
    local_657db3b7_4,
    `a[href="${local_fde3eb8a_2}/${arg}" i]`,
    new URL(`/${arg}`, location.href).href,
  );
}
let local_657db3b7_5;
async function fn_923976d6(arg, arg_2) {
  local_657db3b7_5 ??= (async () => {
    let local = local_33db5249(".home__lower-content", arg_2);
    let local_2 = [
      "5opka",
      "stopb4n",
      "drakeoffc",
      "mazellovvv",
      "buster",
      "deepins02",
      "dkincc",
    ].includes(arg)
      ? await fetch(`/events/twitch-live/views/home/${arg}.html`).catch(
          () => {},
        )
      : undefined;
    let local_3 = local_2?.ok
      ? fn_95a82061(await local_2.text())
      : local_2d238833
        ? local
        : null;
    if (local_3 && local) {
      local_657db3b7_4 = local_3;
      if (local_3 !== local) {
        local.replaceWith(local_3);
      } else {
        for (let local of [false, true]) {
          fn_f4184164(local_3, local, false);
        }
      }
      fn_dc6859c3();
      addEventListener("resize", fn_dc6859c3);
      await fn_ee0e098f(arg).catch(() => {});
    }
    local_2cae01a0.dataset.neTlHome = "";
  })();
  await local_657db3b7_5;
  await fn_ee0e098f(arg);
}
const local_fde3eb8a_3 = "https://www.twitch.tv";
const local_583ca4cb = local_33db5249(".channel-root");
const local_20b9474a = local_33db5249(".channel-root__player");
const local_cf61fe8f = local_33db5249(".channel-root__info");
const local_a6a83fa9 =
  local_583ca4cb?.classList.contains("channel-root--live") ?? false;
let local_0f018a95_2 = [];
let local_657db3b7_6;
let local_657db3b7_7;
let local_f06debfc_26 = 0;
let local_657db3b7_8;
function fn_44331b57(arg, arg_2) {
  for (let local of local_04ce3e42("p, div", arg)) {
    let [local, local_2] = local.childNodes;
    if (
      local.children.length === 0 &&
      /^\s*\d[\d\s,.]*(тыс\.?|млн)?\s*фоллов/.test(local.textContent ?? "")
    ) {
      fn_9f502948(local, `${local_2293605f(arg_2)} ${local_8a22c9f0(arg_2)}`);
    } else if (
      local instanceof HTMLElement &&
      local.tagName === "SPAN" &&
      local_2?.nodeType === Node.TEXT_NODE &&
      /^\s*фоллов/.test(local_2.textContent ?? "")
    ) {
      fn_9f502948(local, local_2293605f(arg_2));
      local_2.textContent = ` ${local_8a22c9f0(arg_2)}`;
    }
  }
}
function fn_0877d554(arg) {
  for (let local of local_04ce3e42(".channel-panels-container", arg)) {
    let local = local.parentElement.clientWidth;
    let local_2 = Math.max(1, Math.floor((local + 20) / 340));
    let local_3 = Array(local_2).fill(0);
    for (let local of [...local.children]) {
      let local = local_3.indexOf(Math.min(...local_3));
      local.style.left = `${local * 340}px`;
      local.style.top = `${local_3[local]}px`;
      local_3[local] += local.offsetHeight + 20;
    }
    local.style.width = `${local_2 * 340 - 20}px`;
    local.style.height = `${Math.max(...local_3)}px`;
  }
}
async function fn_23a7d635(arg, arg_2) {
  if (local_2cae01a0.hasAttribute("data-ne-tl-guest")) {
    return;
  }
  let local = await fetch(`/events/twitch-live/views/about/${arg}.html`).catch(
    () => {},
  );
  if (!local?.ok) {
    return;
  }
  arg_2.innerHTML = await local.text();
  for (let local of local_04ce3e42(".extension-panel", arg_2)) {
    local.closest(".channel-panels-container > *")?.remove();
  }
  for (let local of local_04ce3e42("img", arg_2)) {
    local.addEventListener("load", () => fn_0877d554(arg_2));
  }
  fn_0877d554(arg_2);
  fn_746e7fbd();
}
function fn_5f9303ac(arg) {
  let local = fn_95a82061(local_599f5fa5_8).querySelector(
    ".channel-info-content",
  );
  local.classList.add("ne-tl-watch");
  let local_2 = local_33db5249(".tw-avatar img", local_cf61fe8f);
  for (let local of local_04ce3e42(".tw-avatar img", local)) {
    if (local_2) {
      local.src = local_2.src;
    }
  }
  for (let local of local_04ce3e42("section a", local)) {
    if (local.querySelector("h1, .tw-avatar")) {
      local.href = `/${arg}`;
    }
  }
  let local_3 = local_33db5249(
    "h1.tw-title",
    local_cf61fe8f,
  )?.nextElementSibling;
  if (local_3) {
    local_33db5249("h1", local).parentElement.after(local_3.cloneNode(true));
  }
  local_33db5249(".channel-panels", local).parentElement.remove();
  let local_4 = local_33db5249("#live-channel-about-panel", local);
  local_4.replaceChildren();
  fn_23a7d635(arg, local_4);
  return local;
}
const local_42370850 = (arg) =>
  `${local_fde3eb8a_3}/directory/all/tags/${encodeURIComponent(arg)}`;
function fn_10164b77(arg, arg_2, arg_3, arg_4) {
  fn_9f502948(local_33db5249("h1", arg), arg_3.name ?? arg_2);
  let local = local_33db5249('[data-a-target="stream-title"]', arg);
  fn_9f502948(local, arg_4.title);
  local.title = arg_4.title;
  let local_2 = local_33db5249('[data-a-target="stream-game-link"]', arg);
  fn_9f502948(local_2.firstElementChild, arg_4.game);
  local_2.href = `${local_fde3eb8a_3}/directory/category/${arg_4.slug}`;
  let local_3 = local_04ce3e42(".tw-tag", arg);
  let local_4 =
    local_3[0]?.parentElement?.parentElement ??
    arg.querySelector("[data-ne-tags]");
  local_4.setAttribute("data-ne-tags", "");
  if (
    local_3.map((arg) => arg.textContent).join(`
`) !==
    arg_4.tags.join(`
`)
  ) {
    let local =
      fn_95a82061(local_599f5fa5_8).querySelector(".tw-tag").parentElement;
    local_3.forEach((arg) => arg.parentElement.remove());
    for (let local of arg_4.tags) {
      let local = local.cloneNode(true);
      let local_2 = local.querySelector("a");
      local_2.href = local_42370850(local);
      local_2.dataset.aTarget = local;
      local_2.ariaLabel = `Тег, ${local}`;
      fn_9f502948(local.querySelector("span"), local);
      local_4.append(local);
    }
  }
  let local_5 = local_33db5249(
    '[data-a-target="animated-channel-viewers-count"]',
    arg,
  );
  if (!local_5.classList.contains("ne-tv-count")) {
    fn_9f502948(local_5, local_2293605f(arg_4.viewers));
    fn_9f502948(
      local_5.nextElementSibling,
      `${local_2293605f(arg_4.viewers)} ${local_d4bf2931(arg_4.viewers)}`,
    );
  }
  let local_6 = Date.parse(arg_4.startedAt);
  clearInterval(local_657db3b7_8);
  let local_7 = () =>
    fn_9f502948(
      local_33db5249(".live-time > span", arg),
      fn_909eb54c(Date.now() - local_6),
    );
  local_7();
  local_657db3b7_8 = setInterval(local_7, 1000);
}
function fn_51f06e8a() {
  let local = local_33db5249(
    '[data-target="persistent-player-content"]',
    local_20b9474a,
  );
  let local_2 = local_33db5249(".persistent-player");
  let local_3 = local_2?.offsetParent;
  if (!local || !local_2 || !local_3) {
    return;
  }
  let local_4 = local.getBoundingClientRect();
  let local_5 = local_3.getBoundingClientRect();
  local_2cae01a0.style.setProperty(
    "--ne-tl-slot-info",
    `${local_20b9474a.offsetHeight - (innerWidth >= 768 ? 16 : 0)}px`,
  );
  for (let [local, local_2] of Object.entries({
    left: local_4.left - local_5.left,
    top: local_4.top - local_5.top + local_3.scrollTop,
    width: local_4.width,
    height: local_4.height,
  })) {
    local_2cae01a0.style.setProperty(`--ne-tl-slot-${local}`, `${local_2}px`);
  }
}
addEventListener("resize", () => {
  if (local_2cae01a0.hasAttribute("data-ne-tl-slot")) {
    requestAnimationFrame(fn_51f06e8a);
  }
  if (local_657db3b7_6 === "watch" && local_657db3b7_7) {
    fn_0877d554(local_657db3b7_7);
  }
});
function fn_b2a2a49b(arg) {
  let local = fn_aa1b52f0(
    local_20b9474a,
    ["channel-root__player--offline"],
    ["channel-root__player--with-chat"],
  );
  let local_2 = local_33db5249(".right-column");
  local_0f018a95_2 = [
    local,
    fn_aa1b52f0(
      local_583ca4cb,
      ["channel-root--home", "channel-root--hold-chat"],
      ["channel-root--live", "channel-root--watch", "channel-root--watch-chat"],
    ),
    fn_aa1b52f0(
      local_cf61fe8f,
      ["channel-root__info--offline", "channel-root__info--home"],
      ["channel-root__info--with-chat"],
    ),
    fn_aa1b52f0(
      local_33db5249(".right-column__toggle-visibility", local_2 ?? document),
      ["toggle-visibility__right-column--home"],
      ["toggle-visibility__right-column--expanded"],
    ),
  ];
  local_657db3b7_7 ??= fn_5f9303ac(arg);
  local_cf61fe8f.append(local_657db3b7_7);
  fn_0877d554(local_657db3b7_7);
}
let local_657db3b7_9;
function fn_e1ec40cc() {
  local_2cae01a0.dataset.neTlSlot = "";
  if (!local_a6a83fa9) {
    local_0f018a95_2 = [() => delete local_2cae01a0.dataset.neTlSlot];
    return;
  }
  let local = [...local_20b9474a.childNodes];
  local_657db3b7_9 ??= fn_95a82061(local_599f5fa5_3);
  let local_2 = [...local_657db3b7_9.childNodes];
  local_20b9474a.replaceChildren(...local_2);
  local_0f018a95_2 = [
    fn_aa1b52f0(
      local_20b9474a,
      ["channel-root__player--with-chat"],
      ["channel-root__player--offline"],
    ),
    fn_aa1b52f0(
      local_583ca4cb,
      ["channel-root--live", "channel-root--hold-chat"],
      [],
    ),
    fn_aa1b52f0(local_cf61fe8f, [], ["channel-root__info--offline"]),
    () => {
      local_657db3b7_9.replaceChildren(...local_2);
      local_20b9474a.replaceChildren(...local);
      delete local_2cae01a0.dataset.neTlSlot;
      delete local_2cae01a0.dataset.neTlBorrowed;
    },
  ];
  local_2cae01a0.dataset.neTlBorrowed = "";
}
const local_ff03678d = (arg) => {
  if (local_7aa6a98c.banners.includes(arg)) {
    return `/events/twitch-live/views/home/${arg}.jpg`;
  }
};
function fn_758002ce(arg) {
  let local = local_ff03678d(arg);
  if (local_a6a83fa9 && local) {
    new Image().src = local;
  }
}
let local_657db3b7_10;
function fn_ee9f02dd(arg, arg_2) {
  let local = local_33db5249(".home-offline-hero", local_20b9474a);
  let local_2 = local_33db5249("h2", local ?? document);
  let { video: local_3 } = arg_2;
  if (!local || !local_2) {
    return;
  }
  local_657db3b7_10 ??= local_2.innerHTML;
  if (local_3) {
    if (!local_33db5249("a", local_2)) {
      local_2.innerHTML = local_657db3b7_10;
    }
    let local = `${local_3.game} (${fn_74f6e990(local_3.publishedAt)}).`;
    let local_2 = local_33db5249("a", local_2);
    if (local_2) {
      local_2.href = `${local_fde3eb8a_3}/videos/${local_3.id}`;
      if (local_2.nextSibling) {
        fn_9f502948(local_2.nextSibling, ` ${local}`);
      }
    }
  } else {
    local_2.textContent = `${arg_2.name ?? arg} не в сети`;
  }
  let local_4 = local_33db5249(
    '[data-a-target="home-offline-carousel"] [style*="cursor: pointer"]',
    local,
  );
  if (local_4) {
    local_4.onclick = () =>
      local_3 && location.assign(`${local_fde3eb8a_3}/videos/${local_3.id}`);
  }
  let local_5 = local_33db5249('[data-a-target="video-ref"]');
  if (local_5) {
    local_5.onclick = () =>
      local_657db3b7_6 === "home" &&
      local_3 &&
      !local_33db5249(".ne-tl-frame") &&
      location.assign(`${local_fde3eb8a_3}/videos/${local_3.id}`);
  }
  let local_6 = local_3 && local_6e5d073a(local_3) ? local_3.preview : "";
  if (local_4 && (local_6 || local_a6a83fa9)) {
    local_4.style.backgroundImage = `url(${JSON.stringify(local_6 || local_33db5249("video")?.poster || "")})`;
  }
  if (!local_a6a83fa9) {
    return;
  }
  let local_7 = local_20b9474a.firstElementChild;
  let local_8 = local_ff03678d(arg);
  if (arg_2.banner) {
    local_7.style.backgroundImage = [arg_2.banner, local_8]
      .filter(Boolean)
      .map((arg) => `url(${JSON.stringify(arg)})`)
      .join(", ");
  }
  if (local_4) {
    fn_9f502948(local_33db5249("p", local_4), local_3?.title ?? "");
  }
}
var local_6e5d073a = ({ preview: arg }) =>
  arg !== "" && !arg.includes("404_processing");
function fn_0380d2fa(arg, { stream: arg_2, video: arg_3, from: arg_4 }) {
  let local = local_33db5249("video");
  let local_2 = arg_2
    ? `https://static-cdn.jtvnw.net/previews-ttv/live_user_${arg_4 ?? arg}-1280x720.jpg?t=${Math.floor(Date.now() / 60000)}`
    : arg_3 && local_6e5d073a(arg_3)
      ? arg_3.preview
      : "";
  if (!local || !local_2 || local.poster === local_2) {
    return;
  }
  let local_3 = new Image();
  local_3.src = local_2;
  local_3.decode().then(
    () => (local.poster = local_2),
    () => {},
  );
}
function fn_a8d12f0f(arg) {
  for (let local of local_04ce3e42("span", local_cf61fe8f)) {
    let local = /^\/(\d+) Фолловеры$/.exec(
      local.nextElementSibling?.textContent ?? "",
    );
    if (!local || !/^\d+$/.test(local.textContent ?? "")) {
      continue;
    }
    let local_2 = Math.max(0, Number(local[1]) - arg);
    fn_9f502948(local, String(arg));
    fn_9f502948(
      local.closest('[role="article"]')?.previousElementSibling,
      `Осталось набрать ${local_2.toLocaleString("ru-RU")} ${local_8a22c9f0(local_2)}!`,
    );
  }
}
function fn_746e7fbd() {
  if (!local_f06debfc_26) {
    return;
  }
  fn_44331b57(local_cf61fe8f, local_f06debfc_26);
  fn_a8d12f0f(local_f06debfc_26);
}
function fn_1ecdafa9(arg, arg_2) {
  if (!local_583ca4cb || !local_20b9474a || !local_cf61fe8f) {
    return;
  }
  let local = arg_2.stream || arg_2.banReason ? "watch" : "home";
  if (local !== local_657db3b7_6) {
    local_0f018a95_2.forEach((arg) => arg());
    local_0f018a95_2 = [];
    clearInterval(local_657db3b7_8);
    local_657db3b7_7?.remove();
    local_657db3b7_6 = local;
    local_2cae01a0.dataset.neTl = local;
    if (local === "watch") {
      fn_b2a2a49b(arg);
    } else {
      fn_e1ec40cc();
    }
    dispatchEvent(new Event("resize"));
  }
  if (arg_2.stream) {
    fn_10164b77(local_657db3b7_7, arg, arg_2, arg_2.stream);
  } else if (local === "watch") {
    clearInterval(local_657db3b7_8);
    fn_9f502948(local_33db5249("h1", local_657db3b7_7), arg_2.name ?? arg);
  } else {
    fn_ee9f02dd(arg, arg_2);
    fn_923976d6(arg, local_cf61fe8f);
    fn_51f06e8a();
  }
  document.title = `${arg_2.name ?? arg} - Twitch`;
  if (arg_2.color) {
    local_583ca4cb.style.backgroundColor = `#${arg_2.color}`;
  }
  fn_0380d2fa(arg, arg_2);
  local_f06debfc_26 = arg_2.followers ?? local_f06debfc_26;
  fn_746e7fbd();
}
const local_e25bab2c = local_2cae01a0.hasAttribute("data-ne-mobile");
const local_fde3eb8a_4 = "https://www.twitch.tv";
const local_9ef1bec8 = local_e25bab2c ? local_33db5249("main") : null;
const local_e5ff70b5 = local_e25bab2c
  ? fn_95a82061(local_599f5fa5_2)
  : undefined;
const local_d632717e = local_33db5249("main .tw-avatar img")?.src;
if (local_e25bab2c) {
  document.head.append(
    Object.assign(document.createElement("link"), {
      rel: "stylesheet",
      href: "./styles/mobile.css",
    }),
  );
}
const local_f090a36f_2 = local_e5ff70b5;
const local_bbec578d = () => local_33db5249("video", local_e5ff70b5);
let local_657db3b7_11;
let local_657db3b7_12;
function fn_ea4dc9e7(arg, arg_2, arg_3) {
  let local = local_e5ff70b5;
  let local_2 = arg_2.name ?? arg;
  let local_3 = local_33db5249('button[aria-label^="Метаданные"]', local);
  local_3?.setAttribute(
    "aria-label",
    `Метаданные открытого канала для ${local_2}`,
  );
  fn_9f502948(local_33db5249("p", local_3 ?? local), local_2);
  local_33db5249('[data-a-target="follow-button"]', local)?.setAttribute(
    "aria-label",
    `Отслеживать ${local_2}`,
  );
  for (let local of local_04ce3e42(".tw-avatar img", local)) {
    if (local_d632717e) {
      local.src = local_d632717e;
    }
  }
  clearInterval(local_657db3b7_12);
  if (!arg_3) {
    return;
  }
  let local_4 = local_33db5249('[data-a-target="tw-stat-value"]', local);
  if (local_4 && !local_4.classList.contains("ne-tv-count")) {
    fn_9f502948(local_4, local_2293605f(arg_3.viewers));
  }
  let [local_5, local_6] = local_04ce3e42(
    "p",
    local_33db5249('[class*="ScChannelStatusIndicator"]', local)
      ?.parentElement ?? local,
  );
  let local_7 = Date.parse(arg_3.startedAt);
  let local_8 = () => {
    let local = fn_909eb54c(Date.now() - local_7);
    fn_9f502948(local_5, local);
    fn_9f502948(local_6, `${local} с начала прямой трансляции`);
  };
  local_8();
  local_657db3b7_12 = setInterval(local_8, 1000);
}
function fn_320e934d(arg) {
  let { video: local, followers: local_2 } = arg;
  let local_3 = local_04ce3e42(
    "p",
    local_33db5249("h1", local_9ef1bec8)?.parentElement?.parentElement ??
      document,
  ).find((arg) => /фоллов/.test(arg.textContent ?? ""));
  if (local_3 && local_2) {
    fn_9f502948(
      local_3,
      (local_3.textContent ?? "").replace(
        /^[\d\s ]+\S+/,
        `${local_2293605f(local_2)} ${local_8a22c9f0(local_2)}`,
      ),
    );
  }
  if (local_3 && local) {
    fn_9f502948(
      local_3,
      (local_3.textContent ?? "").replace(
        /трансляция: .*$/,
        `трансляция: ${fn_74f6e990(new Date(Date.parse(local.publishedAt) + local.seconds * 1000).toISOString())}`,
      ),
    );
  }
  let local_4 = local_04ce3e42("article", local_9ef1bec8).find(
    (arg) => local_33db5249("h2", arg)?.textContent === "Прошлая трансляция",
  );
  if (!local_4 || !local) {
    return;
  }
  let local_5 = local_33db5249("h4", local_4);
  let local_6 = local_33db5249("p a", local_4);
  let local_7 = local_5?.textContent === local.title;
  fn_9f502948(local_5, local.title);
  fn_9f502948(
    local_6,
    `${local_7 ? (local_6?.textContent ?? "").split(" · ")[0] : local.game} · ${fn_74f6e990(local.publishedAt)}`,
  );
  let local_8 = local_33db5249(".tw-aspect img", local_4);
  if (local_8 && !local_7 && local_6e5d073a(local)) {
    local_8.removeAttribute("srcset");
    local_8.src = local.preview;
  }
  for (let local of local_04ce3e42('button[role="link"]', local_4)) {
    local.onclick = ({ target: arg }) =>
      !arg.closest('[class^="ne-"], [class*=" ne-"]') &&
      location.assign(`${local_fde3eb8a_4}/videos/${local.id}`);
  }
}
function fn_e0c4dcf3(arg, arg_2) {
  if (!local_9ef1bec8 || !local_e5ff70b5) {
    return;
  }
  let local = arg_2.stream || arg_2.banReason ? "watch" : "home";
  if (local !== local_657db3b7_11) {
    local_657db3b7_11 = local;
    local_2cae01a0.dataset.neTl = local;
    clearInterval(local_657db3b7_12);
    if (local === "watch") {
      local_9ef1bec8.replaceWith(local_e5ff70b5);
    } else if (local_e5ff70b5.isConnected) {
      local_e5ff70b5.replaceWith(local_9ef1bec8);
    }
    dispatchEvent(new Event("resize"));
  }
  if (local === "watch") {
    fn_ea4dc9e7(arg, arg_2, arg_2.stream);
  } else {
    fn_320e934d(arg_2);
  }
  document.title = `${arg_2.name ?? arg} - Twitch`;
}
const local_0859979b =
  "data:audio/wav;base64,UklGRkQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==";
const local_57c2566b = new Set([
  "Escape",
  "Shift",
  "Control",
  "Alt",
  "Meta",
  "CapsLock",
]);
const local_e5c95ba5 = (arg) => !local_57c2566b.has(arg);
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
function fn_12887dfc(arg, arg_2) {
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
const local_164a6a24 = "https://player.twitch.tv";
const local_f06debfc_27 = 400;
const local_58bcf8ef = {
  pause: 2,
  play: 3,
  seek: 4,
  quality: 8,
  muted: 10,
  volume: 11,
};
const local_f06debfc_28 = 250;
function fn_963db3f7(arg, arg_2, arg_3) {
  if (
    !(
      location.protocol === "./entry-13.js" || location.hostname === "localhost"
    ) ||
    arg.clientWidth < local_f06debfc_27
  ) {
    return;
  }
  let local = document.createElement("iframe");
  local.className = "ne-tl-frame";
  local.allow = "autoplay; fullscreen; encrypted-media";
  local.allowFullscreen = true;
  local.title = "Twitch";
  local.src = `${local_164a6a24}/?${new URLSearchParams({
    ...arg_2,
    parent: location.hostname,
    muted: "true",
    autoplay: "true",
  })}`;
  let local_2 = (arg, arg_2 = null) =>
    local.contentWindow?.postMessage(
      {
        eventName: local_58bcf8ef[arg],
        params: arg_2,
        namespace: "twitch-embed-player-proxy",
      },
      local_164a6a24,
    );
  let local_3 = ({ source: arg, data: arg_2 }) => {
    if (arg !== local.contentWindow) {
      return;
    }
    if (arg_2?.eventName === "video.ready") {
      local_2("play");
    } else if (arg_2?.eventName === "UPDATE_STATE" && arg_2.params) {
      arg_3?.(arg_2.params);
    }
  };
  addEventListener("message", local_3);
  local_2cae01a0.dataset.neTlPlayer = "ready";
  arg.after(local);
  return {
    element: local,
    send: local_2,
    resume: () => local_2("play"),
    close() {
      removeEventListener("message", local_3);
      local.remove();
    },
  };
}
const local_3926f673 = (arg, arg_2) => fn_963db3f7(arg, arg_2);
const local_c3f6c6d6 = (arg) => String(Math.floor(arg)).padStart(2, "0");
const local_cb1fb0ed = (arg) =>
  `${local_c3f6c6d6(arg / 3600)}:${local_c3f6c6d6((arg / 60) % 60)}:${local_c3f6c6d6(arg % 60)}`;
const local_1e48d4aa = (arg, arg_2) =>
  `${arg_2 ? Math.min(100, (arg / arg_2) * 100) : 0}%`;
const local_6f5dba67 = `<div class="ne-tl-seek">
  <p><span></span><span></span></p>
  <div class="ne-tl-line"><div><b></b></div><i></i></div>
</div>`;
function fn_36eda7a5(
  arg,
  arg_2,
  { id: arg_3, seconds: arg_4, muted: arg_5 = [] },
) {
  if (
    "isVisible" in IntersectionObserverEntry.prototype ||
    !matchMedia("(hover: hover)").matches
  ) {
    return fn_963db3f7(arg, {
      video: `v${arg_3}`,
    });
  }
  let local = {};
  let local_2 = 0;
  let local_3 = 0;
  let local_4 = Object.assign(new EventTarget(), {
    paused: false,
    muted: true,
    volume: 0.5,
    readyState: 1,
  });
  let local_5 = fn_963db3f7(
    arg,
    {
      video: `v${arg_3}`,
      controls: "false",
    },
    (arg) => {
      local = {
        ...local,
        ...arg,
      };
      local_4.paused =
        local.playback === "Idle" ||
        local.playback === "Ready" ||
        local.playback === "Ended";
      local_4.muted = local.muted ?? true;
      local_4.volume = local.volume ?? local_4.volume;
      local_4.readyState = local.playback === "Buffering" ? 1 : 4;
      local_2 = local.currentTime ?? local_2;
      local_3 = performance.now();
      if (local.playback === "Playing") {
        local_9.element.dataset.started = "";
      }
      local_9.render();
      local_18();
    },
  );
  if (!local_5) {
    return;
  }
  let local_6 = () =>
    (local.qualitiesAvailable ?? [])
      .filter(({ group: arg }) => arg !== "auto")
      .reverse();
  let local_7 = {
    levels: () => local_6().map(({ name: arg }) => arg),
    level: () => local_6().findIndex(({ group: arg }) => arg === local.quality),
    isAuto: () => !local.quality || local.quality === "auto",
    choose: (arg) => local_5.send("quality", local_6()[arg]?.group ?? "auto"),
  };
  let local_8 = (arg) => {
    local_4.muted = arg;
    local_5.send("muted", arg);
  };
  let local_9 = fn_e9fb299b(arg.parentElement, local_4, {
    toggle() {
      local_4.paused = !local_4.paused;
      local_5.send(local_4.paused ? "pause" : "play");
    },
    mute: () => local_8(!local_4.muted),
    volume(arg) {
      local_4.volume = Math.min(1, Math.max(0, arg));
      local_5.send("volume", local_4.volume);
      local_8(arg === 0);
    },
    channel: () => arg_2,
    stream: () => local_7,
  });
  local_9.element.classList.add("ne-tl-vod");
  let local_10 = fn_95a82061(local_6f5dba67);
  let [local_11, local_12] = local_04ce3e42("p span", local_10);
  let local_13 = local_33db5249("b", local_10);
  let local_14 = local_33db5249("i", local_10);
  let local_15 = local_33db5249(".ne-tl-line", local_10);
  for (let [local, local_2] of arg_5) {
    let local = document.createElement("span");
    local.style.left = local_1e48d4aa(local, arg_4);
    local.style.width = local_1e48d4aa(local_2, arg_4);
    local_13.before(local);
  }
  let local_16 = local_33db5249(".ne-tl-row", local_9.element);
  local_16.before(local_10);
  local_16.insertAdjacentHTML(
    "afterbegin",
    local_c5b03a25("chapters", "Выбор раздела", "list"),
  );
  let local_17 = Object.assign(document.createElement("span"), {
    className: "ne-tl-pill",
  });
  local_33db5249(".ne-tl-gap", local_16).after(local_17);
  local_16.firstElementChild.addEventListener("click", () =>
    location.assign(`https://www.twitch.tv/videos/${arg_3}`),
  );
  let local_18 = () => {
    let local = local.playback === "Playing";
    let local_2 = Math.min(
      arg_4,
      local_2 + (local ? (performance.now() - local_3) / 1000 : 0),
    );
    fn_9f502948(local_11, local_cb1fb0ed(local_2));
    fn_9f502948(local_12, local_cb1fb0ed(local.duration || arg_4));
    local_13.style.width = local_14.style.left = local_1e48d4aa(
      local_2,
      local.duration || arg_4,
    );
    let local_3 = local_7.isAuto()
      ? undefined
      : local_6()[local_7.level()]?.name;
    fn_9f502948(local_17, local_3 ?? "");
    local_17.hidden = !local_3;
  };
  fn_67baf1e6(local_15, (arg) => {
    local_2 = arg * (local.duration || arg_4);
    local_3 = performance.now();
    local_5.send("seek", local_2);
    local_18();
  });
  local_18();
  local_5.element.after(local_9.element);
  local_9.render();
  let local_19 = arg.parentElement;
  local_19.addEventListener("pointerenter", local_9.wake);
  let local_20 = setInterval(local_18, local_f06debfc_28);
  return {
    resume: local_5.resume,
    close() {
      clearInterval(local_20);
      local_19.removeEventListener("pointerenter", local_9.wake);
      local_9.element.remove();
      local_5.close();
    },
  };
}
function fn_e8673021(arg) {
  let local = {
    head: "",
    seq: 0,
    segments: [],
    tail: "",
  };
  let local_2 = 0;
  let local_3 = "";
  let local_4 = "";
  let local_5 = "";
  let local_6 = false;
  for (let local of arg.split(`
`)) {
    let [local, local_2] = local.split(":", 2);
    if (local === "#EXT-X-MEDIA-SEQUENCE") {
      local.seq = Number(local_2);
    } else if (local === "#EXT-X-DISCONTINUITY-SEQUENCE") {
      local_2 = Number(local_2);
      local_6 = true;
    } else if (local === "#EXT-X-ENDLIST") {
      local.tail = `${local}
`;
    } else if (local === "#EXT-X-DISCONTINUITY") {
      local_2++;
    } else if (local === "#EXT-X-KEY") {
      local_4 = `${local}
`;
    } else if (local === "#EXT-X-MAP") {
      local_5 = `${local}
`;
    } else if (!local_6) {
      local.head +=
        local &&
        `${local}
`;
    } else if (local) {
      local_3 += `${local}
`;
      if (local.startsWith("#")) {
        continue;
      }
      local.segments.push({
        lines: local_3,
        breaks: local_2,
        header: local_4 + local_5,
      });
      local_3 = "";
    }
  }
  return local;
}
const local_f0d51afe = ({ seq: arg, segments: arg_2 }) =>
  arg + arg_2.length - 1;
function fn_7171afd2(arg, arg_2) {
  if (
    !arg ||
    arg.segments.length === 0 ||
    arg_2.seq !== local_f0d51afe(arg) + 1
  ) {
    return arg_2;
  }
  let local = [...arg.segments, ...arg_2.segments];
  let local_2 = Math.max(0, local.length - 12);
  return {
    ...arg_2,
    seq: arg.seq + local_2,
    segments: local.slice(local_2),
  };
}
function fn_9b3a0daa({ head: arg, seq: arg_2, segments: arg_3, tail: arg_4 }) {
  let local = arg_3[0]?.breaks ?? 0;
  let local_2 = "";
  let local_3 = arg_3.map((arg) => {
    let local =
      arg.breaks > local
        ? `#EXT-X-DISCONTINUITY
`
        : "";
    local = arg.breaks;
    let local_2 = arg.header === local_2 ? "" : arg.header;
    local_2 = arg.header;
    return local + local_2 + arg.lines;
  });
  return `${arg}#EXT-X-MEDIA-SEQUENCE:${arg_2}
#EXT-X-DISCONTINUITY-SEQUENCE:${arg_3[0]?.breaks ?? 0}
${local_3.join("")}${arg_4}`;
}
const local_f06debfc_29 = 3800;
function fn_98a77ff4(arg) {
  let local = new Map();
  return class extends arg {
    load(arg, arg_2, arg_3) {
      let { url: local } = arg;
      if (!local.includes("media.m3u8")) {
        return super.load(arg, arg_2, arg_3);
      }
      let local_2 = local.get(local);
      let local_3 = performance.now();
      if (local_2 && local_3 - local_2.at < local_f06debfc_29) {
        Object.assign(this.stats, {
          loading: {
            start: local_3,
            first: local_3,
            end: local_3,
          },
          loaded: 1,
          total: 1,
        });
        queueMicrotask(() =>
          arg_3.onSuccess(
            {
              url: local,
              data: fn_9b3a0daa(local_2.list),
            },
            this.stats,
            arg,
            null,
          ),
        );
        return;
      }
      if (local_2 && local_3 - local_2.at < 4 * local_f06debfc_29) {
        arg.url = `${local}&after=${local_f0d51afe(local_2.list)}`;
      }
      super.load(arg, arg_2, {
        ...arg_3,
        onSuccess: (arg, arg_2, arg_3, arg_4) => {
          arg.url = local;
          arg.url = local;
          let local = fn_7171afd2(local_2?.list, fn_e8673021(arg.data));
          local.set(local, {
            list: local,
            at: performance.now(),
          });
          arg_3.onSuccess(
            {
              ...arg,
              data: fn_9b3a0daa(local),
            },
            arg_2,
            arg,
            arg_4,
          );
        },
      });
    }
  };
}
const local_31fe07e3 = "./shared/hls.js";
const local_00610d3e = [500, 1000, 2000, 4000, 8000];
const local_f06debfc_30 = 4;
const local_f06debfc_31 = 6;
const local_f06debfc_32 = 10;
const local_f06debfc_33 = 20;
const local_16468f59_2 = {
  liveSyncDuration: 15,
  liveMaxLatencyDuration: 40,
};
const local_16468f59_3 = {
  liveSyncDuration: 6,
  liveMaxLatencyDuration: 16,
};
const local_662a8efe = import(new URL(local_31fe07e3, location.href).href);
const local_f06debfc_34 = 8000;
function fn_056718e5(arg, arg_2, arg_3, arg_4, arg_5, arg_6 = false) {
  let local = `/_ne/hls/live/${arg_2}/master.m3u8`;
  let local_2;
  let local_3;
  let local_4 = 0;
  let local_5 = 0;
  let local_6 = false;
  let local_7 = false;
  let local_8 = () => {
    if (local_7) {
      return `${local}?here`;
    }
    return local;
  };
  let local_9;
  let local_10 = new AbortController();
  let local_11 = (arg) => {
    clearTimeout(local_3);
    if (++local_4 === local_f06debfc_30) {
      arg_4();
    }
    if (local_4 === local_f06debfc_31) {
      arg_5();
    }
    if (local_6) {
      return;
    }
    local_3 = setTimeout(
      () => !local_6 && arg(),
      local_00610d3e[Math.min(local_4, local_00610d3e.length) - 1],
    );
  };
  let local_12 = async () => {
    let { default: local } = await local_662a8efe;
    if (local_6) {
      return;
    }
    if (!local.isSupported()) {
      arg.addEventListener(
        "loadedmetadata",
        () => {
          local_4 = 0;
          arg_3();
        },
        {
          once: true,
          signal: local_10.signal,
        },
      );
      arg.addEventListener(
        "error",
        () => {
          local_7 = arg_6;
          local_11(() => void local_12());
        },
        {
          once: true,
          signal: local_10.signal,
        },
      );
      arg.src = local_8();
      return;
    }
    local_2?.destroy();
    let local_2 = new local({
      pLoader: fn_98a77ff4(local.DefaultConfig.loader),
      testBandwidth: false,
      lowLatencyMode: true,
      ...(arg_6 ? local_16468f59_3 : local_16468f59_2),
      backBufferLength: 30,
      capLevelToPlayerSize: false,
      startLevel: -1,
      abrEwmaDefaultEstimate: 5000000,
    });
    local_2 = local_2;
    let local_3 = false;
    local_2.on("hlsManifestParsed", () => {
      local_3 = true;
      arg_3();
    });
    let local_4 = false;
    local_2.on("hlsFragBuffered", () => {
      local_4 = true;
      local_4 = 0;
    });
    local_2.on("hlsError", (arg, { fatal: arg_2, type: arg_3 }) => {
      if (!arg_2 || local_6) {
        return;
      }
      if (arg_6 && arg_3 === "networkError" && !local_4) {
        local_7 = true;
      }
      if (arg_3 === "mediaError" && local_5++ < 2) {
        local_2.recoverMediaError();
      } else {
        local_11(() => {
          if (local_3 && arg_3 === "networkError" && !arg_6) {
            return local_2.startLoad();
          }
          local_12();
        });
      }
    });
    local_2.attachMedia(arg);
    local_2.loadSource(local_8());
    clearTimeout(local_9);
    if (arg_6 && !local_7) {
      local_9 = setTimeout(() => {
        if (local_4 || local_6) {
          return;
        }
        local_7 = true;
        local_12();
      }, local_f06debfc_34);
    }
  };
  local_12();
  let local_13 = 0;
  let local_14 = 0;
  let local_15 = setInterval(() => {
    let local =
      arg.readyState > 0 &&
      !arg.paused &&
      !document.hidden &&
      arg.currentTime === local_14;
    local_14 = arg.currentTime;
    local_13 = local ? local_13 + 1 : 0;
    if (local_13 === local_f06debfc_32) {
      arg_4();
    }
    if (local_13 === local_f06debfc_33) {
      arg_5();
    }
  }, 1000);
  return {
    levels: () =>
      local_2?.levels.map(
        ({ name: arg, height: arg_2 }) => arg ?? `${arg_2}p`,
      ) ?? [],
    level: () => local_2?.currentLevel ?? -1,
    isAuto: () => local_2?.autoLevelEnabled ?? true,
    choose: (arg) => local_2 && (local_2.currentLevel = arg),
    toLive: () => {
      let local = local_2?.liveSyncPosition;
      if (local && local - arg.currentTime > 2) {
        arg.currentTime = local;
      }
    },
    close() {
      local_6 = true;
      local_10.abort();
      clearInterval(local_15);
      clearTimeout(local_3);
      clearTimeout(local_9);
      local_2?.destroy();
      arg.removeAttribute("src");
      arg.load();
    },
  };
}
const local_f06debfc_35 = 300;
const local_f06debfc_36 = 0.1;
function fn_f26dc651(
  arg,
  arg_2,
  arg_3 = local_33db5249('[data-a-target="video-ref"] video'),
) {
  let local = arg_3?.parentElement;
  if (!arg_3 || !local) {
    return {
      start: () => {},
      stop: () => {},
    };
  }
  let local_2 = fn_12887dfc("twitch-live:player", {
    volume: 0.5,
    isMuted: false,
  });
  let local_3;
  let local_4;
  let local_5;
  let local_6 = false;
  let local_7 = false;
  let local_8 = false;
  let local_9 = false;
  let local_10 = () => {
    arg_3.volume = local_2.value.volume;
    arg_3.muted = local_8 || local_6 || local_2.value.isMuted;
  };
  let local_11 = (arg) => {
    local_6 = false;
    local_2.value.isMuted = arg;
    local_2.save();
    local_10();
  };
  let local_12 = (arg) => {
    local_2.value.volume = Math.min(1, Math.max(0, arg));
    local_2.save();
    arg_3.volume = local_2.value.volume;
    local_11(arg === 0);
  };
  let local_13 = () => void arg_3.play().catch(() => {});
  let local_14 = () => {
    if (!arg_3.paused) {
      return arg_3.pause();
    }
    local_5?.toLive();
    local_13();
  };
  let local_15 = fn_e9fb299b(local, arg_3, {
    toggle: local_14,
    mute: () => local_11(!arg_3.muted),
    volume: local_12,
    channel: () => local_3?.id ?? arg,
    stream: () => local_5,
  });
  let local_16 = () => {
    local_5?.close();
    local_4?.close();
    local_5 = undefined;
    local_4 = undefined;
    local_3 = undefined;
    local_15.element.remove();
    delete local_2cae01a0.dataset.neTlPlayer;
  };
  let local_17 = (arg, arg_2 = arg, arg_3 = false) => {
    let local = arg
      ? {
          kind: "vod",
          id: arg.id,
        }
      : {
          kind: "live",
          id: arg_2,
        };
    if (local_3?.kind === local.kind && local_3.id === local.id) {
      return;
    }
    local_16();
    local_3 = local;
    if (arg) {
      local_4 = fn_36eda7a5(arg_3, arg, arg);
      return;
    }
    arg_3.autoplay = true;
    arg_3.playsInline = true;
    local_2cae01a0.dataset.neTlPlayer = "ready";
    local.append(local_15.element);
    local_10();
    local_15.render();
    local_5 = fn_056718e5(
      arg_3,
      arg_2,
      async () => {
        if (local_3 !== local) {
          return;
        }
        local_6 = !local_2.value.isMuted && !(await fn_c53905fb());
        local_10();
        if (!local_9) {
          local_13();
        }
        local_15.wake();
      },
      arg_2,
      () => {
        if (local_3 !== local || arg_3) {
          return;
        }
        let local = local_3926f673(arg_3, {
          channel: arg_2,
        });
        if (!local) {
          return;
        }
        local_5?.close();
        local_5 = undefined;
        local_15.element.remove();
        local_4 = local;
      },
      arg_3,
    );
  };
  let local_18 = () => {
    let local = local_3192ecfd();
    if (local === local_8) {
      return;
    }
    local_8 = local;
    if (!local) {
      local_4?.resume();
    }
    local_10();
    if (local && local_7828e4b9() && !arg_3.paused) {
      local_9 = true;
      arg_3.pause();
    } else if (!local && local_9) {
      local_9 = false;
      local_5?.toLive();
      local_13();
    }
  };
  arg_3.addEventListener(
    "playing",
    () => local_5 && (local_2cae01a0.dataset.neTlPlayer = "playing"),
  );
  let local_19 = () => {
    if (!local_5 || !local_6) {
      return false;
    }
    local_6 = false;
    local_10();
    if (arg_3.paused && !local_9) {
      local_13();
    }
    return true;
  };
  document.addEventListener(
    "pointerdown",
    ({ pointerType: arg, target: arg_2 }) =>
      arg === "mouse" &&
      !(arg_2 instanceof Element && arg_2.closest('[data-ne-tl-act="mute"]')) &&
      local_19(),
    true,
  );
  document.addEventListener(
    "pointerup",
    (arg) => arg.pointerType !== "mouse" && local_19(),
    true,
  );
  local.addEventListener("pointerenter", () => (local_7 = true));
  local.addEventListener("pointerleave", () => (local_7 = false));
  let local_20 = {
    "./entry-13.js": local_14,
    k: local_14,
    m: () => local_11(!arg_3.muted),
    f: () => fn_3a498468(local, arg_3),
    ArrowUp: () =>
      local_12((arg_3.muted ? 0 : arg_3.volume) + local_f06debfc_36),
    ArrowDown: () => local_12(arg_3.volume - local_f06debfc_36),
  };
  document.addEventListener("keydown", (arg) => {
    let { target: local, key: local_2 } = arg;
    let local_3 =
      local instanceof HTMLElement &&
      (local.isContentEditable ||
        local.closest("input, textarea, select, [role=slider]"));
    if (
      !local_5 ||
      local_3 ||
      local_8 ||
      local_3192ecfd() ||
      arg.ctrlKey ||
      arg.metaKey
    ) {
      return;
    }
    let local_4 = local_e5c95ba5(local_2) && local_19();
    let local_5 =
      local_20[local_2.length === 1 ? local_2.toLowerCase() : local_2];
    if (
      !local_5 ||
      arg.altKey ||
      (local_2 === "./entry-13.js" &&
        local instanceof Element &&
        local.closest("button, a"))
    ) {
      return;
    }
    if (local_2.startsWith("Arrow") && !local_7) {
      return;
    }
    arg.preventDefault();
    if (!(local_4 && local_2.toLowerCase() === "m")) {
      local_5();
    }
    local_15.wake();
  });
  fn_e7f84d7a(() => local_18());
  setInterval(local_18, local_f06debfc_35);
  return {
    start: local_17,
    stop: local_16,
  };
}
const local_98d654de = "https://gql.twitch.tv/gql";
const local_0f9fed15 = "kimne78kx3ncx6brgo4mv6wki5h1ko";
const local_73f1fe59 =
  "7984456538921edc68de00b6822e733fb31132d5f2e79818910caf8e7532a85b";
const local_44861d03 =
  "096d50357df5e938f4fa83fe2acf25cb0f4886149aa81ddb9754eae98c05f2dd";
const local_3880a749 = fn_12887dfc("twitch-live:device", {
  id: "",
});
async function fn_23553dcf(arg, arg_2, arg_3) {
  let local = await fetch(local_98d654de, {
    method: "POST",
    referrerPolicy: "no-referrer",
    headers: {
      "Client-Id": local_0f9fed15,
      "X-Device-Id": local_3880a749.value.id,
      "Accept-Language": "ru-RU",
    },
    body: JSON.stringify({
      operationName: arg,
      variables: arg_3,
      extensions: {
        persistedQuery: {
          version: 1,
          sha256Hash: arg_2,
        },
      },
    }),
  });
  let { data: local_2 } = await local.json();
  if (!local_2) {
    throw Error(`${arg} is empty`);
  }
  return local_2;
}
async function fn_47c8b6ee(arg, arg_2) {
  if (!local_3880a749.value.id) {
    local_3880a749.value.id = [...crypto.getRandomValues(new Uint8Array(16))]
      .map((arg) => arg.toString(16).padStart(2, "0"))
      .join("");
    local_3880a749.save();
  }
  try {
    let local = arg_2 ? "channel" : "channel_home";
    let local_2 = {
      platform: "web",
      clientApp: "twilight",
      location: local,
      referrerDomain: "",
      viewportHeight: innerHeight,
      viewportWidth: innerWidth,
      channelName: arg,
      categorySlug: null,
      lastChannelName: arg,
      lastCategorySlug: null,
      pageviewContent: null,
      pageviewContentType: null,
      pageviewLocation: local,
      pageviewMedium: null,
      previousPageviewContent: null,
      previousPageviewContentType: null,
      previousPageviewLocation: null,
      previousPageviewMedium: null,
    };
    let { sideNav: local_3 } = await fn_23553dcf("SideNav", local_73f1fe59, {
      input: {
        recommendationContext: local_2,
        contextChannelName: arg,
      },
      creatorAnniversariesFeature: false,
      withFreeformTags: false,
    });
    let local_4 = local_3.sections.edges.map(({ node: arg }) =>
      arg.content.edges.flatMap(({ node: arg }) => {
        if (arg?.broadcaster) {
          return [arg];
        }
        return [];
      }),
    );
    let local_5 = local_4
      .flat()
      .filter((arg) => arg.collaborationViewersCount)
      .map(({ broadcaster: arg }) => arg.id);
    let { guestStarChannelCollaboration: local_6 } = local_5.length
      ? await fn_23553dcf("GuestStarBatchCollaborationQuery", local_44861d03, {
          options: {
            channelIDs: local_5,
          },
          canDropInFlagEnabled: false,
          openCallingFlagEnabled: true,
        }).catch(() => ({
          guestStarChannelCollaboration: [],
        }))
      : {
          guestStarChannelCollaboration: [],
        };
    return local_4.map((arg) =>
      arg.map(
        ({
          broadcaster: {
            id: arg,
            login: arg_2,
            displayName: arg_3,
            profileImageURL: arg_4,
            broadcastSettings: arg_5,
          },
          viewersCount: arg_6,
          collaborationViewersCount: arg_7,
          game: arg_8,
        }) => {
          let local = local_6.find((arg) => arg.id === arg)?.session;
          let local_2 = local
            ? [
                local.host,
                ...local.guests.flatMap(({ user: arg }) => arg ?? []),
              ]
            : [];
          let local_3 = [
            ...new Map(
              local_2
                .filter((arg) => arg.id !== arg)
                .map((arg) => [arg.id, arg]),
            ).values(),
          ];
          return {
            login: arg_2,
            name: arg_3,
            avatar: arg_4,
            game: arg_8?.displayName ?? "",
            title: arg_5?.title ?? "",
            viewers: arg_7 ?? arg_6,
            guests: local_3.length,
            guestAvatar: local_3[0]?.profileImageURL,
          };
        },
      ),
    );
  } catch {
    return [];
  }
}
const local_7d1ac3ac = (arg) =>
  new URL(
    local_33db5249("a.side-nav-card__link", arg)?.href ?? location.href,
    location.href,
  ).pathname
    .slice(1)
    .toLowerCase();
function fn_7652a326(arg, { stream: arg_2 }) {
  let local = local_33db5249('[data-a-target="side-nav-live-status"]', arg);
  if (!local) {
    return;
  }
  let local_2 = local_33db5249("span[aria-hidden]", local);
  arg.toggleAttribute("data-ne-tl-off", !arg_2);
  local_33db5249(".side-nav-card__avatar", arg)?.classList.toggle(
    "side-nav-card__avatar--offline",
    !arg_2,
  );
  if (!local_2) {
    return;
  }
  if (!arg_2) {
    return fn_9f502948(local_2, "Не в сети");
  }
  fn_9f502948(local_2, local_2293605f(arg_2.viewers));
  fn_9f502948(
    local_2.nextElementSibling,
    `${local_2.textContent} ${local_d4bf2931(arg_2.viewers)}`,
  );
  let local_3 = local_33db5249(".side-nav-card__metadata p", arg);
  fn_9f502948(local_3, arg_2.game);
  if (local_3) {
    local_3.title = arg_2.game;
  }
}
let local_603ced16_2 = {};
let local_603ced16_3 = {};
function fn_2e9e9b8a(
  arg,
  {
    login: arg_2,
    name: arg_3,
    avatar: arg_4,
    game: arg_5,
    title: arg_6,
    viewers: arg_7,
    guests: arg_8,
    guestAvatar: arg_9,
  },
) {
  let local = local_33db5249("a.side-nav-card__link", arg);
  let local_2 = local_33db5249(".tw-avatar img", arg);
  let local_3 = local_33db5249('[data-a-target="side-nav-title"]', arg);
  if (local) {
    local.href = `https://www.twitch.tv/${arg_2}`;
  }
  if (local_2 && local_2.src !== arg_4) {
    local_2.src = arg_4;
  }
  fn_9f502948(local_3, arg_3);
  if (local_3) {
    local_3.title = arg_3;
  }
  arg.hidden = false;
  fn_7652a326(arg, {
    stream: {
      viewers: arg_7,
      game: arg_5,
      title: arg_6,
      slug: "",
      tags: [],
      startedAt: "",
    },
  });
  local_33db5249(".ne-tl-mini", arg)?.remove();
  if (local_3 && arg_8) {
    local_3.dataset.neTlGuests = `+${arg_8}`;
  } else {
    delete local_3?.dataset.neTlGuests;
  }
  if (arg_9) {
    local_33db5249(".side-nav-card__avatar", arg)?.append(
      Object.assign(new Image(), {
        className: "ne-tl-mini",
        src: arg_9,
        alt: "",
      }),
    );
  }
}
function fn_f0d60655(arg, arg_2) {
  local_603ced16_2 = arg;
  local_603ced16_3 = Object.fromEntries(
    arg_2.flat().map(({ login: arg, title: arg_2 }) => [arg, arg_2]),
  );
  local_2cae01a0.dataset.neTlSide = "";
  let local = ["recommended", "similarity"].map((arg) =>
    local_04ce3e42(".side-nav-card").filter((arg) =>
      local_33db5249(`[data-a-id^="${arg}-"]`, arg),
    ),
  );
  let local_2 = arg_2[0] ?? [];
  local.forEach((arg, arg_2) => {
    if (arg_2 > 0 && arg_2.length > 1) {
      local_2 = arg_2[arg_2] ?? [];
    }
    if (local_2.length === 0) {
      return;
    }
    arg.forEach((arg, arg_2) => {
      let local = local_2[arg_2];
      if (local) {
        fn_2e9e9b8a(arg, local);
      } else {
        arg.hidden = true;
      }
    });
    local_2 = local_2.slice(arg.length);
  });
}
function fn_6a9db827() {
  let local = fn_95a82061(local_599f5fa5_6);
  let local_2 = local_33db5249("[data-popper-placement]", local);
  let local_3 = local_33db5249(
    ".online-side-nav-channel-tooltip__body p",
    local,
  );
  local.classList.add("ne-tl-tip");
  let local_4 = local_33db5249('[data-a-target="side-nav-bar"]');
  let local_5 = () => local.remove();
  local_4?.addEventListener(
    "pointerover",
    ({ target: arg, pointerType: arg_2 }) => {
      let local =
        arg_2 === "mouse" && arg instanceof Element
          ? arg.closest(".side-nav-card")
          : null;
      let local_2 =
        local &&
        (local_603ced16_3[local_7d1ac3ac(local)] ??
          local_603ced16_2[local_7d1ac3ac(local)]?.stream?.title);
      if (!local || !local_2) {
        return local_5();
      }
      let local_3 =
        local_2cae01a0.hasAttribute("data-ne-tl-rail") || innerWidth < 1200;
      fn_9f502948(
        local_3,
        local_3
          ? `${local_33db5249('[data-a-target="side-nav-title"]', local)?.textContent} · ${local_2}`
          : local_2,
      );
      let { right: local_4, top: local_5 } = local.getBoundingClientRect();
      local_2.style.transform = `translate(${local_4 - 5}px, ${local_5}px)`;
      document.body.append(local);
    },
  );
  local_4?.addEventListener("pointerleave", local_5);
  local_4?.addEventListener("pointerdown", local_5);
}
function fn_54ee47a2() {
  let local = local_33db5249('[data-a-target="side-nav-arrow"]');
  local?.addEventListener("click", () => {
    let local = local_2cae01a0.toggleAttribute("data-ne-tl-rail");
    local.ariaLabel = local
      ? "Развернуть боковую навигацию"
      : "Свернуть боковую навигацию";
    dispatchEvent(new Event("resize"));
  });
}
const local_f06debfc_37 = 20000;
const local_f06debfc_38 = 60000;
const local_f06debfc_39 = 3000;
const local_f06debfc_40 = 5;
const local_f06debfc_41 = 60000;
const local_36bb9602 =
  location.pathname.split("/").filter(Boolean)[0]?.toLowerCase() ?? "";
const local_2d238833_2 = local_2cae01a0.hasAttribute("data-ne-tl-guest");
let local_657db3b7_13;
let local_657db3b7_14;
let local_f06debfc_42 = 0;
let local_9b12006c_5 = false;
const local_46490925 = fn_f26dc651(
  local_36bb9602,
  () => void fn_d2fe43ab(),
  local_e25bab2c ? local_bbec578d() : undefined,
);
function fn_0fc7ca4c(arg) {
  let { channels: local } = arg;
  let local_2 = local[local_36bb9602];
  if (!local_2) {
    return;
  }
  if (local_7828e4b9()) {
    local_657db3b7_13 = arg;
    return;
  }
  local_657db3b7_13 = undefined;
  (local_e25bab2c ? fn_e0c4dcf3 : fn_1ecdafa9)(local_36bb9602, local_2);
  if (local_2.stream) {
    local_46490925.start(undefined, local_2.from, local_2.own);
  } else if (local_2.video) {
    local_46490925.start(local_2.video);
  } else {
    local_46490925.stop();
  }
  fn_63cd3bae(local_2);
  fn_6c760ba7(
    local_2.banReason,
    local_e25bab2c
      ? local_bbec578d()?.parentElement
      : local_33db5249(".persistent-player"),
    local_2.banner || local_33db5249(".tw-avatar img")?.src,
  );
  fn_3c534576(Boolean(local_2.chatClosed));
  fn_03e51524(local);
  local_2cae01a0.toggleAttribute(
    "data-ne-tl-onair",
    Boolean(local_2.own && local_2.stream),
  );
  dispatchEvent(
    new CustomEvent("ne:live", {
      detail: {
        viewers: local_2.stream?.viewers ?? 0,
      },
    }),
  );
}
function fn_5b91cd80(arg) {
  clearTimeout(local_657db3b7_14);
  local_657db3b7_14 = setTimeout(
    () => void fn_d2fe43ab(),
    arg * (0.9 + Math.random() * 0.2),
  );
}
async function fn_d2fe43ab() {
  fn_5b91cd80(document.hidden ? local_f06debfc_38 : local_f06debfc_37);
  let local = await local_c3a69915(
    local_2d238833_2 ? local_36bb9602 : undefined,
  );
  fn_47c8b6ee(
    local_36bb9602,
    Boolean(local.channels[local_36bb9602]?.stream),
  ).then((arg) => {
    fn_f0d60655(local.channels, arg.length ? arg : [local.top]);
    fn_03e51524(local.channels);
  });
  let { channels: local_2 } = local;
  if (!local_9b12006c_5) {
    local_9b12006c_5 = true;
    let local = local_2[local_36bb9602]?.own ?? false;
    local_2cae01a0.toggleAttribute("data-ne-tl-own", local);
    if (local) {
      fn_14f8161d(local_2[local_36bb9602]?.from ?? local_36bb9602);
    }
    fn_defe90f4(
      local_2[local_36bb9602]?.from ?? local_36bb9602,
      local_f090a36f_2,
      local,
    );
  }
  let local_3 = !local_2[local_36bb9602];
  if (local_3) {
    local_2cae01a0.dataset.neTl ??= "copy";
  } else {
    fn_0fc7ca4c(local);
  }
  if (local_3 && local_f06debfc_42++ < local_f06debfc_40) {
    fn_5b91cd80(local_f06debfc_39);
  } else if (
    local_3 &&
    local_2d238833_2 &&
    performance.now() > local_f06debfc_41
  ) {
    location.reload();
  }
}
function fn_80a050bf() {
  let local = local_33db5249(
    '[data-a-target="right-column__toggle-collapse-btn"]',
  );
  let local_2 = () => {
    if (local_2cae01a0.dataset.neTl !== "watch") {
      local_2cae01a0.toggleAttribute("data-ne-tl-chat");
    } else {
      local_2cae01a0.toggleAttribute("data-ne-tl-nochat");
    }
    let local =
      local_2cae01a0.dataset.neTl === "watch"
        ? !local_2cae01a0.hasAttribute("data-ne-tl-nochat")
        : local_2cae01a0.hasAttribute("data-ne-tl-chat");
    if (local) {
      local.ariaLabel = local ? "Свернуть чат" : "Развернуть чат";
    }
    dispatchEvent(new Event("resize"));
    for (let local = local?.parentElement; local; local = local.parentElement) {
      local.scrollLeft = 0;
    }
  };
  local?.addEventListener("click", local_2);
  addEventListener("click", (arg) => {
    if (
      !(arg.target instanceof Element
        ? arg.target.closest(
            '.channel-root__info a[href$="/chat"], a[href*="/chat?"]',
          )
        : null)
    ) {
      return;
    }
    arg.preventDefault();
    local_2();
  });
}
document.addEventListener("keydown", (arg) => {
  if (!arg.altKey || arg.code !== "KeyT" || local_1a00a75d()) {
    return;
  }
  if (
    local_2cae01a0.dataset.neTl !== "watch" &&
    !local_2cae01a0.hasAttribute("data-ne-tl-theatre")
  ) {
    return;
  }
  arg.preventDefault();
  fn_c450361a();
});
fn_e7f84d7a(
  (arg) => !arg && local_657db3b7_13 && fn_0fc7ca4c(local_657db3b7_13),
);
document.addEventListener(
  "visibilitychange",
  () => !document.hidden && void fn_d2fe43ab(),
);
fn_38a2de47(local_36bb9602);
fn_80a050bf();
fn_54ee47a2();
fn_6a9db827();
fn_758002ce(local_36bb9602);
fn_d2fe43ab();
