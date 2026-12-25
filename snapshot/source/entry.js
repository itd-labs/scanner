import {
  symbol_012 as imported,
  symbol_022 as imported_2,
  symbol_031 as imported_3,
} from "./shared/acd6c615252e26f5ceb.js";
let local_657db3b7;
let local_657db3b7_2;
let local_9b12006c = false;
let local_657db3b7_3;
let local_657db3b7_4;
let local_9b12006c_2 = false;
function fn_2f30a32b() {
  local_657db3b7_2?.();
  local_657db3b7_2 = null;
  if (local_657db3b7) {
    local_657db3b7.remove();
  }
  local_657db3b7 = null;
  local_657db3b7_4 = null;
}
function fn_bbed39d1() {
  if (!local_657db3b7_3) {
    const local = document.createElement("link");
    local.rel = "stylesheet";
    local.href = "./styles/anniversary-app.css";
    const local_2 = new Promise((arg, arg_2) => {
      local.onload = arg;
      local.onerror = arg_2;
    });
    document.head.appendChild(local);
    local_657db3b7_3 = Promise.all([import("./shared/entry.js"), local_2]).then(
      ([arg]) => arg,
    );
  }
  return local_657db3b7_3;
}
function fn_39a64300() {
  local_9b12006c = false;
  const local = imported.getState();
  const local_2 = document.querySelector(".zNcF > .V4Mk");
  if (
    local_657db3b7 &&
    (!local_657db3b7.isConnected ||
      !local_2 ||
      local_657db3b7_4 !== local.profile?.id ||
      local.status !== "authenticated")
  ) {
    fn_2f30a32b();
  }
  if (
    !local_2 ||
    !local.profile?.id ||
    local.status !== "authenticated" ||
    local_657db3b7 ||
    local_9b12006c_2
  ) {
    return;
  }
  const local_3 = (local_657db3b7 = document.createElement("div"));
  local_657db3b7_4 = local.profile.id;
  local_3.style.display = "contents";
  local_2.before(local_3);
  fn_bbed39d1()
    .then((arg) => {
      if (
        local_657db3b7 === local_3 &&
        local_3.isConnected &&
        imported.getState().profile?.id === local_657db3b7_4
      ) {
        local_657db3b7_2 = arg.mount(local_3, imported, imported_2, imported_3);
      }
    })
    .catch(() => {
      if (local_657db3b7 === local_3) {
        local_9b12006c_2 = true;
        fn_2f30a32b();
      }
    });
}
function fn_796281fe() {
  if (
    local_9b12006c ||
    (local_657db3b7?.isConnected &&
      local_657db3b7_4 === imported.getState().profile?.id &&
      imported.getState().status === "authenticated")
  ) {
    return;
  }
  local_9b12006c = true;
  queueMicrotask(fn_39a64300);
}
const local_8ee815eb = new MutationObserver((arg) => {
  if (local_657db3b7?.isConnected || local_9b12006c) {
    return;
  }
  if (
    local_657db3b7 ||
    arg.some((arg) =>
      [...arg.addedNodes].some(
        (arg) =>
          arg.nodeType === 1 &&
          (arg.classList.contains("c_page") ||
            arg.classList.contains("c_createPostWrapper") ||
            arg.querySelector(".V4Mk")),
      ),
    )
  ) {
    fn_796281fe();
  }
});
local_8ee815eb.observe(document.body, {
  childList: true,
  subtree: true,
});
imported.subscribe(fn_796281fe);
addEventListener("pagehide", fn_2f30a32b);
addEventListener("pageshow", fn_39a64300);
addEventListener(
  "click",
  (arg) => {
    const local = arg.target.closest?.("nav a[data-recap-portal-link]");
    if (
      !local ||
      !local_657db3b7 ||
      !local_657db3b7.isConnected ||
      !local_657db3b7.querySelector(
        "[data-year-recap-banner] button:enabled",
      ) ||
      arg.ctrlKey ||
      arg.metaKey ||
      arg.shiftKey
    ) {
      return;
    }
    arg.preventDefault();
    arg.stopImmediatePropagation();
    local_657db3b7
      .querySelector("[data-year-recap-banner] button:enabled")
      .click();
  },
  true,
);
fn_39a64300();
