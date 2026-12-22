let local_657db3b7;
let local_657db3b7_2;
function fn_02908f21(arg) {
  if (!local_657db3b7) {
    local_657db3b7 = document.createElement("div");
    local_657db3b7.className = "ne-snackbar";
    local_657db3b7.setAttribute("role", "status");
    document.body.append(local_657db3b7);
  }
  local_657db3b7.textContent = arg;
  requestAnimationFrame(() => local_657db3b7?.setAttribute("data-open", ""));
  clearTimeout(local_657db3b7_2);
  local_657db3b7_2 = setTimeout(
    () => local_657db3b7?.removeAttribute("data-open"),
    4000,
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
function fn_31ee8fe6() {
  window.dispatchEvent(new CustomEvent("ne:yatz"));
}
const local_57c2566b = new Set([
  "Escape",
  "Shift",
  "Control",
  "Alt",
  "Meta",
  "CapsLock",
]);
const local_e5c95ba5 = (arg) => !local_57c2566b.has(arg);
function fn_9c72c1f8(arg, arg_2 = () => false) {
  let local = new AbortController();
  let { signal: local_2 } = local;
  let local_3 = (arg) => {
    local.abort();
    arg(arg);
  };
  document.addEventListener(
    "click",
    (arg) => {
      if (!arg.isTrusted || arg_2(arg)) {
        return;
      }
      arg.preventDefault();
      arg.stopPropagation();
      local_3(arg);
    },
    {
      capture: true,
      signal: local_2,
    },
  );
  addEventListener(
    "keydown",
    (arg) =>
      arg.isTrusted && local_e5c95ba5(arg.key) && !arg_2(arg) && local_3(),
    {
      capture: true,
      signal: local_2,
    },
  );
  addEventListener(
    "blur",
    () =>
      setTimeout(
        () =>
          document.activeElement?.matches("iframe") &&
          !local_2.aborted &&
          local_3(),
      ),
    {
      signal: local_2,
    },
  );
}
const local_330dbf0c = {
  close:
    '<svg width="24" height="24" viewBox="0 0 24 24"><path fill="#fff" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>',
  play: '<svg width="36" height="36" viewBox="0 0 36 36"><path fill="#fff" d="M 17 8.6 L 10.89 4.99 C 9.39 4.11 7.5 5.19 7.5 6.93 C 7.5 6.93 7.5 6.93 7.5 6.93 L 7.5 29.06 C 7.5 30.8 9.39 31.88 10.89 31 C 10.89 31 10.89 31 10.89 31 L 17 27.4 C 17 27.4 17 27.4 17 27.4 C 17 27.4 17 27.4 17 27.4 L 17 8.6 C 17 8.6 17 8.6 17 8.6 C 17 8.6 17 8.6 17 8.6 Z M 17 8.6 L 17 8.6 C 17 8.6 17 8.6 17 8.6 C 17 8.6 17 8.6 17 8.6 V 27.4 C 17 27.4 17 27.4 17 27.4 C 17 27.4 17 27.4 17 27.4 L 33 18 C 33 18 33 18 33 18 C 33 18 33 18 33 18 V 18 L 17 8.6 C 17 8.6 17 8.6 17 8.6 C 17 8.6 17 8.6 17 8.6 Z"/></svg>',
  pause:
    '<svg width="36" height="36" viewBox="0 0 36 36"><path fill="#fff" d="M 12.75 4.5 L 9.75 4.5 C 9.15 4.5 8.58 4.73 8.15 5.15 C 7.73 5.58 7.5 6.15 7.5 6.75 L 7.5 29.25 C 7.5 29.84 7.73 30.41 8.15 30.84 C 8.58 31.26 9.15 31.5 9.75 31.5 L 12.75 31.5 C 13.34 31.5 13.91 31.26 14.34 30.84 C 14.76 30.41 15 29.84 15 29.25 L 15 6.75 C 15 6.15 14.76 5.58 14.34 5.15 C 13.91 4.73 13.34 4.5 12.75 4.5 Z M 26.25 4.5 L 23.25 4.5 C 22.65 4.5 22.08 4.73 21.65 5.15 C 21.23 5.58 21 6.15 21 6.75 V 29.25 C 21 29.84 21.23 30.41 21.65 30.84 C 22.08 31.26 22.65 31.5 23.25 31.5 L 26.25 31.5 C 26.84 31.5 27.41 31.26 27.84 30.84 C 28.26 30.41 28.5 29.84 28.5 29.25 V 6.75 L 28.5 6.75 C 28.5 6.15 28.26 5.58 27.84 5.15 C 27.41 4.73 26.84 4.5 26.25 4.5 Z"/></svg>',
  muted:
    '<svg width="24" height="24" viewBox="0 0 24 24"><path fill="#fff" d="M11.60 2.08L11.48 2.14L3.91 6.68C3.02 7.21 2.28 7.97 1.77 8.87C1.26 9.77 1.00 10.79 1 11.83V12.16L1.01 12.56C1.07 13.52 1.37 14.46 1.87 15.29C2.38 16.12 3.08 16.81 3.91 17.31L11.48 21.85C11.63 21.94 11.80 21.99 11.98 21.99C12.16 22.00 12.33 21.95 12.49 21.87C12.64 21.78 12.77 21.65 12.86 21.50C12.95 21.35 13 21.17 13 21V3C12.99 2.83 12.95 2.67 12.87 2.52C12.80 2.37 12.68 2.25 12.54 2.16C12.41 2.07 12.25 2.01 12.08 2.00C11.92 1.98 11.75 2.01 11.60 2.08ZM4.94 8.4V8.40L11 4.76V19.23L4.94 15.6C4.38 15.26 3.92 14.80 3.58 14.25C3.24 13.70 3.05 13.07 3.00 12.43L3 12.17V11.83C2.99 11.14 3.17 10.46 3.51 9.86C3.85 9.25 4.34 8.75 4.94 8.4ZM21.29 8.29L19 10.58L16.70 8.29L16.63 8.22C16.43 8.07 16.19 7.99 15.95 8.00C15.70 8.01 15.47 8.12 15.29 8.29C15.12 8.47 15.01 8.70 15.00 8.95C14.99 9.19 15.07 9.43 15.22 9.63L15.29 9.70L17.58 12L15.29 14.29C15.19 14.38 15.12 14.49 15.06 14.61C15.01 14.73 14.98 14.87 14.98 15.00C14.98 15.13 15.01 15.26 15.06 15.39C15.11 15.51 15.18 15.62 15.28 15.71C15.37 15.81 15.48 15.88 15.60 15.93C15.73 15.98 15.86 16.01 15.99 16.01C16.12 16.01 16.26 15.98 16.38 15.93C16.50 15.87 16.61 15.80 16.70 15.70L19 13.41L21.29 15.70L21.36 15.77C21.56 15.93 21.80 16.01 22.05 15.99C22.29 15.98 22.53 15.88 22.70 15.70C22.88 15.53 22.98 15.29 22.99 15.05C23.00 14.80 22.93 14.56 22.77 14.36L22.70 14.29L20.41 12L22.70 9.70C22.80 9.61 22.87 9.50 22.93 9.38C22.98 9.26 23.01 9.12 23.01 8.99C23.01 8.86 22.98 8.73 22.93 8.60C22.88 8.48 22.81 8.37 22.71 8.28C22.62 8.18 22.51 8.11 22.39 8.06C22.26 8.01 22.13 7.98 22.00 7.98C21.87 7.98 21.73 8.01 21.61 8.06C21.49 8.12 21.38 8.19 21.29 8.29Z"/></svg>',
  expand:
    '<svg width="24" height="24" viewBox="0 0 48 48"><path fill="#fff" d="M38 38H10V10h14V6H10c-2.21 0-4 1.79-4 4v28c0 2.21 1.79 4 4 4h28c2.21 0 4-1.79 4-4V24h-4v14zM28 6v4h7.17L15.51 29.66l2.83 2.83L38 12.83V20h4V6H28z"/></svg>',
};
const local_f06debfc = 2800;
const local_f06debfc_2 = 5;
const local_f06debfc_3 = 0.05;
const local_f06debfc_4 = 40;
const local_485ebcb3 = [
  "play",
  "pause",
  "timeupdate",
  "seeked",
  "volumechange",
  "loadedmetadata",
  "ended",
];
const local_02f1038d = (arg) =>
  `${Math.floor((arg || 0) / 60)}:${String(Math.floor((arg || 0) % 60)).padStart(2, "0")}`;
const local_825f2587 = (arg) => Math.min(1, Math.max(0, arg));
function fn_d485015d() {
  let local = document.querySelector("ytd-watch-flexy #movie_player");
  if (!local) {
    return null;
  }
  let local_2 = (arg) => local.querySelector(arg);
  let local_3 = local_2(".ytp-play-button");
  let local_4 = local_2(".ytp-volume-area");
  let local_5 = local_2(".ytp-volume-panel");
  let local_6 = local_2(".ytp-volume-icon");
  let local_7 = local_2(".ytp-volume-slider-handle");
  let local_8 = local_2(".ytp-progress-bar-container");
  let local_9 = local_2(".ytp-play-progress");
  let local_10 = local_2(".ytp-load-progress");
  let local_11 = local_2(".ytp-hover-progress");
  let local_12 = local_2(".ytp-scrubber-container");
  let local_13 = local_2(".ytp-time-current");
  let local_14 = local_2(".ytp-time-duration");
  if (!local_3 || !local_8 || !local_13 || !local_14) {
    return null;
  }
  let local_15 = {
    current: local_13.textContent,
    total: local_14.textContent,
    play: local_3.innerHTML,
    volume: local_6?.innerHTML ?? "",
  };
  let local_16 = document.createElement("div");
  local_16.className = "ne-watch-stage";
  let local_17 = document.createElement("div");
  local_17.className = "ne-watch-bezel";
  let local_18 = document.createElement("button");
  local_18.type = "button";
  local_18.className = "ne-watch-unmute";
  local_18.hidden = true;
  local_18.innerHTML = `${local_330dbf0c.muted}<span>Включить звук</span>`;
  let local_19 = document.createElement("button");
  local_19.type = "button";
  local_19.className = "ne-watch-close";
  local_19.innerHTML = local_330dbf0c.close;
  let local_20 = new AbortController();
  let { signal: local_21 } = local_20;
  let local_22;
  let local_23;
  let local_24 = false;
  let local_25;
  let local_26 = 0;
  let local_27 = () => {
    local.removeAttribute("data-ne-idle");
    clearTimeout(local_25);
    local_25 = setTimeout(
      () =>
        local_22 &&
        !local_22.paused &&
        !local.querySelector("[data-ne-drag]") &&
        local.setAttribute("data-ne-idle", ""),
      local_f06debfc,
    );
  };
  let local_28 = (arg, arg_2) => {
    if (arg && arg.getAttribute("data-ne-icon") !== arg_2) {
      arg.setAttribute("data-ne-icon", arg_2);
      arg.innerHTML = arg_2;
    }
  };
  let local_29 = () => {
    if (!local_22) {
      return;
    }
    local_28(local_3, local_22.paused ? local_15.play : local_330dbf0c.pause);
    let local = local_22.muted ? 0 : local_22.volume;
    local_28(local_6, local ? local_15.volume : local_330dbf0c.muted);
    if (local_7) {
      local_7.style.left = `${local * local_f06debfc_4}px`;
    }
    if (local) {
      local_18.hidden = true;
    }
    if (local_24) {
      return;
    }
    let local_2 = local_22.duration
      ? local_825f2587(local_22.currentTime / local_22.duration)
      : 0;
    if (local_9) {
      local_9.style.transform = `scaleX(${local_2})`;
    }
    if (local_12) {
      local_12.style.transform = `translateX(${local_2 * local_8.clientWidth}px)`;
    }
    let local_3 = local_02f1038d(local_22.currentTime);
    if (local_13.textContent !== local_3) {
      local_13.textContent = local_3;
    }
    let local_4 = local_02f1038d(local_22.duration);
    if (local_14.textContent !== local_4) {
      local_14.textContent = local_4;
    }
  };
  let local_30 = () => {
    local_29();
    local_26 =
      local_22 && !local_22.paused ? requestAnimationFrame(local_30) : 0;
  };
  let local_31 = () => {
    if (!local_22) {
      return;
    }
    let { paused: local } = local_22;
    if (local) {
      local_22.play().catch(() => {});
    } else {
      local_22.pause();
    }
    local_17.innerHTML = local ? local_15.play : local_330dbf0c.pause;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      local_17.animate(
        [
          {
            opacity: 0.9,
            scale: 0.8,
          },
          {
            opacity: 0,
            scale: 1.4,
          },
        ],
        {
          duration: 420,
          easing: "ease-out",
        },
      );
    }
  };
  let local_32 = (arg) => {
    if (!local_22) {
      return;
    }
    local_22.volume = local_825f2587(arg);
    local_22.muted = local_22.volume === 0;
    local_29();
  };
  let local_33 = () => {
    if (!local_22) {
      return;
    }
    local_22.muted = !local_22.muted;
    if (!local_22.muted && !local_22.volume) {
      local_22.volume = 1;
    }
    local_29();
  };
  let local_34 = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (local.requestFullscreen) {
      local.requestFullscreen().catch(() => {});
    } else {
      local_16.querySelector("video")?.webkitEnterFullscreen?.();
    }
  };
  let local_35 = (arg, arg_2, arg_3) => {
    arg.addEventListener(
      "pointerdown",
      (arg) => {
        if (local_24 && arg === local_8) {
          return;
        }
        arg.preventDefault();
        arg.setPointerCapture(arg.pointerId);
        arg_2.setAttribute("data-ne-drag", "");
        arg_3(arg);
      },
      {
        signal: local_21,
      },
    );
    arg.addEventListener(
      "pointermove",
      (arg) => arg.hasPointerCapture(arg.pointerId) && arg_3(arg),
      {
        signal: local_21,
      },
    );
    for (let local of ["pointerup", "pointercancel"]) {
      arg.addEventListener(
        local,
        () => {
          arg_2.removeAttribute("data-ne-drag");
          return local_27();
        },
        {
          signal: local_21,
        },
      );
    }
  };
  let local_36 = (arg, arg_2) =>
    local_825f2587(
      (arg.clientX - arg_2.getBoundingClientRect().left) / arg_2.clientWidth,
    );
  local.setAttribute("data-ne-watch", "");
  local.prepend(local_16);
  local.append(local_17, local_18);
  local.classList.remove("unstarted-mode", "ytp-autohide");
  local_35(local_8, local_8, (arg) => {
    if (!local_22) {
      return;
    }
    local_22.currentTime = local_36(arg, local_8) * (local_22.duration || 0);
    local_29();
  });
  local_8.addEventListener(
    "pointermove",
    (arg) => {
      if (local_11 && !local_24) {
        Object.assign(local_11.style, {
          left: "0px",
          width: "100%",
          transform: `scaleX(${local_36(arg, local_8)})`,
        });
      }
    },
    {
      signal: local_21,
    },
  );
  local_8.addEventListener(
    "pointerleave",
    () => local_11 && (local_11.style.transform = "scaleX(0)"),
    {
      signal: local_21,
    },
  );
  if (local_10) {
    local_10.style.transform = "scaleX(1)";
  }
  if (local_5 && local_4) {
    local_35(local_5, local_4, (arg) =>
      local_32(
        (arg.clientX - local_5.getBoundingClientRect().left - 6) /
          local_f06debfc_4,
      ),
    );
  }
  local_3.addEventListener("click", local_31, {
    signal: local_21,
  });
  local_6?.addEventListener("click", local_33, {
    signal: local_21,
  });
  local_18.addEventListener("click", () => local_22?.muted && local_33(), {
    signal: local_21,
  });
  local_2(".ytp-fullscreen-button")?.addEventListener("click", local_34, {
    signal: local_21,
  });
  let local_37 = false;
  local.addEventListener(
    "pointerdown",
    () => {
      local_37 = local.hasAttribute("data-ne-idle");
      return local_27();
    },
    {
      capture: true,
      signal: local_21,
    },
  );
  local_16.addEventListener(
    "click",
    (arg) => {
      if (local_24 || (arg.pointerType === "touch" && local_37)) {
        return;
      }
      local_31();
    },
    {
      signal: local_21,
    },
  );
  local_16.addEventListener("dblclick", () => !local_24 && local_34(), {
    signal: local_21,
  });
  local.addEventListener("pointermove", local_27, {
    signal: local_21,
  });
  local.addEventListener(
    "pointerleave",
    (arg) =>
      arg.pointerType === "mouse" &&
      local_22 &&
      !local_22.paused &&
      local.setAttribute("data-ne-idle", ""),
    {
      signal: local_21,
    },
  );
  let local_38 = {
    Space: local_31,
    KeyK: local_31,
    ArrowLeft: () =>
      local_22 &&
      (local_22.currentTime = Math.max(
        0,
        local_22.currentTime - local_f06debfc_2,
      )),
    ArrowRight: () =>
      local_22 &&
      (local_22.currentTime = Math.min(
        local_22.duration,
        local_22.currentTime + local_f06debfc_2,
      )),
    ArrowUp: () =>
      local_22 &&
      local_32((local_22.muted ? 0 : local_22.volume) + local_f06debfc_3),
    ArrowDown: () =>
      local_22 &&
      local_32((local_22.muted ? 0 : local_22.volume) - local_f06debfc_3),
    KeyM: local_33,
    KeyF: local_34,
  };
  document.addEventListener(
    "keydown",
    (arg) => {
      let local = local_38[arg.code];
      let local_2 = arg.target;
      if (
        !local ||
        !local_22 ||
        arg.ctrlKey ||
        arg.metaKey ||
        arg.altKey ||
        local_2.isContentEditable ||
        local_2.closest("input, textarea")
      ) {
        return;
      }
      arg.preventDefault();
      if (arg.repeat && !arg.code.startsWith("Arrow")) {
        return;
      }
      local();
      local_27();
    },
    {
      signal: local_21,
    },
  );
  document.addEventListener(
    "keyup",
    (arg) =>
      arg.code === "Space" &&
      local.contains(arg.target) &&
      arg.preventDefault(),
    {
      signal: local_21,
    },
  );
  addEventListener("resize", local_29, {
    signal: local_21,
  });
  return {
    root: local,
    stage: local_16,
    toggle: local_31,
    wake: local_27,
    load(arg) {
      local_23?.abort();
      local_23 = new AbortController();
      local_22?.pause();
      local_22 = arg;
      for (let local of local_485ebcb3) {
        arg.addEventListener(local, local_29, {
          signal: local_23.signal,
        });
      }
      for (let local of ["play", "pause", "ended"]) {
        arg.addEventListener(
          local,
          () => {
            local.classList.toggle("playing-mode", !arg.paused);
            local.classList.toggle("paused-mode", arg.paused);
            local_27();
            if (!local_26) {
              local_30();
            }
          },
          {
            signal: local_23.signal,
          },
        );
      }
      local_29();
      local_27();
    },
    async autoplay() {
      if (!local_22) {
        return;
      }
      let local = navigator.getAutoplayPolicy?.("mediaelement");
      let local_2 = local
        ? local !== "allowed"
        : !navigator.userActivation?.hasBeenActive;
      local_22.muted = local_2;
      local_18.hidden = !local_2;
      local_29();
      if (local_2) {
        let local = local_22;
        fn_9c72c1f8(
          () => {
            local.muted = false;
            if (!local.volume) {
              local.volume = 1;
            }
            local_29();
            local.play().catch(() => {});
          },
          () => !local.muted,
        );
      }
      await local_22.play().catch(() => {});
    },
    takeOver(arg) {
      local_24 = arg;
      local_29();
    },
    onClose(arg) {
      local.append(local_19);
      local_19.addEventListener(
        "click",
        (arg) => {
          arg.stopPropagation();
          return arg();
        },
        {
          signal: local_21,
        },
      );
      document.addEventListener(
        "keydown",
        (arg) => {
          if (arg.code === "Escape" && !document.fullscreenElement) {
            arg();
          }
        },
        {
          signal: local_21,
        },
      );
    },
    close() {
      local_20.abort();
      local_19.remove();
      local_23?.abort();
      clearTimeout(local_25);
      cancelAnimationFrame(local_26);
      local_22?.pause();
      local_22 = undefined;
      local_16.remove();
      local_17.remove();
      local_18.remove();
      for (let local of ["data-ne-watch", "data-ne-idle"]) {
        local.removeAttribute(local);
      }
      local.classList.remove("playing-mode");
      local.classList.add("paused-mode", "unstarted-mode");
      for (let [local, local_2] of [
        [local_3, local_15.play],
        [local_6, local_15.volume],
      ]) {
        if (!local) {
          continue;
        }
        local.innerHTML = local_2;
        local.removeAttribute("data-ne-icon");
      }
      local_13.textContent = local_15.current;
      local_14.textContent = local_15.total;
      if (local_9) {
        local_9.style.transform = "scaleX(0)";
      }
      if (local_12) {
        local_12.style.transform = "translateX(0px)";
      }
    },
  };
}
const local_253ca850 = ["KeyN", "KeyB", "KeyV"];
const local_013a36b9 = [..."123456789"]
  .map((arg) => `Digit${arg}`)
  .concat([..."QWERTYUIOPZXCGH"].map((arg) => `Key${arg}`));
const local_9a08a018 = (arg, arg_2) =>
  (
    (arg < arg_2 ? local_013a36b9[arg] : local_253ca850[arg - arg_2]) ?? ""
  ).replace(/Digit|Key/, "");
function fn_d234be5f(arg, arg_2) {
  let local = local_253ca850.indexOf(arg);
  if (local >= 0) {
    return arg_2 + local;
  }
  let local_2 = local_013a36b9.indexOf(arg.replace("Numpad", "Digit"));
  if (local_2 < arg_2) {
    return local_2;
  }
  return -1;
}
const local_f06debfc_5 = 4.6;
const local_4b2a5a4b = [0, 2, 3, 5, 7, 8, 10];
const local_499969ca = [
  "A",
  "A#",
  "B",
  "C",
  "C#",
  "D",
  "D#",
  "E",
  "F",
  "F#",
  "G",
  "G#",
];
const local_f06debfc_6 = 14;
const local_45859bed = (arg) =>
  local_4b2a5a4b[arg % local_4b2a5a4b.length] +
  12 * Math.floor(arg / local_4b2a5a4b.length);
const local_52ee58e9 = (arg) =>
  `${local_499969ca[local_45859bed(arg) % 12]}${arg >= local_4b2a5a4b.length ? "′" : ""}`;
const local_57396dc2 = ({ tone: arg }, arg_2) => {
  if (arg) {
    return 2 ** ((arg.root + local_45859bed(arg_2) - arg.recorded) / 12);
  }
  return 1;
};
function fn_c9400424(arg) {
  let local = arg.getChannelData(0).findIndex((arg) => Math.abs(arg) > 0.01);
  return Math.max(0, local / arg.sampleRate - 0.001);
}
async function fn_e2f608bd(arg) {
  let local = await fetch(`/events/dynasty-pads/samples/${arg}`);
  if (!local.ok) {
    throw Error(`${arg}: HTTP ${local.status}`);
  }
  return new OfflineAudioContext(2, 1, 44100).decodeAudioData(
    await local.arrayBuffer(),
  );
}
const local_95e0b392 = (arg) => typeof arg === "object" && arg !== null;
const local_d10318f6 = (arg, arg_2) => {
  if (typeof arg === "number") {
    return arg;
  }
  return arg_2;
};
async function fn_21599627() {
  let local = await fetch("./assets/kit.json");
  if (!local.ok) {
    throw Error(`kit.json: HTTP ${local.status}`);
  }
  let local_2 = await local.json();
  if (
    !local_95e0b392(local_2) ||
    typeof local_2.bpm !== "number" ||
    !(local_2.bpm > 0) ||
    !Array.isArray(local_2.pads)
  ) {
    throw Error("kit.json: want { bpm, pads }");
  }
  let local_3 = (
    await Promise.all(
      local_2.pads.slice(0, 24).map(async (arg) => {
        if (!local_95e0b392(arg) || typeof arg.file !== "string") {
          return;
        }
        try {
          let local = await fn_e2f608bd(arg.file);
          let { midi: local_2, root: local_3 } = arg;
          return {
            name: typeof arg.name === "string" ? arg.name : "",
            buffer: local,
            lead: fn_c9400424(local),
            gain: local_d10318f6(arg.gain, 0.7),
            choke: local_d10318f6(arg.choke, 0),
            tone:
              typeof local_2 === "number" && typeof local_3 === "number"
                ? {
                    recorded: local_2,
                    root: local_3,
                  }
                : undefined,
            length: local_d10318f6(arg.length, undefined),
          };
        } catch (error) {
          console.warn(String(error));
          return;
        }
      }),
    )
  ).filter((arg) => arg !== undefined);
  if (!local_3.length) {
    throw Error("kit.json: no playable pads");
  }
  let local_4 =
    typeof local_2.click === "string"
      ? await fn_e2f608bd(local_2.click).catch(() => {})
      : undefined;
  return {
    bpm: local_2.bpm,
    pads: local_3,
    click: local_4,
  };
}
function fn_ef1123be(arg) {
  return () => {
    arg = (arg * 1664525 + 1013904223) >>> 0;
    return arg / 4294967296;
  };
}
function fn_949343ee(arg, arg_2, arg_3) {
  let local = arg_3[0] - arg_2[0];
  let local_2 = arg_3[1] - arg_2[1];
  let local_3 =
    (arg_3[0] ** 2 - arg_2[0] ** 2 + arg_3[1] ** 2 - arg_2[1] ** 2) / 2;
  let local_4 = ([arg, arg_2]) => arg * local + arg_2 * local_2 - local_3;
  let local_5 = [];
  arg.forEach((arg, arg_2) => {
    let local = arg[(arg_2 + 1) % arg.length];
    let local_2 = local_4(arg);
    let local_3 = local_4(local);
    if (local_2 <= 0) {
      local_5.push(arg);
    }
    if (local_2 < 0 !== local_3 < 0) {
      let local = local_2 / (local_2 - local_3);
      local_5.push([
        arg[0] + (local[0] - arg[0]) * local,
        arg[1] + (local[1] - arg[1]) * local,
      ]);
    }
  });
  return local_5;
}
function fn_0c31fb09(arg, arg_2) {
  let local = 1;
  let local_2 = Infinity;
  for (let local = 1; local <= arg; local++) {
    let local = Math.ceil(arg / local);
    let local_2 = arg_2 / local / (1 / local);
    let local_3 =
      Math.abs(Math.log(local_2 / 1.25)) + (local * local - arg) * 0.06;
    if (local_3 < local_2) {
      [local, local_2] = [local, local_3];
    }
  }
  return local;
}
function fn_efc4463b(arg, arg_2) {
  let local = fn_ef1123be(arg * 7 + 3);
  let local_2 = fn_0c31fb09(arg, arg_2);
  let local_3 = Math.ceil(arg / local_2);
  let local_4 = [];
  for (let local = 0; local < local_3; local++) {
    let local = Math.min(local_2, arg - local * local_2);
    for (let local = 0; local < local; local++) {
      local_4.push([
        ((local + 0.5 + (local() - 0.5) * 0.27 * 2) / local) * arg_2,
        (local + 0.5 + (local() - 0.5) * 0.27 * 2) / local_3,
      ]);
    }
  }
  return local_4.map((arg) => {
    let local = [
      [0, 0],
      [arg_2, 0],
      [arg_2, 1],
      [0, 1],
    ];
    for (let local of local_4) {
      if (local !== arg) {
        local = fn_949343ee(local, arg, local);
      }
    }
    let local_2 = [
      local.reduce((arg, arg_2) => arg + arg_2[0], 0) / local.length,
      local.reduce((arg, arg_2) => arg + arg_2[1], 0) / local.length,
    ];
    return {
      polygon: local,
      center: local_2,
    };
  });
}
function fn_5c97fe7e(arg, arg_2, arg_3) {
  let local = false;
  arg.forEach(([arg, arg_2], arg_3) => {
    let [local, local_2] = arg[(arg_3 + 1) % arg.length];
    if (
      arg_2 > arg_3 !== local_2 > arg_3 &&
      arg_2 < ((local - arg) * (arg_3 - arg_2)) / (local_2 - arg_2) + arg
    ) {
      local = !local;
    }
  });
  return local;
}
const local_f06debfc_7 = 0.42;
const local_f06debfc_8 = 0.5;
const local_f06debfc_9 = 0.55;
const local_f06debfc_10 = 0.42;
const local_f06debfc_11 = 0.6;
const local_f06debfc_12 = 2.5;
const local_f06debfc_13 = 1.06;
const local_a77f3bc3 = "Roboto, Arial, sans-serif";
const local_9f060d4f = ["ЯМА", "ЗАЕЛО", "ПОД ВОДУ"];
const local_15213d5c = [0.57, 0.46];
const local_825f2587_2 = (arg) => Math.min(1, Math.max(0, arg));
const local_3fc034fa = (arg) => 1 - (1 - local_825f2587_2(arg)) ** 3;
const local_5f4ff070 = (arg) => {
  if (arg < 0.5) {
    return 4 * arg ** 3;
  }
  return 1 - (2 - 2 * arg) ** 3 / 2;
};
const local_073025e7 = (arg) => {
  if (arg >= 1) {
    return 1;
  }
  return 1 - Math.exp(-6.5 * arg) * Math.cos(9 * arg);
};
function fn_e2363f67(arg, arg_2, arg_3, arg_4) {
  let local = document.createElement("canvas");
  local.className = "ne-pads-board";
  let local_2 = local.getContext("2d");
  let local_3 = arg.pads.length + local_9f060d4f.length;
  let local_4 = 1;
  let local_5 = 1;
  let local_6 = 1;
  let local_7 = 1;
  let local_8 = [];
  let local_9 = [];
  let local_10 = {
    name: "clip",
    since: performance.now(),
  };
  let local_11;
  let local_12 = Array.from(
    {
      length: local_3,
    },
    (arg, arg_2) => {
      if (arg_2 < arg_3.pit) {
        return `hsl(${(350 + (arg_2 * 360) / arg_3.pit) % 360} 85% 68%)`;
      }
      return "#fff";
    },
  );
  let local_13 = Array(local_3).fill(-Infinity);
  let local_14 = Array(local_3).fill(0);
  let local_15 = Array(local_3).fill(0);
  let local_16 = 0;
  let local_17 = 0;
  let local_18;
  let local_19 = ([arg, arg_2]) =>
    Math.hypot(
      arg - local_15213d5c[0] * local_4,
      arg_2 - local_15213d5c[1] * local_6,
    ) / Math.hypot(local_4, local_6);
  let local_20 = () => {
    local_8 = fn_efc4463b(local_3, local_4 / local_6).map(
      ({ polygon: arg, center: arg_2 }) => ({
        polygon: arg.map(([arg, arg_2]) => [arg * local_6, arg_2 * local_6]),
        center: [arg_2[0] * local_6, arg_2[1] * local_6],
      }),
    );
  };
  let local_21 = (
    arg,
    arg_2,
    arg_3 = 1,
    arg_4 = 0,
    arg_5 = 0,
    arg_6 = [local_4 / 2, arg_2 / 2],
  ) => {
    let local = Math.max(local_4 / arg.width, arg_2 / arg.height) * arg_3;
    let local_2 =
      arg_6[0] +
      (local_4 / 2 - arg_6[0]) * arg_3 -
      (arg.width * local) / 2 +
      arg_4;
    let local_3 =
      arg_6[1] +
      (arg_2 / 2 - arg_6[1]) * arg_3 -
      (arg.height * local) / 2 +
      arg_5;
    local_2.drawImage(
      arg,
      local_2,
      local_3,
      arg.width * local,
      arg.height * local,
    );
  };
  let local_22 = (arg) => {
    local_2.beginPath();
    arg.forEach(([arg, arg_2], arg_3) => {
      if (arg_3) {
        return local_2.lineTo(arg, arg_2);
      }
      return local_2.moveTo(arg, arg_2);
    });
    local_2.closePath();
  };
  let local_23 = (arg, arg_2) => {
    let local = arg.map(([arg, arg_2], arg_3) => {
      let [local, local_2] = arg[(arg_3 + 1) % arg.length];
      let local_3 = Math.hypot(local - arg, local_2 - arg_2) || 1;
      return {
        x: arg - ((local_2 - arg_2) / local_3) * arg_2,
        y: arg_2 + ((local - arg) / local_3) * arg_2,
        dx: local - arg,
        dy: local_2 - arg_2,
      };
    });
    return local.map((arg, arg_2) => {
      let local = local.at(arg_2 - 1);
      let local_2 = local.dx * arg.dy - local.dy * arg.dx;
      if (Math.abs(local_2) < 0.000001) {
        return [arg.x, arg.y];
      }
      let local_3 =
        ((arg.x - local.x) * arg.dy - (arg.y - local.y) * arg.dx) / local_2;
      return [local.x + local.dx * local_3, local.y + local.dy * local_3];
    });
  };
  let local_24 = (
    arg,
    { polygon: arg_2, center: arg_3 },
    arg_4,
    arg_5,
    arg_6,
  ) => {
    let local = arg_2.map(([arg]) => arg);
    let local_2 = arg_2.map(([, arg]) => arg);
    let local_3 = [
      (Math.min(...local) + Math.max(...local)) / 2,
      (Math.min(...local_2) + Math.max(...local_2)) / 2,
    ];
    let local_4 =
      Math.max(
        (Math.max(...local) - Math.min(...local)) / arg.width,
        (Math.max(...local_2) - Math.min(...local_2)) / arg.height,
      ) *
      1.1 *
      arg_4;
    let local_5 = arg_3[0] + (local_3[0] - arg_3[0]) * arg_4 + arg_5;
    let local_6 = arg_3[1] + (local_3[1] - arg_3[1]) * arg_4 + arg_6;
    local_2.drawImage(
      arg,
      local_5 - (arg.width * local_4) / 2,
      local_6 - (arg.height * local_4) / 2,
      arg.width * local_4,
      arg.height * local_4,
    );
  };
  let local_25 = (arg) => {
    let local = Math.floor(arg / local_f06debfc_7) % arg_2.length;
    let local_2 = (arg % local_f06debfc_7) / local_f06debfc_7;
    local_21(arg_2[local].full, local_5, arg_4 ? 1 : 1.02 + local_2 * 0.05);
  };
  let local_26 = (arg, arg_2) => [
    Math.cos(arg * 2.4) * arg_2 * 5,
    Math.sin(arg * 2.4) * arg_2 * 5,
  ];
  let local_27 = (arg, arg_2) => {
    let local = local_3fc034fa(arg / local_f06debfc_8) * 1.2;
    local_8.forEach(({ polygon: arg, center: arg_2 }, arg_3) => {
      let local =
        local_825f2587_2((local - local_19(arg_2)) / 0.12) * local_f06debfc_11;
      if (!local) {
        return;
      }
      local_2.save();
      local_22(arg);
      local_2.fillStyle = "#000";
      local_2.fill();
      local_22(local_23(arg, local_f06debfc_12 * local));
      local_2.clip();
      local_21(
        arg_2[0].full,
        arg_2,
        local_f06debfc_13,
        ...local_26(arg_3, local),
      );
      local_2.restore();
    });
  };
  let local_28 = () => {
    let { full: local } = arg_2[0];
    let local_2 =
      Math.max(local_4 / local.width, local_6 / local.height) *
      local_f06debfc_13;
    local_9 = Array.from(
      {
        length: arg_4 ? 0 : 70,
      },
      () => {
        let { polygon: local } =
          local_8[Math.floor(Math.random() * local_8.length)];
        let [local_2, local_3] =
          local[Math.floor(Math.random() * local.length)];
        let local_4 =
          Math.atan2(
            local_3 - local_15213d5c[1] * local_6,
            local_2 - local_15213d5c[0] * local_4,
          ) +
          (Math.random() - 0.5) * 1.6;
        let local_5 = 60 + Math.random() * 300;
        return {
          x: local_2,
          y: local_3,
          fromX: local.width / 2 + (local_2 - local_4 / 2) / local_2,
          fromY: local.height / 2 + (local_3 - local_6 / 2) / local_2,
          scale: 1 / local_2,
          vx: Math.cos(local_4) * local_5,
          vy: Math.sin(local_4) * local_5 - 80,
          spin: (Math.random() - 0.5) * 14,
          angle: Math.random() * 6,
          size: 5 + Math.random() * 11,
          born: performance.now() + local_19([local_2, local_3]) * 260,
        };
      },
    );
  };
  let local_29 = (arg) => {
    local_9 = local_9.filter(({ born: arg }) => arg - arg < 900);
    for (let {
      x: local,
      y: local_2,
      fromX: local_3,
      fromY: local_4,
      scale: local_5,
      vx: local_6,
      vy: local_7,
      spin: local_8,
      angle: local_9,
      size: local_10,
      born: local_11,
    } of local_9) {
      let local = (arg - local_11) / 1000;
      if (local < 0) {
        continue;
      }
      local_2.save();
      local_2.translate(
        local + local_6 * local,
        local_2 + local_7 * local + 520 * local * local,
      );
      local_2.rotate(local_9 + local_8 * local);
      local_2.globalAlpha = 1 - local_825f2587_2((local - 0.45) / 0.45);
      local_2.beginPath();
      local_2.moveTo(-local_10, local_10 * 0.5);
      local_2.lineTo(local_10, 0);
      local_2.lineTo(-local_10 * 0.2, -local_10 * 0.7);
      local_2.clip();
      let local_2 = local_10 * 2 * local_5;
      local_2.drawImage(
        arg_2[0].full,
        local_3 - local_2 / 2,
        local_4 - local_2 / 2,
        local_2,
        local_2,
        -local_10,
        -local_10,
        local_10 * 2,
        local_10 * 2,
      );
      local_2.restore();
    }
  };
  let local_30 = (arg, [arg_2, arg_3], arg_4) => {
    let local = local_4 < 600;
    let local_2 = arg_3 < 76 && arg_2 > local_4 - 80;
    let local_3 = local_2 && !local ? local_4 - 84 : arg_2;
    let local_4 = local_2 && local ? Math.max(arg_3, 62) : arg_3;
    let local_5 = arg >= arg_3.pit;
    let local_6 = local_5
      ? local_9f060d4f[arg - arg_3.pit]
      : local_18 === undefined
        ? arg.pads[arg].name
        : arg < local_f06debfc_6
          ? local_52ee58e9(arg)
          : "";
    local_2.globalAlpha = arg_4;
    local_2.textAlign = "center";
    local_2.textBaseline = "middle";
    local_2.fillStyle = "#fff";
    local_2.shadowColor = "rgb(0 0 0 / 0.9)";
    local_2.shadowBlur = 6 * local_7;
    local_2.font = local_5
      ? `800 ${local ? 12 : 16}px ${local_a77f3bc3}`
      : `500 ${local ? 12 : 14}px ${local_a77f3bc3}`;
    local_2.fillText(
      local_6,
      local_3,
      local ? local_4 : local_4 + (local_5 ? 15 : 13),
    );
    local_2.shadowBlur = 0;
    if (!local) {
      local_2.beginPath();
      local_2.roundRect(local_3 - 11, local_4 - 21, 22, 22, 5);
      local_2.fillStyle = "rgb(0 0 0 / 0.6)";
      local_2.fill();
      local_2.fillStyle = "#fff";
      local_2.font = `500 12px ${local_a77f3bc3}`;
      local_2.fillText(local_9a08a018(arg, arg_3.pit), local_3, local_4 - 9.5);
    }
    local_2.globalAlpha = 1;
  };
  let local_31 = (arg, arg_2, arg_3) => {
    let { polygon: local, center: local_2 } = local_8[arg];
    let local_3 = arg === arg_3.pit ? arg_3.isPitOpen : arg_3.isHeld(arg);
    let local_4 = local_23(local, local_f06debfc_12 * arg_2);
    let [local_5, local_6] = local_26(arg, arg_2);
    let local_7 = arg_4 || !local_3 ? 1 : 0.94;
    local_2.save();
    local_2.translate(local_2[0], local_2[1]);
    local_2.scale(local_7, local_7);
    local_2.translate(-local_2[0], -local_2[1]);
    local_22(local_4);
    local_2.save();
    local_2.clip();
    local_21(
      arg_2[0].full,
      local_6,
      local_f06debfc_13,
      local_5,
      local_6,
      local_2,
    );
    local_2.fillStyle = `rgb(0 0 0 / ${arg_3 * (local_3 ? 1 : 0.88)})`;
    local_2.fillRect(
      local_2[0] - local_4,
      local_2[1] - local_6,
      local_4 * 2,
      local_6 * 2,
    );
    local_2.restore();
    local_22(local_4);
    local_2.lineJoin = "round";
    local_2.lineWidth = local_3 ? 2.5 : 1.5;
    local_2.strokeStyle = `rgb(255 255 255 / ${arg_3 * (local_3 ? 1 : 0.5)})`;
    local_2.stroke();
    local_30(arg, local_2, arg_3);
    local_2.restore();
  };
  let local_32 = (arg, arg_2, arg_3, arg_4) => {
    let { polygon: local, center: local_2 } = local_8[arg];
    if (arg >= arg_3.pit) {
      return local_31(arg, arg_3, arg_4);
    }
    let local_3 = local_18 ?? arg;
    let local_4 =
      local_18 === undefined || arg_3.lastNote(local_18) === arg
        ? arg_3.glow(local_3)
        : 0;
    let local_5 = local_4 > 0 && !arg_3.isPitOpen;
    let local_6 = local_5 && !arg_4 ? local_4 ** 2 : 0;
    let local_7 = local_5 ? arg_3.level(local_3) : 0;
    local_14[arg] +=
      (local_7 - local_14[arg]) * (local_7 > local_14[arg] ? 0.6 : 0.18);
    local_15[arg] +=
      ((local_5 ? 1 : 0) - local_15[arg]) *
      (arg_3.isPitOpen || local_5 ? 0.6 : 0.14);
    let local_8 = local_14[arg];
    let local_9 = local_825f2587_2(1 - (arg_2 - local_13[arg]) / 260);
    let local_10 = arg_4 ? 0 : Math.sin(local_9 * Math.PI) * 0.05;
    let local_11 = 1 + local_6 * 0.035 + local_8 * 0.02 - local_10;
    let local_12 = local_23(local, local_f06debfc_12 * arg_3);
    let local_13 = local_3 % arg_2.length;
    let local_14 =
      local_5 && !arg_4
        ? (local_13 + arg_3.hitCount(local_3)) % arg_2.length
        : 0;
    let local_15 = arg_2[local_14];
    let [local_16, local_17] = local_26(arg, arg_3);
    local_2.save();
    local_2.translate(local_2[0], local_2[1]);
    local_2.scale(local_11, local_11);
    if (local_6) {
      local_2.rotate(local_6 * 0.012 * (arg % 2 ? 1 : -1));
    }
    local_2.translate(-local_2[0], -local_2[1]);
    local_22(local_12);
    local_2.save();
    local_2.clip();
    let local_18 = local_f06debfc_13 + local_6 * 0.16 + local_8 * 0.06;
    let local_19 = (arg, arg_2) => {
      if (local_14) {
        return local_24(
          arg,
          local_8[arg],
          local_18,
          local_16 + arg_2,
          local_17,
        );
      }
      return local_21(
        arg,
        local_6,
        local_18,
        local_16 + arg_2,
        local_17,
        local_2,
      );
    };
    let local_20 = arg_4 ? 0 : local_8 * 9 + local_6 * 5;
    if (local_5 && local_20 > 1.2) {
      local_2.fillStyle = "#000";
      local_2.fill();
      local_2.globalCompositeOperation = "lighter";
      local_19(local_15.channels[0], -local_20);
      local_19(local_15.channels[1], 0);
      local_19(local_15.channels[2], local_20);
      local_2.globalCompositeOperation = "source-over";
    } else {
      local_19(local_15.full, 0);
    }
    let local_21 =
      arg_3.paused && !arg_4
        ? Math.max(
            0,
            Math.cos(
              arg_2 / 520 -
                (local_2[0] / local_4) * 4.2 -
                (local_2[1] / local_6) * 1.6,
            ),
          ) ** 6
        : 0;
    let local_22 =
      arg_4 *
      Math.max((0.6 - local_21 * 0.32) * (1 - local_15[arg]), local_17 * 0.9);
    local_2.fillStyle = `rgb(8 8 12 / ${local_22})`;
    local_2.fillRect(
      local_2[0] - local_4,
      local_2[1] - local_6,
      local_4 * 2,
      local_6 * 2,
    );
    let local_23 = Math.max(local_9 * 0.55, local_6 * 0.12);
    if (local_23 > 0.01) {
      local_2.fillStyle = `rgb(255 255 255 / ${local_23})`;
      local_2.fillRect(
        local_2[0] - local_4,
        local_2[1] - local_6,
        local_4 * 2,
        local_6 * 2,
      );
    }
    local_2.restore();
    local_22(local_12);
    local_2.lineJoin = "round";
    local_2.lineWidth = 1 + local_15[arg] * 1.5;
    local_2.strokeStyle =
      local_15[arg] > 0.05
        ? local_12[local_3]
        : `rgb(255 255 255 / ${0.22 * arg_4})`;
    local_2.stroke();
    local_30(
      arg,
      local_2,
      arg_4 * (arg_3.isMutedPad(local_3) ? 0.35 : 0.8 + 0.2 * local_15[arg]),
    );
    local_2.restore();
  };
  let local_33 = (arg, arg_2, arg_3) => {
    let local = local_8
      .map((arg, arg_2) => arg_2)
      .sort((arg, arg_2) => local_15[arg] - local_15[arg_2]);
    let local_2 = local_10.name === "merge" ? 0 : local_f06debfc_11;
    local_17 += ((arg_3.isPitOpen ? 1 : 0) - local_17) * 0.35;
    for (let local of local) {
      let local = local_19(local_8[local].center) * 0.5;
      let local_2 =
        arg_2 >= 1
          ? 1
          : local_2 +
            (1 - local_2) *
              local_073025e7(local_825f2587_2((arg_2 - local) / (1 - local)));
      local_32(local, arg, Math.max(0, local_2), arg_3);
    }
  };
  return {
    canvas: local,
    colors: local_12,
    crack() {
      local_10 = {
        name: "crack",
        since: performance.now(),
      };
      local_28();
    },
    merge() {
      local_10 = {
        name: "merge",
        since: performance.now(),
      };
      return new Promise((arg) => (local_11 = arg));
    },
    padAt(arg, arg_2) {
      if (local_10.name === "pads" || local_10.name === "crack") {
        return local_8.findIndex(({ polygon: arg }) =>
          fn_5c97fe7e(arg, arg, arg_2),
        );
      }
      return -1;
    },
    showNotes(arg) {
      local_18 = arg;
      local_14.fill(0);
    },
    flash(arg) {
      local_13[arg] = performance.now();
    },
    resize(arg) {
      let { clientWidth: local, clientHeight: local_2 } = local;
      if (!local || !local_2) {
        return;
      }
      let local_3 = Math.min(2, devicePixelRatio || 1);
      let local_4 = Math.max(80, local_2 - arg);
      if (
        local === local_4 &&
        local_2 === local_5 &&
        local_4 === local_6 &&
        local_3 === local_7
      ) {
        return;
      }
      [local_4, local_5, local_6, local_7] = [local, local_2, local_4, local_3];
      local.width = Math.round(local_4 * local_3);
      local.height = Math.round(local_5 * local_3);
      local_20();
      if (local_16) {
        this.draw(local_16);
      }
    },
    draw(arg) {
      local_16 = arg;
      let local = Math.max(0, arg - local_10.since) / 1000;
      local_2.setTransform(local_7, 0, 0, local_7, 0, 0);
      local_2.fillStyle = "#000";
      local_2.fillRect(0, 0, local_4, local_5);
      if (local_10.name === "clip") {
        local_25(local);
      } else if (local_10.name === "crack") {
        if (arg_4) {
          local_10 = {
            name: "pads",
            since: arg - local_f06debfc_9 * 1000,
          };
        } else if (local < local_f06debfc_8) {
          let local = (1 - local / local_f06debfc_8) ** 2 * 7;
          local_2.save();
          local_2.translate(
            Math.sin(local * 91) * local,
            Math.cos(local * 77) * local,
          );
          let local_2 = local_5f4ff070(
            local_825f2587_2(local / local_f06debfc_8),
          );
          local_21(
            arg_2[0].full,
            local_5 + (local_6 - local_5) * local_2,
            local_f06debfc_13,
          );
          local_27(local, local_5 + (local_6 - local_5) * local_2);
          local_2.restore();
          let local_3 = local_825f2587_2(1 - local / 0.16) * 0.5;
          if (local_3) {
            local_2.fillStyle = `rgb(255 255 255 / ${local_3})`;
            local_2.fillRect(0, 0, local_4, local_5);
          }
        } else {
          local_10 = {
            name: "pads",
            since: arg,
          };
        }
      }
      if (local_10.name === "pads") {
        local_33(
          arg,
          Math.max(0, arg - local_10.since) / 1000 / local_f06debfc_9,
          local_3fc034fa((arg - local_10.since) / 1000 / local_f06debfc_9),
        );
      }
      if (local_10.name === "merge") {
        let local = arg_4 ? 1 : local_825f2587_2(local / local_f06debfc_10);
        if (local < 1) {
          local_33(arg, 1 - local_5f4ff070(local), 1 - local_5f4ff070(local));
        } else {
          local_21(arg_2[0].full, local_5, local_f06debfc_13);
          local_11?.();
        }
      }
      local_29(arg);
    },
  };
}
const local_a3b0d807 = "./assets/flame.mov";
const local_f62d802c = "./assets/flame.webm";
const local_da1a37b8 = navigator.vendor.startsWith("Apple");
const local_f06debfc_14 = 70;
const local_f06debfc_15 = 160;
const local_f06debfc_16 = 45;
function fn_adf2651f(arg) {
  let local = Object.assign(document.createElement("video"), {
    src: local_da1a37b8 ? local_a3b0d807 : local_f62d802c,
    muted: true,
    playsInline: true,
    preload: "auto",
  });
  local.className = "ne-pads-fire";
  let local_2 = true;
  let local_3 = () => `${local_2 ? local_f06debfc_16 : -local_f06debfc_16}% 0`;
  local.addEventListener("ended", () => {
    local.animate(
      [
        {
          translate: "0 0",
        },
        {
          translate: local_3(),
        },
      ],
      {
        duration: local_f06debfc_15,
        easing: "ease-in",
        fill: "forwards",
      },
    ).onfinish = () => local.removeAttribute("data-firing");
  });
  arg.append(local);
  return {
    fire() {
      local_2 = !local_2;
      local.getAnimations().forEach((arg) => arg.cancel());
      local.toggleAttribute("data-mirrored", local_2);
      local.setAttribute("data-firing", "");
      local.currentTime = 0;
      local.play().catch(() => {});
      local.animate(
        [
          {
            translate: local_3(),
          },
          {
            translate: "0 0",
          },
        ],
        {
          duration: local_f06debfc_14,
          easing: "ease-out",
        },
      );
    },
    dispose() {
      local.remove();
    },
  };
}
const local_54243c6d = "./assets/itd-logo-2.svg";
const local_f06debfc_17 = 32;
const local_f06debfc_18 = 16;
const local_f06debfc_19 = 4;
const local_f06debfc_20 = 4;
const local_f06debfc_21 = 60;
const local_f06debfc_22 = 200;
const local_dd13414b = (arg) =>
  btoa(String.fromCharCode(...arg))
    .replaceAll("+", "-")
    .replaceAll("./site/index.html", "_")
    .replace(/=+$/, "");
const local_7173a2fd = (arg) =>
  Uint8Array.from(
    atob(arg.replaceAll("-", "+").replaceAll("_", "./site/index.html")),
    (arg) => arg.charCodeAt(0),
  );
function fn_a8bf7e66(arg, arg_2) {
  let local = arg.length;
  let local_2 = new Uint8Array(4 * local * 32);
  let local_3 = [];
  let local_4 = (arg, arg_2, arg_3) => (arg * local + arg_2) * 32 + arg_3;
  let local_5 = (arg) =>
    local_2.subarray(local_4(arg, 0, 0), local_4(arg + 1, 0, 0));
  return {
    lanes: local,
    bpm: arg_2,
    get: (arg, arg_2, arg_3) => local_2[local_4(arg, arg_2, arg_3)] ?? 0,
    set(arg, arg_2, arg_3, arg_4) {
      if (arg_2 >= 0 && arg_2 < local && arg_3 >= 0 && arg_3 < 32) {
        local_2[local_4(arg, arg_2, arg_3)] = Math.min(
          arg[arg_2],
          Math.max(0, arg_4),
        );
      }
    },
    isEmpty: (arg) => !local_5(arg).some(Boolean),
    clear(arg) {
      local_5(arg).fill(0);
    },
    mark() {
      if (local_3.at(-1)?.every((arg, arg_2) => arg === local_2[arg_2])) {
        return;
      }
      local_3.push(local_2.slice());
      if (local_3.length > 40) {
        local_3.shift();
      }
    },
    undo() {
      let local = local_3.pop();
      while (local?.every((arg, arg_2) => arg === local_2[arg_2])) {
        local = local_3.pop();
      }
      if (local) {
        local_2 = local;
      }
      return local !== undefined;
    },
    encode() {
      let local = [2, this.bpm];
      local_2.forEach(
        (arg, arg_2) => arg && local.push(arg_2 >> 8, arg_2 & 255, arg),
      );
      return local_dd13414b(local);
    },
    decode(arg) {
      try {
        let local = local_7173a2fd(arg);
        let [local_2, local_3] = local;
        if ((local_2 !== 2 && local_2 !== 1) || (local.length - 2) % 3) {
          return false;
        }
        let local_4 = new Uint8Array(local_2.length);
        let local_5 = local_2 === 1 ? local - 1 : local;
        for (let local = 2; local < local.length; local += 3) {
          let local = (local[local] << 8) | local[local + 1];
          let local_2 = Math.floor(local / 32);
          let local_3 =
            local_2 % local_5 === local_5 - 1 ? local - 1 : local_2 % local_5;
          let local_4 = local_4(
            Math.floor(local_2 / local_5),
            local_3,
            local % 32,
          );
          if (local_4 < local_4.length) {
            local_4[local_4] = Math.min(
              arg[Math.floor(local_4 / 32) % local],
              local[local + 2],
            );
          }
        }
        local_2 = local_4;
        this.bpm = Math.min(200, Math.max(60, local_3));
        return true;
      } catch {
        return false;
      }
    },
  };
}
function fn_bed2bea6(arg, arg_2) {
  let local = Math.round(arg);
  return {
    step: local,
    isAhead: local >= arg_2,
  };
}
const local_bbd16216 = (arg, arg_2) =>
  Array.from(
    {
      length: Math.abs(arg_2 - arg) + 1,
    },
    (arg, arg_2) => arg + Math.sign(arg_2 - arg) * arg_2,
  );
const local_6693a450 = (arg) => arg[Math.floor(Math.random() * arg.length)];
const local_4d719181 = [
  [0, 6, 10, 16, 22, 27],
  [0, 3, 10, 16, 19, 26],
  [0, 7, 14, 16, 23, 26],
  [0, 10, 11, 16, 26, 30],
];
const local_56ea5e3e = [
  [0, 0, 5, 4],
  [0, 0, 3, 4],
  [0, 5, 2, 4],
  [0, 0, 0, 5],
];
function fn_8efa78d0(arg, arg_2, arg_3) {
  arg_2.clear(arg_3);
  let local = arg.pads.map((arg, arg_2) => ({
    pad: arg,
    lane: arg_2,
  }));
  let local_2 = local.filter(({ pad: arg }) => !arg.tone);
  let local_3 = local.filter(({ pad: arg }) => arg.tone);
  let [local_4, local_5, local_6, local_7, local_8, ...local_9] = local_2.map(
    ({ lane: arg }) => arg,
  );
  let local_10 = (arg, arg_2, arg_3 = 1) =>
    arg !== undefined &&
    arg_2 < local_f06debfc_17 &&
    arg_2.set(arg_3, arg, arg_2, arg_3);
  let local_11 = local_6693a450(local_4d719181);
  let local_12 = local_6693a450(local_56ea5e3e);
  for (let local of local_11) {
    local_10(local_4, local);
  }
  for (let local of [8, 24]) {
    local_10(local_5, local);
    local_10(local_6, local);
  }
  for (let local = 0; local < local_f06debfc_17; local += 2) {
    local_10(
      local_7,
      local,
      Math.random() < 0.16 ? local_6693a450([2, 3, 4]) : 1,
    );
  }
  local_10(local_8, local_6693a450([14, 22, 30]));
  for (let local of local_9.slice(0, 2)) {
    if (Math.random() < 0.6) {
      for (let local of [5, 13, 21, 29]) {
        if (Math.random() < 0.5) {
          local_10(local, local);
        }
      }
    }
  }
  let [local_13, ...local_14] = local_3.map(({ lane: arg }) => arg);
  for (let local of local_11) {
    local_10(local_13, local, local_12[Math.floor(local / 8)] + 1);
  }
  let local_15 = Array.from(
    {
      length: 5,
    },
    () => [
      Math.floor(Math.random() * 8) * 2,
      local_6693a450([0, 2, 4, 5, 7, 9]),
    ],
  );
  let local_16 = local_6693a450(local_14);
  for (let local of [0, 16]) {
    for (let [local, local_2] of local_15) {
      local_10(local_16, local + local, local_2 + 1);
    }
  }
}
const local_f06debfc_23 = 0.004;
const local_f06debfc_24 = 0.03;
const local_f06debfc_25 = 0.012;
const local_f06debfc_26 = 90;
const local_f06debfc_27 = 20000;
const local_f06debfc_28 = 420;
class clazz_697bfc2b {
  ctx;
  kit;
  buses;
  mix;
  muffle;
  pitFilter;
  pitGain;
  output;
  sounding = new Map();
  constructor(arg, arg_2) {
    this.ctx = arg;
    this.kit = arg_2;
    this.mix = arg.createGain();
    let local = arg.createDynamicsCompressor();
    local.threshold.value = -14;
    local.knee.value = 8;
    local.ratio.value = 6;
    local.attack.value = 0.004;
    local.release.value = 0.12;
    let local_2 = arg.createWaveShaper();
    local_2.curve = Float32Array.from(
      {
        length: 2049,
      },
      (arg, arg_2) => Math.tanh((arg_2 / 1024 - 1) * 1.2) / Math.tanh(1.2),
    );
    local_2.oversample = "2x";
    [this.muffle, this.pitFilter] = [
      arg.createBiquadFilter(),
      arg.createBiquadFilter(),
    ];
    for (let local of [this.muffle, this.pitFilter]) {
      local.frequency.value = local_f06debfc_27;
    }
    this.pitGain = arg.createGain();
    this.output = arg.createGain();
    this.mix
      .connect(local)
      .connect(local_2)
      .connect(this.muffle)
      .connect(this.pitFilter)
      .connect(this.pitGain)
      .connect(this.output)
      .connect(arg.destination);
    this.mix.gain.value = 0.62;
    this.buses = arg_2.pads.map(() => {
      let local = arg.createGain();
      let local_2 = arg.createAnalyser();
      local_2.fftSize = 512;
      local.connect(local_2).connect(this.mix);
      return {
        gain: local,
        analyser: local_2,
        samples: new Uint8Array(512),
      };
    });
  }
  play(arg, arg_2, arg_3, arg_4 = 1, arg_5) {
    let local = this.kit.pads[arg];
    for (let [local, local_2] of this.sounding) {
      if (local_2.startAt > arg_3) {
        continue;
      }
      if (
        local === arg ||
        (local.choke && this.kit.pads[local].choke === local.choke)
      ) {
        this.stop(local, arg_3, local_f06debfc_23);
      }
    }
    let local_2 = local_57396dc2(local, arg_2);
    let local_3 = this.ctx.createBufferSource();
    local_3.buffer = local.buffer;
    local_3.playbackRate.value = local_2;
    let local_4 = this.ctx.createGain();
    local_4.gain.value = local.gain * arg_4;
    local_3.connect(local_4).connect(this.buses[arg].gain);
    local_3.start(arg_3, local.lead);
    let local_5 = arg_3 + (local.buffer.duration - local.lead) / local_2;
    this.sounding.set(arg, {
      startAt: arg_3,
      gain: local_4,
      source: local_3,
      endsAt: local_5,
    });
    if (arg_5 !== undefined) {
      this.stop(arg, arg_3 + arg_5, local_f06debfc_24, false);
    }
  }
  playStep(arg, arg_2, arg_3, arg_4, arg_5 = 1) {
    let { tone: local, length: local_2 } = this.kit.pads[arg];
    if (local) {
      return this.play(
        arg,
        arg_2 - 1,
        arg_3,
        arg_5,
        local_2 && local_2 * arg_4,
      );
    }
    let local_3 = Math.min(local_f06debfc_20, arg_2);
    for (let local = 0; local < local_3; local++) {
      this.play(
        arg,
        0,
        arg_3 + (local * arg_4) / local_3,
        arg_5 * (local ? 0.75 : 1),
      );
    }
  }
  stop(arg, arg_2, arg_3 = local_f06debfc_24, arg_4 = true) {
    let local = this.sounding.get(arg);
    if (!local) {
      return;
    }
    if (arg_4) {
      this.sounding.delete(arg);
    }
    if (local.endsAt <= arg_2) {
      return;
    }
    local.gain.gain.setTargetAtTime(0, arg_2, arg_3 / 3);
    local.source.stop(arg_2 + arg_3 * 3);
    local.endsAt = Math.min(local.endsAt, arg_2 + arg_3);
  }
  click(arg, arg_2) {
    if (!this.kit.click) {
      return;
    }
    let local = this.ctx.createBufferSource();
    local.buffer = this.kit.click;
    local.playbackRate.value = arg_2 ? 1.5 : 1.1;
    let local_2 = this.ctx.createGain();
    local_2.gain.value = arg_2 ? 0.22 : 0.13;
    local.connect(local_2).connect(this.output);
    local.start(arg);
  }
  stopAll(arg) {
    for (let local of [...this.sounding.keys()]) {
      this.stop(local, arg, local_f06debfc_23);
    }
  }
  isLong(arg) {
    return this.kit.pads[arg].buffer.duration > local_f06debfc_5;
  }
  isPlaying(arg) {
    let local = this.sounding.get(arg);
    return local !== undefined && this.ctx.currentTime < local.endsAt;
  }
  setVolume(arg, arg_2) {
    this.buses[arg].gain.gain.setTargetAtTime(
      arg_2,
      this.ctx.currentTime,
      0.01,
    );
  }
  movePit(arg, arg_2) {
    this.pitGain.gain.setTargetAtTime(
      arg ? 0 : 1,
      arg_2,
      arg ? local_f06debfc_25 * 2 : local_f06debfc_25 / 3,
    );
    this.pitFilter.frequency.setTargetAtTime(
      arg ? local_f06debfc_26 : local_f06debfc_27,
      arg_2,
      arg ? local_f06debfc_25 : local_f06debfc_25 / 3,
    );
  }
  forgetPit(arg) {
    this.pitGain.gain.cancelScheduledValues(arg);
    this.pitFilter.frequency.cancelScheduledValues(arg);
  }
  setMuffled(arg) {
    this.muffle.frequency.setTargetAtTime(
      arg ? local_f06debfc_28 : local_f06debfc_27,
      this.ctx.currentTime,
      arg ? 0.05 : 0.02,
    );
  }
  level(arg) {
    let local = this.buses[arg];
    local.analyser.getByteTimeDomainData(local.samples);
    let local_2 = 0;
    for (let local of local.samples) {
      local_2 = Math.max(local_2, Math.abs(local - 128));
    }
    return Math.min(1, local_2 / 80);
  }
}
const local_7f9110bb = (arg) => 60 / arg / 4;
const local_ddff7a24 = (arg) => local_7f9110bb(arg) * local_f06debfc_17;
const local_f06debfc_29 = 0.1;
const local_f06debfc_30 = 25;
const local_f06debfc_31 = 0.32;
const local_f06debfc_32 = 2;
const local_f06debfc_33 = 0.04;
class clazz_997d8016 extends EventTarget {
  kit;
  song;
  pit;
  stutter;
  muffle;
  ctx;
  rig;
  timer = 0;
  nextAt = 0;
  nextStep = 0;
  passed = [];
  due = [];
  hits;
  silenced = new Set();
  volumes;
  held = new Set();
  skipped = new Set();
  stutterFrom;
  level01 = 1;
  isMuted = false;
  armed = false;
  recording = false;
  pattern = 0;
  playing = 0;
  isChained = false;
  constructor(arg, arg_2) {
    super();
    this.kit = arg;
    this.song = arg_2;
    let local = arg.pads.length;
    [this.pit, this.stutter, this.muffle] = [local, local + 1, local + 2];
    this.hits = arg.pads.map(() => ({
      at: -Infinity,
      count: 0,
      note: 0,
    }));
    this.volumes = arg.pads.map(() => 1);
  }
  get paused() {
    return !this.timer;
  }
  get duration() {
    return local_ddff7a24(this.song.bpm);
  }
  get currentTime() {
    return Math.max(0, this.position()) * local_7f9110bb(this.song.bpm);
  }
  set currentTime(arg) {}
  get volume() {
    return this.level01;
  }
  set volume(arg) {
    this.level01 = arg;
    this.applyVolume();
  }
  get muted() {
    return this.isMuted;
  }
  set muted(arg) {
    this.isMuted = arg;
    this.applyVolume();
  }
  get isRecording() {
    return this.recording;
  }
  get isArmed() {
    return this.armed;
  }
  get playingPattern() {
    return this.playing;
  }
  get now() {
    return this.ctx?.currentTime ?? 0;
  }
  applyVolume() {
    this.rig?.output.gain.setTargetAtTime(
      this.isMuted ? 0 : this.level01 ** 1.5,
      this.now,
      0.02,
    );
    this.dispatchEvent(new Event("volumechange"));
  }
  open() {
    if (!this.rig || !this.ctx) {
      let local = navigator.audioSession;
      if (local) {
        local.type = "playback";
      }
      this.ctx = new AudioContext({
        latencyHint: "interactive",
      });
      this.rig = new clazz_697bfc2b(this.ctx, this.kit);
      this.volumes.forEach((arg, arg_2) => this.applyPad(arg_2));
      this.applyVolume();
    }
    if (this.ctx.state !== "running") {
      this.ctx.resume();
    }
    return this.rig;
  }
  start() {
    if (this.timer) {
      return;
    }
    this.open();
    this.nextAt = this.now + local_f06debfc_33;
    this.nextStep = 0;
    this.passed = [];
    this.skipped.clear();
    if (this.stutterFrom !== undefined) {
      this.stutterFrom = 0;
    }
    this.playing = this.isChained ? this.firstFilled() : this.pattern;
    this.timer = window.setInterval(() => this.schedule(), local_f06debfc_30);
    this.schedule();
    this.dispatchEvent(new Event("play"));
  }
  stop() {
    if (!this.timer || !this.rig) {
      return;
    }
    clearInterval(this.timer);
    this.timer = 0;
    this.recording = false;
    this.due = [];
    this.rig.stopAll(this.now);
    this.settlePit();
    this.dispatchEvent(new Event("pause"));
  }
  firstFilled() {
    for (let local = 0; local < local_f06debfc_19; local++) {
      if (!this.song.isEmpty(local)) {
        return local;
      }
    }
    return this.pattern;
  }
  nextPattern() {
    if (!this.isChained) {
      return this.pattern;
    }
    for (let local = 1; local <= local_f06debfc_19; local++) {
      let local = (this.playing + local) % local_f06debfc_19;
      if (!this.song.isEmpty(local)) {
        return local;
      }
    }
    return this.playing;
  }
  schedule() {
    let local = this.rig;
    let { now: local_2 } = this;
    if (this.nextAt < local_2 - 0.2) {
      this.nextAt = local_2;
    }
    while (this.nextAt < local_2 + local_f06debfc_29) {
      let local = Math.max(local_2, this.nextAt);
      let local_2 = this.nextStep % local_f06debfc_17;
      if (local_2 === 0 && this.nextStep) {
        this.playing = this.nextPattern();
      }
      let local_3 = local_7f9110bb(this.song.bpm);
      let local_4 =
        this.stutterFrom === undefined
          ? local_2
          : (this.stutterFrom +
              ((this.nextStep - this.stutterFrom) % local_f06debfc_32)) %
            local_f06debfc_17;
      if (this.recording && this.held.has(this.pit)) {
        this.song.set(this.playing, this.pit, local_2, 1);
      }
      local.movePit(
        this.held.has(this.pit) ||
          this.song.get(this.playing, this.pit, local_2) > 0,
        local,
      );
      this.kit.pads.forEach((arg, arg_2) => {
        let local = this.song.get(this.playing, arg_2, local_4);
        if (
          !local ||
          this.silenced.has(arg_2) ||
          this.skipped.delete(`${arg_2}:${this.nextStep}`)
        ) {
          return;
        }
        local.playStep(arg_2, local, local, local_3);
        this.due.push({
          pad: arg_2,
          note: local - 1,
          at: local,
        });
      });
      if (this.recording && local_2 % 4 === 0) {
        local.click(local, local_2 % 16 === 0);
      }
      this.passed.push({
        at: local,
        pattern: this.playing,
        step: this.nextStep,
      });
      if (this.passed.length > local_f06debfc_17) {
        this.passed.shift();
      }
      this.nextStep++;
      this.nextAt = local + local_3;
    }
  }
  clock() {
    let { now: local } = this;
    let local_2 = this.passed.findLast(({ at: arg }) => arg <= local);
    if (!local_2) {
      return 0;
    }
    return (
      local_2.step +
      Math.min(0.999, (local - local_2.at) / local_7f9110bb(this.song.bpm))
    );
  }
  position() {
    if (this.timer) {
      return this.clock() % local_f06debfc_17;
    }
    return 0;
  }
  beat() {
    if (this.timer) {
      return this.clock() / 4;
    }
    return 0;
  }
  poll() {
    let { now: local } = this;
    this.due = this.due.filter(({ pad: arg, note: arg_2, at: arg_3 }) => {
      if (arg_3 > local) {
        return true;
      }
      this.light(arg, arg_2, arg_3);
      return false;
    });
  }
  light(arg, arg_2, arg_3) {
    let local = this.hits[arg];
    local.at = arg_3;
    local.note = arg_2;
    local.count++;
  }
  press(arg, arg_2) {
    let local = this.open();
    if (local.isLong(arg) && local.isPlaying(arg)) {
      return local.stop(arg, this.now);
    }
    if (this.armed) {
      this.armed = false;
      this.recording = true;
      this.start();
    }
    local.play(arg, arg_2, this.now);
    this.light(arg, arg_2, this.now);
    if (!this.recording || !this.timer) {
      return;
    }
    let { step: local_2, isAhead: local_3 } = fn_bed2bea6(
      this.clock(),
      this.nextStep,
    );
    if (local_3) {
      this.skipped.add(`${arg}:${local_2}`);
    }
    this.song.set(
      this.playing,
      arg,
      local_2 % local_f06debfc_17,
      this.kit.pads[arg].tone ? arg_2 + 1 : 1,
    );
  }
  release(arg) {
    if (this.kit.pads[arg].tone && this.rig && !this.rig.isLong(arg)) {
      this.rig.stop(arg, this.now + 0.05, 0.12);
    }
  }
  audition(arg, arg_2) {
    this.open().playStep(arg, arg_2, this.now, local_7f9110bb(this.song.bpm));
    this.light(arg, arg_2 - 1, this.now);
  }
  hold(arg, arg_2) {
    if (this.held.has(arg) === arg_2) {
      return;
    }
    if (arg_2) {
      this.held.add(arg);
    } else {
      this.held.delete(arg);
    }
    this.open();
    if (arg === this.muffle) {
      this.rig.setMuffled(arg_2);
    }
    if (arg === this.stutter) {
      this.stutterFrom = arg_2 ? Math.floor(this.clock()) : undefined;
    }
    if (arg !== this.pit) {
      return;
    }
    if (arg_2 && this.recording) {
      let local = Math.round(this.clock());
      for (
        let local = local;
        local <= Math.max(local, this.nextStep - 1);
        local++
      ) {
        this.song.set(this.playing, this.pit, local % local_f06debfc_17, 1);
      }
    }
    this.settlePit();
  }
  isHeld(arg) {
    return this.held.has(arg);
  }
  get isPitOpen() {
    return (
      this.held.has(this.pit) ||
      (!this.paused &&
        this.song.get(this.playing, this.pit, Math.floor(this.position())) > 0)
    );
  }
  settlePit() {
    if (!this.rig) {
      return;
    }
    let { now: local } = this;
    this.rig.forgetPit(local);
    this.rig.movePit(this.isPitOpen, local);
    if (!this.timer) {
      return;
    }
    for (let { at: local, pattern: local_2, step: local_3 } of this.passed) {
      if (local > local) {
        this.rig.movePit(
          this.held.has(this.pit) ||
            this.song.get(local_2, this.pit, local_3 % local_f06debfc_17) > 0,
          local,
        );
      }
    }
  }
  glow(arg) {
    let local = (this.now - this.hits[arg].at) / local_f06debfc_31;
    if (local < 0 || local > 1) {
      return 0;
    }
    return 1 - local;
  }
  lastNote(arg) {
    return this.hits[arg].note;
  }
  hitCount(arg) {
    return this.hits[arg].count;
  }
  level(arg) {
    return this.rig?.level(arg) ?? 0;
  }
  isMutedPad(arg) {
    return this.silenced.has(arg);
  }
  toggleMute(arg) {
    if (!this.silenced.delete(arg)) {
      this.silenced.add(arg);
    }
  }
  setVolume(arg, arg_2) {
    this.volumes[arg] = Math.min(1.4, Math.max(0, arg_2));
    this.applyPad(arg);
  }
  applyPad(arg) {
    this.rig?.setVolume(arg, this.volumes[arg]);
  }
  setBpm(arg) {
    this.song.bpm = Math.round(
      Math.min(local_f06debfc_22, Math.max(local_f06debfc_21, arg)),
    );
  }
  record() {
    if (this.armed || this.recording) {
      this.armed = false;
      this.recording = false;
      return;
    }
    this.song.mark();
    if (!this.timer) {
      this.armed = true;
    } else {
      if (!this.isChained) {
        this.playing = this.pattern;
      }
      this.recording = true;
    }
  }
  async play() {
    this.start();
  }
  pause() {
    this.armed = false;
    this.stop();
  }
  dispose() {
    this.pause();
    this.ctx?.close();
  }
}
const local_7850bb1a = [1, 2, 3, 4].map(
  (arg) => `/events/dynasty-pads/frames/${arg}.jpg`,
);
const local_cb32e1e6 = ["#f00", "#0f0", "#00f"];
function fn_a8011934(arg) {
  let local = document.createElement("canvas");
  local.width = 960;
  local.height = Math.round((960 * arg.naturalHeight) / arg.naturalWidth);
  local.getContext("2d").drawImage(arg, 0, 0, local.width, local.height);
  return local;
}
async function fn_b16fecec() {
  return Promise.all(
    local_7850bb1a.map(async (arg) => {
      let local = new Image();
      local.src = arg;
      await local.decode();
      let local_2 = fn_a8011934(local);
      let local_3 = local_cb32e1e6.map((arg) => {
        let local = fn_a8011934(local);
        let local_2 = local.getContext("2d");
        local_2.globalCompositeOperation = "multiply";
        local_2.fillStyle = arg;
        local_2.fillRect(0, 0, local.width, local.height);
        return local;
      });
      return {
        full: local_2,
        channels: local_3,
      };
    }),
  );
}
const local_f06debfc_34 = 15;
const local_f06debfc_35 = 30;
const local_f06debfc_36 = 21;
const local_f06debfc_37 = 600;
const local_f06debfc_38 = 7;
const local_f06debfc_39 = 9;
const local_f06debfc_40 = 22;
const local_a77f3bc3_2 = "Roboto, Arial, sans-serif";
function fn_0eb7d761(arg, arg_2, arg_3, arg_4, arg_5) {
  let local = document.createElement("div");
  local.className = "ne-pads-rack";
  let local_2 = document.createElement("canvas");
  local.append(local_2);
  let local_3 = local_2.getContext("2d");
  let local_4 = arg.pads.length + 1;
  let local_5 = Array(local_4).fill(1);
  let local_6 = 0;
  let local_7 = local_f06debfc_34;
  let local_8;
  let local_9;
  let local_10;
  let local_11 = 0;
  let local_12 = () => local_6 < local_f06debfc_37;
  let local_13 = () => {
    if (local_12()) {
      return 106;
    }
    return 128;
  };
  let local_14 = () => {
    if (local_12()) {
      return local_f06debfc_18;
    }
    return local_f06debfc_17;
  };
  let local_15 = () => (local_6 - local_13()) / local_14();
  let local_16 = (arg) => arg.pads[arg]?.tone !== undefined;
  let local_17 = (arg) => {
    if (arg === arg_3.pit) {
      return 1;
    }
    if (local_16(arg)) {
      return local_f06debfc_6;
    }
    return local_f06debfc_20;
  };
  let local_18 = ({ lane: arg, step: arg_2 }) =>
    arg_2.get(arg_3.pattern, arg, arg_2);
  let local_19 = ({ lane: arg, step: arg_2 }, arg_3) =>
    arg_2.set(arg_3.pattern, arg, arg_2, arg_3);
  let local_20 = (arg) => {
    let local = local_2.getBoundingClientRect();
    return {
      x: arg.clientX - local.left,
      y: arg.clientY - local.top,
    };
  };
  let local_21 = (arg) =>
    Math.min(local_4 - 1, Math.max(0, Math.floor(arg / local_7)));
  let local_22 = (arg) => {
    let { x: local, y: local_2 } = local_20(arg);
    let local_3 = Math.floor((local - local_13()) / local_15());
    if (
      local_3 >= 0 &&
      local_3 < local_14() &&
      local_2 >= 0 &&
      local_2 < local_4 * local_7
    ) {
      return {
        lane: local_21(local_2),
        step: local_11 * local_f06debfc_18 + local_3,
      };
    }
  };
  let local_23 = (arg, arg_2) => {
    if (arg !== arg_3.pit && arg_2 && (arg_3.paused || local_16(arg))) {
      arg_3.audition(arg, arg_2);
    }
  };
  local_2.addEventListener("pointerdown", (arg) => {
    if (arg.button) {
      return;
    }
    arg.preventDefault();
    local_2.setPointerCapture(arg.pointerId);
    let { x: local, y: local_2 } = local_20(arg);
    let local_3 = local_21(local_2);
    if (local < local_13()) {
      if (local_3 === arg_3.pit) {
        return;
      }
      if (local < local_f06debfc_40) {
        arg_3.toggleMute(local_3);
      } else {
        local_9 = {
          kind: "label",
          lane: local_3,
          x: local,
          from: arg_3.volumes[local_3],
          isMoved: false,
        };
      }
      return;
    }
    let local_4 = local_22(arg);
    if (!local_4) {
      return;
    }
    arg_2.mark();
    let local_5 = local_18(local_4);
    if (!local_5) {
      local_19(local_4, local_5[local_3]);
      local_23(local_3, local_5[local_3]);
    }
    local_9 = {
      kind: "pending",
      cell: local_4,
      x: local,
      y: local_2,
      before: local_5,
    };
  });
  local_2.addEventListener("pointermove", (arg) => {
    let { x: local, y: local_2 } = local_20(arg);
    local_8 = local_22(arg);
    if (!local_9) {
      return;
    }
    if (local_9.kind === "label") {
      if (Math.abs(local - local_9.x) > 3) {
        local_9.isMoved = true;
      }
      if (local_9.isMoved) {
        arg_3.setVolume(
          local_9.lane,
          local_9.from + ((local - local_9.x) / local_13()) * 1.2,
        );
      }
      return;
    }
    if (local_9.kind === "pending") {
      let { cell: local, before: local_2 } = local_9;
      if (
        Math.abs(local_2 - local_9.y) > local_f06debfc_38 &&
        local_17(local.lane) > 1 &&
        Math.abs(local_2 - local_9.y) > Math.abs(local - local_9.x)
      ) {
        local_9 = {
          kind: "turn",
          cell: local,
          y: local_9.y,
          from: local_18(local),
        };
      } else if (local_8 && local_8.step !== local.step) {
        let local = local_2 ? 0 : local_5[local.lane];
        local_19(local, local);
        local_9 = {
          kind: "paint",
          value: local,
          last: local,
        };
      }
    }
    if (local_9.kind === "turn") {
      let { cell: local } = local_9;
      let local_2 = Math.min(
        local_17(local.lane),
        Math.max(
          1,
          local_9.from + Math.round((local_9.y - local_2) / local_f06debfc_39),
        ),
      );
      if (local_2 === local_18(local)) {
        return;
      }
      local_19(local, local_2);
      local_5[local.lane] = local_16(local.lane) ? local_2 : 1;
      if (local_16(local.lane)) {
        local_23(local.lane, local_2);
      }
    }
    if (local_9.kind === "paint" && local_8) {
      for (let local of local_bbd16216(local_9.last.step, local_8.step)) {
        local_19(
          {
            lane: local_9.last.lane,
            step: local,
          },
          local_9.value,
        );
      }
      local_9.last = {
        ...local_9.last,
        step: local_8.step,
      };
    }
  });
  let local_24 = (arg) => {
    if (
      arg.type === "pointerup" &&
      local_9?.kind === "pending" &&
      local_9.before
    ) {
      local_19(local_9.cell, 0);
    }
    if (
      arg.type === "pointerup" &&
      local_9?.kind === "label" &&
      !local_9.isMoved
    ) {
      let { lane: local } = local_9;
      arg_3.audition(local, local_5[local]);
      local_10 = local_16(local) && local_10 !== local ? local : undefined;
      arg_5(local_10);
    }
    local_9 = undefined;
  };
  local_2.addEventListener("pointerup", local_24);
  local_2.addEventListener("pointercancel", local_24);
  local_2.addEventListener("pointerleave", () => (local_8 = undefined));
  let local_25 = (arg, arg_2) => {
    let local = arg === arg_3.pit;
    let local_2 = !local && arg_3.isMutedPad(arg);
    let local_3 = arg_4[arg];
    let local_4 = arg_2 + local_7 / 2;
    if (!local) {
      let local = arg_3.glow(arg);
      local_3.beginPath();
      local_3.arc(local_f06debfc_40 / 2 + 2, local_4, 4, 0, 7);
      local_3.fillStyle = local_2 ? "rgb(255 255 255 / 0.2)" : local_3;
      local_3.fill();
      if (local && !local_2) {
        local_3.fillStyle = `rgb(255 255 255 / ${local})`;
        local_3.fill();
      }
    }
    let local_5 = local_f06debfc_40 + 2;
    let local_6 = local_13() - local_5 - 8;
    let local_7 = local_10 === arg;
    local_3.fillStyle = local_7 ? "#fff" : "rgb(255 255 255 / 0.1)";
    local_3.beginPath();
    local_3.roundRect(local_5, arg_2 + 1, local_6, local_7 - 2, 4);
    local_3.fill();
    if (!local && !local_7) {
      local_3.save();
      local_3.clip();
      local_3.fillStyle = "rgb(255 255 255 / 0.14)";
      local_3.fillRect(
        local_5,
        arg_2 + 1,
        (local_6 * arg_3.volumes[arg]) / 1.4,
        local_7 - 2,
      );
      local_3.restore();
    }
    local_3.fillStyle = local_7
      ? "#0f0f0f"
      : local_2
        ? "rgb(255 255 255 / 0.4)"
        : "#fff";
    local_3.font = `500 ${local_12() ? 11 : 12}px ${local_a77f3bc3_2}`;
    local_3.textBaseline = "middle";
    local_3.fillText(
      local ? "Яма" : arg.pads[arg].name,
      local_5 + (local_12() ? 6 : 8),
      local_4 + 0.5,
    );
    if (!local_16(arg)) {
      return;
    }
    for (let local = 0; local < 3; local++) {
      local_3.fillRect(
        local_5 + local_6 - 17 + local * 4,
        local_4 + 4 - [4, 8, 6][local],
        2,
        [4, 8, 6][local],
      );
    }
  };
  let local_26 = (arg, arg_2, arg_3, arg_4, arg_5) => {
    let local = arg_2.get(arg_3.pattern, arg, arg_2);
    let local_2 = local_8?.lane === arg && local_8.step === arg_2;
    let local_3 = [arg_3 + 1, arg_4 + 1, arg_5 - 2, local_7 - 2];
    local_3.beginPath();
    local_3.roundRect(...local_3, 3);
    local_3.fillStyle = `rgb(255 255 255 / ${local_2 ? 0.32 : Math.floor(arg_2 / 4) % 2 ? 0.08 : 0.15})`;
    local_3.fill();
    if (!local) {
      return;
    }
    let local_4 = arg_4[arg];
    local_3.globalAlpha = arg !== arg_3.pit && arg_3.isMutedPad(arg) ? 0.3 : 1;
    local_3.save();
    local_3.clip();
    local_3.fillStyle = local_4;
    if (local_16(arg)) {
      local_3.globalAlpha *= 0.4;
      local_3.fill();
      local_3.globalAlpha /= 0.4;
      let local = 0.16 + (0.84 * local) / local_f06debfc_6;
      local_3.fillRect(
        local_3[0],
        arg_4 + local_7 - 1 - (local_7 - 2) * local,
        local_3[2],
        (local_7 - 2) * local,
      );
    } else {
      let local = local_3[2] / local;
      for (let local = 0; local < local; local++) {
        local_3.fillRect(
          local_3[0] + local * local,
          local_3[1],
          local - (local < local - 1 ? 1.5 : 0),
          local_3[3],
        );
      }
    }
    if (
      !arg_3.paused &&
      arg_3.playingPattern === arg_3.pattern &&
      Math.floor(arg_3.position()) === arg_2
    ) {
      local_3.fillStyle = `rgb(255 255 255 / ${0.7 * (1 - (arg_3.position() % 1))})`;
      local_3.fillRect(...local_3);
    }
    local_3.restore();
    local_3.globalAlpha = 1;
  };
  return {
    element: local,
    get instrument() {
      return local_10;
    },
    layout(arg) {
      local_6 = local.clientWidth;
      let local = local_12() ? local_f06debfc_36 : local_f06debfc_34;
      local_7 = Math.max(
        local,
        Math.min(
          local_12() ? local_f06debfc_36 : local_f06debfc_35,
          Math.floor(arg / local_4),
        ),
      );
      local.style.height = `${local_7 * local_4}px`;
      return local_7 * local_4;
    },
    draw() {
      let local = local_7 * local_4;
      if (!local_6) {
        return;
      }
      let local_2 = Math.min(2, devicePixelRatio || 1);
      if (
        local_2.width !== Math.round(local_6 * local_2) ||
        local_2.height !== Math.round(local * local_2)
      ) {
        local_2.width = Math.round(local_6 * local_2);
        local_2.height = Math.round(local * local_2);
      }
      local_3.setTransform(local_2, 0, 0, local_2, 0, 0);
      local_3.clearRect(0, 0, local_6, local);
      let local_3 = !arg_3.paused && arg_3.playingPattern === arg_3.pattern;
      if (local_12() && local_3 && !local_9) {
        local_11 = Math.floor(arg_3.position() / local_f06debfc_18);
      }
      if (!local_12()) {
        local_11 = 0;
      }
      let local_4 = local_15();
      for (let local = 0; local < local_4; local++) {
        let local = local * local_7;
        local_25(local, local);
        for (let local = 0; local < local_14(); local++) {
          local_26(
            local,
            local_11 * local_f06debfc_18 + local,
            local_13() + local * local_4,
            local,
            local_4,
          );
        }
      }
      if (!local_3) {
        return;
      }
      let local_5 =
        local_13() +
        (arg_3.position() - local_11 * local_f06debfc_18) * local_4;
      local_3.fillStyle = "#f03";
      local_3.fillRect(local_5 - 1, 0, 2, local);
    },
    dispose() {
      local.remove();
    },
  };
}
const local_d36ac891 = {
  record:
    '<svg viewBox="0 -960 960 960"><path fill="#f03" d="M281.5-281.5Q200-363 200-480t81.5-198.5Q363-760 480-760t198.5 81.5Q760-597 760-480t-81.5 198.5Q597-200 480-200t-198.5-81.5Z"/></svg>',
  clear:
    '<svg viewBox="0 -960 960 960"><path fill="#fff" d="M280-120q-33 0-56.5-23.5T200-200v-520q-17 0-28.5-11.5T160-760q0-17 11.5-28.5T200-800h160q0-17 11.5-28.5T400-840h160q17 0 28.5 11.5T600-800h160q17 0 28.5 11.5T800-760q0 17-11.5 28.5T760-720v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM428.5-291.5Q440-303 440-320v-280q0-17-11.5-28.5T400-640q-17 0-28.5 11.5T360-600v280q0 17 11.5 28.5T400-280q17 0 28.5-11.5Zm160 0Q600-303 600-320v-280q0-17-11.5-28.5T560-640q-17 0-28.5 11.5T520-600v280q0 17 11.5 28.5T560-280q17 0 28.5-11.5ZM280-720v520-520Z"/></svg>',
  undo: '<svg viewBox="0 -960 960 960"><path fill="currentColor" d="M320-200q-17 0-28.5-11.5T280-240q0-17 11.5-28.5T320-280h244q63 0 109.5-40T720-420q0-60-46.5-100T564-560H312l76 76q11 11 11 28t-11 28q-11 11-28 11t-28-11L188-572q-6-6-8.5-13t-2.5-15q0-8 2.5-15t8.5-13l144-144q11-11 28-11t28 11q11 11 11 28t-11 28l-76 76h252q97 0 166.5 63T800-420q0 94-69.5 157T564-200H320Z"/></svg>',
  dice: '<svg viewBox="0 -960 960 960"><path fill="currentColor" d="M342.5-257.5Q360-275 360-300t-17.5-42.5Q325-360 300-360t-42.5 17.5Q240-325 240-300t17.5 42.5Q275-240 300-240t42.5-17.5Zm0-360Q360-635 360-660t-17.5-42.5Q325-720 300-720t-42.5 17.5Q240-685 240-660t17.5 42.5Q275-600 300-600t42.5-17.5Zm180 180Q540-455 540-480t-17.5-42.5Q505-540 480-540t-42.5 17.5Q420-505 420-480t17.5 42.5Q455-420 480-420t42.5-17.5Zm180 180Q720-275 720-300t-17.5-42.5Q685-360 660-360t-42.5 17.5Q600-325 600-300t17.5 42.5Q635-240 660-240t42.5-17.5Zm0-360Q720-635 720-660t-17.5-42.5Q685-720 660-720t-42.5 17.5Q600-685 600-660t17.5 42.5Q635-600 660-600t42.5-17.5ZM200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm0-80h560v-560H200v560Zm0-560v560-560Z"/></svg>',
  link: '<svg viewBox="0 -960 960 960"><path fill="currentColor" d="M280-280q-83 0-141.5-58.5T80-480q0-83 58.5-141.5T280-680h120q17 0 28.5 11.5T440-640q0 17-11.5 28.5T400-600H280q-50 0-85 35t-35 85q0 50 35 85t85 35h120q17 0 28.5 11.5T440-320q0 17-11.5 28.5T400-280H280Zm80-160q-17 0-28.5-11.5T320-480q0-17 11.5-28.5T360-520h240q17 0 28.5 11.5T640-480q0 17-11.5 28.5T600-440H360Zm200 160q-17 0-28.5-11.5T520-320q0-17 11.5-28.5T560-360h120q50 0 85-35t35-85q0-50-35-85t-85-35H560q-17 0-28.5-11.5T520-640q0-17 11.5-28.5T560-680h120q83 0 141.5 58.5T880-480q0 83-58.5 141.5T680-280H560Z"/></svg>',
  download:
    '<svg viewBox="0 -960 960 960"><path fill="currentColor" d="M465-339.5q-7-2.5-13-8.5L308-492q-12-12-11.5-28t11.5-28q12-12 28.5-12.5T365-549l75 75v-286q0-17 11.5-28.5T480-800q17 0 28.5 11.5T520-760v286l75-75q12-12 28.5-11.5T652-548q11 12 11.5 28T652-492L508-348q-6 6-13 8.5t-15 2.5q-8 0-15-2.5ZM240-160q-33 0-56.5-23.5T160-240v-80q0-17 11.5-28.5T200-360q17 0 28.5 11.5T240-320v80h480v-80q0-17 11.5-28.5T760-360q17 0 28.5 11.5T800-320v80q0 33-23.5 56.5T720-160H240Z"/></svg>',
  chain:
    '<svg viewBox="0 -960 960 960"><path fill="currentColor" d="m274-200 34 34q12 12 11.5 28T308-110q-12 12-28.5 12.5T251-109L148-212q-6-6-8.5-13t-2.5-15q0-8 2.5-15t8.5-13l103-103q12-12 28.5-11.5T308-370q11 12 11.5 28T308-314l-34 34h406v-120q0-17 11.5-28.5T720-440q17 0 28.5 11.5T760-400v120q0 33-23.5 56.5T680-200H274Zm412-480H280v120q0 17-11.5 28.5T240-520q-17 0-28.5-11.5T200-560v-120q0-33 23.5-56.5T280-760h406l-34-34q-12-12-11.5-28t11.5-28q12-12 28.5-12.5T709-851l103 103q6 6 8.5 13t2.5 15q0 8-2.5 15t-8.5 13L709-589q-12 12-28.5 11.5T652-590q-11-12-11.5-28t11.5-28l34-34Z"/></svg>',
};
const local_f06debfc_41 = 3;
function fn_ce71d990(arg, arg_2, arg_3, arg_4) {
  let local = document.createElement("button");
  local.type = "button";
  local.className = `ne-pads-tool ne-pads-${arg}`;
  local.innerHTML = arg_3;
  local.title = arg_2;
  local.setAttribute("aria-label", arg_2);
  local.addEventListener("pointerdown", (arg) => arg.preventDefault());
  local.addEventListener("click", arg_4);
  return local;
}
function fn_a281194e(arg, ...arg_2) {
  let local = document.createElement("div");
  local.className = arg;
  local.append(...arg_2);
  return local;
}
function fn_d985ca0f(arg, arg_2) {
  let local = document.createElement("div");
  local.className = "ne-pads-tempo";
  local.title = "Темп";
  let local_2;
  local.addEventListener("pointerdown", (arg) => {
    arg.preventDefault();
    local.setPointerCapture(arg.pointerId);
    local_2 = {
      x: arg.clientX,
      y: arg.clientY,
      bpm: arg_2.bpm,
    };
  });
  local.addEventListener(
    "pointermove",
    (arg) =>
      local_2 &&
      arg.setBpm(
        local_2.bpm +
          (arg.clientX - local_2.x + local_2.y - arg.clientY) /
            local_f06debfc_41,
      ),
  );
  for (let local of ["pointerup", "pointercancel"]) {
    local.addEventListener(local, () => (local_2 = undefined));
  }
  local.addEventListener(
    "wheel",
    (arg) => {
      arg.preventDefault();
      arg.setBpm(arg_2.bpm - Math.sign(arg.deltaY));
    },
    {
      passive: false,
    },
  );
  return local;
}
function fn_c1913d06(arg, arg_2, arg_3) {
  let local = fn_ce71d990("record", "Записать", local_d36ac891.record, () =>
    arg.record(),
  );
  let local_2 = fn_a281194e(
    "ne-pads-transport",
    local,
    fn_ce71d990("undo", "Отменить", local_d36ac891.undo, arg_3.undo),
    fn_ce71d990("clear", "Очистить", local_d36ac891.clear, arg_3.clear),
  );
  let local_3 = Array.from(
    {
      length: local_f06debfc_19,
    },
    (arg, arg_2) =>
      fn_ce71d990(
        "pattern",
        `Паттерн ${"ABCD"[arg_2]}`,
        "ABCD"[arg_2],
        () => (arg.pattern = arg_2),
      ),
  );
  let local_4 = fn_ce71d990(
    "chain",
    "Играть паттерны подряд",
    local_d36ac891.chain,
    () => (arg.isChained = !arg.isChained),
  );
  let local_5 = fn_d985ca0f(arg, arg_2);
  let local_6 = fn_a281194e(
    "ne-pads-strip",
    fn_a281194e("ne-pads-patterns", ...local_3, local_4),
    local_5,
    fn_a281194e(
      "ne-pads-share",
      fn_ce71d990("dice", "Случайный бит", local_d36ac891.dice, arg_3.dice),
      fn_ce71d990(
        "link",
        "Скопировать ссылку",
        local_d36ac891.link,
        arg_3.share,
      ),
      fn_ce71d990(
        "download",
        "Скачать трек",
        local_d36ac891.download,
        arg_3.save,
      ),
    ),
  );
  let local_7 = (arg, arg_2, arg_3) =>
    arg.hasAttribute(arg_2) !== arg_3 && arg.toggleAttribute(arg_2, arg_3);
  return {
    transport: local_2,
    strip: local_6,
    draw() {
      let local = arg.isRecording ? "on" : arg.isArmed ? "armed" : "off";
      if (local.dataset.state !== local) {
        local.dataset.state = local;
      }
      local_3.forEach((arg, arg_2) => {
        local_7(arg, "data-shown", arg.pattern === arg_2);
        local_7(arg, "data-filled", !arg_2.isEmpty(arg_2));
        local_7(
          arg,
          "data-playing",
          !arg.paused && arg.playingPattern === arg_2,
        );
      });
      local_7(local_4, "data-shown", arg.isChained);
      let local_2 = String(arg_2.bpm);
      if (local_5.textContent !== local_2) {
        local_5.textContent = local_2;
      }
    },
  };
}
const local_f06debfc_42 = 44100;
const local_f06debfc_43 = 2;
const local_f06debfc_44 = 2;
function fn_950835bc(arg) {
  let local = [arg.getChannelData(0), arg.getChannelData(1)];
  let local_2 = arg.length * 4;
  let local_3 = new DataView(new ArrayBuffer(44 + local_2));
  let local_4 = (arg, arg_2) =>
    [...arg_2].forEach((arg, arg_2) =>
      local_3.setUint8(arg + arg_2, arg.charCodeAt(0)),
    );
  local_4(0, "RIFF");
  local_3.setUint32(4, 36 + local_2, true);
  local_4(8, "WAVEfmt ");
  local_3.setUint32(16, 16, true);
  local_3.setUint16(20, 1, true);
  local_3.setUint16(22, 2, true);
  local_3.setUint32(24, local_f06debfc_42, true);
  local_3.setUint32(28, local_f06debfc_42 * 4, true);
  local_3.setUint16(32, 4, true);
  local_3.setUint16(34, 16, true);
  local_4(36, "data");
  local_3.setUint32(40, local_2, true);
  for (let local = 0; local < arg.length; local++) {
    local.forEach((arg, arg_2) =>
      local_3.setInt16(
        44 + local * 4 + arg_2 * 2,
        Math.round(Math.min(1, Math.max(-1, arg[local])) * 32767),
        true,
      ),
    );
  }
  return new Blob([local_3], {
    type: "audio/wav",
  });
}
async function fn_69efc902(arg, arg_2, arg_3, arg_4) {
  let local = Array.from(
    {
      length: local_f06debfc_19,
    },
    (arg, arg_2) => arg_2,
  ).filter((arg) => !arg_2.isEmpty(arg));
  if (!local.length) {
    return;
  }
  let local_2 = Array.from(
    {
      length: local_f06debfc_44,
    },
    () => local,
  ).flat();
  let local_3 = local_ddff7a24(arg_2.bpm);
  let local_4 = local_7f9110bb(arg_2.bpm);
  let local_5 = new OfflineAudioContext(
    2,
    Math.ceil(
      (local_2.length * local_3 + local_f06debfc_43) * local_f06debfc_42,
    ),
    local_f06debfc_42,
  );
  let local_6 = new clazz_697bfc2b(local_5, arg);
  arg_3.forEach((arg, arg_2) => local_6.setVolume(arg_2, arg));
  let local_7 = arg.pads.length;
  local_2.forEach((arg, arg_2) => {
    for (let local = 0; local < local_f06debfc_17; local++) {
      let local = arg_2 * local_3 + local * local_4;
      local_6.movePit(arg_2.get(arg, local_7, local) > 0, local);
      arg.pads.forEach((arg, arg_2) => {
        let local = arg_2.get(arg, arg_2, local);
        if (local && !arg_4(arg_2)) {
          local_6.playStep(arg_2, local, local, local_4);
        }
      });
    }
  });
  local_6.movePit(false, local_2.length * local_3);
  return fn_950835bc(await local_5.startRendering());
}
const local_f06debfc_45 = 1800;
const local_f06debfc_46 = 1600;
const local_f06debfc_47 = 2000;
const local_f06debfc_48 = 40;
const local_f06debfc_49 = 0.54;
const local_c2eb771e = "Огнемёт";
const local_b1b45478 = {
  copied: "Ссылка скопирована",
  empty: "Сначала набейте бит",
  failed: "Не получилось сохранить",
};
const local_9bd555bd = fn_12887dfc("dynasty-beat", {
  beat: "",
});
function fn_c0cba0d0(arg) {
  let local = [
    ...arg.pads.map(({ tone: arg }) => {
      if (arg) {
        return local_f06debfc_6;
      }
      return local_f06debfc_20;
    }),
    1,
  ];
  let local_2 = fn_a8bf7e66(local, arg.bpm);
  let local_3 = new URLSearchParams(location.hash.slice(1)).get("beat");
  if (!local_3 || !local_2.decode(local_3)) {
    local_2.decode(local_9bd555bd.value.beat);
  }
  return local_2;
}
function fn_e36ee9d5(arg) {
  let local = document.createElement("a");
  local.href = URL.createObjectURL(arg);
  local.download = "dynasty-remix.wav";
  local.click();
  setTimeout(() => URL.revokeObjectURL(local.href), 10000);
}
function fn_ed19bdb2(arg, arg_2, arg_3) {
  let local = fn_d485015d();
  if (!local) {
    return;
  }
  let local_2 = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let local_3 = new clazz_997d8016(arg, arg_3);
  let local_4 = fn_e2363f67(arg, arg_2, local_3, local_2);
  let local_5 = fn_0eb7d761(arg, arg_3, local_3, local_4.colors, (arg) =>
    local_4.showNotes(arg),
  );
  let { root: local_6, stage: local_7 } = local;
  let local_8 = fn_adf2651f(local_6);
  let local_9 = arg.pads.findIndex(({ name: arg }) => arg === local_c2eb771e);
  let local_10 = 0;
  let local_11 = local_6.querySelector(".ytp-chrome-bottom");
  let local_12 = local_6.querySelector(".ytp-time-current");
  let local_13 = local_6.querySelector(".ytp-time-duration");
  let local_14 = new AbortController();
  let { signal: local_15 } = local_14;
  let local_16 = new Map();
  let local_17 = () => [0, 1, 2, 3].every((arg) => arg_3.isEmpty(arg));
  let local_18 = false;
  let local_19 = false;
  let local_20 = false;
  let local_21 = 0;
  let local_22 = (arg) => arg >= arg.pads.length;
  let local_23 = (arg, arg_2) => {
    if (
      !local_22(arg_2) &&
      local_5.instrument !== undefined &&
      arg_2 >= local_f06debfc_6
    ) {
      return;
    }
    local_16.set(arg, arg_2);
    local_4.flash(arg_2);
    local.wake();
    if (local_22(arg_2)) {
      local_3.hold(arg_2, true);
    } else if (local_5.instrument === undefined) {
      local_3.press(arg_2, 0);
    } else {
      local_3.press(local_5.instrument, arg_2);
    }
  };
  let local_24 = (arg) => {
    let local = local_16.get(arg);
    local_16.delete(arg);
    if (local === undefined || [...local_16.values()].includes(local)) {
      return;
    }
    if (local_22(local)) {
      local_3.hold(local, false);
    } else if (local_5.instrument === undefined) {
      local_3.release(local);
    } else if (![...local_16.values()].some((arg) => !local_22(arg))) {
      local_3.release(local_5.instrument);
    }
  };
  let local_25 = () => [...local_16.keys()].forEach(local_24);
  let local_26 = () => void arg_3.undo();
  let local_27 = async () => {
    if (local_17()) {
      return fn_02908f21(local_b1b45478.empty);
    }
    if (local_20) {
      return;
    }
    local_20 = true;
    try {
      let local = await fn_69efc902(arg, arg_3, local_3.volumes, (arg) =>
        local_3.isMutedPad(arg),
      );
      if (local) {
        fn_e36ee9d5(local);
      }
    } catch (error) {
      console.warn(String(error));
      fn_02908f21(local_b1b45478.failed);
    } finally {
      local_20 = false;
    }
  };
  let local_28 = fn_c1913d06(local_3, arg_3, {
    undo: local_26,
    save: () => void local_27(),
    share: () => {
      if (local_17()) {
        return fn_02908f21(local_b1b45478.empty);
      }
      let local = new URL(location.href);
      local.hash = `beat=${arg_3.encode()}`;
      navigator.clipboard.writeText(local.href).then(
        () => fn_02908f21(local_b1b45478.copied),
        () => fn_02908f21(local.href),
      );
    },
    clear() {
      arg_3.mark();
      arg_3.clear(local_3.pattern);
    },
    dice() {
      arg_3.mark();
      fn_8efa78d0(arg, arg_3, local_3.pattern);
      local_3.play();
    },
  });
  let local_29 = document.createElement("div");
  local_29.className = "ne-pads-desk";
  local_29.append(local_28.strip, local_5.element);
  let local_30 = () => {
    if (!local_18) {
      return local_4.resize(0);
    }
    let local = local_11?.offsetHeight ?? 48;
    let local_2 = local_5.layout(
      local_7.clientHeight * local_f06debfc_49 - local_f06debfc_48,
    );
    local_4.resize(local + local_2 + local_f06debfc_48);
  };
  let local_31 = (arg) => {
    local_21 = requestAnimationFrame(local_31);
    local_3.poll();
    if (local_9 >= 0 && local_3.hitCount(local_9) !== local_10) {
      local_10 = local_3.hitCount(local_9);
      local_8.fire();
    }
    local_4.draw(arg);
    if (!local_18) {
      return;
    }
    local_5.draw();
    local_28.draw();
    if (local_12) {
      local_12.textContent = local_02f1038d(local_3.currentTime);
    }
    if (local_13) {
      local_13.textContent = local_02f1038d(local_3.duration);
    }
  };
  let local_32 = setInterval(() => {
    let local = arg_3.encode();
    if (local === local_9bd555bd.value.beat) {
      return;
    }
    local_9bd555bd.value = {
      beat: local,
    };
    local_9bd555bd.save();
  }, local_f06debfc_47);
  let local_33 = () => {
    local_18 = true;
    local_6.setAttribute("data-ne-pads", "");
    local.takeOver(true);
    local_6
      .querySelector(".ytp-left-controls .ytp-time-display")
      ?.before(local_28.transport);
    local_6.append(local_29);
    local.onClose(() => void local_34());
    local_30();
    local_4.crack();
    fn_31ee8fe6();
  };
  let local_34 = async () => {
    if (local_19) {
      return;
    }
    local_19 = true;
    local_14.abort();
    clearTimeout(local_36);
    clearInterval(local_32);
    local_3.pause();
    local_29.remove();
    local_8.dispose();
    if (local_18) {
      await local_4.merge();
    }
    cancelAnimationFrame(local_21);
    local_35.disconnect();
    local_3.dispose();
    local_5.dispose();
    local_28.transport.remove();
    local_6.removeAttribute("data-ne-pads");
    local.close();
    local_6.addEventListener("click", () => fn_ed19bdb2(arg, arg_2, arg_3), {
      once: true,
    });
  };
  local_4.canvas.addEventListener(
    "pointerdown",
    (arg) => {
      if (arg.button) {
        return;
      }
      let local = local_4.padAt(arg.offsetX, arg.offsetY);
      if (local < 0) {
        return;
      }
      local_4.canvas.setPointerCapture(arg.pointerId);
      local_23(`pointer${arg.pointerId}`, local);
    },
    {
      signal: local_15,
    },
  );
  local_4.canvas.addEventListener(
    "pointermove",
    (arg) => {
      let local = local_4.padAt(arg.offsetX, arg.offsetY);
      local_4.canvas.toggleAttribute("data-hit", local >= 0);
      let local_2 = `pointer${arg.pointerId}`;
      let local_3 = local_16.get(local_2);
      if (
        local_5.instrument === undefined ||
        local_3 === undefined ||
        local < 0 ||
        local === local_3 ||
        local_22(local) ||
        local_22(local_3)
      ) {
        return;
      }
      local_23(local_2, local);
    },
    {
      signal: local_15,
    },
  );
  for (let local of ["pointerup", "pointercancel"]) {
    local_4.canvas.addEventListener(
      local,
      (arg) => local_24(`pointer${arg.pointerId}`),
      {
        signal: local_15,
      },
    );
  }
  for (let local of [local_4.canvas, local_29]) {
    local.addEventListener("contextmenu", (arg) => arg.preventDefault(), {
      signal: local_15,
    });
  }
  document.addEventListener(
    "keydown",
    (arg) => {
      let local = arg.target;
      if (
        !local_18 ||
        local.isContentEditable ||
        local.closest("input, textarea")
      ) {
        return;
      }
      if ((arg.ctrlKey || arg.metaKey) && arg.code === "KeyZ") {
        arg.preventDefault();
        return local_26();
      }
      if (arg.ctrlKey || arg.metaKey || arg.altKey) {
        return;
      }
      let local_2 = fn_d234be5f(arg.code, arg.pads.length);
      if (arg.repeat || local_2 < 0) {
        return;
      }
      arg.preventDefault();
      local_23(arg.code, local_2);
    },
    {
      signal: local_15,
    },
  );
  document.addEventListener("keyup", (arg) => local_24(arg.code), {
    signal: local_15,
  });
  addEventListener("blur", local_25, {
    signal: local_15,
  });
  local_7.append(local_4.canvas);
  local.load(local_3);
  local_6.classList.add("playing-mode");
  let local_35 = new ResizeObserver(local_30);
  local_35.observe(local_7);
  local_30();
  local_21 = requestAnimationFrame(local_31);
  let local_36 = setTimeout(local_33, local_2 ? 400 : local_f06debfc_46);
}
function fn_4d465c2d() {
  let local = document.createElement("div");
  local.className = "ne-pads-loading";
  local.append(
    Object.assign(new Image(), {
      src: local_54243c6d,
      alt: "",
    }),
  );
  document.querySelector("ytd-watch-flexy #movie_player")?.append(local);
  return () => {
    local.dataset.done = "";
    setTimeout(() => local.remove(), 400);
  };
}
(async () => {
  let local = fn_4d465c2d();
  try {
    let [local, local_2] = await Promise.all([fn_21599627(), fn_b16fecec()]);
    let local_3 = fn_c0cba0d0(local);
    await new Promise((arg) => setTimeout(arg, local_f06debfc_45));
    fn_ed19bdb2(local, local_2, local_3);
  } finally {
    local();
  }
})().catch((arg) => console.warn(String(arg)));
