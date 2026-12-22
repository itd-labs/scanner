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
const local_ae429ceb = "./assets/anar.webp";
const local_20c404c9 = "./assets/5opka.webp";
function fn_eb37bf91(arg) {
  let local = document.createElement("span");
  local.className = arg;
  let local_2 = "";
  return {
    element: local,
    set: (arg) => {
      let local = arg.toLocaleString("ru-RU");
      local.setAttribute("aria-label", local);
      if (local.length !== local_2.length) {
        local.replaceChildren(
          ...[...local].map((arg) => {
            if (!/\d/.test(arg)) {
              let local = document.createElement("span");
              local.className = "ne-odo-gap";
              local.setAttribute("aria-hidden", "true");
              return local;
            }
            let local = document.createElement("span");
            local.className = "ne-odo-digit";
            local.setAttribute("aria-hidden", "true");
            let local_2 = document.createElement("span");
            local_2.className = "ne-odo-reel";
            local_2.textContent = "0123456789";
            local.append(local_2);
            return local;
          }),
        );
        local.getBoundingClientRect();
      }
      let local_2 = local.querySelectorAll(".ne-odo-reel");
      let local_3 = 0;
      for (let local of local) {
        if (/\d/.test(local)) {
          local_2[local_3++].style.transform =
            `translateY(${-Number(local)}em)`;
        }
      }
      local_2 = local;
    },
  };
}
const local_df31f82e = "/_ne/api/polls/pyaterka";
const local_f06debfc = 1500;
const local_f06debfc_2 = 650;
const local_f06debfc_3 = 800;
const local_23ee9cfd = {
  anar: ["anar"],
  "5opka": ["anar", "5opka"],
};
const local_78605686 = [
  {
    id: "anar",
    name: "Анар Абдуллаев",
    handle: "anarabdullaev",
    photo: local_ae429ceb,
  },
  {
    id: "5opka",
    name: "Пятёрка",
    handle: "5opka",
    photo: local_20c404c9,
  },
];
const local_4dd18785 = {
  title: "Выбери слей кинга",
  vote: "Выбрать",
  yourVote: "Ваш голос",
  closed: "Уже голосовали",
  votes: (arg) => {
    if (arg % 10 === 1 && arg % 100 !== 11) {
      return "голос";
    }
    if (arg % 10 >= 2 && arg % 10 <= 4 && (arg % 100 < 12 || arg % 100 > 14)) {
      return "голоса";
    }
    return "голосов";
  },
  votedEarlier: "Вы уже голосовали, второй раз нельзя",
  reopen: "Голосование",
};
const local_311d2632 =
  '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>';
const local_2f905194 =
  '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><g fill="currentColor"><path d="m12.207 8 7.207 7.207L18 16.621l-5.793-5.793-5.793 5.793L5 15.207 12.207 8Z"/></g></svg>';
const local_bb3bfa9e = fn_12887dfc("pyaterka-vote", {});
let local_d3533081 = {
  counts: {
    anar: 0,
    "5opka": 0,
    ...local_bb3bfa9e.value.counts,
  },
  voted: Boolean(local_bb3bfa9e.value.choice),
};
const local_a1e12a9e = new Set();
const local_70e2cb1e = matchMedia("(prefers-reduced-motion: reduce)").matches;
const local_89f43653 = () => local_a1e12a9e.forEach((arg) => arg());
function fn_eae2589c(arg) {
  let local = arg;
  local_d3533081 = {
    counts: {
      anar: local.counts?.anar ?? 0,
      "5opka": local.counts?.["5opka"] ?? 0,
    },
    voted: Boolean(local.voted) || local_d3533081.voted,
  };
  local_89f43653();
}
async function fn_70f797d8() {
  try {
    let local = await fetch(local_df31f82e, {
      headers: {
        Accept: "application/json",
      },
    });
    if (local.ok) {
      fn_eae2589c(await local.json());
    }
  } catch {}
}
async function fn_75687b5c(arg) {
  let local = local_23ee9cfd[arg];
  for (let local of local) {
    local_d3533081.counts[local] += 1;
  }
  local_d3533081.voted = true;
  local_bb3bfa9e.value = {
    choice: arg,
    counts: {
      ...local_d3533081.counts,
    },
  };
  local_bb3bfa9e.save();
  local_89f43653();
  try {
    let local = await fetch(local_df31f82e, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        options: local,
      }),
    });
    if (local.ok || local.status === 409) {
      fn_eae2589c(await local.json());
    }
  } catch {}
}
function fn_9d601827(arg, arg_2, arg_3) {
  let local = document.createElement(arg);
  local.className = arg_2;
  if (arg_3) {
    local.textContent = arg_3;
  }
  return local;
}
function fn_6f5d51c4() {
  let local = fn_9d601827("div", "ne-pv");
  let local_2 = fn_9d601827("div", "ne-pv-layer");
  let local_3 = {
    anar: 0,
    "5opka": 0,
  };
  let local_4 = fn_9d601827("div", "ne-pv-arena");
  let local_5 = local_78605686.map((arg) => {
    let local = fn_9d601827("section", "ne-pv-card");
    local.dataset.side = arg.id;
    let local_2 = fn_9d601827("div", "ne-pv-portrait");
    let local_3 = fn_9d601827("img", "ne-pv-photo");
    local_3.src = arg.photo;
    local_3.alt = arg.name;
    local_3.width = 560;
    local_3.height = 560;
    local_2.append(local_3);
    let local_4 = fn_9d601827("h3", "ne-pv-name", arg.name);
    let local_5 = fn_9d601827("p", "ne-pv-handle", arg.handle);
    let local_6 = fn_eb37bf91("ne-pv-count");
    let local_7 = fn_9d601827("span", "ne-pv-word");
    let local_8 = fn_9d601827("p", "ne-pv-score");
    local_8.append(local_6.element, local_7);
    let local_9 = fn_9d601827("button", "ne-pv-vote");
    local_9.type = "button";
    local_9.addEventListener("click", () => {
      if (local_d3533081.voted) {
        return;
      }
      let local = local_23ee9cfd[arg.id];
      if (!local_70e2cb1e) {
        for (let local of local) {
          local_3[local] -= 1;
        }
        if (!local.includes(arg.id)) {
          local_3[arg.id] += 1;
        }
      }
      fn_75687b5c(arg.id);
      fn_31ee8fe6();
      if (!local_70e2cb1e) {
        local_12(arg.id, local);
      }
    });
    local.append(local_2, local_4, local_5, local_8, local_9);
    return {
      side: arg,
      card: local,
      odometer: local_6,
      word: local_7,
      button: local_9,
    };
  });
  let local_6 = fn_9d601827("span", "ne-pv-versus", "VS");
  local_4.append(local_5[0].card, local_6, local_5[1].card);
  let local_7 = fn_9d601827("div", "ne-pv-bar");
  let local_8 = fn_9d601827("span", "ne-pv-share");
  local_8.dataset.side = "anar";
  let local_9 = fn_9d601827("span", "ne-pv-share");
  local_9.dataset.side = "5opka";
  let local_10 = fn_9d601827("div", "ne-pv-track");
  local_10.append(fn_9d601827("span", "ne-pv-fill"));
  local_7.append(local_8, local_10, local_9);
  let local_11 = fn_9d601827("p", "ne-pv-note");
  local_11.setAttribute("role", "status");
  local.append(local_4, local_7, local_11, local_2);
  let local_12 = (arg, arg_2) => {
    let local = local_5.find((arg) => arg.side.id === arg);
    setTimeout(() => {
      if (!local.isConnected) {
        return;
      }
      if (local_3[arg] > 0) {
        local_3[arg] -= 1;
      }
      local_13();
      for (let local of arg_2) {
        let local = local_5.find((arg) => arg.side.id === local);
        let local_2 = local_2.getBoundingClientRect();
        let local_3 = local.odometer.element.getBoundingClientRect();
        let local_4 = local.odometer.element.getBoundingClientRect();
        let local_5 = fn_9d601827("span", "ne-pv-chip", "+1");
        local_5.dataset.side = arg;
        local_2.append(local_5);
        let local_6 = local_3.right - local_2.left;
        let local_7 = local_3.top - local_2.top;
        let local_8 = local_4.left + local_4.width / 2 - local_2.left;
        let local_9 = local_4.top + local_4.height / 2 - local_2.top;
        local_5
          .animate(
            [
              {
                transform: `translate(${local_6}px, ${local_7}px) translate(-50%, -50%) scale(0.8)`,
                opacity: 0,
                easing: "ease-out",
              },
              {
                transform: `translate(${local_6}px, ${local_7 - 18}px) translate(-50%, -50%) scale(1)`,
                opacity: 1,
                offset: 0.18,
                easing: "ease-out",
              },
              {
                transform: `translate(${(local_6 + local_8) / 2}px, ${Math.min(local_7, local_9) - 90}px) translate(-50%, -50%) rotate(-8deg)`,
                offset: 0.6,
                easing: "ease-in",
              },
              {
                transform: `translate(${local_8}px, ${local_9}px) translate(-50%, -50%) scale(0.7)`,
                opacity: 1,
              },
            ],
            {
              fill: "both",
              duration: local_f06debfc_3,
              easing: "cubic-bezier(0.45, 0, 0.3, 1)",
            },
          )
          .finished.then(
            () => {
              local_5.remove();
              local_3[local] = 0;
              local_13();
              local.odometer.element.animate(
                [
                  {
                    transform: "scale(1.06)",
                  },
                  {
                    transform: "none",
                  },
                ],
                {
                  duration: 240,
                  easing: "ease-out",
                },
              );
            },
            () => local_5.remove(),
          );
      }
    }, local_f06debfc_2);
  };
  let local_13 = () => {
    let local = {
      anar: local_d3533081.counts.anar + local_3.anar,
      "5opka": local_d3533081.counts["5opka"] + local_3["5opka"],
    };
    let local_2 = local.anar + local["5opka"];
    let local_3 = local_2 ? local.anar / local_2 : 0.5;
    local.style.setProperty("--ne-pv-split", String(local_3));
    local_8.textContent = `${Math.round(local_3 * 100)}%`;
    local_9.textContent = `${100 - Math.round(local_3 * 100)}%`;
    let local_4 = local_bb3bfa9e.value.choice;
    local.toggleAttribute("data-voted", local_d3533081.voted);
    for (let {
      side: local,
      odometer: local_2,
      word: local_3,
      button: local_4,
      card: local_5,
    } of local_5) {
      local_2.set(local[local.id]);
      local_3.textContent = local_4dd18785.votes(local[local.id]);
      let local = local_4 === local.id;
      local_5.toggleAttribute("data-chosen", local);
      local_4.disabled = false;
      local_4.setAttribute("aria-disabled", String(local_d3533081.voted));
      local_4.innerHTML = local
        ? `${local_311d2632}<span>${local_4dd18785.yourVote}</span>`
        : `<span>${local_d3533081.voted ? local_4dd18785.closed : local_4dd18785.vote}</span>`;
    }
    local_11.textContent =
      local_d3533081.voted && !local_4 ? local_4dd18785.votedEarlier : "";
  };
  local_a1e12a9e.add(local_13);
  local_13();
  return {
    root: local,
    dispose: () => local_a1e12a9e.delete(local_13),
  };
}
function fn_6ab5a2d6(arg) {
  let local = fn_9d601827("button", "ne-pv-reopen");
  local.type = "button";
  local.hidden = true;
  let local_2 = fn_9d601827("span", "ne-pv-faces");
  for (let local of local_78605686) {
    let local = fn_9d601827("img", "ne-pv-face");
    local.src = local.photo;
    local.alt = "";
    local_2.append(local);
  }
  let local_3 = fn_9d601827("span", "ne-pv-reopen-text");
  let local_4 = fn_9d601827("span", "ne-pv-reopen-icon");
  local_4.innerHTML = local_2f905194;
  local.append(local_2, local_3, local_4);
  let local_5 = () => {
    local_3.textContent = `${local_4dd18785.reopen} · ${local_d3533081.counts.anar.toLocaleString("ru-RU")} : ${local_d3533081.counts["5opka"].toLocaleString("ru-RU")}`;
  };
  local_a1e12a9e.add(local_5);
  local_5();
  local.addEventListener("click", arg);
  document.body.append(local);
  return local;
}
function fn_b98ed60d() {
  let local;
  let local_2 = fn_6ab5a2d6(() => fn());
  function fn() {
    if (local) {
      return;
    }
    local_2.hidden = true;
    let local = fn_6f5d51c4();
    local = fn_452a37f5({
      label: local_4dd18785.title,
      content: local.root,
      size: "wide",
      onClose: () => {
        local.dispose();
        local = undefined;
        local_2.hidden = false;
      },
    });
    local.element.classList.add("ne-pv-dialog");
    fn_70f797d8();
  }
  fn_70f797d8();
  setTimeout(fn, local_f06debfc);
}
fn_b98ed60d();
