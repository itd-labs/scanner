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
function fn_31ee8fe6() {
  window.dispatchEvent(new CustomEvent("ne:yatz"));
}
const local_371d5306 = "./assets/maid.jpg";
const local_f06debfc = 2000;
const local_383fb357 = "Проиграл";
function fn_68fc8b70() {
  let local = document.createElement("img");
  local.className = "ne-maid";
  local.src = local_371d5306;
  local.alt = "Денис в костюме горничной";
  let { element: local_2 } = fn_452a37f5({
    label: local_383fb357,
    content: local,
    size: "plain",
    onClose: fn_31ee8fe6,
  });
  local_2.classList.add("ne-maid-dialog");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }
  local.animate(
    [
      {
        transform: "scale(0.3) rotate(-14deg)",
        opacity: 0,
      },
      {
        transform: "scale(1.06) rotate(-1deg)",
        opacity: 1,
        offset: 0.6,
      },
      {
        transform: "scale(1) rotate(-3deg)",
      },
    ],
    {
      duration: 520,
      easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
      fill: "backwards",
    },
  );
}
const local_a1e12a9e = new Image();
local_a1e12a9e.src = local_371d5306;
local_a1e12a9e
  .decode()
  .catch(() => {})
  .then(() => setTimeout(fn_68fc8b70, local_f06debfc));
