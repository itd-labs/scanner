const local_62faa018 =
  location.hostname.includes("twitch") || location.hostname === "localhost"
    ? "twitch"
    : "youtube";
document.documentElement.dataset.neSite = local_62faa018;
function fn_460b1066(arg, arg_2 = "", ...arg_3) {
  let local = document.createElement(arg);
  if (arg_2) {
    local.className = arg_2;
  }
  local.append(...arg_3);
  return local;
}
const local_1c831324 = {
  hint: "Рецензии пишут после входа",
  lead: "Войти через",
  button: "Войти через ИТД",
  out: "Выйти",
  nameless: "Пользователь ИТД",
  likeTitle: "Войдите, чтобы ставить лайки",
  likeBody: "Лайкать рецензии можно только с аккаунтом ИТД.",
};
function fn_6aaf1aa7() {
  let local = fn_460b1066("form", "ne-signin-form");
  local.method = "post";
  local.action = "/auth/itd/start";
  let local_2 = fn_460b1066("input");
  local_2.type = "hidden";
  local_2.name = "return";
  let local_3 = fn_460b1066("span", "ne-itd-logo");
  local_3.ariaHidden = "true";
  let local_4 = fn_460b1066(
    "button",
    "ne-signin-button",
    local_1c831324.lead,
    local_3,
  );
  local_4.setAttribute("aria-label", local_1c831324.button);
  local.append(local_2, local_4);
  local.addEventListener(
    "submit",
    () => (local_2.value = location.pathname + location.search),
  );
  return local;
}
function fn_7717dd8d() {
  let local = /^#itd-(in|error|cancel)$/.exec(location.hash);
  if (!local) {
    return;
  }
  history.replaceState(history.state, "", location.pathname + location.search);
  return local[1];
}
const local_2d228505 = [
  "./assets/novki-banner.webp",
  "./assets/kris-banner.webp",
];
const local_f06debfc = 1000;
const local_3ef5fcce = `/_ne/api/ideas/${encodeURIComponent(decodeURIComponent(location.pathname.split("./site/index.html")[1] ?? "").replace(/^@/, ""))}`;
const local_52592e2d = {
  sent: "Спасибо, прочитаем!",
  had: "Идея уже у нас, спасибо!",
  tooMany: "Идей уже много, передохни часок",
  failed: "Не отправилось, попробуй ещё раз",
  signInFailed: "Войти не вышло, попробуй ещё раз",
};
function fn_e505981c(arg, arg_2, arg_3 = "") {
  return Object.assign(document.createElement(arg), {
    className: arg_2,
    textContent: arg_3,
  });
}
const local_6c49c500 = fn_e505981c("aside", "ne-ideas");
const local_a8346b36 = fn_e505981c("div", "ne-ideas-bubble");
const local_fdac4094 = fn_e505981c("form", "ne-ideas-compose");
const local_cb919a00 = fn_e505981c("button", "ne-ideas-close");
local_cb919a00.type = "button";
local_cb919a00.ariaLabel = "Скрыть";
local_cb919a00.innerHTML =
  '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="m12.71 12 8.15 8.15-.71.71L12 12.71l-8.15 8.15-.71-.71L11.29 12 3.15 3.85l.71-.71L12 11.29l8.15-8.15.71.71L12.71 12z"/></svg>';
const local_cbfa404f = fn_e505981c("textarea", "ne-ideas-field");
local_cbfa404f.placeholder = "Твоя идея";
local_cbfa404f.rows = 3;
local_cbfa404f.maxLength = local_f06debfc;
const local_b9a613f2 = fn_e505981c(
  "button",
  "ne-button ne-ideas-send",
  "Отправить",
);
local_b9a613f2.dataset.variant = "primary";
const local_89c3df76 = fn_e505981c("p", "ne-ideas-note");
local_89c3df76.ariaLive = "polite";
const local_895fa4fe = fn_e505981c("div", "ne-ideas-actions");
local_895fa4fe.append(local_89c3df76, local_b9a613f2);
local_fdac4094.append(local_cbfa404f, local_895fa4fe);
const local_1dd68c95 = fn_e505981c("p", "ne-ideas-done");
const local_30f739e2 = fn_e505981c("div", "ne-ideas-signin");
local_30f739e2.append(fn_6aaf1aa7(), fn_e505981c("p", "ne-ideas-note"));
const local_7f5de850 = fn_e505981c("div", "ne-ideas-slot");
local_a8346b36.append(
  local_cb919a00,
  fn_e505981c(
    "p",
    "ne-ideas-text",
    "Мы пока не придумали, что добавить на этот канал. Есть идея? Пиши сюда",
  ),
  local_7f5de850,
);
const local_14e4c561 = fn_e505981c("button", "ne-ideas-people");
local_14e4c561.type = "button";
local_14e4c561.ariaLabel = "Предложить идею";
for (let local of local_2d228505) {
  local_14e4c561.append(
    Object.assign(new Image(), {
      src: local,
      alt: "",
      draggable: false,
    }),
  );
}
local_6c49c500.append(local_a8346b36, local_14e4c561);
function fn_8044ae50(arg, arg_2 = "") {
  local_7f5de850.replaceChildren(arg);
  (arg.querySelector(".ne-ideas-note") ?? arg).textContent = arg_2;
}
const local_249e5d08 = (arg) => {
  local_6c49c500.dataset.open = String(arg);
  if (arg && local_7f5de850.contains(local_fdac4094)) {
    local_cbfa404f.focus({
      preventScroll: true,
    });
  }
};
local_cb919a00.addEventListener("click", () => local_249e5d08(false));
local_14e4c561.addEventListener("click", () =>
  local_249e5d08(local_6c49c500.dataset.open !== "true"),
);
local_cbfa404f.addEventListener(
  "input",
  () => (local_89c3df76.textContent = ""),
);
local_cbfa404f.addEventListener("keydown", (arg) => {
  if (arg.key === "Enter" && (arg.metaKey || arg.ctrlKey)) {
    local_fdac4094.requestSubmit();
  }
});
local_fdac4094.addEventListener("submit", async (arg) => {
  arg.preventDefault();
  let local = local_cbfa404f.value.trim();
  if (!local || local_b9a613f2.disabled) {
    return;
  }
  local_b9a613f2.disabled = true;
  let local_2 = await fetch(local_3ef5fcce, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      text: local,
    }),
  }).catch(() => {});
  local_b9a613f2.disabled = false;
  let local_3 = local_2?.status;
  if (local_2?.ok) {
    fn_8044ae50(local_1dd68c95, local_52592e2d.sent);
  } else if (local_3 === 409) {
    fn_8044ae50(local_1dd68c95, local_52592e2d.had);
  } else if (local_3 === 401) {
    fn_8044ae50(local_30f739e2);
  } else {
    local_89c3df76.textContent =
      local_3 === 429 ? local_52592e2d.tooMany : local_52592e2d.failed;
  }
});
const local_ce9f9c1f = fn_7717dd8d();
const local_115d3eec = await fetch(local_3ef5fcce)
  .then((arg) => arg.json())
  .catch(() => ({}));
if (local_115d3eec.sent) {
  fn_8044ae50(local_1dd68c95, local_52592e2d.had);
} else if (local_115d3eec.me && !local_115d3eec.me.signedIn) {
  fn_8044ae50(
    local_30f739e2,
    local_ce9f9c1f === "error" ? local_52592e2d.signInFailed : "",
  );
} else {
  fn_8044ae50(local_fdac4094);
}
local_6c49c500.dataset.open = String(
  innerWidth > 700 || local_ce9f9c1f !== undefined,
);
document.body.append(local_6c49c500);
if (local_ce9f9c1f === "in") {
  local_249e5d08(true);
}
