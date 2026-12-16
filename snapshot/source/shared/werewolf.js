import {
  symbol_029 as imported,
  symbol_033 as imported_2,
  symbol_031 as imported_3,
  symbol_002 as imported_4,
  symbol_035 as imported_5,
  b as imported_6,
  symbol_020 as imported_7,
  symbol_001 as imported_8,
  symbol_039 as imported_9,
} from "./anniversary-app.js";
import {
  symbol_008 as imported_10,
  symbol_022 as imported_11,
  symbol_005 as imported_12,
  symbol_009 as imported_13,
  symbol_010 as imported_14,
} from "./contracts.js";
const local_81357f4d = "yr26_d8A634H-";
const local_557c9919 = "yr26_rKQSKJwL";
const local_d442814f = "yr26_U-esBIN5";
const local_ff3b0a83 = "yr26_bpyPt6cV";
const local_eee9f8e4 = "yr26_72hBRENd";
const local_4205785e = "yr26_WD5aA5zP";
const local_c11ec6f5 = "yr26_cwU-Hgwm";
const local_4cc508c8 = "yr26_GZMDS8x6";
const local_091ca963 = "yr26_HhrLVRIP";
const local_b163bf44 = "yr26_pffjLg-R";
const local_6934e7c7 = "yr26_v2K3635w";
const local_215b3302 = "yr26_j77-CZXl";
const local_ad64acf7 = "yr26_h4ZbMvnL";
const local_4a29515e = "yr26_Bi-R3bP3";
const local_c8fa1f00 = "yr26_-wxfDdGz";
const local_e5421abe = {
  sky: local_81357f4d,
  back: local_557c9919,
  flight: local_d442814f,
  bat: local_ff3b0a83,
  hit: local_eee9f8e4,
  caught: local_4205785e,
  mini: local_c11ec6f5,
  shoo: local_4cc508c8,
  spark: local_091ca963,
  flip: local_b163bf44,
  burst: local_6934e7c7,
  hover: local_215b3302,
  eclipse: local_ad64acf7,
  flee: local_4a29515e,
  entry: local_c8fa1f00,
};
const local_1014925d = {
  skipErrorToast: true,
};
const local_d6c8dc0f = () => ({
  skipErrorToast: true,
  headers: {
    "Idempotency-Key": crypto.randomUUID(),
  },
});
const local_a62a908a = "/v1/halloween";
const symbol_011 = {
  feedState: (arg) =>
    imported.get(
      `${local_a62a908a}/feed-state?posts=${arg.map(encodeURIComponent).join(",")}`,
      local_1014925d,
    ),
  hold: (arg) =>
    imported.post(
      `${local_a62a908a}/possessions/${encodeURIComponent(arg)}/hold`,
      {},
      local_d6c8dc0f(),
    ),
  call: (arg) =>
    imported.post(
      `${local_a62a908a}/possessions/${encodeURIComponent(arg)}/call`,
      {},
      local_d6c8dc0f(),
    ),
  thanks: (arg) =>
    imported.post(
      `${local_a62a908a}/possessions/${encodeURIComponent(arg)}/thanks`,
      {},
      local_d6c8dc0f(),
    ),
  werewolf: (arg) =>
    imported.post(`${local_a62a908a}/werewolves`, arg, local_d6c8dc0f()),
  react: (arg) =>
    imported.post(
      `${local_a62a908a}/werewolves/${encodeURIComponent(arg)}/react`,
      {},
      local_d6c8dc0f(),
    ),
  me: () => imported.get(`${local_a62a908a}/me`, local_1014925d),
  settings: (arg) =>
    imported.put(
      `${local_a62a908a}/me/settings`,
      {
        sounds: arg,
        soundsAsked: true,
      },
      local_d6c8dc0f(),
    ),
  jar: () => imported.get(`${local_a62a908a}/jar`, local_1014925d),
  notices: () => imported.get(`${local_a62a908a}/notices`, local_1014925d),
  readNotices: (arg) =>
    imported.post(
      `${local_a62a908a}/notices/read`,
      {
        ids: arg,
      },
      local_d6c8dc0f(),
    ),
};
const local_144f72d5 = "yr26_tMC-avtE";
const local_1dfba6ef = "yr26_4Eisv0kC";
const symbol_019 = {
  moonlight: local_144f72d5,
  moon: local_1dfba6ef,
};
const local_b5c5adda = imported_2(() => ({
  list: [],
}));
let local_f06debfc = 0;
let local_0f018a95 = [];
const local_a1e12a9e = new Map();
function fn_849335dc(arg, arg_2) {
  local_a1e12a9e.set(arg, {
    left: arg_2,
    since: Date.now(),
    timer: setTimeout(() => symbol_007(arg), arg_2),
  });
}
function symbol_007(arg) {
  clearTimeout(local_a1e12a9e.get(arg)?.timer);
  local_a1e12a9e.delete(arg);
  local_0f018a95 = local_0f018a95.filter((arg) => arg.toast.id !== arg);
  local_b5c5adda.setState((arg) => ({
    list: arg.list.filter((arg) => arg.id !== arg),
  }));
  const local =
    local_b5c5adda.getState().list.length < 3 && local_0f018a95.shift();
  if (local) {
    fn_aabdc4e3(local.toast, local.ms);
  }
}
function fn_aabdc4e3(arg, arg_2) {
  local_b5c5adda.setState((arg) => ({
    list: [...arg.list, arg],
  }));
  const local = arg_2 ?? (arg.actions?.length ? 0 : 10000);
  if (local) {
    fn_849335dc(arg.id, local);
  }
}
export function fn_49210b05(arg, arg_2) {
  const local =
    arg.key &&
    [
      ...local_b5c5adda.getState().list,
      ...local_0f018a95.map((arg) => arg.toast),
    ].find((arg) => arg.key === arg.key);
  if (local) {
    return local.id;
  }
  const local_2 = {
    ...arg,
    id: ++local_f06debfc,
  };
  const local_3 = local_b5c5adda.getState().list;
  if (local_3.length >= 3) {
    const local = local_3[0];
    const local_2 = local_a1e12a9e.get(local.id)?.left;
    clearTimeout(local_a1e12a9e.get(local.id)?.timer);
    local_a1e12a9e.delete(local.id);
    local_b5c5adda.setState((arg) => ({
      list: arg.list.slice(1),
    }));
    if (local.actions?.length) {
      local_0f018a95.unshift({
        toast: local,
        ms: local_2,
      });
    }
  }
  fn_aabdc4e3(local_2, arg_2);
  return local_2.id;
}
const local_0bf0d85a = (arg, arg_2) => arg + Math.random() * (arg_2 - arg);
const local_aad9f759 = [
  "кыш!",
  "ай, за что",
  "я тут вообще-то летаю",
  "пи-пи-пи",
  "ладно-ладно, улетаю",
];
const symbol_005 = {
  title: "Поймал мышь)",
  sub: "В полнолуние они тут хозяйничают. Пугай сколько хочешь, конфет за это не дают",
};
const local_c9d6eee2 = (arg) => `${arg}px`;
const local_6858367c = (arg, arg_2 = 0, arg_3 = 0) => ({
  x: local_c9d6eee2(arg.x + arg_2),
  y: local_c9d6eee2(arg.y + arg_3),
});
const local_f3d38a36 = (arg) => () => {
  for (const local of arg) {
    local.remove();
  }
};
function fn_1b63108f(arg, arg_2, arg_3, arg_4, arg_5 = () => arg_2.remove()) {
  arg_2.setAttribute("class", arg_3);
  arg_2.setAttribute("aria-hidden", "true");
  for (const [local, local_2] of Object.entries(arg_4)) {
    arg_2.style.setProperty(`--${local}`, local_2);
  }
  arg_2.addEventListener("animationend", arg_5);
  arg.append(arg_2);
  return arg_2;
}
const local_0265a19c = [
  (arg) => {
    arg.classList.add(local_e5421abe.flip);
    return () => {};
  },
  (arg, arg_2) => {
    arg.classList.add(local_e5421abe.burst);
    const local = Math.random() < 0.5 ? 5 : 6;
    return local_f3d38a36(
      Array.from(
        {
          length: local,
        },
        (arg, arg_2) => {
          const local = (arg_2 / (local - 1) - 0.5) * 2.4;
          const local_2 = local_0bf0d85a(70, 110);
          return fn_1b63108f(
            arg_2.host,
            arg.cloneNode(true),
            `${local_e5421abe.bat} ${local_e5421abe.mini}`,
            {
              ...local_6858367c(arg_2),
              size: local_c9d6eee2(arg_2.size * 0.45),
              dx: local_c9d6eee2(Math.cos(local) * local_2 * arg_2.dir),
              dy: local_c9d6eee2(Math.sin(local) * local_2),
            },
          );
        },
      ),
    );
  },
  (arg, arg_2) => {
    arg.classList.add(local_e5421abe.hover);
    const local = document.createElement("span");
    local.textContent =
      local_aad9f759[Math.floor(Math.random() * local_aad9f759.length)];
    return local_f3d38a36([
      fn_1b63108f(
        arg_2.host,
        local,
        local_e5421abe.shoo,
        local_6858367c(arg_2, 0, -arg_2.size / 2),
      ),
    ]);
  },
  (arg, arg_2) => {
    arg.classList.add(local_e5421abe.hover);
    return local_f3d38a36(
      Array.from(
        {
          length: 6 + Math.floor(Math.random() * 3),
        },
        () =>
          fn_1b63108f(
            arg_2.host,
            document.createElement("i"),
            local_e5421abe.spark,
            {
              ...local_6858367c(arg_2, local_0bf0d85a(-0.4, 0.4) * arg_2.size),
              dx: local_c9d6eee2(local_0bf0d85a(-24, 24)),
              dy: local_c9d6eee2(local_0bf0d85a(50, 90)),
              delay: `${local_0bf0d85a(0, 0.3)}s`,
            },
          ),
      ),
    );
  },
  (arg, arg_2) => {
    const local = document
      .querySelector(`.${symbol_019.moon}`)
      ?.getBoundingClientRect();
    if (local) {
      arg.style.setProperty(
        "--mx",
        local_c9d6eee2(local.x + local.width / 2 - arg_2.x),
      );
      arg.style.setProperty(
        "--my",
        local_c9d6eee2(local.y + local.height / 2 - arg_2.y),
      );
    }
    arg.classList.add(local_e5421abe.eclipse);
    return () => {};
  },
];
let local_659fe3eb = Math.floor(Math.random() * local_0265a19c.length);
let local_9b12006c = false;
function fn_312352a3(arg, arg_2, arg_3, arg_4 = null) {
  const local = arg.getBoundingClientRect();
  const local_2 = {
    host: arg_4 ?? document.body,
    x: local.x + local.width / 2,
    y: local.y + local.height / 2,
    size: arg_2,
    dir: arg_3,
  };
  const local_3 = arg.cloneNode(true);
  arg.style.visibility = "hidden";
  local_3.removeAttribute("role");
  local_3.removeAttribute("aria-label");
  fn_1b63108f(
    local_2.host,
    local_3,
    `${local_e5421abe.bat} ${local_e5421abe.caught}`,
    {
      ...local_6858367c(local_2),
      dir: String(arg_3),
      flee: local_c9d6eee2(
        arg_3 > 0 ? innerWidth - local_2.x + 60 : -local_2.x - 60,
      ),
    },
    () => {
      if (!local_3.classList.contains(local_e5421abe.flee)) {
        local_3.classList.add(local_e5421abe.flee);
        return;
      }
      local_3.remove();
      local_4();
    },
  );
  local_659fe3eb =
    (local_659fe3eb +
      1 +
      Math.floor(Math.random() * (local_0265a19c.length - 1))) %
    local_0265a19c.length;
  const local_4 = local_0265a19c[local_659fe3eb](local_3, local_2);
  if (!(arg_4 || local_9b12006c)) {
    local_9b12006c = true;
    fn_49210b05({
      ...symbol_005,
      img: `${imported_10}/bat.webp`,
    });
  }
}
const symbol_002 = {
  route: "/event/halloween",
  framePath: "/public/events/halloween",
};
const local_0cc55e86 = {
  event: null,
  lastEvent: null,
  loaded: false,
  error: false,
  owner: null,
  serverOffsetMs: 0,
  revision: null,
};
const symbol_021 = imported_2(() => local_0cc55e86);
function symbol_013() {
  return Date.now() + symbol_021.getState().serverOffsetMs;
}
const local_7b3574aa =
  "M12 11 11 10Q9.5 8 8 8.5 7 6 5 6.5 4 4 1 3 6 2 10.5 5.5L11 3 12 4.5 13 3 13.5 5.5Q18 2 23 3 20 4 19 6.5 17 6 16 8.5 14.5 8 13 10Z";
const local_3d2a564a =
  "M12 11 11 9.5Q9 10.5 8 12.5 6.5 11.5 5 13 4 10.5 2 9 6 6 10.5 5.5L11 3 12 4.5 13 3 13.5 5.5Q18 6 22 9 20 10.5 19 13 17.5 11.5 16 12.5 15 10.5 13 9.5Z";
function fn_0f228b25(arg = false) {
  return {
    id: Date.now() + Math.random(),
    back: arg || Math.random() < 0.5,
    top: arg ? local_0bf0d85a(6, 12) : local_0bf0d85a(12, 50),
    rise: arg
      ? local_0bf0d85a(10, 25)
      : local_0bf0d85a(8, 20) * (Math.random() < 0.5 ? -1 : 1),
    time: local_0bf0d85a(3.5, 5),
    bats: Array.from(
      {
        length: Math.round(arg ? local_0bf0d85a(4, 6) : local_0bf0d85a(2, 4)),
      },
      (arg, arg_2) => ({
        size: arg ? local_0bf0d85a(38, 52) : local_0bf0d85a(24, 34),
        x: -arg_2 * local_0bf0d85a(34, 52),
        y: local_0bf0d85a(-18, 18),
        phase: -local_0bf0d85a(0, 0.8),
        flap: local_0bf0d85a(0.18, 0.26),
      }),
    ),
  };
}
const local_24a81ef4 = "halloween-bat-burst";
function fn_b572ee8b() {
  return Array.from(
    {
      length: 16,
    },
    (arg, arg_2) => {
      const local = ((arg_2 + local_0bf0d85a(-0.35, 0.35)) / 16) * Math.PI * 2;
      const local_2 = local_0bf0d85a(65, 85);
      return {
        id: arg_2,
        style: {
          "--dx": `${Math.cos(local) * local_2}vmax`,
          "--dy": `${Math.sin(local) * local_2}vmax`,
          "--size": `${local_0bf0d85a(30, 54)}px`,
          "--delay": `${local_0bf0d85a(0, 0.25)}s`,
          "--time": `${local_0bf0d85a(1.1, 1.6)}s`,
          "--flap": `${local_0bf0d85a(0.12, 0.18)}s`,
          "--phase": `${-local_0bf0d85a(0, 0.4)}s`,
        },
      };
    },
  );
}
function fn_30bb8162({ replay: arg }) {
  const [local, local_2] = imported_3(() => {
    try {
      if (!arg) {
        if (sessionStorage.getItem(local_24a81ef4)) {
          return null;
        }
        sessionStorage.setItem(local_24a81ef4, "1");
      }
    } catch {
      return null;
    }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return null;
    }
    return fn_b572ee8b();
  });
  imported_5(() => {
    if (!local) {
      return;
    }
    const local = setTimeout(() => local_2(null), 2200);
    return () => clearTimeout(local);
  }, [local, arg]);
  if (local) {
    return imported_6("div", {
      className: `${local_e5421abe.sky} ${local_e5421abe.entry}`,
      "aria-hidden": "true",
      children: local.map((arg) =>
        imported_6(
          "svg",
          {
            className: local_e5421abe.bat,
            viewBox: "0 0 24 16",
            style: arg.style,
            children: [
              imported_6("path", {
                d: local_7b3574aa,
              }),
              imported_6("path", {
                d: local_3d2a564a,
              }),
            ],
          },
          arg.id,
        ),
      ),
    });
  }
  return null;
}
function symbol_001({ moon: arg, batCall: arg_2, onReplayCatch: arg_3 }) {
  const local = !!arg_3;
  const [local_2, local_3] = imported_3([]);
  const local_4 = imported_4(null);
  const local_5 = () =>
    !document.hidden && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const local_6 = (arg = false) => {
    if (local_5()) {
      local_3((arg) => {
        if (local && arg.length >= 8) {
          return arg;
        }
        return [...arg, fn_0f228b25(arg)];
      });
    }
  };
  imported_5(() => {
    if (arg_2) {
      local_6(true);
    }
  }, [arg_2]);
  imported_5(() => {
    const local = matchMedia("(prefers-reduced-motion: reduce)");
    let local_2;
    const local_3 = (
      arg = (arg ? local_0bf0d85a(25, 45) : local_0bf0d85a(150, 240)) * 1000,
    ) => {
      clearTimeout(local_2);
      if (!local_5()) {
        local_3([]);
        return;
      }
      local_2 = setTimeout(() => {
        local_6();
        local_3();
      }, arg);
    };
    const local_4 = () => local_3();
    local_3();
    document.addEventListener("visibilitychange", local_4);
    local.addEventListener("change", local_4);
    return () => {
      clearTimeout(local_2);
      document.removeEventListener("visibilitychange", local_4);
      local.removeEventListener("change", local_4);
    };
  }, [arg, local]);
  return imported_6(imported_7, {
    children: [
      local &&
        imported_6("div", {
          ref: local_4,
          "aria-hidden": "true",
        }),
      imported_6(fn_30bb8162, {
        replay: local,
      }),
      local_2.map((arg) =>
        imported_6(
          "div",
          {
            className: `${local_e5421abe.sky} ${arg.back ? local_e5421abe.back : ""}`,
            "aria-hidden": !arg,
            children: imported_6("div", {
              className: local_e5421abe.flight,
              style: {
                "--top": `${arg.top}vh`,
                "--rise": `${arg.rise}vh`,
                "--time": `${arg.time}s`,
              },
              onAnimationEnd: (arg) =>
                arg.target === arg.currentTarget &&
                local_3((arg) => arg.filter((arg) => arg !== arg)),
              children: arg.bats.map((arg) =>
                imported_6(
                  "svg",
                  {
                    className: arg
                      ? `${local_e5421abe.bat} ${local_e5421abe.hit}`
                      : local_e5421abe.bat,
                    viewBox: "0 0 24 16",
                    role: arg ? "button" : undefined,
                    "aria-label": arg ? "Летучая мышь" : undefined,
                    onPointerDown: arg
                      ? (arg) => {
                          fn_312352a3(
                            arg.currentTarget,
                            arg.size,
                            arg.back ? -1 : 1,
                            local_4.current,
                          );
                          arg_3?.();
                        }
                      : undefined,
                    style: {
                      "--size": `${arg.size}px`,
                      "--x": `${arg.x}px`,
                      "--y": `${arg.y}px`,
                      "--phase": `${arg.phase}s`,
                      "--flap": `${arg.flap}s`,
                    },
                    children: [
                      imported_6("path", {
                        d: local_7b3574aa,
                      }),
                      imported_6("path", {
                        d: local_3d2a564a,
                      }),
                    ],
                  },
                  arg.x,
                ),
              ),
            }),
          },
          arg.id,
        ),
      ),
    ],
  });
}
const local_b0feed5d = "yr26_nrWEH6-Z";
const local_fa30d88a = "yr26_mINzHi-W";
const local_34cd7fb1 = "yr26_iYd2n2RW";
const local_8605c7e3 = "yr26_tT4snUq0";
const local_d958e2c8 = "yr26_Zg9Jj-x0";
const local_ce0feefc = "yr26_CjLXewWO";
const local_171cada3 = "yr26_00vaQU08";
const local_393d287e = "yr26_icKB-cST";
const local_b010e9a0 = "yr26_bESYuvmr";
const local_584a50df = "yr26_1JPTIAbt";
const local_e4b3046d = "yr26_15DEJRNR";
const local_02e4dfec = "yr26_-lXnNtKr";
const local_61580551 = "yr26_ni1QI8DI";
const local_0159b76b = "yr26_jaQLeNRi";
const local_0e52ba21 = "yr26_nRd9Hw8f";
const local_dea1f9d5 = "yr26_R98WM7Ky";
const local_f7664849 = "yr26_rCu8W6eF";
const local_b4ceebf8 = "yr26_lcN7hwMU";
const local_ea7fb104 = "yr26_qBe7wUdF";
const local_290f7783 = "yr26_3i-g-W-y";
const local_052fffa5 = "yr26_aJPPQk9z";
const local_ce6eab2a = "yr26_BQ1B-S5N";
const local_93035c44 = "yr26_jwya0deP";
const local_33663d8b = "yr26_MIl2aHLw";
const local_86f8fc1f = "yr26_wJmwh5Ct";
const local_d750e231 = "yr26_c96dl0Pq";
const local_f3f42601 = "yr26_U380z6Qb";
const local_7ac532c0 = "yr26_wqq4vUfC";
const local_3fc7104a = "yr26_-7VcS5os";
const local_b23804c5 = "yr26_Q5ail5Ax";
const local_81ff29e1 = "yr26_827caCNO";
const local_8b982849 = "yr26_IVRb8Qfd";
const local_994e2e61 = "yr26_EEI9eZJh";
const local_80c52b1e = "yr26_HkglNPGP";
const local_287eb395 = "yr26_nytLbq2w";
const local_2343a330 = "yr26_bBHZ36PB";
const local_1a2cebe4 = "yr26_2Yh4h90N";
const local_ec0e3caf = "yr26_gIKO5SS-";
const local_a0dcce56 = "yr26_MGhfU4Tp";
const local_f7e988c2 = "yr26_RMSvD5mU";
const local_f5d82cff = "yr26_cAmFZ0gd";
const symbol_004 = {
  moon: local_b0feed5d,
  moonLabel: local_fa30d88a,
  moonWrap: local_34cd7fb1,
  help: local_8605c7e3,
  dot: local_d958e2c8,
  compose: local_ce0feefc,
  nightEditor: local_171cada3,
  when: local_393d287e,
  nightText: local_b010e9a0,
  wolf: local_584a50df,
  ear: local_e4b3046d,
  l: local_02e4dfec,
  r: local_61580551,
  badge: local_0159b76b,
  chip: local_0e52ba21,
  flip: local_dea1f9d5,
  ears: local_f7664849,
  helpDialog: local_b4ceebf8,
  helpBody: local_ea7fb104,
  helpClose: local_290f7783,
  stage: local_052fffa5,
  skyMoon: local_ce6eab2a,
  miniCard: local_93035c44,
  miniFace: local_33663d8b,
  day: local_86f8fc1f,
  night: local_d750e231,
  miniBody: local_f3f42601,
  miniHead: local_7ac532c0,
  miniAvatar: local_3fc7104a,
  miniActions: local_b23804c5,
  miniEar: local_81ff29e1,
  miniLiked: local_8b982849,
  miniViews: local_994e2e61,
  miniBadge: local_80c52b1e,
  miniCandy: local_287eb395,
  miniClock: local_2343a330,
  helpText: local_1a2cebe4,
  helpNav: local_ec0e3caf,
  helpDots: local_a0dcce56,
  helpBack: local_f7e988c2,
  helpOk: local_f5d82cff,
};
const local_206319f7 = "yr26_oY-96YGX";
const local_fc966f44 = "yr26_FIUEdHZu";
const local_cf8c604a = "yr26_m4BKfUin";
const local_a98795d7 = {
  burst: local_206319f7,
  fly: local_fc966f44,
  bat: local_cf8c604a,
};
const local_89f2b6ba =
  "M12 9.2 13.6 5.4 14.5 9.4Q18.4 9.2 22.5 5.8 20.8 9.6 21.5 13.6 19.2 11.4 17.3 13.8 15.2 13.4 14.5 16.8 12.9 16 12 18.6 11.1 16 9.5 16.8 8.8 13.4 6.7 13.8 4.8 11.4 2.5 13.6 3.2 9.6 1.5 5.8 5.6 9.2 9.5 9.4L10.4 5.4Z";
function symbol_014({ size: arg, filled: arg_2 }) {
  return imported_6("svg", {
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    "data-icon": "halloween-like",
    "aria-hidden": "true",
    fill: arg_2 ? "currentColor" : "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    children: imported_6("path", {
      d: local_89f2b6ba,
    }),
  });
}
const local_0bf0d85a_2 = (arg, arg_2) => arg + Math.random() * (arg_2 - arg);
function fn_cd1a1348() {
  return Array.from(
    {
      length: Math.round(local_0bf0d85a_2(5, 8)),
    },
    () => {
      const local = local_0bf0d85a_2(-165, -15) * (Math.PI / 180);
      const local_2 = local_0bf0d85a_2(60, 140);
      const local_3 = Math.round(local_0bf0d85a_2(550, 850));
      return {
        size: Math.round(local_0bf0d85a_2(14, 24)),
        style: {
          "--dx": `${Math.cos(local) * local_2}px`,
          "--dy": `${Math.sin(local) * local_2}px`,
          "--r": `${local_0bf0d85a_2(-35, 35)}deg`,
          "--flap": `${local_0bf0d85a_2(0.09, 0.15)}s`,
          "--ms": `${local_3}ms`,
          "--delay": `${Math.round(local_0bf0d85a_2(0, 90))}ms`,
        },
      };
    },
  );
}
function symbol_016({ origin: arg, onDone: arg_2 }) {
  const [local] = imported_3(fn_cd1a1348);
  const local_2 = imported_4(local.length);
  return imported_8(
    imported_6("span", {
      className: local_a98795d7.burst,
      style: {
        left: arg.x,
        top: arg.y,
      },
      "aria-hidden": "true",
      onAnimationEnd: (arg) => {
        if (arg.target.classList.contains(local_a98795d7.fly)) {
          local_2.current -= 1;
          if (local_2.current === 0) {
            arg_2();
          }
        }
      },
      children: local.map(({ size: arg, style: arg_2 }, arg_3) =>
        imported_6(
          "span",
          {
            className: local_a98795d7.fly,
            style: arg_2,
            children: imported_6("svg", {
              className: local_a98795d7.bat,
              width: arg,
              height: arg * (16 / 24),
              viewBox: "0 0 24 16",
              children: [
                imported_6("path", {
                  d: local_7b3574aa,
                }),
                imported_6("path", {
                  d: local_3d2a564a,
                }),
              ],
            }),
          },
          arg_3,
        ),
      ),
    }),
    document.body,
  );
}
function fn_d2ec747f({
  className: arg,
  badge: arg_2,
  text: arg_3,
  liked: arg_4,
}) {
  const local = imported_11();
  return imported_6("div", {
    className: `${symbol_004.miniFace} ${arg}`,
    children: [
      imported_6("i", {
        className: symbol_004.miniAvatar,
        children: "🎃",
      }),
      imported_6("div", {
        className: symbol_004.miniBody,
        children: [
          imported_6("div", {
            className: symbol_004.miniHead,
            children: [
              imported_6("b", {
                children: "Ночной Чечик",
              }),
              imported_6("span", {
                children: "сейчас",
              }),
            ],
          }),
          arg_2 &&
            imported_6("span", {
              className: symbol_004.miniBadge,
              children: [
                imported_6("img", {
                  src: local("../assets/ear-l-2.webp"),
                  alt: "",
                }),
                imported_6("img", {
                  src: local("../assets/ear-r-2.webp"),
                  alt: "",
                }),
                arg_2,
              ],
            }),
          imported_6("p", {
            children: arg_3,
          }),
          imported_6("div", {
            className: symbol_004.miniActions,
            children: [
              imported_6("span", {
                className: arg_4 ? symbol_004.miniLiked : undefined,
                children: [
                  imported_6(symbol_014, {
                    size: 17,
                    filled: arg_4,
                  }),
                  arg_4 ? 13 : 12,
                ],
              }),
              imported_6("span", {
                children: [
                  imported_6(imported_12, {
                    size: 17,
                  }),
                  "4",
                ],
              }),
              imported_6("span", {
                children: [
                  imported_6(imported_13, {
                    size: 17,
                  }),
                  "1",
                ],
              }),
              imported_6("span", {
                className: symbol_004.miniViews,
                children: [
                  imported_6(imported_14, {
                    size: 17,
                  }),
                  "87",
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function fn_d88bc321({ scene: arg }) {
  const local = imported_11();
  const [local_2, local_3] = imported_3(arg !== "write");
  imported_5(() => {
    if (arg !== "flip") {
      return local_3(arg === "like");
    }
    local_3(false);
    const local = setTimeout(() => local_3(true), 700);
    return () => clearTimeout(local);
  }, [arg]);
  return imported_6("div", {
    className: symbol_004.stage,
    "data-scene": arg,
    "data-night": local_2 || undefined,
    "aria-hidden": "true",
    children: [
      imported_6("span", {
        className: symbol_004.miniClock,
        children: local_2 ? "00:00" : "23:59",
      }),
      imported_6("img", {
        className: symbol_004.skyMoon,
        src: local("../assets/moon.webp"),
        alt: "",
      }),
      imported_6("div", {
        className: symbol_004.miniCard,
        children: [
          imported_6("img", {
            className: `${symbol_004.miniEar} ${symbol_004.l}`,
            src: local("../assets/ear-l-2.webp"),
            alt: "",
          }),
          imported_6("img", {
            className: `${symbol_004.miniEar} ${symbol_004.r}`,
            src: local("../assets/ear-r-2.webp"),
            alt: "",
          }),
          imported_6(fn_d2ec747f, {
            className: symbol_004.day,
            badge: "",
            text: "Ну и погодка сегодня, конечно",
            liked: false,
          }),
          imported_6(fn_d2ec747f, {
            className: symbol_004.night,
            badge: "Ночная сторона до 9:00",
            text: "А ночью я оборотень, р-р-р",
            liked: arg === "like",
          }),
        ],
      }),
      arg === "like" &&
        imported_6("img", {
          className: symbol_004.miniCandy,
          src: local("../assets/wolf-fang-2.webp"),
          alt: "",
        }),
    ],
  });
}
function symbol_003({ composing: arg = false }) {
  const [local, local_2] = imported_3(false);
  const [local_3, local_4] = imported_3(0);
  const local_5 = imported_9();
  const local_6 = [
    {
      scene: "write",
      title: "Две версии одного поста",
      text: arg
        ? "Напиши обычный пост, затем нажми луну и добавь ночную версию. В ней могут быть свой текст и картинки."
        : "У этого поста есть обычная и ночная версии. До полуночи остальные видят только обычную.",
    },
    {
      scene: "flip",
      title: "В полночь переворачивается",
      text: "С 00:00 до 9 утра все видят ночную версию. Потом её можно глянуть и днём, кнопкой «Перевернуть».",
    },
    {
      scene: "like",
      title: "Ночные конфеты за лайки",
      text: "Лайкни чужого оборотня ночью и лови ночную конфету. До трёх за ночь, за свой пост не дают.",
    },
  ];
  const local_7 = local_6[local_3];
  const local_8 = local_3 === local_6.length - 1;
  const local_9 = (arg) => arg.closest("dialog")?.close();
  return imported_6(imported_7, {
    children: [
      imported_6("button", {
        type: "button",
        className: symbol_004.help,
        "aria-haspopup": "dialog",
        onClick: () => {
          local_4(0);
          local_2(true);
        },
        children: "что это?",
      }),
      local &&
        imported_8(
          imported_6("dialog", {
            ref: (arg) => {
              if (arg && !arg.open) {
                arg.showModal();
              }
            },
            className: symbol_004.helpDialog,
            "aria-modal": "true",
            "aria-labelledby": local_5,
            onClose: () => local_2(false),
            onClick: (arg) =>
              arg.target === arg.currentTarget && arg.currentTarget.close(),
            onKeyDown: (arg) => {
              if (arg.key === "Escape") {
                arg.stopPropagation();
              }
              if (arg.key === "ArrowRight" && !local_8) {
                local_4(local_3 + 1);
              }
              if (arg.key === "ArrowLeft" && local_3) {
                local_4(local_3 - 1);
              }
            },
            children: imported_6("div", {
              className: symbol_004.helpBody,
              children: [
                imported_6("button", {
                  type: "button",
                  className: symbol_004.helpClose,
                  "aria-label": "Закрыть",
                  onClick: (arg) => local_9(arg.currentTarget),
                  children: "×",
                }),
                imported_6(fn_d88bc321, {
                  scene: local_7.scene,
                }),
                imported_6(
                  "div",
                  {
                    className: symbol_004.helpText,
                    children: [
                      imported_6("h2", {
                        id: local_5,
                        children: local_7.title,
                      }),
                      imported_6("p", {
                        children: local_7.text,
                      }),
                    ],
                  },
                  local_3,
                ),
                imported_6("div", {
                  className: symbol_004.helpNav,
                  children: [
                    imported_6("span", {
                      className: symbol_004.helpDots,
                      children: local_6.map((arg, arg_2) =>
                        imported_6(
                          "button",
                          {
                            type: "button",
                            "aria-label": `Шаг ${arg_2 + 1}`,
                            "aria-current":
                              arg_2 === local_3 ? "step" : undefined,
                            onClick: () => local_4(arg_2),
                          },
                          arg.scene,
                        ),
                      ),
                    }),
                    local_3 > 0 &&
                      imported_6("button", {
                        type: "button",
                        className: symbol_004.helpBack,
                        onClick: () => local_4(local_3 - 1),
                        children: "Назад",
                      }),
                    imported_6("button", {
                      type: "button",
                      className: symbol_004.helpOk,
                      autoFocus: true,
                      onClick: (arg) => {
                        if (local_8) {
                          return local_9(arg.currentTarget);
                        }
                        return local_4(local_3 + 1);
                      },
                      children: local_8 ? "Понятно" : "Дальше",
                    }),
                  ],
                }),
              ],
            }),
          }),
          document.body,
        ),
    ],
  });
}
const local_f06debfc_2 = 86400000;
const local_f06debfc_3 = 10800000;
const local_44ed645d = (arg) =>
  local_f06debfc_2 - ((arg + local_f06debfc_3) % local_f06debfc_2);
function fn_8793f9b0(arg) {
  const local = Math.ceil(arg / 60000);
  const local_2 = Math.floor(local / 60);
  return [local_2 && `${local_2} ч`, local % 60 && `${local % 60} мин`]
    .filter(Boolean)
    .join("./werewolf.js");
}
const symbol_008 = {
  on: false,
  night: false,
  text: "",
  images: [],
  uploading: false,
};
const symbol_022 = (arg) => arg.on && (!arg.text.trim() || arg.uploading);
const symbol_010 = symbol_004.compose;
function symbol_006(arg) {
  if (arg.text.trim() || arg.images.length || arg.uploading) {
    return {
      ...arg,
      night: false,
    };
  }
  return {
    ...symbol_008,
  };
}
function symbol_015(arg, arg_2) {
  if (arg_2) {
    return "Вернуться к дневной версии";
  }
  if (arg.on) {
    return "Ночная версия";
  }
  return "Пост-оборотень: ночная версия поста";
}
async function symbol_009(arg, arg_2) {
  try {
    await symbol_011.werewolf({
      postId: arg,
      nightText: arg_2.text.trim(),
      nightImages: arg_2.images,
    });
    fn_49210b05({
      title: "Пост стал оборотнем",
      sub: "В полночь перевернётся. Ночная сторона видна до 9 утра",
      img: `${imported_10}/full-moon.webp`,
    });
  } catch (error) {
    fn_49210b05({
      title: "Пост опубликован, но оборотнем не стал",
      sub: error?.message || undefined,
    });
  }
}
function symbol_018(arg) {
  symbol_011.react(arg).then(
    (arg) => {
      if (arg.candy) {
        fn_49210b05({
          title: `Ночная конфета: ${arg.candy.name}`,
          sub: arg.candy.count > 1 ? `В банке ${arg.candy.count}` : undefined,
          img: `${imported_10}/${arg.candy.kind}.webp`,
        });
      }
    },
    () => {},
  );
}
const local_a1e12a9e_2 = new Set();
const symbol_020 = (arg) => local_a1e12a9e_2.delete(arg);
function symbol_017(arg, arg_2, arg_3 = false) {
  const local = arg_2?.werewolf;
  if (local && !local.night) {
    local_a1e12a9e_2.add(arg);
  }
  if (
    local &&
    (local.night || (arg_3 && local.revealed)) &&
    local.text !== undefined
  ) {
    return local;
  }
  return null;
}
const symbol_012 = (arg) => `через ${fn_8793f9b0(local_44ed645d(arg))}`;
export {
  symbol_001,
  symbol_002,
  symbol_003,
  symbol_004,
  symbol_005,
  symbol_006,
  symbol_007,
  symbol_008,
  symbol_009,
  symbol_010,
  symbol_011,
  symbol_012,
  symbol_013,
  symbol_014,
  symbol_015,
  symbol_016,
  symbol_017,
  symbol_018,
  symbol_019,
  symbol_020,
  symbol_021,
  symbol_022,
};
