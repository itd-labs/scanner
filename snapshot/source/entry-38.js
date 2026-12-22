function fn_31ee8fe6() {
  window.dispatchEvent(new CustomEvent("ne:yatz"));
}
function fn_68d55874() {
  return [...document.querySelectorAll("yt-image-banner-view-model img")];
}
async function fn_417877a1(arg) {
  let local = new Image();
  local.src = arg;
  await local.decode();
  await Promise.all(
    fn_68d55874().map(async (arg) => {
      let local = arg.cloneNode();
      let {
        offsetTop: local_2,
        offsetLeft: local_3,
        offsetWidth: local_4,
        offsetHeight: local_5,
      } = arg;
      local.removeAttribute("srcset");
      local.src = arg;
      Object.assign(local.style, {
        position: "absolute",
        top: `${local_2}px`,
        left: `${local_3}px`,
        width: `${local_4}px`,
        height: `${local_5}px`,
        margin: "0",
      });
      arg.after(local);
      await local.decode().catch(() => {});
      await local.animate(
        [
          {
            opacity: 0,
          },
          {
            opacity: 1,
          },
        ],
        {
          duration: 400,
          easing: "ease-out",
        },
      ).finished;
      arg.removeAttribute("srcset");
      arg.src = arg;
      await arg.decode().catch(() => {});
      local.remove();
    }),
  );
}
function fn_5b849aae(arg) {
  return fn_68d55874().map((arg) => {
    let local = arg();
    local.classList.add("ne-banner-overlay");
    arg.after(local);
    return local;
  });
}
const local_99b9de68 = (arg) => new Promise((arg) => setTimeout(arg, arg));
const local_70e2cb1e = matchMedia("(prefers-reduced-motion: reduce)").matches;
const local_0bf0d85a = (arg, arg_2) => arg + Math.random() * (arg_2 - arg);
async function fn_15481a5a(arg) {
  let local = new Image();
  local.src = arg;
  await local.decode();
  let local_2 = 640;
  let local_3 = Math.round(206.5);
  let local_4 = document.createElement("canvas");
  local_4.width = local_2;
  local_4.height = local_3;
  let local_5 = local_4.getContext("2d", {
    willReadFrequently: true,
  });
  local_5.drawImage(local, 0, 0, local_2, local_3);
  let { data: local_6 } = local_5.getImageData(0, 0, local_2, local_3);
  let local_7 = new Float32Array(local_2).fill(Infinity);
  for (let local = 0; local < Math.floor(local_2 * 0.5); local++) {
    for (let local = 0; local < local_3; local++) {
      let local = (local * local_2 + local) * 4;
      if (
        0.3 * local_6[local] +
          0.59 * local_6[local + 1] +
          0.11 * local_6[local + 2] >
        95
      ) {
        local_7[local] = (local * 413) / local_3;
        break;
      }
    }
  }
  return local_7;
}
function fn_818ff30c(arg) {
  let local = document.createElement("div");
  local.className = "ne-button-rain ne-banner-enter";
  let local_2 = document.createElement("canvas");
  local.append(local_2);
  let local_3 = local_2.getContext("2d");
  let local_4 = 0;
  let local_5 = 0;
  let local_6 = 1;
  let local_7 = 0;
  let local_8 = 0;
  let local_9 = 0;
  let local_10 = 2560;
  let local_11 = 413;
  let local_12 = [];
  let local_13 = [];
  let local_14 = (arg, arg_2) => {
    arg.z = Math.random() ** 1.5;
    arg.v = local_0bf0d85a(820, 900) + 520 * arg.z;
    arg.y = arg_2
      ? local_0bf0d85a(-123.89999999999999, local_11)
      : local_0bf0d85a(-165.20000000000002, -20);
    arg.x = local_0bf0d85a(local_9 - 41.300000000000004, local_10);
  };
  let local_15 = () => {
    local_4 = local.clientWidth;
    local_5 = local.clientHeight;
    if (!local_4 || !local_5) {
      return;
    }
    let local = Math.min(devicePixelRatio, 2);
    local_2.width = Math.round(local_4 * local);
    local_2.height = Math.round(local_5 * local);
    local_3.setTransform(local, 0, 0, local, 0, 0);
    local_6 = Math.max(local_4 / 2560, local_5 / 413);
    local_7 = (local_4 - 2560 * local_6) / 2;
    local_8 = (local_5 - 413 * local_6) / 2;
    local_9 = -local_7 / local_6;
    local_10 = (local_4 - local_7) / local_6;
    local_11 = (local_5 - local_8) / local_6;
    let local_2 = Math.round(Math.min(120, Math.max(26, local_4 * 0.09)));
    while (local_12.length < local_2) {
      let local = {
        x: 0,
        y: 0,
        z: 0,
        v: 0,
      };
      local_14(local, true);
      local_12.push(local);
    }
    local_12.length = local_2;
  };
  let local_16 = (arg, arg_2, arg_3, arg_4) => {
    let local = Math.round(local_0bf0d85a(1, 3) + 2 * arg_3 + (arg_4 ? 1 : 0));
    for (let local = 0; local < local && local_13.length < 360; local++) {
      local_13.push({
        x: arg,
        y: arg_2 - 1,
        vx: local_0bf0d85a(-110, 110) * (0.6 + arg_3),
        vy: -local_0bf0d85a(120, 260) * (0.55 + arg_3 * 0.6),
        life: local_0bf0d85a(0.22, 0.42),
        age: 0,
        z: arg_3,
      });
    }
  };
  let local_17 = (arg) => {
    for (let local of local_12) {
      let local = local.y;
      local.y += local.v * arg;
      local.x += local.v * 0.1 * arg;
      let local_2 = Math.floor(local.x / 4);
      let local_3 = local.z > 0.25 ? (arg[local_2] ?? Infinity) : Infinity;
      if (local < local_3 && local.y >= local_3) {
        local_16(local.x, local_3, local.z, true);
        local_14(local, false);
      } else if (local.y >= local_11) {
        local_16(local.x, local_11, local.z, false);
        local_14(local, false);
      }
    }
    for (let local = local_13.length - 1; local >= 0; local--) {
      let local = local_13[local];
      local.age += arg;
      local.vy += 1500 * arg;
      local.x += local.vx * arg;
      local.y += local.vy * arg;
      if (local.age >= local.life) {
        local_13.splice(local, 1);
      }
    }
  };
  let local_18 = (arg) => local_7 + arg * local_6;
  let local_19 = (arg) => local_8 + arg * local_6;
  let local_20 = () => {
    local_3.clearRect(0, 0, local_4, local_5);
    local_3.lineCap = "round";
    for (let [local, local_2, local_3] of [
      [0.33, 0.16, 0.7],
      [0.66, 0.24, 0.9],
      [1.01, 0.34, 1.15],
    ]) {
      local_3.beginPath();
      for (let local of local_12) {
        if (local.z >= local || local.z < local - 0.34) {
          continue;
        }
        let local = Math.max(4 / local_6, local.v * 0.035);
        local_3.moveTo(local_18(local.x), local_19(local.y));
        local_3.lineTo(
          local_18(local.x - local * 0.1),
          local_19(local.y - local),
        );
      }
      local_3.strokeStyle = `rgb(206 222 236 / ${local_2})`;
      local_3.lineWidth = local_3;
      local_3.stroke();
    }
    for (let local of local_13) {
      let local = 1 - local.age / local.life;
      local_3.strokeStyle = `rgb(222 234 244 / ${0.7 * local * (0.45 + local.z / 2)})`;
      local_3.lineWidth = (0.7 + 0.6 * local.z) * Math.min(1, local_6 * 2.5);
      local_3.beginPath();
      local_3.moveTo(local_18(local.x), local_19(local.y));
      local_3.lineTo(
        local_18(local.x - local.vx * 0.014),
        local_19(local.y - local.vy * 0.014),
      );
      local_3.stroke();
    }
  };
  let local_21 = 0;
  let local_22 = 0;
  let local_23 = true;
  let local_24 = (arg) => {
    local_17(Math.min(0.05, (arg - local_22) / 1000));
    local_22 = arg;
    local_20();
    local_21 = requestAnimationFrame(local_24);
  };
  let local_25 = () => {
    let local = local_23 && !document.hidden;
    if (local && !local_21) {
      local_22 = performance.now();
      local_21 = requestAnimationFrame(local_24);
    } else if (!local && local_21) {
      cancelAnimationFrame(local_21);
      local_21 = 0;
    }
  };
  new ResizeObserver(local_15).observe(local);
  new IntersectionObserver(([arg]) => {
    local_23 = arg.isIntersecting;
    local_25();
  }).observe(local);
  document.addEventListener("visibilitychange", local_25);
  return local;
}
const local_b013e4ea = "./assets/banner-2.jpg";
await local_99b9de68(1200);
const [local_65dddec0] = await Promise.all([
  fn_15481a5a(local_b013e4ea),
  fn_417877a1(local_b013e4ea),
]);
if (!local_70e2cb1e) {
  fn_5b849aae(() => fn_818ff30c(local_65dddec0));
}
fn_31ee8fe6();
