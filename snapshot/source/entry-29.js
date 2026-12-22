const local_70e2cb1e = matchMedia("(prefers-reduced-motion: reduce)").matches;
const local_5a0c9e4f = new Intl.PluralRules("ru");
const local_91ec4a44 = (arg, arg_2) =>
  `${arg} ${arg_2[local_5a0c9e4f.select(arg)] ?? arg_2.many}`;
function fn_1e934bb5(arg) {
  let local = Math.floor(arg / 3600);
  let local_2 = Math.floor((arg % 3600) / 60);
  let local_3 = arg % 60;
  let local_4 = (arg) => String(arg).padStart(2, "0");
  let local_5 = [
    local &&
      local_91ec4a44(local, {
        one: "час",
        few: "часа",
        many: "часов",
      }),
    local_2 &&
      local_91ec4a44(local_2, {
        one: "минута",
        few: "минуты",
        many: "минут",
      }),
    local_3 &&
      local_91ec4a44(local_3, {
        one: "секунда",
        few: "секунды",
        many: "секунд",
      }),
  ].filter(Boolean);
  return {
    badge: local
      ? `${local}:${local_4(local_2)}:${local_4(local_3)}`
      : `${local_2}:${local_4(local_3)}`,
    label: local_5.join("./entry-29.js"),
  };
}
function fn_e35a8928(arg, arg_2) {
  let local = fn_1e934bb5(arg_2.seconds);
  let local_2 = arg.querySelector("a.ytLockupMetadataViewModelTitle");
  let local_3 = arg.querySelector("a.ytLockupViewModelContentImage img");
  let local_4 = arg.querySelector("badge-shape");
  let local_5 = arg.querySelectorAll(
    ".ytContentMetadataViewModelMetadataRow:last-child .ytContentMetadataViewModelMetadataText",
  );
  for (let local of arg.querySelectorAll('a[href*="watch?v="]')) {
    local.href = arg_2.href;
  }
  local_2?.closest("h3")?.setAttribute("title", arg_2.title);
  local_2?.setAttribute("aria-label", `${arg_2.title} ${local.label}`);
  let local_6 = local_2?.querySelector("span");
  if (local_6) {
    local_6.textContent = arg_2.title;
  }
  if (local_3) {
    local_3.removeAttribute("srcset");
    local_3.src = arg_2.thumbnail;
  }
  local_4?.setAttribute("aria-label", local.label);
  let local_7 = local_4?.querySelector(".ytBadgeShapeText");
  if (local_7) {
    local_7.textContent = local.badge;
  }
  let [local_8, local_9] = [...local_5].slice(-2);
  if (local_8) {
    local_8.textContent = arg_2.views.text;
    local_8.setAttribute("aria-label", arg_2.views.label);
  }
  if (local_9) {
    local_9.textContent = arg_2.date;
    local_9.setAttribute("aria-label", arg_2.date);
  }
}
function fn_1af67279() {
  let local = [
    ...document.querySelectorAll("yt-page-header-renderer span"),
  ].find(
    (arg) =>
      arg.childElementCount === 0 && /^\d+ видео$/.test(arg.textContent ?? ""),
  );
  if (!local) {
    return;
  }
  local.textContent = `${Number.parseInt(local.textContent, 10) + 1} видео`;
  if (local_70e2cb1e) {
    return;
  }
  local.animate(
    [
      {
        opacity: 0.4,
        translate: "0 3px",
      },
      {
        opacity: 1,
        translate: "0 0",
      },
    ],
    {
      duration: 160,
      easing: "ease-out",
    },
  );
}
function fn_af893107() {
  let local = document.querySelector("ytd-rich-grid-renderer #contents");
  let local_2 = local?.querySelector(
    ":scope > ytd-rich-item-renderer:not([data-ne-ad]):has(yt-lockup-view-model)",
  );
  if (!local || !local_2) {
    return null;
  }
  let local_3 = local_2.cloneNode(true);
  let local_4 = () => [
    ...local.querySelectorAll(":scope > ytd-rich-item-renderer"),
  ];
  return {
    async publish(arg, { dropLast: arg_2 = false } = {}) {
      let local = new Image();
      local.src = arg.thumbnail;
      await local.decode().catch(() => {});
      let local_2 = local_3.cloneNode(true);
      let local_3 = local_2.querySelector("yt-lockup-view-model");
      fn_e35a8928(local_3, arg);
      let local_4 = local_4().map((arg) =>
        arg.hasAttribute("is-in-first-column"),
      );
      let local_5 = new Map(
        local_4().map((arg) => [arg, arg.getBoundingClientRect()]),
      );
      local
        .querySelector(":scope > ytd-rich-item-renderer:not([data-ne-ad])")
        ?.before(local_2);
      if (arg_2) {
        local_4().at(-1)?.remove();
      }
      local_4().forEach((arg, arg_2) =>
        arg.toggleAttribute("is-in-first-column", local_4[arg_2] ?? false),
      );
      fn_1af67279();
      if (!local_70e2cb1e) {
        local_2.animate(
          [
            {
              opacity: 0,
              transform: "scale(0.97)",
            },
            {
              opacity: 1,
              transform: "none",
            },
          ],
          {
            duration: 520,
            easing: "cubic-bezier(0.2, 0, 0, 1)",
          },
        );
        for (let [local, local_2] of local_5) {
          if (!local.isConnected) {
            continue;
          }
          let local = local.getBoundingClientRect();
          if (local_2.left === local.left && local_2.top === local.top) {
            continue;
          }
          if (
            Math.abs(local_2.top - local.top) > 1 &&
            Math.abs(local_2.left - local.left) > 1
          ) {
            local.animate(
              [
                {
                  opacity: 0,
                },
                {
                  opacity: 1,
                },
              ],
              {
                duration: 520,
                easing: "cubic-bezier(0.2, 0, 0, 1)",
              },
            );
            continue;
          }
          local.animate(
            [
              {
                transform: `translate(${local_2.left - local.left}px, ${local_2.top - local.top}px)`,
              },
              {
                transform: "none",
              },
            ],
            {
              duration: 520,
              easing: "cubic-bezier(0.2, 0, 0, 1)",
            },
          );
        }
      }
      return local_3;
    },
  };
}
const local_ce1f678f = "./assets/thumbnail.jpg";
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
const local_13bb4722 = (arg) =>
  `${Math.floor((arg || 0) / 60)}:${String(Math.floor((arg || 0) % 60)).padStart(2, "0")}`;
const local_825f2587 = (arg) => Math.min(1, Math.max(0, arg));
function fn_2043abde() {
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
const local_53e37aa0 = "./assets/diss-2.mp4";
function fn_267fb453() {
  let local = fn_2043abde();
  if (!local) {
    return;
  }
  let local_2 = document.createElement("video");
  local_2.src = local_53e37aa0;
  local_2.poster = local_ce1f678f;
  local_2.playsInline = true;
  local.stage.append(local_2);
  local.load(local_2);
  local_2.addEventListener("ended", fn_31ee8fe6, {
    once: true,
  });
  local_2.play().catch(() => local.autoplay());
}
const local_f06debfc_5 = 1500;
function fn_e6e84637() {
  fn_af893107()?.publish({
    title: "nowkie - Дисс на Кореша (feat. PLOHOYPAREN, retroyse)",
    seconds: 152,
    thumbnail: local_ce1f678f,
    href: "./site/watch.query-d2e456b5.html",
    views: {
      text: "1 тыс.",
      label: "1 тысяча просмотров",
    },
    date: "только что",
  });
}
if (location.pathname === "/watch") {
  fn_267fb453();
} else {
  setTimeout(fn_e6e84637, local_f06debfc_5);
}
