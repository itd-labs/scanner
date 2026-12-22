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
const local_13bb4722 = (arg) =>
  `${Math.floor((arg || 0) / 60)}:${String(Math.floor((arg || 0) % 60)).padStart(2, "0")}`;
const local_825f2587 = (arg) => Math.min(1, Math.max(0, arg));
function fn_64b8ef7b() {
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
    let local_3 = local_13bb4722(local_22.currentTime);
    if (local_13.textContent !== local_3) {
      local_13.textContent = local_3;
    }
    let local_4 = local_13bb4722(local_22.duration);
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
const local_cea4d143 = "./assets/clip.mp4";
const local_6ff4ce30 = "./assets/layers.mp4";
function fn_ae2765bc(arg, arg_2 = 0.3, arg_3 = 15) {
  if (arg <= 0) {
    return 0;
  }
  let local = arg_2 * arg_3;
  let local_2 = arg_3 * Math.sqrt(1 - arg_2 * arg_2);
  return (
    1 -
    Math.exp(-local * arg) *
      (Math.cos(local_2 * arg) + (local / local_2) * Math.sin(local_2 * arg))
  );
}
function fn_fe8f2c82(arg, arg_2 = 0.12, arg_3 = 5.5) {
  if (arg <= 0) {
    return 1;
  }
  return (
    Math.exp(-arg_3 * arg) * Math.abs(Math.cos((Math.PI / 2 / arg_2) * arg))
  );
}
function fn_67bd9ac2(arg, arg_2, arg_3) {
  let local = Math.ceil(arg * 60);
  return Array.from(
    {
      length: local + 1,
    },
    (arg, arg_2) => arg_3(arg_2((arg_2 / local) * arg)),
  );
}
const local_1512711b = (arg, arg_2 = 0.25, arg_3 = 18) =>
  fn_ae2765bc(arg, arg_2, arg_3) - fn_ae2765bc(arg - 0.09, arg_2, arg_3);
const local_70a3f540 = (arg) =>
  Math.sin(arg * Math.PI * 2 * 6) * Math.exp(-arg * 4.5);
const local_ffd9fb21 = {
  hands: 1.68,
  reach: 19.45,
  putBack: 23.25,
  shrug: 43.2,
  scare: 46.34,
  maybe: 31.44,
  unfinished: 62.42,
  finish: 62.96,
  finished: 64.58,
  seeYou: 77.3,
  write: 14.06,
  wrote: 14.46,
  unwrite: 17.4,
  control: 34.2,
  snap: 38.8,
  clap: 44.05,
  stop: 49,
  rewrite: 53.3,
  rewrote: 53.72,
  refuse: 58.14,
  back: 59.6,
  comeBack: 60.68,
  decided: 65.48,
  typeN: 67.2,
  typeE: 67.54,
  leave: 71.4,
  like: 73.5,
  subscribe: 75.4,
  silence: 79.4,
  creep: 80.2,
  calm: 87.3,
  pit: 89.88,
  screamer: 89.92,
};
const local_f06debfc_5 = 1.7777777777777777;
const local_f06debfc_6 = 0.22;
const local_f06debfc_7 = 0.012;
const local_f06debfc_8 = 0.016;
const local_f06debfc_9 = 0.025;
const local_f06debfc_10 = 0.09;
const local_f06debfc_11 = 0.1;
const local_f06debfc_12 = 0.32;
const local_f06debfc_13 = 0.4;
const local_825f2587_2 = (arg) => Math.min(1, Math.max(0, arg));
const local_582ec1c9 = (arg, arg_2, arg_3) => arg + (arg_2 - arg) * arg_3;
function fn_b1f36ecd(arg) {
  if (arg < local_ffd9fb21.snap) {
    return 0;
  }
  if (arg < local_ffd9fb21.clap) {
    return fn_ae2765bc(arg - local_ffd9fb21.snap, 0.38, 17);
  }
  return fn_fe8f2c82(arg - local_ffd9fb21.clap);
}
const local_45d6b17a = (arg) =>
  arg >= local_ffd9fb21.snap && arg < local_ffd9fb21.clap + 0.2;
const local_5fc1365f = (arg) =>
  local_825f2587_2(
    (arg - local_ffd9fb21.creep) / (local_ffd9fb21.calm - local_ffd9fb21.creep),
  ) ** 1.6;
const local_f06debfc_14 = 0.5;
function fn_a871d307(arg) {
  let local =
    0.5 *
    (fn_ae2765bc(arg - local_ffd9fb21.control, 0.5, 14) -
      local_825f2587_2((arg - local_ffd9fb21.snap) / 0.3));
  let local_2 =
    0.55 *
    (local_825f2587_2((arg - local_ffd9fb21.stop) / 1.2) -
      local_825f2587_2((arg - local_ffd9fb21.refuse - 0.5) / 1.2));
  let local_3 =
    1.4 *
    local_825f2587_2(
      (arg - local_ffd9fb21.creep) /
        (local_ffd9fb21.calm - local_ffd9fb21.creep),
    ) **
      2 *
    (1 - local_825f2587_2((arg - local_ffd9fb21.calm) / local_f06debfc_14));
  return Math.max(0, local) + local_2 + local_3;
}
function fn_47fc201f(arg, arg_2) {
  let local = Math.min(1, local_f06debfc_5 / arg_2);
  let local_2 = Math.min(1, arg_2 / local_f06debfc_5);
  let local_3 = (1 - local) / 2;
  let local_4 = (1 - local_2) / 2;
  let local_5 = fn_b1f36ecd(arg);
  let local_6 = Math.min(local_5, 1);
  let local_7 =
    arg < local_ffd9fb21.snap
      ? local_825f2587_2(
          (arg - (local_ffd9fb21.snap - local_f06debfc_6)) / local_f06debfc_6,
        ) ** 2
      : 0;
  let local_8 =
    local_825f2587_2(
      (arg - (local_ffd9fb21.clap - local_f06debfc_13)) / local_f06debfc_13,
    ) ** 2;
  let local_9 =
    0.5 -
    ((local_f06debfc_8 + Math.max(0, local_5 - 1) * local_f06debfc_10) *
      (1 - 0.85 * local_8)) /
      2 -
    local_f06debfc_7;
  let local_10 = (local * 0.06 * local_7) / 2;
  let local_11 = (arg, arg_2, arg_3, arg_4) => [
    local_3 + local * local_582ec1c9(arg, arg_3, local_6),
    local *
      (local_582ec1c9(arg_2, arg_4, local_6) -
        local_582ec1c9(arg, arg_3, local_6)),
  ];
  let [local_12, local_13] = local_11(
    local_10 / local,
    1 - local_10 / local,
    local_f06debfc_7,
    local_f06debfc_7 + local_9,
  );
  let [local_14, local_15] = local_11(
    local_10 / local,
    1 - local_10 / local,
    1 - local_f06debfc_7 - local_9,
    1 - local_f06debfc_7,
  );
  let local_16 = local_4 + local_2 * local_f06debfc_9 * local_6;
  let local_17 = local_2 * (1 - 2 * local_f06debfc_9 * local_6);
  let local_18 =
    arg < local_ffd9fb21.snap || arg >= local_ffd9fb21.clap
      ? 0
      : local_f06debfc_11 *
        Math.max(
          Math.exp(-(arg - local_ffd9fb21.snap) / local_f06debfc_12),
          local_8,
        );
  return {
    copies: [
      [local_12, local_16, local_13, local_17],
      [local_14, local_16, local_15, local_17],
    ],
    neck: local_18,
    round: Math.min(1, local_6 * 3),
  };
}
function fn_fbd553df(arg) {
  let local = Math.max(1, local_f06debfc_5 / arg);
  let local_2 = Math.max(1, arg / local_f06debfc_5);
  return [(1 - local) / 2, (1 - local_2) / 2, local, local_2];
}
const local_04146e4e = (arg) =>
  Math.max(
    0,
    fn_ae2765bc(arg - local_ffd9fb21.stop, 0.4, 12) -
      fn_ae2765bc(arg - (local_ffd9fb21.refuse + 0.5), 0.6, 14),
  );
const local_604cadca = (arg, arg_2) =>
  fn_ae2765bc(arg - arg_2, 0.5, 14) *
  (1 - local_825f2587_2((arg - local_ffd9fb21.silence) / 0.8));
const local_b8673729 = [
  [8.05, 9.3, 0],
  [25.2, 25.9, 1],
  [77.3, 80.2, 0],
];
const local_df433583 = [
  local_ffd9fb21.scare + 0.04,
  local_ffd9fb21.scare + 0.12,
];
const local_df433583_2 = [
  local_ffd9fb21.maybe + 0.06,
  local_ffd9fb21.maybe + 0.18,
];
const local_98b32d65 = [
  {
    at: local_ffd9fb21.snap,
    type: "center",
    source: [0.215, 0.3, 0.012, 0.02],
    palette: "colorful",
  },
  {
    at: local_ffd9fb21.clap,
    type: "center",
    source: [0.494, 0.34, 0.012, 0.02],
    palette: "sunset",
  },
];
const local_f06debfc_15 = 34;
function fn_7196e069(arg) {
  let local = arg?.cloneNode(true);
  if (!arg || !local) {
    return null;
  }
  local.style.display = "none";
  arg.after(local);
  return local;
}
function fn_2ab6770f(arg, arg_2) {
  let local = arg.root.querySelector(".ytp-progress-bar-container");
  let local_2 = arg_2 ? arg.root.querySelector(".ytp-play-progress") : null;
  let local_3 = arg_2
    ? arg.root.querySelector(".ytp-scrubber-container")
    : null;
  let local_4 = fn_7196e069(local_2);
  let local_5 = fn_7196e069(local_3);
  if (local_4) {
    local_4.style.transformOrigin = "100% 0";
  }
  let local_6 = false;
  let local_7 = arg.root.querySelector(".ytp-volume-area");
  let local_8 = local_7?.querySelector(".ytp-volume-panel");
  let local_9 = local_8?.querySelector(".ytp-volume-slider");
  let local_10 = local_9?.querySelector(".ytp-volume-slider-handle");
  let local_11 = local_8?.clientWidth || 52;
  let local_12 = false;
  let local_13 = arg.root.querySelector(".ytp-time-current");
  let local_14 = local_13?.cloneNode();
  if (local_14) {
    local_14.style.display = "none";
    local_13?.after(local_14);
  }
  let local_15 = false;
  return {
    show(arg, arg_2, arg_3, arg_4) {
      if (local && local_3 && local_4 && local_5) {
        if (local_6 !== (arg_3 && local_45d6b17a(arg))) {
          local_6 = !local_6;
          for (let local of [local_4, local_5]) {
            local.style.display = local_6 ? "" : "none";
          }
          local.toggleAttribute("data-ne-drag", local_6);
          arg.wake();
        }
        if (local_6) {
          let local = arg_2 ? Math.min(1, arg / arg_2) : 0;
          local_4.style.transform = `scaleX(${local})`;
          local_5.style.transform = `translateX(${(1 - local) * local.clientWidth}px)`;
        }
      }
      if (local_13 && local_14) {
        if (
          local_15 !==
          (arg >= local_ffd9fb21.unfinished && arg < local_ffd9fb21.finished)
        ) {
          local_15 = !local_15;
          local_14.style.display = local_15 ? "" : "none";
          local_13.style.display = local_15 ? "none" : "";
          if (local_15) {
            arg.wake();
          }
        }
        let local = `-${local_13bb4722(arg_2 - arg)}`;
        if (local_15 && local_14.textContent !== local) {
          local_14.textContent = local;
        }
      }
      if (!local_7 || !local_8 || !local_9 || !local_10) {
        return;
      }
      let local =
        arg < local_ffd9fb21.screamer && !arg_4 ? local_5fc1365f(arg) : 0;
      if (local > 0 !== local_12) {
        local_12 = local > 0;
        local_7.toggleAttribute("data-ne-drag", local_12);
        arg.wake();
      }
      let local_2 = Math.round(local * local_f06debfc_15);
      local_10.style.translate = `${local_2}px`;
      for (let local of [local_8, local_9]) {
        local.style.width = local > 0 ? `${local_11 + local_2}px` : "";
      }
    },
  };
}
const local_8ac14ad4 = "./assets/dread.mp3";
const local_f06debfc_16 = 0.15;
const local_f06debfc_17 = 6.5;
const local_7f208d1d = "ne-not-here-pit";
function fn_e2731539(arg, arg_2, arg_3) {
  let local = new Audio(local_8ac14ad4);
  local.preload = "auto";
  let local_2 = new AbortController();
  let local_3 = false;
  let local_4 = (arg) => {
    if (!arg.isTrusted || !local.paused) {
      return;
    }
    local_3 = true;
    local.muted = true;
    let local = () => {
      local_3 = false;
      local.muted = arg_2.muted;
    };
    local.play().then(() => {
      local_2.abort();
      local.pause();
      local();
    }, local);
  };
  for (let local of ["pointerdown", "touchend", "keydown"]) {
    addEventListener(local, local_4, {
      capture: true,
      passive: true,
      signal: local_2.signal,
    });
  }
  let local_5;
  let local_6 = false;
  let local_7 = () => local_5 !== undefined;
  let local_8 = () => {
    clearTimeout(local_5);
    local_5 = undefined;
    arg.classList.remove(local_7f208d1d);
  };
  let local_9 = () => {
    if (!local_7()) {
      return;
    }
    let local = arg.querySelector(".ytp-progress-bar-container");
    let local_2 = arg.querySelector(".ytp-play-progress");
    let local_3 = arg.querySelector(".ytp-scrubber-container");
    let local_4 = arg.querySelector(".ytp-time-current");
    let local_5 = arg.querySelector(".ytp-time-duration");
    if (local_2) {
      local_2.style.transform = "scaleX(1)";
    }
    if (local_3 && local) {
      local_3.style.transform = `translateX(${local.clientWidth}px)`;
    }
    if (local_4 && local_5) {
      local_4.textContent = local_5.textContent;
    }
    arg_3(true);
  };
  arg_2.addEventListener("pause", local_9);
  arg_2.addEventListener("seeked", local_9);
  arg_2.addEventListener("seeking", () => {
    if (local_6) {
      return local_9();
    }
    return local_8();
  });
  arg_2.addEventListener("seeked", () => (local_6 = false));
  arg_2.addEventListener("play", local_8);
  return {
    isEnded: local_7,
    end() {
      if (arg_2.paused) {
        return;
      }
      local_5 = setTimeout(() => {
        local_8();
        arg_2.play().catch(() => {});
      }, local_f06debfc_17 * 1000);
      arg.classList.add(local_7f208d1d);
      arg_2.pause();
      local_6 = true;
      arg_2.currentTime = local_ffd9fb21.screamer;
      local.currentTime = local_ffd9fb21.pit - local_ffd9fb21.creep;
      local.play().catch(() => {});
    },
    show(arg) {
      local.muted = local_3 || arg_2.muted;
      local.volume = arg_2.volume;
      if (local_7()) {
        return;
      }
      let local = arg >= local_ffd9fb21.creep && arg < local_ffd9fb21.pit;
      if (local && !arg_2.paused) {
        let local = arg - local_ffd9fb21.creep;
        if (Math.abs(local.currentTime - local) > local_f06debfc_16) {
          local.currentTime = local;
        }
        if (local.paused) {
          local.play().catch(() => {});
        }
      } else if (
        !local.paused &&
        (arg < local_ffd9fb21.creep ||
          (local && arg_2.paused) ||
          arg > local_ffd9fb21.screamer + 1)
      ) {
        local.pause();
      }
    },
  };
}
function fn_4c7baf52(arg, arg_2, arg_3) {
  let local = arg.querySelector(".ytp-autonav-endscreen-countdown-overlay");
  if (!local) {
    return () => {};
  }
  let local_2 = (arg) => local.querySelector(arg);
  let local_3 = `https://www.youtube.com/watch?v=${new URLSearchParams(location.search).get("v") ?? ""}`;
  let local_4 = (arg) => document.querySelector(arg)?.textContent?.trim() ?? "";
  let local_5 = (arg, arg_2) => {
    let local = local_2(arg);
    if (local) {
      local.textContent = arg_2;
    }
  };
  local_5(
    ".ytp-autonav-endscreen-upnext-title",
    local_4("ytd-watch-metadata #title h1"),
  );
  local_5(
    ".ytp-autonav-endscreen-upnext-author",
    local_4("ytd-watch-metadata #owner #channel-name a"),
  );
  let local_6 = local_2(".ytp-autonav-endscreen-upnext-thumbnail");
  if (local_6) {
    local_6.style.backgroundImage = `url("${arg_3}")`;
  }
  for (let local of local.querySelectorAll("a")) {
    local.href = local_3;
  }
  let local_7 = local_2(".ytp-autonav-endscreen-button-container");
  if (local_7) {
    local_7.style.display = "";
  }
  let local_8 = arg.querySelector(".iv-branding");
  let local_9 = (arg) => {
    local.style.display = arg ? "" : "none";
    if (local_8) {
      local_8.style.visibility = arg ? "hidden" : "";
    }
    arg.classList.toggle("ytp-autonav-endscreen-cancelled-state", !arg);
  };
  local_2(".ytp-autonav-endscreen-upnext-cancel-button")?.addEventListener(
    "click",
    () => local_9(false),
  );
  arg_2.addEventListener("ended", () => local_9(true));
  for (let local of ["play", "seeking"]) {
    arg_2.addEventListener(local, () => local_9(false));
  }
  return local_9;
}
const local_9d0a0ebf = "ytd-watch-metadata like-button-view-model button";
const local_7dd2844c = `${local_9d0a0ebf} .ytSpecButtonShapeNextButtonTextContent`;
const local_25824f99 = "ytd-watch-metadata ytd-subscribe-button-renderer";
const local_ed613551 = "ytd-watch-metadata #owner-sub-count";
const local_f06debfc_18 = 0.22;
const local_f06debfc_19 = 0.3;
const local_f06debfc_20 = 1.8;
const local_1c83b211 = {
  "тыс.": 1000,
  млн: 1000000,
  млрд: 1000000000,
};
const local_956e13ed = {
  one: "подписчик",
  few: "подписчика",
  many: "подписчиков",
};
function fn_09baec35(arg, arg_2) {
  let local = arg_2.match(/(\d[\d\s ]*\d|\d)\s*пользовател/);
  let local_2 = arg.match(/^([\d\s,.]*\d)\s*(тыс\.|млн|млрд)?/);
  let local_3 = local?.[1] ?? local_2?.[1];
  if (!local_3) {
    return null;
  }
  let local_4 = local ? "" : (local_2?.[2] ?? "");
  let local_5 =
    Math.round(
      parseFloat(local_3.replace(/[\s ]/g, "").replace(",", ".")) *
        (local_1c83b211[local_4] ?? 1),
    ) + 1;
  let local_6 = local_5.toLocaleString("ru-RU");
  if (!arg.includes("подписчик")) {
    return local_6;
  }
  let local_7 = new Intl.PluralRules("ru").select(local_5);
  return `${local_6} ${local_956e13ed[local_7] ?? local_956e13ed.many}`;
}
const local_c18a25af = (arg) => 1 - (1 - Math.min(1, Math.max(0, arg))) ** 3;
function fn_38b73123(arg, arg_2, arg_3) {
  let local = arg?.textContent ?? "";
  let local_2 = arg && fn_09baec35(local.trim(), arg_2);
  if (!arg || !local_2) {
    return null;
  }
  let local_3 = Object.assign(document.createElement("span"), {
    className: "ne-not-here-roll",
  });
  let local_4 = document.createElement("span");
  for (let local of [local, local_2, local]) {
    local_4.append(
      Object.assign(document.createElement("span"), {
        textContent: local,
      }),
    );
  }
  local_3.append(local_4);
  let local_5 = -1;
  let local_6 = [0, 0];
  return {
    show(arg) {
      let local =
        local_c18a25af((arg - arg_3) / local_f06debfc_19) +
        local_c18a25af(
          (arg - arg_3 - local_f06debfc_19 - local_f06debfc_20) /
            local_f06debfc_19,
        );
      if (!(local > 0 && local < 2)) {
        if (local_5 !== -1) {
          arg.replaceChildren(local);
          local_5 = -1;
        }
        return;
      }
      if (local_5 === -1) {
        let local = document.createRange();
        local.selectNodeContents(arg);
        let local_2 = local.getBoundingClientRect().width;
        local_3.style.width = `${local_2}px`;
        arg.replaceChildren(local_3);
        local_3.style.height = `${local_4.firstElementChild?.getBoundingClientRect().height ?? 0}px`;
        let local_3 = local_4.children[1];
        if (local_3) {
          local_3.textContent =
            local_3.scrollWidth > arg.clientWidth && arg.clientWidth
              ? local_2.replace(/\s+\D+$/, "")
              : local_2;
        }
        local_6 = [local_2, Math.max(local_2, local_3?.scrollWidth ?? 0)];
      }
      if (local !== local_5) {
        local_5 = local;
        local_4.style.translate = `0 ${(-local * 100) / 3}%`;
        let [local, local_2] = local_6;
        local_3.style.width = `${local + (local_2 - local) * Math.min(local, 2 - local)}px`;
      }
    },
  };
}
function fn_275b936f(arg) {
  let local = arg.search(/Zm/i);
  if (local > 0) {
    return arg.slice(0, local + 1);
  }
  return arg;
}
function fn_16d2cbfb(arg) {
  let local = document.querySelector(local_9d0a0ebf);
  let local_2 = local?.querySelector("path");
  let local_3 = local_2?.getAttribute("d") ?? "";
  let local_4 = fn_38b73123(
    document.querySelector(local_7dd2844c),
    local?.getAttribute("aria-label") ?? "",
    local_ffd9fb21.like + local_f06debfc_18,
  );
  let local_5 = document.querySelector(local_25824f99);
  let local_6 = local_5?.querySelector("#subscribe-button-shape");
  let local_7 = local_5?.querySelector("#notification-preference-button");
  let local_8 = fn_38b73123(
    document.querySelector(local_ed613551),
    "",
    local_ffd9fb21.subscribe + local_f06debfc_18,
  );
  let local_9 = false;
  let local_10 = false;
  local?.addEventListener(
    "click",
    (arg) => {
      if (arg.currentTime >= local_ffd9fb21.like) {
        return;
      }
      arg.preventDefault();
      arg.stopImmediatePropagation();
      local.animate(
        fn_67bd9ac2(0.8, local_1512711b, (arg) => ({
          transform: `scale(${1 + arg * 0.18})`,
        })),
        {
          duration: 800,
        },
      );
    },
    {
      capture: true,
    },
  );
  return {
    show(arg) {
      if (
        local &&
        local_2 &&
        local_9 !== arg >= local_ffd9fb21.like + local_f06debfc_18
      ) {
        local_9 = !local_9;
        local.setAttribute("aria-pressed", String(local_9));
        local_2.setAttribute("d", local_9 ? fn_275b936f(local_3) : local_3);
      }
      local_4?.show(arg);
      if (
        local_5 &&
        local_6 &&
        local_7 &&
        local_10 !== arg >= local_ffd9fb21.subscribe + local_f06debfc_18
      ) {
        local_10 = !local_10;
        local_5.toggleAttribute("subscribed", local_10);
        local_6.toggleAttribute("invisible", local_10);
        local_7.toggleAttribute("invisible", !local_10);
      }
      local_8?.show(arg);
    },
  };
}
function fn_de654d21(arg) {
  arg?.animate(
    fn_67bd9ac2(0.9, local_1512711b, (arg) => ({
      transform: `scale(${1 - arg * 0.22})`,
    })),
    {
      duration: 900,
    },
  );
}
const local_f090a36f = local_9d0a0ebf;
const local_d877d2f4 = `${local_25824f99} #subscribe-button-shape button`;
const local_43a4d3a5 = `${local_25824f99} #notification-preference-button button`;
const local_0c64daa5 = "не";
const local_f06debfc_21 = 0.12;
const local_f06debfc_22 = 0.5;
const local_f06debfc_23 = 0.3;
const local_f06debfc_24 = 0.06;
const local_d0828e1c = "Ты куда?";
const local_f06debfc_25 = 90;
const local_c93cb3d3 = [
  local_ffd9fb21.rewrite - 1,
  local_ffd9fb21.refuse + 1.2,
];
const local_5a9a93f9 = "ytd-masthead input[name=search_query]";
const local_774d25cd = "ytd-comment-simplebox-renderer #simplebox-placeholder";
const local_2c07b0be =
  "ytd-watch-metadata #title h1 yt-formatted-string, #secondary h3 .ytAttributedStringHost";
const local_f19c6c60 = [
  [local_ffd9fb21.write - 0.66, "y"],
  [local_ffd9fb21.write - 0.54, "yt"],
  [local_ffd9fb21.write - 0.24, "y"],
  [local_ffd9fb21.write - local_f06debfc_21, ""],
  [local_ffd9fb21.write, local_0c64daa5.slice(0, 1)],
  [local_ffd9fb21.wrote, local_0c64daa5],
  [local_ffd9fb21.unwrite, local_0c64daa5.slice(0, 1)],
  [local_ffd9fb21.unwrite + local_f06debfc_21, ""],
  [local_ffd9fb21.rewrote - local_f06debfc_21 * 2, local_0c64daa5.slice(0, 1)],
  [local_ffd9fb21.rewrote, local_0c64daa5],
  [local_ffd9fb21.refuse + 0.7, local_0c64daa5.slice(0, 1)],
  [local_ffd9fb21.refuse + 0.7 + local_f06debfc_21, ""],
];
const local_6fe85783 = [
  [
    local_ffd9fb21.write - 0.66 - local_f06debfc_22,
    local_ffd9fb21.unwrite + local_f06debfc_21 + local_f06debfc_22,
  ],
  [
    local_ffd9fb21.rewrote - local_f06debfc_21 * 2 - local_f06debfc_22,
    local_ffd9fb21.refuse + 0.7 + local_f06debfc_21 + local_f06debfc_22,
  ],
];
function fn_24536a8f(arg) {
  let local = "";
  for (let [local, local_2] of local_f19c6c60) {
    if (arg >= local) {
      local = local_2;
    }
  }
  return local;
}
function fn_95c06f71(arg) {
  let local = document.createRange();
  local.selectNodeContents(arg);
  return [...local.getClientRects()].filter(({ width: arg }) => arg > 0).at(-1);
}
function fn_80a83edf(arg) {
  let local;
  return (arg) => {
    let local = arg && fn_95c06f71(arg);
    if (arg) {
      local = local;
    }
    let local_2 = document.querySelector(".ne-was-here");
    if (!local_2 || !local || !local) {
      return;
    }
    let local_3 = local_2.getBoundingClientRect();
    let local_4 =
      Math.abs(
        local_3.top + local_3.height / 2 - (local.top + local.height / 2),
      ) < local_3.height && local_3.left >= local.right - 8;
    local_2.style.translate =
      local_4 && local.top === local.top
        ? `${local.right - local.right}px 0`
        : "";
  };
}
const local_bdc9af6f = (arg) =>
  local_6fe85783.some(([arg, arg_2]) => arg >= arg && arg < arg_2);
function fn_1d043354() {
  let local = document.createElement("i");
  local.className = "ne-not-here-caret";
  return local;
}
function fn_f740f77a(arg) {
  let local = fn_1d043354();
  local.hidden = true;
  let local_2 = arg.parentElement;
  if (!local_2) {
    return () => {};
  }
  local_2.style.position = "relative";
  local_2.append(local);
  let local_3 = document.createElement("canvas").getContext("2d");
  return (arg) => {
    local.hidden = arg === null;
    if (arg === null || !local_3) {
      return;
    }
    let local = getComputedStyle(arg);
    local_3.font = local.font;
    local.style.left = `${arg.offsetLeft + parseFloat(local.paddingLeft) + local_3.measureText(arg).width}px`;
    local.style.top = `${arg.offsetTop + arg.offsetHeight / 2}px`;
  };
}
function fn_2e00e581() {
  let local = document.querySelector(local_5a9a93f9);
  let local_2 = local && fn_f740f77a(local);
  let local_3 = document.querySelector(local_774d25cd);
  let local_4 = local_3?.textContent ?? "";
  let local_5 = fn_1d043354();
  let local_6 = [...document.querySelectorAll(local_2c07b0be)].map((arg) => ({
    node: arg,
    was: arg.textContent ?? "",
    mark: fn_1d043354(),
    shown: "",
  }));
  let local_7 = fn_80a83edf(local_6[0]?.node);
  let local_8 = [
    local?.closest("yt-searchbox") ?? local,
    local_3?.closest("#placeholder-area") ?? local_3,
  ].filter((arg) => arg !== null);
  let local_9 = document.title;
  let local_10 = local_9;
  let local_11 = "";
  let local_12 = "";
  let local_13 = 0;
  let local_14 = 0;
  local?.addEventListener("input", (arg) => {
    if (
      !arg.isTrusted ||
      local_13 < local_c93cb3d3[0] ||
      local_13 >= local_c93cb3d3[1] ||
      local_14
    ) {
      return;
    }
    local_14 = window.setInterval(() => {
      let local = fn_24536a8f(local_13);
      if (local.value.length > local.length) {
        local.value = local.value.slice(0, -1);
      }
      if (local.value.length <= local.length) {
        local.value = local;
        clearInterval(local_14);
        local_14 = 0;
      }
    }, local_f06debfc_25);
  });
  document.addEventListener(
    "visibilitychange",
    () => (document.title = document.hidden ? local_d0828e1c : local_10),
  );
  let local_15 = (arg) => {
    let local = fn_24536a8f(arg);
    let local_2 = local_bdc9af6f(arg);
    return {
      text: local,
      isTyping: local_2,
      key: `${local}:${local_2}`,
    };
  };
  return {
    show(arg) {
      local_13 = arg;
      let { text: local, isTyping: local_2, key: local_3 } = local_15(arg);
      if (local && local_3 !== local_11) {
        local_11 = local_3;
        local.value = local;
        local_2?.(local_2 ? local : null);
      }
      let local_4 = local_15(arg - local_f06debfc_23);
      if (local_3 && local_4.key !== local_12) {
        local_12 = local_4.key;
        local_3.classList.toggle("ne-not-here-typed", !!local_4.text);
        if (local_4.isTyping) {
          local_3.replaceChildren(
            local_4.text,
            local_5,
            local_4.text ? "" : local_4,
          );
        } else {
          local_3.textContent = local_4.text || local_4;
        }
      }
      local_6.forEach((arg, arg_2) => {
        let local = local_15(arg - arg_2 * local_f06debfc_24);
        if (local.key === arg.shown) {
          return;
        }
        arg.shown = local.key;
        let local_2 = local.text && `${local.text.toUpperCase()} `;
        if (arg_2 === 0 && arg.node.textContent === arg.was) {
          local_7(true);
        }
        if (local.isTyping) {
          arg.node.replaceChildren(local_2, arg.mark, arg.was);
        } else {
          arg.node.textContent = local_2 + arg.was;
        }
        if (arg_2 === 0) {
          local_7(false);
        }
      });
      let local_5 = local && `${local.toUpperCase()} `;
      if (local_10 !== local_5 + local_9) {
        local_10 = local_5 + local_9;
        if (!document.hidden) {
          document.title = local_10;
        }
      }
    },
    refuse() {
      for (let local of local_8) {
        local.animate(
          fn_67bd9ac2(0.9, local_70a3f540, (arg) => ({
            transform: `translateX(${arg * 26}px)`,
          })),
          {
            duration: 900,
          },
        );
      }
    },
  };
}
const local_e13a3773 = "ytd-comment-thread-renderer";
const local_f06debfc_26 = 0.14;
const local_78effd7e =
  "ytd-watch-metadata ytd-video-owner-renderer #avatar img";
function fn_c2238251(arg, arg_2, arg_3) {
  let local = document.querySelector(local_78effd7e);
  let local_2 = local?.src ?? "";
  let local_3 = false;
  let local_4 = [...document.querySelectorAll(local_e13a3773)].map(
    (arg, arg_2) => {
      let local = arg.querySelector("#content-text .ytAttributedStringHost");
      let local_2 = arg.querySelector("#author-thumbnail img");
      return {
        text: local,
        face: local_2,
        said: local?.innerHTML ?? "",
        looked: local_2?.src ?? "",
        still: arg[arg_2 % arg.length] ?? "",
        isTaken: false,
      };
    },
  );
  return {
    show(arg) {
      let local = arg >= arg_2 && arg < arg_3;
      if (local && arg[0] && local !== local_3) {
        local_3 = local;
        local.src = local ? arg[0] : local_2;
        Object.assign(
          local.style,
          local
            ? {
                height: "100%",
                objectFit: "cover",
              }
            : {
                height: "",
                objectFit: "",
              },
        );
      }
      local_4.forEach((arg, arg_2) => {
        let local =
          arg >= arg_2 + arg_2 * local_f06debfc_26 &&
          arg < arg_3 + arg_2 * local_f06debfc_26;
        if (local === arg.isTaken) {
          return;
        }
        arg.isTaken = local;
        if (arg.text) {
          if (local) {
            arg.text.textContent = local_0c64daa5;
          } else {
            arg.text.innerHTML = arg.said;
          }
        }
        if (arg.face) {
          arg.face.src = local ? arg.still : arg.looked;
        }
      });
    },
  };
}
const local_49439fbf = {
  contrast: 0.35,
  lift: 0.02,
  saturation: 0.92,
  tint: [1.01, 1, 0.98],
  shadows: [-0.012, 0.006, 0.022],
  highlights: [0.03, 0.012, -0.02],
  bleach: 0,
  halation: 0.25,
  grain: 0.012,
  vignette: 0,
  bars: 0,
  fisheye: 0.08,
};
const local_49439fbf_2 = {
  contrast: 0.68,
  lift: 0,
  saturation: 1.32,
  tint: [1.06, 1, 0.9],
  shadows: [-0.045, 0.012, 0.055],
  highlights: [0.075, 0.03, -0.055],
  bleach: 0,
  halation: 0.45,
  grain: 0.012,
  vignette: 0,
  bars: 0,
  fisheye: 0.2,
};
const local_49439fbf_3 = {
  contrast: 0.55,
  lift: 0.01,
  saturation: 0.78,
  tint: [1.02, 1, 0.95],
  shadows: [-0.02, 0.012, 0.004],
  highlights: [0.03, 0.016, -0.012],
  bleach: 0,
  halation: 0.15,
  grain: 0.04,
  vignette: 0,
  bars: 0,
  fisheye: 0.22,
};
const local_abd7324b = {
  contrast: 0.4,
  lift: 0.02,
  saturation: 1.2,
  tint: [1.05, 1.03, 0.84],
  shadows: [-0.02, 0.04, -0.012],
  highlights: [0.065, 0.03, -0.045],
  bleach: 0,
  halation: 0.5,
  grain: 0.012,
  vignette: 0,
  bars: 0,
  fisheye: 0.14,
};
const local_49439fbf_4 = {
  contrast: 0.45,
  lift: 0.05,
  saturation: 0.74,
  tint: [0.97, 1.04, 0.93],
  shadows: [-0.05, 0.045, 0.05],
  highlights: [0.065, 0.03, -0.035],
  bleach: 0.15,
  halation: 0.3,
  grain: 0.04,
  vignette: 0.14,
  bars: 0,
  fisheye: 0.16,
};
const local_72a5d934 = [
  [38.8, 0.35, local_49439fbf_2],
  [44.05, 1.6, local_49439fbf],
  [47.5, 2.6, local_49439fbf_3],
  [59.6, 2.4, local_abd7324b],
  [80.2, 1.2, local_49439fbf_4],
  [87.3, 0.5, local_49439fbf],
];
const local_88cc919d = (arg) => {
  let local = Math.min(1, Math.max(0, arg));
  return local * local * (3 - 2 * local);
};
const local_582ec1c9_2 = (arg, arg_2, arg_3) => arg + (arg_2 - arg) * arg_3;
const local_26e97031 = (arg, arg_2, arg_3) => [
  local_582ec1c9_2(arg[0], arg_2[0], arg_3),
  local_582ec1c9_2(arg[1], arg_2[1], arg_3),
  local_582ec1c9_2(arg[2], arg_2[2], arg_3),
];
function fn_199be703(arg) {
  let local = local_49439fbf;
  for (let [local, local_2, local_3] of local_72a5d934) {
    let local = local_88cc919d((arg - local) / local_2);
    if (local <= 0) {
      break;
    }
    local = {
      contrast: local_582ec1c9_2(local.contrast, local_3.contrast, local),
      lift: local_582ec1c9_2(local.lift, local_3.lift, local),
      saturation: local_582ec1c9_2(local.saturation, local_3.saturation, local),
      tint: local_26e97031(local.tint, local_3.tint, local),
      shadows: local_26e97031(local.shadows, local_3.shadows, local),
      highlights: local_26e97031(local.highlights, local_3.highlights, local),
      bleach: local_582ec1c9_2(local.bleach, local_3.bleach, local),
      halation: local_582ec1c9_2(local.halation, local_3.halation, local),
      grain: local_582ec1c9_2(local.grain, local_3.grain, local),
      vignette: local_582ec1c9_2(local.vignette, local_3.vignette, local),
      bars: local_582ec1c9_2(local.bars, local_3.bars, local),
      fisheye: local_582ec1c9_2(local.fisheye, local_3.fisheye, local),
    };
  }
  return local;
}
function fn_3595daa5(arg, arg_2, arg_3, arg_4) {
  let local = 0;
  addEventListener("scroll", () => (local = performance.now()), {
    passive: true,
  });
  return {
    show(arg) {
      if (
        arg < arg_3 ||
        arg >= arg_4 ||
        arg_2.paused ||
        performance.now() - local < 700
      ) {
        return;
      }
      if (arg.getBoundingClientRect().top >= 0) {
        return;
      }
      local = performance.now();
      scrollTo({
        top: 0,
        behavior: "smooth",
      });
    },
  };
}
const local_c89a108d = {
  arrowBack: [
    24,
    "m7.82 13l4.9 4.9c0.2 0.2 0.29 0.43 0.28 0.7c-0.01 0.27 -0.11 0.5 -0.31 0.7c-0.2 0.18 -0.43 0.28 -0.7 0.28a0.9 0.9 0 0 1 -0.7 -0.28l-6.6 -6.6a0.85 0.85 0 0 1 -0.21 -0.32A1.08 1.08 0 0 1 4.43 12c0 -0.13 0.02 -0.26 0.06 -0.37a0.85 0.85 0 0 1 0.21 -0.32l6.6 -6.6a0.93 0.93 0 0 1 0.69 -0.27a0.98 0.98 0 0 1 1.01 0.99a0.98 0.98 0 0 1 -0.3 0.71L7.82 11H19c0.28 0 0.52 0.1 0.71 0.29c0.19 0.19 0.29 0.43 0.29 0.71c0 0.28 -0.1 0.52 -0.29 0.71A0.96 0.96 0 0 1 19 13Z",
  ],
  arrowForward: [
    24,
    "M16.18 13H5a0.96 0.96 0 0 1 -0.71 -0.29A0.96 0.96 0 0 1 4 12c0 -0.28 0.1 -0.52 0.29 -0.71A0.96 0.96 0 0 1 5 11h11.18l-4.9 -4.9a0.93 0.93 0 0 1 -0.28 -0.7c0.01 -0.26 0.11 -0.5 0.31 -0.7c0.2 -0.18 0.43 -0.28 0.7 -0.28c0.27 -0.01 0.5 0.09 0.7 0.28l6.6 6.6a0.85 0.85 0 0 1 0.21 0.32c0.04 0.12 0.06 0.24 0.06 0.38c0 0.14 -0.02 0.26 -0.06 0.38a0.85 0.85 0 0 1 -0.21 0.32l-6.6 6.6a0.93 0.93 0 0 1 -0.69 0.27a0.98 0.98 0 0 1 -1.01 -0.99c0 -0.27 0.1 -0.51 0.3 -0.71Z",
  ],
  refresh: [
    24,
    "M12 20c-2.23 0 -4.12 -0.77 -5.68 -2.32C4.77 16.13 4 14.23 4 12c0 -2.23 0.77 -4.12 2.32 -5.68C7.88 4.77 9.77 4 12 4c1.15 0 2.25 0.24 3.3 0.71A7.64 7.64 0 0 1 18 6.75V5c0 -0.28 0.1 -0.52 0.29 -0.71A0.96 0.96 0 0 1 19 4c0.28 0 0.52 0.1 0.71 0.29c0.19 0.19 0.29 0.43 0.29 0.71v5c0 0.28 -0.1 0.52 -0.29 0.71A0.96 0.96 0 0 1 19 11h-5a0.96 0.96 0 0 1 -0.71 -0.29A0.96 0.96 0 0 1 13 10c0 -0.28 0.1 -0.52 0.29 -0.71A0.96 0.96 0 0 1 14 9h3.2a5.8 5.8 0 0 0 -2.19 -2.2A5.91 5.91 0 0 0 12 6c-1.67 0 -3.08 0.58 -4.25 1.75C6.58 8.92 6 10.33 6 12c0 1.67 0.58 3.08 1.75 4.25C8.92 17.42 10.33 18 12 18c1.13 0 2.17 -0.29 3.11 -0.86a5.93 5.93 0 0 0 2.19 -2.31c0.13 -0.23 0.32 -0.39 0.56 -0.49c0.24 -0.09 0.49 -0.09 0.74 -0.01a0.9 0.9 0 0 1 0.57 0.53c0.12 0.27 0.11 0.52 -0.03 0.75a8.09 8.09 0 0 1 -2.92 3.2C14.96 19.6 13.55 20 12 20Z",
  ],
  tune: [
    20,
    "M9.72 16.79a0.73 0.73 0 0 1 -0.22 -0.53v-3.5c0 -0.21 0.07 -0.39 0.22 -0.53a0.71 0.71 0 0 1 0.53 -0.21c0.21 0 0.39 0.07 0.54 0.22a0.73 0.73 0 0 1 0.22 0.54v1h5.25c0.21 0 0.39 0.07 0.54 0.22c0.14 0.14 0.22 0.32 0.22 0.53c0 0.21 -0.07 0.39 -0.21 0.54a0.73 0.73 0 0 1 -0.53 0.22H11v1c0 0.21 -0.07 0.39 -0.21 0.54a0.71 0.71 0 0 1 -0.53 0.22c-0.21 0 -0.39 -0.07 -0.53 -0.21ZM3.75 15.25c-0.21 0 -0.39 -0.07 -0.53 -0.21A0.71 0.71 0 0 1 3 14.5c0 -0.21 0.07 -0.39 0.22 -0.53a0.73 0.73 0 0 1 0.54 -0.22h3.5c0.21 0 0.39 0.07 0.54 0.22c0.14 0.14 0.22 0.32 0.22 0.53c0 0.21 -0.07 0.39 -0.21 0.54a0.73 0.73 0 0 1 -0.53 0.22Zm2.47 -2.96A0.73 0.73 0 0 1 6 11.75v-1H3.75c-0.21 0 -0.39 -0.07 -0.53 -0.21A0.72 0.72 0 0 1 3 10c0 -0.21 0.07 -0.39 0.22 -0.53a0.73 0.73 0 0 1 0.54 -0.22H6v-1c0 -0.21 0.07 -0.39 0.22 -0.53a0.71 0.71 0 0 1 0.53 -0.21c0.21 0 0.39 0.07 0.54 0.22a0.73 0.73 0 0 1 0.22 0.54v3.5c0 0.21 -0.07 0.39 -0.21 0.54a0.71 0.71 0 0 1 -0.53 0.22c-0.21 0 -0.39 -0.07 -0.53 -0.21ZM9.75 10.75c-0.21 0 -0.39 -0.07 -0.53 -0.21A0.71 0.71 0 0 1 9 10c0 -0.21 0.07 -0.39 0.22 -0.53a0.73 0.73 0 0 1 0.54 -0.22h6.5c0.21 0 0.39 0.07 0.54 0.22c0.14 0.14 0.22 0.32 0.22 0.53c0 0.21 -0.07 0.39 -0.21 0.54a0.73 0.73 0 0 1 -0.53 0.22Zm2.47 -2.96A0.73 0.73 0 0 1 12 7.25v-3.5c0 -0.21 0.07 -0.39 0.22 -0.53A0.71 0.71 0 0 1 12.75 3c0.21 0 0.39 0.07 0.54 0.22a0.73 0.73 0 0 1 0.22 0.54v1h2.75c0.21 0 0.39 0.07 0.54 0.22c0.14 0.14 0.22 0.32 0.22 0.53c0 0.21 -0.07 0.39 -0.21 0.54a0.73 0.73 0 0 1 -0.53 0.22H13.5v1c0 0.21 -0.07 0.39 -0.21 0.54a0.71 0.71 0 0 1 -0.53 0.22c-0.21 0 -0.39 -0.07 -0.53 -0.21ZM3.75 6.25c-0.21 0 -0.39 -0.07 -0.53 -0.21A0.71 0.71 0 0 1 3 5.5c0 -0.21 0.07 -0.39 0.22 -0.53a0.73 0.73 0 0 1 0.54 -0.22h6.5c0.21 0 0.39 0.07 0.54 0.22c0.14 0.14 0.22 0.32 0.22 0.53c0 0.21 -0.07 0.39 -0.21 0.54a0.73 0.73 0 0 1 -0.53 0.22Z",
  ],
  star: [
    20,
    "M7.33 13.9L10 12.31l2.69 1.58l-0.71 -3l2.31 -1.98l-3.06 -0.27L10 5.79L8.77 8.65l-3.06 0.27l2.34 1.98Zm2.67 0.17l-3.42 2.04a0.76 0.76 0 0 1 -0.83 -0.04a0.76 0.76 0 0 1 -0.25 -0.34a0.71 0.71 0 0 1 -0.02 -0.45l0.9 -3.81l-3.02 -2.56a0.67 0.67 0 0 1 -0.23 -0.38a0.94 0.94 0 0 1 0.02 -0.43a0.72 0.72 0 0 1 0.23 -0.34c0.11 -0.09 0.25 -0.14 0.42 -0.16L7.75 7.23l1.56 -3.62a0.75 0.75 0 0 1 0.29 -0.34a0.73 0.73 0 0 1 0.79 0a0.75 0.75 0 0 1 0.29 0.34L12.25 7.25l3.96 0.33c0.17 0.02 0.31 0.07 0.42 0.17c0.11 0.1 0.19 0.22 0.23 0.36c0.04 0.14 0.04 0.28 0.01 0.42a0.73 0.73 0 0 1 -0.24 0.38l-3 2.56l0.9 3.81a0.71 0.71 0 0 1 -0.02 0.45a0.73 0.73 0 0 1 -0.64 0.49a0.76 0.76 0 0 1 -0.44 -0.1Zm0 -4Z",
  ],
  moreVert: [
    20,
    "M10 16c-0.41 0 -0.77 -0.15 -1.06 -0.44a1.45 1.45 0 0 1 -0.44 -1.06c0 -0.41 0.15 -0.77 0.44 -1.06A1.45 1.45 0 0 1 10 13c0.41 0 0.77 0.15 1.06 0.44c0.29 0.3 0.44 0.65 0.44 1.06c0 0.41 -0.15 0.77 -0.44 1.06A1.45 1.45 0 0 1 10 16Zm0 -4.5c-0.41 0 -0.77 -0.15 -1.06 -0.44A1.45 1.45 0 0 1 8.5 10c0 -0.41 0.15 -0.77 0.44 -1.06a1.45 1.45 0 0 1 1.06 -0.44c0.41 0 0.77 0.15 1.06 0.44c0.29 0.3 0.44 0.65 0.44 1.06c0 0.41 -0.15 0.77 -0.44 1.06a1.45 1.45 0 0 1 -1.06 0.44Zm0 -4.5c-0.41 0 -0.77 -0.15 -1.06 -0.44A1.45 1.45 0 0 1 8.5 5.5c0 -0.41 0.15 -0.77 0.44 -1.06A1.45 1.45 0 0 1 10 4c0.41 0 0.77 0.15 1.06 0.44c0.29 0.3 0.44 0.65 0.44 1.06c0 0.41 -0.15 0.77 -0.44 1.06A1.45 1.45 0 0 1 10 7Z",
  ],
};
const local_647a5433 = "ne";
const local_f06debfc_27 = 0.45;
const local_f06debfc_28 = 0.9;
const local_f06debfc_29 = 600;
function fn_a6afd48e() {
  let local = location.hostname.replace(/^www\./, "");
  if (local.startsWith(local_647a5433)) {
    return {
      host: local.slice(local_647a5433.length),
      path: location.pathname + location.search,
    };
  }
  return {
    host: "youtube.com",
    path: `/watch?v=${new URLSearchParams(location.search).get("v") ?? ""}`,
  };
}
function fn_266defac(arg, arg_2) {
  let [local, local_2] = local_c89a108d[arg];
  let local_3 = document.createElement("span");
  local_3.className = arg_2;
  local_3.innerHTML = `<svg viewBox="0 0 ${local} ${local}" fill="currentColor"><path d="${local_2}"/></svg>`;
  return local_3;
}
const local_b138193a = (arg, arg_2 = "") =>
  Object.assign(document.createElement("span"), {
    className: arg,
    textContent: arg_2,
  });
function fn_0e153c1b() {
  let local = document.createElement("div");
  local.className = "ne-not-here-chrome";
  local.setAttribute("aria-hidden", "true");
  local.hidden = true;
  let local_2 = document.createElement("span");
  let local_3 = Object.assign(document.createElement("i"), {
    className: "ne-not-here-caret",
  });
  let { host: local_4, path: local_5 } = fn_a6afd48e();
  let local_6 = local_b138193a("ne-chrome-host");
  local_6.append(local_2, local_3, local_4);
  let local_7 = local_b138193a("ne-chrome-address");
  local_7.append(local_6, local_b138193a("ne-chrome-path", local_5));
  let local_8 = document.createElement("div");
  local_8.className = "ne-chrome-omnibox";
  local_8.append(
    fn_266defac("tune", "ne-chrome-info"),
    local_7,
    fn_266defac("star", "ne-chrome-star"),
  );
  local.append(
    fn_266defac("arrowBack", "ne-chrome-button ne-chrome-desktop"),
    fn_266defac(
      "arrowForward",
      "ne-chrome-button ne-chrome-desktop ne-chrome-off",
    ),
    fn_266defac("refresh", "ne-chrome-button ne-chrome-desktop"),
    local_8,
    local_b138193a("ne-chrome-tabs", "1"),
    fn_266defac("moreVert", "ne-chrome-button"),
  );
  document.body.append(local);
  let local_9 = [
    document.querySelector("#masthead-container"),
    document.querySelector("ytd-page-manager"),
  ];
  let local_10 = (arg) => {
    let local = arg ? `0 ${arg}px` : "";
    for (let local of local_9) {
      if (local && local.style.translate !== local) {
        local.style.translate = local;
      }
    }
  };
  let local_11 = -1;
  return {
    show(arg) {
      let local =
        fn_ae2765bc(arg - local_ffd9fb21.decided, 0.55, 14) -
        fn_ae2765bc(arg - local_ffd9fb21.leave, 0.7, 16);
      local.hidden = local <= 0.001;
      if (local.hidden) {
        return local_10(0);
      }
      let local_2 = document.fullscreenElement ?? document.body;
      if (local.parentElement !== local_2) {
        local_2.append(local);
      }
      local.classList.toggle("ne-chrome-phone", innerWidth < local_f06debfc_29);
      local.style.translate = `0 ${(local - 1) * 100}%`;
      local_10(
        document.fullscreenElement
          ? 0
          : Math.round(Math.max(0, local) * local.offsetHeight),
      );
      let local_3 =
        arg < local_ffd9fb21.typeN ? 0 : arg < local_ffd9fb21.typeE ? 1 : 2;
      if (local_3 !== local_11) {
        local_2.textContent = local_647a5433.slice(0, (local_11 = local_3));
      }
      local_3.hidden =
        arg < local_ffd9fb21.typeN - local_f06debfc_27 ||
        arg > local_ffd9fb21.typeE + local_f06debfc_28;
    },
  };
}
const local_fbd80878 = `#version 300 es
precision mediump float;

layout(location = 0) in vec4 a_position;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_imageAspectRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_worldWidth;
uniform float u_worldHeight;
uniform float u_fit;
uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

out vec2 v_objectUV;
out vec2 v_objectBoxSize;
out vec2 v_responsiveUV;
out vec2 v_responsiveBoxGivenSize;
out vec2 v_patternUV;
out vec2 v_patternBoxSize;
out vec2 v_imageUV;

vec3 getBoxSize(float boxRatio, vec2 givenBoxSize) {
  vec2 box = vec2(0.);
  // fit = none
  box.x = boxRatio * min(givenBoxSize.x / boxRatio, givenBoxSize.y);
  float noFitBoxWidth = box.x;
  if (u_fit == 1.) { // fit = contain
    box.x = boxRatio * min(u_resolution.x / boxRatio, u_resolution.y);
  } else if (u_fit == 2.) { // fit = cover
    box.x = boxRatio * max(u_resolution.x / boxRatio, u_resolution.y);
  }
  box.y = box.x / boxRatio;
  return vec3(box, noFitBoxWidth);
}

void main() {
  gl_Position = a_position;

  vec2 uv = gl_Position.xy * .5;
  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
  givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
  float r = u_rotation * 3.14159265358979323846 / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);


  // ===================================================

  float fixedRatio = 1.;
  vec2 fixedRatioBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );

  v_objectBoxSize = getBoxSize(fixedRatio, fixedRatioBoxGivenSize).xy;
  vec2 objectWorldScale = u_resolution.xy / v_objectBoxSize;

  v_objectUV = uv;
  v_objectUV *= objectWorldScale;
  v_objectUV += boxOrigin * (objectWorldScale - 1.);
  v_objectUV += graphicOffset;
  v_objectUV /= u_scale;
  v_objectUV = graphicRotation * v_objectUV;

  // ===================================================

  v_responsiveBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  float responsiveRatio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
  vec2 responsiveBoxSize = getBoxSize(responsiveRatio, v_responsiveBoxGivenSize).xy;
  vec2 responsiveBoxScale = u_resolution.xy / responsiveBoxSize;

  v_responsiveUV = uv;
  v_responsiveUV *= responsiveBoxScale;
  v_responsiveUV += boxOrigin * (responsiveBoxScale - 1.);
  v_responsiveUV += graphicOffset;
  v_responsiveUV /= u_scale;
  v_responsiveUV.x *= responsiveRatio;
  v_responsiveUV = graphicRotation * v_responsiveUV;
  v_responsiveUV.x /= responsiveRatio;

  // ===================================================

  float patternBoxRatio = givenBoxSize.x / givenBoxSize.y;
  vec2 patternBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  patternBoxRatio = patternBoxGivenSize.x / patternBoxGivenSize.y;

  vec3 boxSizeData = getBoxSize(patternBoxRatio, patternBoxGivenSize);
  v_patternBoxSize = boxSizeData.xy;
  float patternBoxNoFitBoxWidth = boxSizeData.z;
  vec2 patternBoxScale = u_resolution.xy / v_patternBoxSize;

  v_patternUV = uv;
  v_patternUV += graphicOffset / patternBoxScale;
  v_patternUV += boxOrigin;
  v_patternUV -= boxOrigin / patternBoxScale;
  v_patternUV *= u_resolution.xy;
  v_patternUV /= u_pixelRatio;
  if (u_fit > 0.) {
    v_patternUV *= (patternBoxNoFitBoxWidth / v_patternBoxSize.x);
  }
  v_patternUV /= u_scale;
  v_patternUV = graphicRotation * v_patternUV;
  v_patternUV += boxOrigin / patternBoxScale;
  v_patternUV -= boxOrigin;
  // x100 is a default multiplier between vertex and fragmant shaders
  // we use it to avoid UV presision issues
  v_patternUV *= .01;

  // ===================================================

  vec2 imageBoxSize;
  if (u_fit == 1.) { // contain
    imageBoxSize.x = min(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else if (u_fit == 2.) { // cover
    imageBoxSize.x = max(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else {
    imageBoxSize.x = min(10.0, 10.0 / u_imageAspectRatio * u_imageAspectRatio);
  }
  imageBoxSize.y = imageBoxSize.x / u_imageAspectRatio;
  vec2 imageBoxScale = u_resolution.xy / imageBoxSize;

  v_imageUV = uv;
  v_imageUV *= imageBoxScale;
  v_imageUV += boxOrigin * (imageBoxScale - 1.);
  v_imageUV += graphicOffset;
  v_imageUV /= u_scale;
  v_imageUV.x *= u_imageAspectRatio;
  v_imageUV = graphicRotation * v_imageUV;
  v_imageUV.x /= u_imageAspectRatio;

  v_imageUV += .5;
  v_imageUV.y = 1. - v_imageUV.y;
}`;
const local_575c2bf1 = `#version 300 es
precision mediump float;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform vec2 u_resolution;
uniform float u_time;

uniform vec4 u_colorBack;
uniform vec4 u_colorTint;

uniform float u_softness;
uniform float u_repetition;
uniform float u_shiftRed;
uniform float u_shiftBlue;
uniform float u_distortion;
uniform float u_contour;
uniform float u_angle;

uniform float u_shape;
uniform bool u_isImage;

in vec2 v_objectUV;
in vec2 v_responsiveUV;
in vec2 v_responsiveBoxGivenSize;
in vec2 v_imageUV;

out vec4 fragColor;


#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846


vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}


vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
    -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
    + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy),
      dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}


float getColorChanges(float c1, float c2, float stripe_p, vec3 w, float blur, float bump, float tint) {

  float ch = mix(c2, c1, smoothstep(.0, 2. * blur, stripe_p));

  float border = w[0];
  ch = mix(ch, c2, smoothstep(border, border + 2. * blur, stripe_p));

  if (u_isImage == true) {
    bump = smoothstep(.2, .8, bump);
  }
  border = w[0] + .4 * (1. - bump) * w[1];
  ch = mix(ch, c1, smoothstep(border, border + 2. * blur, stripe_p));

  border = w[0] + .5 * (1. - bump) * w[1];
  ch = mix(ch, c2, smoothstep(border, border + 2. * blur, stripe_p));

  border = w[0] + w[1];
  ch = mix(ch, c1, smoothstep(border, border + 2. * blur, stripe_p));

  float gradient_t = (stripe_p - w[0] - w[1]) / w[2];
  float gradient = mix(c1, c2, smoothstep(0., 1., gradient_t));
  ch = mix(ch, gradient, smoothstep(border, border + .5 * blur, stripe_p));

  // Tint color is applied with color burn blending
  ch = mix(ch, 1. - min(1., (1. - ch) / max(tint, 0.0001)), u_colorTint.a);
  return ch;
}

float getImgFrame(vec2 uv, float th) {
  float frame = 1.;
  frame *= smoothstep(0., th, uv.y);
  frame *= 1.0 - smoothstep(1. - th, 1., uv.y);
  frame *= smoothstep(0., th, uv.x);
  frame *= 1.0 - smoothstep(1. - th, 1., uv.x);
  return frame;
}

float blurEdge3x3(sampler2D tex, vec2 uv, vec2 dudx, vec2 dudy, float radius, float centerSample) {
  vec2 texel = 1.0 / vec2(textureSize(tex, 0));
  vec2 r = radius * texel;

  float w1 = 1.0, w2 = 2.0, w4 = 4.0;
  float norm = 16.0;
  float sum = w4 * centerSample;

  sum += w2 * textureGrad(tex, uv + vec2(0.0, -r.y), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(0.0, r.y), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(-r.x, 0.0), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(r.x, 0.0), dudx, dudy).r;

  sum += w1 * textureGrad(tex, uv + vec2(-r.x, -r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, -r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(-r.x, r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, r.y), dudx, dudy).r;

  return sum / norm;
}

float lst(float edge0, float edge1, float x) {
  return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

void main() {

  const float firstFrameOffset = 2.8;
  float t = .3 * (u_time + firstFrameOffset);

  vec2 uv = v_imageUV;
  vec2 dudx = dFdx(v_imageUV);
  vec2 dudy = dFdy(v_imageUV);
  vec4 img = textureGrad(u_image, uv, dudx, dudy);

  if (u_isImage == false) {
    uv = v_objectUV + .5;
    uv.y = 1. - uv.y;
  }

  float cycleWidth = u_repetition;
  float edge = 0.;
  float contOffset = 1.;

  vec2 rotatedUV = uv - vec2(.5);
  float angle = (-u_angle + 70.) * PI / 180.;
  float cosA = cos(angle);
  float sinA = sin(angle);
  rotatedUV = vec2(
  rotatedUV.x * cosA - rotatedUV.y * sinA,
  rotatedUV.x * sinA + rotatedUV.y * cosA
  ) + vec2(.5);

  if (u_isImage == true) {
    float edgeRaw = img.r;
    edge = blurEdge3x3(u_image, uv, dudx, dudy, 6., edgeRaw);
    edge = pow(edge, 1.6);
    edge *= mix(0.0, 1.0, smoothstep(0.0, 0.4, u_contour));
  } else {
    if (u_shape < 1.) {
      // full-fill on canvas
      vec2 borderUV = v_responsiveUV + .5;
      float ratio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
      vec2 mask = min(borderUV, 1. - borderUV);
      vec2 pixel_thickness = min(250. / v_responsiveBoxGivenSize, vec2(.5));
      float maskX = smoothstep(0.0, pixel_thickness.x, mask.x);
      float maskY = smoothstep(0.0, pixel_thickness.y, mask.y);
      maskX = pow(maskX, .25);
      maskY = pow(maskY, .25);
      edge = clamp(1. - maskX * maskY, 0., 1.);

      uv = v_responsiveUV;
      if (ratio > 1.) {
        uv.y /= ratio;
      } else {
        uv.x *= ratio;
      }
      uv += .5;
      uv.y = 1. - uv.y;

      cycleWidth *= 2.;
      contOffset = 1.5;

    } else if (u_shape < 2.) {
      // circle
      vec2 shapeUV = uv - .5;
      shapeUV *= .67;
      edge = pow(clamp(3. * length(shapeUV), 0., 1.), 18.);
    } else if (u_shape < 3.) {
      // daisy
      vec2 shapeUV = uv - .5;
      shapeUV *= 1.68;

      float r = length(shapeUV) * 2.;
      float a = atan(shapeUV.y, shapeUV.x) + .2;
      r *= (1. + .05 * sin(3. * a + 2. * t));
      float f = abs(cos(a * 3.));
      edge = smoothstep(f, f + .7, r);
      edge *= edge;

      uv *= .8;
      cycleWidth *= 1.6;

    } else if (u_shape < 4.) {
      // diamond
      vec2 shapeUV = uv - .5;
      shapeUV = rotate(shapeUV, .25 * PI);
      shapeUV *= 1.42;
      shapeUV += .5;
      vec2 mask = min(shapeUV, 1. - shapeUV);
      vec2 pixel_thickness = vec2(.15);
      float maskX = smoothstep(0.0, pixel_thickness.x, mask.x);
      float maskY = smoothstep(0.0, pixel_thickness.y, mask.y);
      maskX = pow(maskX, .25);
      maskY = pow(maskY, .25);
      edge = clamp(1. - maskX * maskY, 0., 1.);
    } else if (u_shape < 5.) {
      // metaballs
      vec2 shapeUV = uv - .5;
      shapeUV *= 1.3;
      edge = 0.;
      for (int i = 0; i < 5; i++) {
        float fi = float(i);
        float speed = 1.5 + 2./3. * sin(fi * 12.345);
        float angle = -fi * 1.5;
        vec2 dir1 = vec2(cos(angle), sin(angle));
        vec2 dir2 = vec2(cos(angle + 1.57), sin(angle + 1.));
        vec2 traj = .4 * (dir1 * sin(t * speed + fi * 1.23) + dir2 * cos(t * (speed * 0.7) + fi * 2.17));
        float d = length(shapeUV + traj);
        edge += pow(1.0 - clamp(d, 0.0, 1.0), 4.0);
      }
      edge = 1. - smoothstep(.65, .9, edge);
      edge = pow(edge, 4.);
    }

    edge = mix(smoothstep(.9 - 2. * fwidth(edge), .9, edge), edge, smoothstep(0.0, 0.4, u_contour));

  }

  float opacity = 0.;
  if (u_isImage == true) {
    opacity = img.g;
    float frame = getImgFrame(v_imageUV, 0.);
    opacity *= frame;
  } else {
    opacity = 1. - smoothstep(.9 - 2. * fwidth(edge), .9, edge);
    if (u_shape < 2.) {
      edge = 1.2 * edge;
    } else if (u_shape < 5.) {
      edge = 1.8 * pow(edge, 1.5);
    }
  }

  float diagBLtoTR = rotatedUV.x - rotatedUV.y;
  float diagTLtoBR = rotatedUV.x + rotatedUV.y;

  vec3 color = vec3(0.);
  vec3 color1 = vec3(.98, 0.98, 1.);
  vec3 color2 = vec3(.1, .1, .1 + .1 * smoothstep(.7, 1.3, diagTLtoBR));

  vec2 grad_uv = uv - .5;

  float dist = length(grad_uv + vec2(0., .2 * diagBLtoTR));
  grad_uv = rotate(grad_uv, (.25 - .2 * diagBLtoTR) * PI);
  float direction = grad_uv.x;

  float bump = pow(1.8 * dist, 1.2);
  bump = 1. - bump;
  bump *= pow(uv.y, .3);


  float thin_strip_1_ratio = .12 / cycleWidth * (1. - .4 * bump);
  float thin_strip_2_ratio = .07 / cycleWidth * (1. + .4 * bump);
  float wide_strip_ratio = (1. - thin_strip_1_ratio - thin_strip_2_ratio);

  float thin_strip_1_width = cycleWidth * thin_strip_1_ratio;
  float thin_strip_2_width = cycleWidth * thin_strip_2_ratio;

  float noise = snoise(uv - t);

  edge += (1. - edge) * u_distortion * noise;

  direction += diagBLtoTR;
  float contour = 0.;
  direction -= 2. * noise * diagBLtoTR * (smoothstep(0., 1., edge) * (1.0 - smoothstep(0., 1., edge)));
  direction *= mix(1., 1. - edge, smoothstep(.5, 1., u_contour));
  direction -= 1.7 * edge * smoothstep(.5, 1., u_contour);
  direction += .2 * pow(u_contour, 4.) * (1.0 - smoothstep(0., 1., edge));

  bump *= clamp(pow(uv.y, .1), .3, 1.);
  direction *= (.1 + (1.1 - edge) * bump);

  direction *= (.4 + .6 * (1.0 - smoothstep(.5, 1., edge)));
  direction += .18 * (smoothstep(.1, .2, uv.y) * (1.0 - smoothstep(.2, .4, uv.y)));
  direction += .03 * (smoothstep(.1, .2, 1. - uv.y) * (1.0 - smoothstep(.2, .4, 1. - uv.y)));

  direction *= (.5 + .5 * pow(uv.y, 2.));
  direction *= cycleWidth;
  direction -= t;


  float colorDispersion = (1. - bump);
  colorDispersion = clamp(colorDispersion, 0., 1.);
  float dispersionRed = colorDispersion;
  dispersionRed += .03 * bump * noise;
  dispersionRed += 5. * (smoothstep(-.1, .2, uv.y) * (1.0 - smoothstep(.1, .5, uv.y))) * (smoothstep(.4, .6, bump) * (1.0 - smoothstep(.4, 1., bump)));
  dispersionRed -= diagBLtoTR;

  float dispersionBlue = colorDispersion;
  dispersionBlue *= 1.3;
  dispersionBlue += (smoothstep(0., .4, uv.y) * (1.0 - smoothstep(.1, .8, uv.y))) * (smoothstep(.4, .6, bump) * (1.0 - smoothstep(.4, .8, bump)));
  dispersionBlue -= .2 * edge;

  dispersionRed *= (u_shiftRed / 20.);
  dispersionBlue *= (u_shiftBlue / 20.);

  float blur = 0.;
  float rExtraBlur = 0.;
  float gExtraBlur = 0.;
  if (u_isImage == true) {
    float softness = 0.05 * u_softness;
    blur = softness + .5 * smoothstep(1., 10., u_repetition) * smoothstep(.0, 1., edge);
    float smallCanvasT = 1.0 - smoothstep(100., 500., min(u_resolution.x, u_resolution.y));
    blur += smallCanvasT * smoothstep(.0, 1., edge);
    rExtraBlur = softness * (0.05 + .1 * (u_shiftRed / 20.) * bump);
    gExtraBlur = softness * 0.05 / max(0.001, abs(1. - diagBLtoTR));
  } else {
    blur = u_softness / 15. + .3 * contour;
  }

  vec3 w = vec3(thin_strip_1_width, thin_strip_2_width, wide_strip_ratio);
  w[1] -= .02 * smoothstep(.0, 1., edge + bump);
  float stripe_r = fract(direction + dispersionRed);
  float r = getColorChanges(color1.r, color2.r, stripe_r, w, blur + fwidth(stripe_r) + rExtraBlur, bump, u_colorTint.r);
  float stripe_g = fract(direction);
  float g = getColorChanges(color1.g, color2.g, stripe_g, w, blur + fwidth(stripe_g) + gExtraBlur, bump, u_colorTint.g);
  float stripe_b = fract(direction - dispersionBlue);
  float b = getColorChanges(color1.b, color2.b, stripe_b, w, blur + fwidth(stripe_b), bump, u_colorTint.b);

  color = vec3(r, g, b);
  color *= opacity;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1. - opacity);
  opacity = opacity + u_colorBack.a * (1. - opacity);

  
  color += 1. / 256. * (fract(sin(dot(.014 * gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453123) - .5);


  fragColor = vec4(color, opacity);
}
`;
const local_df619507 = {
  colorBack: "#00000000",
  colorTint: "#88ccff2e",
  speed: 1,
  repetition: 2,
  softness: 0.09,
  shiftRed: 0.75,
  shiftBlue: 0.75,
  distortion: 0.1,
  contour: 0.4,
  angle: 90,
  shape: 0,
  scale: 1,
  rotation: 0,
  offsetX: 0,
  offsetY: 0,
  originX: 0.5,
  originY: 0.5,
  worldWidth: 0,
  worldHeight: 0,
  fit: 1,
};
const local_f06debfc_30 = 96;
const local_f06debfc_31 = 2;
const local_f06debfc_32 = 140;
const local_f06debfc_33 = 40;
const local_f06debfc_34 = 1.6;
const local_f06debfc_35 = 25;
const local_f06debfc_36 = 0.8;
const local_d968b24d = {
  r: 46,
  blur: 100,
  a: 0.94,
  size: 49,
};
const local_f06debfc_37 = 0.41;
const local_4dc3932d = "ne-not-here-metal-on";
const local_db770604 = `
.${local_4dc3932d} { isolation: isolate; }
.ne-not-here-metal {
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  border-radius: inherit;
  background: #fff;
  pointer-events: none;
}
.ne-not-here-metal > * { position: absolute; pointer-events: none; }
.ne-not-here-metal > canvas { opacity: ${local_f06debfc_36}; }
.ne-not-here-metal-core {
  inset: 0;
  background: radial-gradient(ellipse ${local_d968b24d.size}% ${local_d968b24d.size}% at 50% 50%, #fff ${local_d968b24d.r}%, rgba(255, 255, 255, 0) ${Math.min(100, local_d968b24d.r + local_d968b24d.blur)}%);
  opacity: ${local_d968b24d.a};
}
.ne-not-here-metal-rim { inset: 0; border-radius: inherit; }
`;
function fn_ce306e47(arg) {
  let local = (arg) => parseInt(arg.slice(arg, arg + 2), 16) / 255;
  return [local(1), local(3), local(5), arg.length > 7 ? local(7) : 1];
}
function fn_9ab434de(arg, arg_2) {
  return [
    `inset 0 0 ${8.333 * arg}px 0 rgba(255, 255, 255, ${arg_2})`,
    `inset 0 0 ${8.333 * arg}px 0 rgba(255, 255, 255, ${arg_2})`,
    `inset 0 0 0 ${0.833 * arg}px rgba(255, 255, 255, 0.5)`,
    `inset 0 ${0.833 * arg}px 0 0 rgba(255, 255, 255, 0.78)`,
  ].join(", ");
}
function fn_f48dfeaa(arg, arg_2, arg_3) {
  let local = arg.createShader(arg_2);
  arg.shaderSource(local, arg_3);
  arg.compileShader(local);
  if (!arg.getShaderParameter(local, arg.COMPILE_STATUS)) {
    throw Error(`metal: ${arg.getShaderInfoLog(local)}`);
  }
  return local;
}
function fn_d8990c8f(arg, arg_2, arg_3) {
  let local = arg.createProgram();
  arg.attachShader(local, fn_f48dfeaa(arg, arg.VERTEX_SHADER, local_fbd80878));
  arg.attachShader(
    local,
    fn_f48dfeaa(arg, arg.FRAGMENT_SHADER, local_575c2bf1),
  );
  arg.linkProgram(local);
  if (!arg.getProgramParameter(local, arg.LINK_STATUS)) {
    throw Error(`metal: ${arg.getProgramInfoLog(local)}`);
  }
  arg.useProgram(local);
  arg.bindBuffer(arg.ARRAY_BUFFER, arg.createBuffer());
  arg.bufferData(
    arg.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    arg.STATIC_DRAW,
  );
  arg.enableVertexAttribArray(0);
  arg.vertexAttribPointer(0, 2, arg.FLOAT, false, 0, 0);
  arg.enable(arg.BLEND);
  arg.blendFunc(arg.ONE, arg.ONE_MINUS_SRC_ALPHA);
  arg.bindTexture(arg.TEXTURE_2D, arg.createTexture());
  arg.texImage2D(
    arg.TEXTURE_2D,
    0,
    arg.RGBA,
    1,
    1,
    0,
    arg.RGBA,
    arg.UNSIGNED_BYTE,
    new Uint8Array([0, 0, 0, 255]),
  );
  let local_2 = (arg) => arg.getUniformLocation(local, arg);
  arg.uniform2f(local_2("u_resolution"), arg_2, arg_2);
  arg.uniform1f(local_2("u_pixelRatio"), arg_3);
  arg.uniform4fv(local_2("u_colorBack"), fn_ce306e47(local_df619507.colorBack));
  arg.uniform4fv(local_2("u_colorTint"), fn_ce306e47(local_df619507.colorTint));
  arg.uniform1i(local_2("u_isImage"), 0);
  arg.uniform1i(local_2("u_image"), 0);
  arg.uniform1f(local_2("u_imageAspectRatio"), 1);
  let local_3 = {
    u_repetition: local_df619507.repetition,
    u_softness: local_df619507.softness,
    u_shiftRed: local_df619507.shiftRed,
    u_shiftBlue: local_df619507.shiftBlue,
    u_distortion: local_df619507.distortion,
    u_contour: local_df619507.contour,
    u_angle: local_df619507.angle,
    u_shape: local_df619507.shape,
    u_originX: local_df619507.originX,
    u_originY: local_df619507.originY,
    u_worldWidth: local_df619507.worldWidth,
    u_worldHeight: local_df619507.worldHeight,
    u_fit: local_df619507.fit,
    u_scale: local_df619507.scale,
    u_rotation: local_df619507.rotation,
    u_offsetX: local_df619507.offsetX,
    u_offsetY: local_df619507.offsetY,
  };
  for (let [local, local_2] of Object.entries(local_3)) {
    arg.uniform1f(local_2(local), local_2);
  }
  return local_2("u_time");
}
function fn_c14d512e(arg) {
  if (!arg) {
    return null;
  }
  let local = document.createElement("canvas");
  let local_2 = local.getContext("webgl2", {
    premultipliedAlpha: true,
    antialias: false,
  });
  if (!local_2) {
    return null;
  }
  let local_3 = Math.min(local_f06debfc_31, devicePixelRatio || 1);
  let local_4 = Math.round(local_f06debfc_30 * local_3);
  local.width = local_4;
  local.height = local_4;
  let local_5 = fn_d8990c8f(local_2, local_4, local_3);
  if (!document.getElementById("ne-not-here-metal-style")) {
    let local = document.createElement("style");
    local.id = "ne-not-here-metal-style";
    local.textContent = local_db770604;
    document.head.append(local);
  }
  let local_6 = document.createElement("span");
  local_6.className = "ne-not-here-metal";
  local_6.setAttribute("aria-hidden", "true");
  let local_7 = document.createElement("span");
  local_7.className = "ne-not-here-metal-core";
  let local_8 = document.createElement("span");
  local_8.className = "ne-not-here-metal-rim";
  local_6.append(local, local_7, local_8);
  let local_9 = "";
  let local_10 = () => {
    let { offsetWidth: local, offsetHeight: local_2 } = arg;
    if (local_9 === `${local}x${local_2}`) {
      return;
    }
    local_9 = `${local}x${local_2}`;
    let local_3 =
      local / Math.min(1, local / (local_f06debfc_32 * local_f06debfc_34));
    let local_4 =
      local_2 / Math.min(1, local_2 / (local_f06debfc_33 * local_f06debfc_34));
    Object.assign(local.style, {
      left: `${(local - local_3) / 2}px`,
      top: `${(local_2 - local_4) / 2}px`,
      width: `${local_3}px`,
      height: `${local_4}px`,
    });
    local_8.style.boxShadow = fn_9ab434de(
      local_2 / local_f06debfc_35,
      local_f06debfc_37,
    );
  };
  return {
    draw(arg, arg_2) {
      if (arg <= 0) {
        if (local_6.isConnected) {
          local_6.remove();
          arg.classList.remove(local_4dc3932d);
          arg.style.color = "";
        }
        return;
      }
      if (!local_6.isConnected) {
        arg.classList.add(local_4dc3932d);
        arg.append(local_6);
        arg.style.color = "#0f0f0f";
      }
      local_10();
      local_6.style.opacity = String(Math.min(1, arg));
      local_2.viewport(0, 0, local_4, local_4);
      local_2.clearColor(0, 0, 0, 0);
      local_2.clear(local_2.COLOR_BUFFER_BIT);
      local_2.uniform1f(local_5, arg_2 * local_df619507.speed);
      local_2.drawArrays(local_2.TRIANGLES, 0, 6);
    },
  };
}
const local_2c437ce6 = {
  cellSize: 0.22,
  gap: 0.14,
  hlScale: 0.8,
  fillOpacity: 0.44,
  edgeFade: 24,
  fadeStr: 1,
  effectIndex: 22,
  colors: [
    "#0f0f0f",
    "#4a4949",
    "#b9b9b9",
    "#0f0f0f",
    "#d8d8d8",
    "#0f0f0f",
    "#2f2f2f",
  ],
  alphas: [1, 1, 1, 1, 1, 1, 1],
  cardBg: "#0f0f0f",
  direction: 0,
  speed: 0.3,
  intensity: 1,
  scale: 1,
  softness: 0.76,
  distortion: 0.3,
  flicker: 0,
  complexity: 0.2,
  shape: 0.52,
  blur: 1,
  highlight: 0.2,
  vignette: 0.26,
  vigOpacity: 1,
  shaderOpacity: 1,
};
function fn_4a5b2742(arg) {
  let local = parseInt(arg.slice(1, 7), 16);
  return [
    ((local >> 16) & 255) / 255,
    ((local >> 8) & 255) / 255,
    (local & 255) / 255,
  ];
}
const local_e0c14f0d = `
  void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`;
const local_155f994c = `
  uniform vec2 u_resolution;
  uniform float u_dpr;
  uniform float u_time;
  uniform vec3 u_color1, u_color2, u_color3, u_color4, u_color5, u_color6, u_color7, u_cardBg;
  uniform float u_alpha1, u_alpha2, u_alpha3, u_alpha4, u_alpha5, u_alpha6, u_alpha7;
  uniform float u_speed, u_intensity, u_scale, u_direction;
  uniform float u_softness, u_distortion, u_complexity, u_shape, u_flicker;
  uniform float u_vignette, u_vigOpacity, u_blur, u_highlight, u_shaderOpacity;
  uniform float u_cellSize, u_gap, u_dotSize, u_dotSoftness, u_dotOpacity, u_hlScale, u_fillOpacity, u_edgeFade, u_fadeStr;
  uniform float u_dotMode;
  uniform int u_effect;
  uniform int u_sweepEase;
  // Two-pass mosaic (see the mosaic stages above main). Unused by IMGFX_PASS 0.
  uniform vec2 u_grid;
  uniform vec2 u_fieldSize;
  uniform highp sampler2D u_field;
  #ifndef IMGFX_PASS
  #define IMGFX_PASS 0
  #endif

  // Reference card edge length (CSS px) at which the original preset cellSize
  // gives the canonical cell count. Cell PIXEL size stays constant across card
  // sizes by scaling gridSize proportionally to (currentCssDim / REF_DIM).
  const float REF_DIM = 320.0;

  /** Anisotropic cell count: returns the number of cells along x and y so that
   *  each cell stays SQUARE in screen space regardless of the card's aspect
   *  ratio. A 600×300 card gets twice as many cells horizontally as vertically;
   *  cells stay the same physical size as on a 300×300 card. */
  vec2 gridCounts(float baseCount) {
    vec2 cssRes = u_resolution / max(u_dpr, 0.0001);
    return max(vec2(2.0), floor(baseCount * cssRes / REF_DIM));
  }

  vec3 mod289(vec3 x) { return x - floor(x * (1.0/289.0)) * 289.0; }
  vec2 mod289v2(vec2 x) { return x - floor(x * (1.0/289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289((x * 34.0 + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289v2(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m * m; m = m * m;
    vec3 x_ = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x_) - 0.5;
    vec3 ox = floor(x_ + 0.5);
    vec3 a0 = x_ - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float fbm(vec2 p, float oct) {
    float val = 0.0, amp = 0.5;
    int n = int(oct);
    for (int i = 0; i < 4; i++) {
      if (i >= n) break;
      val += amp * snoise(p);
      p *= 2.0;
      amp *= 0.5;
    }
    return val;
  }

  float nfbm(vec2 p) { return fbm(p, 2.0 + u_complexity * 2.0); }

  vec3 palette(float t) {
    t = clamp(t, 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);
    float k = 64.0;
    float w1 = u_alpha1 * exp(-k * t * t);
    float w2 = u_alpha2 * exp(-k * (t - 0.25) * (t - 0.25));
    float w3 = u_alpha3 * exp(-k * (t - 0.5)  * (t - 0.5));
    float w4 = u_alpha4 * exp(-k * (t - 0.75) * (t - 0.75));
    float w5 = u_alpha5 * exp(-k * (t - 1.0)  * (t - 1.0));
    float total = w1 + w2 + w3 + w4 + w5 + 0.0001;
    return (u_color1*w1 + u_color2*w2 + u_color3*w3 + u_color4*w4 + u_color5*w5) / total;
  }

  vec3 softBlend(float a, float b, float c) {
    a = clamp(a, 0.0, 1.0); a *= a;
    b = clamp(b, 0.0, 1.0); b *= b;
    c = clamp(c, 0.0, 1.0); c *= c;
    float d = clamp(a * 0.7 + c * 0.3, 0.0, 1.0); d *= d;
    float e = clamp(b * 0.5 + c * 0.5, 0.0, 1.0); e *= e;
    a *= u_alpha1; b *= u_alpha2; c *= u_alpha3; d *= u_alpha4; e *= u_alpha5;
    float total = a + b + c + d + e;
    float floorW = max(0.001 - total, 0.0);
    vec3 fallback = (u_color1 + u_color2 + u_color3 + u_color4 + u_color5) * 0.2;
    return (u_color1 * a + u_color2 * b + u_color3 * c + u_color4 * d + u_color5 * e + fallback * floorW) / (total + floorW);
  }

  vec2 warp(vec2 p, float t) {
    float str = u_distortion * 2.0;
    return vec2(
      nfbm(p + vec2(t * 0.1, 0.0)),
      nfbm(p + vec2(0.0, t * 0.12) + 5.0)
    ) * str;
  }

  float sweepEase(float x) {
    if (u_sweepEase == 1) return x * x * (3.0 - 2.0 * x);
    if (u_sweepEase == 2) {
      float p = 1.0 - x;
      return 1.0 - p * p * p;
    }
    if (u_sweepEase == 3) {
      return x < 0.5 ? 4.0 * x * x * x : 1.0 - pow(-2.0 * x + 2.0, 3.0) * 0.5;
    }
    if (u_sweepEase == 4) return 1.0 - pow(2.0, -10.0 * x) * (1.0 - x);
    return x;
  }

  float blob(vec2 p, vec2 center, float radius) {
    float r = radius * (0.5 + u_shape * 0.8);
    float soft = 0.05 + u_softness * 0.4;
    return smoothstep(r + soft, r - soft * 0.5, length(p - center));
  }

  vec3 computeEffect(vec2 uv, float aspect, float t, float dist, float soft, float cpx, float shp) {
    vec2 p = (uv - 0.5) * u_scale;
    p.x *= aspect;
    p += vec2(cos(u_direction), sin(u_direction)) * t * 0.15;
    vec3 col = vec3(0.0);

    if (u_effect == 0) {
      float val = sin(p.x * 3.0 + t) * 0.5 + 0.5;
      val += sin(p.y * 2.0 + t * 0.7) * 0.3;
      val += sin((p.x + p.y) * (1.0 + cpx * 3.0) - t * 0.5) * 0.2;
      vec2 w = warp(p, t);
      val += (w.x + w.y) * 0.15;
      col = palette(clamp(val * u_intensity, 0.0, 1.0));

    } else if (u_effect == 1) {
      float freq = 3.0 + cpx * 8.0;
      float val = 0.0;
      val += sin(p.x * freq + t);
      val += sin(p.y * freq + t * 1.3);
      val += sin((p.x + p.y) * freq * 0.7 + t * 0.7);
      val += sin(length(p) * freq * 0.8 - t * 1.5);
      vec2 w = warp(p, t);
      val += (w.x + w.y) * dist;
      val = val * 0.2 * u_intensity + 0.5;
      col = palette(clamp(val, 0.0, 1.0));

    } else if (u_effect == 2) {
      vec2 q = vec2(nfbm(p + t * 0.3), nfbm(p + vec2(5.2, 1.3) + t * 0.2));
      float val = nfbm(p + q * (1.0 + dist * 3.0) + t * 0.1);
      val = val * u_intensity * 0.5 + 0.5;
      col = palette(clamp(val, 0.0, 1.0));

    } else if (u_effect == 3) {
      float d = length(p);
      float val = sin(d * (3.0 + cpx * 6.0) - t * 2.0) * 0.5 + 0.5;
      val *= exp(-d * (0.3 + shp * 1.0));
      val += sin(atan(p.y, p.x) * (1.5 + cpx * 2.0) + t) * 0.15;
      col = palette(clamp(val * u_intensity, 0.0, 1.0));

    } else if (u_effect == 4) {
      vec2 q = vec2(nfbm(p * (0.5 + shp * 0.6) + vec2(t * 0.12, t * 0.08)), nfbm(p * (0.5 + shp * 0.6) + vec2(t * 0.09, -t * 0.11)));
      vec2 r = vec2(nfbm(p + q * (1.0 + dist * 2.0) + vec2(1.7, 9.2) + t * 0.06), nfbm(p + q * (1.0 + dist * 2.0) + vec2(8.3, 2.8) - t * 0.08));
      float val = nfbm(p + r * 2.0);
      float lo = -0.3 - soft * 0.5;
      float hi = 0.5 + soft * 0.5;
      val = smoothstep(lo, hi, val * u_intensity);
      col = palette(val);

    } else if (u_effect == 5) {
      float n1 = nfbm(vec2(p.x * 0.5 + t * 0.15, p.y * (1.0 + cpx * 1.5)));
      float n2 = nfbm(vec2(p.x * 0.3 - t * 0.1, p.y * (0.8 + cpx * 1.0) + 3.0));
      float band = sin(p.y * 3.0 + n1 * (1.0 + dist * 2.0) + t * 0.3) * 0.5 + 0.5;
      float shimmer = sin(p.y * 4.0 + n2 * 1.5 - t * 0.2) * 0.5 + 0.5;
      float w1 = band * (0.5 + 0.5 * sin(p.x * 1.5 + t * 0.2 + n1));
      float w2 = shimmer * (0.5 + 0.5 * cos(p.x * 1.0 - t * 0.15 + n2));
      float w3 = nfbm(p * 0.5 + t * 0.05) * 0.5 + 0.5;
      col = softBlend(w1 * u_intensity, w2 * u_intensity, w3 * 0.6 * u_intensity);

    } else if (u_effect == 6) {
      vec2 wp = warp(p * 1.2, t);
      float blobR = 0.15 + shp * 0.2;
      float b1 = blob(p, vec2(sin(t * 0.3) * 0.3, cos(t * 0.2) * 0.4) + wp * 0.2, blobR);
      float b2 = blob(p, vec2(cos(t * 0.25) * 0.4, sin(t * 0.35) * 0.3 - 0.2) + wp * 0.15, blobR * 1.2);
      float b3 = blob(p, vec2(-sin(t * 0.2) * 0.3, -cos(t * 0.3) * 0.35) + wp * 0.18, blobR);
      float bg = nfbm(p * 0.5 + t * 0.05) * 0.3 + 0.15;
      col = softBlend((b1 + bg * 0.5) * u_intensity, (b2 + bg * 0.3) * u_intensity, (b3 + bg * 0.4) * u_intensity);

    } else if (u_effect == 7) {
      float sz = 0.4 + shp * 0.6;
      float sigma = sz * sz * 2.0;
      vec2 a1 = vec2(-0.45 + sin(t * 0.07) * 0.06, 0.45 + cos(t * 0.09) * 0.05);
      vec2 a2 = vec2(0.45 + cos(t * 0.08) * 0.06, 0.45 + sin(t * 0.06) * 0.05);
      vec2 a3 = vec2(0.0 + sin(t * 0.05) * 0.1, 0.0 + cos(t * 0.07) * 0.1);
      vec2 a4 = vec2(-0.4 + cos(t * 0.06) * 0.07, -0.3 + sin(t * 0.08) * 0.06);
      vec2 a5 = vec2(0.4 + sin(t * 0.07) * 0.06, -0.4 + cos(t * 0.05) * 0.06);
      float g1 = exp(-dot(p - a1, p - a1) / sigma);
      float g2 = exp(-dot(p - a2, p - a2) / sigma);
      float g3 = exp(-dot(p - a3, p - a3) / sigma);
      float g4 = exp(-dot(p - a4, p - a4) / sigma);
      float g5 = exp(-dot(p - a5, p - a5) / sigma);
      float nudge = dist > 0.01 ? snoise(p * (0.5 + cpx) + t * 0.04) * dist * 0.08 : 0.0;
      float w1 = (g1 + g4 + nudge) * u_intensity;
      float w2 = (g2 + g5 + nudge) * u_intensity;
      float w3 = (g3 + nudge) * u_intensity;
      col = softBlend(w1, w2, w3);

    } else if (u_effect == 8) {
      vec2 w1 = vec2(nfbm(p * (0.7 + cpx * 0.5) + t * 0.1), nfbm(p * (0.7 + cpx * 0.5) + vec2(3.3, 7.7) + t * 0.08));
      vec2 w2 = vec2(nfbm(p * 0.6 + w1 * (1.0 + dist) + t * 0.06), nfbm(p * 0.6 + w1 * (1.0 + dist) + vec2(1.7, 4.2) - t * 0.07));
      float f1 = nfbm(p + w2 * 1.5);
      float f2 = nfbm(p + w2 * 1.5 + vec2(4.1, 2.3));
      float f3 = nfbm(p + w2 * 1.5 + vec2(7.5, 6.1));
      col = softBlend((f1 * 0.5 + 0.5) * u_intensity, (f2 * 0.5 + 0.5) * u_intensity, (f3 * 0.5 + 0.5) * u_intensity);

    } else if (u_effect == 9) {
      vec2 sw = vec2(sin(p.y * 2.0 + t * 0.3) * 0.15 + snoise(p * 1.5 + t * 0.15) * dist * 0.3, cos(p.x * 1.8 + t * 0.25) * 0.15 + snoise(p * 1.5 + vec2(5.0, 0.0) + t * 0.12) * dist * 0.3);
      vec2 wp = p + sw;
      float caustic = (snoise(wp * (1.5 + cpx * 2.0) + t * 0.2) * 0.5 + 0.5) + (snoise(wp * (2.0 + cpx * 2.0) - t * 0.15) * 0.5 + 0.5) * 0.5;
      caustic = caustic / 1.5;
      float depth = nfbm(vec2(p.x * 0.3, p.y * 0.8) + t * 0.05) * 0.5 + 0.5;
      col = softBlend(depth * u_intensity, (1.0 - depth) * u_intensity, caustic * u_intensity);

    } else if (u_effect == 10) {
      float angle = 0.6 + shp * 1.2;
      float ca = cos(angle), sa = sin(angle);
      vec2 rp = vec2(p.x * ca - p.y * sa, p.x * sa + p.y * ca);
      float n1 = nfbm(rp * 0.8 + t * 0.12) * (1.0 + dist * 2.0);
      float n2 = nfbm(rp * 0.6 + vec2(3.0, 0.0) + t * 0.1) * (1.0 + dist * 1.5);
      float wave = sin(rp.x * (2.0 + cpx * 2.0) + n1 + t * 0.3);
      float wave2 = sin(rp.x * (1.5 + cpx * 1.5) + n2 - t * 0.2);
      float ribbon1 = exp(-2.0 * (rp.y - wave * 0.35) * (rp.y - wave * 0.35)) * u_intensity;
      float ribbon2 = exp(-2.0 * (rp.y - 0.15 - wave2 * 0.3) * (rp.y - 0.15 - wave2 * 0.3)) * u_intensity;
      float bg = nfbm(p * 0.4 + t * 0.03) * 0.5 + 0.5;
      col = softBlend(ribbon1, ribbon2, bg * 0.5 * u_intensity);

    } else if (u_effect == 11) {
      vec2 q = vec2(nfbm(p * 0.5 + vec2(t * 0.05, 0.0)), nfbm(p * 0.5 + vec2(0.0, t * 0.07)));
      vec2 r = vec2(nfbm(p * 0.6 + q * (1.0 + dist * 1.5) + vec2(1.7, 9.2) + t * 0.03), nfbm(p * 0.6 + q * (1.0 + dist * 1.5) + vec2(8.3, 2.8) + t * 0.04));
      float f = nfbm(p + r * 1.5);
      float f2 = nfbm(p * 0.7 + r + vec2(3.0, 7.0));
      col = softBlend((f * 0.5 + 0.5) * u_intensity, (f2 * 0.5 + 0.5) * u_intensity, (nfbm(p * 0.4 - t * 0.02) * 0.5 + 0.5) * u_intensity);

    } else if (u_effect == 12) {
      vec2 w = warp(p * 0.5, t * 0.7);
      float fold1 = sin(p.x * (1.5 + cpx * 2.0) + w.x * 1.5 + t * 0.2) * 0.5 + 0.5;
      float fold2 = sin(p.y * (1.2 + cpx * 1.5) + w.y * 1.5 - t * 0.15) * 0.5 + 0.5;
      float fold3 = sin((p.x - p.y) * (0.8 + cpx * 0.8) + (w.x + w.y) + t * 0.1) * 0.5 + 0.5;
      col = softBlend(fold1 * u_intensity, fold2 * u_intensity, fold3 * 0.7 * u_intensity);

    } else if (u_effect == 13) {
      float spread = 0.25 + shp * 0.35;
      vec2 w = warp(p, t * 0.5);
      vec2 c1 = vec2(sin(t * 0.08) * spread, cos(t * 0.11) * spread) + w * 0.15;
      vec2 c2 = vec2(cos(t * 0.09) * spread * 1.3, sin(t * 0.07) * spread) + w * 0.12;
      vec2 c3 = vec2(-sin(t * 0.1) * spread, -cos(t * 0.08) * spread * 1.2) + w * 0.1;
      float falloff = 0.3 + soft * 0.7;
      float d1 = 1.0 - smoothstep(0.0, falloff, length(p - c1 + w * dist * 0.3));
      float d2 = 1.0 - smoothstep(0.0, falloff, length(p - c2 + w * dist * 0.25));
      float d3 = 1.0 - smoothstep(0.0, falloff, length(p - c3 + w * dist * 0.2));
      float detail = nfbm(p * 2.0 + t * 0.05) * cpx * 0.3;
      col = softBlend((d1 + detail) * u_intensity, (d2 + detail) * u_intensity, (d3 + detail) * u_intensity);

    } else if (u_effect == 14) {
      vec2 w = warp(p * 0.6, t * 0.6);
      float angle = atan(p.y + w.y * dist, p.x + w.x * dist);
      float radius = length(p);
      float field1 = sin(angle * (2.0 + cpx * 4.0) + radius * (3.0 + cpx * 3.0) + t * 0.4 + nfbm(p + t * 0.1) * dist * 2.0) * 0.5 + 0.5;
      float field2 = sin(angle * (1.5 + cpx * 2.5) - radius * 2.0 - t * 0.3 + nfbm(p * 0.6 + t * 0.08) * dist * 1.5) * 0.5 + 0.5;
      float bg = nfbm(p * 0.3 + t * 0.03) * 0.5 + 0.5;
      col = softBlend(field1 * u_intensity, field2 * u_intensity, bg * 0.5 * u_intensity);

    } else if (u_effect == 15) {
      vec2 drift = vec2(t * 0.06, t * 0.03);
      float c1 = nfbm((p + drift) * (0.4 + cpx * 0.5)) * 0.5 + 0.5;
      float c2 = nfbm((p + drift + vec2(3.7, 1.2)) * (0.35 + cpx * 0.4)) * 0.5 + 0.5;
      float c3 = nfbm((p + drift + vec2(7.1, 4.5)) * (0.3 + cpx * 0.35)) * 0.5 + 0.5;
      vec2 w = warp(p * 0.2, t * 0.4);
      c1 += w.x * dist * 0.3;
      c2 += w.y * dist * 0.25;
      col = softBlend(c1 * u_intensity, c2 * u_intensity, c3 * u_intensity);

    } else if (u_effect == 16) {
      vec2 w = warp(vec2(p.x * 0.3, p.y * 0.6), t * 0.5);
      float c1 = sin(p.x * (1.5 + cpx * 2.0) + w.x * (1.0 + dist * 2.0) + t * 0.15) * 0.5 + 0.5;
      float c2 = sin(p.x * (1.0 + cpx * 1.5) + w.y * (1.0 + dist * 1.5) - t * 0.12 + 2.0) * 0.5 + 0.5;
      float c3 = sin(p.x * (0.8 + cpx * 1.0) + (w.x + w.y) * 0.5 * (1.0 + dist) + t * 0.08 + 4.0) * 0.5 + 0.5;
      float fade = nfbm(vec2(p.x * 0.3, p.y * 0.5) + t * 0.03) * 0.5 + 0.5;
      col = softBlend(c1 * fade * u_intensity, c2 * fade * u_intensity, c3 * (1.0 - fade * 0.4) * u_intensity * 0.7);

    } else if (u_effect == 17) {
      vec2 w = warp(p * 0.8, t * 0.6);
      vec2 w2 = warp(p * 0.5 + w * 0.4, t * 0.4);
      float r1 = (snoise((p + w * dist * 0.5) * (1.5 + cpx * 2.0) + t * 0.1) * 0.5 + 0.5) * u_intensity;
      float r2 = (snoise((p + w2 * dist * 0.4) * (1.2 + cpx * 1.5) + t * 0.08 + 3.0) * 0.5 + 0.5) * u_intensity;
      float r3 = (snoise((p + (w + w2) * dist * 0.3) * (0.8 + cpx * 1.0) - t * 0.06 + 7.0) * 0.5 + 0.5) * u_intensity;
      col = softBlend(r1, r2, r3);

    } else if (u_effect == 18) {
      vec2 w = warp(p * 0.5, t * 0.5);
      float blobSize = 0.2 + shp * 0.3;
      float total1 = 0.0, total2 = 0.0;
      for (int i = 0; i < 5; i++) {
        float fi = float(i);
        vec2 c1 = vec2(sin(t * 0.1 + fi * 2.1) * 0.4, cos(t * 0.13 + fi * 1.7) * 0.35) + w * dist * 0.15;
        vec2 c2 = vec2(cos(t * 0.12 + fi * 1.9) * 0.35, sin(t * 0.09 + fi * 2.3) * 0.4) + w * dist * 0.12;
        total1 += blobSize * blobSize / (dot(p - c1, p - c1) + 0.02);
        total2 += blobSize * blobSize / (dot(p - c2, p - c2) + 0.02);
      }
      total1 = clamp(total1 * 0.25, 0.0, 1.0);
      total2 = clamp(total2 * 0.25, 0.0, 1.0);
      float total3 = nfbm(p + w * dist * 0.3 + t * 0.05) * 0.5 + 0.5;
      col = softBlend(total1 * u_intensity, total2 * u_intensity, total3 * 0.7 * u_intensity);

    } else if (u_effect == 19) {
      vec2 w = warp(p * 0.4, t * 0.4);
      float angle = atan(p.y, p.x);
      float radius = length(p);
      float s1 = sin(angle * (1.5 + cpx * 2.0) + radius * (3.0 + cpx * 3.0) + t * 0.3 + w.x * dist * 1.5) * 0.5 + 0.5;
      float s2 = sin(angle * (1.2 + cpx * 1.5) - radius * (2.5 + cpx * 2.5) - t * 0.25 + w.y * dist * 1.5 + 1.5) * 0.5 + 0.5;
      float s3 = sin((angle + 3.14) * (0.8 + cpx) + radius * (2.0 + cpx * 2.0) + t * 0.15 + (w.x + w.y) * dist) * 0.5 + 0.5;
      float fade = exp(-radius * (0.5 - shp * 0.3));
      col = softBlend(s1 * fade * u_intensity, s2 * fade * u_intensity, s3 * fade * 0.7 * u_intensity);

    } else if (u_effect == 20) {
      vec2 w = warp(p * 0.5, t * 0.4);
      vec2 wp = p + w * (0.4 + dist * 0.6);
      float scale = 0.6 + cpx * 0.8;
      float h  = nfbm(wp * scale + t * 0.08);
      float eps = 0.06;
      float hx = nfbm((wp + vec2(eps, 0.0)) * scale + t * 0.08) - h;
      float hy = nfbm((wp + vec2(0.0, eps)) * scale + t * 0.08) - h;
      vec3 n = normalize(vec3(-hx * 6.0, -hy * 6.0, 1.0));
      vec3 lightDir = normalize(vec3(0.55, 0.65, 0.8));
      float light = max(dot(n, lightDir), 0.0);
      float spec = pow(light, 6.0 + shp * 26.0);
      float diffuse = light * 0.6 + 0.35;
      float fres = pow(1.0 - max(n.z, 0.0), 2.0);
      float w1 = (diffuse + spec * 0.5) * u_intensity;
      float w2 = (h * 0.5 + 0.5 + spec * 0.3 + fres * 0.3) * u_intensity;
      float w3 = (spec * 1.4 + fres * 0.5) * u_intensity;
      col = softBlend(w1, w2, w3);

    } else if (u_effect == 21) {
      vec2 w = warp(p * 0.4, t * 0.3);
      float angle = 0.2 + shp * 1.3;
      float ca = cos(angle), sa = sin(angle);
      vec2 rp = vec2(p.x * ca - p.y * sa, p.x * sa + p.y * ca);
      float band = sin(rp.y * (3.0 + cpx * 5.0) + w.x * (1.0 + dist * 2.5) + t * 0.35);
      float ridge = 1.0 - abs(band);
      ridge = pow(ridge, 5.0 + shp * 10.0);
      float band2 = sin(rp.y * (2.0 + cpx * 3.0) + w.y * (0.8 + dist * 2.0) - t * 0.22 + 1.4);
      float ridge2 = 1.0 - abs(band2);
      ridge2 = pow(ridge2, 3.0 + shp * 8.0);
      float bg = nfbm(p * 0.45 + t * 0.05) * 0.5 + 0.5;
      float w1 = (ridge * 1.4 + bg * 0.25) * u_intensity;
      float w2 = (ridge2 * 1.0 + bg * 0.45) * u_intensity;
      float w3 = (ridge * 0.5 + ridge2 * 0.5) * u_intensity * 0.8;
      col = softBlend(w1, w2, w3);

    } else if (u_effect == 22) {
      vec2 w  = warp(p * 0.7, t * 0.5);
      vec2 w2 = warp(p * 0.4 + w * 0.3, t * 0.3);
      vec2 wp = p + w * (0.4 + dist * 0.6);
      float n1 = snoise(wp * (1.4 + cpx * 1.6) + t * 0.14);
      float n2 = snoise((wp + w2 * dist * 0.4) * (2.0 + cpx * 2.0) + vec2(3.0, 7.0) - t * 0.1);
      float ridge1 = 1.0 - abs(n1);
      ridge1 = pow(ridge1, 5.0 + shp * 12.0);
      float ridge2 = 1.0 - abs(n2);
      ridge2 = pow(ridge2, 4.0 + shp * 10.0);
      float base = (n1 + n2) * 0.25 + 0.5;
      float w1 = (base * 0.6 + ridge1 * 1.2) * u_intensity;
      float w2c = ((1.0 - base) * 0.6 + ridge2 * 1.0) * u_intensity;
      float w3 = (ridge1 * 0.8 + ridge2 * 0.6) * u_intensity;
      col = softBlend(w1, w2c, w3);

    } else if (u_effect == 23) {
      float angle = 0.1 + shp * 1.4;
      float ca = cos(angle), sa = sin(angle);
      vec2 rp = vec2(p.x * ca - p.y * sa, p.x * sa + p.y * ca);
      vec2 stretch = vec2(rp.x * (5.0 + cpx * 4.0), rp.y * (0.35 + cpx * 0.3));
      vec2 sw = warp(stretch * 0.3, t * 0.3) * dist;
      float n1 = snoise(stretch + sw + t * 0.08);
      float n2 = snoise(stretch * 1.4 + vec2(2.0, 5.0) + sw - t * 0.06);
      float streak = 1.0 - abs(n1);
      streak = pow(streak, 6.0 + shp * 12.0);
      float streak2 = 1.0 - abs(n2);
      streak2 = pow(streak2, 4.0 + shp * 8.0);
      float bg = nfbm(p * 0.4 + t * 0.04) * 0.4 + 0.4;
      float w1 = (streak * 1.4 + bg * 0.3) * u_intensity;
      float w2 = (streak2 * 0.9 + bg * 0.5) * u_intensity;
      float w3 = (streak * 0.7 + streak2 * 0.4) * u_intensity * 0.8;
      col = softBlend(w1, w2, w3);

    } else if (u_effect == 24) {
      vec2 w1 = warp(p * 0.55, t * 0.4);
      vec2 w2 = warp(p * 0.7 + w1 * 0.4, t * 0.3);
      vec2 wp = p + (w1 + w2) * (0.4 + dist * 0.7);

      float scale = 0.65 + cpx * 0.7;
      float n1 = nfbm(wp * scale + vec2(0.0, 0.0) + t * 0.10);
      float n2 = nfbm(wp * scale + vec2(3.7, 5.2) - t * 0.07);
      float n3 = nfbm(wp * scale + vec2(7.1, 2.3) + t * 0.06);
      float n4 = nfbm(wp * scale + vec2(1.8, 8.4) - t * 0.08);
      float n5 = nfbm(wp * scale + vec2(4.9, 1.1) + t * 0.05);
      float n6 = nfbm(wp * scale + vec2(6.3, 7.8) - t * 0.09);
      float n7 = nfbm(wp * scale + vec2(2.4, 4.6) + t * 0.04);

      float pw = 2.5 + shp * 5.0;
      n1 = pow(clamp(n1, 0.0, 1.0), pw);
      n2 = pow(clamp(n2, 0.0, 1.0), pw);
      n3 = pow(clamp(n3, 0.0, 1.0), pw);
      n4 = pow(clamp(n4, 0.0, 1.0), pw);
      n5 = pow(clamp(n5, 0.0, 1.0), pw);
      n6 = pow(clamp(n6, 0.0, 1.0), pw);
      n7 = pow(clamp(n7, 0.0, 1.0), pw);

      float intens = 0.5 + u_intensity * 0.9;
      float a1 = n1 * u_alpha1 * intens;
      float a2 = n2 * u_alpha2 * intens;
      float a3 = n3 * u_alpha3 * intens;
      float a4 = n4 * u_alpha4 * intens;
      float a5 = n5 * u_alpha5 * intens;
      float a6 = n6 * u_alpha6 * intens;
      float a7 = n7 * u_alpha7 * intens;
      float total = a1 + a2 + a3 + a4 + a5 + a6 + a7 + 0.001;
      col = (u_color1 * a1 + u_color2 * a2 + u_color3 * a3 + u_color4 * a4
           + u_color5 * a5 + u_color6 * a6 + u_color7 * a7) / total;

    } else if (u_effect == 25) {
      float d = (uv.x + (1.0 - uv.y)) * 0.5;
      float w = 0.9 / max(u_scale, 0.25);
      float cyc = t * 0.08;
      float pA = mix(-w, 1.0 + w, sweepEase(fract(cyc)));
      float pB = mix(-w, 1.0 + w, sweepEase(fract(cyc + 0.5)));
      float band = max(
        clamp(1.0 - abs(d - pA) / w, 0.0, 1.0),
        clamp(1.0 - abs(d - pB) / w, 0.0, 1.0)
      );
      float v = band * u_intensity;

      vec2 ggs = gridCounts(6.0 + u_cellSize * 74.0);
      if (u_dotMode > 1.5) {
        ggs = max(vec2(2.0), floor(ggs * (1.0 - u_gap * 0.8)));
      }
      vec2 cell = floor(uv * ggs);
      float clk = t * 1.6;
      // Wrap the stepped clock to keep sin() arguments small. u_time grows
      // unbounded over a session; on mediump-float GPUs (older Android, some
      // iOS) large hash inputs lose precision and the flicker bands/freezes.
      // mod(x, 1024) keeps the crossfade continuous across the wrap
      // (step 1023 fades into step 0, whose hash is the next s0).
      float step0 = mod(floor(clk), 1024.0);
      float step1 = mod(step0 + 1.0, 1024.0);
      float fz = smoothstep(0.0, 1.0, fract(clk));
      float cellSeed = dot(cell, vec2(127.1, 311.7));
      float r1 = fract(sin(cellSeed + step0 * 17.23) * 43758.5453);
      float r2 = fract(sin(cellSeed + step1 * 17.23) * 43758.5453);
      float rnd = mix(r1, r2, fz);
      v += (rnd - 0.5) * u_flicker * 0.9 * (0.15 + band * 0.85);

      col = palette(clamp(v, 0.0, 1.0));
    }

    return col;
  }

  // ── Mosaic stages ─────────────────────────────────────────────────────────
  // In the pixel / dot mosaic everything except the per-pixel cell mask is
  // constant across a cell: the effect colour, its blur taps and the
  // highlight wave are all sampled at the cell centre. The renderer uses that
  // for a two-pass path — IMGFX_PASS 1 evaluates the cell field once per cell
  // into a tiny gridX×gridY target, IMGFX_PASS 2 shades every pixel from it —
  // which draws the same image as the single pass (IMGFX_PASS 0) with a few
  // hundred noise evaluations per frame instead of hundreds of thousands.

  /** Mosaic grid (cells along x / y) of the active mosaic mode. */
  vec2 imgfx_mosaicGrid() {
    vec2 gs = gridCounts(6.0 + u_cellSize * 74.0);
    if (u_dotMode > 1.5) {
      gs = max(vec2(2.0), floor(gs * (1.0 - u_gap * 0.8)));
    }
    return gs;
  }

  /** Effect colour at sampleUV, with the optional 5-tap blur. */
  vec3 imgfx_effectColor(vec2 sampleUV, float aspect, float t) {
    float dist = u_distortion;
    float soft = u_softness;
    float cpx = u_complexity;
    float shp = u_shape;
    if (u_blur < 0.01) {
      return computeEffect(sampleUV, aspect, t, dist, soft, cpx, shp);
    }
    float r = u_blur * 0.02;
    vec3 col = computeEffect(sampleUV, aspect, t, dist, soft, cpx, shp) * 0.4;
    col += computeEffect(sampleUV + vec2( r,  0.0), aspect, t, dist, soft, cpx, shp) * 0.15;
    col += computeEffect(sampleUV + vec2(-r,  0.0), aspect, t, dist, soft, cpx, shp) * 0.15;
    col += computeEffect(sampleUV + vec2( 0.0,  r), aspect, t, dist, soft, cpx, shp) * 0.15;
    col += computeEffect(sampleUV + vec2( 0.0, -r), aspect, t, dist, soft, cpx, shp) * 0.15;
    return col;
  }

  /** Highlight wave weight of the cell centred at cellCenter. */
  float imgfx_cellHighlight(vec2 cellCenter, float aspect, float t) {
    if (u_highlight <= 0.01 && u_hlScale <= 0.01) return 0.0;
    vec2 cp2 = (cellCenter - 0.5) * u_scale;
    cp2.x *= aspect;
    float lw = sin(cp2.x * 3.0 + t * 1.5) * 0.5 + 0.5;
    lw *= sin(cp2.y * 2.5 - t * 1.1) * 0.5 + 0.5;
    lw += (snoise(cp2 * 2.0 + t * 0.6) * 0.5 + 0.5) * 0.3;
    float hlFactor = clamp(lw, 0.0, 1.0);
    return hlFactor * hlFactor;
  }

  /** Per-pixel stage: vignette, colour alpha and — in mosaic modes — the
   *  cell mask, highlight and edge fade. col is the effect colour of the
   *  pixel's cell (or of the pixel itself in raw mode). */
  vec4 imgfx_shade(vec2 uv, vec3 col, float hlFactor, vec2 gridSize) {
    vec3 baseCol = col;
    if (u_dotMode < 0.5) {
      col = pow(col, vec3(1.3));
    }

    // CSS-pixel distance to the nearest edge — keeps the vignette / edge-fade
    // bands a consistent physical width on every side of any aspect ratio.
    vec2 cssRes = u_resolution / max(u_dpr, 0.0001);
    vec2 cssCoord = uv * cssRes;
    float edgeDistPx = min(
      min(cssCoord.x, cssRes.x - cssCoord.x),
      min(cssCoord.y, cssRes.y - cssCoord.y)
    );
    float vigRangePx = 40.0 * (1.0 + u_vignette * 3.0);
    float vig = (edgeDistPx * edgeDistPx) / (vigRangePx * vigRangePx);
    vig = smoothstep(0.0, 1.0, vig);
    col *= mix(1.0, vig, u_vignette * u_vigOpacity);

    float colorAlpha = (u_alpha1 + u_alpha2 + u_alpha3 + u_alpha4 + u_alpha5) / 5.0;
    if (colorAlpha < 0.999) {
      vec3 c1d = col - u_color1, c2d = col - u_color2, c3d = col - u_color3, c4d = col - u_color4, c5d = col - u_color5;
      float prox1 = exp(-8.0 * dot(c1d, c1d));
      float prox2 = exp(-8.0 * dot(c2d, c2d));
      float prox3 = exp(-8.0 * dot(c3d, c3d));
      float prox4 = exp(-8.0 * dot(c4d, c4d));
      float prox5 = exp(-8.0 * dot(c5d, c5d));
      float pTotal = prox1 + prox2 + prox3 + prox4 + prox5 + 0.0001;
      colorAlpha = (prox1*u_alpha1 + prox2*u_alpha2 + prox3*u_alpha3 + prox4*u_alpha4 + prox5*u_alpha5) / pTotal;
    }
    float alpha = colorAlpha;

    if (u_dotMode > 0.5) {
      // cellLocal is in [0,1] within each cell. Because gridSize was chosen so
      // that cell PIXEL size is square, distance / mask math here works in
      // screen-square units even though we're operating in normalised cell uv.
      vec2 cellLocal = fract(uv * gridSize);

      float scaleBoost = 1.0 + smoothstep(0.2, 0.8, hlFactor) * u_hlScale * 1.2;

      float mask = 1.0;
      if (u_dotMode < 1.5) {
        float gapW = u_gap * 0.35 / scaleBoost;
        if (gapW > 0.003) {
          mask = step(gapW, cellLocal.x) * step(gapW, 1.0 - cellLocal.x)
               * step(gapW, cellLocal.y) * step(gapW, 1.0 - cellLocal.y);
        }
      } else {
        // Render the circular dot mask in screen-pixel space rather than
        // cell-local UV. We map the cell-local offset to actual pixels
        // (cellPx = u_resolution / gridSize), then apply a 1-pixel AA
        // floor to the smoothstep edge so the dot rim is crisp and
        // properly anti-aliased even at u_dotSoftness near 0. The user
        // softness slider still scales linearly on top of the floor.
        // No fwidth() / GL_OES_standard_derivatives needed - dPx is
        // already in pixel units, so a fixed 1-px edge IS pixel-perfect.
        // gridCounts() already keeps cells square in screen space, so
        // pxOffset traces true circles (not ellipses) on any aspect.
        vec2 cellPx = u_resolution / gridSize;
        vec2 pxOffset = (cellLocal - 0.5) * cellPx;
        float dPx = length(pxOffset);
        float minCellPx = min(cellPx.x, cellPx.y);
        float radiusPx = u_dotSize * 0.5 * minCellPx * scaleBoost;
        // 0.5-px AA floor (1-px total smoothstep ramp) keeps the rim
        // pixel-perfect at u_dotSoftness=0 while letting the user softness
        // value dominate at the bundled preset defaults (e.g. softness=0.1
        // on a ~28-px cell yields softPx=0.56 -> ~1.1-px ramp, matching
        // the original cell-local behaviour). A larger floor (e.g. 1.0)
        // would widen low-softness dots and visually lighten dot presets.
        float aaPx = 0.5;
        float softPx = u_dotSoftness * 0.2 * minCellPx;
        float edgePx = max(aaPx, softPx);
        mask = 1.0 - smoothstep(radiusPx - edgePx, radiusPx + edgePx, dPx);
      }

      if (u_highlight > 0.01) {
        float hl = hlFactor * u_highlight;
        col = col * (1.0 + hl * 2.5) + vec3(hl * hl * 0.3);
      }

      if (u_edgeFade > 0.5 && u_fadeStr > 0.005) {
        float ef = smoothstep(0.0, u_edgeFade, edgeDistPx);
        mask *= mix(1.0, ef, u_fadeStr);
      }

      float baseOpacity = (u_dotMode < 1.5) ? u_fillOpacity : 0.0;
      alpha = colorAlpha * mix(baseOpacity, u_dotOpacity, mask);

      float bgLum  = dot(u_cardBg, vec3(0.299, 0.587, 0.114));
      float colLum = dot(baseCol, vec3(0.299, 0.587, 0.114));
      alpha *= smoothstep(0.0, 0.33, abs(colLum - bgLum));
    }

    return vec4(col, alpha * u_shaderOpacity);
  }

  void main() {
    float aspect = u_resolution.x / u_resolution.y;
    float t = u_time * u_speed;
  #if IMGFX_PASS == 1
    // Cell field: one fragment per cell (viewport = u_grid), so the fragment
    // coordinate is the cell centre in grid units.
    vec2 cellCenter = gl_FragCoord.xy / u_grid;
    gl_FragColor = vec4(imgfx_effectColor(cellCenter, aspect, t), imgfx_cellHighlight(cellCenter, aspect, t));
  #elif IMGFX_PASS == 2
    // Composite: every pixel reads its cell's field texel.
    vec2 uv = gl_FragCoord.xy / u_resolution;
    vec4 field = texture2D(u_field, (floor(uv * u_grid) + 0.5) / u_fieldSize);
    gl_FragColor = imgfx_shade(uv, field.rgb, field.a, u_grid);
  #else
    vec2 uv = gl_FragCoord.xy / u_resolution;
    vec2 gridSize = imgfx_mosaicGrid();
    vec2 sampleUV = uv;
    float hlFactor = 0.0;
    if (u_dotMode > 0.5) {
      sampleUV = (floor(uv * gridSize) + vec2(0.5)) / gridSize;
      hlFactor = imgfx_cellHighlight(sampleUV, aspect, t);
    }
    gl_FragColor = imgfx_shade(uv, imgfx_effectColor(sampleUV, aspect, t), hlFactor, gridSize);
  #endif
  }
`;
const local_a9cfd5c1 = /\bif\s*\(\s*u_effect\s*==\s*(\d+)\s*\)\s*\{/;
const local_dd34dfd4 = /^\s*else\s+if\s*\(\s*u_effect\s*==\s*(\d+)\s*\)\s*\{/;
function fn_330edb44(arg, arg_2) {
  let local = 0;
  for (let local = arg_2; local < arg.length; local++) {
    let local = arg[local];
    if (local === "{") {
      local++;
    } else if (local === "}" && --local === 0) {
      return local;
    }
  }
  return -1;
}
function fn_5ea2cc58(arg, arg_2) {
  let local = /uniform\s+int\s+u_effect\s*;/;
  if (!local.test(arg)) {
    return arg;
  }
  let local_2 = arg.replace(local, `const int u_effect = ${arg_2 | 0};`);
  let local_3 = local_a9cfd5c1.exec(local_2);
  if (!local_3) {
    return local_2;
  }
  let local_4 = local_3.index;
  let local_5 = local_4 + local_3[0].length - 1;
  let local_6 = "{}";
  let local_7 = -1;
  let local_8 = Number(local_3[1]);
  while (true) {
    let local = fn_330edb44(local_2, local_5);
    if (local < 0) {
      return local_2;
    }
    if (local_8 === arg_2) {
      local_6 = local_2.slice(local_5, local + 1);
    }
    local_7 = local + 1;
    let local_2 = local_dd34dfd4.exec(local_2.slice(local_7));
    if (!local_2) {
      break;
    }
    local_8 = Number(local_2[1]);
    local_5 = local_7 + local_2[0].length - 1;
  }
  if (/^\s*else\b/.test(local_2.slice(local_7))) {
    return local_2;
  }
  return local_2.slice(0, local_4) + local_6 + local_2.slice(local_7);
}
const local_f06debfc_38 = 1.25;
const local_f06debfc_39 = 2;
const local_f06debfc_40 = 320;
const local_f06debfc_41 = 64;
function fn_6972e579(arg, arg_2, arg_3) {
  let local = 6 + arg_3 * 74;
  return {
    gx: Math.max(2, Math.floor((local * arg) / local_f06debfc_40)),
    gy: Math.max(2, Math.floor((local * arg_2) / local_f06debfc_40)),
  };
}
function fn_fdddad73(arg, arg_2) {
  let local = Math.min(devicePixelRatio || 1, local_f06debfc_39);
  return {
    width: Math.max(1, Math.floor(arg * local)),
    height: Math.max(1, Math.floor(arg_2 * local)),
  };
}
function fn_eaf29633(arg) {
  let local = document.createElement("canvas");
  local.width = 8;
  local.height = 8;
  let local_2 = local.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: false,
    antialias: false,
    depth: false,
    stencil: false,
  });
  if (!local_2) {
    return null;
  }
  let local_3 = local_2.createBuffer();
  local_2.bindBuffer(local_2.ARRAY_BUFFER, local_3);
  local_2.bufferData(
    local_2.ARRAY_BUFFER,
    new Float32Array([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0]),
    local_2.STATIC_DRAW,
  );
  let local_4 = new Map();
  for (let local of arg) {
    for (let local of [0, 1, 2]) {
      let local = fn_00331327(local_2, local, local);
      if (!local) {
        return null;
      }
      local_4.set(`${local}:${local}`, local);
    }
  }
  let local_5 = local_2.getExtension("EXT_color_buffer_float") !== null;
  let local_6 = local_2.createTexture();
  let local_7 = local_2.createFramebuffer();
  let local_8 = 0;
  let local_9 = 0;
  let local_10 = (arg, arg_2) => {
    if (local_8 >= arg && local_9 >= arg_2) {
      return;
    }
    local_8 = Math.max(arg, local_8, 64);
    local_9 = Math.max(arg_2, local_9, 64);
    local_2.bindTexture(local_2.TEXTURE_2D, local_6);
    if (local_5) {
      local_2.texImage2D(
        local_2.TEXTURE_2D,
        0,
        local_2.RGBA32F,
        local_8,
        local_9,
        0,
        local_2.RGBA,
        local_2.FLOAT,
        null,
      );
    } else {
      local_2.texImage2D(
        local_2.TEXTURE_2D,
        0,
        local_2.RGBA8,
        local_8,
        local_9,
        0,
        local_2.RGBA,
        local_2.UNSIGNED_BYTE,
        null,
      );
    }
    local_2.texParameteri(
      local_2.TEXTURE_2D,
      local_2.TEXTURE_MIN_FILTER,
      local_2.NEAREST,
    );
    local_2.texParameteri(
      local_2.TEXTURE_2D,
      local_2.TEXTURE_MAG_FILTER,
      local_2.NEAREST,
    );
    local_2.texParameteri(
      local_2.TEXTURE_2D,
      local_2.TEXTURE_WRAP_S,
      local_2.CLAMP_TO_EDGE,
    );
    local_2.texParameteri(
      local_2.TEXTURE_2D,
      local_2.TEXTURE_WRAP_T,
      local_2.CLAMP_TO_EDGE,
    );
    local_2.bindFramebuffer(local_2.FRAMEBUFFER, local_7);
    local_2.framebufferTexture2D(
      local_2.FRAMEBUFFER,
      local_2.COLOR_ATTACHMENT0,
      local_2.TEXTURE_2D,
      local_6,
      0,
    );
    local_2.bindFramebuffer(local_2.FRAMEBUFFER, null);
  };
  let local_11 = (arg, arg_2) => {
    if (local.width >= arg && local.height >= arg_2) {
      return;
    }
    local.width = Math.max(arg, local.width);
    local.height = Math.max(arg_2, local.height);
  };
  let local_12 = (arg, arg_2) => {
    local_2.useProgram(arg.program);
    for (let local of arg.uniforms) {
      fn_14ebb58f(local_2, local, arg_2[local.name]);
    }
    local_2.bindBuffer(local_2.ARRAY_BUFFER, local_3);
    local_2.enableVertexAttribArray(0);
    local_2.vertexAttribPointer(0, 3, local_2.FLOAT, false, 0, 0);
    local_2.drawArrays(local_2.TRIANGLE_STRIP, 0, 4);
  };
  let local_13 = (arg, arg_2, arg_3, arg_4) => {
    local_2.bindFramebuffer(local_2.FRAMEBUFFER, null);
    local_2.viewport(arg, arg_2, arg_3, arg_4);
    local_2.enable(local_2.SCISSOR_TEST);
    local_2.scissor(arg, arg_2, arg_3, arg_4);
    local_2.clearColor(0, 0, 0, 0);
    local_2.clear(local_2.COLOR_BUFFER_BIT);
    local_2.enable(local_2.BLEND);
    local_2.blendFuncSeparate(
      local_2.SRC_ALPHA,
      local_2.ONE_MINUS_SRC_ALPHA,
      local_2.ONE,
      local_2.ONE_MINUS_SRC_ALPHA,
    );
  };
  let local_14 = () => Math.min(devicePixelRatio || 1, local_f06debfc_38);
  return {
    paint(arg, arg_2, arg_3, arg_4, arg_5) {
      if (local_2.isContextLost()) {
        return;
      }
      let local = local_14();
      let local_2 = Math.max(1, Math.floor(arg_2 * local));
      let local_3 = Math.max(1, Math.floor(arg_3 * local));
      local_11(local_2, local_3);
      let local_4 = fn_a00732d4(arg_4, local_2, local_3, local, arg_5);
      let { gx: local_5, gy: local_6 } = fn_18bab979(local_4);
      local_4.u_grid = [local_5, local_6];
      local_10(local_5, local_6);
      local_2.bindFramebuffer(local_2.FRAMEBUFFER, local_7);
      local_2.viewport(0, 0, local_5, local_6);
      local_2.enable(local_2.SCISSOR_TEST);
      local_2.scissor(0, 0, local_5, local_6);
      local_2.disable(local_2.BLEND);
      local_12(local_4.get(`1:${arg_4.preset.effectIndex}`), local_4);
      local_13(0, 0, local_2, local_3);
      local_2.activeTexture(local_2.TEXTURE0);
      local_2.bindTexture(local_2.TEXTURE_2D, local_6);
      local_4.u_fieldSize = [local_8, local_9];
      local_4.u_field = 0;
      local_12(local_4.get(`2:${arg_4.preset.effectIndex}`), local_4);
      let { width: local_7, height: local_8 } = fn_fdddad73(arg_2, arg_3);
      if (arg.width !== local_7 || arg.height !== local_8) {
        arg.width = local_7;
        arg.height = local_8;
      }
      let local_9 = arg.getContext("2d");
      local_9.clearRect(0, 0, local_7, local_8);
      local_9.imageSmoothingEnabled = false;
      local_9.drawImage(
        local,
        0,
        local.height - local_3,
        local_2,
        local_3,
        0,
        0,
        local_7,
        local_8,
      );
    },
    sample(arg, arg_2, arg_3, arg_4) {
      let local = local_f06debfc_41;
      let local_2 = Math.max(
        2,
        Math.round((local_f06debfc_41 * arg_2) / Math.max(1, arg)),
      );
      if (local_2.isContextLost()) {
        return null;
      }
      local_11(local, local_2);
      let local_3 = fn_a00732d4(
        arg_3,
        local,
        local_2,
        local / Math.max(1, arg),
        arg_4,
      );
      local_3.u_dotMode = 0;
      local_3.u_fillOpacity = 0;
      local_13(0, 0, local, local_2);
      local_12(local_4.get(`0:${arg_3.preset.effectIndex}`), local_3);
      let local_4 = local_2.createBuffer();
      local_2.bindBuffer(local_2.PIXEL_PACK_BUFFER, local_4);
      local_2.bufferData(
        local_2.PIXEL_PACK_BUFFER,
        local * local_2 * 4,
        local_2.STREAM_READ,
      );
      local_2.readPixels(
        0,
        0,
        local,
        local_2,
        local_2.RGBA,
        local_2.UNSIGNED_BYTE,
        0,
      );
      local_2.bindBuffer(local_2.PIXEL_PACK_BUFFER, null);
      let local_5 = local_2.fenceSync(local_2.SYNC_GPU_COMMANDS_COMPLETE, 0);
      local_2.flush();
      if (local_5) {
        return {
          buffer: local_4,
          sync: local_5,
          width: local,
          height: local_2,
        };
      }
      return null;
    },
    collect({ buffer: arg, sync: arg_2, width: arg_3, height: arg_4 }) {
      if (
        local_2.getSyncParameter(arg_2, local_2.SYNC_STATUS) !==
        local_2.SIGNALED
      ) {
        return null;
      }
      let local = new Uint8Array(arg_3 * arg_4 * 4);
      local_2.bindBuffer(local_2.PIXEL_PACK_BUFFER, arg);
      local_2.getBufferSubData(local_2.PIXEL_PACK_BUFFER, 0, local);
      local_2.bindBuffer(local_2.PIXEL_PACK_BUFFER, null);
      local_2.deleteBuffer(arg);
      local_2.deleteSync(arg_2);
      return {
        data: local,
        width: arg_3,
        height: arg_4,
      };
    },
  };
}
function fn_00331327(arg, arg_2, arg_3) {
  let local = `precision highp float;
precision highp int;
#define IMGFX_PASS ${arg_3}
`;
  let local_2 = fn_6b51edc6(
    arg,
    arg.VERTEX_SHADER,
    `${local}attribute vec3 position;
${local_e0c14f0d}`,
  );
  let local_3 = fn_6b51edc6(
    arg,
    arg.FRAGMENT_SHADER,
    local + fn_5ea2cc58(local_155f994c, arg_2),
  );
  if (!local_2 || !local_3) {
    return null;
  }
  let local_4 = arg.createProgram();
  arg.attachShader(local_4, local_2);
  arg.attachShader(local_4, local_3);
  arg.bindAttribLocation(local_4, 0, "position");
  arg.linkProgram(local_4);
  if (!arg.getProgramParameter(local_4, arg.LINK_STATUS)) {
    console.error("not-here mosaic:", arg.getProgramInfoLog(local_4));
    return null;
  }
  let local_5 = [];
  let local_6 = arg.getProgramParameter(local_4, arg.ACTIVE_UNIFORMS);
  for (let local = 0; local < local_6; local++) {
    let local = arg.getActiveUniform(local_4, local);
    let local_2 = local && arg.getUniformLocation(local_4, local.name);
    if (local && local_2) {
      local_5.push({
        location: local_2,
        name: local.name,
        type: local.type,
      });
    }
  }
  return {
    program: local_4,
    uniforms: local_5,
  };
}
function fn_6b51edc6(arg, arg_2, arg_3) {
  let local = arg.createShader(arg_2);
  if (!local) {
    return null;
  }
  arg.shaderSource(local, arg_3);
  arg.compileShader(local);
  if (arg.getShaderParameter(local, arg.COMPILE_STATUS)) {
    return local;
  }
  console.error("not-here mosaic:", arg.getShaderInfoLog(local));
  return null;
}
function fn_14ebb58f(arg, arg_2, arg_3) {
  if (arg_3 === undefined) {
    return;
  }
  let local = typeof arg_3 === "number" ? [arg_3] : arg_3;
  switch (arg_2.type) {
    case arg.FLOAT:
      arg.uniform1f(arg_2.location, local[0]);
      break;
    case arg.FLOAT_VEC2:
      arg.uniform2f(arg_2.location, local[0], local[1]);
      break;
    case arg.FLOAT_VEC3:
      arg.uniform3f(arg_2.location, local[0], local[1], local[2]);
      break;
    case arg.INT:
    case arg.SAMPLER_2D:
      arg.uniform1i(arg_2.location, local[0]);
      break;
  }
}
function fn_a00732d4(arg, arg_2, arg_3, arg_4, arg_5) {
  let local = arg.preset;
  let local_2 = {
    u_resolution: [arg_2, arg_3],
    u_dpr: arg_4,
    u_time: arg_5,
    u_speed: local.speed,
    u_intensity: local.intensity,
    u_scale: local.scale,
    u_direction: (local.direction * Math.PI) / 180,
    u_softness: local.softness,
    u_distortion: local.distortion,
    u_complexity: local.complexity,
    u_shape: local.shape,
    u_flicker: local.flicker,
    u_vignette: local.vignette,
    u_vigOpacity: local.vigOpacity,
    u_blur: local.blur,
    u_highlight: local.highlight,
    u_shaderOpacity: local.shaderOpacity,
    u_dotMode: 1,
    u_sweepEase: 0,
    u_cellSize: local.cellSize,
    u_gap: local.gap,
    u_hlScale: local.hlScale,
    u_fillOpacity: local.fillOpacity,
    u_edgeFade: local.edgeFade,
    u_fadeStr: local.fadeStr,
    u_cardBg: fn_4a5b2742(arg.cardBg),
  };
  for (let local = 0; local < 7; local++) {
    local_2[`u_color${local + 1}`] = fn_4a5b2742(
      arg.colors[local] ?? local.colors[local],
    );
    local_2[`u_alpha${local + 1}`] = local.alphas[local];
  }
  return local_2;
}
function fn_18bab979(arg) {
  let local = Math.fround;
  let [local_2, local_3] = arg.u_resolution;
  let local_4 = local(Math.max(arg.u_dpr, 0.0001));
  let local_5 = local(6 + local(local(arg.u_cellSize) * 74));
  return {
    gx: Math.max(
      2,
      Math.floor(
        local(
          local(local_5 * local(local(local_2) / local_4)) / local_f06debfc_40,
        ),
      ),
    ),
    gy: Math.max(
      2,
      Math.floor(
        local(
          local(local_5 * local(local(local_3) / local_4)) / local_f06debfc_40,
        ),
      ),
    ),
  };
}
const local_f06debfc_42 = 800;
const local_f06debfc_43 = 300;
const local_f06debfc_44 = 1;
const local_f06debfc_45 = 0.5;
const local_f06debfc_46 = 0.03;
const local_f06debfc_47 = 0.6;
const local_f06debfc_48 = 800;
const local_f06debfc_49 = 400;
const local_f06debfc_50 = 1200;
const local_8279ada3 =
  local_f06debfc_48 + Math.max(local_f06debfc_49, local_f06debfc_50);
const local_f06debfc_51 = 0.006;
function fn_b7b87904(arg, arg_2, arg_3, arg_4, arg_5) {
  let local = () => document.createElement("canvas").getContext("2d");
  return {
    overlay: arg,
    shader: arg_2,
    cssW: arg_3,
    cssH: arg_4,
    seed: arg_5,
    pix: local(),
    drop: local(),
    dropData: null,
    field: null,
    covers: new Map(),
  };
}
function fn_44c3043f(arg, arg_2) {
  let { width: local, height: local_2 } = arg.overlay;
  let local_3 = arg.covers.get(arg_2);
  if (local_3 && local_3.width === local && local_3.height === local_2) {
    return local_3;
  }
  local_3 ??= document.createElement("canvas");
  local_3.width = local;
  local_3.height = local_2;
  arg.covers.set(arg_2, local_3);
  let {
    sx: local_4,
    sy: local_5,
    sw: local_6,
    sh: local_7,
  } = fn_d945a04b(arg_2.naturalWidth, arg_2.naturalHeight, local, local_2);
  let local_8 = local_3.getContext("2d");
  local_8.imageSmoothingEnabled = true;
  local_8.imageSmoothingQuality = "high";
  local_8.drawImage(
    arg_2,
    local_4,
    local_5,
    local_6,
    local_7,
    0,
    0,
    local,
    local_2,
  );
  return local_3;
}
function fn_d945a04b(arg, arg_2, arg_3, arg_4) {
  let local = arg_3 / Math.max(1, arg_4);
  let local_2 = 0;
  let local_3 = 0;
  let local_4 = arg;
  let local_5 = arg_2;
  if (arg / Math.max(1, arg_2) > local) {
    local_4 = arg_2 * local;
    local_2 = (arg - local_4) / 2;
  } else {
    local_5 = arg / local;
    local_3 = (arg_2 - local_5) / 2;
  }
  let local_6 = Math.min(local_4, local_5) * local_f06debfc_51;
  if (local_4 - 2 * local_6 > 1 && local_5 - 2 * local_6 > 1) {
    local_2 += local_6;
    local_3 += local_6;
    local_4 -= 2 * local_6;
    local_5 -= 2 * local_6;
  }
  return {
    sx: local_2,
    sy: local_3,
    sw: local_4,
    sh: local_5,
  };
}
const local_2863acd8 = (arg) => arg * arg * (3 - 2 * arg);
const local_c18a25af_2 = (arg) => 1 - (1 - Math.max(0, Math.min(1, arg))) ** 3;
const local_d9ed9897 = (arg, arg_2) => {
  let local = Math.sin(arg * 127.1 + arg_2 * 17.23) * 43758.5453;
  return local - Math.floor(local);
};
const local_dcca7474 = (arg) => {
  if (arg < 0) {
    return 0;
  }
  if (arg > 1) {
    return 1;
  }
  return arg;
};
function fn_9dc6072e(arg, arg_2) {
  let { overlay: local, shader: local_2, pix: local_3, drop: local_4 } = arg;
  let { from: local_5, to: local_6, preset: local_7, sinceMs: local_8 } = arg_2;
  let { width: local_9, height: local_10 } = local;
  let local_11 = local.getContext("2d");
  let { gx: local_12, gy: local_13 } = fn_6972e579(
    arg.cssW,
    arg.cssH,
    local_7.cellSize,
  );
  let local_14 = local_12 * local_13;
  let local_15 = local_8 - arg_2.handoffMs;
  let local_16 =
    local_15 < 0
      ? 0
      : local_2863acd8(Math.min(1, local_15 / local_f06debfc_48));
  let local_17 = local_15 < 0 ? -1 : local_15 - local_f06debfc_48;
  let local_18 =
    local_17 <= 0
      ? 0
      : local_2863acd8(Math.min(1, local_17 / local_f06debfc_49));
  let local_19 = local_17 <= 0 ? 0 : Math.min(1, local_17 / local_f06debfc_50);
  let local_20 = local_17 > 0;
  let local_21 = Math.min(1, local_8 / local_f06debfc_42);
  let local_22 = local_2863acd8(local_21);
  let local_23 = local_21 < 1;
  let local_24 = Math.min(
    1,
    Math.max(0, local_8 - (local_f06debfc_42 - local_f06debfc_43)) /
      local_f06debfc_43,
  );
  let local_25 = 1 - local_2863acd8(local_24);
  let local_26 = Math.min(
    1,
    Math.max(0, local_8 - (local_f06debfc_42 - local_f06debfc_43)) /
      (local_f06debfc_44 * 1000),
  );
  let local_27 = local_2863acd8(local_26);
  let local_28 = local_27 * local_f06debfc_45;
  local_2.style.opacity = String(local_27);
  if (local_3.canvas.width !== local_12 || local_3.canvas.height !== local_13) {
    local_3.canvas.width = local_12;
    local_3.canvas.height = local_13;
  }
  if (
    local_4.canvas.width !== local_12 ||
    local_4.canvas.height !== local_13 ||
    !arg.dropData
  ) {
    local_4.canvas.width = local_12;
    local_4.canvas.height = local_13;
    arg.dropData = local_4.createImageData(local_12, local_13);
    arg.dropData.data.fill(255);
  }
  let local_29 = Math.max(local_7.flicker, 0.5);
  let local_30 = arg_2.clock * Math.max(local_7.speed, 2) * 1.6;
  let local_31 = Math.floor(local_30);
  let local_32 = local_31 % 1024;
  let local_33 = (local_32 + 1) % 1024;
  let local_34 = local_2863acd8(local_30 - local_31);
  if (arg_2.sample || !arg.field || arg.field.length !== local_14) {
    if (!arg.field || arg.field.length !== local_14) {
      arg.field = new Float32Array(local_14);
    }
    let local = arg.field;
    if (arg_2.sample) {
      let { data: local, width: local_2, height: local_3 } = arg_2.sample;
      let local_4 = 1;
      let local_5 = 0;
      for (let local = 0; local < local_13; local++) {
        let local =
          local_3 -
          1 -
          Math.min(local_3 - 1, (((local + 0.5) * local_3) / local_13) | 0);
        for (let local = 0; local < local_12; local++) {
          let local = Math.min(
            local_2 - 1,
            (((local + 0.5) * local_2) / local_12) | 0,
          );
          let local_2 = (local * local_2 + local) * 4;
          let local_3 =
            (local[local_2] * 0.299 +
              local[local_2 + 1] * 0.587 +
              local[local_2 + 2] * 0.114) /
            255;
          local[local * local_12 + local] = local_3;
          if (local_3 < local_4) {
            local_4 = local_3;
          }
          if (local_3 > local_5) {
            local_5 = local_3;
          }
        }
      }
      let local_6 = local_5 - local_4 > 0.001 ? 1 / (local_5 - local_4) : 0;
      for (let local = 0; local < local_14; local++) {
        local[local] = local_6 > 0 ? (local[local] - local_4) * local_6 : 0.5;
      }
    } else {
      local.fill(0.5);
    }
  }
  let local_35 = arg.field;
  let local_36 = arg.dropData.data;
  let local_37 = 1 / (2 * local_f06debfc_46);
  let local_38 = local_29 * 0.6 * (1 - local_19);
  let local_39 = 1 - local_f06debfc_47;
  let local_40 = local_20 ? local_c18a25af_2(local_19) : 0;
  let local_41 = 7.142857142857142;
  let local_42 = local_7.flicker;
  for (let local = 0; local < local_14; local++) {
    let local =
      local_d9ed9897(local, local_32) * (1 - local_34) +
      local_d9ed9897(local, local_33) * local_34;
    let local_2 = local_d9ed9897(local, arg.seed);
    let local_3 = local_dcca7474(
      0.5 +
        (local_35[local] * local_f06debfc_47 +
          local_2 * local_39 +
          (local - 0.5) * local_38 -
          local_28) *
          local_37,
    );
    if (local_23) {
      let local = local_dcca7474(0.5 + (local_22 - local_2) * local_41);
      let local_2 = 1 - Math.abs(local_22 - local_2) * 6.25;
      if (local_2 > 0) {
        local = local_dcca7474(
          local + (local - 0.5) * local_29 * 1.6 * local_2,
        );
      }
      if (local < local_3) {
        local_3 = local;
      }
    }
    if (local_20) {
      let local = local_dcca7474(0.5 + (local_2 - local_40) * local_41);
      if (local_42 > 0.003) {
        let local = 1 - Math.abs(local_40 - local_2) * 6.25;
        if (local > 0) {
          local = local_dcca7474(
            local + (local - 0.5) * local_42 * 1.6 * local,
          );
        }
      }
      if (local < local_3) {
        local_3 = local;
      }
    }
    local_36[local * 4 + 3] = (local_3 * 255 + 0.5) | 0;
  }
  local_4.putImageData(arg.dropData, 0, 0);
  local_3.globalCompositeOperation = "source-over";
  local_3.clearRect(0, 0, local_12, local_13);
  local_3.imageSmoothingEnabled = true;
  local_3.imageSmoothingQuality = "high";
  if (local_16 < 1) {
    local_3.drawImage(
      fn_44c3043f(arg, local_5),
      0,
      0,
      local_9,
      local_10,
      0,
      0,
      local_12,
      local_13,
    );
  }
  if (local_16 > 0) {
    local_3.globalAlpha = local_16;
    local_3.drawImage(
      fn_44c3043f(arg, local_6),
      0,
      0,
      local_9,
      local_10,
      0,
      0,
      local_12,
      local_13,
    );
    local_3.globalAlpha = 1;
  }
  local_3.globalCompositeOperation = "destination-in";
  local_3.imageSmoothingEnabled = false;
  local_3.drawImage(local_4.canvas, 0, 0);
  local_3.globalCompositeOperation = "source-over";
  local_11.clearRect(0, 0, local_9, local_10);
  if (local_23 && local_25 > 0) {
    local_11.imageSmoothingEnabled = true;
    local_11.globalAlpha = local_25;
    local_11.drawImage(fn_44c3043f(arg, local_5), 0, 0);
    local_11.globalAlpha = 1;
  } else if (local_20 && local_18 > 0) {
    local_11.imageSmoothingEnabled = true;
    local_11.globalAlpha = local_18;
    local_11.drawImage(fn_44c3043f(arg, local_6), 0, 0);
    local_11.globalAlpha = 1;
  }
  local_11.imageSmoothingEnabled = false;
  local_11.drawImage(
    local_3.canvas,
    0,
    0,
    local_12,
    local_13,
    0,
    0,
    local_9,
    local_10,
  );
  local_11.imageSmoothingEnabled = true;
}
function fn_765b73aa(arg, arg_2) {
  let local = arg.overlay.getContext("2d");
  local.clearRect(0, 0, arg.overlay.width, arg.overlay.height);
  local.drawImage(fn_44c3043f(arg, arg_2), 0, 0);
  arg.shader.style.opacity = "0";
}
function fn_b4bdf560(arg, arg_2) {
  let { width: local, height: local_2 } = arg.overlay;
  let local_3 = Math.max(arg_2.width, arg_2.height * 1.7777777777777777);
  let {
    sx: local_4,
    sy: local_5,
    sw: local_6,
  } = fn_d945a04b(local_3, arg_2.height, local, local_2);
  let local_7 = local / local_6;
  let local_8 = arg.overlay.getContext("2d");
  local_8.fillStyle = "#000";
  local_8.fillRect(0, 0, local, local_2);
  local_8.setTransform(
    local_7,
    0,
    0,
    local_7,
    -local_4 * local_7,
    -local_5 * local_7,
  );
  if (local_3 > arg_2.width) {
    local_8.save();
    local_8.translate(local_3, 0);
    local_8.scale(-1, 1);
    local_8.drawImage(arg_2, 0, 0);
    local_8.restore();
  }
  local_8.drawImage(arg_2, 0, 0);
  local_8.setTransform(1, 0, 0, 1, 0, 0);
  arg.shader.style.opacity = "0";
}
const local_f06debfc_52 = 24;
const local_ff205ca8 = (arg, arg_2, arg_3) =>
  0.299 * arg + 0.587 * arg_2 + 0.114 * arg_3;
const local_1840037a = (arg, arg_2, arg_3) =>
  `#${[arg, arg_2, arg_3].map((arg) => Math.round(arg).toString(16).padStart(2, "0")).join("")}`;
function fn_0f5e4a9f(arg, arg_2) {
  let local = document.createElement("canvas").getContext("2d", {
    willReadFrequently: true,
  });
  if (!local || arg.width === 0 || arg.height === 0) {
    return null;
  }
  local.canvas.width = local_f06debfc_52;
  local.canvas.height = local_f06debfc_52;
  local.drawImage(arg, 0, 0, local_f06debfc_52, local_f06debfc_52);
  let local_2 = local.getImageData(
    0,
    0,
    local_f06debfc_52,
    local_f06debfc_52,
  ).data;
  let local_3 = [];
  let local_4 = 0;
  let local_5 = 0;
  let local_6 = 0;
  for (let local = 0; local < local_2.length; local += 4) {
    if (local_2[local + 3] < 8) {
      continue;
    }
    let local = local_2[local];
    let local_2 = local_2[local + 1];
    let local_3 = local_2[local + 2];
    local_3.push({
      r: local,
      g: local_2,
      b: local_3,
      lum: local_ff205ca8(local, local_2, local_3),
    });
    local_4 += local;
    local_5 += local_2;
    local_6 += local_3;
  }
  if (local_3.length === 0) {
    return null;
  }
  local_3.sort((arg, arg_2) => arg.lum - arg_2.lum);
  let local_7 = arg_2
    .map((arg, arg_2) => ({
      slot: arg_2,
      lum: local_ff205ca8(...fn_4a5b2742(arg)),
    }))
    .sort((arg, arg_2) => arg.lum - arg_2.lum);
  let local_8 = Array(local_7.length);
  for (let local = 0; local < local_7.length; local++) {
    let local = 0.05 + (0.9 * local) / Math.max(1, local_7.length - 1);
    let local_2 =
      local_3[
        Math.min(local_3.length - 1, Math.round(local * (local_3.length - 1)))
      ];
    local_8[local_7[local].slot] = local_1840037a(
      local_2.r,
      local_2.g,
      local_2.b,
    );
  }
  return {
    colors: local_8,
    cardBg: local_1840037a(
      local_4 / local_3.length,
      local_5 / local_3.length,
      local_6 / local_3.length,
    ),
  };
}
const local_f090a36f_2 = local_2c437ce6;
const local_f06debfc_53 = 12;
const local_f06debfc_54 = 0.12;
const local_f06debfc_55 = 1.4;
const local_16468f59 = {
  handoffMs: 2500,
  churnS: 0.9,
};
const local_16468f59_2 = {
  handoffMs: 1700,
  churnS: 0.46,
};
const local_f06debfc_56 = 100;
const local_3e9d76f0 = `
.ne-not-here-mosaic { position: absolute; inset: 0; border-radius: inherit; overflow: hidden; pointer-events: none; }
.ne-not-here-mosaic > canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
`;
const local_6befcee0 = (arg) => arg.handoffMs / arg.churnS;
const local_f6af35d5 = (arg) =>
  (arg.handoffMs + local_8279ada3) / local_6befcee0(arg);
function fn_fa16586e(arg, arg_2, arg_3, arg_4) {
  let local = arg_3 + local_f06debfc_55;
  let local_2 = fn_eaf29633([local_f090a36f_2.effectIndex]);
  if (!local_2 || arg.length === 0) {
    return null;
  }
  let local_3 = arg.map((arg) => {
    let local = new Image();
    local.src = arg;
    return local;
  });
  let local_4 = null;
  let local_5 = false;
  let local_6 = () => {
    if (!document.querySelector("style.ne-not-here-mosaic-style")) {
      let local = document.createElement("style");
      local.className = "ne-not-here-mosaic-style";
      local.textContent = local_3e9d76f0;
      document.head.append(local);
    }
    return [...document.querySelectorAll("#secondary yt-thumbnail-view-model")]
      .filter((arg) => {
        let local = arg.getBoundingClientRect();
        return (
          local.width > 0 &&
          local.bottom > 0 &&
          local.top < innerHeight * 2.5 &&
          local.right > 0 &&
          local.left < innerWidth
        );
      })
      .slice(0, local_f06debfc_53)
      .flatMap((arg, arg_2) => {
        let local = arg.querySelector("img");
        if (!local) {
          return [];
        }
        let { width: local_2, height: local_3 } = arg.getBoundingClientRect();
        let local_4 = document.createElement("div");
        local_4.className = "ne-not-here-mosaic";
        local_4.hidden = true;
        let local_5 = document.createElement("canvas");
        let local_6 = document.createElement("canvas");
        Object.assign(local_6, fn_fdddad73(local_2, local_3));
        local_4.append(local_5, local_6);
        let local_7 = arg.querySelector(".ytThumbnailViewModelImage");
        if (local_7) {
          local_7.after(local_4);
        } else {
          arg.prepend(local_4);
        }
        return [
          {
            card: fn_b7b87904(
              local_6,
              local_5,
              local_2,
              local_3,
              2000 + arg_2 * 31,
            ),
            wrap: local_4,
            original: local,
            still: local_3[arg_2 % local_3.length],
            looks: new Map(),
            painted: "",
            sampled: "",
            reading: null,
          },
        ];
      });
  };
  let local_7 = (arg, arg_2) => {
    let local = arg.looks.get(arg_2);
    if (!local) {
      local_5 = true;
      let local = fn_0f5e4a9f(
        fn_44c3043f(arg.card, arg_2),
        local_f090a36f_2.colors,
      );
      local = {
        preset: local_f090a36f_2,
        colors: local?.colors ?? local_f090a36f_2.colors,
        cardBg: local?.cardBg ?? "#0f0f0f",
      };
      arg.looks.set(arg_2, local);
    }
    return local;
  };
  let local_8 = (arg, arg_2, arg_3, arg_4) => {
    let { card: local, wrap: local_2, original: local_3, still: local_4 } = arg;
    let local_5 = (arg) => arg.complete && arg.naturalWidth > 0;
    let local_6 = arg_2 + arg_2 * local_f06debfc_54;
    let local_7 =
      arg_3 > 1
        ? Math.max(
            0,
            Math.min(
              local_f06debfc_54,
              (local_f06debfc_55 - local_f6af35d5(local_16468f59_2)) /
                (arg_3 - 1),
            ),
          )
        : 0;
    let local_8 = arg_3 + arg_2 * local_7;
    let local_9 = arg_4 >= local_8;
    let local_10 = local_9 ? local_16468f59_2 : local_16468f59;
    let local_11 =
      (arg_4 - (local_9 ? local_8 : local_6)) * local_6befcee0(local_10);
    let local_12 = local_11 >= local_10.handoffMs + local_8279ada3;
    if (
      arg_4 < local_6 ||
      (local_9 && local_12) ||
      !local_5(local_3) ||
      !local_5(local_4)
    ) {
      local_2.hidden = true;
      arg.painted = "";
      return;
    }
    local_2.hidden = false;
    if (local_12) {
      if (!local_9 && !local_5 && !arg.looks.has(local_4)) {
        local_7(arg, local_4);
      }
      if (arg_4?.width) {
        fn_b4bdf560(local, arg_4);
      } else if (arg.painted !== "held") {
        fn_765b73aa(local, local_4);
      }
      arg.painted = "held";
      return;
    }
    let local_13 = Math.floor(local_11 / local_f06debfc_56);
    let local_14 = `${local_9}:${local_13}`;
    if (arg.painted === local_14) {
      return;
    }
    arg.painted = local_14;
    let [local_15, local_16] = local_9
      ? [local_4, local_3]
      : [local_3, local_4];
    let local_17 = local_7(arg, local_15);
    local_2.style.background = local_17.cardBg;
    let local_18 = 100 + arg_2 * 37.7 + local_11 / 1000;
    let local_19 = `${local_9}`;
    let local_20 = arg.reading && local_2.collect(arg.reading);
    if (local_20) {
      arg.reading = null;
    }
    if (arg.sampled !== local_19 && !arg.reading) {
      arg.reading = local_2.sample(local.cssW, local.cssH, local_17, local_18);
      arg.sampled = local_19;
    }
    local_2.paint(local.shader, local.cssW, local.cssH, local_17, local_18);
    fn_9dc6072e(local, {
      from: local_15,
      to: local_16,
      preset: local_f090a36f_2,
      sinceMs: local_11,
      handoffMs: local_10.handoffMs,
      clock: local_18,
      sample: local_20,
    });
  };
  return {
    show(arg) {
      if (arg < arg_2 || arg >= local) {
        if (local_4) {
          for (let { wrap: local } of local_4) {
            local.remove();
          }
        }
        local_4 = null;
        return;
      }
      local_4 ??= local_6();
      local_5 = false;
      for (let local = 0; local < local_4.length; local++) {
        local_8(local_4[local], local, local_4.length, arg);
      }
    },
  };
}
const local_bda00dce = "./assets/splice.jpg";
const local_773e8a8f = "#secondary yt-lockup-view-model";
const local_7717044e = "ytSpecTouchFeedbackShapeHovered";
const local_6516f067 = "ytd-watch-metadata ytd-video-owner-renderer #avatar";
const local_f047fa1f =
  "#secondary yt-thumbnail-view-model, #related yt-thumbnail-view-model";
const local_81040e28 = ".ytp-autonav-endscreen-upnext-thumbnail";
const local_50280b49 = "ничего не будет";
const local_f06debfc_57 = 28;
const local_f06debfc_58 = 0.18;
const local_825f2587_3 = (arg) => Math.min(1, Math.max(0, arg));
function fn_c2ee4c52(arg) {
  let local = arg.root.querySelector(".iv-branding");
  let local_2 = document.createElement("img");
  local_2.className = "ne-not-here-splice";
  local_2.src = local_bda00dce;
  local_2.alt = "";
  local_2.hidden = true;
  arg.stage.append(local_2);
  let local_3 = null;
  let local_4 = -1;
  let local_5 = [];
  let local_6 = "none";
  let local_7 = document.title;
  let local_8 = arg.root.querySelector(local_81040e28);
  let local_9 = local_8?.style.backgroundImage ?? "";
  let local_10 = (arg) => {
    let local = arg.root.getBoundingClientRect().right;
    return (
      [...document.querySelectorAll(local_773e8a8f)]
        .filter((arg) => {
          let local = arg.getBoundingClientRect();
          return (
            local.left >= local && local.bottom > 0 && local.top < innerHeight
          );
        })
        [arg]?.querySelector(".ytSpecTouchFeedbackShapeHost") ?? null
    );
  };
  return {
    show(arg) {
      let local = local_b8673729.find(
        ([arg, arg_2]) => arg >= arg && arg < arg_2,
      );
      let local_2 = local ? local_10(local[2]) : null;
      if (local_2 !== local_3) {
        local_3?.classList.remove(local_7717044e);
        local_2?.classList.add(local_7717044e);
        local_3 = local_2;
      }
      local_2.hidden = arg < local_df433583[0] || arg >= local_df433583[1];
      let local_3 = arg >= local_ffd9fb21.screamer + 0.1;
      let local_4 = local_3
        ? "haunt"
        : arg >= local_df433583_2[0] && arg < local_df433583_2[1]
          ? "tease"
          : "none";
      if (local_4 !== local_6) {
        local_6 = local_4;
        for (let local of local_5) {
          if (local.parentElement?.dataset.neTeased) {
            local.parentElement.style.position = "";
            delete local.parentElement.dataset.neTeased;
          }
          local.remove();
        }
        local_5 = (
          local_4 === "tease"
            ? [
                local_10(0)
                  ?.closest(local_773e8a8f)
                  ?.querySelector("yt-thumbnail-view-model"),
                document.querySelector(local_6516f067),
              ]
            : local_4 === "haunt"
              ? [
                  ...document.querySelectorAll(local_f047fa1f),
                  document.querySelector(local_6516f067),
                ]
              : []
        ).flatMap((arg) => {
          if (!(arg instanceof HTMLElement)) {
            return [];
          }
          if (getComputedStyle(arg).position === "static") {
            arg.style.position = "relative";
            arg.dataset.neTeased = "1";
          }
          let local = local_2.cloneNode();
          local.hidden = false;
          local.style.borderRadius = "inherit";
          arg.append(local);
          return [local];
        });
        if (local_8) {
          local_8.style.backgroundImage = local_3
            ? `url("${local_bda00dce}")`
            : local_9;
        }
        document.title = local_3 ? local_50280b49 : local_7;
      }
      if (local) {
        let local =
          local_825f2587_3((arg - local_ffd9fb21.reach) / local_f06debfc_58) -
          local_825f2587_3((arg - local_ffd9fb21.putBack) / local_f06debfc_58);
        if (local !== local_4) {
          local_4 = local;
          local.style.translate = local
            ? `${local * local_f06debfc_57}px 0`
            : "";
          local.style.opacity = local ? String(1 - local) : "";
        }
      }
    },
  };
}
const local_bfb2e541 = [
  "#movie_player",
  "ytd-watch-metadata #title",
  "ytd-watch-metadata #owner",
  "ytd-watch-metadata #actions",
  "ytd-watch-metadata #description",
  "#secondary yt-lockup-view-model",
  "ytd-comments-header-renderer",
  "ytd-comment-thread-renderer",
  "#chat-container",
  ".ne-was-here",
  "ytd-masthead #start",
  "ytd-masthead #center",
  "ytd-masthead #end",
];
const local_f06debfc_59 = 24;
function fn_82a867bc() {
  let local = local_bfb2e541
    .flatMap((arg) => [...document.querySelectorAll(arg)])
    .filter((arg) => {
      let local = arg.getBoundingClientRect();
      return (
        local.width > 24 &&
        local.height > 16 &&
        local.bottom > 0 &&
        local.top < innerHeight
      );
    });
  return local
    .filter((arg) => !local.some((arg) => arg !== arg && arg.contains(arg)))
    .slice(0, local_f06debfc_59);
}
function fn_8337cb13(arg, arg_2 = 1) {
  for (let local of arg) {
    let local = (Math.random() - 0.5) * 60 * arg_2;
    let local_2 = (Math.random() - 0.5) * 36 * arg_2;
    let local_3 = (Math.random() - 0.5) * 7 * arg_2;
    local.animate(
      fn_67bd9ac2(1, local_1512711b, (arg) => ({
        transform: `translate(${local * arg}px, ${local_2 * arg}px) rotate(${local_3 * arg}deg)`,
      })),
      {
        duration: 1000,
        delay: Math.random() * 140,
      },
    );
  }
}
function fn_2352cc9b(arg) {
  for (let local of arg) {
    local.animate(
      fn_67bd9ac2(0.7, local_1512711b, (arg) => ({
        transform: `translateY(${arg * 9}px) scale(${1 - arg * 0.012})`,
      })),
      {
        duration: 700,
      },
    );
  }
}
const local_f06debfc_60 = 0.13;
const local_1d4cd60b = (arg) => {
  if (arg < local_f06debfc_60) {
    return Math.sin((arg / local_f06debfc_60) * (Math.PI / 2));
  }
  return fn_fe8f2c82(arg - local_f06debfc_60, 0.13, 6);
};
function fn_4e09b41a(arg) {
  arg.forEach((arg, arg_2) => {
    arg.animate(
      fn_67bd9ac2(0.8, local_1d4cd60b, (arg) => ({
        transform: `translateY(${arg * -10}px)`,
      })),
      {
        duration: 800,
        delay: arg_2 * 50,
      },
    );
  });
}
function fn_220dc0ed() {
  return (
    [document.querySelector("ytd-app"), document.body, document.documentElement]
      .map(
        (arg) =>
          arg &&
          getComputedStyle(arg)
            .backgroundColor.match(/[\d.]+/g)
            ?.map(Number),
      )
      .find((arg) => arg && arg.length >= 3 && (arg[3] ?? 1) > 0) ?? [
      15, 15, 15,
    ]
  )
    .slice(0, 3)
    .map((arg) => arg / 255);
}
function fn_4cac3d1f(arg, { className: arg_2, isLayered: arg_3 }) {
  let local = document.createElement("canvas");
  local.className = arg_2;
  let local_2 = local.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
  });
  if (!local_2) {
    return null;
  }
  let local_3 = (arg, arg_2) => {
    let local = local_2.createShader(arg);
    local_2.shaderSource(local, arg_2);
    local_2.compileShader(local);
    return local;
  };
  let local_4 = local_2.createProgram();
  local_2.attachShader(
    local_4,
    local_3(
      local_2.VERTEX_SHADER,
      `#version 300 es
in vec2 corner;
out vec2 at;
void main() {
  at = corner * 0.5 + 0.5;
  at.y = 1.0 - at.y;
  gl_Position = vec4(corner, 0.0, 1.0);
}`,
    ),
  );
  local_2.attachShader(
    local_4,
    local_3(
      local_2.FRAGMENT_SHADER,
      `#version 300 es
precision highp float;
uniform sampler2D frame;
uniform vec4 first;
uniform vec4 second;
uniform float clock;
uniform float contrast;
uniform float lift;
uniform float saturation;
uniform vec3 tint;
uniform vec3 shadows;
uniform vec3 highlights;
uniform float bleach;
uniform float halation;
uniform float grain;
uniform float vignette;
uniform float bars;
uniform vec3 page;
uniform float fisheye;
uniform float layered;
uniform float pop;
in vec2 at;
out vec4 color;

float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
float noise(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

// How far the frame moves from one pixel of the canvas to the next. The canvas works it out before it knows which
// copy a pixel belongs to: past that fork the edge rows get it wrong and take the average colour of the whole frame.
vec2 pixel[2];
vec2 across;
vec2 down;
// A layered clip is the picture on top and the cut-out under it.
float halved() { return layered > 0.5 ? 0.5 : 1.0; }
vec2 inPicture(vec2 uv) { return layered > 0.5 ? vec2(uv.x, clamp(uv.y, 0.004, 0.996) * 0.5) : uv; }
vec2 inCutOut(vec2 uv) { return vec2(uv.x, 0.5 + clamp(uv.y, 0.004, 0.996) * 0.5); }
vec4 sampled(vec2 place) { return textureGrad(frame, place, across * vec2(1.0, halved()), down * vec2(1.0, halved())); }
// A wide lens up close: the middle swells, the corners stay where they are.
vec2 lens(vec2 uv) {
  vec2 off = uv - 0.5;
  return 0.5 + off * (1.0 + fisheye * dot(off, off)) / (1.0 + fisheye * 0.5);
}

// How far from the middle a point of the picture is, round on the screen: 0 in the middle, 1 in a corner.
float fromMiddle(vec2 off) { return length(off * vec2(1.7778, 1.0)) / length(vec2(1.7778, 1.0) * 0.5); }

// \`isMan\` is the cut-out leaning out of the frame: past its bars and its dark corners, and nearer the light.
vec3 graded(vec2 uv, bool isMan) {
  vec2 off = uv - 0.5;
  vec2 seen = lens(uv);
  // The eye is led to the middle the way a lens does it: towards the edge the picture falls off in light, colour and
  // focus, gently all the time; at the moments that close in on him the ring tightens and the edge goes deeper.
  float closing = min(vignette, 1.0);
  float edge = isMan ? 0.0 : smoothstep(0.32 - 0.22 * closing, 1.05 - 0.3 * closing, fromMiddle(off));
  float soft = 1.0 + edge * (1.5 + 4.0 * closing);
  vec3 c = textureGrad(frame, inPicture(seen), across * soft * vec2(1.0, halved()), down * soft * vec2(1.0, halved())).rgb;
  // The tone curve first: a toe and a shoulder instead of a straight line, black lifted off zero.
  c = mix(c, c * c * (3.0 - 2.0 * c), contrast);
  c = c * (1.0 - lift) + lift;
  float light = luma(c);
  // Bleach bypass: the picture laid over its own black and white, as silver left in the print does.
  c = mix(c, mix(2.0 * c * light, 1.0 - 2.0 * (1.0 - c) * (1.0 - light), step(0.5, light)), bleach);
  light = luma(c);
  c = mix(vec3(light), c, saturation * (1.0 - 0.3 * edge)) * tint;
  c += shadows * (1.0 - smoothstep(0.0, 0.5, light)) + highlights * smoothstep(0.45, 1.0, light);
  // Light falls off in stops, as through glass: under a stop in the corners at rest, several when it closes in.
  c *= exp2(-edge * edge * (0.75 + 2.6 * vignette)) * (1.0 + 0.05 * (1.0 - edge));
  // Texture last. Halation: what is bright bleeds red into its surroundings.
  float hot = smoothstep(0.5, 0.95, luma(textureLod(frame, inPicture(seen), 4.5).rgb));
  c += vec3(1.0, 0.3, 0.14) * hot * halation * 0.3;
  float speck = noise(gl_FragCoord.xy + floor(clock * 24.0) * 7.31) - 0.5;
  c += speck * grain * (1.0 - abs(2.0 * light - 1.0) * 0.6);
  if (isMan) return c * 1.07;
  // Between the bars the picture is a smaller player with the same round corners.
  float round = 0.021 * min(1.0, bars * 20.0);
  vec2 past = abs(off * vec2(1.7778, 1.0)) - vec2(1.7778 * 0.5, 0.5 - bars) + round;
  float outside = step(round, length(max(past, 0.0)) + min(max(past.x, past.y), 0.0)) * step(0.0001, bars);
  return mix(c, page, outside);
}

// The canvas in pixels, the reach of the liquid between the copies and their round corners in pixels.
uniform vec2 size;
uniform float neck;
uniform float corner;
vec2 stagePx;

// Signed distance to a copy's rounded edge, in pixels: below 0 inside.
float edge(vec2 p, vec4 rect) {
  vec2 extent = rect.zw * stagePx * 0.5;
  float r = min(corner, min(extent.x, extent.y));
  vec2 q = abs(p - rect.xy * stagePx - extent) - extent + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

// A copy shows the middle of the frame, cropped to its own shape: narrower copies show less of the room, not a squashed man.
vec3 copy(vec4 rect, vec2 place, bool isMirrored) {
  vec2 inside = clamp(place, rect.xy, rect.xy + rect.zw);
  float shape = rect.z * stagePx.x / (rect.w * stagePx.y);
  vec2 crop = shape < 1.7778 ? vec2(shape / 1.7778, 1.0) : vec2(1.0, 1.7778 / shape);
  vec2 uv = 0.5 + ((inside - rect.xy) / rect.zw - 0.5) * crop;
  across = pixel[0] / rect.zw * crop;
  down = pixel[1] / rect.zw * crop;
  return graded(isMirrored ? vec2(1.0 - uv.x, uv.y) : uv, false);
}

void main() {
  vec2 place = at;
  pixel[0] = dFdx(place);
  pixel[1] = dFdy(place);
  stagePx = size;
  vec2 p = place * stagePx;
  float near = edge(p, first);
  float far = edge(p, second);
  float body = min(near, far);
  // In the gap between the facing edges the two pull a neck of liquid: thickest halfway up, none at the corners.
  float gapFrom = (first.x + first.z) * stagePx.x;
  float gapTo = second.x * stagePx.x;
  if (neck > 0.0 && p.x > gapFrom && p.x < gapTo) {
    float top = max(first.y, second.y) * stagePx.y;
    float bottom = min(first.y + first.w, second.y + second.w) * stagePx.y;
    float along = clamp((p.y - top) / max(bottom - top, 1.0), 0.0, 1.0);
    float reach = neck * pow(4.0 * along * (1.0 - along), 1.5);
    float pull = max(reach - abs(near - far), 0.0) / max(reach, 0.0001);
    body -= pull * pull * reach * 0.25;
  }
  float cover = clamp(0.5 - body, 0.0, 1.0);
  color = vec4(0.0);
  if (cover > 0.0) {
    // The second copy is a mirror image, so the two face each other; while they are one, the first hides it.
    // The liquid takes the colour of the nearer edge, stretched out of it.
    vec3 seen = near <= 0.0 || (far > 0.0 && near < far) ? copy(first, place, false) : copy(second, place, true);
    color = vec4(seen * cover, cover);
  }
  if (layered < 0.5 || pop <= 0.0) return;
  // The man is a layer of his own, at his own size, over the bars of the picture.
  vec2 uv = (place - first.xy) / first.zw;
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return;
  across = pixel[0] / first.zw;
  down = pixel[1] / first.zw;
  // The cut-out is soft at its edge and takes a line of the room with it: only its solid part counts. The camera cut
  // his hair at the top of the frame: that edge fades instead of ending in a line.
  float man = smoothstep(0.45, 0.9, sampled(inCutOut(lens(uv))).r) * min(pop, 1.0) * smoothstep(0.0, 0.06, uv.y);
  if (man <= 0.0) return;
  color = vec4(graded(uv, true) * man + color.rgb * (1.0 - man), man + color.a * (1.0 - man));
}`,
    ),
  );
  local_2.linkProgram(local_4);
  if (!local_2.getProgramParameter(local_4, local_2.LINK_STATUS)) {
    return null;
  }
  local_2.useProgram(local_4);
  local_2.bindBuffer(local_2.ARRAY_BUFFER, local_2.createBuffer());
  local_2.bufferData(
    local_2.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    local_2.STATIC_DRAW,
  );
  let local_5 = local_2.getAttribLocation(local_4, "corner");
  local_2.enableVertexAttribArray(local_5);
  local_2.vertexAttribPointer(local_5, 2, local_2.FLOAT, false, 0, 0);
  local_2.bindTexture(local_2.TEXTURE_2D, local_2.createTexture());
  local_2.texParameteri(
    local_2.TEXTURE_2D,
    local_2.TEXTURE_WRAP_S,
    local_2.CLAMP_TO_EDGE,
  );
  local_2.texParameteri(
    local_2.TEXTURE_2D,
    local_2.TEXTURE_WRAP_T,
    local_2.CLAMP_TO_EDGE,
  );
  local_2.texParameteri(
    local_2.TEXTURE_2D,
    local_2.TEXTURE_MIN_FILTER,
    local_2.LINEAR_MIPMAP_LINEAR,
  );
  local_2.texParameteri(
    local_2.TEXTURE_2D,
    local_2.TEXTURE_MAG_FILTER,
    local_2.LINEAR,
  );
  let local_6 = (arg) => local_2.getUniformLocation(local_4, arg);
  let local_7 = {
    first: local_6("first"),
    second: local_6("second"),
    clock: local_6("clock"),
    contrast: local_6("contrast"),
    lift: local_6("lift"),
    saturation: local_6("saturation"),
    tint: local_6("tint"),
    shadows: local_6("shadows"),
    highlights: local_6("highlights"),
    bleach: local_6("bleach"),
    halation: local_6("halation"),
    grain: local_6("grain"),
    vignette: local_6("vignette"),
    bars: local_6("bars"),
    fisheye: local_6("fisheye"),
    pop: local_6("pop"),
    size: local_6("size"),
    neck: local_6("neck"),
    corner: local_6("corner"),
  };
  local_2.uniform1f(local_6("layered"), arg_3 ? 1 : 0);
  local_2.uniform3fv(local_6("page"), fn_220dc0ed());
  let local_8 = true;
  let local_9 = -1;
  let local_10 = "requestVideoFrameCallback" in arg;
  let local_11 = () => {
    local_8 = true;
    arg.requestVideoFrameCallback(local_11);
  };
  if (local_10) {
    arg.requestVideoFrameCallback(local_11);
  }
  for (let local of ["seeked", "loadeddata"]) {
    arg.addEventListener(local, () => (local_8 = true));
  }
  return {
    canvas: local,
    draw({ copies: arg, neck: arg_2, round: arg_3 }, arg_4, arg_5, arg_6 = 0) {
      let local = Math.min(devicePixelRatio, 2);
      let local_2 = Math.round(local.clientWidth * local);
      let local_3 = Math.round(local.clientHeight * local);
      if (!local_2 || !local_3) {
        return;
      }
      if (local.width !== local_2 || local.height !== local_3) {
        local.width = local_2;
        local.height = local_3;
      }
      local_2.viewport(0, 0, local_2, local_3);
      let local_4 = Math.floor(arg.currentTime * 25);
      if (
        arg.readyState >= 2 &&
        (local_8 || (!local_10 && local_4 !== local_9))
      ) {
        local_8 = false;
        local_9 = local_4;
        local_2.texImage2D(
          local_2.TEXTURE_2D,
          0,
          local_2.RGB,
          local_2.RGB,
          local_2.UNSIGNED_BYTE,
          arg,
        );
        local_2.generateMipmap(local_2.TEXTURE_2D);
      }
      local_2.uniform4fv(local_7.first, arg[0]);
      local_2.uniform4fv(local_7.second, arg[1]);
      local_2.uniform2f(local_7.size, local_2, local_3);
      local_2.uniform1f(local_7.neck, arg_2 * local_2);
      local_2.uniform1f(local_7.corner, 12 * local * arg_3);
      local_2.uniform1f(local_7.clock, arg_5);
      local_2.uniform1f(local_7.contrast, arg_4.contrast);
      local_2.uniform1f(local_7.lift, arg_4.lift);
      local_2.uniform1f(local_7.saturation, arg_4.saturation);
      local_2.uniform3fv(local_7.tint, arg_4.tint);
      local_2.uniform3fv(local_7.shadows, arg_4.shadows);
      local_2.uniform3fv(local_7.highlights, arg_4.highlights);
      local_2.uniform1f(local_7.bleach, arg_4.bleach);
      local_2.uniform1f(local_7.halation, arg_4.halation);
      local_2.uniform1f(local_7.grain, arg_4.grain);
      local_2.uniform1f(local_7.vignette, arg_4.vignette);
      local_2.uniform1f(local_7.bars, arg_4.bars);
      local_2.uniform1f(local_7.fisheye, arg_4.fisheye);
      local_2.uniform1f(local_7.pop, arg_6);
      local_2.drawArrays(local_2.TRIANGLE_STRIP, 0, 4);
    },
  };
}
const local_35d3c110 = {
  н: ["новки", "новости", "не youtube", "ну и зачем"],
  не: ["не youtube", "нейросеть", "не досматривай", "не делай так"],
};
const local_00492207 = "ytd-masthead yt-searchbox";
function fn_91e70493() {
  let local = document.querySelector(local_00492207);
  let local_2 = local?.querySelector(
    ".ytSearchboxComponentSuggestionsContainer",
  );
  let local_3 = local?.querySelector(".ytSearchboxComponentSearchButton svg");
  if (!local || !local_2 || !local_3) {
    return {
      show() {},
    };
  }
  let local_4 = (arg, arg_2) => {
    let local = document.createElement("div");
    local.setAttribute("role", "option");
    local.className =
      "ytSuggestionComponentSuggestion ytSuggestionComponentSuggestionHover";
    let local_2 = Object.assign(document.createElement("div"), {
      className: "ytSuggestionComponentIcon ytSuggestionComponentIconSmall",
    });
    local_2.style.fill = "currentColor";
    local_2.append(local_3.cloneNode(true));
    let local_3 = Object.assign(document.createElement("b"), {
      className: "ytSuggestionComponentBold",
      textContent: arg_2.slice(arg.length),
    });
    let local_4 = Object.assign(document.createElement("div"), {
      className: "ytSuggestionComponentText",
    });
    let local_5 = Object.assign(document.createElement("span"), {
      textContent: arg,
    });
    local_5.append(local_3);
    local_4.append(local_5);
    let local_6 = Object.assign(document.createElement("div"), {
      className: "ytSuggestionComponentContent",
    });
    local_6.style.display = "flex";
    local_6.append(local_2, local_4);
    let local_7 = Object.assign(document.createElement("div"), {
      className: "ytSuggestionComponentLeftContainer",
    });
    local_7.append(local_6);
    local.append(local_7);
    return local;
  };
  let local_5 = "";
  let local_6 = false;
  return {
    show(arg) {
      let local = fn_24536a8f(arg);
      let local_2 = local_bdc9af6f(arg);
      if (local_2 !== local_6) {
        local.classList.toggle("ne-not-here-searching", (local_6 = local_2));
      }
      let local_3 =
        local_2 && arg < local_ffd9fb21.stop
          ? local_35d3c110[local]
          : undefined;
      let local_4 = local_3 ? local : "";
      if (local_4 === local_5) {
        return;
      }
      local_5 = local_4;
      local_2.replaceChildren(
        ...(local_3 ?? []).map((arg) => local_4(local, arg)),
      );
      local_2.hidden = !local_3;
      local.classList.toggle("ytSearchboxComponentHostNoSuggestions", !local_3);
    },
  };
}
const local_8c2b714c = Array.from(
  {
    length: 10,
  },
  (arg, arg_2) => `/events/not-here/frames/${arg_2 + 1}.jpg`,
);
const local_1bbfc0c1 = "./assets/thumbnail-2.jpg";
const local_8cce75ff = [
  ".ytp-time-current",
  ".ytp-play-progress",
  ".ytp-scrubber-container",
  ".ytp-play-button",
];
function fn_d9b04bd4(arg, arg_2) {
  let local = performance.now();
  let local_2 = arg[1];
  let local_3 = (local_2 && local - local_2.at >= 110 ? arg.shift() : null) ?? {
    canvas: document.createElement("canvas"),
    at: local,
  };
  if (
    local_3.canvas.width !== arg_2.width ||
    local_3.canvas.height !== arg_2.height
  ) {
    local_3.canvas.width = arg_2.width;
    local_3.canvas.height = arg_2.height;
  }
  let local_4 = local_3.canvas.getContext("2d");
  local_4.clearRect(0, 0, arg_2.width, arg_2.height);
  local_4.drawImage(arg_2, 0, 0);
  local_3.at = local;
  arg.push(local_3);
  return arg[0].canvas;
}
function fn_dadf47df(arg) {
  let local = arg.cloneNode(true);
  local.classList.add("ne-not-here-twin");
  local.inert = true;
  local.setAttribute("aria-hidden", "true");
  for (let local of local.querySelectorAll("video, audio, iframe")) {
    local.remove();
  }
  let local_2 = (arg) => {
    let local = [...local.querySelectorAll(arg)];
    return [...arg.querySelectorAll(arg)].flatMap((arg, arg_2) => {
      if (local[arg_2]) {
        return [[arg, local[arg_2]]];
      }
      return [];
    });
  };
  return {
    node: local,
    pictures: local_2("canvas"),
    kept: local_8cce75ff.flatMap((arg) => local_2(arg)),
    past: [],
  };
}
function fn_934b8dcd({ pictures: arg, kept: arg_2, past: arg_3 }) {
  for (let [local, [local_2, local_3]] of arg.entries()) {
    if (!local_2.width || !local_2.height) {
      continue;
    }
    if (local_3.width !== local_2.width || local_3.height !== local_2.height) {
      local_3.width = local_2.width;
      local_3.height = local_2.height;
    }
    let local = local_3.getContext("2d");
    if (!local) {
      continue;
    }
    local.setTransform(-1, 0, 0, 1, local_3.width, 0);
    local.clearRect(0, 0, local_3.width, local_3.height);
    local.drawImage(fn_d9b04bd4((arg_3[local] ??= []), local_2), 0, 0);
  }
  for (let [local, local_2] of arg_2) {
    if (local_2.style.cssText !== local.style.cssText) {
      local_2.style.cssText = local.style.cssText;
    }
    if (local_2.innerHTML !== local.innerHTML) {
      local_2.innerHTML = local.innerHTML;
    }
  }
}
const local_4c686631 = ".ytp-chrome-bottom";
function fn_d4838643(arg) {
  let local = arg.closest("#player");
  let local_2 = null;
  let local_3 = null;
  let local_4 = (arg, arg_2) => {
    arg.style.width = `${arg_2}px`;
    let local = arg.querySelector(local_4c686631);
    if (local && local_3) {
      local.style.width = `${arg_2 - (local_3.width - local_3.strip)}px`;
    }
  };
  return {
    show(arg, arg_2) {
      if (!arg_2 && arg <= 0.004) {
        local_2?.node.remove();
        local_2 = null;
      } else if (!local_2) {
        local_2 = fn_dadf47df(arg);
        arg.after(local_2.node);
      }
      let local = arg > 0.004 && !!local_2;
      arg.classList.toggle("ne-not-here-halved", local);
      local?.classList.toggle("ne-not-here-bare", local);
      if (!local || !local_2) {
        if (local_3) {
          local_4(arg, local_3.width);
          arg.style.width = "";
          arg.style.height = "";
          local_3 = null;
        }
        if (local_2) {
          local_2.node.style.display = "none";
        }
        return;
      }
      local_3 ??= {
        width: arg.offsetWidth,
        height: arg.offsetHeight,
        strip: arg.querySelector(local_4c686631)?.offsetWidth ?? 0,
      };
      let local_2 = Math.min(arg, 1);
      let local_3 = local_3.width - ((local_3.width + 12) / 2) * local_2;
      arg.style.height = `${local_3.height}px`;
      local_4(arg, local_3);
      local_4(local_2.node, local_3);
      Object.assign(local_2.node.style, {
        display: "",
        height: `${local_3.height}px`,
        transform: `translateX(${local_3.width - local_3}px)`,
      });
      local_2.node.toggleAttribute(
        "data-ne-idle",
        arg.hasAttribute("data-ne-idle"),
      );
      fn_934b8dcd(local_2);
    },
  };
}
const local_ff563c67 = {
  colorful: {
    colors: [
      [255, 201, 21],
      [126, 196, 255],
      [180, 40, 230],
      [235, 100, 160],
      [255, 176, 122],
      [154, 160, 255],
      [127, 217, 238],
    ],
    ahead: [255, 122, 182],
    behind: [90, 190, 255],
  },
  green: {
    colors: [
      [53, 186, 0],
      [140, 235, 90],
      [0, 196, 110],
      [190, 250, 130],
      [40, 160, 60],
      [110, 225, 160],
      [90, 210, 40],
    ],
    ahead: [196, 255, 120],
    behind: [0, 150, 70],
  },
  ocean: {
    colors: [
      [40, 120, 255],
      [90, 200, 255],
      [20, 80, 200],
      [120, 230, 240],
      [60, 150, 255],
      [150, 180, 255],
      [0, 180, 220],
    ],
    ahead: [150, 230, 255],
    behind: [30, 70, 220],
  },
  sunset: {
    colors: [
      [255, 140, 60],
      [255, 90, 120],
      [255, 200, 80],
      [240, 70, 90],
      [255, 170, 120],
      [220, 90, 200],
      [255, 120, 80],
    ],
    ahead: [255, 220, 120],
    behind: [200, 60, 160],
  },
  mono: {
    colors: [
      [240, 240, 245],
      [200, 205, 215],
      [255, 255, 255],
      [170, 175, 190],
      [225, 228, 235],
      [190, 195, 205],
      [245, 245, 250],
    ],
    ahead: [255, 255, 255],
    behind: [160, 165, 180],
  },
};
function fn_9ef2ac9f(arg) {
  let local = {
    type: arg,
    anticipation: 0.5,
    travel: 2.28,
    launchGap: 0,
    linger: -0.35,
    rimFade: 3.03,
    returnSpeed: 1.45,
    pull: 24,
    inhale: 56,
    gatherGlow: 0.33,
    gatherDots: 1,
    amplitude: 34,
    lensWidth: 150,
    aberration: 0.78,
    swell: 22,
    blur: 18,
    blurAhead: 90,
    blurBehind: 240,
    lead: 130,
    tail: 300,
    strength: 0.92,
    rimWidth: 14,
    rimUnevenness: 1,
    rimStrength: 0.82,
    rimSoftness: 343,
    cornerRadius: 62,
    rimPulse: 0.6,
    hairlineWidth: 1.5,
    hairlineOpacity: 0.9,
    hairlineWhite: 0.95,
    hairlineLinger: 0.47,
    hairlineFade: 3,
    orientation: 0.5,
    particleCount: 64,
    particleSize: 1.8,
    particleReach: 150,
    particleFlight: 30,
    particleGap: 24,
    particleLife: 2.19,
    particleSpread: 1,
    palette: local_ff563c67.colorful,
  };
  if (arg !== "center") {
    return local;
  }
  return {
    ...local,
    anticipation: 0.25,
    travel: 3.43,
    rimFade: 2.51,
    hairlineLinger: 0.96,
    strength: 0.6,
    rimStrength: 0.6,
    aberration: 0,
    gatherGlow: 0,
    gatherDots: 0,
    particleCount: 89,
    particleLife: 3.93,
    particleSpread: 0.64,
    palette: local_ff563c67.green,
    cornerRadius: 48,
    pull: 14.4,
    inhale: 33.6,
    amplitude: 20.4,
    lensWidth: 90,
    swell: 13.2,
    blur: 10.8,
    blurAhead: 54,
    blurBehind: 144,
    lead: 78,
    tail: 180,
    rimSoftness: 205.8,
    particleReach: 90,
    particleFlight: 18,
    particleGap: 11,
  };
}
function fn_b82995a5(arg) {
  return (
    arg.anticipation +
    Math.max(
      arg.travel * 0.6,
      arg.linger + arg.rimFade,
      arg.linger + arg.hairlineLinger + arg.hairlineFade,
      arg.particleLife,
    )
  );
}
function fn_b865f2cc(arg, arg_2, arg_3, arg_4) {
  let local = (arg, arg_2, arg_3) => {
    let local = 1 - arg;
    return (
      3 * local * local * arg * arg_2 +
      3 * local * arg * arg * arg_3 +
      arg * arg * arg
    );
  };
  return (arg) => {
    if (arg <= 0) {
      return 0;
    }
    if (arg >= 1) {
      return 1;
    }
    let local = 0;
    let local_2 = 1;
    for (let local = 0; local < 24; local++) {
      let local = (local + local_2) / 2;
      if (local(local, arg, arg_3) < arg) {
        local = local;
      } else {
        local_2 = local;
      }
    }
    return local((local + local_2) / 2, arg_2, arg_4);
  };
}
const local_1f82434c = fn_b865f2cc(0.22, 1, 0.36, 1);
let local_a3e1b3a5 = [0.22, 1, 0.36, 1];
let local_f090a36f_3 = local_1f82434c;
function fn_8dc8ca95(arg) {
  let local = arg.easeX1 ?? 0.22;
  let local_2 = arg.easeY1 ?? 1;
  let local_3 = arg.easeX2 ?? 0.36;
  let local_4 = arg.easeY2 ?? 1;
  if (local === 0.22 && local_2 === 1 && local_3 === 0.36 && local_4 === 1) {
    return local_1f82434c;
  }
  if (
    local !== local_a3e1b3a5[0] ||
    local_2 !== local_a3e1b3a5[1] ||
    local_3 !== local_a3e1b3a5[2] ||
    local_4 !== local_a3e1b3a5[3]
  ) {
    local_a3e1b3a5 = [local, local_2, local_3, local_4];
    local_f090a36f_3 = fn_b865f2cc(
      Math.min(Math.max(local, 0), 1),
      local_2,
      Math.min(Math.max(local_3, 0), 1),
      local_4,
    );
  }
  return local_f090a36f_3;
}
const local_1f82434c_2 = fn_b865f2cc(0.42, 0, 0.58, 1);
const local_62ec9604 = (arg, arg_2, arg_3) => {
  let local = Math.min(Math.max((arg_3 - arg) / (arg_2 - arg), 0), 1);
  return local * local * (3 - 2 * local);
};
function fn_af93d8df() {
  return {
    ox: 0,
    oy: 0,
    tilt: 0,
    spine: 0,
    radius: 0,
    moved: 0,
    squash: 1,
    time: 0,
    energy: 0,
    swell: 0,
    width: 0,
    height: 0,
    gravity: 0,
    glow: 0,
    clearRadius: 0,
    hairClearRadius: 0,
    rim: 0,
    sparkle: 0,
    flying: 0,
    launched: false,
    hasCleared: false,
    ring: false,
    sideways: false,
    hold: 0,
  };
}
const local_f06debfc_61 = 60;
const local_f06debfc_62 = 1.4;
const local_f06debfc_63 = 0.22;
const local_f06debfc_64 = 0.5;
const local_f06debfc_65 = 100;
const local_f06debfc_66 = 0.45;
const local_f06debfc_67 = 0.2;
const local_f06debfc_68 = 0.55;
function fn_783ae012(arg, arg_2, arg_3, arg_4, arg_5, arg_6, arg_7) {
  let local = fn_b82995a5(arg_5);
  let local_2 = Math.min(Math.max(arg, 0), 1) * local;
  let local_3 = local_2 - arg_5.anticipation;
  let local_4 = local_62ec9604(0, Math.max(arg_5.anticipation, 0.001), local_2);
  let local_5 = Math.min(Math.max(local_3 / arg_5.travel, 0), 1);
  let local_6 = fn_8dc8ca95(arg_5)(local_5);
  let local_7 = arg_5.type === "center";
  let local_8 = arg_5.type === "horizontal";
  let local_9 = local_7 ? 1 : local_f06debfc_62;
  let local_10 = arg_2.x + arg_2.w / 2;
  let local_11 = arg_2.y + arg_2.h / 2;
  let local_12 = Math.min(arg_2.w, arg_2.h) / 2;
  let local_13 = local_8 ? arg_2.h : arg_2.w;
  let local_14 = local_7 ? 0 : Math.max(0, local_13 / 2 - local_12);
  let local_15 = local_8 ? Math.PI / 2 : 0;
  let local_16 = Math.cos(local_15);
  let local_17 = Math.sin(local_15);
  let local_18 = 0;
  if (!local_7 && arg_6) {
    let local = local_8 ? arg_6.y - local_11 : arg_6.x - local_10;
    local_18 = Math.min(Math.max(local / Math.max(local_13 / 2, 1), -1), 1);
  }
  let local_19 = ((local_18 * local_13) / 2) * arg_5.orientation;
  let local_20 = local_18 * arg_5.orientation * local_f06debfc_66;
  let local_21 = local_15 + local_20;
  let local_22 = local_62ec9604(0, 0.45, local_6);
  let local_23 = Math.cos(local_21);
  let local_24 = Math.sin(local_21);
  let local_25 = 0;
  for (let local = 0; local < 4; local++) {
    let local = (local & 1 ? arg_3 : 0) - local_10 - local_19 * local_16;
    let local_2 = (local & 2 ? arg_4 : 0) - local_11 - local_19 * local_17;
    local_25 = Math.max(
      local_25,
      Math.hypot(
        (local_23 * local + local_24 * local_2) * local_9,
        -local_24 * local + local_23 * local_2,
      ),
    );
  }
  let local_26 = local_25 + (arg_5.swell + local_f06debfc_61) * local_9;
  let local_27 =
    1 - local_62ec9604(local_f06debfc_67, local_f06debfc_68, local_5);
  let local_28 = local_12 + Math.max(arg_5.launchGap, 0);
  let local_29 =
    local_3 < 0
      ? local_28 + arg_5.inhale * (1 - local_4)
      : local_28 + (local_26 + local_f06debfc_65 - local_28) * local_6;
  let local_30 = Math.min(local_f06debfc_64 * Math.max(arg_5.gatherGlow, 0), 1);
  let local_31 = local_12 - arg_5.rimSoftness;
  let local_32 = local_25 + (arg_5.rimSoftness + arg_5.swell) * local_9;
  let local_33 = arg_7 ?? fn_af93d8df();
  let local_34 = local_62ec9604(0, 0.1, local_6);
  local_33.ox = local_10 + local_19 * local_34 * local_16;
  local_33.oy = local_11 + local_19 * local_34 * local_17;
  local_33.tilt = local_15 + local_20 * local_34;
  local_33.spine = local_14 * (1 - local_22);
  local_33.radius = local_29;
  local_33.moved = local_6;
  local_33.squash = 1 + (local_9 - 1) * local_62ec9604(0, 0.5, local_6);
  local_33.time = local_2;
  local_33.energy = local_62ec9604(0, 0.05, local_5) * local_27;
  local_33.swell = arg_5.swell * local_62ec9604(0, 0.3, local_6);
  local_33.width = arg_3;
  local_33.height = arg_4;
  local_33.gravity =
    arg_5.pull * local_4 * (1 - local_62ec9604(0, local_f06debfc_63, local_3));
  local_33.glow =
    local_3 < 0
      ? local_30 * local_4
      : (local_30 + (1 - local_30) * local_62ec9604(0, 0.07, local_5)) *
        local_27;
  local_33.clearRadius =
    local_31 +
    (local_32 - local_31) *
      local_1f82434c_2(
        (local_3 - arg_5.linger) / Math.max(arg_5.rimFade, 0.01),
      );
  local_33.hairClearRadius =
    local_31 +
    (local_32 - local_31) *
      local_1f82434c_2(
        (local_3 - arg_5.linger - arg_5.hairlineLinger) /
          Math.max(arg_5.hairlineFade, 0.01),
      );
  local_33.rim =
    arg_5.rimStrength *
    local_62ec9604(0, 0.1, local_5) *
    (1 - local_62ec9604(0.9, 1, local_2 / local));
  local_33.sparkle = local_62ec9604(
    0,
    Math.max(arg_5.anticipation, 0.001) * 0.35,
    local_2,
  );
  local_33.flying = Math.max(local_3, 0);
  local_33.launched = local_3 > 0;
  local_33.hasCleared = local_29 > local_26;
  local_33.ring = local_7;
  local_33.sideways = local_8;
  local_33.hold = local_7 ? local_12 : 0;
  return local_33;
}
const local_f06debfc_69 = 7;
const local_168087fc = new Float32Array(local_f06debfc_69 * 3);
const local_bd23424e = (arg, arg_2, arg_3) => {
  let local = Math.sin(arg * arg_2 + arg_3) * 43758.5453;
  return local - Math.floor(local);
};
function fn_4a7f4f48(arg, arg_2, arg_3, arg_4, arg_5) {
  let local = Math.max(arg_2 / 2 - arg_4, 0);
  let local_2 = Math.max(arg_3 / 2 - arg_4, 0);
  let local_3 = 4 * (local + local_2 + 0.5 * Math.PI * arg_4);
  let local_4 = local_168087fc;
  for (let local = 0; local < local_f06debfc_69; local++) {
    let local = local_bd23424e(local, 12.9898, 1.3);
    let local_2 = local_bd23424e(local, 78.233, 4.1);
    let local_3 = local_bd23424e(local, 39.425, 2.7);
    let local_4 =
      (local_3 * (local + 0.35 * local)) / local_f06debfc_69 +
      arg * (-22 + 44 * local_2) * (1 + 2 * arg_5);
    let local_5 = (local_3 / local_f06debfc_69) * (0.2 + 0.25 * local_3);
    let local_6 =
      (0.25 + 0.3 * arg_5) *
      Math.sin(arg * (1.1 + 1.2 * local) * (1 + arg_5) + local * 2.4);
    local_4[local * 3] = local_4;
    local_4[local * 3 + 1] = local_5;
    local_4[local * 3 + 2] = (0.2 + 2.6 * local_2) * (1 + local_6);
  }
  return local_4;
}
function fn_2374fe60(arg) {
  let local = (arg) => {
    let local = arg / 255;
    if (local <= 0.04045) {
      return local / 12.92;
    }
    return ((local + 0.055) / 1.055) ** 2.4;
  };
  let [local_2, local_3, local_4] = [
    local(arg[0]),
    local(arg[1]),
    local(arg[2]),
  ];
  let local_5 = Math.cbrt(
    0.4122214708 * local_2 + 0.5363325363 * local_3 + 0.0514459929 * local_4,
  );
  let local_6 = Math.cbrt(
    0.2119034982 * local_2 + 0.6806995451 * local_3 + 0.1073969566 * local_4,
  );
  let local_7 = Math.cbrt(
    0.0883024619 * local_2 + 0.2817188376 * local_3 + 0.6299787005 * local_4,
  );
  return [
    0.2104542553 * local_5 + 0.793617785 * local_6 - 0.0040720468 * local_7,
    1.9779984951 * local_5 - 2.428592205 * local_6 + 0.4505937099 * local_7,
    0.0259040371 * local_5 + 0.7827717662 * local_6 - 0.808675766 * local_7,
  ];
}
const local_cd4c2fff = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;
const local_03bc6167 = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`;
const local_e3cc8184 = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`;
const local_149cee7e = `#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform vec3 uLumps[${local_f06debfc_69}];
out vec4 outColor;

const float coverZone = ${local_f06debfc_61.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${local_f06debfc_69}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // ─── The two screens, through the swell (waveLens) ───
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    if (uSame == 0 && uContent == 1) own = max(own, 1.0 - smoothstep(0.9, 1.0, cover));
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // ─── The colour (waveBand) ───
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow((d - 30.0) / 50.0, 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow((d + 84.0) / 72.0, 2.0)));
  lab.yz *= 1.22;
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * exp(-pow((d + 8.0) / 26.0, 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    vec3 hair = mix(oklabToSRGB(rimLab), vec3(1.0), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition —
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`;
const local_86415e6b = `#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`;
const local_5e164501 = `#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  outColor = vec4(vec3(1.0) * a * cov, a * cov);
}`;
function fn_6a4b7d14(arg, arg_2, arg_3) {
  let local = arg.createShader(arg_2);
  arg.shaderSource(local, arg_3);
  arg.compileShader(local);
  if (!arg.getShaderParameter(local, arg.COMPILE_STATUS)) {
    throw Error(
      `${arg_2 === arg.VERTEX_SHADER ? "vertex" : "fragment"} shader: ${arg.isContextLost() ? "context lost" : arg.getShaderInfoLog(local)}`,
    );
  }
  return local;
}
function fn_0d256022(arg, arg_2, arg_3) {
  let local = arg.createProgram();
  arg.attachShader(local, fn_6a4b7d14(arg, arg.VERTEX_SHADER, arg_2));
  arg.attachShader(local, fn_6a4b7d14(arg, arg.FRAGMENT_SHADER, arg_3));
  arg.bindAttribLocation(local, 0, "aPos");
  arg.bindAttribLocation(local, 0, "aDot");
  arg.linkProgram(local);
  if (!arg.getProgramParameter(local, arg.LINK_STATUS)) {
    throw Error(arg.getProgramInfoLog(local) || "link");
  }
  let local_2 = new Map();
  return {
    p: local,
    loc: (arg) => {
      if (!local_2.has(arg)) {
        local_2.set(arg, arg.getUniformLocation(local, arg));
      }
      return local_2.get(arg);
    },
  };
}
const local_3ef6c7e4 = ["uC0", "uC1", "uC2", "uR0", "uR1", "uR2"];
const local_f06debfc_70 = 7;
function fn_c6698fc4(arg) {
  let local = arg;
  return {
    w:
      local.naturalWidth ||
      local.videoWidth ||
      local.displayWidth ||
      local.width ||
      1,
    h:
      local.naturalHeight ||
      local.videoHeight ||
      local.displayHeight ||
      local.height ||
      1,
  };
}
class clazz_a148fb81 {
  canvas;
  gl;
  quad;
  dots;
  main;
  blur;
  copy;
  dot;
  screens = {
    content: null,
    revealed: null,
  };
  blank = null;
  sizePt = {
    w: 1,
    h: 1,
  };
  farBlur = -1;
  field = new Float32Array(19);
  dotsSize = 0;
  pal = new Float32Array(27);
  palKey = null;
  ahead = new Float32Array(3);
  behind = new Float32Array(3);
  alpha;
  ok;
  constructor(arg, arg_2 = {}) {
    this.canvas = arg;
    this.alpha = !!arg_2.alpha;
    let local = arg.getContext("webgl2", {
      antialias: false,
      premultipliedAlpha: true,
      alpha: this.alpha,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
    });
    this.ok = !!local;
    this.gl = local;
    if (!local) {
      this.quad = null;
      this.dots = null;
      this.main = null;
      this.blur = null;
      this.copy = null;
      this.dot = null;
      return;
    }
    this.main = fn_0d256022(local, local_cd4c2fff, local_149cee7e);
    this.blur = fn_0d256022(local, local_cd4c2fff, local_03bc6167);
    this.copy = fn_0d256022(local, local_cd4c2fff, local_e3cc8184);
    this.dot = fn_0d256022(local, local_86415e6b, local_5e164501);
    this.quad = local.createBuffer();
    local.bindBuffer(local.ARRAY_BUFFER, this.quad);
    local.bufferData(
      local.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      local.STATIC_DRAW,
    );
    this.dots = local.createBuffer();
  }
  get lost() {
    return !this.ok || this.gl.isContextLost();
  }
  get maxTextureSize() {
    if (this.ok) {
      return this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE);
    }
    return 0;
  }
  has(arg) {
    return !!this.screens[arg];
  }
  texture(arg, arg_2, arg_3, arg_4 = false) {
    let local = this.gl;
    let local_2 = local.createTexture();
    local.bindTexture(local.TEXTURE_2D, local_2);
    local.pixelStorei(local.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    if (arg_3) {
      local.texImage2D(
        local.TEXTURE_2D,
        0,
        local.RGBA,
        local.RGBA,
        local.UNSIGNED_BYTE,
        arg_3,
      );
    } else {
      local.texImage2D(
        local.TEXTURE_2D,
        0,
        local.RGBA,
        arg,
        arg_2,
        0,
        local.RGBA,
        local.UNSIGNED_BYTE,
        null,
      );
    }
    local.texParameteri(
      local.TEXTURE_2D,
      local.TEXTURE_MIN_FILTER,
      arg_4 ? local.LINEAR_MIPMAP_LINEAR : local.LINEAR,
    );
    local.texParameteri(
      local.TEXTURE_2D,
      local.TEXTURE_MAG_FILTER,
      local.LINEAR,
    );
    local.texParameteri(
      local.TEXTURE_2D,
      local.TEXTURE_WRAP_S,
      local.CLAMP_TO_EDGE,
    );
    local.texParameteri(
      local.TEXTURE_2D,
      local.TEXTURE_WRAP_T,
      local.CLAMP_TO_EDGE,
    );
    if (arg_4) {
      local.generateMipmap(local.TEXTURE_2D);
    }
    return local_2;
  }
  target(arg, arg_2) {
    let local = this.gl;
    let local_2 = this.texture(arg, arg_2);
    let local_3 = local.createFramebuffer();
    local.bindFramebuffer(local.FRAMEBUFFER, local_3);
    local.framebufferTexture2D(
      local.FRAMEBUFFER,
      local.COLOR_ATTACHMENT0,
      local.TEXTURE_2D,
      local_2,
      0,
    );
    return {
      tex: local_2,
      fb: local_3,
      w: arg,
      h: arg_2,
    };
  }
  drop(arg) {
    if (!arg) {
      return;
    }
    this.gl.deleteTexture(arg.tex);
    this.gl.deleteFramebuffer(arg.fb);
  }
  quadDraw(arg) {
    let local = this.gl;
    local.useProgram(arg.p);
    local.bindBuffer(local.ARRAY_BUFFER, this.quad);
    local.enableVertexAttribArray(0);
    local.vertexAttribPointer(0, 2, local.FLOAT, false, 0, 0);
    local.drawArrays(local.TRIANGLE_STRIP, 0, 4);
  }
  blurred(arg, arg_2, arg_3, arg_4, arg_5) {
    let local = this.gl;
    let local_2 = arg_2 / this.sizePt.w;
    let local_3 = arg_4 * local_2;
    let local_4 = Math.max(1, Math.round(local_3 / 5));
    let local_5 = Math.max(1, Math.round(arg_2 / local_4));
    let local_6 = Math.max(1, Math.round(arg_3 / local_4));
    let local_7 = arg_5;
    if (!local_7 || local_7.w !== local_5 || local_7.h !== local_6) {
      this.drop(local_7);
      local_7 = this.target(local_5, local_6);
    }
    let local_8 = this.scratch(local_5, local_6);
    local.viewport(0, 0, local_5, local_6);
    local.bindFramebuffer(local.FRAMEBUFFER, local_7.fb);
    local.activeTexture(local.TEXTURE0);
    local.bindTexture(local.TEXTURE_2D, arg);
    local.useProgram(this.copy.p);
    local.uniform1i(this.copy.loc("uTex"), 0);
    local.uniform1f(this.copy.loc("uLod"), Math.log2(local_4));
    this.quadDraw(this.copy);
    let local_9 = local_3 / local_4;
    local.useProgram(this.blur.p);
    local.uniform1i(this.blur.loc("uTex"), 0);
    local.uniform1f(this.blur.loc("uSigma"), Math.max(local_9, 0.01));
    local.bindFramebuffer(local.FRAMEBUFFER, local_8.fb);
    local.bindTexture(local.TEXTURE_2D, local_7.tex);
    local.uniform2f(this.blur.loc("uStep"), 1 / local_5, 0);
    this.quadDraw(this.blur);
    local.bindFramebuffer(local.FRAMEBUFFER, local_7.fb);
    local.bindTexture(local.TEXTURE_2D, local_8.tex);
    local.uniform2f(this.blur.loc("uStep"), 0, 1 / local_6);
    this.quadDraw(this.blur);
    local.bindFramebuffer(local.FRAMEBUFFER, null);
    return local_7;
  }
  scratches = new Map();
  scratch(arg, arg_2) {
    let local = `${arg}x${arg_2}`;
    let local_2 = this.scratches.get(local);
    if (!local_2) {
      local_2 = this.target(arg, arg_2);
      this.scratches.set(local, local_2);
    }
    return local_2;
  }
  setScreen(arg, arg_2, arg_3, arg_4, arg_5 = "content") {
    if (!this.ok) {
      return;
    }
    let local = this.gl;
    let { w: local_2, h: local_3 } = fn_c6698fc4(arg);
    this.sizePt.w = arg_2;
    this.sizePt.h = arg_3;
    let local_4 = this.screens[arg_5];
    if (local_4 && (local_4.w !== local_2 || local_4.h !== local_3)) {
      this.dropScreen(local_4);
      local_4 = null;
    }
    if (!local_4) {
      local_4 = {
        sharp: this.texture(local_2, local_3, arg, true),
        near: null,
        far: null,
        w: local_2,
        h: local_3,
      };
    } else {
      local.bindTexture(local.TEXTURE_2D, local_4.sharp);
      local.pixelStorei(local.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      local.texImage2D(
        local.TEXTURE_2D,
        0,
        local.RGBA,
        local.RGBA,
        local.UNSIGNED_BYTE,
        arg,
      );
      local.generateMipmap(local.TEXTURE_2D);
    }
    local_4.near = this.blurred(
      local_4.sharp,
      local_4.w,
      local_4.h,
      local_f06debfc_70,
      local_4.near,
    );
    local_4.far = this.blurred(
      local_4.sharp,
      local_4.w,
      local_4.h,
      Math.max(arg_4, local_f06debfc_70),
      local_4.far,
    );
    this.screens[arg_5] = local_4;
    this.farBlur = arg_4;
  }
  setSize(arg, arg_2) {
    this.sizePt.w = Math.max(arg, 1);
    this.sizePt.h = Math.max(arg_2, 1);
  }
  clearScreen(arg) {
    if (!this.ok) {
      return;
    }
    this.dropScreen(this.screens[arg]);
    this.screens[arg] = null;
  }
  dropScreen(arg) {
    if (!arg) {
      return;
    }
    this.gl.deleteTexture(arg.sharp);
    this.drop(arg.near);
    this.drop(arg.far);
  }
  patchScreen(arg, arg_2, arg_3, arg_4) {
    if (!this.ok) {
      return;
    }
    let local = this.screens[arg];
    if (!local) {
      return;
    }
    let { w: local_2, h: local_3 } = fn_c6698fc4(arg_2);
    if (
      arg_3 < 0 ||
      arg_4 < 0 ||
      arg_3 + local_2 > local.w ||
      arg_4 + local_3 > local.h
    ) {
      return;
    }
    let local_4 = this.gl;
    local_4.bindTexture(local_4.TEXTURE_2D, local.sharp);
    local_4.pixelStorei(local_4.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    local_4.texSubImage2D(
      local_4.TEXTURE_2D,
      0,
      arg_3,
      arg_4,
      local_4.RGBA,
      local_4.UNSIGNED_BYTE,
      arg_2,
    );
    local_4.generateMipmap(local_4.TEXTURE_2D);
  }
  reblur(arg) {
    if (!this.ok) {
      return;
    }
    let local = this.screens[arg];
    if (!local) {
      return;
    }
    local.near = this.blurred(
      local.sharp,
      local.w,
      local.h,
      local_f06debfc_70,
      local.near,
    );
    local.far = this.blurred(
      local.sharp,
      local.w,
      local.h,
      Math.max(this.farBlur, local_f06debfc_70),
      local.far,
    );
  }
  setBlur(arg) {
    if (!this.ok || arg === this.farBlur) {
      return;
    }
    this.farBlur = arg;
    for (let local of [this.screens.content, this.screens.revealed]) {
      if (local) {
        local.far = this.blurred(
          local.sharp,
          local.w,
          local.h,
          Math.max(arg, local_f06debfc_70),
          local.far,
        );
      }
    }
  }
  clear() {
    if (!this.ok) {
      return;
    }
    let local = this.gl;
    local.bindFramebuffer(local.FRAMEBUFFER, null);
    local.viewport(0, 0, this.canvas.width, this.canvas.height);
    local.clearColor(0, 0, 0, 0);
    local.clear(local.COLOR_BUFFER_BIT);
  }
  blankTexture() {
    if (!this.blank) {
      let local = this.gl;
      this.blank = local.createTexture();
      local.bindTexture(local.TEXTURE_2D, this.blank);
      local.texImage2D(
        local.TEXTURE_2D,
        0,
        local.RGBA,
        1,
        1,
        0,
        local.RGBA,
        local.UNSIGNED_BYTE,
        new Uint8Array(4),
      );
      local.texParameteri(
        local.TEXTURE_2D,
        local.TEXTURE_MIN_FILTER,
        local.NEAREST,
      );
      local.texParameteri(
        local.TEXTURE_2D,
        local.TEXTURE_MAG_FILTER,
        local.NEAREST,
      );
    }
    return this.blank;
  }
  render(arg, arg_2, arg_3, arg_4, arg_5 = {}) {
    if (!this.ok) {
      return;
    }
    let local = this.screens.content;
    if (!local && !this.alpha) {
      return;
    }
    if (!arg && this.alpha) {
      this.clear();
      return;
    }
    let local_2 = arg_5.same ? local : (this.screens.revealed ?? local);
    let local_3 = this.gl;
    let local_4 = this.canvas.width;
    let local_5 = this.canvas.height;
    local_3.bindFramebuffer(local_3.FRAMEBUFFER, null);
    local_3.viewport(0, 0, local_4, local_5);
    local_3.disable(local_3.BLEND);
    let local_6 = this.main;
    local_3.useProgram(local_6.p);
    let local_7 = local ? null : this.blankTexture();
    for (let local = 0; local < 6; local++) {
      let local = local < 3 ? local : local_2;
      let local_2 = !local
        ? local_7
        : local % 3 === 0
          ? local.sharp
          : local % 3 === 1
            ? local.near.tex
            : local.far.tex;
      local_3.activeTexture(local_3.TEXTURE0 + local);
      local_3.bindTexture(local_3.TEXTURE_2D, local_2);
      local_3.uniform1i(local_6.loc(local_3ef6c7e4[local]), local);
    }
    local_3.uniform2f(local_6.loc("uSize"), this.sizePt.w, this.sizePt.h);
    local_3.uniform2f(local_6.loc("uPx"), local_4, local_5);
    let local_8 = !!arg;
    local_3.uniform1i(local_6.loc("uLive"), local_8 ? 1 : 0);
    if (!arg) {
      local_3.uniform1i(local_6.loc("uRevealed"), 0);
      this.quadDraw(local_6);
      return;
    }
    let local_9 = local ? Math.min(Math.max(arg_5.gain ?? 1, 0), 1) : 0;
    let local_10 = arg.energy * local_9;
    let local_11 = arg.gravity * local_9;
    let local_12 = this.field;
    local_12[0] = arg.ox;
    local_12[1] = arg.oy;
    local_12[2] = arg.spine;
    local_12[3] = arg.radius;
    local_12[4] = arg.squash;
    local_12[5] = arg.time;
    local_12[6] = local_10;
    local_12[7] = arg.swell;
    local_12[8] = arg.width;
    local_12[9] = arg.height;
    local_12[10] = local_11;
    local_12[11] = arg.glow;
    local_12[12] = arg.clearRadius;
    local_12[13] = arg.rim;
    local_12[14] = arg.tilt;
    local_12[15] = arg.ring ? 1 : 0;
    local_12[16] = arg.hold;
    local_12[17] = arg.launched ? 1 : 0;
    local_12[18] = arg.hairClearRadius;
    local_3.uniform1fv(local_6.loc("uF"), local_12);
    let local_13 = local_10 > 0;
    local_3.uniform1i(local_6.loc("uContent"), arg.hasCleared ? 0 : 1);
    local_3.uniform1i(local_6.loc("uRevealed"), arg.launched ? 1 : 0);
    local_3.uniform1i(local_6.loc("uLens"), local_13 || local_11 > 0 ? 1 : 0);
    local_3.uniform1i(
      local_6.loc("uSame"),
      arg_5.same || local_2 === local ? 1 : 0,
    );
    local_3.uniform1i(local_6.loc("uRound"), arg_5.round ? 1 : 0);
    local_3.uniform1f(
      local_6.loc("uFloor"),
      Math.min(Math.max(arg_5.floor ?? (this.alpha ? 0 : 1), 0), 1),
    );
    local_3.uniform1f(local_6.loc("uAmplitude"), arg_2.amplitude);
    local_3.uniform1f(local_6.loc("uLensWidth"), arg_2.lensWidth);
    local_3.uniform1f(local_6.loc("uAberration"), arg_2.aberration);
    local_3.uniform1f(
      local_6.loc("uBlur"),
      local_13 ? Math.max(arg_2.blur, local_f06debfc_70) : 0,
    );
    local_3.uniform1f(local_6.loc("uBlurAhead"), arg_2.blurAhead);
    local_3.uniform1f(local_6.loc("uBlurBehind"), arg_2.blurBehind);
    local_3.uniform1f(local_6.loc("uNear"), local_f06debfc_70);
    let local_14 = Math.min(arg_2.palette.colors.length, 9);
    if (this.palKey !== arg_2.palette) {
      this.palKey = arg_2.palette;
      for (let local = 0; local < local_14; local++) {
        this.pal.set(fn_2374fe60(arg_2.palette.colors[local]), local * 3);
      }
      this.ahead.set(fn_2374fe60(arg_2.palette.ahead));
      this.behind.set(fn_2374fe60(arg_2.palette.behind));
    }
    local_3.uniform3fv(local_6.loc("uPal"), this.pal);
    local_3.uniform1i(local_6.loc("uPalCount"), Math.max(local_14, 1));
    local_3.uniform3fv(local_6.loc("uAhead"), this.ahead);
    local_3.uniform3fv(local_6.loc("uBehind"), this.behind);
    local_3.uniform1f(local_6.loc("uLead"), arg_2.lead);
    local_3.uniform1f(local_6.loc("uTail"), arg_2.tail);
    local_3.uniform1f(local_6.loc("uStrength"), arg_2.strength);
    local_3.uniform1f(local_6.loc("uRimWidth"), arg_2.rimWidth);
    local_3.uniform1f(local_6.loc("uRimSoftness"), arg_2.rimSoftness);
    local_3.uniform1f(local_6.loc("uCorner"), arg_2.cornerRadius);
    local_3.uniform1f(local_6.loc("uUneven"), arg_2.rimUnevenness);
    local_3.uniform1f(local_6.loc("uPulse"), arg_2.rimPulse);
    local_3.uniform1f(local_6.loc("uHairW"), arg_2.hairlineWidth);
    local_3.uniform1f(local_6.loc("uHairO"), arg_2.hairlineOpacity);
    local_3.uniform1f(local_6.loc("uHairWhite"), arg_2.hairlineWhite);
    local_3.uniform3fv(local_6.loc("uLumps"), arg_3);
    this.quadDraw(local_6);
    if (arg_4 && arg_4.count > 0) {
      let local = this.dot;
      local_3.enable(local_3.BLEND);
      local_3.blendFunc(local_3.ONE, local_3.ONE_MINUS_SRC_ALPHA);
      local_3.useProgram(local.p);
      local_3.uniform2f(local.loc("uSize"), this.sizePt.w, this.sizePt.h);
      let local_2 = local_4 / this.sizePt.w;
      local_3.uniform1f(local.loc("uScale"), local_2);
      local_3.uniform1f(
        local.loc("uPoint"),
        Math.ceil((arg_2.particleSize + 1) * local_2) + 2,
      );
      local_3.bindBuffer(local_3.ARRAY_BUFFER, this.dots);
      if (this.dotsSize < arg_4.data.length) {
        local_3.bufferData(
          local_3.ARRAY_BUFFER,
          arg_4.data.byteLength,
          local_3.DYNAMIC_DRAW,
        );
        this.dotsSize = arg_4.data.length;
      }
      local_3.bufferSubData(
        local_3.ARRAY_BUFFER,
        0,
        arg_4.data,
        0,
        arg_4.count * 3,
      );
      local_3.enableVertexAttribArray(0);
      local_3.vertexAttribPointer(0, 3, local_3.FLOAT, false, 0, 0);
      local_3.drawArrays(local_3.POINTS, 0, arg_4.count);
      local_3.disable(local_3.BLEND);
    }
  }
  prime(arg, arg_2, arg_3, arg_4, arg_5 = {}) {
    if (!this.ok) {
      return;
    }
    let local = this.gl;
    local.enable(local.SCISSOR_TEST);
    local.scissor(0, 0, 1, 1);
    this.render(arg, arg_2, arg_3, arg_4, arg_5);
    local.disable(local.SCISSOR_TEST);
    this.clear();
  }
  dispose() {
    if (!this.ok) {
      return;
    }
    let local = this.gl;
    this.dropScreen(this.screens.content);
    this.dropScreen(this.screens.revealed);
    this.screens = {
      content: null,
      revealed: null,
    };
    if (this.blank) {
      local.deleteTexture(this.blank);
    }
    this.blank = null;
    for (let local of this.scratches.values()) {
      this.drop(local);
    }
    this.scratches.clear();
    for (let local of [this.main, this.blur, this.copy, this.dot]) {
      local.deleteProgram(local.p);
    }
    local.deleteBuffer(this.quad);
    local.deleteBuffer(this.dots);
  }
}
const local_f06debfc_71 = 574;
const local_1343e836 = [
  "pull",
  "inhale",
  "amplitude",
  "lensWidth",
  "swell",
  "blur",
  "blurAhead",
  "blurBehind",
  "lead",
  "tail",
  "rimWidth",
  "rimSoftness",
];
const local_f06debfc_72 = 12;
function fn_d60b6c25(arg, arg_2, arg_3) {
  let local = {
    ...fn_9ef2ac9f("vertical"),
    type: arg.type,
    palette: local_ff563c67[arg.palette],
    cornerRadius: local_f06debfc_72,
  };
  Object.assign(local, {
    strength: 0.35,
    blur: local.blur * 0.05,
    blurAhead: local.blurAhead * 0.2,
    blurBehind: local.blurBehind * 0.2,
    rimStrength: 0.6,
  });
  for (let local of ["pull", "inhale", "amplitude", "swell"]) {
    local[local] *= 0.4;
  }
  Object.assign(local, {
    anticipation: 0.04,
    travel: 1.3,
    aberration: 0.6,
    linger: -0.3,
    rimFade: 0.9,
    hairlineLinger: 0.1,
    hairlineFade: 0.7,
    particleLife: 0,
  });
  let local_2 = Math.min(
    1.6,
    Math.max(0.6, Math.sqrt(arg_2 * arg_3) / local_f06debfc_71),
  );
  for (let local of local_1343e836) {
    local[local] *= local_2;
  }
  return local;
}
function fn_ba1b3c69() {
  let local = document.createElement("canvas");
  local.className = "ne-not-here-waves";
  let local_2 = new clazz_a148fb81(local, {
    alpha: true,
  });
  if (!local_2.ok) {
    return null;
  }
  let local_3 = fn_af93d8df();
  let local_4 = true;
  return {
    canvas: local,
    draw(arg, arg_2) {
      let { clientWidth: local, clientHeight: local_2 } = local;
      let local_3 = local_98b32d65
        .map((arg) => {
          let local = fn_d60b6c25(arg, local, local_2);
          return {
            burst: arg,
            style: local,
            progress:
              (arg_2 - (arg.at - local.anticipation)) / fn_b82995a5(local),
          };
        })
        .find(({ progress: arg }) => arg > 0 && arg < 1);
      if (!local_3 || !local || !local_2 || !arg.width) {
        if (!local_4) {
          local_2.clear();
        }
        local_4 = true;
        return;
      }
      if (local.width !== arg.width || local.height !== arg.height) {
        local.width = arg.width;
        local.height = arg.height;
      }
      let { burst: local_4, style: local_5, progress: local_6 } = local_3;
      let [local_7, local_8, local_9, local_10] = local_4.source;
      local_2.setScreen(arg, local, local_2, local_5.blur);
      fn_783ae012(
        local_6,
        {
          x: local_7 * local,
          y: local_8 * local_2,
          w: local_9 * local,
          h: local_10 * local_2,
        },
        local,
        local_2,
        local_5,
        null,
        local_3,
      );
      local_2.render(
        local_3,
        local_5,
        fn_4a7f4f48(
          local_3.time,
          local,
          local_2,
          local_5.cornerRadius,
          local_5.rimPulse,
        ),
        null,
        {
          same: true,
          round: true,
        },
      );
      local_4 = false;
    },
  };
}
const local_f06debfc_73 = 0.5;
const local_f06debfc_74 = 0.12;
const local_f06debfc_75 = 1.5;
const local_321c4f73 = [
  "ytd-watch-metadata #title",
  "ytd-watch-metadata #owner",
  "ytd-watch-metadata #actions",
];
function fn_a44a9b5a() {
  let local = fn_64b8ef7b();
  if (!local) {
    return;
  }
  let local_2 = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let local_3 =
    !local_2 &&
    "requestFullscreen" in Element.prototype &&
    "WebGL2RenderingContext" in window;
  let local_4 = document.createElement("video");
  local_4.src = local_3 ? local_6ff4ce30 : local_cea4d143;
  local_4.classList.toggle("ne-not-here-layered", local_3);
  local_4.poster = local_1bbfc0c1;
  local_4.playsInline = true;
  local_4.preload = "auto";
  local.stage.append(local_4);
  local.load(local_4);
  local_4.play().catch(() => {});
  let local_5 = fn_4c7baf52(local.root, local_4, local_1bbfc0c1);
  if (local_2) {
    return;
  }
  let local_6 = fn_4cac3d1f(local_4, {
    className: "ne-not-here-screen",
    isLayered: local_3,
  });
  if (!local_6 && local_3) {
    local_4.src = local_cea4d143;
    local_4.classList.remove("ne-not-here-layered");
  }
  let local_7 = local_6 && fn_ba1b3c69();
  let local_8 =
    local_6 &&
    fn_4cac3d1f(local_4, {
      className: "ne-not-here-full",
      isLayered: local_3,
    });
  if (local_8) {
    local_8.canvas.hidden = true;
    document.body.append(local_8.canvas);
  }
  let local_9 = () => {
    if (!local_6) {
      return;
    }
    local.stage.append(local_6.canvas);
    if (local_7) {
      local.stage.append(local_7.canvas);
    }
    local_4.classList.add("ne-not-here-source");
  };
  if (local_4.readyState >= 2) {
    local_9();
  } else {
    local_4.addEventListener("loadeddata", local_9, {
      once: true,
    });
  }
  let local_10 = fn_2e00e581();
  let local_11 = fn_91e70493();
  let local_12 = fn_fa16586e(
    local_8c2b714c,
    local_ffd9fb21.control,
    local_ffd9fb21.clap,
    local_6?.canvas,
  );
  let local_13 = fn_c2238251(
    local_8c2b714c,
    local_ffd9fb21.control + 0.5,
    local_ffd9fb21.clap,
  );
  let local_14 = fn_16d2cbfb(local_4);
  let local_15 = fn_2ab6770f(local, !!local_6);
  let local_16 = fn_c14d512e(document.querySelector(local_43a4d3a5));
  let local_17 = fn_0e153c1b();
  let local_18 = fn_c2ee4c52(local);
  let local_19 = local_6 ? fn_d4838643(local.root) : null;
  let local_20 = fn_e2731539(local.root, local_4, local_5);
  let local_21 = fn_3595daa5(
    local.root,
    local_4,
    local_ffd9fb21.stop - 0.5,
    local_ffd9fb21.comeBack,
  );
  let local_22 = [
    [local_ffd9fb21.hands, () => fn_2352cc9b(fn_82a867bc())],
    [
      local_ffd9fb21.shrug,
      () =>
        fn_4e09b41a(
          local_321c4f73.flatMap((arg) => [...document.querySelectorAll(arg)]),
        ),
    ],
    [local_ffd9fb21.control, () => fn_8337cb13(fn_82a867bc())],
    [local_ffd9fb21.refuse, () => local_10.refuse()],
    [
      local_ffd9fb21.comeBack,
      () =>
        local.root.getBoundingClientRect().top < 0 &&
        scrollTo({
          top: 0,
          behavior: "smooth",
        }),
    ],
    [
      local_ffd9fb21.like,
      () => fn_de654d21(document.querySelector(local_f090a36f)),
    ],
    [
      local_ffd9fb21.subscribe,
      () => fn_de654d21(document.querySelector(local_d877d2f4)),
    ],
    [local_ffd9fb21.pit, () => local_20.end()],
  ];
  let local_23 = 0;
  let local_24 = () => {
    let local = local_4.currentTime;
    if (local > local_23 && local - local_23 < local_f06debfc_73) {
      for (let [local, local_2] of local_22) {
        if (local_23 < local && local <= local) {
          local_2();
        }
      }
    }
    local_11.show(local);
    local_10.show(local);
    local_13.show(local);
    local_14.show(local);
    let local_2 = !!local_19 && !document.fullscreenElement;
    local_15.show(local, local_4.duration, !local_2, local_20.isEnded());
    local_16?.draw(local_604cadca(local, local_ffd9fb21.subscribe), local);
    local_17.show(local);
    local_18.show(local);
    local_21.show(local);
    local_20.show(local);
    local_23 = local;
    if (local_6 && !local_20.isEnded()) {
      let local = local_3 ? local_04146e4e(local) : 0;
      let local_2 = fn_199be703(local);
      let local_3 = {
        ...local_2,
        bars: local_2.bars + local_f06debfc_74 * Math.min(local, 1),
        vignette: local_2.vignette + fn_a871d307(local),
      };
      let local_4 =
        local.stage.clientWidth / local.stage.clientHeight ||
        1.7777777777777777;
      let local_5 = fn_fbd553df(local_4);
      let local_6 =
        local_2 && fn_b1f36ecd(local) > 0
          ? {
              copies: [local_5, local_5],
              neck: 0,
              round: 0,
            }
          : fn_47fc201f(local_2 ? 0 : local, local_4);
      local_6.draw(local_6, local_3, local, local);
      local_7?.draw(local_6.canvas, local);
      if (local_8) {
        local_8.canvas.hidden =
          local < local_ffd9fb21.screamer || local_4.ended || local_4.seeking;
        if (!local_8.canvas.hidden) {
          let local = fn_fbd553df(innerWidth / innerHeight);
          local_8.draw(
            {
              copies: [local, local],
              neck: 0,
              round: 0,
            },
            local_3,
            local,
          );
        }
      }
    }
    local_12?.show(local);
    local_19?.show(
      local_2 ? fn_b1f36ecd(local) : 0,
      local_2 &&
        local > local_ffd9fb21.snap - local_f06debfc_75 &&
        local < local_ffd9fb21.clap + 1,
    );
    requestAnimationFrame(local_24);
  };
  requestAnimationFrame(local_24);
}
if (location.pathname === "/watch") {
  fn_a44a9b5a();
}
