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
function fn_8d30595f() {
  return document.querySelector("yt-decorated-avatar-view-model");
}
function fn_31ee8fe6() {
  window.dispatchEvent(new CustomEvent("ne:yatz"));
}
const local_9f3a2b77 = "/_ne/api/secrets/secret-promo";
const local_5ec909e1 = "/events/secret-promo/congrats.mp4";
const local_f06debfc = 5;
const local_f06debfc_2 = 2500;
const local_af47c7d2 = ["секрет", "secret"];
const local_d447cfc5 = {
  label: "Секретный вход",
  heading: "Тсс, закрытая зона",
  lead: "Знаешь пароль? Первому, кто его введёт, достанется промокод на мерч.",
  placeholder: "Пароль",
  submit: "Проверить",
  checking: "Проверяем",
  empty: "Сначала введи пароль",
  wrong: (arg) =>
    `Мимо. ${arg > 0 ? `Осталось ${arg} ${fn_a572e82a(arg)}` : "Попытки закончились"}`,
  locked: "Попытки закончились. Можно снова через",
  failed: "Не получилось проверить, попробуй ещё раз",
  wonHeading: "Ты первый!",
  wonLead:
    "Промокод на мерч твой. Сработает один раз, так что не свети его на стриме.",
  copy: "Скопировать",
  copied: "Скопировано",
  done: "Забрал",
  takenHeading: "Опоздал",
  takenLead:
    "Пароль верный, но промокод уже забрал кто-то другой. Зато теперь ты знаешь секрет.",
  close: "Закрыть",
};
const local_a94ac2ef = {
  copy: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>',
  check:
    '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>',
};
const local_5a0c9e4f = new Intl.PluralRules("ru");
function fn_a572e82a(arg) {
  return (
    {
      one: "попытка",
      few: "попытки",
    }[local_5a0c9e4f.select(arg)] ?? "попыток"
  );
}
const local_70e2cb1e = matchMedia("(prefers-reduced-motion: reduce)").matches;
const local_8ba0983a = fn_3f5ba14e("secret-promo", {});
function fn_b0524efc(arg, arg_2) {
  let local = arg_2 && typeof arg_2 === "object" ? arg_2 : {};
  if (
    arg === 200 &&
    local.status === "won" &&
    typeof local.promo === "string"
  ) {
    return {
      status: "won",
      promo: local.promo,
    };
  }
  if (arg === 200 && local.status === "taken") {
    return {
      status: "taken",
    };
  }
  if (arg === 401 && typeof local.attemptsLeft === "number") {
    return {
      status: "wrong",
      attemptsLeft: local.attemptsLeft,
    };
  }
  if (arg === 429) {
    return {
      status: "locked",
      retryAfter: typeof local.retryAfter === "number" ? local.retryAfter : 600,
    };
  }
  return {
    status: "failed",
  };
}
async function fn_716c3fba(arg) {
  try {
    let local = await fetch(local_9f3a2b77, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        password: arg,
      }),
    });
    return fn_b0524efc(local.status, await local.json().catch(() => null));
  } catch {
    return {
      status: "failed",
    };
  }
}
function fn_9d601827(arg, arg_2, arg_3) {
  let local = document.createElement(arg);
  local.className = arg_2;
  if (arg_3) {
    local.textContent = arg_3;
  }
  return local;
}
function fn_45bac679(arg, arg_2) {
  return [
    fn_9d601827("h2", "ne-secret-heading", arg),
    fn_9d601827("p", "ne-secret-lead", arg_2),
  ];
}
function fn_3918d3f2(arg) {
  return `${Math.floor(arg / 60)}:${String(arg % 60).padStart(2, "0")}`;
}
function fn_3156d534(arg, arg_2) {
  let local = fn_9d601827("form", "ne-secret-form");
  local.noValidate = true;
  let local_2 = fn_9d601827("div", "ne-secret-field");
  let local_3 = fn_9d601827("input", "ne-secret-input");
  local_3.type = "password";
  local_3.name = "password";
  local_3.placeholder = local_d447cfc5.placeholder;
  local_3.autocomplete = "off";
  local_3.setAttribute("aria-label", local_d447cfc5.placeholder);
  local_3.setAttribute("aria-describedby", "ne-secret-message");
  let local_4 = fn_9d601827("p", "ne-secret-message");
  local_4.id = "ne-secret-message";
  local_4.setAttribute("role", "status");
  local_2.append(local_3);
  let local_5 = fn_9d601827("button", "ne-button ne-secret-submit");
  local_5.type = "submit";
  local_5.dataset.variant = "primary";
  let local_6 = fn_9d601827("span", "", local_d447cfc5.submit);
  let local_7 = fn_9d601827("span", "ne-secret-spinner");
  local_7.setAttribute("aria-hidden", "true");
  local_5.append(local_7, local_6);
  local.append(local_2, local_4, local_5);
  arg.replaceChildren(
    ...fn_45bac679(local_d447cfc5.heading, local_d447cfc5.lead),
    local,
  );
  let local_8;
  let local_9 = (arg) => {
    local_4.textContent = arg;
    local_4.dataset.tone = "error";
    local_3.setAttribute("aria-invalid", "true");
    if (!local_70e2cb1e) {
      local_2.animate(
        [
          {
            transform: "none",
          },
          {
            transform: "translateX(-6px)",
          },
          {
            transform: "translateX(4px)",
          },
          {
            transform: "translateX(-2px)",
          },
          {
            transform: "translateX(2px)",
          },
          {
            transform: "none",
          },
        ],
        {
          duration: 360,
          easing: "ease-out",
        },
      );
    }
  };
  let local_10 = (arg) => {
    local_8ba0983a.value.lockedUntil = arg;
    local_8ba0983a.save();
    local.dataset.state = "locked";
    local_3.disabled = true;
    local_5.disabled = true;
    local_3.value = "";
    local_4.dataset.tone = "locked";
    let local = () => {
      let local = Math.ceil((arg - Date.now()) / 1000);
      if (local <= 0) {
        clearInterval(local_8);
        delete local_8ba0983a.value.lockedUntil;
        local_8ba0983a.save();
        local.dataset.state = "input";
        local_3.disabled = false;
        local_5.disabled = false;
        local_4.textContent = "";
        delete local_4.dataset.tone;
        local_3.focus();
        return;
      }
      local_4.replaceChildren(
        `${local_d447cfc5.locked} `,
        fn_9d601827("b", "ne-secret-timer", fn_3918d3f2(local)),
      );
    };
    local();
    local_8 = setInterval(local, 1000);
  };
  local_3.addEventListener("input", () => {
    if (local.dataset.state === "locked") {
      return;
    }
    local_3.removeAttribute("aria-invalid");
    delete local_4.dataset.tone;
    local_4.textContent = "";
  });
  local.addEventListener("submit", async (arg) => {
    arg.preventDefault();
    let local = local_3.value.trim();
    if (!local) {
      local_9(local_d447cfc5.empty);
      local_3.focus();
      return;
    }
    local.dataset.state = "checking";
    local_5.disabled = true;
    local_3.readOnly = true;
    local_5.setAttribute("aria-label", local_d447cfc5.checking);
    let local_2 = await fn_716c3fba(local);
    local_5.removeAttribute("aria-label");
    local_3.readOnly = false;
    local_5.disabled = false;
    local.dataset.state = "input";
    if (local_2.status === "wrong") {
      local_9(local_d447cfc5.wrong(local_2.attemptsLeft));
      local_3.select();
    } else if (local_2.status === "locked") {
      local_10(Date.now() + local_2.retryAfter * 1000);
    } else if (local_2.status === "failed") {
      local_9(local_d447cfc5.failed);
    } else {
      clearInterval(local_8);
      arg_2(local_2);
    }
  });
  let local_11 = local_8ba0983a.value.lockedUntil;
  if (local_11 && local_11 > Date.now()) {
    local_10(local_11);
  } else {
    requestAnimationFrame(() => local_3.focus());
  }
}
function fn_cfcaada4() {
  let local = fn_9d601827("video", "ne-secret-video");
  local.src = local_5ec909e1;
  local.playsInline = true;
  local.controls = true;
  local.hidden = true;
  local.addEventListener("loadeddata", () => {
    local.hidden = false;
    local.play().catch(() => {});
  });
  local.addEventListener("error", () => local.remove());
  return local;
}
function fn_39c559c1(arg) {
  let local = fn_9d601827("button", "ne-secret-copy");
  local.type = "button";
  let local_2 = (arg) => {
    local.innerHTML = arg ? local_a94ac2ef.check : local_a94ac2ef.copy;
    local.setAttribute(
      "aria-label",
      arg ? local_d447cfc5.copied : local_d447cfc5.copy,
    );
    local.title = arg ? local_d447cfc5.copied : local_d447cfc5.copy;
    local.toggleAttribute("data-copied", arg);
  };
  local_2(false);
  let local_3;
  local.addEventListener("click", async () => {
    await navigator.clipboard.writeText(arg).catch(() => {});
    local_2(true);
    clearTimeout(local_3);
    local_3 = setTimeout(() => local_2(false), 2000);
  });
  return local;
}
function fn_e5256c6b(arg, arg_2, arg_3) {
  let local = fn_9d601827("div", "ne-secret-ticket");
  let local_2 = fn_9d601827("output", "ne-secret-code", arg_2);
  local.append(local_2, fn_39c559c1(arg_2));
  let local_3 = fn_9d601827(
    "button",
    "ne-button ne-secret-done",
    local_d447cfc5.done,
  );
  local_3.type = "button";
  local_3.dataset.variant = "primary";
  local_3.addEventListener("click", arg_3);
  arg.dataset.state = "won";
  arg.replaceChildren(
    fn_cfcaada4(),
    ...fn_45bac679(local_d447cfc5.wonHeading, local_d447cfc5.wonLead),
    local,
    local_3,
  );
}
function fn_e3b573a9(arg, arg_2) {
  let local = fn_9d601827(
    "button",
    "ne-button ne-secret-done",
    local_d447cfc5.close,
  );
  local.type = "button";
  local.addEventListener("click", arg_2);
  arg.dataset.state = "taken";
  arg.replaceChildren(
    ...fn_45bac679(local_d447cfc5.takenHeading, local_d447cfc5.takenLead),
    local,
  );
}
let local_657db3b7;
function fn_b9abc078() {
  if (local_657db3b7) {
    return;
  }
  let local = fn_9d601827("div", "ne-secret");
  local_657db3b7 = fn_452a37f5({
    label: local_d447cfc5.label,
    heading: false,
    content: local,
    onClose: () => (local_657db3b7 = undefined),
  });
  let local_2 = () => local_657db3b7?.close();
  let local_3 = (arg) => {
    if (arg.status === "won") {
      local_8ba0983a.value.promo = arg.promo;
      local_8ba0983a.save();
      fn_e5256c6b(local, arg.promo, local_2);
    } else {
      fn_e3b573a9(local, local_2);
    }
    fn_31ee8fe6();
  };
  if (local_8ba0983a.value.promo) {
    fn_e5256c6b(local, local_8ba0983a.value.promo, local_2);
  } else {
    fn_3156d534(local, local_3);
  }
}
function fn_6feb4ff7() {
  let local = fn_8d30595f();
  if (!local) {
    return;
  }
  let local_2 = [];
  local.addEventListener("click", (arg) => {
    arg.preventDefault();
    let local = Date.now();
    local_2 = [
      ...local_2.filter((arg) => local - arg < local_f06debfc_2),
      local,
    ];
    if (local_2.length < local_f06debfc) {
      let local = local_2.length * 3;
      if (!local_70e2cb1e) {
        local.animate(
          [
            {
              rotate: "0deg",
            },
            {
              rotate: `${-local}deg`,
            },
            {
              rotate: `${local * 0.6}deg`,
            },
            {
              rotate: "0deg",
            },
          ],
          {
            duration: 360,
            easing: "ease-out",
          },
        );
      }
      return;
    }
    local_2 = [];
    fn_b9abc078();
  });
}
function fn_66da2224() {
  let local = Math.max(...local_af47c7d2.map((arg) => arg.length));
  let local_2 = "";
  let local_3 = "";
  document.addEventListener("keydown", (arg) => {
    let local = arg.target;
    if (
      arg.key.length !== 1 ||
      arg.ctrlKey ||
      arg.metaKey ||
      local.isContentEditable ||
      local.closest("input, textarea")
    ) {
      return;
    }
    local_2 = (local_2 + arg.key.toLowerCase()).slice(-local);
    local_3 = (
      local_3 +
      (arg.code.startsWith("Key")
        ? arg.code.slice(3).toLowerCase()
        : "./entry-32.js")
    ).slice(-local);
    if (
      local_af47c7d2.some(
        (arg) => local_2.endsWith(arg) || local_3.endsWith(arg),
      )
    ) {
      local_2 = "";
      local_3 = "";
      fn_b9abc078();
    }
  });
}
fn_6feb4ff7();
fn_66da2224();
