const local_62faa018 =
  location.hostname.includes("twitch") || location.hostname === "localhost"
    ? "twitch"
    : "youtube";
document.documentElement.dataset.neSite = local_62faa018;
const local_8a86955d = (arg, arg_2, arg_3) =>
  Math.min(arg_3, Math.max(arg_2, arg));
const local_582ec1c9 = (arg, arg_2, arg_3) => arg + (arg_2 - arg) * arg_3;
const local_0bf0d85a = (arg, arg_2) => arg + Math.random() * (arg_2 - arg);
const local_15ed8d1c = (arg) => 1 - (1 - arg) ** 3;
function fn_7c63a809(arg, arg_2) {
  return new Promise((arg, arg_2) => {
    if (arg_2.aborted) {
      return arg_2(arg_2.reason);
    }
    let local = () => {
      clearTimeout(local_2);
      arg_2(arg_2.reason);
    };
    let local_2 = setTimeout(() => {
      arg_2.removeEventListener("abort", local);
      arg();
    }, arg);
    arg_2.addEventListener("abort", local, {
      once: true,
    });
  });
}
function fn_70c00253(arg, arg_2) {
  let local = performance.now();
  let local_2 = local;
  let local_3 = (arg) => {
    if (arg.aborted) {
      return;
    }
    arg_2(Math.max(0, arg - local), Math.min(64, Math.max(0, arg - local_2)));
    local_2 = arg;
    requestAnimationFrame(local_3);
  };
  requestAnimationFrame(local_3);
}
function fn_045128a3(arg) {
  let local = new AbortController();
  let local_2 = () => local.abort();
  if (arg.aborted) {
    local_2();
  } else {
    arg.addEventListener("abort", local_2, {
      once: true,
      signal: local.signal,
    });
  }
  return {
    signal: local.signal,
    end: local_2,
  };
}
const local_97d6d67a = (arg) =>
  arg.width > 4 &&
  arg.height > 4 &&
  arg.bottom > 0 &&
  arg.top < innerHeight &&
  arg.right > 0 &&
  arg.left < innerWidth;
function fn_01c1d90b() {
  let local = [];
  for (let local of document.querySelectorAll(
    "[data-ne-arena]:not([data-ne-ad])",
  )) {
    let local = local.matches(
      "img, yt-decorated-avatar-view-model, yt-avatar-shape",
    )
      ? (local.closest("ytd-rich-item-renderer, yt-lockup-view-model") ?? local)
      : local;
    let local_2 = [...local.querySelectorAll("img")].filter(
      (arg) => arg.getBoundingClientRect().width > 0,
    );
    let local_3 = local_2.find((arg) =>
      arg.closest(
        ".ytLockupMetadataViewModelAvatar, yt-avatar-shape, yt-decorated-avatar-view-model, #avatar-link, #avatar",
      ),
    );
    let local_4 = local_2
      .filter((arg) => arg !== local_3)
      .sort(
        (arg, arg_2) =>
          arg_2.getBoundingClientRect().width -
          arg.getBoundingClientRect().width,
      )[0];
    let local_5 =
      local_4?.closest(
        "a.ytLockupViewModelContentImage, ytd-thumbnail, yt-thumbnail-view-model",
      ) ?? local_4;
    let local_6 =
      local_4?.getBoundingClientRect() ?? local.getBoundingClientRect();
    let local_7 =
      local_3?.getBoundingClientRect() ??
      new DOMRect(local_6.left + 8, local_6.bottom - 40, 32, 32);
    if (local_97d6d67a(local_6) || local_97d6d67a(local_7)) {
      local.push({
        id: local.dataset.neArena,
        avatar: local_7,
        avatarNode: local_3,
        thumb: local_6,
        thumbNode: local_5,
        picture: local_4,
      });
    }
  }
  return local;
}
function fn_df163f48(arg) {
  return [...document.querySelectorAll("ytd-page-manager img")]
    .filter(
      (arg) =>
        arg.complete &&
        arg.naturalWidth >= 200 &&
        arg.naturalWidth > arg.naturalHeight * 1.3,
    )
    .slice(0, arg);
}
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
function fn_3f5ba14e(arg, arg_2) {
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
function fn_ae920d03(arg, arg_2, arg_3 = 1) {
  let local = document.createElement("canvas");
  local.width = Math.max(1, Math.ceil(arg * arg_3));
  local.height = Math.max(1, Math.ceil(arg_2 * arg_3));
  let local_2 = local.getContext("2d");
  local_2.scale(arg_3, arg_3);
  return local_2;
}
const local_8b3f7642 = ({
  id: arg,
  name: arg_2,
  handle: arg_3,
  subs: arg_4,
  verified: arg_5 = false,
}) => ({
  id: arg,
  name: arg_2,
  site: "youtube",
  handle: arg_3,
  aliases: [],
  character: "calm",
  subs: arg_4,
  verified: arg_5,
});
const local_f06debfc = 1;
const local_f06debfc_2 = 16;
const local_e3ec6254 = {
  thumb: 0,
  like: 1,
  bell: 2,
  comment: 3,
  gift: 4,
  yatz: 5,
  tomato: 6,
};
const local_00395157 = (arg, arg_2 = -1) => arg * 64 + arg_2 + 1;
const local_4e733f6a =
  "M9.221 1.795a1 1 0 011.109-.656l1.04.173a4 4 0 013.252 4.784L14 9h4.061a3.664 3.664 0 013.576 2.868A3.68 3.68 0 0121 14.85l.02.087A3.815 3.815 0 0120 18.5v.043l-.01.227a2.82 2.82 0 01-.135.663l-.106.282A3.754 3.754 0 0116.295 22h-3.606l-.392-.007a12.002 12.002 0 01-5.223-1.388l-.343-.189-.27-.154a2.005 2.005 0 00-.863-.26l-.13-.004H3.5a1.5 1.5 0 01-1.5-1.5V12.5A1.5 1.5 0 013.5 11h1.79l.157-.013a1 1 0 00.724-.512l.063-.145 2.987-8.535Z";
const local_2a8d3736 =
  "M3 17h18v-2a4.619 4.619 0 0 1-2.456-3.19l-1.126-5.405a5.534 5.534 0 0 0-10.836 0l-1.126 5.406A4.619 4.619 0 0 1 3 15v2Zm13.586-4.781A6.615 6.615 0 0 0 17.894 15H6.106a6.617 6.617 0 0 0 1.308-2.781L8.54 6.813a3.534 3.534 0 0 1 6.92 0l1.126 5.406Z";
const local_f06debfc_3 = 2;
function fn_fc319467(arg, arg_2, arg_3) {
  let local = fn_ae920d03(arg, arg_2, local_f06debfc_3);
  arg_3(local);
  let local_2 = fn_ae920d03(arg, arg_2, 0.5);
  local_2.imageSmoothingQuality = "high";
  local_2.drawImage(local.canvas, 0, 0, arg, arg_2);
  return {
    width: arg,
    height: arg_2,
    image: local.canvas,
    small: local_2.canvas,
  };
}
function fn_76b9d712(arg, arg_2, arg_3, arg_4, arg_5, arg_6) {
  arg.save();
  arg.translate(arg_3, arg_4);
  arg.scale(arg_5 / 24, arg_5 / 24);
  arg.fillStyle = arg_6;
  arg.fill(new Path2D(arg_2));
  arg.restore();
}
function fn_9ffead45(arg, arg_2, arg_3, arg_4) {
  arg.fillStyle = arg_4;
  arg.beginPath();
  arg.roundRect(0, 0, arg_2, arg_3, arg_3 / 2);
  arg.fill();
}
function fn_acc9ddb4(arg, arg_2, arg_3) {
  return fn_fc319467(116, 65, (arg) => {
    arg.beginPath();
    arg.roundRect(0, 0, 116, 65, 9);
    arg.clip();
    let local = Math.max(116 / arg_2, 65 / arg_3);
    arg.imageSmoothingQuality = "high";
    arg.drawImage(
      arg,
      (116 - arg_2 * local) / 2,
      (65 - arg_3 * local) / 2,
      arg_2 * local,
      arg_3 * local,
    );
  });
}
function fn_97ca4d9a() {
  let local = [];
  let local_2 = (arg) =>
    fn_fc319467(60, 60, (arg) => {
      fn_9ffead45(arg, 60, 60, "#272727");
      fn_76b9d712(arg, arg, 15, 15, 30, "#f1f1f1");
    });
  let local_3 = local_2(local_4e733f6a);
  let local_4 = local_2(local_2a8d3736);
  return {
    thumbs: local,
    addThumb: (arg) => local.push(arg),
    food(arg, arg_2) {
      if (arg_2 === local_e3ec6254.like) {
        return local_3;
      }
      if (arg_2 === local_e3ec6254.bell || arg_2 === local_e3ec6254.comment) {
        return local_4;
      }
      return local[arg % Math.max(1, local.length)] ?? local_3;
    },
  };
}
const local_2d3b5f59 = [256, 96, 40];
const local_455c8ac0 = (arg) => /^UC[\w-]{22}$/.test(arg);
const local_609068cf = (arg) => {
  if (local_455c8ac0(arg)) {
    return `/_ne/api/arena/avatar/${arg}`;
  }
  return `/events/arena/avatars/${arg}.webp`;
};
function fn_77788da8(arg) {
  let local = document.createElement("canvas");
  local.width = arg;
  local.height = arg;
  return local.getContext("2d");
}
function fn_f5265972({ canvas: arg }) {
  if (typeof OffscreenCanvas === "undefined") {
    return arg;
  }
  let local = new OffscreenCanvas(arg.width, arg.height);
  let local_2 = local.getContext("2d");
  if (!local_2) {
    return arg;
  }
  local_2.drawImage(arg, 0, 0);
  return local.transferToImageBitmap();
}
function fn_bddcddb2(arg, arg_2) {
  let local = fn_77788da8(arg);
  let local_2 = arg / 2;
  local.imageSmoothingQuality = "high";
  local.fillStyle = "#272727";
  local.beginPath();
  local.arc(local_2, local_2, local_2 - 0.5, 0, Math.PI * 2);
  local.fill();
  if (arg_2) {
    local.globalCompositeOperation = "source-atop";
    local.drawImage(arg_2, 0, 0, arg, arg);
    local.strokeStyle = "rgb(255 255 255 / 0.1)";
    local.lineWidth = Math.max(1, arg / 96);
    local.stroke();
  }
  return fn_f5265972(local);
}
function fn_d49a46ed(arg) {
  let local = fn_77788da8(320);
  let local_2 = 160;
  let local_3 = 200;
  local.imageSmoothingQuality = "high";
  for (let local = 1.6; local > 1; local -= 0.04) {
    local.save();
    local.beginPath();
    local.arc(160, 160, local >= 1.6 ? 320 : 100 * local, 0, Math.PI * 2);
    local.clip();
    local.drawImage(
      arg,
      160 - 100 * local,
      160 - 100 * local,
      200 * local,
      200 * local,
    );
    local.restore();
  }
  local.beginPath();
  local.arc(160, 160, 100, 0, Math.PI * 2);
  local.clip();
  local.drawImage(arg, 60, 60, 200, 200);
  return local.canvas;
}
function fn_7c411ae7(arg, arg_2) {
  let local = local_2d3b5f59.map((arg) => fn_bddcddb2(arg));
  let local_2 = fn_77788da8(1);
  let local_3 = new Map();
  let local_4 = [];
  let local_5 = 0;
  let local_6 = 4;
  let local_7 = 0;
  let local_8 = (arg) => {
    let local = performance.now();
    let local_2 = arg();
    local_7 += performance.now() - local;
    return local_2;
  };
  let local_9 = (arg) => {
    if (arg && "close" in arg) {
      arg.close();
    }
  };
  let local_10 = (arg) => {
    let local = {
      image: undefined,
      isDecoded: false,
      discs: [],
      seen: [0, 0, 0],
      cloth: undefined,
      clothSeen: 0,
    };
    local_4.push(local);
    let local_2 = () => {
      if (local.image) {
        return;
      }
      local.image = new Image();
      local.image.decoding = "async";
      local.image.src = local_609068cf(arg);
      local.image.decode().then(
        () => void (local.isDecoded = !arg_2.aborted),
        () => {},
      );
    };
    let local_3 = {
      want: local_2,
      disc(arg) {
        let local = arg > 110 ? 0 : arg > 44 ? 1 : 2;
        local_2();
        local.seen[local] = local_5;
        let local_2 = local.discs[local];
        if (local_2) {
          return local_2;
        }
        if (!local.isDecoded || local_7 > 3) {
          return (
            local.discs[0] ?? local.discs[1] ?? local.discs[2] ?? local[local]
          );
        }
        return (local.discs[local] = local_8(() =>
          fn_bddcddb2(local_2d3b5f59[local], local.image),
        ));
      },
      cloth() {
        local_2();
        local.clothSeen = local_5;
        if (local.cloth || !local.isDecoded || local_7 > 3) {
          return local.cloth;
        }
        local.cloth = local_8(() =>
          local_2.createPattern(fn_d49a46ed(local.image), "no-repeat"),
        );
        let local = 0.01;
        local.cloth.setTransform(
          new DOMMatrix([local, 0, 0, local, -1.6, -1.6]),
        );
        return local.cloth;
      },
    };
    local_3.set(arg, local_3);
    return local_3;
  };
  for (let { id: local } of arg) {
    local_10(local);
  }
  arg_2.addEventListener(
    "abort",
    () => local_4.forEach(({ discs: arg }) => arg.forEach(local_9)),
    {
      once: true,
    },
  );
  return {
    of: (arg) =>
      local_3.get(arg) ?? (local_455c8ac0(arg) ? local_10(arg) : undefined),
    step(arg) {
      local_5 += arg;
      local_7 = 0;
      if (local_5 < local_6) {
        return;
      }
      local_6 = local_5 + 4;
      for (let local of local_4) {
        for (let local = 0; local < local_2d3b5f59.length; local++) {
          if (!local.discs[local] || local.seen[local] > local_5 - 14) {
            continue;
          }
          local_9(local.discs[local]);
          local.discs[local] = undefined;
        }
        if (local.cloth && local.clothSeen < local_5 - 14) {
          local.cloth = undefined;
        }
      }
    },
  };
}
const local_fb980803 = (arg, arg_2) => Math.sqrt(arg * arg + arg_2 * arg_2);
const local_582a3b5a = matchMedia("(prefers-reduced-motion: reduce)");
const local_3ac3d05c = () => local_582a3b5a.matches;
const local_f06debfc_4 = 32;
const local_f06debfc_5 = 0.008333333333333333;
const local_f06debfc_6 = 190;
const local_f06debfc_7 = 420;
const local_f06debfc_8 = 9.5;
const local_f06debfc_9 = 0.55;
const local_f79910d0 = Float32Array.from(
  {
    length: local_f06debfc_4,
  },
  (arg, arg_2) => Math.cos((arg_2 / local_f06debfc_4) * Math.PI * 2),
);
const local_f79910d0_2 = Float32Array.from(
  {
    length: local_f06debfc_4,
  },
  (arg, arg_2) => Math.sin((arg_2 / local_f06debfc_4) * Math.PI * 2),
);
function fn_6f20d5aa() {
  return {
    offset: new Float32Array(local_f06debfc_4),
    velocity: new Float32Array(local_f06debfc_4),
    goal: new Float32Array(local_f06debfc_4),
    pending: 0,
  };
}
function fn_d932a34d(arg, arg_2, arg_3, arg_4) {
  let local = (arg_2 / (Math.PI * 2)) * local_f06debfc_4;
  let local_2 = Math.max(1, (arg_3 / (Math.PI * 2)) * local_f06debfc_4);
  let local_3 = Math.ceil(local - local_2);
  let local_4 = Math.floor(local + local_2);
  for (let local = local_3; local <= local_4; local++) {
    let local = Math.cos(((local - local) / local_2) * (Math.PI / 2));
    let local_2 =
      ((local % local_f06debfc_4) + local_f06debfc_4) % local_f06debfc_4;
    arg[local_2] = arg[local_2] + arg_4 * local * local;
  }
}
const local_3b12a740 = (arg, arg_2, arg_3, arg_4) =>
  fn_d932a34d(arg.goal, arg_2, arg_3, arg_4);
const local_3b12a740_2 = (arg, arg_2, arg_3, arg_4) =>
  fn_d932a34d(arg.velocity, arg_2, arg_3, arg_4);
function fn_817d8247(arg, arg_2) {
  let { offset: local, velocity: local_2, goal: local_3 } = arg;
  arg.pending = Math.min(0.05, arg.pending + arg_2);
  while (arg.pending >= local_f06debfc_5) {
    arg.pending -= local_f06debfc_5;
    let local = 0;
    for (let local = 0; local < local_f06debfc_4; local++) {
      local += local[local];
    }
    local /= local_f06debfc_4;
    for (let local = 0; local < local_f06debfc_4; local++) {
      let local = local[local === 0 ? local_f06debfc_4 - 1 : local - 1];
      let local_2 = local[local === local_f06debfc_4 - 1 ? 0 : local + 1];
      let local_3 = local[local];
      let local_4 =
        (local_3[local] - local_3) * local_f06debfc_6 +
        (local + local_2 - 2 * local_3) * local_f06debfc_7 -
        local * local_f06debfc_6 -
        local_2[local] * local_f06debfc_8;
      local_2[local] = local_2[local] + local_4 * local_f06debfc_5;
    }
    for (let local = 0; local < local_f06debfc_4; local++) {
      local[local] = local_8a86955d(
        local[local] + local_2[local] * local_f06debfc_5,
        -local_f06debfc_9,
        local_f06debfc_9,
      );
    }
  }
  local_3.fill(0);
}
function fn_e9f665d4({ offset: arg }) {
  let local = 0;
  for (let local = 0; local < local_f06debfc_4; local++) {
    local = Math.max(local, Math.abs(arg[local]));
  }
  return local;
}
function fn_8ed26db2(arg, { offset: arg_2 }, arg_3 = 1) {
  let local = (arg) =>
    local_f79910d0[arg % local_f06debfc_4] *
    (1 + arg_2[arg % local_f06debfc_4]) *
    arg_3;
  let local_2 = (arg) =>
    local_f79910d0_2[arg % local_f06debfc_4] *
    (1 + arg_2[arg % local_f06debfc_4]) *
    arg_3;
  arg.moveTo((local(0) + local(1)) / 2, (local_2(0) + local_2(1)) / 2);
  for (let local = 1; local <= local_f06debfc_4; local++) {
    arg.quadraticCurveTo(
      local(local),
      local_2(local),
      (local(local) + local(local + 1)) / 2,
      (local_2(local) + local_2(local + 1)) / 2,
    );
  }
  arg.closePath();
}
const local_f06debfc_10 = 16;
const local_f06debfc_11 = 30;
const local_f06debfc_12 = 1600;
const local_f06debfc_13 = 6000;
const local_f06debfc_14 = 0.006;
const local_f06debfc_15 = 3.2;
const local_f06debfc_16 = 500;
function fn_d0189dd8(arg, arg_2) {
  let local = [];
  let local_2 = [];
  let local_3 = new Map();
  let local_4 = (arg, arg_2, arg_3, arg_4, arg_5) => {
    let local = arg_5 / local_f06debfc_12;
    let local_2 = local_8a86955d(arg_4 * 0.22, 20, 40);
    let local_3 = local_3ac3d05c() ? 0 : local_15ed8d1c(local) * local_2 * 1.6;
    arg.save();
    arg.globalAlpha = local < 0.7 ? 1 : 1 - (local - 0.7) / 0.3;
    arg.font = `700 ${local_2}px Roboto, Arial, sans-serif`;
    arg.textAlign = "center";
    arg.textBaseline = "bottom";
    arg.lineWidth = local_2 * 0.16;
    arg.lineJoin = "round";
    arg.strokeStyle = "rgb(0 0 0 / 0.55)";
    arg.fillStyle = "#fff";
    let local_4 = arg_3 - arg_4 - local_2 * 0.2 - local_3;
    arg.strokeText("+1", arg_2, local_4);
    arg.fillText("+1", arg_2, local_4);
    arg.restore();
  };
  let local_5 = (arg, arg_2) => arg_2.r * arg_2.scale - arg.r * arg.scale;
  let local_6 = (arg, arg_2) => {
    let local;
    let local_2 = arg.r * local_f06debfc_15;
    for (let local of arg_2) {
      if (local.i === arg.i || local.r > arg.r * 0.95) {
        continue;
      }
      let local = local_fb980803(local.x - arg.x, local.y - arg.y) - local.r;
      if (local < local_2) {
        local_2 = local;
        local = local;
      }
    }
    return local;
  };
  let local_7 = (arg, arg_2) => {
    let local =
      local_fb980803(arg_2.x - arg.x, arg_2.y - arg.y) - arg.r - arg_2.r;
    if (local >= 0) {
      return;
    }
    let local_2 = Math.atan2(arg_2.y - arg.y, arg_2.x - arg.x);
    let local_3 = (arg, arg_2, arg_3, arg_4) =>
      local_3b12a740(
        arg.rim,
        arg_3,
        0.35 + Math.min(1.1, arg_2.r / arg.r),
        -Math.min(0.42, (-local / arg.r) * arg_4),
      );
    let local_4 = arg_2.r / (arg.r + arg_2.r);
    local_3(arg, arg_2, local_2, local_4 * 0.9);
    local_3(arg_2, arg, local_2 + Math.PI, (1 - local_4) * 0.9);
  };
  let local_8 = (arg, arg_2, arg_3, arg_4) => {
    let local = arg.flags & local_f06debfc ? local_6(arg, arg_2) : undefined;
    if (local) {
      let local = Math.max(
        0,
        local_fb980803(local.x - arg.x, local.y - arg.y) - arg.r - local.r,
      );
      let local_2 = local_8a86955d(1 - local / (arg.r * 2.4), 0, 1);
      let local_3 = Math.atan2(local.y - arg.y, local.x - arg.x);
      local_3b12a740(arg.rim, local_3, 0.75, 0.34 * local_2);
      local_3b12a740(local.rim, local_3 + Math.PI, 0.9, -0.16 * local_2);
      arg.lookX +=
        (Math.cos(local_3) * 0.12 - arg.lookX) * Math.min(1, arg_4 * 6);
      arg.lookY +=
        (Math.sin(local_3) * 0.12 - arg.lookY) * Math.min(1, arg_4 * 6);
    } else {
      arg.lookX -= arg.lookX * Math.min(1, arg_4 * 4);
      arg.lookY -= arg.lookY * Math.min(1, arg_4 * 4);
    }
    local_3b12a740(arg.rim, arg_3 * 0.7 + arg.i, 1.4, 0.014);
    local_3b12a740(arg.rim, -arg_3 * 0.9 + arg.i * 2, 1.2, 0.012);
  };
  let local_9 = (
    arg,
    arg_2,
    arg_3,
    { i: arg_4, k: arg_5, r: arg_6, fromX: arg_7, fromY: arg_8 },
  ) => {
    let local = arg_6 * arg_2.zoom * (1 - local_15ed8d1c(arg_5)) ** 0.8;
    let local_2 = arg_2.of(arg.idOf(arg_4))?.disc(local * 2 * devicePixelRatio);
    if (!local_2 || local < 1) {
      return;
    }
    let local_3 = 1 - local_15ed8d1c(arg_5);
    arg.drawImage(
      local_2,
      arg_2.screenX(arg_3.x + arg_7 * arg_3.r * local_3) - local,
      arg_2.screenY(arg_3.y + arg_8 * arg_3.r * local_3) - local,
      local * 2,
      local * 2,
    );
  };
  let local_10 = (arg, arg_2, arg_3, arg_4, arg_5) => {
    let local = local_8a86955d(arg_4 * 0.13, 12, 20);
    let local_2 = arg_5.toLocaleString("ru-RU");
    arg.font = `500 ${local}px Roboto, Arial, sans-serif`;
    let local_3 = arg.measureText(local_2).width + local * 0.8;
    let local_4 = local * 1.4;
    let local_5 = arg_3 + arg_4 * 0.82 - local_4;
    arg.beginPath();
    arg.roundRect(arg_2 - local_3 / 2, local_5, local_3, local_4, 4);
    arg.fillStyle = "rgb(0 0 0 / 0.6)";
    arg.fill();
    arg.fillStyle = "#fff";
    arg.textAlign = "center";
    arg.textBaseline = "middle";
    arg.fillText(local_2, arg_2, local_5 + local_4 / 2 + local * 0.05);
  };
  let local_11 = (arg, arg_2, arg_3, arg_4, arg_5) => {
    let local =
      arg_3.shown < 1
        ? 1 - (1 - arg_3.shown) ** 2 * Math.cos(arg_3.shown * 7)
        : 1;
    let local_2 = Math.max(
      0,
      arg_3.r * arg_2.zoom * arg_3.scale * local * (1 + arg_3.swell * 0.16),
    );
    if (local_2 < 0.8) {
      return;
    }
    let local_3 = arg_2.of(arg_3.id);
    if (!local_3) {
      return;
    }
    let local_4 = local_fb980803(arg_3.vx, arg_3.vy);
    let local_5 = local_3ac3d05c()
      ? 0
      : local_8a86955d(local_4 / 6000, 0, 0.12) *
        (arg_3.flags & local_f06debfc_2 ? 1.9 : 1);
    let local_6 = Math.atan2(arg_3.vy, arg_3.vx);
    arg.save();
    arg.translate(
      arg_2.screenX(arg_3.x + arg_3.dx),
      arg_2.screenY(arg_3.y + arg_3.dy),
    );
    if (local_5 > 0.004) {
      arg.rotate(local_6);
      arg.scale(1 + local_5, 1 - local_5 * 0.8);
      arg.rotate(-local_6);
    }
    let local_7 =
      (local_2 >= local_f06debfc_10 &&
        fn_e9f665d4(arg_3.rim) > local_f06debfc_14) ||
      (local_2 >= local_f06debfc_10 && (arg_3.lookX || arg_3.lookY))
        ? local_3.cloth()
        : undefined;
    if (local_7) {
      arg.save();
      arg.scale(local_2, local_2);
      arg.beginPath();
      fn_8ed26db2(arg, arg_3.rim);
      arg.translate(arg_3.lookX, arg_3.lookY);
      arg.fillStyle = local_7;
      arg.fill();
      arg.translate(-arg_3.lookX, -arg_3.lookY);
      arg.lineWidth = 1.5 / local_2;
      arg.strokeStyle = "rgb(255 255 255 / 0.1)";
      arg.stroke();
      arg.restore();
    } else {
      arg.drawImage(
        local_3.disc(local_2 * 2 * devicePixelRatio),
        -local_2,
        -local_2,
        local_2 * 2,
        local_2 * 2,
      );
    }
    if (arg_3.i === arg_4) {
      let local = Math.max(3, local_2 * 0.06);
      arg.save();
      arg.beginPath();
      arg.scale(local_2 + local, local_2 + local);
      fn_8ed26db2(arg, arg_3.rim);
      arg.lineWidth = Math.max(2, local_2 * 0.035) / (local_2 + local);
      arg.strokeStyle = "#f03";
      arg.stroke();
      arg.restore();
    }
    arg.restore();
    let local_8 = arg.tallies.get(arg_3.i)?.entries;
    let local_9 = arg_2.screenX(arg_3.x + arg_3.dx);
    let local_10 = arg_2.screenY(arg_3.y + arg_3.dy);
    if (arg_5 && local_8 && arg_3.piece < 0 && local_2 >= local_f06debfc_11) {
      local_10(arg, local_9, local_10, local_2, local_8);
    }
    let local_11 = local_3.get(arg_3.i);
    if (!local_11) {
      return;
    }
    let local_12 = performance.now();
    if (
      local_11.shown === undefined &&
      local_2 >= local_f06debfc_11 &&
      local_9 > 0 &&
      local_9 < arg_2.view.width &&
      local_10 > 0 &&
      local_10 < arg_2.view.height
    ) {
      local_11.shown = local_12;
    }
    if (
      local_11.shown !== undefined &&
      local_12 - local_11.shown < local_f06debfc_12
    ) {
      local_4(arg, local_9, local_10, local_2, local_12 - local_11.shown);
    } else if (
      local_11.shown !== undefined ||
      local_12 - local_11.at > local_f06debfc_13
    ) {
      local_3.delete(arg_3.i);
    }
  };
  return {
    gained: (arg) =>
      void local_3.set(arg, {
        at: performance.now(),
      }),
    inView: () => local,
    step(arg, arg_2, arg_3) {
      local.length = 0;
      local_2.length = 0;
      for (let local of arg.balls.values()) {
        local.isVisible = arg.sees(
          local.x + local.dx,
          local.y + local.dy,
          local.r * 1.5,
        );
        if (local.isVisible) {
          local.push(local);
        } else if (arg.sees(local.x, local.y, local.r + local_f06debfc_16)) {
          arg_2.of(local.id)?.want();
        }
      }
      local.sort(local_5);
      for (let local of local) {
        if (local.r * local.scale * arg.zoom >= local_f06debfc_10) {
          local_2.push(local);
        }
      }
      for (let local of local_2) {
        local_8(local, local, arg_2, arg_3);
      }
      for (let local = 0; local < local_2.length; local++) {
        for (let local = local + 1; local < local_2.length; local++) {
          let local = local_2[local];
          let local_2 = local_2[local];
          if (
            Math.abs(local.x - local_2.x) < local.r + local_2.r &&
            Math.abs(local.y - local_2.y) < local.r + local_2.r
          ) {
            local_7(local, local_2);
          }
        }
      }
      for (let local of local_2) {
        fn_817d8247(local.rim, local_3ac3d05c() ? arg_3 * 0.3 : arg_3);
      }
    },
    draw(arg, arg_2, arg_3, { hasCounts: arg_4, skip: arg_5 }) {
      for (let local of local) {
        if (!arg_5?.(local)) {
          local_11(arg, arg_2, local, arg_3, arg_4);
        }
      }
      for (let local of arg.captives.values()) {
        let local = local.k < 1 ? arg.whole(local.by) : undefined;
        if (local?.isVisible) {
          local_9(arg, arg_2, local, local);
        }
      }
    },
  };
}
const local_f06debfc_17 = 2.2;
const local_adac7f54 = (arg) => 12 + 40 * arg;
const local_8d11db7f = local_adac7f54(0);
const local_85e4c428 = local_adac7f54(1) - local_8d11db7f;
function fn_94161f2d(arg, arg_2, arg_3, arg_4, arg_5) {
  let local = 2 / arg_4;
  let local_2 = local * arg_5;
  let local_3 =
    1 /
    (1 +
      local_2 +
      0.48 * local_2 * local_2 +
      0.235 * local_2 * local_2 * local_2);
  let local_4 = arg - arg_2;
  let local_5 = (arg_3.v + local * local_4) * arg_5;
  arg_3.v = (arg_3.v - local * local_5) * local_3;
  return arg_2 + (local_4 + local_5) * local_3;
}
function fn_64807902(arg) {
  let local = {
    width: 1,
    height: 1,
    top: 0,
    bottom: 0,
  };
  let local_2 = {
    x: {
      v: 0,
    },
    y: {
      v: 0,
    },
    zoom: {
      v: 0,
    },
  };
  let local_3 = 0;
  let local_4 = {
    view: local,
    x: arg.width / 2,
    y: arg.height / 2,
    zoom: 0.5,
    jitter: {
      x: 0,
      y: 0,
    },
    minZoom: () => {
      let [local, local_2, local_3, local_4] = arg.bounds;
      let local_5 =
        (local_3 > local ? local_3 - local : arg.width) - 2 * local_85e4c428;
      let local_6 =
        (local_4 > local_2 ? local_4 - local_2 : arg.height) -
        2 * local_85e4c428;
      return Math.max(
        (local.width + 2 * local_8d11db7f) / local_5,
        (local.height + 2 * local_8d11db7f) / local_6,
        0.01,
      );
    },
    centre: () => ({
      x: local.width / 2,
      y: (local.top + local.height - local.bottom) / 2,
    }),
    screenX: (arg) =>
      local.width / 2 + (arg - local_4.x) * local_4.zoom + local_4.jitter.x,
    screenY: (arg) =>
      (local.top + local.height - local.bottom) / 2 +
      (arg - local_4.y) * local_4.zoom +
      local_4.jitter.y,
    toScreen(arg, arg_2) {
      return {
        x: local_4.screenX(arg),
        y: local_4.screenY(arg_2),
      };
    },
    toWorld(arg, arg_2) {
      let local = local_4.centre();
      return {
        x: local_4.x + (arg - local.x) / local_4.zoom,
        y: local_4.y + (arg_2 - local.y) / local_4.zoom,
      };
    },
    sees(arg, arg_2, arg_3) {
      let local = arg_3 * local_4.zoom + 8;
      let local_2 =
        (local.top + local.height - local.bottom) / 2 +
        (arg_2 - local_4.y) * local_4.zoom;
      return (
        Math.abs(arg - local_4.x) * local_4.zoom < local.width / 2 + local &&
        local_2 > -local &&
        local_2 < local.height + local
      );
    },
    contain() {
      local_4.zoom = local_8a86955d(
        local_4.zoom,
        local_4.minZoom(),
        local_f06debfc_17,
      );
      Object.assign(local_4, local_4.inside(local_4));
    },
    inside({ x: arg, y: arg_2, zoom: arg_3 }) {
      let local = local_adac7f54(arg_3);
      let local_2 = (arg, arg_2, arg_3, arg_4, arg_5) => {
        let local = arg_4 + (arg_2 + local) / arg_3;
        let local_2 = arg_5 - (arg_3 + local) / arg_3;
        if (local > local_2) {
          return (local + local_2) / 2;
        }
        return local_8a86955d(arg, local, local_2);
      };
      let [local_3, local_4, local_5, local_6] = arg.bounds;
      let local_7 = local_4.centre();
      return {
        x: local_2(arg, local_7.x, local.width - local_7.x, local_3, local_5),
        y: local_2(
          arg_2,
          local_7.y,
          local.height - local_7.y,
          local_4,
          local_6,
        ),
      };
    },
    halt() {
      local_2.x.v = 0;
      local_2.y.v = 0;
      local_2.zoom.v = 0;
    },
    glide(arg, arg_2, arg_3) {
      if (!Number.isFinite(arg.x + arg.y + arg.zoom)) {
        return;
      }
      local_4.zoom = Math.exp(
        fn_94161f2d(
          Math.log(local_4.zoom),
          Math.log(Math.max(arg.zoom, local_4.minZoom())),
          local_2.zoom,
          arg_2 * 1.15,
          arg_3,
        ),
      );
      let local = local_4.inside({
        ...arg,
        zoom: local_4.zoom,
      });
      local_4.x = fn_94161f2d(local_4.x, local.x, local_2.x, arg_2, arg_3);
      local_4.y = fn_94161f2d(local_4.y, local.y, local_2.y, arg_2, arg_3);
    },
    jolt(arg) {
      local_3 = Math.min(26, Math.max(local_3, arg));
    },
    settleShake(arg) {
      local_3 *= Math.exp(-arg * 7);
      if (local_3 < 0.3) {
        local_3 = 0;
      }
      local_4.jitter.x = local_0bf0d85a(-local_3, local_3);
      local_4.jitter.y = local_0bf0d85a(-local_3, local_3);
    },
  };
  return local_4;
}
function fn_c56bc133(arg, arg_2, arg_3, arg_4) {
  let local = new Map();
  let local_2;
  let local_3 = 0;
  let local_4 = {
    x: 0,
    y: 0,
  };
  let local_5 = 0;
  let local_6 = 1;
  let local_7 = {
    x: 0,
    y: 0,
  };
  let local_8 = (arg, arg_2, arg_3) => {
    let local = arg_2.toWorld(arg_2, arg_3);
    arg_2.zoom *= arg;
    arg_2.contain();
    let local_2 = arg_2.toWorld(arg_2, arg_3);
    arg_2.x += local.x - local_2.x;
    arg_2.y += local.y - local_2.y;
    arg_2.contain();
    arg_2.halt();
    arg_3.moved();
  };
  let local_9 = () => {
    let local = [...local.values()];
    return {
      x: local.reduce((arg, arg_2) => arg + arg_2.x, 0) / local.length,
      y: local.reduce((arg, arg_2) => arg + arg_2.y, 0) / local.length,
    };
  };
  let local_10 = () => {
    let [local, local_2] = [...local.values()];
    if (local && local_2) {
      return Math.hypot(local.x - local_2.x, local.y - local_2.y);
    }
    return 0;
  };
  arg.addEventListener(
    "pointerdown",
    (arg) => {
      if (arg.button !== 0) {
        return;
      }
      arg.setPointerCapture(arg.pointerId);
      local.set(arg.pointerId, {
        x: arg.clientX,
        y: arg.clientY,
      });
      local_4 = {
        x: 0,
        y: 0,
      };
      local_3 = local_10();
      local_2 =
        local.size === 1
          ? {
              x: arg.clientX,
              y: arg.clientY,
              at: arg.timeStamp,
              isDrag: false,
            }
          : undefined;
    },
    {
      signal: arg_4,
    },
  );
  arg.addEventListener(
    "pointermove",
    (arg) => {
      let local = local.get(arg.pointerId);
      if (!local) {
        return;
      }
      let local_2 = local_9();
      local.x = arg.clientX;
      local.y = arg.clientY;
      if (
        local_2 &&
        !local_2.isDrag &&
        Math.hypot(arg.clientX - local_2.x, arg.clientY - local_2.y) > 8
      ) {
        local_2.isDrag = true;
      }
      if (!arg_3.canMove() || (local_2 && !local_2.isDrag)) {
        return;
      }
      let local_3 = local_9();
      let local_4 = (local_3.x - local_2.x) / arg_2.zoom;
      let local_5 = (local_3.y - local_2.y) / arg_2.zoom;
      arg_2.x -= local_4;
      arg_2.y -= local_5;
      arg_2.contain();
      arg_2.halt();
      let local_6 = Math.max(0.004, (arg.timeStamp - local_5) / 1000);
      local_5 = arg.timeStamp;
      if (local_6 < 0.1) {
        local_4 = {
          x: local_4.x * 0.6 - (local_4 / local_6) * 0.4,
          y: local_4.y * 0.6 - (local_5 / local_6) * 0.4,
        };
      }
      let local_7 = local_10();
      if (local_3 && local_7) {
        local_8(local_7 / local_3, local_3.x, local_3.y);
      }
      local_3 = local_7;
      arg_3.moved();
    },
    {
      signal: arg_4,
    },
  );
  let local_11 = (arg) => {
    if (!local.delete(arg.pointerId)) {
      return;
    }
    if (
      arg.type === "pointerup" &&
      local_2 &&
      !local_2.isDrag &&
      arg.timeStamp - local_2.at < 500
    ) {
      arg_3.tap(arg.clientX, arg.clientY);
    }
    if (!local_2?.isDrag || arg.timeStamp - local_5 > 80) {
      local_4 = {
        x: 0,
        y: 0,
      };
    }
    local_2 = undefined;
    local_3 = local_10();
  };
  arg.addEventListener("pointerup", local_11, {
    signal: arg_4,
  });
  arg.addEventListener("pointercancel", local_11, {
    signal: arg_4,
  });
  arg.addEventListener(
    "wheel",
    (arg) => {
      arg.preventDefault();
      if (!arg_3.canMove()) {
        return;
      }
      let local = arg.deltaMode === 1 ? 30 : 1;
      local_6 *= Math.exp(-arg.deltaY * local * (arg.ctrlKey ? 0.008 : 0.0016));
      local_7 = {
        x: arg.clientX,
        y: arg.clientY,
      };
    },
    {
      passive: false,
      signal: arg_4,
    },
  );
  for (let local of ["gesturestart", "gesturechange"]) {
    arg.addEventListener(local, (arg) => arg.preventDefault(), {
      signal: arg_4,
    });
  }
  return {
    step(arg) {
      if (Math.abs(Math.log(local_6)) > 0.002) {
        let local = local_6 ** Math.min(1, arg * 16);
        local_6 /= local;
        local_8(local, local_7.x, local_7.y);
      }
      if (!local.size && Math.hypot(local_4.x, local_4.y) > 20 / arg_2.zoom) {
        arg_2.x += local_4.x * arg;
        arg_2.y += local_4.y * arg;
        arg_2.contain();
        let local = Math.exp(-arg * 4.5);
        local_4 = {
          x: local_4.x * local,
          y: local_4.y * local,
        };
        arg_3.moved();
      }
    },
  };
}
const local_f06debfc_18 = 6000;
const local_f06debfc_19 = 9000;
const local_f06debfc_20 = 1500;
function fn_8f30d0b7(arg, arg_2, arg_3) {
  let local = 0;
  let local_2 = -1;
  let local_3 = 0;
  let local_4 = 0;
  let local_5 = 0;
  let local_6;
  let local_7;
  let local_8 = (arg) => {
    if (!(arg.flags & local_f06debfc)) {
      return arg.r * 0.2;
    }
    let local = 0;
    for (let local of arg.balls.values()) {
      if (local.i === arg.i || local.r > arg.r * 0.9) {
        continue;
      }
      let local = Math.hypot(local.x - arg.x, local.y - arg.y);
      if (local < local_f06debfc_20) {
        local = Math.max(local, (local_f06debfc_20 - local) / 4 + local.r);
      }
    }
    return (
      local + arg.r * 0.4 - Math.hypot(arg.x - arg_2.x, arg.y - arg_2.y) * 0.05
    );
  };
  let local_9 = () => {
    let local;
    let local_2 = -Infinity;
    for (let local of arg.balls.values()) {
      let local = local_8(local);
      if (local > local_2) {
        local_2 = local;
        local = local;
      }
    }
    return local;
  };
  let local_10 = (arg) => {
    let { view: local } = arg_2;
    let local_2 = local.height - local.top - local.bottom;
    let local_3 = Math.min(local.width, local_2);
    let local_4 = Math.min(1, local.width / 900);
    let local_5 = arg.x + arg.dx * 0.5;
    let local_6 = arg.y + arg.dy * 0.5;
    let local_7 =
      local_8a86955d(
        (local_3 * 0.13) / arg.r,
        (local_3 * 0.28) / Math.max(arg.r * 1.3, 320),
        0.95,
      ) *
      (0.72 + 0.28 * local_4);
    if (arg.flags & local_f06debfc) {
      let local;
      let local_2 = 900;
      for (let local of arg.balls.values()) {
        if (local.i === arg.i || local.r > arg.r * 0.9) {
          continue;
        }
        let local = Math.hypot(local.x - arg.x, local.y - arg.y);
        if (local < local_2) {
          local_2 = local;
          local = local;
        }
      }
      if (local) {
        local_5 += (local.x - arg.x) * 0.3;
        local_6 += (local.y - arg.y) * 0.3;
        local_7 = Math.min(local_7, (local_3 * 0.36) / (local_2 * 0.7 + arg.r));
      }
    }
    return {
      x: local_5,
      y: local_6,
      zoom: local_8a86955d(local_7, arg_2.minZoom(), 1.1),
    };
  };
  let local_11 = (arg) => {
    let local = arg.whole(arg);
    let local_2 = arg.captives.get(arg)?.by;
    return local ?? (local_2 === undefined ? undefined : arg.whole(local_2));
  };
  let local_12 = (arg) => {
    let { view: local } = arg_2;
    return local_8a86955d(
      (Math.min(local.width, local.height - local.top - local.bottom) * 0.17) /
        arg.r,
      arg_2.minZoom(),
      1.5,
    );
  };
  return {
    frame: local_10,
    subject: () => local_2,
    hands: (arg) => void (local = arg + local_f06debfc_18),
    release: () => void (local = 0),
    isHeld: (arg) => arg < local,
    watch(arg, arg_2, arg_3 = local_f06debfc_19, arg_4 = false) {
      local_2 = arg;
      local_3 = arg_2 + arg_3;
      local_4 = arg_4 ? local_3 : 0;
      local = 0;
      local_5 = 0;
    },
    direct(arg) {
      local_7 = arg;
    },
    step(arg, arg_2) {
      let local = local_7?.();
      if (local) {
        arg_2.glide(local, local.time, arg_2);
        return;
      }
      if (arg < local) {
        return;
      }
      let local_2 =
        (arg < local_4 ? undefined : local_11(arg_3())) ??
        (arg < local_3 ? local_11(local_2) : undefined);
      if (arg < local_4) {
        if (!local_2) {
          return;
        }
        if (local_2 !== local_6) {
          local_5 = 0;
        }
        local_6 = local_2;
        local_5 ||= local_12(local_2);
        arg_2.glide(
          {
            x: local_2.x,
            y: local_2.y,
            zoom: local_5,
          },
          0.35,
          arg_2,
        );
        return;
      }
      if (!local_2) {
        local_2 = local_9();
        local_2 = local_2?.i ?? -1;
        local_3 = arg + local_f06debfc_19;
      }
      if (!local_2) {
        return;
      }
      arg_2.glide(local_10(local_2), 0.55, arg_2);
    },
  };
}
function fn_0fbadb6a(arg, arg_2, arg_3 = "") {
  let local = document.createElement(arg);
  local.className = arg_2;
  if (arg_3) {
    local.textContent = arg_3;
  }
  return local;
}
function fn_c0bc65fe(arg, arg_2, arg_3) {
  arg_2.append(arg);
  arg_3.addEventListener("abort", () => arg.remove(), {
    once: true,
  });
  return arg;
}
function fn_1f4cd452(arg, arg_2, arg_3) {
  let local = setInterval(arg_3, arg);
  arg_2.addEventListener("abort", () => clearInterval(local), {
    once: true,
  });
}
const local_e3412e36 = (arg, arg_2 = 24) =>
  `<svg viewBox="0 0 24 24" width="${arg_2}" height="${arg_2}" aria-hidden="true"><path fill="currentColor" d="${arg}"/></svg>`;
const local_a69638f6 =
  "https://yatz.ru/?utm_source=neyoutube&utm_medium=easter-egg&utm_campaign=arena-final";
const local_81084621 = {
  feast: 1.5,
  apart: 0.24,
  swell: 0.75,
  dark: 0.9,
  rest: 1.1,
};
const local_3c9d40f2 = [
  "ytd-masthead #voice-search-button",
  "ytd-masthead #end #buttons > :first-child",
  "ytd-masthead yt-searchbox",
  ".ne-arena-bar",
  "ytd-masthead #end #buttons > :last-child",
  ".ne-was-here",
  "ytd-masthead #guide-button",
  ".ne-m-pivot",
];
function fn_789d20d1(arg, arg_2, arg_3, arg_4, arg_5, arg_6) {
  let local = fn_6f20d5aa();
  let local_2 = [];
  let local_3 = -1;
  let local_4 = 0;
  let local_5 = 0;
  let local_6 = [];
  let local_7 = 0;
  let local_8 = 0;
  let local_9 = 1;
  let local_10;
  let local_11 = () =>
    Math.min(arg_3.view.width * 0.3, arg_3.view.height * 0.22, 190);
  let local_12 = () => ({
    x: arg_3.view.width / 2,
    y: arg_3.view.height * 0.44,
  });
  let local_13 = () => {
    if (local_10) {
      return;
    }
    local_10 = fn_c0bc65fe(fn_0fbadb6a("a", "ne-arena-yatz"), arg, arg_6);
    local_10.href = local_a69638f6;
    local_10.target = "_blank";
    local_10.rel = "noopener";
    local_10.innerHTML =
      '<img src="/events/yatz-ad/logo-white.svg" alt="YATZ">';
    local_10.animate(
      [
        {
          opacity: 0,
          transform: "translateY(12px)",
        },
        {
          opacity: 1,
          transform: "none",
        },
      ],
      {
        duration: local_3ac3d05c() ? 1 : 500,
        easing: "ease-out",
      },
    );
  };
  let local_14 = (arg) => {
    let local = arg.getBoundingClientRect();
    let local_2 = local_12();
    let local_3 = local_2.x - local.left - local.width / 2;
    let local_4 = local_2.y - local.top - local.height / 2;
    let local_5 = Math.atan2(-local_4, -local_3);
    let local_6 = getComputedStyle(arg).transform;
    let local_7 = local_6 === "none" ? "" : ` ${local_6}`;
    let local_8 = arg.animate(
      [
        {
          transform: `translate(0, 0)${local_7} scale(1)`,
          easing: "cubic-bezier(0.3, 0, 0.4, 1)",
        },
        {
          transform: `translate(${-local_3 * 0.02}px, ${-local_4 * 0.02}px)${local_7} rotate(${local_3 > 0 ? -4 : 4}deg) scale(1.04)`,
          easing: "cubic-bezier(0.6, 0, 0.9, 0.6)",
          offset: 0.35,
        },
        {
          transform: `translate(${local_3}px, ${local_4}px)${local_7} rotate(${local_3 > 0 ? 30 : -30}deg) scale(0.08)`,
          offset: 0.99,
        },
        {
          transform: `translate(${local_3}px, ${local_4}px)${local_7} scale(0)`,
          opacity: 0,
        },
      ],
      {
        duration: local_3ac3d05c() ? 1 : 520,
        fill: "forwards",
      },
    );
    local_2.push(local_8);
    local_8.finished.then(
      () => {
        if (arg_6.aborted) {
          return;
        }
        local_8++;
        local_3b12a740_2(local, local_5, 0.8, 5);
        arg_5.play("bite");
      },
      () => {},
    );
  };
  arg_6.addEventListener(
    "abort",
    () => local_2.forEach((arg) => arg.cancel()),
    {
      once: true,
    },
  );
  return {
    winner: () => local_3,
    isOn: () => local_3 >= 0,
    begin(arg, arg_2) {
      if (local_3 >= 0) {
        return;
      }
      local_3 = arg;
      local_4 = arg_2 ? 999 : 0;
      local_6 = arg_2
        ? []
        : local_3c9d40f2
            .flatMap((arg) => [...document.querySelectorAll(arg)])
            .filter((arg) => arg.getBoundingClientRect().width > 0);
      local_5 = local_6.length * local_81084621.apart + 0.6;
      arg.dataset.end = arg_2 ? "rest" : "feast";
      if (arg_2) {
        document.documentElement.dataset.neFieldEnd = "";
      }
    },
    showsField: () =>
      local_3 < 0 ||
      local_4 < local_81084621.feast + local_5 + local_81084621.swell,
    shot() {
      let local = arg_2.whole(local_3);
      if (!local) {
        return;
      }
      let local_2 = local_12();
      let local_3 = arg_3.centre();
      let local_4 = local_11() / local.r;
      return {
        x: local.x - (local_2.x - local_3.x) / local_4,
        y: local.y - (local_2.y - local_3.y) / local_4,
        zoom: local_4,
        time: 0.45,
      };
    },
    step(arg, arg_2) {
      if (local_3 < 0) {
        return;
      }
      local_4 += arg_2;
      local_3b12a740(local, arg * 0.6, 1.4, 0.03);
      local_3b12a740(local, -arg * 0.8 + 2, 1.1, 0.025);
      while (
        local_7 < local_6.length &&
        local_4 > local_81084621.feast + local_7 * local_81084621.apart
      ) {
        local_14(local_6[local_7]);
        local_7++;
      }
      local_9 += (1 + local_8 * 0.035 - local_9) * Math.min(1, arg_2 * 8);
      fn_817d8247(local, arg_2);
      if (
        local_4 > local_81084621.feast + local_5 + local_81084621.swell &&
        arg.dataset.end !== "rest"
      ) {
        arg.dataset.end = "rest";
        document.documentElement.dataset.neFieldEnd = "";
      }
      if (
        local_4 >
        local_81084621.feast +
          local_5 +
          local_81084621.swell +
          local_81084621.dark +
          local_81084621.rest
      ) {
        local_13();
      }
    },
    draw(arg) {
      if (local_3 < 0) {
        return;
      }
      let { view: local } = arg_3;
      let local_2 = local_4 - local_81084621.feast - local_5;
      let local_3 = local_8a86955d(local_2 / local_81084621.swell, 0, 1);
      let local_4 = local_8a86955d(
        (local_2 - local_81084621.swell) / (local_81084621.dark + 0.2),
        0,
        1,
      );
      if (local_2 > local_81084621.swell * 0.98) {
        arg.fillStyle = "#000";
        arg.fillRect(0, 0, local.width, local.height);
      }
      let local_5 = arg_2.whole(local_3);
      let local_6 = local_8a86955d((local_4 - 0.4) / 1, 0, 1);
      let local_7 = local_5 ? arg_3.toScreen(local_5.x, local_5.y) : local_12();
      let local_8 = {
        x: local_582ec1c9(local_7.x, local_12().x, local_15ed8d1c(local_6)),
        y: local_582ec1c9(local_7.y, local_12().y, local_15ed8d1c(local_6)),
      };
      let local_9 = Math.hypot(local.width, local.height) * 0.62;
      let local_10 = local_11();
      let local_11 =
        local_582ec1c9(
          local_5 ? local_5.r * arg_3.zoom : local_10,
          local_10,
          local_15ed8d1c(local_6),
        ) * local_9;
      let local_12 =
        local_2 > 0 && local_2 < local_81084621.swell
          ? -0.12 * Math.sin(local_8a86955d(local_3 * 2.4, 0, 1) * Math.PI)
          : 0;
      let local_13 = 1 - (1 - local_4) ** 4;
      let local_14 =
        local_4 > 0
          ? local_582ec1c9(local_9, local_10, local_13)
          : local_582ec1c9(
              local_11 * (1 + local_12),
              local_9,
              local_8a86955d((local_3 - 0.35) / 0.65, 0, 1) ** 3,
            );
      let local_15 = arg_4.of(arg_2.idOf(local_3));
      if (!local_15) {
        return;
      }
      arg.save();
      arg.translate(local_8.x, local_8.y);
      arg.scale(local_14, local_14);
      arg.beginPath();
      fn_8ed26db2(arg, local);
      arg.fillStyle = local_15.cloth() ?? "#272727";
      arg.fill();
      arg.restore();
    },
    glance(arg, arg_2) {
      let local = local_12();
      local_3b12a740(
        local,
        Math.atan2(arg_2 - local.y, arg - local.x),
        0.7,
        0.05,
      );
    },
  };
}
const local_f06debfc_21 = 0.45;
function fn_49f3c240(arg, arg_2, arg_3, arg_4, arg_5, arg_6 = 0) {
  let local = arg_2.width * arg_5;
  let local_2 = arg_2.height * arg_5;
  let local_3 = arg_5 < 0.35 ? arg_2.small : arg_2.image;
  if (!arg_6) {
    arg.drawImage(
      local_3,
      arg_3 - local / 2,
      arg_4 - local_2 / 2,
      local,
      local_2,
    );
    return;
  }
  arg.save();
  arg.translate(arg_3, arg_4);
  arg.rotate(arg_6);
  arg.drawImage(local_3, -local / 2, -local_2 / 2, local, local_2);
  arg.restore();
}
function fn_ec256294(arg, arg_2) {
  let local = (arg, arg_2, arg_3, arg_4) => {
    let local = arg_2.food(arg_3.id, arg_3.kind);
    let [local_2, local_3, local_4, local_5] = arg.bounds;
    if (
      arg_3.x < local_2 ||
      arg_3.x > local_4 ||
      arg_3.y < local_3 ||
      arg_3.y > local_5
    ) {
      return;
    }
    if (!arg_2.sees(arg_3.x, arg_3.y, local.width)) {
      return;
    }
    let local_6 = arg_4 * 0.9 + arg_3.id * 1.7;
    let local_7 =
      0.4 + 0.6 * (1 - (1 - Math.min(1, arg_3.age / local_f06debfc_21)) ** 3);
    let local_8 = Math.sin(local_6) * 0.05;
    fn_49f3c240(
      arg,
      local,
      arg_2.screenX(arg_3.x),
      arg_2.screenY(arg_3.y) + Math.sin(local_6 * 1.3) * 3 * arg_2.zoom,
      arg_2.zoom * local_7,
      local_8,
    );
  };
  return {
    draw(arg, arg_2, arg_3) {
      for (let local of arg.food.values()) {
        if (local.kind >= local_e3ec6254.gift) {
          local(arg, arg_2, local, arg_3);
        }
      }
    },
  };
}
const local_cda7d9b0 = "#0f0f0f";
const local_4327a619 = "#000";
const local_f06debfc_22 = 64;
const local_09a2e267 = "rgba(255, 255, 255, 0.07)";
const local_f06debfc_23 = 24;
const local_cc643165 = `#version 300 es
in vec2 corner;
void main() { gl_Position = vec4(corner, 0.0, 1.0); }`;
const local_074bf357 = `#version 300 es
precision highp float;
uniform vec2 size;
uniform float density;
uniform vec2 origin;
uniform float cell;
uniform float grid;
uniform float alpha;
uniform vec4 field;
uniform float radius;
uniform float edge;
uniform int count;
uniform vec4 wells[${local_f06debfc_23}];
out vec4 color;

void main() {
  vec2 p = vec2(gl_FragCoord.x, size.y * density - gl_FragCoord.y) / density;
  vec2 pull = vec2(0.0);
  float near = 0.0;
  float gold = 0.0;
  for (int i = 0; i < ${local_f06debfc_23}; i++) {
    if (i >= count) break;
    vec4 w = wells[i];
    vec2 d = w.xy - p;
    float r2 = w.z * w.z;
    float d2 = dot(d, d);
    pull += d * (0.6 * r2 / (d2 + r2 * 1.2));
    float k = r2 / (d2 * 0.35 + r2);
    near = max(near, k);
    gold = max(gold, k * w.w);
  }
  vec2 g = (p + pull - origin) / cell;
  vec2 fw = max(fwidth(g), vec2(1e-4));
  vec2 off = abs(fract(g - 0.5) - 0.5);
  vec2 l = off / fw;
  float line = 1.0 - clamp(min(l.x, l.y), 0.0, 1.0);
  vec3 page = vec3(0.059) + vec3(0.03, 0.022, 0.0) * gold + 0.012 * near;
  vec3 ink = mix(vec3(1.0), vec3(1.0, 0.8, 0.25), clamp(gold * 1.4, 0.0, 1.0));
  float strength = grid * line * (0.04 + 0.06 * near + 0.08 * gold);
  vec3 rgb = mix(page, ink, clamp(strength, 0.0, 1.0));
  vec2 c = (field.xy + field.zw) * 0.5;
  vec2 h = (field.zw - field.xy) * 0.5;
  vec2 q = abs(p - c) - h + radius;
  float out_ = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
  rgb *= 1.0 - smoothstep(-0.5, 0.5, out_) * edge;
  color = vec4(rgb * alpha, alpha);
}`;
function fn_031ecd75(arg) {
  let local = arg.createProgram();
  for (let [local, local_2] of [
    [arg.VERTEX_SHADER, local_cc643165],
    [arg.FRAGMENT_SHADER, local_074bf357],
  ]) {
    let local = arg.createShader(local);
    arg.shaderSource(local, local_2);
    arg.compileShader(local);
    arg.attachShader(local, local);
  }
  arg.linkProgram(local);
  if (arg.getProgramParameter(local, arg.LINK_STATUS)) {
    return local;
  }
}
function fn_de485859(arg) {
  let local = document.createElement("canvas");
  local.className = "ne-arena-canvas ne-arena-ground";
  let local_2 = local.getContext("webgl2", {
    premultipliedAlpha: true,
    antialias: false,
  });
  let local_3 = local_2 && fn_031ecd75(local_2);
  if (!local_2 || !local_3) {
    return;
  }
  arg.before(local);
  local_2.useProgram(local_3);
  local_2.bindBuffer(local_2.ARRAY_BUFFER, local_2.createBuffer());
  local_2.bufferData(
    local_2.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    local_2.STATIC_DRAW,
  );
  let local_4 = local_2.getAttribLocation(local_3, "corner");
  local_2.enableVertexAttribArray(local_4);
  local_2.vertexAttribPointer(local_4, 2, local_2.FLOAT, false, 0, 0);
  let local_5 = (arg) => local_2.getUniformLocation(local_3, arg);
  let local_6 = Object.fromEntries(
    [
      "size",
      "density",
      "origin",
      "cell",
      "grid",
      "alpha",
      "field",
      "radius",
      "edge",
      "count",
      "wells",
    ].map((arg) => [arg, local_5(arg)]),
  );
  let local_7 = new Float32Array(local_f06debfc_23 * 4);
  return {
    canvas: local,
    gl: local_2,
    u: local_6,
    wells: local_7,
  };
}
function fn_d3036093(arg, arg_2) {
  let local = {
    x: 0,
    y: 0,
  };
  let local_2 = fn_de485859(arg_2);
  let local_3 = [];
  let local_4 = (
    { canvas: arg, gl: arg_2, u: arg_3, wells: arg_4 },
    arg_5,
    arg_6,
    arg_7,
    arg_8,
    arg_9,
  ) => {
    let { width: local, height: local_2 } = arg_5.view;
    if (arg.width !== arg_2.width || arg.height !== arg_2.height) {
      arg.width = arg_2.width;
      arg.height = arg_2.height;
    }
    arg_2.viewport(0, 0, arg.width, arg.height);
    if (arg_6 <= 0) {
      arg_2.clearColor(0, 0, 0, 0);
      arg_2.clear(arg_2.COLOR_BUFFER_BIT);
      return;
    }
    local_3.length = 0;
    for (let local of arg.balls.values()) {
      if (local.isVisible && arg_5.sees(local.x, local.y, local.r * 3)) {
        local_3.push(local);
      }
    }
    local_3.sort(
      (arg, arg_2) =>
        (arg_2.i === arg_9 ? 1 : 0) - (arg.i === arg_9 ? 1 : 0) ||
        arg_2.r - arg.r,
    );
    let local_3 = Math.min(local_3.length, local_f06debfc_23);
    for (let local = 0; local < local_3; local++) {
      let local = local_3[local];
      arg_4.set(
        [
          arg_5.screenX(local.x + local.dx),
          arg_5.screenY(local.y + local.dy),
          local.r * arg_5.zoom * local.scale * local.shown,
          local.i === arg_9 ? 1 : 0,
        ],
        local * 4,
      );
    }
    let local_4 = arg_5.toScreen(local.x, local.y);
    let [local_5, local_6, local_7, local_8] = arg.bounds;
    let local_9 = arg_5.toScreen(local_5, local_6);
    let local_10 = arg_5.toScreen(local_7, local_8);
    arg_2.uniform2f(arg_3.size, local, local_2);
    arg_2.uniform1f(arg_3.density, arg.width / local);
    arg_2.uniform2f(arg_3.origin, local_4.x, local_4.y);
    arg_2.uniform1f(arg_3.cell, local_f06debfc_22 * arg_5.zoom);
    arg_2.uniform1f(arg_3.grid, arg_8);
    arg_2.uniform1f(arg_3.alpha, arg_6);
    arg_2.uniform4f(arg_3.field, local_9.x, local_9.y, local_10.x, local_10.y);
    arg_2.uniform1f(arg_3.radius, local_adac7f54(arg_5.zoom));
    arg_2.uniform1f(arg_3.edge, arg_7);
    arg_2.uniform1i(arg_3.count, local_3);
    arg_2.uniform4fv(arg_3.wells, arg_4);
    arg_2.drawArrays(arg_2.TRIANGLES, 0, 3);
  };
  let local_5 = (arg, arg_2, arg_3, arg_4, arg_5) => {
    let { width: local, height: local_2 } = arg_2.view;
    arg.globalAlpha = arg_3;
    arg.fillStyle = local_cda7d9b0;
    arg.fillRect(0, 0, local, local_2);
    if (arg_5 > 0) {
      let local = local_f06debfc_22 * arg_2.zoom;
      let local_2 = arg_2.toScreen(local.x, local.y);
      arg.beginPath();
      for (
        let local = (local_2.x % local) + (local_2.x < 0 ? local : 0);
        local < local;
        local += local
      ) {
        arg.moveTo(Math.round(local) + 0.5, 0);
        arg.lineTo(Math.round(local) + 0.5, local_2);
      }
      for (
        let local = (local_2.y % local) + (local_2.y < 0 ? local : 0);
        local < local_2;
        local += local
      ) {
        arg.moveTo(0, Math.round(local) + 0.5);
        arg.lineTo(local, Math.round(local) + 0.5);
      }
      arg.globalAlpha = arg_3 * arg_5;
      arg.strokeStyle = local_09a2e267;
      arg.lineWidth = 1;
      arg.stroke();
    }
    let [local_3, local_4, local_5, local_6] = arg.bounds;
    let local_7 = arg_2.toScreen(local_3, local_4);
    let local_8 = arg_2.toScreen(local_5, local_6);
    if (
      local_7.x > 0 ||
      local_7.y > 0 ||
      local_8.x < local ||
      local_8.y < local_2
    ) {
      arg.globalAlpha = arg_3 * arg_4;
      arg.fillStyle = local_4327a619;
      arg.beginPath();
      arg.rect(0, 0, local, local_2);
      arg.roundRect(
        local_7.x,
        local_7.y,
        local_8.x - local_7.x,
        local_8.y - local_7.y,
        local_adac7f54(arg_2.zoom),
      );
      arg.fill("evenodd");
    }
    arg.globalAlpha = 1;
  };
  return {
    origin: local,
    draw(arg, arg_2, arg_3, arg_4, arg_5) {
      let local = local_8a86955d((arg_2.zoom - 0.16) / 0.22, 0, 1);
      if (local_2) {
        return local_4(local_2, arg_2, arg_3, arg_4, local, arg_5);
      }
      if (arg_3 > 0) {
        local_5(arg, arg_2, arg_3, arg_4, local);
      }
    },
  };
}
const local_e3ec6254_2 = {
  peel: 0.75,
  recoil: 1.15,
  dash: 1.42,
  bite: 1.66,
  panic: 2.2,
  pull: 2.75,
  end: 5,
};
const local_f06debfc_24 = 2.2;
const local_f06debfc_25 = 8;
const local_8a686f9e = (arg, arg_2, arg_3) =>
  local_8a86955d((arg - arg_2) / (arg_3 - arg_2), 0, 1);
const local_338603b7 = (arg) => arg * arg * arg;
const local_76c7865c = (arg) => {
  if (arg < 0.5) {
    return 4 * arg * arg * arg;
  }
  return 1 - (2 - 2 * arg) ** 3 / 2;
};
const local_1c229c16 = (arg) => 1 + 2.4 * (arg - 1) ** 3 + 1.4 * (arg - 1) ** 2;
function fn_1ab2d71e({ picture: arg, thumb: arg_2 }) {
  let local = fn_ae920d03(
    arg_2.width,
    arg_2.height,
    Math.min(2, devicePixelRatio),
  );
  local.beginPath();
  local.roundRect(0, 0, arg_2.width, arg_2.height, arg_2.width > 300 ? 12 : 8);
  local.clip();
  local.fillStyle = "#272727";
  local.fillRect(0, 0, arg_2.width, arg_2.height);
  if (!arg?.naturalWidth) {
    return local.canvas;
  }
  let local_2 = Math.max(
    arg_2.width / arg.naturalWidth,
    arg_2.height / arg.naturalHeight,
  );
  let local_3 = arg.naturalWidth * local_2;
  let local_4 = arg.naturalHeight * local_2;
  local.imageSmoothingQuality = "high";
  local.drawImage(
    arg,
    (arg_2.width - local_3) / 2,
    (arg_2.height - local_4) / 2,
    local_3,
    local_4,
  );
  return local.canvas;
}
function fn_9c4679d3(
  { world: arg, camera: arg_2, ground: arg_3, sound: arg_4, target: arg_5 },
  arg_6,
) {
  let { top: local } = arg_2.view;
  let local_2 = arg_6.filter(
    ({ id: arg, avatar: arg_2 }) =>
      arg.balls.has(local_00395157(arg.indexOf(arg))) &&
      arg_2.top > local + 20 &&
      arg_2.bottom < innerHeight - 10,
  );
  let local_3 = local_2[0];
  if (!local_3) {
    return;
  }
  let local_4 = arg_2.centre();
  let local_5 = (arg) => ({
    x: arg.left + arg.width / 2,
    y: arg.top + arg.height / 2,
  });
  let local_6 = local_2.reduce((arg, arg_2) => {
    if (
      Math.hypot(
        local_5(arg_2.avatar).x - local_4.x * 0.8,
        local_5(arg_2.avatar).y - local_4.y,
      ) <
      Math.hypot(
        local_5(arg.avatar).x - local_4.x * 0.8,
        local_5(arg.avatar).y - local_4.y,
      )
    ) {
      return arg_2;
    }
    return arg;
  }, local_3);
  let local_7 = local_5(local_6.avatar);
  let local_8 = local_2
    .filter((arg) => arg !== local_6)
    .sort(
      (arg, arg_2) =>
        Math.hypot(
          local_5(arg.avatar).x - local_7.x,
          (local_5(arg.avatar).y - local_7.y) * 1.4,
        ) -
        Math.hypot(
          local_5(arg_2.avatar).x - local_7.x,
          (local_5(arg_2.avatar).y - local_7.y) * 1.4,
        ),
    )[0];
  let local_9 = arg.balls.get(local_00395157(arg.indexOf(local_6.id)));
  let local_10 = {
    x: local_9.x - local_7.x,
    y: local_9.y - local_7.y,
  };
  arg_2.zoom = 1;
  arg_2.x = local_10.x + local_4.x;
  arg_2.y = local_10.y + local_4.y;
  arg_2.halt();
  arg_3.origin.x = local_10.x + local_6.thumb.left - local_f06debfc_25;
  arg_3.origin.y = local_10.y + local_6.thumb.top;
  let local_11 = local_2.map((arg, arg_2) => {
    let local = local_5(arg.avatar);
    let local_2 = arg.balls.get(local_00395157(arg.indexOf(arg.id)));
    return {
      ball: local_2,
      key: local_2.key,
      card: arg,
      x: local.x,
      y: local.y,
      r: arg.avatar.width / 2,
      delay:
        arg === local_6
          ? 0
          : 0.06 + (arg_2 % 5) * 0.07 + local_0bf0d85a(0, 0.06),
      side: arg_2 % 2 ? 1 : -1,
      poked: 0,
      isOut: false,
    };
  });
  let local_12 = local_11.find((arg) => arg.card === local_6);
  let local_13 = local_11.find((arg) => arg.card === local_8);
  local_11.sort(
    (arg, arg_2) => Number(arg_2 === local_12) - Number(arg === local_12),
  );
  let local_14 = local_13
    ? Math.atan2(local_13.y - local_12.y, local_13.x - local_12.x)
    : 0;
  let local_15 = arg_6
    .filter((arg) => arg.thumb.width > 40 && arg.thumb.bottom > local)
    .map((arg, arg_2) => ({
      image: fn_1ab2d71e(arg),
      card: arg,
      width: arg.thumb.width,
      height: arg.thumb.height,
      delay:
        0.05 +
        (Math.hypot(
          local_5(arg.thumb).x - local_7.x,
          local_5(arg.thumb).y - local_7.y,
        ) /
          900) *
          0.5,
      tilt: local_0bf0d85a(0.12, 0.3) * (arg_2 % 2 ? 1 : -1),
      toX: local_9.x + local_0bf0d85a(-800, 800),
      toY: local_9.y + local_0bf0d85a(-600, 600),
      isOff: false,
    }));
  let local_16 = [...arg.balls.values()].filter(
    (arg) => !local_11.some((arg) => arg.ball === arg),
  );
  let local_17 = -0.5;
  let local_18 = 1;
  let local_19 = false;
  let local_20 = (arg, arg_2, arg_3) => {
    if (arg.poked >= arg_2) {
      return;
    }
    arg.poked = arg_2;
    arg_3();
  };
  let local_21 = (arg) => {
    if (arg.isOut) {
      return;
    }
    arg.isOut = true;
    if (arg.card.avatarNode) {
      arg.card.avatarNode.style.visibility = "hidden";
    }
  };
  let local_22 = () => {
    let local = local_8a686f9e(local_17, 0, local_e3ec6254_2.peel);
    let local_2 =
      local_17 < local_e3ec6254_2.peel
        ? Math.sin(local_17 * 46) *
          local_f06debfc_24 *
          local *
          (0.5 + 0.5 * Math.sin(local_17 * 9) ** 2)
        : 0;
    let local_3 = local_1c229c16(
      local_8a686f9e(local_17, local_e3ec6254_2.peel, local_e3ec6254_2.recoil),
    );
    let local_4 = local_15ed8d1c(
      local_8a686f9e(local_17, local_e3ec6254_2.recoil, local_e3ec6254_2.dash),
    );
    let local_5 = local_338603b7(
      local_8a686f9e(local_17, local_e3ec6254_2.dash, local_e3ec6254_2.bite),
    );
    let local_6 = -22 * local_3;
    if (local_17 > 0.2) {
      local_20(local_12, 1, () =>
        local_3b12a740_2(local_12.ball.rim, 2.2, 0.7, 3),
      );
    }
    if (local_17 > 0.5) {
      local_20(local_12, 2, () =>
        local_3b12a740_2(local_12.ball.rim, -0.6, 0.7, 4),
      );
    }
    if (local_17 > local_e3ec6254_2.peel - 0.05) {
      local_20(local_12, 3, () =>
        local_3b12a740_2(local_12.ball.rim, Math.PI / 2, 1.1, 8),
      );
    }
    if (local_17 > local_e3ec6254_2.recoil) {
      local_20(local_12, 4, () =>
        local_3b12a740_2(local_12.ball.rim, local_14 + Math.PI, 1, 5),
      );
    }
    let local_7 = local_13 ? local_13.x - local_12.x : 0;
    let local_8 = local_13 ? local_13.y - local_12.y - local_6 : 0;
    let local_9 = local_1c229c16(
      local_8a686f9e(
        local_17,
        local_e3ec6254_2.bite,
        local_e3ec6254_2.bite + 0.45,
      ),
    );
    return {
      x:
        local_12.x +
        local_2 +
        Math.cos(local_14) * -20 * local_4 * (1 - local_5) +
        local_7 * 0.94 * local_5,
      y:
        local_12.y +
        local_2 * 0.3 +
        local_6 +
        Math.sin(local_14) * -20 * local_4 * (1 - local_5) +
        local_8 * 0.94 * local_5,
      r: local_12.r * (1 + 0.3 * local_3 + 0.9 * local_9),
    };
  };
  let local_23 = (arg) => {
    let local = local_17 - local_e3ec6254_2.panic - arg.delay;
    let local_2 =
      local_17 > local_e3ec6254_2.bite && local < 0
        ? Math.sin((local_17 - local_e3ec6254_2.bite) * 40 + arg.delay * 30) *
          1.4 *
          Math.exp(-(local_17 - local_e3ec6254_2.bite) * 5)
        : 0;
    if (local_17 > local_e3ec6254_2.bite) {
      local_20(arg, 1, () =>
        local_3b12a740_2(arg.ball.rim, -Math.PI / 2, 1, 4),
      );
    }
    let local_3 = Math.sin(local_8a686f9e(local, 0, 0.2) * Math.PI);
    let local_4 = local_1c229c16(local_8a686f9e(local, 0.16, 0.5));
    if (local > 0.16) {
      local_20(arg, 2, () => local_3b12a740_2(arg.ball.rim, Math.PI / 2, 1, 7));
    }
    return {
      x: arg.x + local_2 + arg.side * 14 * local_4,
      y: arg.y + local_3 * 4 - 34 * local_4,
      r: arg.r * (1 + 0.45 * local_4 - 0.08 * local_3),
    };
  };
  return {
    hero: local_9.i,
    isDone: () => local_17 >= local_e3ec6254_2.end,
    isLeaving: () => local_17 >= local_e3ec6254_2.panic,
    isOpen: () => local_17 >= local_e3ec6254_2.pull + 0.35,
    groundAlpha: () =>
      local_8a686f9e(
        local_17,
        local_e3ec6254_2.panic + 0.1,
        local_e3ec6254_2.pull + 0.15,
      ),
    edgeAlpha: () =>
      local_8a686f9e(
        local_17,
        local_e3ec6254_2.pull + 0.8,
        local_e3ec6254_2.end - 0.6,
      ),
    step(arg) {
      local_17 += arg;
      let local = local_8a686f9e(
        local_17,
        local_e3ec6254_2.pull + 0.35,
        local_e3ec6254_2.pull + 1.1,
      );
      for (let local of local_16) {
        if (local < 1) {
          local.shown = Math.min(local.shown, local_15ed8d1c(local));
        }
      }
      for (let local of arg.food.values()) {
        if (local < 1) {
          local.age = local * 0.45;
        }
      }
      for (let local of local_11) {
        let local = arg.balls.get(local.key);
        if (!local) {
          continue;
        }
        let local_2 = local === local_12 ? local_22() : local_23(local);
        let local_3 =
          local === local_12
            ? 0
            : local === local_13
              ? local_e3ec6254_2.recoil
              : local_e3ec6254_2.bite;
        if (local_17 > local_3) {
          local_21(local);
        }
        if (!local.card.avatarNode) {
          local_2.r *= Math.max(
            0.2,
            local_1c229c16(local_8a686f9e(local_17, local_3, local_3 + 0.3)),
          );
        }
        let local_4 =
          local_e3ec6254_2.pull + (local === local_12 ? 0 : local.delay * 0.8);
        let local_5 = local_76c7865c(
          local_8a686f9e(local_17, local_4, local_4 + 1.5),
        );
        if (local === local_13) {
          let local = local_8a686f9e(
            local_17,
            local_e3ec6254_2.bite,
            local_e3ec6254_2.bite + 0.16,
          );
          let local_2 =
            local_17 > local_e3ec6254_2.recoil &&
            local_17 < local_e3ec6254_2.bite
              ? Math.sin(local_17 * 60) * 1.8
              : 0;
          let local_3 = local_22();
          local_2.x = local_582ec1c9(
            local.x + local_2,
            local_3.x,
            local_15ed8d1c(local),
          );
          local_2.y = local_582ec1c9(local.y, local_3.y, local_15ed8d1c(local));
          local_2.r = local.r * (1 - local * 0.35);
          let local_4 = local_8a686f9e(
            local_17,
            local_e3ec6254_2.pull,
            local_e3ec6254_2.pull + 0.35,
          );
          if (local >= 1 && local_4 < 1) {
            let local = local_9.r * local_9.scale;
            local.x = local_9.x;
            local.y = local_9.y + local * 0.26;
            local.scale = ((local * 0.36) / local.r) * (1 - local_4);
            local.shown = 1;
            local.vx = 0;
            local.vy = 0;
            continue;
          }
          if (local >= 1) {
            local.scale = 1;
            local.shown = Math.min(1, local_15ed8d1c(local));
            continue;
          }
        }
        local.shown = 1;
        local.scale = local_582ec1c9(local_2.r / local.r, 1, local_5);
        local.x = local_582ec1c9(local_10.x + local_2.x, local.x, local_5);
        local.y = local_582ec1c9(local_10.y + local_2.y, local.y, local_5);
        local.vx = 0;
        local.vy = 0;
        if (local_17 < local_3) {
          local.shown = 0;
        }
      }
      if (!local_19 && local_17 > local_e3ec6254_2.bite) {
        local_19 = true;
        local_3b12a740_2(local_9.rim, local_14, 1.1, 10);
        arg_4.play("bite");
      }
      let local_2 = local_76c7865c(
        local_8a686f9e(local_17, local_e3ec6254_2.pull, local_e3ec6254_2.end),
      );
      if (local_17 >= local_e3ec6254_2.pull) {
        let local = arg_5(local_9);
        let local_2 = {
          ...local,
          ...arg_2.inside(local),
        };
        let local_3 = {
          x: local_10.x + local_4.x,
          y: local_10.y + local_4.y,
        };
        arg_2.zoom = Math.exp(
          local_582ec1c9(Math.log(local_18), Math.log(local_2.zoom), local_2),
        );
        arg_2.x = local_582ec1c9(local_3.x, local_2.x, local_2);
        arg_2.y = local_582ec1c9(local_3.y, local_2.y, local_2);
      }
      if (local_17 >= local_e3ec6254_2.end) {
        for (let local of arg.balls.values()) {
          local.scale = 1;
        }
      }
    },
    drawScraps(arg) {
      for (let local of local_15) {
        let local = local_17 - local_e3ec6254_2.panic - local.delay;
        if (local_17 < local_e3ec6254_2.panic - 0.05) {
          continue;
        }
        if (!local.isOff) {
          local.isOff = true;
          if (local.card.thumbNode) {
            local.card.thumbNode.style.visibility = "hidden";
          }
        }
        let local_2 =
          Math.sin(local_8a686f9e(local, 0, 0.3) * Math.PI * 3) *
          (1 - local_8a686f9e(local, 0, 0.3)) *
          0.03;
        let local_3 = local_15ed8d1c(local_8a686f9e(local, 0.12, 0.75));
        let local_4 = local_76c7865c(local_8a686f9e(local, 0.2, 1.9));
        let local_5 = local_5(local.card.thumb);
        let local_6 = local_582ec1c9(
          local_10.x + local_5.x,
          local.toX,
          local_4,
        );
        let local_7 =
          local_582ec1c9(local_10.y + local_5.y, local.toY, local_4) -
          Math.sin(local_4 * Math.PI) * 60;
        let local_8 = arg_2.toScreen(local_6, local_7);
        let local_9 =
          arg_2.zoom *
          local_582ec1c9(1 + 0.05 * local_3, 116 / local.width, local_4);
        arg.save();
        arg.globalAlpha = 1 - local_8a686f9e(local, 1.4, 1.9);
        arg.translate(local_8.x, local_8.y);
        arg.rotate(
          local_2 +
            local.tilt * Math.sin(local_4 * Math.PI) +
            local.tilt * 0.3 * local_3 * (1 - local_4),
        );
        arg.drawImage(
          local.image,
          (-local.width / 2) * local_9,
          (-local.height / 2) * local_9,
          local.width * local_9,
          local.height * local_9,
        );
        arg.restore();
      }
    },
  };
}
function fn_c04f4b0c(arg) {
  for (let { avatarNode: local, thumbNode: local_2 } of arg) {
    for (let local of [local, local_2]) {
      local?.style.removeProperty("visibility");
    }
  }
}
function fn_592e70c2() {
  let local = "";
  let local_2 = "";
  let local_3 = [];
  return (arg) => {
    let local = [];
    local += arg;
    for (
      let local = local.indexOf(`
`);
      local >= 0;
      local = local.indexOf(`
`)
    ) {
      let local = local.slice(0, local).replace(/\r$/, "");
      local = local.slice(local + 1);
      if (local === "") {
        if (local_3.length) {
          local.push({
            event: local_2 || "message",
            data: local_3.join(`
`),
          });
        }
        local_2 = "";
        local_3 = [];
      } else if (local.startsWith("data:")) {
        local_3.push(local.slice(5).replace(/^ /, ""));
      } else if (local.startsWith("event:")) {
        local_2 = local.slice(6).trim();
      }
    }
    return local;
  };
}
const local_76fe8b57 = (
  [arg, arg_2, arg_3, arg_4, arg_5, arg_6],
  [arg_7, arg_8] = [0, 0],
) => ({
  key: arg * 10 + (arg_6 ?? 9),
  x: arg_2 / 2,
  y: arg_3 / 2,
  vx: arg_7,
  vy: arg_8,
  r: arg_4,
  flags: arg_5,
});
function fn_cb0cfc43({ key: arg, x: arg_2, y: arg_3, r: arg_4, flags: arg_5 }) {
  let local = arg % 10;
  let local_2 = (arg - local) / 10;
  if (local === 9) {
    return [local_2, arg_2 * 2, arg_3 * 2, arg_4, arg_5];
  }
  return [local_2, arg_2 * 2, arg_3 * 2, arg_4, arg_5, local];
}
const local_672b8530 = ({ id: arg, x: arg_2, y: arg_3, kind: arg_4 }) => [
  arg,
  arg_2,
  arg_3,
  arg_4,
];
const local_05ac806b = (arg, arg_2) => {
  if (arg.until) {
    return Math.max(Math.ceil((arg.until - arg_2) / 5), 0);
  }
  return arg.still;
};
function fn_4b041792(arg) {
  let local = 0;
  let local_2 = () => arg.charCodeAt(local++) - 33;
  return {
    more: () => local < arg.length && arg[local] !== "|" && arg[local] !== "{",
    next() {
      if (arg.charCodeAt(local) !== 126) {
        return local_2();
      }
      local += 1;
      return (local_2() * 90 + local_2()) * 90 + local_2();
    },
    pair: () => local_2() * 90 + local_2(),
    section: () => void (local += 1),
  };
}
const local_5590037c = (arg) => {
  if (arg % 2) {
    return -(arg + 1) / 2;
  }
  return arg / 2;
};
function fn_93852a60(arg, arg_2, arg_3, arg_4) {
  let local = new Set(arg_3.map(arg_4));
  let local_2 = arg.filter(
    (arg) => !arg_2.includes(arg_4(arg)) && !local.has(arg_4(arg)),
  );
  if (arg_3.length) {
    return [...local_2, ...arg_3].sort(
      (arg, arg_2) => arg_4(arg) - arg_4(arg_2),
    );
  }
  return local_2;
}
function fn_92b87f7d() {
  let local = 0;
  let local_2 = 0;
  let local_3 = [];
  let local_4 = [];
  let local_5 = [];
  let local_6 = [];
  let local_7 = [];
  let local_8 = null;
  let local_9 = [0, 0, 0, 0];
  let local_10 = () =>
    local_5.map((arg) => [
      arg.i,
      arg.by,
      arg.pressure,
      local_05ac806b(arg, local),
    ]);
  return {
    hello(arg) {
      let { k: local, ...local_2 } = JSON.parse(arg);
      let { tick: local_3 } = local_2;
      local = local_3.t;
      local_2 = local_3.v;
      local_3 = local_3.b.map((arg, arg_2) =>
        local_76fe8b57(arg, local.v[arg_2]),
      );
      let local_4 = new Map(
        local.fly.map(([arg, arg_2, arg_3]) => [
          arg,
          {
            vx: arg_2,
            vy: arg_3,
          },
        ]),
      );
      local_4 = (local_3.f ?? []).map(([arg, arg_2, arg_3, arg_4]) => ({
        id: arg,
        x: arg_2,
        y: arg_3,
        kind: arg_4,
        vx: 0,
        vy: 0,
        ...local_4.get(arg),
      }));
      local_5 = local_3.inside.map(([arg, arg_2, arg_3, arg_4], arg_5) => ({
        i: arg,
        by: arg_2,
        pressure: arg_3,
        until: local.until[arg_5] ?? 0,
        still: arg_4,
      }));
      local_6 = local_3.guests;
      local_7 = local_3.n;
      local_8 = local_3.ev;
      local_9 = local_3.bounds;
      return local_2;
    },
    tick(arg) {
      let local = fn_4b041792(arg);
      let local_2 = arg.indexOf("{");
      let local_3 = local_2 < 0 ? {} : JSON.parse(arg.slice(local_2));
      let local_4 = (local_3.t ?? local + 1) - local;
      local += local_4;
      local_2 = local_3.v ?? local_2;
      let local_5 = (local_3["b+"] ?? []).map((arg) => local_76fe8b57(arg));
      if (local_3["b-"] || local_3["b+"]) {
        local_3 = fn_93852a60(
          local_3,
          local_3["b-"] ?? [],
          local_5,
          (arg) => arg.key,
        );
      }
      for (let local of local_3) {
        if (local_5.includes(local)) {
          continue;
        }
        local.vx += local_5590037c(local.next());
        local.vy += local_5590037c(local.next());
        local.x += local.vx;
        local.y += local.vy;
      }
      local.section();
      for (let local = -1; local.more();) {
        local_3[(local += local.next() + 1)].r += local_5590037c(local.next());
      }
      local.section();
      for (let local = -1; local.more();) {
        local_3[(local += local.next() + 1)].flags = local.next();
      }
      local.section();
      let local_6 = local_4.at(-1)?.id ?? 0;
      let local_7 = new Set();
      while (local.more()) {
        local_7.add(local.pair());
      }
      let local_8 = [...local_7].map((arg) => local_4[arg].id);
      if (local_7.size) {
        local_4 = local_4.filter((arg, arg_2) => !local_7.has(arg_2));
      }
      let local_9 = [];
      for (let local of local_4) {
        if (!local.vx && !local.vy) {
          continue;
        }
        local.x += local.vx * local_4;
        local.y += local.vy * local_4;
        local_9.push(local_672b8530(local));
      }
      local.section();
      while (local.more()) {
        let local = local.next();
        local_6 += local_5590037c(local.next());
        let local_2 = {
          id: local_6,
          kind: local,
          x: local.pair() * 2,
          y: local.pair() * 2,
          vx: 0,
          vy: 0,
        };
        if (local === 6) {
          local_2.vx = local_5590037c(local.next());
          local_2.vy = local_5590037c(local.next());
        }
        let local_3 = local_4.at(-1);
        if (local_3 && local_3.id > local_2.id) {
          local_4.splice(
            local_4.findIndex(({ id: arg }) => arg > local_2.id),
            0,
            local_2,
          );
        } else {
          local_4.push(local_2);
        }
        local_9.push(local_672b8530(local_2));
      }
      let local_10 = (local_3["i+"] ?? []).map(
        ([arg, arg_2, arg_3, arg_4, arg_5]) => ({
          i: arg,
          by: arg_2,
          pressure: arg_3,
          until: arg_4,
          still: arg_5,
        }),
      );
      if (local_3["i-"] || local_3["i+"]) {
        local_5 = fn_93852a60(
          local_5,
          local_3["i-"] ?? [],
          local_10,
          (arg) => arg.i,
        );
      }
      if (local_3["g-"] || local_3["g+"]) {
        local_6 = fn_93852a60(
          local_6,
          local_3["g-"] ?? [],
          local_3["g+"] ?? [],
          (arg) => arg.i,
        );
      }
      if (local_3["n-"] || local_3["n+"]) {
        local_7 = fn_93852a60(
          local_7,
          local_3["n-"] ?? [],
          local_3["n+"] ?? [],
          ([arg]) => arg,
        );
      }
      if (local_3.ev !== undefined) {
        local_8 = local_3.ev;
      }
      local_9 = local_3.bounds ?? local_9;
      return {
        t: local,
        v: local_2,
        b: local_3.map(fn_cb0cfc43),
        "f+": local_9,
        "f-": local_8,
        inside: local_10(),
        guests: local_6,
        n: local_7,
        e: local_3.e ?? [],
        ev: local_8,
        bounds: local_9,
      };
    },
  };
}
const local_52d7607d = "/_ne/api/arena/";
const local_f06debfc_26 = 700;
const local_f06debfc_27 = 3000;
const local_f06debfc_28 = 10000;
const local_f06debfc_29 = 8000;
const local_f06debfc_30 = 12000;
const local_f06debfc_31 = 10000;
async function fn_0e8ff175(arg, arg_2, arg_3, arg_4) {
  let local = new AbortController();
  let local_2 = () => local.abort();
  arg_4.addEventListener("abort", local_2, {
    once: true,
    signal: local.signal,
  });
  let local_3 = setTimeout(local_2, arg_2);
  try {
    let local = await fetch(local_52d7607d + arg, {
      headers: {
        Accept: "text/event-stream",
      },
      cache: "no-store",
      signal: local.signal,
    });
    if (local.status === 404) {
      return "missing";
    }
    if (!local.ok || !local.body) {
      return "closed";
    }
    let local_2 = fn_592e70c2();
    let local_3 = fn_92b87f7d();
    let local_4 = new TextDecoder();
    let local_5 = local.body.getReader();
    while (true) {
      let { done: local, value: local_2 } = await local_5.read();
      if (local) {
        return "closed";
      }
      clearTimeout(local_3);
      local_3 = setTimeout(local_2, arg_2);
      for (let { event: local, data: local_2 } of local_2(
        local_4.decode(local_2, {
          stream: true,
        }),
      )) {
        if (local === "hello") {
          arg_3.hello(local_3.hello(local_2));
        } else {
          arg_3.tick(local_3.tick(local_2));
        }
      }
    }
  } catch {
    return "closed";
  } finally {
    clearTimeout(local_3);
    local.abort();
  }
}
async function fn_0d3c2bb6(arg, arg_2) {
  let local = local_f06debfc_26;
  let local_2 = false;
  let local_3 = Infinity;
  let local_4 = (arg) => {
    local_3 = performance.now();
    local_2 = true;
    arg.hello(arg);
  };
  let local_5 = false;
  let local_6 = false;
  let local_7;
  let local_8;
  let local_9;
  let local_10 = () => {
    clearTimeout(local_8);
    if (!document.hidden) {
      local_5 = false;
      local_9?.();
      return;
    }
    local_8 = setTimeout(() => {
      local_5 = true;
      local_6 = true;
      local_7?.abort();
    }, local_f06debfc_31);
  };
  document.addEventListener("visibilitychange", local_10, {
    signal: arg_2,
  });
  addEventListener(
    "online",
    () => {
      local = local_f06debfc_26;
      local_6 = true;
      local_7?.abort();
    },
    {
      signal: arg_2,
    },
  );
  arg_2.addEventListener("abort", () => clearTimeout(local_8), {
    once: true,
  });
  local_10();
  while (!arg_2.aborted) {
    if (local_5) {
      await new Promise((arg) => {
        local_9 = arg;
        arg_2.addEventListener("abort", () => arg(), {
          once: true,
        });
      });
      local_9 = undefined;
      continue;
    }
    let { signal: local, end: local_2 } = fn_045128a3(arg_2);
    local_7 = {
      signal: local,
      abort: local_2,
    };
    local_6 = false;
    local_3 = Infinity;
    if (
      (await fn_0e8ff175(
        "stream?batch=2",
        local_f06debfc_30,
        {
          ...arg,
          hello: local_4,
        },
        local,
      )) === "missing" &&
      !local_2
    ) {
      return;
    }
    local_2();
    if (performance.now() - local_3 > local_f06debfc_28) {
      local = local_f06debfc_26;
    }
    if (local_6) {
      continue;
    }
    try {
      await fn_7c63a809(
        local * (0.7 + Math.random() * 0.6) +
          (local === local_f06debfc_26 ? Math.random() * local_f06debfc_27 : 0),
        arg_2,
      );
    } catch {
      return;
    }
    local = Math.min(local_f06debfc_29, local * 2);
  }
}
async function fn_3c08188e() {
  try {
    let local = await fetch(`${local_52d7607d}me`);
    if (local.ok) {
      return await local.json();
    }
  } catch {}
  return {
    signIn: false,
    signedIn: false,
  };
}
async function fn_52c0669e(arg, arg_2) {
  try {
    let local = await fetch(local_52d7607d + arg, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(arg_2),
    });
    let local_2 = await local.json().catch(() => null);
    return {
      ...(local_2 && typeof local_2 === "object" ? local_2 : {}),
      status: local.status,
    };
  } catch {
    return {
      status: 0,
    };
  }
}
async function fn_b36015db(arg, arg_2, arg_3) {
  let local = {
    channels: [],
    more: false,
  };
  try {
    let local = await fetch(
      `${local_52d7607d}search?q=${encodeURIComponent(arg)}${arg_2 ? "&live=1" : ""}`,
      {
        signal: arg_3,
      },
    );
    if (!local.ok) {
      return {
        ...local,
        isOffline: false,
      };
    }
    let { channels: local_2, more: local_3 } = await local.json();
    return {
      channels: local_2,
      more: local_3,
      isOffline: false,
    };
  } catch {
    return {
      ...local,
      isOffline: true,
    };
  }
}
const local_f06debfc_32 = 160;
function fn_85ac24d5() {
  let local = [];
  let local_2 = (arg, arg_2) => {
    if (local.length >= local_f06debfc_32) {
      local.shift();
    }
    local.push({
      sprite: arg,
      vx: 0,
      vy: 0,
      gravity: 0,
      spin: local_0bf0d85a(-2, 2),
      turn: 0,
      age: 0,
      life: 1.2,
      scale: 1,
      ...arg_2,
    });
  };
  return {
    launch: local_2,
    burst(arg, arg_2, arg_3, arg_4, arg_5, arg_6 = {}) {
      for (let local = 0; local < arg_4; local++) {
        let local = local_0bf0d85a(0, Math.PI * 2);
        let local_2 = arg_5 * local_0bf0d85a(0.35, 1);
        local_2(arg, {
          x: arg_2,
          y: arg_3,
          vx: Math.cos(local) * local_2,
          vy: Math.sin(local) * local_2,
          gravity: arg_5 * 0.6,
          life: local_0bf0d85a(0.7, 1.4),
          spin: local_0bf0d85a(-5, 5),
          ...arg_6,
        });
      }
    },
    step(arg) {
      for (let local = local.length - 1; local >= 0; local--) {
        let local = local[local];
        local.age += arg;
        if (local.age >= local.life) {
          local.splice(local, 1);
          continue;
        }
        let local_2 = local.aim?.();
        if (local_2) {
          let local = (local.age / local.life) ** 2;
          local.x += (local_2.x - local.x) * local * Math.min(1, arg * 12);
          local.y += (local_2.y - local.y) * local * Math.min(1, arg * 12);
        }
        local.vy += local.gravity * arg;
        local.x += local.vx * arg;
        local.y += local.vy * arg;
        local.turn += local.spin * arg;
      }
    },
    draw(arg, arg_2) {
      for (let local of local) {
        if (!arg_2.sees(local.x, local.y, 80)) {
          continue;
        }
        let local = local.age / local.life;
        let local_2 = arg_2.toScreen(local.x, local.y);
        let local_3 =
          Math.max(arg_2.zoom, 0.34) *
          local.scale *
          Math.min(1, local * 8) *
          (local.aim ? 1 - local * 0.5 : 1);
        arg.save();
        arg.globalAlpha = Math.min(1, (1 - local) * 3);
        arg.translate(local_2.x, local_2.y);
        arg.rotate(local.turn);
        arg.drawImage(
          local.sprite.image,
          (-local.sprite.width / 2) * local_3,
          (-local.sprite.height / 2) * local_3,
          local.sprite.width * local_3,
          local.sprite.height * local_3,
        );
        arg.restore();
      }
    },
  };
}
function fn_acb3ffde(arg, arg_2, arg_3, arg_4) {
  let local = (arg) => {
    if (arg_2.sees(arg.x, arg.y, arg.r)) {
      return local_8a86955d((arg.r * arg_2.zoom) / 90, 0.15, 1);
    }
    return 0;
  };
  arg.on((arg) => {
    let local =
      arg.k === "eat"
        ? arg.whole(arg.a)
        : arg.k === "vote" || arg.k === "back"
          ? arg.whole(arg.i)
          : undefined;
    if (!local) {
      return;
    }
    if (arg.k === "back") {
      return local_3b12a740_2(local.rim, local_0bf0d85a(0, 6), 1.5, 4);
    }
    local.swell = 1;
    if (arg.k === "vote") {
      for (let local = 0; local < 4; local++) {
        local_3b12a740_2(local.rim, (local / 4) * Math.PI * 2, 0.8, 3.5);
      }
      if (local(local) > 0) {
        arg_3.play("pop", local(local));
      }
      return;
    }
    let local_2 = arg.captives.get("b" in arg ? arg.b : -1);
    let local_3 = local_2 ? Math.atan2(local_2.fromY, local_2.fromX) : 0;
    local_3b12a740_2(local.rim, local_3, 0.9, 7);
    local_3b12a740_2(local.rim, local_3 + Math.PI, 1.2, -2.5);
    if (local(local) === 0) {
      return;
    }
    arg_3.play("bite", local(local));
    if (!local_3ac3d05c()) {
      arg_2.jolt(5 * local(local));
    }
  }, arg_4);
}
function fn_c3c1608a(arg, arg_2, arg_3) {
  return [...arg].map((arg) => arg_3[arg_2.indexOf(arg)] ?? arg).join("");
}
const local_54e3822c = (arg) => [
  fn_c3c1608a(
    arg,
    "qwertyuiop[]asdfghjkl;'zxcvbnm,.`",
    "йцукенгшщзхъфывапролджэячсмитьбюё",
  ),
  fn_c3c1608a(
    arg,
    "йцукенгшщзхъфывапролджэячсмитьбюё",
    "qwertyuiop[]asdfghjkl;'zxcvbnm,.`",
  ),
];
const local_fb85060a = (arg) =>
  arg
    .toLowerCase()
    .replaceAll("ё", "е")
    .replace(/[^\p{L}\p{N}]+/gu, "");
function fn_3a5e1b54(arg, arg_2) {
  let local = Array.from(
    {
      length: arg_2.length + 1,
    },
    (arg, arg_2) => arg_2,
  );
  for (let local = 1; local <= arg.length; local++) {
    let local = local[0];
    local[0] = local;
    for (let local = 1; local <= arg_2.length; local++) {
      let local = local[local];
      local[local] = Math.min(
        local + 1,
        local[local - 1] + 1,
        local + (arg[local - 1] === arg_2[local - 1] ? 0 : 1),
      );
      local = local;
    }
  }
  return local[arg_2.length];
}
function fn_310d8fce(arg, arg_2) {
  if (!arg_2) {
    return Infinity;
  }
  if (arg_2 === arg) {
    return 0;
  }
  if (arg_2.startsWith(arg)) {
    return 1 + (arg_2.length - arg.length) / 100;
  }
  let local = arg_2.indexOf(arg);
  if (local > 0 && arg.length > 2) {
    return 2 + local / 100;
  }
  if (arg.length < 4) {
    return Infinity;
  }
  let local_2 = fn_3a5e1b54(arg, arg_2.slice(0, arg.length + 1));
  if (local_2 <= Math.floor(arg.length / 4) + (arg.length > 4 ? 1 : 0)) {
    return 3 + local_2;
  }
  return Infinity;
}
function fn_fe0bf7f9(arg, arg_2) {
  let local = arg_2.trim().toLowerCase();
  let local_2 = local
    .replace(/[?#].*$/, "")
    .split("./site/index.html")
    .filter(Boolean);
  let local_3 = (
    local_2.find((arg) => arg.startsWith("@")) ??
    local_2.pop() ??
    local
  ).replace(/^@/, "");
  let local_4 = [
    ...new Set([local_3, local, ...local_54e3822c(local)].map(local_fb85060a)),
  ].filter(Boolean);
  let local_5 = [arg.name, arg.handle, arg.id, ...arg.aliases].map(
    local_fb85060a,
  );
  return Math.min(
    Infinity,
    ...local_4.flatMap((arg, arg_2) =>
      local_5.map((arg) => fn_310d8fce(arg, arg) + (arg_2 > 0 ? 0.05 : 0)),
    ),
  );
}
const local_b792bc7c = (arg, arg_2) => fn_fe0bf7f9(arg, arg_2) < 3;
function fn_b66ad2d8(arg, arg_2, arg_3 = 8) {
  return arg
    .map((arg) => ({
      member: arg,
      far: fn_fe0bf7f9(arg, arg_2),
    }))
    .filter(({ far: arg }) => arg < Infinity)
    .sort(
      (arg, arg_2) =>
        arg.far - arg_2.far || arg_2.member.subs - arg.member.subs,
    )
    .slice(0, arg_3)
    .map(({ member: arg }) => arg);
}
const local_f06debfc_33 = 90;
const local_f06debfc_34 = 280;
const local_f06debfc_35 = 8;
const local_f06debfc_36 = 4;
const local_f06debfc_37 = 40;
function fn_e8305dca(arg, arg_2, arg_3) {
  let local = new Map();
  let local_2 = "";
  let local_3;
  let local_4;
  let local_5;
  let local_6 = () => {
    clearTimeout(local_3);
    local_4?.abort();
    local_5 = undefined;
    local_2 = "";
  };
  arg_3.addEventListener("abort", local_6, {
    once: true,
  });
  let local_7 = (arg, arg_2) => {
    if (local.size >= local_f06debfc_37) {
      local.delete(local.keys().next().value);
    }
    local.set(arg, arg_2);
    arg_2();
  };
  let local_8 = (arg) =>
    new Promise((arg) => {
      local_5 = arg;
      local_3 = setTimeout(arg, arg);
    });
  async function fn(arg, arg_2) {
    await local_8(local_f06debfc_33);
    if (arg_2.aborted) {
      return;
    }
    let local = performance.now();
    let local_2 = await fn_b36015db(arg, false, arg_2);
    if (arg_2.aborted) {
      return;
    }
    if (local_2.channels.length) {
      local_7(arg, {
        members: local_2.channels.map(local_8b3f7642),
        state: local_2.more ? "waiting" : "done",
      });
    }
    if (local_2.more) {
      await local_8(
        Math.max(
          0,
          local_f06debfc_34 - local_f06debfc_33 - (performance.now() - local),
        ),
      );
      if (arg_2.aborted) {
        return;
      }
      let local = local_2.channels;
      local_2 = await fn_b36015db(arg, true, arg_2);
      if (arg_2.aborted) {
        return;
      }
      if (!local_2.channels.length) {
        local_2 = {
          ...local_2,
          channels: local,
        };
      }
    }
    local_7(arg, {
      members: local_2.channels.map(local_8b3f7642),
      state: local_2.isOffline ? "offline" : "done",
    });
  }
  let local_9 = (arg) => {
    local_6();
    local_2 = arg;
    local_4 = new AbortController();
    fn(arg, local_4.signal);
  };
  return {
    stop: local_6,
    look(arg) {
      let local = arg.trim().toLowerCase();
      let local_2 = local.get(local);
      if (
        local !== local_2 &&
        local.length > 1 &&
        (!local_2 || local_2.state !== "done")
      ) {
        local_9(local);
      } else if (local !== local_2) {
        local_6();
      }
      let local_3 = local_2 ?? {
        members: [],
        state: local.length > 1 ? "waiting" : "done",
      };
      let local_4 = fn_b66ad2d8(arg(), arg).filter((arg) =>
        local_b792bc7c(arg, arg),
      );
      let local_5 = [
        ...local_4.slice(
          0,
          local_3.members.length ? local_f06debfc_36 : local_f06debfc_35,
        ),
      ];
      for (let local of local_3.members) {
        let local = arg().find(({ id: arg }) => arg === local.id);
        if (!local_5.some(({ id: arg }) => arg === local.id)) {
          local_5.push(local ?? local);
        }
      }
      if (!local_4.length && local_3.state !== "waiting") {
        local_5.push(
          ...fn_b66ad2d8(arg(), arg).filter(
            ({ id: arg }) => !local_5.some((arg) => arg.id === arg),
          ),
        );
      }
      return {
        members: local_5.slice(0, local_f06debfc_35),
        state: local_3.state,
      };
    },
    hurry() {
      if (!local_2 || local.get(local_2)?.state === "done") {
        return false;
      }
      if (local.get(local_2)?.state === "offline") {
        local_9(local_2);
      }
      local_5?.();
      return true;
    },
  };
}
const local_de353210 =
  "M11 2a9 9 0 105.641 16.01.966.966 0 00.152.197l3.5 3.5a1 1 0 101.414-1.414l-3.5-3.5a1 1 0 00-.197-.153A8.96 8.96 0 0020 11a9 9 0 00-9-9Zm0 2a7 7 0 110 14 7 7 0 010-14Z";
const local_88dd48ec =
  "M17.293 5.293 12 10.586 6.707 5.293a1 1 0 10-1.414 1.414L10.586 12l-5.293 5.293a1 1 0 001.414 1.414L12 13.414l5.293 5.293a1 1 0 001.414-1.414L13.414 12l5.293-5.293a1 1 0 10-1.414-1.414Z";
const local_ab838c2a =
  "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z";
const local_1f852e51 =
  "M12 1C5.925 1 1 5.925 1 12s4.925 11 11 11 11-4.925 11-11S18.075 1 12 1Zm5.707 7.293a1 1 0 010 1.414L10 17.414l-3.707-3.707a1 1 0 111.414-1.414L10 14.586l6.293-6.293a1 1 0 011.414 0Z";
const local_e9b67841 = "Ник блогера";
const local_bb55e070 = "Ничего не нашлось";
const local_7a73f7fc = "Нет подключения к интернету";
const local_f06debfc_38 = 3;
const local_f06debfc_39 = 5;
function fn_2732b617(arg) {
  let local = [1000000000, 1000000, 1000].find((arg) => arg >= arg) ?? 1;
  let local_2 = arg / local;
  let local_3 = local === 1 ? 0 : local_2 < 10 ? 2 : local_2 < 100 ? 1 : 0;
  let local_4 = Math.floor(local_2 * 10 ** local_3 + 0.000001) / 10 ** local_3;
  let local_5 =
    local === 1
      ? {
          one: "подписчик",
          few: "подписчика",
          many: "подписчиков",
          other: "подписчика",
        }[new Intl.PluralRules("ru").select(arg)]
      : "подписчиков";
  return [
    local_4.toLocaleString("ru-RU", {
      maximumFractionDigits: 2,
    }),
    {
      1e9: "млрд",
      1e6: "млн",
      1000: "тыс.",
    }[local],
    local_5,
  ]
    .filter(Boolean)
    .join(" ");
}
const local_01830dac = ({ site: arg, handle: arg_2, subs: arg_3 }) => {
  if (arg === "twitch") {
    return `twitch.tv/${arg_2}`;
  }
  return `@${arg_2}${arg_3 ? ` • ${fn_2732b617(arg_3)}` : ""}`;
};
function fn_24c44e03(arg, arg_2, arg_3) {
  let local = new Image(arg_2, arg_2);
  local.addEventListener("error", arg_3, {
    once: true,
  });
  local.src = local_609068cf(arg.id);
  local.alt = "";
  return local;
}
function fn_31b6a21d(arg, arg_2) {
  let local = fn_0fbadb6a("div", "ne-arena-option");
  local.append(
    fn_24c44e03(arg, 30, arg_2),
    fn_0fbadb6a("span", "ne-arena-option-name", arg.name),
  );
  return local;
}
function fn_0fa686f0(arg, arg_2) {
  let local = fn_0fbadb6a("div", "ne-arena-option ne-arena-option-channel");
  let local_2 = fn_0fbadb6a("span", "ne-arena-option-title");
  local_2.append(fn_0fbadb6a("span", "ne-arena-option-name", arg.name));
  if (arg.verified) {
    local_2.insertAdjacentHTML("beforeend", local_e3412e36(local_1f852e51, 14));
  }
  let local_3 = fn_0fbadb6a("span", "ne-arena-option-text");
  local_3.append(
    local_2,
    fn_0fbadb6a("span", "ne-arena-option-subs", local_01830dac(arg)),
  );
  local.append(fn_24c44e03(arg, 40, arg_2), local_3);
  return local;
}
function fn_6d776bb3() {
  let local = fn_0fbadb6a("div", "ne-arena-option-wait");
  local.innerHTML = "<i></i><span><i></i><i></i></span>";
  return local;
}
function fn_089ea6d2(arg) {
  let local = fn_0fbadb6a("div", "ne-arena-option-notice", arg);
  local.insertAdjacentHTML("afterbegin", local_e3412e36(local_de353210));
  return local;
}
function fn_8da8c14f(arg, arg_2, arg_3) {
  let local = fn_0fbadb6a("button", arg);
  local.type = "button";
  local.tabIndex = -1;
  local.ariaLabel = arg_3;
  local.innerHTML = local_e3412e36(arg_2);
  return local;
}
function fn_8d692e87(arg, arg_2, arg_3) {
  let local = fn_c0bc65fe(fn_0fbadb6a("form", "ne-arena-bar"), arg, arg_3);
  local.innerHTML = `<label class="ne-arena-bar-box"><input class="ne-arena-bar-input" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="search"></label><button class="ne-arena-bar-button" type="submit" aria-label="Поиск">${local_e3412e36(local_de353210)}</button>`;
  let local_2 = local.querySelector("input");
  let local_3 = local.querySelector(".ne-arena-bar-box");
  let local_4 = fn_8da8c14f("ne-arena-bar-back", local_ab838c2a, "Назад");
  local.prepend(local_4);
  let local_5 = document.querySelector(
    "ytd-masthead .ytSearchboxComponentInputBox",
  );
  let local_6 = document.querySelector(
    "ytd-masthead input.ytSearchboxComponentInput",
  );
  let local_7 = document.querySelector(
    "ytd-masthead .ytSearchboxComponentSearchButton",
  );
  let local_8 = fn_c0bc65fe(fn_0fbadb6a("div", "ne-arena-suggest"), arg, arg_3);
  let local_9 = [local_2, ...(local_6 ? [local_6] : [])];
  let local_10 = [local_3, ...(local_5 ? [local_5] : [])].map((arg) =>
    fn_c0bc65fe(
      fn_8da8c14f("ne-arena-clear", local_88dd48ec, "Очистить"),
      arg,
      arg_3,
    ),
  );
  let local_11 =
    local_5 &&
    fn_c0bc65fe(fn_0fbadb6a("span", "ne-arena-glass"), local_5, arg_3);
  if (local_11) {
    local_11.innerHTML = local_e3412e36(local_de353210);
  }
  let local_12 = [];
  let local_13 = [];
  let local_14 = -1;
  let local_15 = "";
  let local_16 = false;
  let local_17 = false;
  let local_18 = new Set();
  let local_19 = () =>
    !local_6 ||
    local_6.getBoundingClientRect().width === 0 ||
    getComputedStyle(local).display !== "none";
  let local_20 = () => {
    if (local_19()) {
      return local_2;
    }
    return local_6;
  };
  let local_21 = (arg) => {
    for (let local of local_9) {
      if (local.value !== arg) {
        local.value = arg;
      }
    }
    local_10.forEach((arg) => arg.toggleAttribute("data-shown", arg !== ""));
  };
  let local_22 = () => {
    if (local_19()) {
      return void local_8.removeAttribute("style");
    }
    let local = (local_5 ?? local_6).getBoundingClientRect();
    Object.assign(local_8.style, {
      left: `${local.left}px`,
      width: `${local.width}px`,
      top: `${local.bottom + 4}px`,
    });
  };
  let local_23 = (arg) => {
    local_14 = arg;
    local_13.forEach((arg, arg_2) =>
      arg.toggleAttribute("data-active", arg_2 === arg),
    );
    local_13[arg]?.scrollIntoView({
      block: "nearest",
    });
  };
  let local_24 = () => {
    local_18.clear();
    local_8.removeAttribute("data-open");
    delete arg.dataset.search;
    local_5?.classList.remove("ytSearchboxComponentInputBoxHasFocus");
    local_28.stop();
    local_17 = false;
  };
  let local_25 = () => {
    (local_19() ? local : local_5)?.animate(
      [
        {
          transform: "none",
        },
        {
          transform: "translateX(-5px)",
        },
        {
          transform: "translateX(4px)",
        },
        {
          transform: "translateX(-2px)",
        },
        {
          transform: "none",
        },
      ],
      {
        duration: 260,
        easing: "ease-out",
      },
    );
  };
  let local_26 = (arg) => {
    local_21(arg.name);
    local_15 = arg.name;
    local_9.forEach((arg) => arg.blur());
    local_24();
    arg_2.pick(arg);
  };
  let local_27 = () => {
    if (!local_15.trim()) {
      local_28.stop();
    }
    let { members: local, state: local_2 } = local_15.trim()
      ? local_28.look(local_15)
      : {
          members: arg_2.suggestions(),
          state: "done",
        };
    let local_3 = local_2 === "waiting" && local.length < local_f06debfc_39;
    let local_4 = local_12[local_14]?.id;
    local_12 = local.filter(({ id: arg }) => !local_18.has(arg));
    local_13 = local_12.map((arg) => {
      let local = () => {
        local_18.add(arg.id);
        if (local_8.hasAttribute("data-open")) {
          local_27();
        }
      };
      if (local_15.trim()) {
        return fn_0fa686f0(arg, local);
      }
      return fn_31b6a21d(arg, local);
    });
    let local_5 = local_3
      ? Array.from(
          {
            length: local_f06debfc_38,
          },
          fn_6d776bb3,
        )
      : local_12.length
        ? []
        : [
            fn_089ea6d2(
              local_2 === "offline" ? local_7a73f7fc : local_bb55e070,
            ),
          ];
    local_8.replaceChildren(...local_13, ...local_5);
    let local_6 = local_12.findIndex(({ id: arg }) => arg === local_4);
    local_23(
      local_6 >= 0 ? local_6 : local_15.trim() && local_12.length ? 0 : -1,
    );
    local_22();
    local_8.toggleAttribute(
      "data-open",
      local_12.length > 0 || local_15.trim() !== "",
    );
    if (local_2 !== "waiting" && local_17) {
      local_17 = false;
      if (!local_12.length) {
        local_25();
      }
    }
  };
  let local_28 = fn_e8305dca(
    arg_2.members,
    () => local_8.hasAttribute("data-open") && local_27(),
    arg_3,
  );
  let local_29 = () => {
    let local = local_12[local_14];
    if (local) {
      return local_26(local);
    }
    local_17 = local_28.hurry();
    if (!local_17) {
      local_25();
    }
  };
  let local_30 = (arg) => {
    local_15 = "";
    if (arg === local_2) {
      arg.dataset.search = "";
    } else {
      local_5?.classList.add("ytSearchboxComponentInputBoxHasFocus");
    }
    arg.select();
    if (!local_16) {
      local_27();
    }
  };
  for (let local of local_9) {
    let { value: local, placeholder: local_2 } = local;
    local.addEventListener("focus", () => local_30(local), {
      signal: arg_3,
    });
    local.addEventListener(
      "click",
      () => !local_8.hasAttribute("data-open") && local_30(local),
      {
        signal: arg_3,
      },
    );
    local.addEventListener(
      "blur",
      () => {
        if (local !== local_2 || !local_19()) {
          local_24();
        }
      },
      {
        signal: arg_3,
      },
    );
    local.addEventListener(
      "input",
      () => {
        local_15 = local.value;
        local_14 = -1;
        local_12 = [];
        local_21(local_15);
        local_27();
      },
      {
        signal: arg_3,
      },
    );
    local.addEventListener(
      "keydown",
      (arg) => {
        if (arg.key === "ArrowDown" || arg.key === "ArrowUp") {
          arg.preventDefault();
          if (!local_12.length) {
            return;
          }
          let local = local_12.length + 1;
          local_23(
            ((local_14 + 1 + (arg.key === "ArrowDown" ? 1 : local - 1)) %
              local) -
              1,
          );
          local_21(local_12[local_14]?.name ?? local_15);
        } else if (arg.key === "Escape") {
          local.blur();
          local_24();
        } else if (arg.key === "Enter") {
          arg.preventDefault();
          local_29();
        }
      },
      {
        signal: arg_3,
      },
    );
    arg_3.addEventListener(
      "abort",
      () => {
        local.value = local;
        local.placeholder = local_2;
        local_24();
      },
      {
        once: true,
      },
    );
  }
  local_10.forEach((arg) => {
    arg.addEventListener("mousedown", (arg) => arg.preventDefault(), {
      signal: arg_3,
    });
    arg.addEventListener(
      "click",
      (arg) => {
        arg.preventDefault();
        local_15 = "";
        local_21("");
        local_20().focus();
        local_27();
      },
      {
        signal: arg_3,
      },
    );
  });
  local_4.addEventListener(
    "click",
    () => {
      local_2.blur();
      local_24();
    },
    {
      signal: arg_3,
    },
  );
  for (let local of [local, local_6?.form]) {
    local?.addEventListener(
      "submit",
      (arg) => {
        arg.preventDefault();
        return local === local && local_29();
      },
      {
        signal: arg_3,
      },
    );
  }
  local_7?.addEventListener(
    "click",
    (arg) => {
      arg.preventDefault();
      local_29();
    },
    {
      signal: arg_3,
      capture: true,
    },
  );
  local_7?.addEventListener("mousedown", (arg) => arg.preventDefault(), {
    signal: arg_3,
  });
  local_8.addEventListener("mousedown", (arg) => arg.preventDefault(), {
    signal: arg_3,
  });
  local_8.addEventListener(
    "click",
    (arg) => {
      let local = local_13.findIndex((arg) => arg.contains(arg.target));
      if (local_12[local]) {
        local_26(local_12[local]);
      }
    },
    {
      signal: arg_3,
    },
  );
  document.addEventListener(
    "keydown",
    (arg) => {
      if (
        arg.ctrlKey ||
        arg.metaKey ||
        arg.altKey ||
        arg.key.length !== 1 ||
        arg.target instanceof HTMLInputElement
      ) {
        return;
      }
      let local = local_20();
      local.focus();
      local.select();
    },
    {
      signal: arg_3,
    },
  );
  addEventListener(
    "resize",
    () => local_8.hasAttribute("data-open") && local_22(),
    {
      signal: arg_3,
    },
  );
  return {
    invite() {
      for (let local of local_9) {
        local.placeholder = local_e9b67841;
      }
      if (local_19()) {
        return;
      }
      local_16 = true;
      local_6.focus({
        preventScroll: true,
      });
      local_16 = false;
    },
    refuse: local_25,
  };
}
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
const local_ae2e39d3 = (arg) => {
  if (arg) {
    return `@${arg}`;
  }
  return local_1c831324.nameless;
};
const local_46f24ea6 = {
  out: "Выйти",
  title: "Войдите, чтобы голосовать",
  body: "Голосовать можно только с аккаунтом ИТД: у каждого по одному голосу за блогера.",
};
const local_005fc0e3 = "ne-arena-pending";
function fn_2204efe3(arg) {
  let local = fn_6aaf1aa7();
  let local_2 = local.querySelector("input[name=return]");
  local.addEventListener("submit", () => {
    local_2.value = `/?arena=${encodeURIComponent(arg.id)}`;
    try {
      sessionStorage.setItem(local_005fc0e3, JSON.stringify(arg));
    } catch {}
  });
  fn_452a37f5({
    label: local_46f24ea6.title,
    content: fn_460b1066(
      "div",
      "ne-signin-dialog",
      fn_460b1066("p", "ne-signin-dialog-body", local_46f24ea6.body),
      local,
    ),
  });
  local.querySelector("button").focus();
}
function fn_33650bad() {
  try {
    let local = sessionStorage.getItem(local_005fc0e3);
    sessionStorage.removeItem(local_005fc0e3);
    if (local) {
      return JSON.parse(local);
    }
    return undefined;
  } catch {
    return;
  }
}
async function fn_cd79bd72(arg) {
  let {
    signIn: local,
    signedIn: local_2,
    name: local_3,
    emoji: local_4,
  } = await arg;
  let local_5 = document.querySelector("ytd-masthead #end");
  if (!local || !local_5) {
    return;
  }
  let local_6 = fn_460b1066("div", "ne-arena-account");
  let local_7 = () => local_6.replaceChildren(fn_6aaf1aa7());
  if (local_2) {
    let local = fn_460b1066("button", "ne-signin-out", local_46f24ea6.out);
    local.type = "button";
    local.addEventListener("click", () => {
      local.disabled = true;
      fetch("/auth/itd/logout", {
        method: "POST",
      }).then(local_7, () => (local.disabled = false));
    });
    local_6.append(
      fn_460b1066(
        "p",
        "ne-signin-who",
        fn_460b1066("span", "ne-signin-name", local_ae2e39d3(local_3)),
        fn_460b1066("span", "ne-signin-emoji", local_4 ?? ""),
        local,
      ),
    );
  } else {
    local_7();
  }
  local_5.prepend(local_6);
}
function fn_7713826c() {
  let local = navigator.audioSession;
  if (local) {
    local.type = "playback";
  }
  return new AudioContext();
}
const local_0859979b =
  "data:audio/wav;base64,UklGRkQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==";
async function fn_c53905fb() {
  let local = navigator.getAutoplayPolicy?.("mediaelement");
  if (local !== undefined) {
    return local === "allowed";
  }
  return new Audio(local_0859979b).play().then(
    () => true,
    () => false,
  );
}
const local_d0fe0a64 = "/events/arena/sounds/";
const local_f06debfc_40 = 4;
const local_017f66b6 = ["bite", "pop"];
const local_f06debfc_41 = 0.55;
const local_f06debfc_42 = 0.04;
const local_f06debfc_43 = 0.07;
function fn_b9b09a0f(arg, arg_2) {
  let local = new Map();
  let local_2 = new Map();
  let local_3;
  let local_4;
  let local_5 = arg;
  let local_6 = -1;
  let local_7 = async (arg, arg_2) => {
    let local = await fetch(`${local_d0fe0a64}${arg}-${arg_2}.mp3`, {
      signal: arg_2,
    });
    if (!local.ok) {
      return;
    }
    let local_2 = await local_3.decodeAudioData(await local.arrayBuffer());
    local.set(arg, [...(local.get(arg) ?? []), local_2]);
  };
  let local_8 = () => {
    if (!local_5) {
      return;
    }
    if (!local_3) {
      local_3 = fn_7713826c();
      local_4 = local_3.createGain();
      local_4.gain.value = local_5 ? local_f06debfc_41 : 0;
      local_4.connect(local_3.destination);
      for (let local of local_017f66b6) {
        for (let local = 1; local <= local_f06debfc_40; local++) {
          local_7(local, local).catch(() => {});
        }
      }
    }
    if (local_3.state === "suspended") {
      local_3.resume();
    }
  };
  for (let local of ["pointerup", "keydown"]) {
    addEventListener(local, local_8, {
      capture: true,
      signal: arg_2,
    });
  }
  fn_c53905fb().then((arg) => arg && !arg_2.aborted && local_8());
  arg_2.addEventListener("abort", () => void local_3?.close(), {
    once: true,
  });
  return {
    play(arg, arg_2 = 1) {
      if (
        !local_5 ||
        !local_3 ||
        local_3.state !== "running" ||
        document.hidden ||
        local_3.currentTime - local_6 < local_f06debfc_43
      ) {
        return;
      }
      let local = local.get(arg) ?? [];
      let local_2 = local.filter((arg) => arg !== local_2.get(arg));
      let local_3 = (local_2.length ? local_2 : local)[
        Math.floor(Math.random() * (local_2.length || local.length))
      ];
      if (!local_3) {
        return;
      }
      local_6 = local_3.currentTime;
      local_2.set(arg, local_3);
      let local_4 = local_3.createBufferSource();
      local_4.buffer = local_3;
      local_4.playbackRate.value = local_0bf0d85a(
        1 - local_f06debfc_42,
        1 + local_f06debfc_42,
      );
      let local_5 = local_3.createGain();
      local_5.gain.value = local_8a86955d(arg_2, 0, 1);
      local_4.connect(local_5).connect(local_4);
      local_4.start();
    },
    isOn: () => local_5,
    toggle() {
      local_5 = !local_5;
      local_8();
      local_4?.gain.setTargetAtTime(
        local_5 ? local_f06debfc_41 : 0,
        local_3.currentTime,
        0.02,
      );
      return local_5;
    },
  };
}
const local_a85fe671 = () => {
  if (matchMedia(local_b363d0f5).matches) {
    return 3;
  }
  return 5;
};
var local_b363d0f5 = "(max-width: 656px)";
const local_fe23c347 =
  "M7.5 21H2V9h5.5v12Zm7.25-18h-5.5v18h5.5V3ZM22 11h-5.5v10H22V11Z";
const local_ad3eac4c =
  "m18 9.28-6.35 6.35-6.36-6.35.71-.71 5.65 5.65 5.65-5.65.7.71Z";
function fn_8109a9cc(arg, arg_2, arg_3, arg_4, arg_5) {
  let local = fn_3f5ba14e("arena-stats", {
    isOpen: !matchMedia(local_b363d0f5).matches,
  });
  let local_2 = fn_0fbadb6a("section", "ne-arena-stats");
  let local_3 = fn_0fbadb6a("button", "ne-arena-stats-toggle");
  local_3.type = "button";
  local_3.innerHTML = `${local_e3412e36(local_fe23c347, 20)}<span>Топ</span>${local_e3412e36(local_ad3eac4c, 20)}`;
  let local_4 = fn_0fbadb6a("div", "ne-arena-stats-body");
  local_2.append(local_3, local_4);
  arg.append(local_2);
  let local_5 = "";
  let local_6 = (arg, arg_2, arg_3) => {
    let local = arg_3();
    let local_2 = fn_0fbadb6a("ol", "ne-arena-stats-list");
    for (let { id: local, count: local_2 } of arg_3) {
      let local = local.get(local);
      if (!local) {
        continue;
      }
      let local_2 = fn_0fbadb6a("li", "ne-arena-stats-row");
      let local_3 = fn_0fbadb6a("img", "");
      local_3.src = local_609068cf(local);
      local_3.alt = "";
      local_3.width = 24;
      local_3.height = 24;
      local_2.append(
        local_3,
        fn_0fbadb6a("span", "ne-arena-stats-name", local.name),
        fn_0fbadb6a(
          "span",
          "ne-arena-stats-count",
          local_2.toLocaleString("ru-RU"),
        ),
      );
      local_2.append(local_2);
    }
    if (!local_2.children.length) {
      return [];
    }
    let local_3 = fn_0fbadb6a("div", "ne-arena-stats-head");
    local_3.append(fn_0fbadb6a("h3", "", arg), fn_0fbadb6a("span", "", arg_2));
    let local_4 = fn_0fbadb6a("div", "ne-arena-stats-part");
    local_4.append(local_3, local_2);
    return [local_4];
  };
  let local_7 = () => {
    local_2.toggleAttribute("data-open", local.value.isOpen);
    local_3.setAttribute("aria-expanded", String(local.value.isOpen));
    let local = [...arg_2.balls.values()]
      .filter((arg) => arg.piece < 0)
      .sort((arg, arg_2) => arg_2.r - arg.r)
      .slice(0, local_a85fe671())
      .map(({ i: arg, id: arg_2 }) => ({
        id: arg_2,
        count: arg_2.tallies.get(arg)?.entries ?? 0,
      }));
    let local_2 = [...arg_2.tallies]
      .filter(([, arg]) => arg.eaten > 0)
      .sort((arg, arg_2) => arg_2[1].eaten - arg[1].eaten)
      .slice(0, local_a85fe671())
      .map(([arg, { eaten: arg_2 }]) => ({
        id: arg_2.idOf(arg),
        count: arg_2,
      }));
    let local_3 = JSON.stringify([local, local_2]);
    if (local_3 !== local_5) {
      local_5 = local_3;
      local_4.replaceChildren(
        ...local_6("Самые большие", "вписали", local),
        ...local_6("Чаще всех съедали", "раз", local_2),
      );
    }
    local_2.hidden = !arg_4() || !local_4.children.length;
  };
  local_3.addEventListener(
    "click",
    () => {
      local.value.isOpen = !local.value.isOpen;
      local.save();
      local_7();
    },
    {
      signal: arg_5,
    },
  );
  fn_1f4cd452(1000, arg_5, local_7);
  local_7();
}
const local_f06debfc_44 = 2;
const local_f06debfc_45 = 19;
const local_f06debfc_46 = 45;
function fn_73f03d2f(arg, arg_2, arg_3) {
  let local = arg.getContext("2d");
  let local_2 = local_f06debfc_44;
  let local_3 = 1;
  let local_4 = 0;
  let local_5 = 0;
  let local_6 = () => {
    let local = innerWidth;
    let local_2 = innerHeight;
    local_3 = local_8a86955d(devicePixelRatio, 1, local_2);
    if (local * local_2 > 2400000) {
      local_3 = Math.min(local_3, 1.5);
    }
    arg.width = Math.round(local * local_3);
    arg.height = Math.round(local_2 * local_3);
    arg_2.view.width = local;
    arg_2.view.height = local_2;
  };
  local_6();
  addEventListener("resize", local_6, {
    signal: arg_3,
  });
  return {
    ctx: local,
    canvas: arg,
    begin() {
      local.setTransform(local_3, 0, 0, local_3, 0, 0);
      local.clearRect(0, 0, arg_2.view.width, arg_2.view.height);
    },
    density: () => local_3,
    watch(arg) {
      if (arg > 100) {
        return;
      }
      local_4 += arg;
      if (++local_5 < local_f06debfc_46) {
        return;
      }
      if (local_4 / local_5 > local_f06debfc_45 && local_3 > 1) {
        local_2 = Math.max(1, local_3 * 0.75);
        local_6();
      }
      local_4 = 0;
      local_5 = 0;
    },
  };
}
const local_f06debfc_47 = 200;
const local_16468f59 = {
  least: 60,
  most: 1200,
};
const local_f06debfc_48 = 3.1;
const local_f06debfc_49 = 6;
const local_f06debfc_50 = 1600;
function fn_a8ebd498(arg, arg_2) {
  let local = new Map();
  for (let [local, local_2, local_3, local_4, local_5, local_6] of arg.b) {
    local.set(local_00395157(local, local_6), {
      x: local_2,
      y: local_3,
      r: local_4,
      flags: local_5,
    });
  }
  let local_2 = new Map();
  for (let local of arg.e) {
    if (local.k === "eat") {
      local_2.set(local_00395157(local.b), local_00395157(local.a));
    }
  }
  return {
    at: arg_2,
    tick: arg,
    poses: local,
    eaters: local_2,
  };
}
const local_ca4763cf = (arg, arg_2, arg_3, arg_4, arg_5) => {
  let local = arg_5 * arg_5;
  let local_2 = local * arg_5;
  return (
    (2 * local_2 - 3 * local + 1) * arg +
    (local_2 - 2 * local + arg_5) * arg_2 +
    (-2 * local_2 + 3 * local) * arg_3 +
    (local_2 - local) * arg_4
  );
};
function fn_30adacd1() {
  let local = [];
  let local_2 = 0;
  let local_3 = -1;
  let local_4 = local_f06debfc_47;
  let local_5 = 0;
  let local_6 = 0;
  let local_7 = () => {
    let local = [];
    while (local_3 + 1 < local.length && local[local_3 + 1].at <= local_2) {
      local.push(local[++local_3]);
    }
    let local_2 = local_3 - 1;
    if (local_2 > 0) {
      local.splice(0, local_2);
      local_3 -= local_2;
    }
    return local;
  };
  return {
    push(arg, arg_2) {
      let local = local.at(-1);
      if (!local) {
        local.push(fn_a8ebd498(arg, arg_2));
        local_2 = arg_2;
        local_5 = arg_2;
        local_6 = arg.t;
        return;
      }
      let local_2 = Math.max(1, arg.t - local.tick.t);
      if (arg_2 - local_5 > local_16468f59.least) {
        let local = (arg_2 - local_5) / Math.max(1, arg.t - local_6);
        if (local > local_16468f59.least && local < local_16468f59.most) {
          local_4 += (local - local_4) * 0.08;
        }
        local_5 = arg_2;
        local_6 = arg.t;
      }
      let local_3 = local.at + local_4 * local_2;
      let local_4 =
        Math.abs(arg_2 - local_3) > local_4 * local_f06debfc_49
          ? Math.max(arg_2, local.at + 1)
          : local_3 + (arg_2 - local_3) * 0.08;
      local.push(fn_a8ebd498(arg, local_4));
    },
    advance(arg) {
      let local = local.at(-1);
      if (!local) {
        return [];
      }
      let local_2 = local.at - local_2;
      let local_3 = local_4 * local_f06debfc_48;
      if (local_2 > local_4 * local_f06debfc_49) {
        local_2 = local.at - local_3;
      } else {
        local_2 = Math.min(
          local.at,
          local_2 +
            arg * local_8a86955d(1 + (local_2 - local_3) / 900, 0.6, 1.35),
        );
      }
      return local_7();
    },
    skip() {
      local_2 = Math.max(local_2, local.at(-1)?.at ?? 0);
      return local_7();
    },
    sample(arg, arg_2) {
      let local = local[local_3];
      let local_2 = local?.poses.get(arg);
      if (!local || !local_2) {
        return false;
      }
      let local_3 = local[local_3 + 1];
      let local_4 = local_3?.eaters.get(arg);
      let local_5 =
        local_3?.poses.get(arg) ??
        (local_4 === undefined ? undefined : local_3?.poses.get(local_4));
      arg_2.flags = local_2.flags;
      if (
        !local_3 ||
        !local_5 ||
        local_fb980803(local_5.x - local_2.x, local_5.y - local_2.y) >
          local_f06debfc_50
      ) {
        arg_2.x = local_2.x;
        arg_2.y = local_2.y;
        arg_2.r = local_2.r;
        return true;
      }
      let local_6 = local_3.at - local.at;
      let local_7 = local_8a86955d((local_2 - local.at) / local_6, 0, 1);
      let local_8 = local[local_3 - 1];
      let local_9 = local[local_3 + 2];
      let local_10 = local_8?.poses.get(arg);
      let local_11 =
        local_4 === undefined ? local_9?.poses.get(arg) : undefined;
      let local_12 =
        local_10 &&
        local_fb980803(local_10.x - local_2.x, local_10.y - local_2.y) <
          local_f06debfc_50
          ? local_6 / (local_3.at - local_8.at)
          : 0;
      let local_13 =
        local_11 &&
        local_fb980803(local_11.x - local_2.x, local_11.y - local_2.y) <
          local_f06debfc_50
          ? local_6 / (local_9.at - local.at)
          : 0;
      let local_14 = local_5.x - local_2.x;
      let local_15 = local_5.y - local_2.y;
      arg_2.x = local_ca4763cf(
        local_2.x,
        local_12 ? (local_5.x - local_10.x) * local_12 : local_14,
        local_5.x,
        local_13 ? (local_11.x - local_2.x) * local_13 : local_14,
        local_7,
      );
      arg_2.y = local_ca4763cf(
        local_2.y,
        local_12 ? (local_5.y - local_10.y) * local_12 : local_15,
        local_5.y,
        local_13 ? (local_11.y - local_2.y) * local_13 : local_15,
        local_7,
      );
      arg_2.r =
        local_2.r +
        ((local_4 === undefined ? local_5.r : local_2.r) - local_2.r) * local_7;
      return true;
    },
  };
}
const local_f06debfc_51 = 5;
function fn_b366b174(arg) {
  let local = fn_30adacd1();
  let local_2 = new Map();
  let local_3 = new Map();
  let local_4 = new Map();
  let local_5 = new Set();
  let local_6 = arg.balls;
  let local_7 = [...local_6];
  let local_8 = [];
  let local_9;
  let local_10 = {
    x: 0,
    y: 0,
    r: 0,
    flags: 0,
  };
  let local_11 = {
    width: arg.w,
    height: arg.h,
    balls: local_2,
    food: local_3,
    captives: local_4,
    tallies: new Map(),
    bounds: [0, 0, arg.w, arg.h],
    viewers: 0,
    incident: null,
    guests: () => local_8,
    indexOf: (arg) => {
      if (arg) {
        return local_7.indexOf(arg);
      }
      return -1;
    },
    idOf: (arg) => local_7[arg] ?? "",
    whole: (arg) =>
      local_2.get(local_00395157(arg)) ??
      [...local_2.values()].find((arg) => arg.i === arg),
    on(arg, arg_2) {
      local_5.add(arg);
      arg_2.addEventListener("abort", () => local_5.delete(arg), {
        once: true,
      });
    },
    receive(arg, arg_2) {
      local.push(arg, arg_2);
      if (document.hidden) {
        for (let local of local.skip()) {
          fn_8(local, true);
        }
      }
    },
    step(arg) {
      let local = local.advance(arg * 1000);
      let local_2 = local.length > 4;
      for (let local of local) {
        fn_8(local, local_2);
      }
      for (let local of local_2.values()) {
        fn_2(local, arg);
      }
      for (let local of local_3.values()) {
        local.age += arg;
        let local = 1 - Math.exp(-arg * 6);
        local.x += (local.toX - local.x) * local;
        local.y += (local.toY - local.y) * local;
      }
      for (let local of local_4.values()) {
        local.k = Math.min(1, local.k + arg / 0.5);
      }
    },
  };
  function fn(arg, arg_2, arg_3, arg_4) {
    let local = {
      ...arg_4,
      key: arg,
      i: arg_2,
      piece: arg_3,
      id: local_11.idOf(arg_2),
      vx: 0,
      vy: 0,
      rim: fn_6f20d5aa(),
      shown: 0,
      dx: 0,
      dy: 0,
      lookX: 0,
      lookY: 0,
      swell: 0,
      isVisible: false,
      scale: 1,
    };
    local_2.set(arg, local);
    return local;
  }
  function fn_2(arg, arg_2) {
    let { x: local, y: local_2 } = arg;
    if (local.sample(arg.key, local_10)) {
      arg.x = local_10.x;
      arg.y = local_10.y;
      arg.r += (local_10.r - arg.r) * (1 - Math.exp(-arg_2 * 7));
      arg.flags = local_10.flags;
    }
    if (arg_2 > 0) {
      let local = 1 - Math.exp(-arg_2 * 10);
      arg.vx +=
        (local_8a86955d((arg.x - local) / arg_2, -4000, 4000) - arg.vx) * local;
      arg.vy +=
        (local_8a86955d((arg.y - local_2) / arg_2, -4000, 4000) - arg.vy) *
        local;
    }
    arg.shown = Math.min(1, arg.shown + arg_2 / 0.35);
    let local_3 = Math.exp(-arg_2 * local_f06debfc_51);
    arg.dx *= local_3;
    arg.dy *= local_3;
    arg.swell *= Math.exp(-arg_2 * 3.2);
  }
  function fn_3({ x: arg, y: arg_2 }) {
    let local;
    let local_2 = Infinity;
    for (let local of local_2.values()) {
      let local = Math.hypot(local.x - arg, local.y - arg_2) - local.r;
      if (local < local_2) {
        local_2 = local;
        local = local;
      }
    }
    if (local_2 < 90) {
      return local;
    }
  }
  function fn_4(arg) {
    let local = fn_3(arg);
    if (local?.isVisible) {
      local_3b12a740_2(
        local.rim,
        Math.atan2(arg.y - local.y, arg.x - local.x),
        0.7,
        2.4,
      );
    }
  }
  function fn_5([arg, arg_2, arg_3, arg_4]) {
    let local = local_3.get(arg);
    if (local) {
      Object.assign(local, {
        toX: arg_2,
        toY: arg_3,
        kind: arg_4,
      });
    } else {
      local_3.set(arg, {
        id: arg,
        x: arg_2,
        y: arg_3,
        kind: arg_4,
        toX: arg_2,
        toY: arg_3,
        age: 0,
      });
    }
  }
  function fn_6(arg, arg_2) {
    let local = (arg) => {
      let local = local_3.get(arg);
      local_3.delete(arg);
      if (local && !arg_2) {
        fn_4(local);
      }
    };
    if (arg.f) {
      let local = new Set(arg.f.map(([arg]) => arg));
      for (let local of [...local_3.keys()]) {
        if (!local.has(local)) {
          local(local);
        }
      }
      arg.f.forEach(fn_5);
    }
    arg["f+"]?.forEach(fn_5);
    arg["f-"]?.forEach(local);
  }
  function fn_7(arg) {
    let local = local_7;
    local_8 = arg;
    local_7 = [...local_6];
    for (let { i: local, id: local_2 } of arg) {
      local_7[local] = local_2;
    }
    for (let [local, local_2] of local_2) {
      if (local[local_2.i] !== local_7[local_2.i]) {
        local_2.delete(local);
      }
    }
  }
  function fn_8({ tick: arg, poses: arg_2 }, arg_3) {
    for (let local of arg.e) {
      if (local.k !== "eat") {
        continue;
      }
      let local = local_11.whole(local.b);
      let local_2 = local_11.whole(local.a);
      let local_3 = local_2?.r || 1;
      local_4.set(local.b, {
        i: local.b,
        by: local.a,
        pressure: 0,
        left: 60,
        k: local && local_2 && !arg_3 ? 0 : 1,
        r: local?.r ?? 0,
        fromX: local && local_2 ? (local.x - local_2.x) / local_3 : 0,
        fromY: local && local_2 ? (local.y - local_2.y) / local_3 : 0,
      });
    }
    fn_6(arg, arg_3);
    if (arg.guests !== local_8) {
      fn_7(arg.guests);
    }
    if (arg.n !== local_9) {
      local_9 = arg.n;
      local_11.tallies = new Map(
        arg.n.map(([arg, arg_2, arg_3]) => [
          arg,
          {
            entries: arg_2,
            eaten: arg_3,
          },
        ]),
      );
    }
    for (let [
      local,
      local_2,
      local_3,
      local_4,
      local_5,
      local_6 = -1,
    ] of arg.b) {
      let local = local_00395157(local, local_6);
      if (local_2.has(local)) {
        continue;
      }
      let local_2 = fn(local, local, local_6, {
        x: local_2,
        y: local_3,
        r: local_4,
        flags: local_5,
      });
      let local_3 = local_4.get(local);
      let local_4 = arg.e.find((arg) => arg.k === "free" && arg.i === local);
      let local_5 = local_3 && local_11.whole(local_3.by);
      let local_6 =
        local_4 && local_5
          ? local_5
          : local_6 >= 0
            ? local_2.get(local_00395157(local))
            : undefined;
      if (local_6 && !arg_3) {
        local_2.dx = local_6.x - local_2;
        local_2.dy = local_6.y - local_3;
        local_2.shown = 0.5;
        local_3b12a740_2(local_2.rim, Math.random() * 6, 1.6, 4);
      }
    }
    for (let local of [...local_2.keys()]) {
      if (!arg_2.has(local)) {
        local_2.delete(local);
      }
    }
    let local = new Set();
    for (let [local, local_2, local_3, local_4] of arg.inside) {
      local.add(local);
      let local = local_4.get(local);
      if (local) {
        Object.assign(local, {
          by: local_2,
          pressure: local_3,
          left: local_4,
        });
      } else {
        local_4.set(local, {
          i: local,
          by: local_2,
          pressure: local_3,
          left: local_4,
          k: 1,
          r: 0,
          fromX: 0,
          fromY: 0,
        });
      }
    }
    for (let local of [...local_4.keys()]) {
      if (!local.has(local)) {
        local_4.delete(local);
      }
    }
    local_11.bounds = arg.bounds;
    local_11.width = Math.max(arg.w, arg.bounds[2]);
    local_11.height = Math.max(arg.h, arg.bounds[3]);
    local_11.viewers = arg.v;
    local_11.incident = arg.ev;
    if (!arg_3) {
      for (let local of arg.e) {
        for (let local of local_5) {
          local(local, local_11);
        }
      }
    } else {
      for (let local of arg.e) {
        if (local.k === "winner") {
          for (let local of local_5) {
            local(local, local_11);
          }
        }
      }
    }
  }
  local_11.receive(arg.tick, performance.now());
  for (let local of local.skip()) {
    fn_8(local, true);
  }
  for (let local of local_2.values()) {
    local.shown = 1;
  }
  return local_11;
}
const local_f06debfc_52 = 28;
const local_f06debfc_53 = 360;
const local_f06debfc_54 = 900;
const local_f06debfc_55 = 5200;
const local_f06debfc_56 = 5000;
const local_f06debfc_57 = 4;
const local_f06debfc_58 = 7;
const local_f06debfc_59 = 180000;
const local_961886f2 =
  "m7 8 5.146-5.146a.5.5 0 0 1 .854.353v17.586a.5.5 0 0 1-.854.353L7 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h3Zm8-3a7 7 0 1 1 0 14v-2a5 5 0 0 0 0-10V5Z";
const local_cb1f8040 =
  "M12.146 2.857 7 8.004H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h3l5.146 5.146a.5.5 0 0 0 .854-.353V3.21a.5.5 0 0 0-.854-.354ZM20.5 15.5l-2-2-2 2L15 14l2-2-2-2 1.5-1.5 2 2 2-2L22 10l-2 2 2 2-1.5 1.5Z";
const local_ee8360f9 = [
  [-34, -46, 0],
  [-8, -60, 120],
  [22, -50, 240],
  [-48, -18, 360],
  [40, -30, 480],
  [6, -38, 600],
  [-22, -64, 720],
  [30, -62, 840],
];
const local_88dd48ec_2 =
  "M17.293 5.293 12 10.586 6.707 5.293a1 1 0 10-1.414 1.414L10.586 12l-5.293 5.293a1 1 0 001.414 1.414L12 13.414l5.293 5.293a1 1 0 001.414-1.414L13.414 12l5.293-5.293a1 1 0 10-1.414-1.414Z";
const local_b363d0f5_2 = "(max-width: 656px)";
function fn_6973b8a9(arg) {
  let local = Math.ceil(arg / 60);
  return `Новый канал можно добавить через ${arg < 60 ? `${Math.max(1, arg)} с` : local < 60 ? `${local} мин` : `${Math.ceil(local / 60)} ч`}`;
}
function fn_188f16f8({
  hello: arg,
  members: arg_2,
  arrival: arg_3,
  cards: arg_4,
  signal: arg_5,
  close: arg_6,
}) {
  let local = document.documentElement;
  let local_2 = new Map(arg_2.map((arg) => [arg.id, arg]));
  let local_3 = fn_3f5ba14e("arena", {
    mine: "",
    isLoud: true,
  });
  if (arg_3 && local_2.has(arg_3)) {
    local_3.value.mine = arg_3;
  }
  let local_4 = fn_7717dd8d();
  let local_5 = fn_3c08188e();
  let local_6 = fn_b366b174(arg);
  let local_7 = fn_64807902(local_6);
  let local_8 = fn_0fbadb6a("div", "ne-arena");
  let local_9 = fn_0fbadb6a("canvas", "ne-arena-canvas");
  local_8.append(local_9);
  fn_c0bc65fe(local_8, document.body, arg_5);
  let local_10 = fn_73f03d2f(local_9, local_7, arg_5);
  let { ctx: local_11 } = local_10;
  let local_12 = fn_97ca4d9a();
  for (let local of fn_df163f48(local_f06debfc_52)) {
    local_12.addThumb(
      fn_acc9ddb4(local, local.naturalWidth, local.naturalHeight),
    );
  }
  let local_13 = fn_7c411ae7(arg_2, arg_5);
  let local_14 = fn_b9b09a0f(local_3.value.isLoud, arg_5);
  let local_15 = fn_85ac24d5();
  let local_16 = fn_d0189dd8(local_6, local_13);
  let local_17 = fn_ec256294(local_6, local_12);
  let local_18 = fn_d3036093(local_6, local_9);
  let local_19 = local_6.indexOf(local_3.value.mine);
  let local_20 = fn_8f30d0b7(local_6, local_7, () => local_19);
  fn_acb3ffde(local_6, local_7, local_14, arg_5);
  let local_21 = fn_789d20d1(
    local_8,
    local_6,
    local_7,
    local_13,
    local_14,
    arg_5,
  );
  let local_22 = arg_4();
  for (let { id: local } of local_22) {
    local_13.of(local)?.want();
  }
  let local_23;
  let local_24 = () => !local_23 && local.dataset.neField === "on";
  let local_25 = () => [...arg_2, ...local_6.guests().map(local_8b3f7642)];
  let local_26 = new Map();
  let local_27 = () => {
    let local = new Map(
      local_25()
        .filter(({ site: arg }) => arg === "youtube")
        .map((arg) => [arg.id, arg]),
    );
    let local_2 = [...local_6.balls.values()]
      .sort((arg, arg_2) => arg_2.r - arg.r)
      .map(({ id: arg }) => arg);
    let local_3 = performance.now();
    let local_4 = [...local_26]
      .filter(([, arg]) => local_3 - arg < local_f06debfc_59)
      .sort((arg, arg_2) => arg_2[1] - arg[1])
      .map(([arg]) => arg);
    let local_5 = local_2.filter((arg) => local.has(arg));
    return [
      ...new Set([
        ...local_5.slice(0, local_f06debfc_57),
        ...local_4.filter((arg) => local.has(arg)),
        ...local_5,
      ]),
    ]
      .slice(0, local_f06debfc_58)
      .map((arg) => local.get(arg));
  };
  let local_28 = 0;
  async function fn(arg, arg_2) {
    let local = await fn_52c0669e("add", {
      id: arg.id,
    });
    if (arg_5.aborted || arg_2 !== local_28) {
      return -1;
    }
    if (local.status === 401) {
      fn_2(arg);
      return -1;
    }
    if (local.status !== 200) {
      local_29.refuse();
      if (local.status === 429) {
        fn_02908f21(fn_6973b8a9(local.wait ?? 0));
      } else if (local.status !== 410) {
        fn_02908f21("Не получилось добавить канал");
      }
      return -1;
    }
    let local_2 = performance.now() + local_f06debfc_56;
    let local_3 = local.id ?? arg.id;
    while (
      local_6.indexOf(local_3) < 0 &&
      performance.now() < local_2 &&
      arg_2 === local_28
    ) {
      await fn_7c63a809(60, arg_5);
    }
    if (arg_2 === local_28) {
      return local_6.indexOf(local_3);
    }
    return -1;
  }
  function fn_2(arg) {
    local_5 = Promise.resolve({
      signIn: true,
      signedIn: false,
    });
    fn_2204efe3(arg);
  }
  async function fn_3(arg) {
    let local = ++local_28;
    let { signIn: local_2, signedIn: local_3 } = await local_5;
    if (local_2 && !local_3) {
      return fn_2204efe3(arg);
    }
    try {
      let local = local_6.indexOf(arg.id);
      let local_2 = local < 0 ? await fn(arg, local) : local;
      if (local_2 >= 0) {
        await fn_4(local_2, local);
      }
    } catch {}
  }
  async function fn_4(arg, arg_2) {
    let local = local_6.idOf(arg);
    local_19 = arg;
    local_3.value.mine = local;
    local_3.save();
    local_20.watch(
      arg,
      performance.now(),
      local_f06debfc_54 + local_f06debfc_55,
      true,
    );
    if (local_6.whole(arg)) {
      await fn_7c63a809(local_f06debfc_54, arg_5);
    }
    let local_2 = await fn_52c0669e("vote", {
      id: local,
    });
    if (local_2.status === 429 && local_2.wait && arg_2 === local_28) {
      await fn_7c63a809(local_2.wait * 1000, arg_5);
      if (arg_2 === local_28) {
        local_2 = await fn_52c0669e("vote", {
          id: local,
        });
      }
    }
    if (arg_5.aborted) {
      return;
    }
    let local_3 =
      local_2.status === 401 && local_25().find((arg) => arg.id === local);
    if (local_3) {
      fn_2(local_3);
    }
    if (local_2.status === 200 && arg_2 === local_28) {
      local_20.watch(arg, performance.now(), local_f06debfc_55, true);
    }
    if (local_2.status === 200 && local_2.grew) {
      local_16.gained(arg);
    } else if (local_2.status === 200 && local_2.grew === false) {
      fn_02908f21("Ваш голос за этот канал уже засчитан");
    }
  }
  fn_8109a9cc(
    local_8,
    local_6,
    () => new Map(local_25().map((arg) => [arg.id, arg])),
    () => local_24() && !local_21.isOn(),
    arg_5,
  );
  let local_29 = fn_8d692e87(
    local_8,
    {
      members: local_25,
      pick: (arg) => void fn_3(arg),
      suggestions: local_27,
    },
    arg_5,
  );
  let local_30 = fn_c56bc133(
    local_9,
    local_7,
    {
      tap: (arg, arg_2) => {
        if (local_24() && local_21.isOn()) {
          local_21.glance(arg, arg_2);
        }
      },
      moved: () => local_20.hands(performance.now()),
      canMove: () => local_24() && !local_21.isOn(),
    },
    arg_5,
  );
  let local_31 = fn_0fbadb6a("div", "ne-arena-tools");
  let local_32 = fn_0fbadb6a("button", "ne-arena-tool");
  let local_33 = fn_0fbadb6a("button", "ne-arena-tool");
  local_32.type = "button";
  local_33.type = "button";
  let local_34 = () =>
    void (local_32.innerHTML = local_e3412e36(
      local_14.isOn() ? local_961886f2 : local_cb1f8040,
    ));
  local_34();
  local_33.innerHTML = local_e3412e36(local_88dd48ec_2);
  local_32.addEventListener(
    "click",
    () => {
      local_3.value.isLoud = local_14.toggle();
      local_3.save();
      local_34();
    },
    {
      signal: arg_5,
    },
  );
  local_33.addEventListener("click", arg_6, {
    signal: arg_5,
  });
  let local_35 = fn_0fbadb6a("a", "ne-arena-tool ne-arena-reviews");
  local_35.href = "./site/feed/trending.html";
  let local_36 = local_ee8360f9
    .map(
      ([arg, arg_2, arg_3]) =>
        `<span class="ne-arena-spark" style="--x:${arg}px;--y:${arg_2}px;--delay:${arg_3}ms"><img src="/events/reviews/stars/sparkles.webp?v=a8cde86674de" alt=""></span>`,
    )
    .join("");
  local_35.innerHTML = `<span class="ne-arena-star">${local_36}<img class="ne-arena-star-alive" src="/events/reviews/stars/star.webp?v=26f9960a3236" alt=""></span><span class="ne-arena-brand">Рецензии<span class="ne-arena-by">powered by<img class="ne-arena-itd" src="/events/reviews/itd-logo.svg" alt="ИТД"></span></span>`;
  local_31.append(local_35, local_32, local_33);
  local_8.append(local_31);
  let local_37 = () => {
    let local = document
      .querySelector("#masthead-container")
      ?.getBoundingClientRect();
    local_7.view.top = Math.max(0, local?.bottom ?? 56);
    local_8.style.setProperty("--ne-arena-top", `${local_7.view.top}px`);
    local_7.view.bottom = matchMedia(local_b363d0f5_2).matches ? 64 : 0;
  };
  local_37();
  addEventListener("resize", local_37, {
    signal: arg_5,
  });
  local_6.on((arg) => {
    if (arg.k === "vote") {
      local_26.set(local_6.idOf(arg.i), performance.now());
    }
    if (arg.k !== "winner") {
      return;
    }
    local_21.begin(arg.i, false);
    local_20.direct(() => local_21.shot());
  }, arg_5);
  let local_38 = (arg, arg_2, arg_3) => {
    local_6.step(arg_3);
    local_23?.step(arg_3);
    if (!local_23) {
      local_30.step(arg_3);
      local_20.step(arg, arg_3);
    }
    local_7.settleShake(arg_3);
    local_13.step(arg_3);
    local_16.step(local_7, arg_2, arg_3);
    local_15.step(arg_3);
    local_21.step(arg_2, arg_3);
  };
  let local_39 = (arg) => {
    local_10.begin();
    let local = local_21.showsField();
    local_18.draw(
      local_11,
      local_7,
      local ? (local_23?.groundAlpha() ?? 1) : 0,
      local_23?.edgeAlpha() ?? 1,
      local_19,
    );
    if (local) {
      let local = !local_23 || local_23.isOpen();
      if (local) {
        local_17.draw(local_11, local_7, arg);
      }
      local_23?.drawScraps(local_11);
      local_16.draw(local_11, local_7, local_19, {
        hasCounts: !local_23,
        skip: (arg) => arg.i === local_21.winner(),
      });
      if (local) {
        local_15.draw(local_11, local_7);
      }
    }
    local_21.draw(local_11);
  };
  let local_40 = 0;
  let local_41 = () =>
    fn_70c00253(arg_5, (arg, arg_2) => {
      let local = Math.min(0.05, arg_2 / 1000);
      local_40 += local;
      local_38(performance.now(), local_40, local);
      local_39(local_40);
      local_10.watch(arg_2);
      if (!local_23) {
        return;
      }
      if (local_23.isLeaving() && local.dataset.neField !== "leaving") {
        local.dataset.neField = "leaving";
      }
      if (!local_23.isDone()) {
        return;
      }
      let { hero: local_2 } = local_23;
      local_23 = undefined;
      local.dataset.neField = "on";
      local_20.watch(local_2, performance.now(), 6000);
      if (!local_21.isOn()) {
        local_29.invite();
      }
    });
  let local_42 = scrollY;
  local.style.setProperty(
    "--ne-arena-gutter",
    `${innerWidth - local.clientWidth}px`,
  );
  arg_5.addEventListener(
    "abort",
    () => {
      fn_c04f4b0c(local_22);
      delete local.dataset.neField;
      delete local.dataset.neFieldEnd;
      local.style.removeProperty("--ne-arena-gutter");
      scrollTo({
        top: local_42,
        behavior: "instant",
      });
    },
    {
      once: true,
    },
  );
  let local_43 = async () => {
    let local = local_19 >= 0 ? local_19 : -1;
    let local_2 = local_6.whole(local);
    if (local_2) {
      Object.assign(local_7, local_20.frame(local_2));
      local_7.contain();
    } else {
      Object.assign(local_7, {
        x: local_6.width / 2,
        y: local_6.height / 2,
        zoom: local_7.minZoom() * 2,
      });
    }
    local_7.halt();
    let local_3 = local_9.animate(
      [
        {
          opacity: 0,
        },
        {
          opacity: 1,
        },
      ],
      {
        duration: local_f06debfc_53,
        easing: "ease-out",
      },
    );
    local.dataset.neField = "leaving";
    local_41();
    await local_3.finished.catch(() => {});
    if (arg_5.aborted) {
      return;
    }
    local.dataset.neField = "on";
    if (!local_21.isOn()) {
      local_29.invite();
    }
  };
  return {
    world: local_6,
    rejoin(arg) {
      local_6.receive(arg.tick, performance.now());
      if (arg.winner !== null && !local_21.isOn()) {
        local_21.begin(arg.winner, false);
        local_20.direct(() => local_21.shot());
      }
    },
    start() {
      if (arg.winner !== null) {
        local.dataset.neField = "on";
        local_21.begin(arg.winner, true);
        local_41();
        return;
      }
      local.dataset.neField = "entering";
      local_23 =
        local_3ac3d05c() || arg_3
          ? undefined
          : fn_9c4679d3(
              {
                world: local_6,
                camera: local_7,
                balls: local_16,
                ground: local_18,
                sound: local_14,
                target: local_20.frame,
              },
              local_22,
            );
      if (local_23) {
        local_41();
      } else {
        local_43();
      }
      let local = fn_33650bad();
      let local_2 =
        local_4 === "in" &&
        local?.id === arg_3 &&
        (local_25().find(({ id: arg }) => arg === arg_3) ?? local);
      if (local_2) {
        fn_3(local_2);
      } else if (local_4 === "error") {
        fn_02908f21("Не получилось войти, попробуйте ещё раз");
      }
    },
  };
}
const local_bfc12d53 = "arena";
const local_5afe7001 = "./assets/roster.json";
const local_f06debfc_60 = 1100;
const local_f06debfc_61 = 600;
const local_99b9de68 = (arg) => new Promise((arg) => setTimeout(arg, arg));
async function fn_7826565b(arg) {
  try {
    let local = await fetch(local_5afe7001, {
      signal: arg,
    });
    if (local.ok) {
      return await local.json();
    }
    return undefined;
  } catch {
    return;
  }
}
const local_cebdeab6 = () =>
  new Promise((arg) => {
    if (!document.hidden) {
      return arg();
    }
    let local = () => {
      if (document.hidden) {
        return;
      }
      document.removeEventListener("visibilitychange", local);
      arg();
    };
    document.addEventListener("visibilitychange", local);
  });
const local_ec6d9bc8 = () =>
  new Promise((arg) => {
    if (document.readyState === "complete") {
      return arg();
    }
    return addEventListener("load", () => arg(), {
      once: true,
    });
  });
async function fn_658f661b() {
  let { signal: local, end: local_2 } = fn_045128a3(
    new AbortController().signal,
  );
  let local_3 =
    new URLSearchParams(location.search).get(local_bfc12d53) ?? undefined;
  let local_4 = await fn_7826565b(local);
  if (!local_4?.length) {
    return;
  }
  addEventListener("pageshow", (arg) => arg.persisted && location.reload(), {
    signal: local,
  });
  let local_5;
  let local_6;
  let local_7 = async () => {
    await local_ec6d9bc8();
    await Promise.race([
      document.fonts.load("500 19px Roboto"),
      local_99b9de68(local_f06debfc_61),
    ]).catch(() => {});
    if (!local_3 && local_6?.winner === null) {
      await local_99b9de68(local_f06debfc_60);
    }
    await local_cebdeab6();
    if (!local_6) {
      return;
    }
    let local = new Set(local_4.map(({ id: arg }) => arg));
    local_5 = fn_188f16f8({
      hello: local_6,
      members: local_4,
      arrival: local_3,
      cards: () => fn_01c1d90b().filter(({ id: arg }) => local.has(arg)),
      signal: local,
      close: local_2,
    });
    local_5.start();
  };
  await fn_0d3c2bb6(
    {
      hello(arg) {
        let local = local_6 === undefined;
        local_6 = arg;
        if (local_5) {
          local_5.rejoin(arg);
        } else if (local) {
          local_7();
        }
      },
      tick(arg) {
        if (local_5) {
          local_5.world.receive(arg, performance.now());
        } else if (local_6) {
          local_6 = fn_10970bc7(local_6, arg);
        }
      },
    },
    local,
  );
}
function fn_10970bc7(arg, arg_2) {
  let local = new Map((arg.tick.f ?? []).map((arg) => [arg[0], arg]));
  for (let local of arg_2["f+"] ?? []) {
    local.set(local[0], local);
  }
  for (let local of arg_2["f-"] ?? []) {
    local.delete(local);
  }
  let local_2 = arg_2.e.find((arg) => arg.k === "winner");
  return {
    ...arg,
    winner: local_2 && "i" in local_2 ? local_2.i : arg.winner,
    tick: {
      ...arg_2,
      e: [],
      f: arg_2.f ?? [...local.values()],
      "f+": undefined,
      "f-": undefined,
    },
  };
}
if (local_62faa018 === "youtube" && location.pathname === "./site/index.html") {
  fn_cd79bd72(fn_3c08188e());
}
if (
  local_62faa018 === "youtube" &&
  location.pathname === "./site/index.html" &&
  !new URLSearchParams(location.search).has("ram")
) {
  fn_658f661b();
}
