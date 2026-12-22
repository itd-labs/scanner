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
const local_57c2566b = new Set([
  "Escape",
  "Shift",
  "Control",
  "Alt",
  "Meta",
  "CapsLock",
]);
const local_e5c95ba5 = (arg) => !local_57c2566b.has(arg);
function fn_3bd921b7() {
  let local = [];
  for (let local of document.querySelectorAll("yt-lockup-view-model")) {
    let local = local.querySelector("a.ytLockupMetadataViewModelTitle");
    let local_2 = local.querySelector("a.ytLockupViewModelContentImage");
    let local_3 = local_2?.querySelector("img");
    let local_4 = local && new URL(local.href).searchParams.get("v");
    if (local && local_2 && local_3 && local_4) {
      local.push({
        id: local_4,
        title: local,
        thumbnailLink: local_2,
        thumbnail: local_3,
      });
    }
  }
  return local;
}
function fn_31ee8fe6() {
  window.dispatchEvent(new CustomEvent("ne:yatz"));
}
const local_ae867bc8 = "./assets/episode.mp4";
const local_f06debfc = 1200;
const local_f06debfc_2 = 4000;
const local_f06debfc_3 = 700;
const local_f06debfc_4 = 4;
const local_f06debfc_5 = 1.7777777777777777;
const local_f06debfc_6 = 4;
const local_80bc636a = {
  soundOn: "Включить звук",
  soundOff: "Выключить звук",
  pause: "Пауза",
  play: "Смотреть",
  close: "Вернуть обложки",
  title: "Новая серия",
  resume: "Продолжить со звуком",
};
const local_04c7c20e = {
  soundOff:
    '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M3 9v6h4l5 5V4L7 9H3zm13.59 3 2.7-2.71-1.41-1.41-2.71 2.7-2.71-2.7-1.41 1.41 2.7 2.71-2.7 2.71 1.41 1.41 2.71-2.7 2.71 2.7 1.41-1.41L16.59 12z"/></svg>',
  soundOn:
    '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>',
  pause:
    '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>',
  bigPlay:
    '<svg viewBox="0 0 68 48" aria-hidden="true"><path fill="#f00" d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55C3.97 2.33 2.27 4.81 1.48 7.74.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"/><path fill="#fff" d="M45 24 27 14v20z"/></svg>',
  play: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>',
  close:
    '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="m12.71 12 8.15 8.15-.71.71L12 12.71l-8.15 8.15-.71-.71L11.29 12 3.15 3.85l.71-.71L12 11.29l8.15-8.15.71.71L12.71 12z"/></svg>',
};
const local_70e2cb1e = matchMedia("(prefers-reduced-motion: reduce)").matches;
function fn_eaeb6a16() {
  let local = document.createElement("video");
  local.src = local_ae867bc8;
  local.muted = true;
  local.loop = true;
  local.playsInline = true;
  local.disablePictureInPicture = true;
  local.preload = "auto";
  return local;
}
function fn_fba8b40a() {
  let local = fn_3bd921b7()
    .map((arg) => arg.thumbnailLink.querySelector("yt-thumbnail-view-model"))
    .filter((arg) => arg !== null);
  let local_2 = (arg) => {
    let local = arg.getBoundingClientRect();
    if (local.bottom <= 0 || local.top >= innerHeight) {
      return false;
    }
    let local_2 = document.elementFromPoint(
      local.x + local.width / 2,
      Math.max(1, Math.min(local.y + local.height / 2, innerHeight - 1)),
    );
    return local_2 !== null && arg.contains(local_2);
  };
  let local_3 = local.find(local_2);
  if (!local_3) {
    return [];
  }
  let local_4 = (arg) => Math.round(arg.getBoundingClientRect().top);
  let local_5 = local_4(local_3);
  let local_6 = new Set(
    local
      .filter((arg) => local_4(arg) === local_5 && local_2(arg))
      .map((arg) => Math.round(arg.getBoundingClientRect().left)),
  );
  let local_7 = new Map();
  for (let local of local) {
    let local = local_4(local);
    if (
      local < local_5 ||
      !local_6.has(Math.round(local.getBoundingClientRect().left))
    ) {
      continue;
    }
    local_7.set(local, [...(local_7.get(local) ?? []), local]);
  }
  let local_8 = [...local_7.entries()]
    .sort(([arg], [arg_2]) => arg - arg_2)
    .map(([, arg]) => arg);
  let local_9 = [];
  let local_10 = Infinity;
  for (
    let local = 1;
    local <= Math.min(local_f06debfc_4, local_8.length);
    local++
  ) {
    let local = local_8.slice(0, local).flat();
    let local_2 = fn_414c736d(local.map((arg) => arg.getBoundingClientRect()));
    let local_3 = Math.abs(
      Math.log(local_2.width / local_2.height / local_f06debfc_5),
    );
    if (local_3 < local_10) {
      [local_9, local_10] = [local, local_3];
    }
  }
  return local_9;
}
function fn_414c736d(arg) {
  let local = Math.min(...arg.map((arg) => arg.left));
  let local_2 = Math.min(...arg.map((arg) => arg.top));
  let local_3 = Math.max(...arg.map((arg) => arg.right));
  let local_4 = Math.max(...arg.map((arg) => arg.bottom));
  return new DOMRect(local, local_2, local_3 - local, local_4 - local_2);
}
function fn_7b977c43(arg, arg_2) {
  let local = document.createElement("button");
  local.type = "button";
  local.className = "ne-sndk-icon-button";
  local.setAttribute("aria-label", arg);
  local.title = arg;
  local.innerHTML = arg_2;
  return local;
}
function fn_c80a9f00(arg, arg_2) {
  let local = document.createElement("div");
  local.className = "ne-sndk-controls";
  let local_2 = document.createElement("button");
  local_2.type = "button";
  local_2.className = "ne-button ne-sndk-sound";
  local_2.dataset.variant = "primary";
  let local_3 = () => {
    local_2.innerHTML = arg.muted
      ? local_04c7c20e.soundOff
      : local_04c7c20e.soundOn;
    local_2.append(
      arg.muted ? local_80bc636a.soundOn : local_80bc636a.soundOff,
    );
    local_2.dataset.variant = arg.muted ? "primary" : "";
  };
  local_2.addEventListener("click", () => {
    arg.muted = !arg.muted;
    if (arg.paused) {
      arg.play().catch(() => {});
    }
  });
  arg.addEventListener("volumechange", local_3);
  local_3();
  let local_4 = fn_7b977c43(local_80bc636a.pause, local_04c7c20e.pause);
  let local_5 = () => {
    let local = arg.paused ? local_80bc636a.play : local_80bc636a.pause;
    local_4.innerHTML = arg.paused ? local_04c7c20e.play : local_04c7c20e.pause;
    local_4.setAttribute("aria-label", local);
    local_4.title = local;
  };
  local_4.addEventListener("click", () => {
    if (arg.paused) {
      return void arg.play().catch(() => {});
    }
    return arg.pause();
  });
  arg.addEventListener("play", local_5);
  arg.addEventListener("pause", local_5);
  let local_6 = document.createElement("div");
  local_6.className = "ne-sndk-progress";
  local_6.setAttribute("aria-hidden", "true");
  arg.addEventListener("timeupdate", () => {
    local_6.style.transform = `scaleX(${arg.duration ? arg.currentTime / arg.duration : 0})`;
  });
  local.append(local_2, local_4);
  if (arg_2) {
    let local = fn_7b977c43(local_80bc636a.close, local_04c7c20e.close);
    local.addEventListener("click", arg_2);
    local.append(local);
  }
  local.append(local_6);
  return local;
}
function fn_c6cd6630(arg, arg_2) {
  let local = new AbortController();
  let local_2 = (arg) => {
    let local = arg.target;
    if (
      arg_2.contains(local) ||
      local.closest?.(".ne-sndk-resume, .ne-sndk-player, a:has(.ne-sndk-tile)")
    ) {
      return;
    }
    if (arg instanceof KeyboardEvent && !local_e5c95ba5(arg.key)) {
      return;
    }
    local.abort();
    arg.muted = false;
    if (arg.paused) {
      arg.play().catch(() => {});
    }
  };
  for (let local of ["pointerdown", "keydown"]) {
    document.addEventListener(local, local_2, {
      capture: true,
      signal: local.signal,
    });
  }
}
function fn_755f47c9(arg) {
  arg.muted = false;
  return arg.play().catch(() => {
    arg.muted = true;
    return arg.play();
  });
}
function fn_d5c49220(arg, arg_2, arg_3) {
  let local = document.createElement("button");
  local.type = "button";
  local.className = "ne-sndk-resume";
  local.innerHTML = local_04c7c20e.bigPlay;
  let local_2 = document.createElement("span");
  local_2.textContent = local_80bc636a.resume;
  local.append(local_2);
  let local_3 = () => {
    arg.muted = false;
    arg.play().catch(() => {});
  };
  local.addEventListener("click", local_3);
  arg.addEventListener("play", () => {
    local.remove();
    document.documentElement.classList.remove("ne-sndk-waiting");
  });
  arg.addEventListener(
    "playing",
    () =>
      setTimeout(() => {
        if (!arg.muted || arg.paused) {
          return;
        }
        arg.pause();
        arg_3?.(local);
        arg_2.append(local);
        document.documentElement.classList.add("ne-sndk-waiting");
      }, local_f06debfc_2),
    {
      once: true,
    },
  );
  return {
    button: local,
    resume: local_3,
  };
}
function fn_729ac1fb(arg, arg_2) {
  if (local_70e2cb1e) {
    return 0;
  }
  let local = arg.x + arg.width / 2 - (arg_2.x + arg_2.width / 2);
  let local_2 = arg.y + arg.height / 2 - (arg_2.y + arg_2.height / 2);
  return (
    (Math.hypot(local, local_2) /
      Math.hypot(arg_2.width / 2, arg_2.height / 2)) *
    local_f06debfc_3
  );
}
function fn_cceb1640(arg, arg_2, arg_3, arg_4) {
  let local = arg.width / arg_3.width;
  let local_2 = local_f06debfc_6 * local;
  let local_3 = Math.min(arg_3.width, Math.max(0, arg_4 - arg_3.left)) * local;
  arg_2.fillStyle = "rgb(255 255 255 / 0.35)";
  arg_2.fillRect(local_3, arg.height - local_2, arg.width - local_3, local_2);
  arg_2.fillStyle = "#f00";
  arg_2.fillRect(0, arg.height - local_2, local_3, local_2);
}
function fn_cfa36a63(arg) {
  let local = fn_eaeb6a16();
  let local_2 = arg.map((arg) => {
    let local = document.createElement("canvas");
    local.className = "ne-sndk-tile";
    arg.append(local);
    return {
      canvas: local,
      context: local.getContext("2d"),
      rect: arg.getBoundingClientRect(),
    };
  });
  let local_3 = fn_414c736d(local_2.map((arg) => arg.rect));
  let local_4 = () => {
    let local = Math.min(devicePixelRatio, 2);
    for (let local of local_2) {
      local.rect = local.canvas.parentElement.getBoundingClientRect();
      local.canvas.width = Math.round(local.rect.width * local);
      local.canvas.height = Math.round(local.rect.height * local);
    }
    local_3 = fn_414c736d(local_2.map((arg) => arg.rect));
  };
  let local_5 = () => {
    let { videoWidth: local, videoHeight: local_2 } = local;
    if (!local) {
      return;
    }
    let local_3 = Math.max(local_3.width / local, local_3.height / local_2);
    let local_4 = (local_3.width - local * local_3) / 2;
    let local_5 = (local_3.height - local_2 * local_3) / 2;
    let local_6 =
      local_3.left +
      local_3.width * (local.duration ? local.currentTime / local.duration : 0);
    for (let { canvas: local, context: local_2, rect: local_3 } of local_2) {
      let local = (local_3.left - local_3.left - local_4) / local_3;
      let local_2 = (local_3.top - local_3.top - local_5) / local_3;
      local_2.drawImage(
        local,
        local,
        local_2,
        local_3.width / local_3,
        local_3.height / local_3,
        0,
        0,
        local.width,
        local.height,
      );
      if (Math.round(local_3.bottom) === Math.round(local_3.bottom)) {
        fn_cceb1640(local, local_2, local_3, local_6);
      }
    }
  };
  let local_6 = true;
  let local_7 = () => {
    if (!local_6) {
      return;
    }
    local_5();
    if ("requestVideoFrameCallback" in local) {
      local.requestVideoFrameCallback(local_7);
    } else {
      requestAnimationFrame(local_7);
    }
  };
  let local_8 = (arg = local_9) => {
    let local = fn_414c736d(
      local_2.map((arg) => arg.canvas.parentElement.getBoundingClientRect()),
    );
    Object.assign(arg.style, {
      left: `${local.left + scrollX + local.width / 2}px`,
      top: `${local.top + scrollY + local.height / 2}px`,
    });
  };
  let { button: local_9, resume: local_10 } = fn_d5c49220(
    local,
    document.body,
    local_8,
  );
  let local_11 = new ResizeObserver(() => {
    local_4();
    local_5();
    local_8();
  });
  local_11.observe(document.body);
  let local_12 = (arg) => {
    arg.preventDefault();
    if (local.muted) {
      local_10();
    } else if (local.paused) {
      local.play().catch(() => {});
    } else {
      local.pause();
    }
  };
  for (let local of local_2) {
    local.canvas.closest("a")?.addEventListener("click", local_12);
  }
  let local_13 = fn_c80a9f00(local, () => {
    local_13.removeAttribute("data-open");
    let local = local_2.map(
      ({ canvas: arg, rect: arg_2 }) =>
        arg.animate(
          [
            {
              opacity: 1,
            },
            {
              opacity: 0,
            },
          ],
          {
            duration: local_70e2cb1e ? 0 : 300,
            delay: local_f06debfc_3 - fn_729ac1fb(arg_2, local_3),
            easing: "ease-in",
            fill: "forwards",
          },
        ).finished,
    );
    Promise.all(local).then(() => {
      local_6 = false;
      local.pause();
      local.removeAttribute("src");
      local.load();
      local_11.disconnect();
      for (let local of local_2) {
        local.canvas.closest("a")?.removeEventListener("click", local_12);
        local.canvas.remove();
      }
      local_13.remove();
      local_9.remove();
    });
  });
  local_13.querySelector(".ne-sndk-progress")?.remove();
  document.body.append(local_13);
  fn_c6cd6630(local, local_13);
  local.addEventListener(
    "playing",
    () => {
      local_4();
      local_7();
      for (let { canvas: local, rect: local_2 } of local_2) {
        local.dataset.on = "";
        local.animate(
          [
            {
              opacity: 0,
              transform: "scale(1.06)",
            },
            {
              opacity: 1,
              transform: "none",
            },
          ],
          {
            duration: local_70e2cb1e ? 0 : 520,
            delay: fn_729ac1fb(local_2, local_3),
            easing: "cubic-bezier(0.23, 1, 0.32, 1)",
            fill: "backwards",
          },
        );
      }
      requestAnimationFrame(() => local_13.setAttribute("data-open", ""));
      fn_31ee8fe6();
    },
    {
      once: true,
    },
  );
  fn_755f47c9(local).catch(() => {});
}
function fn_24f1b71f() {
  let local = fn_eaeb6a16();
  local.className = "ne-sndk-player";
  let local_2 = document.createElement("div");
  local_2.className = "ne-sndk-stage";
  let local_3 = fn_c80a9f00(local, null);
  local_3.dataset.open = "";
  local_2.append(local, local_3);
  let { resume: local_4 } = fn_d5c49220(local, local_2);
  local.addEventListener("click", () => {
    if (local.muted || local.paused) {
      return local_4();
    }
    return local.pause();
  });
  fn_452a37f5({
    label: local_80bc636a.title,
    content: local_2,
    size: "plain",
    onClose: () => local.pause(),
  });
  document.activeElement?.blur();
  fn_c6cd6630(local, local_3);
  fn_755f47c9(local).then(fn_31ee8fe6, () => {});
}
function fn_76202ac0() {
  let local = fn_fba8b40a();
  if (
    new Set(local.map((arg) => Math.round(arg.getBoundingClientRect().left)))
      .size > 1
  ) {
    fn_cfa36a63(local);
  } else {
    fn_24f1b71f();
  }
}
setTimeout(fn_76202ac0, local_f06debfc);
