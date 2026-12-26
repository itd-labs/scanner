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
const local_4d7cef9b = {
  misspell: 1400,
  fall: 380,
  89: 150,
};
const local_e4142f0e = (arg) => !!arg && /\p{L}/u.test(arg);
const local_70e2cb1e = matchMedia("(prefers-reduced-motion: reduce)").matches;
function fn_6500e07b(arg, arg_2, arg_3) {
  let local = arg_2.textContent ?? "";
  arg_3.undo(() => (arg_2.textContent = local));
  arg_3.later(() => {
    let local =
      arg.how === "89"
        ? local_4b90c572(arg_2)
        : arg.how === "fall"
          ? fn_d453b0d7(arg_2)
          : local_815a14b4(arg_2);
    let local_2 = arg.how === "89" ? Infinity : arg.count;
    let local_3 = () => {
      if (!local() || --local_2 <= 0) {
        local_4();
      }
    };
    let local_4 = arg_3.every(local_3, local_4d7cef9b[arg.how]);
    local_3();
  }, arg.afterSeconds * 1000);
}
var local_815a14b4 = (arg) => () => {
  let local = [...(arg.textContent ?? "")];
  let local_2 = local.flatMap((arg, arg_2) => {
    if (
      local_e4142f0e(arg) &&
      local_e4142f0e(local[arg_2 + 1]) &&
      arg !== local[arg_2 + 1]
    ) {
      return [arg_2];
    }
    return [];
  });
  let local_3 = local_2[Math.floor(Math.random() * local_2.length)];
  if (local_3 === undefined) {
    return false;
  }
  [local[local_3], local[local_3 + 1]] = [local[local_3 + 1], local[local_3]];
  arg.textContent = local.join("");
  return true;
};
function fn_d453b0d7(arg) {
  let local = [];
  arg.replaceChildren(
    ...[...(arg.textContent ?? "")].map((arg) => {
      if (/\s/.test(arg)) {
        return arg;
      }
      let local = document.createElement("span");
      local.className = "ne-iq-letter";
      local.textContent = arg;
      local.push(local);
      return local;
    }),
  );
  return () => {
    let local = local.splice(Math.floor(Math.random() * local.length), 1)[0];
    if (!local) {
      return false;
    }
    let local_2 = local_70e2cb1e
      ? {
          opacity: 0,
        }
      : {
          opacity: 0,
          translate: "0 2.5em",
          rotate: `${Math.random() < 0.5 ? -70 : 70}deg`,
        };
    local.animate(
      [
        {
          opacity: 1,
          translate: "0 0",
          rotate: "0deg",
        },
        local_2,
      ],
      {
        duration: local_70e2cb1e ? 400 : 1100,
        easing: "cubic-bezier(0.5, 0, 0.9, 0.6)",
        fill: "forwards",
      },
    );
    return true;
  };
}
var local_4b90c572 = (arg) => () => {
  let local = [...(arg.textContent ?? "")];
  if (local.length <= 2) {
    arg.textContent = "89";
    return false;
  }
  local.splice(Math.floor(Math.random() * local.length), 1);
  arg.textContent = local.join("");
  return true;
};
const local_15213d5c = [1200, 2600];
const local_9bb387bd = matchMedia("(hover: hover)").matches;
const local_70e2cb1e_2 = matchMedia("(prefers-reduced-motion: reduce)").matches;
const local_e966b919 = (arg) => {
  let local = arg.getBoundingClientRect();
  return {
    x: local.left + local.width / 2,
    y: local.top + local.height / 2,
  };
};
function fn_5ac25a8a(arg, arg_2, arg_3) {
  ({
    run: fn_754f5a0c,
    shrink: fn_965ba621,
    double: fn_7927c359,
  })[arg](arg_2, arg_3);
}
function fn_754f5a0c(arg, arg_2) {
  let local = 3;
  let local_2 = {
    x: 0,
    y: 0,
  };
  let local_3 = 0;
  arg.style.transition = local_70e2cb1e_2
    ? ""
    : "translate 220ms cubic-bezier(0.2, 0.8, 0.2, 1)";
  let local_4 = (arg) => {
    local -= 1;
    let local = local_e966b919(arg).x >= arg.x ? 1 : -1;
    let local_2 = local_2.x + local * (90 + Math.random() * 60);
    local_2 = {
      x:
        Math.abs(local_2) > 150
          ? -Math.sign(local_2) * 150 * Math.random()
          : local_2,
      y: -26.666666666666668 + Math.random() * 80,
    };
    arg.style.translate = `${local_2.x}px ${local_2.y}px`;
  };
  if (local_9bb387bd) {
    addEventListener(
      "pointermove",
      (arg) => {
        let local = local_e966b919(arg);
        if (
          local &&
          Math.hypot(local.x - arg.clientX, local.y - arg.clientY) < 90
        ) {
          local_4({
            x: arg.clientX,
            y: arg.clientY,
          });
        }
      },
      {
        signal: arg_2.signal,
      },
    );
  } else {
    arg.addEventListener(
      "pointerdown",
      (arg) => {
        if (!local) {
          return;
        }
        local_3 = performance.now() + 500;
        local_4({
          x: arg.clientX,
          y: arg.clientY,
        });
      },
      {
        signal: arg_2.signal,
      },
    );
  }
  arg.addEventListener(
    "click",
    (arg) => performance.now() < local_3 && arg.stopImmediatePropagation(),
    {
      capture: true,
      signal: arg_2.signal,
    },
  );
  arg_2.undo(() => {
    arg.style.translate = "";
    arg.style.transition = "";
  });
}
function fn_965ba621(arg, arg_2) {
  arg_2.undo(() => (arg.style.scale = ""));
  if (!local_9bb387bd) {
    arg_2.keep(
      arg.animate(
        [
          {
            scale: "1",
          },
          {
            scale: local_70e2cb1e_2 ? "0.7" : "0.45",
          },
        ],
        {
          duration: local_70e2cb1e_2 ? 0 : 8000,
          fill: "forwards",
        },
      ),
    );
    return;
  }
  addEventListener(
    "pointermove",
    (arg) => {
      let local = local_e966b919(arg);
      let local_2 = Math.hypot(local.x - arg.clientX, local.y - arg.clientY);
      arg.style.scale = String(
        Math.min(1, Math.max(0.3, (local_2 - 20) / 240)),
      );
    },
    {
      signal: arg_2.signal,
    },
  );
}
function fn_7927c359(arg, arg_2) {
  let local = [];
  local_15213d5c.forEach((arg, arg_2) =>
    arg_2.later(() => {
      let local = arg.cloneNode(true);
      local.addEventListener("click", () => local.remove());
      if (arg_2 % 2) {
        arg.before(local);
      } else {
        arg.after(local);
      }
      local.push(local);
    }, arg),
  );
  arg_2.undo(() => local.forEach((arg) => arg.remove()));
}
const local_f06debfc = 1400;
const local_f06debfc_2 = 4000;
const local_f06debfc_3 = 700;
const local_f06debfc_4 = 260;
const local_f06debfc_5 = 700;
const local_f06debfc_6 = 1200;
const local_f06debfc_7 = 450;
const local_f06debfc_8 = 1600;
const local_f06debfc_9 = 150;
const local_9bb387bd_2 = matchMedia("(hover: hover)").matches;
const local_70e2cb1e_3 = matchMedia("(prefers-reduced-motion: reduce)").matches;
const local_067e9207 = {
  turn: (arg) => [
    {
      rotate: "0deg",
    },
    {
      rotate: `${arg}deg`,
    },
  ],
  blur: (arg) => [
    {
      filter: "blur(0)",
    },
    {
      filter: `blur(${arg}px)`,
    },
  ],
  sway: (arg) => [
    {
      translate: "0",
    },
    {
      translate: `${arg}px`,
    },
    {
      translate: "0",
    },
    {
      translate: `${-arg}px`,
    },
    {
      translate: "0",
    },
  ],
  breathe: (arg) => [
    {
      scale: "1",
    },
    {
      scale: `${1 + arg}`,
    },
  ],
  invert: (arg) => [
    {
      filter: "invert(0) hue-rotate(0deg)",
    },
    {
      filter: "invert(0) hue-rotate(0deg)",
      offset: 0.42,
    },
    {
      filter: `invert(${arg}) hue-rotate(${arg * 180}deg)`,
      offset: 0.58,
    },
    {
      filter: `invert(${arg}) hue-rotate(${arg * 180}deg)`,
    },
  ],
};
function fn_fd315f6d(
  { part: arg, move: arg_2, amount: arg_3, seconds: arg_4 },
  arg_5,
) {
  let local = arg_2 === "sway";
  return arg_5.parts[arg].animate(local_067e9207[arg_2](arg_3), {
    duration: arg_4 * 1000 * (local ? 4 : 1),
    iterations: Infinity,
    direction: local ? "normal" : "alternate",
    easing: "ease-in-out",
  });
}
const local_66ea58ed = ({ part: arg, move: arg_2, amount: arg_3 }, arg_4) => {
  if (arg_2 === "sway") {
    return undefined;
  }
  return arg_4.parts[arg].animate(
    [local_067e9207[arg_2](arg_2 === "invert" ? arg_3 : arg_3 / 2).at(-1)],
    {
      duration: 0,
      fill: "forwards",
    },
  );
};
function fn_1c916d33(arg, arg_2) {
  let local = new Map(arg_2.map((arg) => [arg, arg.getBoundingClientRect()]));
  arg.append(...arg_2);
  if (local_70e2cb1e_3) {
    return;
  }
  for (let local of arg_2) {
    let [local, local_2] = [local.get(local), local.getBoundingClientRect()];
    local.animate(
      [
        {
          transform: `translate(${local.left - local_2.left}px, ${local.top - local_2.top}px)`,
        },
        {
          transform: "none",
        },
      ],
      {
        duration: local_f06debfc_7,
        easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
      },
    );
  }
}
const local_ed960e1c = (arg) => {
  let local = [...arg];
  for (let local = local.length - 1; local > 0; local--) {
    let local = Math.floor(Math.random() * (local + 1));
    [local[local], local[local]] = [local[local], local[local]];
  }
  return local;
};
const local_f2e0b18a = (arg) => [...arg.children];
function fn_207ecd3a(arg, arg_2) {
  let local = new AbortController();
  let { signal: local_2 } = local;
  let local_3 = [];
  let local_4 = [];
  let local_5 = [];
  let local_6 = {
    signal: local_2,
    later: (arg, arg_2) => local_3.push(setTimeout(arg, arg_2)),
    every(arg, arg_2) {
      let local = setInterval(arg, arg_2);
      local_4.push(() => clearInterval(local));
      return () => clearInterval(local);
    },
    undo: (arg) => local_4.push(arg),
    keep: (arg) => local_5.push(arg),
  };
  let local_7 = [];
  let local_8 = 0;
  let local_9 = 0;
  let local_10 = 0;
  for (let local of arg) {
    switch (local.kind) {
      case "drift": {
        if (!local_70e2cb1e_3) {
          local_7.push(fn_fd315f6d(local, arg_2));
        } else {
          let local = local_66ea58ed(local, arg_2);
          if (local) {
            local_6.keep(local);
          }
        }
        break;
      }
      case "swap":
        local_8 = local.chance;
        break;
      case "reword": {
        let local = arg_2.answers[local.at];
        if (!local) {
          break;
        }
        let local_2 = () => arg_2.write(local, local.to);
        if (local_9bb387bd_2) {
          local.addEventListener("pointerleave", local_2, {
            once: true,
            signal: local_2,
          });
        } else {
          local_6.later(local_2, local_f06debfc_2);
        }
        break;
      }
      case "number":
        local.shows.forEach((arg, arg_2) =>
          local_6.later(
            () => arg_2.showNumber(arg),
            local.afterSeconds * 1000 + arg_2 * local_f06debfc_3,
          ),
        );
        break;
      case "timer":
        local_6.later(
          () => arg_2.clock.steps.push(...local.steps),
          local.afterSeconds * 1000,
        );
        break;
      case "clock":
        local_6.later(
          () => arg_2.clock.texts.push(...local.texts),
          local.afterSeconds * 1000,
        );
        break;
      case "shuffle":
        fn_7a505614(local.everySeconds, arg_2, local_6);
        break;
      case "dodge":
        fn_2ab8c8ee(local.times, local.distance, arg_2, local_6);
        break;
      case "unpick":
        local_9 += 1;
        break;
      case "reload":
        local_10 += 1;
        break;
      case "cells":
        local_6.later(() => {
          let local = () => {
            let local = local_f2e0b18a(arg_2.parts.figure);
            let local_2 = local.indexOf(arg_2.cells.at(-1));
            let local_3 =
              Math.random() < 0.5
                ? local_2
                : Math.floor(Math.random() * local.length);
            let local_4 =
              (local_3 + 1 + Math.floor(Math.random() * (local.length - 1))) %
              local.length;
            [local[local_3], local[local_4]] = [local[local_4], local[local_3]];
            fn_1c916d33(arg_2.parts.figure, local);
          };
          local();
          local_6.every(local, local.everySeconds * 1000);
        }, local.afterSeconds * 1000);
        local_6.undo(() => arg_2.parts.figure.append(...arg_2.cells));
        break;
      case "marks": {
        arg_2.marks
          .slice(0, arg_2.number - 1)
          .filter((arg) => arg.dataset.state)
          .reverse()
          .slice(0, local.count)
          .forEach((arg, arg_2) => {
            let local = arg.dataset.state;
            local_6.later(
              () => delete arg.dataset.state,
              local.afterSeconds * 1000 + arg_2 * local_f06debfc_4,
            );
            local_6.undo(() => (arg.dataset.state = local));
          });
        break;
      }
      case "letters":
        fn_6500e07b(local, arg_2.labels[local.label], local_6);
        break;
      case "skip":
        fn_5ac25a8a(local.how, arg_2.skip, local_6);
        break;
      case "mirror":
        local_6.later(() => {
          let local = arg_2.parts.page.animate(
            [
              {
                transform: "none",
              },
              {
                transform: "scaleX(-1)",
              },
            ],
            {
              duration: local_70e2cb1e_3 ? 0 : 600,
              easing: "ease-in-out",
              fill: "both",
            },
          );
          local_6.keep(local);
          local_6.later(() => local.reverse(), local.seconds * 1000);
        }, local.afterSeconds * 1000);
        break;
      case "scroll":
        if (local_70e2cb1e_3) {
          break;
        }
        local_6.later(() => {
          let local = {
            translate: `0 ${-local_f06debfc_9}px`,
          };
          local_6.keep(
            arg_2.parts.site.animate(
              [
                {
                  translate: "0 0",
                },
                {
                  ...local,
                  offset: 0.3,
                },
                {
                  ...local,
                  offset: 0.7,
                },
                {
                  translate: "0 0",
                },
              ],
              {
                duration: 3200,
                easing: "ease-in-out",
              },
            ),
          );
        }, local.afterSeconds * 1000);
        break;
    }
  }
  if (local_7.length) {
    let local = 0;
    let local_2 = () => {
      local_7.forEach((arg) => arg.pause());
      clearTimeout(local);
      local = window.setTimeout(
        () => local_7.forEach((arg) => arg.play()),
        local_f06debfc,
      );
    };
    addEventListener("pointermove", local_2, {
      signal: local_2,
    });
    addEventListener("pointerdown", local_2, {
      signal: local_2,
    });
    local_2.addEventListener("abort", () => clearTimeout(local));
  }
  return {
    pick(arg) {
      let local = arg_2.answers[arg];
      if (local_9) {
        local_9 -= 1;
        local.toggleAttribute("data-picked", true);
        local_6.later(
          () => local.removeAttribute("data-picked"),
          local_f06debfc_5,
        );
        return false;
      }
      if (local_10) {
        local_10 -= 1;
        arg_2.load(arg_2.number - 1);
        return false;
      }
      if (Math.random() >= local_8) {
        return true;
      }
      let local_2 = [arg_2.answers[arg - 1], arg_2.answers[arg + 1]].filter(
        (arg) => arg !== undefined,
      );
      let local_3 = local_2[Math.floor(Math.random() * local_2.length)];
      let [local_4, local_5] = [arg_2.read(local), arg_2.read(local_3)];
      arg_2.write(local, local_5);
      arg_2.write(local_3, local_4);
      return true;
    },
    stop() {
      local.abort();
      local_3.forEach(clearTimeout);
      local_7.forEach((arg) => arg.cancel());
      local_5.forEach((arg) => arg.cancel());
      local_4.reverse().forEach((arg) => arg());
      arg_2.answers.forEach((arg) => arg.removeAttribute("data-picked"));
    },
  };
}
function fn_7a505614(arg, arg_2, arg_3) {
  let local = arg_2.parts.answers;
  let local_2 = 0;
  let local_3 = () => {
    if (performance.now() - local_2 < local_f06debfc_6) {
      return;
    }
    local_2 = performance.now();
    let local = local_f2e0b18a(local);
    let local_2 = local_ed960e1c(local);
    while (local_2.every((arg, arg_2) => arg === local[arg_2])) {
      local_2 = local_ed960e1c(local);
    }
    fn_1c916d33(local, local_2);
  };
  arg_3.every(local_3, arg * 1000);
  if (local_9bb387bd_2) {
    local.addEventListener("pointerenter", local_3, {
      signal: arg_3.signal,
    });
  }
  arg_3.undo(() => local.append(...arg_2.answers));
}
function fn_2ab8c8ee(arg, arg_2, arg_3, arg_4) {
  let local = arg;
  let local_2 = new Set();
  for (let local of arg_3.answers) {
    let local = (arg) => {
      if (!local || local_2.has(local)) {
        return;
      }
      local -= 1;
      local_2.add(local);
      arg_4.later(() => local_2.delete(local), local_f06debfc_8);
      if (local_70e2cb1e_3) {
        arg_4.keep(
          local.animate(
            [
              {
                opacity: 1,
              },
              {
                opacity: 0.15,
              },
              {
                opacity: 1,
              },
            ],
            {
              duration: local_f06debfc_8,
            },
          ),
        );
        return;
      }
      let local = local.getBoundingClientRect();
      let [local_2, local_3] = [
        local.left + local.width / 2 - arg.clientX,
        local.top + local.height / 2 - arg.clientY,
      ];
      let local_4 = Math.hypot(local_2, local_3) || 1;
      local.style.translate = `${(local_2 / local_4) * arg_2}px ${(local_3 / local_4) * arg_2}px`;
      arg_4.later(() => (local.style.translate = ""), local_f06debfc_8);
    };
    local.addEventListener(
      local_9bb387bd_2 ? "pointerenter" : "pointerdown",
      local,
      {
        signal: arg_4.signal,
      },
    );
    local.addEventListener(
      "click",
      (arg) => local_2.has(local) && arg.stopImmediatePropagation(),
      {
        capture: true,
        signal: arg_4.signal,
      },
    );
    arg_4.undo(() => (local.style.translate = ""));
  }
}
const local_6d34dca2 = (arg, arg_2) => ({
  figure: arg,
  oddities: arg_2,
});
const local_06c887c4 = [
  local_6d34dca2(1),
  local_6d34dca2(2),
  local_6d34dca2(3),
  local_6d34dca2(4),
  local_6d34dca2(5),
  local_6d34dca2(6),
  local_6d34dca2(7, [
    {
      kind: "drift",
      part: "figure",
      move: "turn",
      amount: 0.4,
      seconds: 16,
    },
  ]),
  local_6d34dca2(8),
  local_6d34dca2(9, [
    {
      kind: "timer",
      afterSeconds: 4,
      steps: [-1, -1],
    },
  ]),
  local_6d34dca2(10, [
    {
      kind: "swap",
      chance: 0.3,
    },
    {
      kind: "letters",
      label: "choose",
      afterSeconds: 3,
      how: "misspell",
      count: 1,
    },
  ]),
  local_6d34dca2(11, [
    {
      kind: "drift",
      part: "answers",
      move: "blur",
      amount: 0.5,
      seconds: 7,
    },
    {
      kind: "letters",
      label: "skip",
      afterSeconds: 2,
      how: "misspell",
      count: 1,
    },
    {
      kind: "clock",
      afterSeconds: 4,
      texts: ["1 мин. 89 сек."],
    },
  ]),
  local_6d34dca2(12, [
    {
      kind: "reword",
      at: 3,
      to: {
        from: 12,
        answer: 1,
      },
    },
    {
      kind: "dodge",
      times: 1,
      distance: 70,
    },
    {
      kind: "letters",
      label: "choose",
      afterSeconds: 2,
      how: "misspell",
      count: 2,
    },
  ]),
  local_6d34dca2(13, [
    {
      kind: "number",
      afterSeconds: 5,
      shows: [12],
    },
    {
      kind: "shuffle",
      everySeconds: 7,
    },
    {
      kind: "drift",
      part: "page",
      move: "breathe",
      amount: 0.012,
      seconds: 5,
    },
  ]),
  local_6d34dca2(14, [
    {
      kind: "swap",
      chance: 0.35,
    },
    {
      kind: "drift",
      part: "figure",
      move: "sway",
      amount: 2,
      seconds: 9,
    },
    {
      kind: "cells",
      afterSeconds: 4,
      everySeconds: 6,
    },
    {
      kind: "letters",
      label: "question",
      afterSeconds: 3,
      how: "misspell",
      count: 1,
    },
  ]),
  local_6d34dca2(15, [
    {
      kind: "timer",
      afterSeconds: 3,
      steps: [4],
    },
    {
      kind: "skip",
      how: "run",
    },
    {
      kind: "letters",
      label: "clock",
      afterSeconds: 2,
      how: "misspell",
      count: 2,
    },
    {
      kind: "marks",
      afterSeconds: 5,
      count: 3,
    },
  ]),
  local_6d34dca2(16, [
    {
      kind: "reword",
      at: 0,
      to: {
        from: 16,
        answer: 5,
      },
    },
    {
      kind: "unpick",
    },
    {
      kind: "drift",
      part: "page",
      move: "turn",
      amount: 0.5,
      seconds: 12,
    },
    {
      kind: "letters",
      label: "choose",
      afterSeconds: 3,
      how: "fall",
      count: 4,
    },
  ]),
  local_6d34dca2(17, [
    {
      kind: "drift",
      part: "all",
      move: "turn",
      amount: -0.6,
      seconds: 14,
    },
    {
      kind: "swap",
      chance: 0.4,
    },
    {
      kind: "cells",
      afterSeconds: 2,
      everySeconds: 4,
    },
    {
      kind: "skip",
      how: "shrink",
    },
    {
      kind: "clock",
      afterSeconds: 3,
      texts: ["0 мин. 0 сек.", "89:89"],
    },
  ]),
  local_6d34dca2(18, [
    {
      kind: "number",
      afterSeconds: 4,
      shows: [17, 16],
    },
    {
      kind: "drift",
      part: "figure",
      move: "blur",
      amount: 0.7,
      seconds: 6,
    },
    {
      kind: "dodge",
      times: 2,
      distance: 90,
    },
    {
      kind: "letters",
      label: "choose",
      afterSeconds: 1,
      how: "misspell",
      count: 4,
    },
    {
      kind: "scroll",
      afterSeconds: 6,
    },
  ]),
  local_6d34dca2(19, [
    {
      kind: "swap",
      chance: 0.45,
    },
    {
      kind: "shuffle",
      everySeconds: 4,
    },
    {
      kind: "letters",
      label: "clock",
      afterSeconds: 3,
      how: "89",
    },
    {
      kind: "marks",
      afterSeconds: 4,
      count: 6,
    },
    {
      kind: "drift",
      part: "site",
      move: "invert",
      amount: 0.15,
      seconds: 10,
    },
  ]),
  local_6d34dca2(20, [
    {
      kind: "timer",
      afterSeconds: 3,
      steps: [-1, -1, -1],
    },
    {
      kind: "drift",
      part: "answers",
      move: "sway",
      amount: 2,
      seconds: 8,
    },
    {
      kind: "reload",
    },
    {
      kind: "drift",
      part: "page",
      move: "turn",
      amount: 1.2,
      seconds: 10,
    },
    {
      kind: "skip",
      how: "double",
    },
    {
      kind: "letters",
      label: "skip",
      afterSeconds: 2,
      how: "misspell",
      count: 3,
    },
  ]),
  local_6d34dca2(21, [
    {
      kind: "swap",
      chance: 0.5,
    },
    {
      kind: "mirror",
      afterSeconds: 3,
      seconds: 7,
    },
    {
      kind: "letters",
      label: "question",
      afterSeconds: 2,
      how: "fall",
      count: 3,
    },
    {
      kind: "clock",
      afterSeconds: 5,
      texts: ["21 ч. 3 сек.", "3 сек. 21 ч."],
    },
  ]),
  local_6d34dca2(22, [
    {
      kind: "reword",
      at: 2,
      to: {
        from: 22,
        answer: 6,
      },
    },
    {
      kind: "drift",
      part: "figure",
      move: "turn",
      amount: 0.8,
      seconds: 12,
    },
    {
      kind: "drift",
      part: "site",
      move: "invert",
      amount: 0.3,
      seconds: 12,
    },
    {
      kind: "skip",
      how: "run",
    },
    {
      kind: "letters",
      label: "choose",
      afterSeconds: 1,
      how: "misspell",
      count: 6,
    },
    {
      kind: "cells",
      afterSeconds: 3,
      everySeconds: 4,
    },
  ]),
  local_6d34dca2(23, [
    {
      kind: "number",
      afterSeconds: 3,
      shows: [22, 21, 20],
    },
    {
      kind: "swap",
      chance: 0.5,
    },
    {
      kind: "drift",
      part: "answers",
      move: "blur",
      amount: 0.6,
      seconds: 6,
    },
    {
      kind: "scroll",
      afterSeconds: 5,
    },
    {
      kind: "shuffle",
      everySeconds: 3,
    },
    {
      kind: "letters",
      label: "rights",
      afterSeconds: 2,
      how: "89",
    },
  ]),
  local_6d34dca2(24, [
    {
      kind: "reword",
      at: 3,
      to: {
        from: 24,
        answer: 2,
      },
    },
    {
      kind: "timer",
      afterSeconds: 2,
      steps: [7],
    },
    {
      kind: "drift",
      part: "figure",
      move: "sway",
      amount: 3,
      seconds: 8,
    },
    {
      kind: "drift",
      part: "page",
      move: "breathe",
      amount: 0.03,
      seconds: 4,
    },
    {
      kind: "letters",
      label: "choose",
      afterSeconds: 2,
      how: "fall",
      count: 8,
    },
    {
      kind: "unpick",
    },
    {
      kind: "marks",
      afterSeconds: 3,
      count: 10,
    },
  ]),
  local_6d34dca2(25, [
    {
      kind: "drift",
      part: "all",
      move: "turn",
      amount: 0.8,
      seconds: 12,
    },
    {
      kind: "number",
      afterSeconds: 4,
      shows: [89],
    },
    {
      kind: "dodge",
      times: 3,
      distance: 110,
    },
    {
      kind: "cells",
      afterSeconds: 2,
      everySeconds: 3,
    },
    {
      kind: "skip",
      how: "double",
    },
    {
      kind: "skip",
      how: "shrink",
    },
    {
      kind: "clock",
      afterSeconds: 3,
      texts: ["89 мин. 89 сек."],
    },
  ]),
  local_6d34dca2(26, [
    {
      kind: "reload",
    },
    {
      kind: "mirror",
      afterSeconds: 1,
      seconds: 9,
    },
    {
      kind: "swap",
      chance: 0.5,
    },
    {
      kind: "drift",
      part: "site",
      move: "invert",
      amount: 0.9,
      seconds: 9,
    },
    {
      kind: "letters",
      label: "question",
      afterSeconds: 2,
      how: "misspell",
      count: 4,
    },
  ]),
  local_6d34dca2(27, [
    {
      kind: "drift",
      part: "all",
      move: "blur",
      amount: 0.8,
      seconds: 6,
    },
    {
      kind: "number",
      afterSeconds: 3,
      shows: [26, 25, 24],
    },
    {
      kind: "reload",
    },
    {
      kind: "letters",
      label: "choose",
      afterSeconds: 2,
      how: "89",
    },
    {
      kind: "scroll",
      afterSeconds: 7,
    },
    {
      kind: "dodge",
      times: 3,
      distance: 110,
    },
    {
      kind: "skip",
      how: "run",
    },
  ]),
  local_6d34dca2(28, [
    {
      kind: "timer",
      afterSeconds: 3,
      steps: [89],
    },
    {
      kind: "number",
      afterSeconds: 2,
      shows: [89],
    },
    {
      kind: "letters",
      label: "question",
      afterSeconds: 1,
      how: "89",
    },
    {
      kind: "letters",
      label: "choose",
      afterSeconds: 2,
      how: "89",
    },
    {
      kind: "letters",
      label: "clock",
      afterSeconds: 3,
      how: "89",
    },
    {
      kind: "cells",
      afterSeconds: 1,
      everySeconds: 2,
    },
    {
      kind: "marks",
      afterSeconds: 2,
      count: 27,
    },
    {
      kind: "clock",
      afterSeconds: 4,
      texts: ["89:89", "89:89", "89:89"],
    },
  ]),
  local_6d34dca2(29, [
    {
      kind: "swap",
      chance: 0.7,
    },
    {
      kind: "drift",
      part: "figure",
      move: "sway",
      amount: 3,
      seconds: 7,
    },
    {
      kind: "dodge",
      times: 4,
      distance: 130,
    },
    {
      kind: "shuffle",
      everySeconds: 2.5,
    },
    {
      kind: "skip",
      how: "run",
    },
    {
      kind: "letters",
      label: "skip",
      afterSeconds: 1,
      how: "fall",
      count: 10,
    },
    {
      kind: "drift",
      part: "page",
      move: "turn",
      amount: -2,
      seconds: 8,
    },
    {
      kind: "drift",
      part: "site",
      move: "invert",
      amount: 1,
      seconds: 8,
    },
  ]),
  local_6d34dca2(30, [
    {
      kind: "drift",
      part: "all",
      move: "turn",
      amount: 1,
      seconds: 10,
    },
    {
      kind: "drift",
      part: "answers",
      move: "sway",
      amount: 3,
      seconds: 7,
    },
    {
      kind: "drift",
      part: "page",
      move: "breathe",
      amount: 0.04,
      seconds: 3,
    },
    {
      kind: "drift",
      part: "site",
      move: "invert",
      amount: 1,
      seconds: 12,
    },
    {
      kind: "swap",
      chance: 0.6,
    },
    {
      kind: "number",
      afterSeconds: 3,
      shows: [29, 28, 89],
    },
    {
      kind: "reword",
      at: 4,
      to: {
        from: 30,
        answer: 1,
      },
    },
    {
      kind: "mirror",
      afterSeconds: 6,
      seconds: 5,
    },
    {
      kind: "cells",
      afterSeconds: 1,
      everySeconds: 2,
    },
    {
      kind: "unpick",
    },
    {
      kind: "reload",
    },
    {
      kind: "skip",
      how: "double",
    },
    {
      kind: "letters",
      label: "choose",
      afterSeconds: 1,
      how: "89",
    },
    {
      kind: "letters",
      label: "clock",
      afterSeconds: 2,
      how: "fall",
      count: 12,
    },
    {
      kind: "letters",
      label: "rights",
      afterSeconds: 1,
      how: "misspell",
      count: 8,
    },
    {
      kind: "marks",
      afterSeconds: 2,
      count: 29,
    },
  ]),
];
const local_0ae04fa3 = [
  "0-9",
  "10",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "20",
  "21",
  "22-25",
  "26-30",
  "31-35",
  "35-40",
  "41-45",
  "46-50",
  "51-55",
  "56-60",
  "61-70",
  "71-88",
  "89",
  "90+",
];
const local_6353acee = (arg) => {
  if (arg === 88) {
    return 87;
  }
  return 88;
};
const local_e9ee5d41 = {
  question: "Вопрос",
  choose: "Выберите правильный ответ:",
  skip: "Пропустить вопрос",
  clock: "Время с момента начала теста:",
  seconds: (arg) => {
    if (arg < 60) {
      return `${arg} сек.`;
    }
    return `${Math.floor(arg / 60)} мин. ${arg % 60} сек.`;
  },
  menu: ["Главная", "Условия использования", "Контакты"],
  rights: "© 2010 - 2026 Все права защищены",
  finished: "Вы успешно завершили тест!",
  toResult:
    "Чтобы получить Ваш результат, пожалуйста, выполните следующие действия:",
  age: "Укажите свой возраст:",
  noAge: "- - -",
  getResult: "Получить результат",
  brand: "IQ Test",
  result: "Ваш IQ результат:",
  meaning: "Значение уровня IQ",
  meaningText: [
    "Вероятно, не стоит обращать слишком много внимания на IQ результат. Многие психологи и ученые считают, что IQ показатель не совершен сам по себе, и не является объективным показателем интеллектуального развития человека и гарантией успеха в жизни.",
    "В начале 20-го века два человека не были допущены к большому психологическому исследованию из-за их низкого IQ результата. Их зовут Луис Альварес и Уильям Шокли, и несколько лет спустя, они получили Нобелевскую премию по физике.",
    "Профессор Чарльз Эдвард Спи́рмен, создатель двухфакторной теории интеллекта написал:",
    "«Каждый нормальный мужчина, женщина и ребенок, может быть гением в чем-то, так же как и идиотом в чем-то.»",
  ],
  again: "Пройти ещё раз",
};
const local_e2c9a182 = "/events/bratishkin-iq/site/q";
const local_f06debfc_10 = 110;
const local_1d404aae = [
  [3, 0],
  [3, 1],
  [3, 2],
  [0, 3],
  [1, 3],
  [2, 3],
].map(
  ([arg, arg_2]) =>
    `${-arg * local_f06debfc_10}px ${-arg_2 * local_f06debfc_10}px`,
);
const local_16d23e19 = (arg) =>
  local_1d404aae.map((arg, arg_2) => ({
    from: arg,
    answer: arg_2 + 1,
  }));
const local_f06debfc_11 = 380;
const local_f06debfc_12 = 8;
const local_f06debfc_13 = 28;
const local_f06debfc_14 = 1300;
const local_f06debfc_15 = 1500;
const local_70e2cb1e_4 = matchMedia("(prefers-reduced-motion: reduce)").matches;
function fn_9d601827(arg, arg_2, arg_3) {
  let local = document.createElement(arg);
  local.className = arg_2;
  if (arg_3) {
    local.textContent = arg_3;
  }
  return local;
}
function fn_c424670f(arg, arg_2, arg_3) {
  let local = fn_9d601827("button", arg, arg_2);
  local.type = "button";
  local.addEventListener("click", arg_3);
  return local;
}
function fn_fda26f3f(arg) {
  let local = fn_12887dfc("bratishkin-iq", {});
  let local_2 = new Map();
  let local_3 = {
    steps: [],
    texts: [],
  };
  let local_4 = 0;
  let local_5 = 0;
  let local_6 = false;
  let local_7 = false;
  let local_8;
  let local_9 = local_06c887c4.map((arg, arg_2) =>
    fn_9d601827("span", "ne-iq-mark", String(arg_2 + 1)),
  );
  let local_10 = fn_9d601827("div", "ne-iq-marks");
  local_10.append(...local_9);
  let local_11 = fn_9d601827("span", "ne-iq-time");
  let local_12 = fn_9d601827("span", "", local_e9ee5d41.clock);
  let local_13 = fn_9d601827("div", "ne-iq-clock");
  local_13.append(local_12, document.createElement("br"), local_11);
  let local_14 = fn_9d601827("span", "ne-iq-count");
  let local_15 = fn_9d601827("span", "", local_e9ee5d41.question);
  let local_16 = fn_9d601827("div", "ne-iq-number");
  local_16.append(
    local_15,
    "./entry.js",
    local_14,
    " / ",
    fn_9d601827("span", "ne-iq-count", String(local_06c887c4.length)),
  );
  let local_17 = Array.from(
    {
      length: 9,
    },
    (arg, arg_2) => {
      let local = fn_9d601827("span", "");
      local.style.backgroundPosition = `${-(arg_2 % 3) * local_f06debfc_10}px ${-Math.floor(arg_2 / 3) * local_f06debfc_10}px`;
      return local;
    },
  );
  let local_18 = fn_9d601827("div", "ne-iq-figure");
  local_18.append(...local_17);
  let local_19 = fn_9d601827("div", "ne-iq-answers");
  let local_20 = Array.from(
    {
      length: 6,
    },
    (arg, arg_2) => fn_c424670f("ne-iq-answer", "", () => fn_3(arg_2)),
  );
  local_19.append(...local_20);
  let local_21 = fn_9d601827("div", "ne-iq-side");
  let local_22 = fn_9d601827("span", "ne-iq-choose", local_e9ee5d41.choose);
  let local_23 = fn_c424670f("ne-iq-button", local_e9ee5d41.skip, () =>
    fn_2("skipped"),
  );
  local_21.append(local_22, local_19, local_23);
  let local_24 = fn_9d601827("div", "ne-iq-task");
  local_24.append(local_18, local_21);
  let local_25 = fn_9d601827("div", "ne-iq-questions");
  local_25.append(local_16, local_24);
  let local_26 = fn_9d601827("select", "ne-iq-age");
  local_26.append(
    ...[local_e9ee5d41.noAge, ...local_0ae04fa3].map((arg) =>
      fn_9d601827("option", "", arg),
    ),
  );
  let local_27 = fn_9d601827("label", "ne-iq-age-label", local_e9ee5d41.age);
  local_27.append(local_26);
  let local_28 = fn_9d601827("div", "ne-iq-finish");
  local_28.append(
    fn_9d601827("h1", "", local_e9ee5d41.finished),
    fn_9d601827("p", "", local_e9ee5d41.toResult),
    local_27,
    fn_c424670f("ne-iq-button", local_e9ee5d41.getResult, fn_4),
  );
  let local_29 = fn_9d601827("div", "ne-iq-inner");
  local_29.append(local_10, local_13, local_25, local_28);
  let local_30 = fn_9d601827("div", "ne-iq-foot");
  let local_31 = fn_9d601827("div", "ne-iq-menu");
  local_31.append(
    ...local_e9ee5d41.menu.flatMap((arg, arg_2) => {
      if (arg_2) {
        return [" | ", fn_9d601827("span", "", arg)];
      }
      return [fn_9d601827("span", "", arg)];
    }),
  );
  let local_32 = fn_9d601827("span", "", local_e9ee5d41.rights);
  local_30.append(local_31, local_32);
  let local_33 = fn_9d601827("div", "ne-iq-head");
  local_33.append(fn_9d601827("span", "ne-iq-logo"));
  let local_34 = fn_9d601827("div", "ne-iq-page");
  local_34.append(local_33, local_29, local_30);
  let local_35 = fn_9d601827("div", "ne-iq-site");
  local_35.append(local_34);
  let local_36 = fn_9d601827("div", "ne-iq-result");
  let local_37 = fn_9d601827("div", "ne-iq");
  local_37.append(local_35, local_36);
  let local_38 = (arg, arg_2) => {
    arg.style.backgroundImage = `url(${local_e2c9a182}/${arg_2.from}.webp)`;
    arg.style.backgroundPosition = local_1d404aae[arg_2.answer - 1];
    local_2.set(arg, arg_2);
  };
  let local_39 = (arg) => {
    local_17.forEach(
      (arg) =>
        (arg.style.backgroundImage = `url(${local_e2c9a182}/${arg}.webp)`),
    );
    local_16d23e19(arg).forEach((arg, arg_2) => local_38(local_20[arg_2], arg));
    local_40(arg);
  };
  let local_40 = (arg) => {
    local_14.textContent = String(arg);
    local_9.forEach((arg, arg_2) =>
      arg.toggleAttribute("data-current", arg_2 === arg - 1),
    );
  };
  let local_41 = () => (local_11.textContent = local_e9ee5d41.seconds(local_5));
  local_41();
  setInterval(() => {
    if (local_37.dataset.screen !== "question") {
      return;
    }
    local_5 = Math.max(0, local_5 + (local_3.steps.shift() ?? 1));
    let local = local_3.texts.shift();
    if (local) {
      local_11.textContent = local;
    } else {
      local_41();
    }
  }, 1000);
  function fn() {
    let local = local_06c887c4[local_4];
    local_37.dataset.screen = "question";
    local_39(local.figure);
    arg(`${local_e9ee5d41.question} ${local_4 + 1} / ${local_06c887c4.length}`);
    local_8 = fn_207ecd3a(local.oddities ?? [], {
      parts: {
        figure: local_18,
        answers: local_19,
        all: local_25,
        page: local_34,
        site: local_35,
      },
      answers: local_20,
      cells: local_17,
      skip: local_23,
      labels: {
        question: local_15,
        choose: local_22,
        skip: local_23,
        clock: local_12,
        rights: local_32,
      },
      marks: local_9,
      write: local_38,
      read: (arg) => local_2.get(arg),
      showNumber: local_40,
      load(arg) {
        local_37.toggleAttribute("data-loading", true);
        setTimeout(() => {
          local_37.removeAttribute("data-loading");
          local_39(arg);
        }, local_f06debfc_11);
      },
      number: local_4 + 1,
      clock: local_3,
    });
  }
  function fn_2(arg) {
    if (local_6) {
      return;
    }
    local_6 = true;
    local_9[local_4].dataset.state = arg;
    setTimeout(() => {
      local_6 = false;
      local_8?.stop();
      local_4 += 1;
      if (local_4 < local_06c887c4.length) {
        fn();
      } else {
        local_9.forEach((arg) => arg.removeAttribute("data-current"));
        local_37.dataset.screen = "finish";
      }
    }, local_f06debfc_11);
  }
  function fn_3(arg) {
    if (local_6 || local_8?.pick(arg) === false) {
      return;
    }
    if (!local_7) {
      fn_31ee8fe6();
    }
    local_7 = true;
    fn_2("answered");
  }
  function fn_4() {
    let local = local_6353acee(local.value.last);
    local.value = {
      last: local,
    };
    local.save();
    arg(String(local));
    let local_2 = fn_9d601827("span", "ne-iq-points");
    let local_3 = fn_9d601827("h1", "", `${local_e9ee5d41.result} `);
    local_3.append(local_2);
    let local_4 = fn_9d601827("div", "ne-iq-meaning");
    local_4.append(
      fn_9d601827("h3", "", local_e9ee5d41.meaning),
      ...local_e9ee5d41.meaningText.map((arg) => fn_9d601827("p", "", arg)),
    );
    let local_5 = fn_9d601827("div", "ne-iq-after");
    local_5.append(
      local_4,
      fn_c424670f("ne-iq-pill", local_e9ee5d41.again, fn_5),
    );
    local_36.replaceChildren(
      fn_9d601827("div", "ne-iq-navbar", local_e9ee5d41.brand),
      local_3,
      local_5,
    );
    local_37.dataset.screen = "result";
    let local_6 = () => local_5.setAttribute("data-shown", "");
    let local_7 = (arg) => {
      local_2.textContent = String(arg);
      let local = local - arg;
      if (!local) {
        setTimeout(local_6, local_f06debfc_15);
      } else {
        setTimeout(
          () => local_7(arg + 1),
          local > local_f06debfc_12
            ? local_f06debfc_13
            : local_f06debfc_14 / 1.3 ** (local - 1),
        );
      }
    };
    if (local_70e2cb1e_4) {
      local_2.textContent = String(local);
      local_6();
    } else {
      local_7(0);
    }
  }
  function fn_5() {
    local_4 = 0;
    local_5 = 0;
    local_3.steps.length = 0;
    local_3.texts.length = 0;
    local_26.selectedIndex = 0;
    local_41();
    local_9.forEach((arg) => delete arg.dataset.state);
    fn();
  }
  fn();
  return local_37;
}
const local_f06debfc_16 = 1400;
const local_ba6b33e7 = "Тест на IQ";
function fn_5a9eab5c() {
  let local = document.createElement("button");
  local.type = "button";
  local.className = "ne-iq-chip";
  local.hidden = true;
  let local_2 = fn_fda26f3f(
    (arg) => (local.textContent = `${local_ba6b33e7} · ${arg}`),
  );
  let local_3;
  let local_4 = () => {
    if (local_3) {
      return;
    }
    local.hidden = true;
    local_3 = fn_452a37f5({
      label: local_ba6b33e7,
      heading: false,
      content: local_2,
      onClose: () => {
        local_3 = undefined;
        local.hidden = false;
      },
    });
    local_3.element.classList.add("ne-iq-dialog");
  };
  local.addEventListener("click", local_4);
  document.body.append(local);
  local_4();
}
const local_e67e0d80 = () => setTimeout(fn_5a9eab5c, local_f06debfc_16);
if (document.readyState === "complete") {
  local_e67e0d80();
} else {
  addEventListener("load", local_e67e0d80, {
    once: true,
  });
}
