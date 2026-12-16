import {
  symbol_021 as imported,
  symbol_031 as imported_2,
  symbol_002 as imported_3,
  symbol_035 as imported_4,
  q as imported_5,
  b as imported_6,
} from "./anniversary-app.js";
import { symbol_006 as imported_7 } from "./posts-api.js";
import { symbol_026 as imported_8 } from "./anniversary-replay.js";
import { I as imported_9, a as imported_10 } from "../components/icon-play.js";
import "./contracts.js";
import "./chunk-3d909e8e2e2e.js";
import "./post-header-module.js";
import "./assets.js";
import "./werewolf.js";
import "../components/icon-trash.js";
import "./posts-store.js";
import "./comments-store.js";
const local_831d3eb8 = "yr26_8pGVy1qy";
const local_35cc1b85 = "yr26_ZqRrBMkc";
const local_a6066556 = "yr26_677-XpAa";
const local_bc844338 = "yr26_2fspaWLz";
const local_d9195bbd = "yr26_LYY4M0ZT";
const local_cdc74211 = "yr26_f7OX-9uo";
const local_6a0b3c86 = "yr26_wcCuH-r0";
const local_3c3f0829 = "yr26_Ha2-xhxH";
const local_7574157a = "yr26_a-Tme1Zg";
const local_7264689e = "yr26_7EvBL1h-";
const local_92418e80 = {
  voiceMessage: local_831d3eb8,
  playButton: local_35cc1b85,
  content: local_a6066556,
  waveform: local_bc844338,
  dragging: local_d9195bbd,
  bar: local_cdc74211,
  played: local_6a0b3c86,
  info: local_3c3f0829,
  time: local_7574157a,
  duration: local_7264689e,
};
const local_f06debfc = 45;
function fn_fb8cfb97(arg) {
  let local = 0;
  for (let local = 0; local < arg.length; local++) {
    const local = arg.charCodeAt(local);
    local = (local << 5) - local + local;
    local = local & local;
  }
  return Math.abs(local);
}
function fn_9c291bbd(arg) {
  const local = [];
  let local_2 = fn_fb8cfb97(arg);
  for (let local = 0; local < local_f06debfc; local++) {
    local_2 = (local_2 * 9301 + 49297) % 233280;
    const local = 0.2 + (local_2 / 233280) * 0.8;
    local.push(local);
  }
  return local;
}
function fn_7352d1cb(arg) {
  if (!isFinite(arg) || isNaN(arg)) {
    return "0:00";
  }
  const local = Math.floor(arg / 60);
  const local_2 = Math.floor(arg % 60);
  return `${local}:${local_2.toString().padStart(2, "0")}`;
}
export function fn_5eac85a0({ src: arg, duration: arg_2 = 0 }) {
  const local = imported(() => arg, [arg]);
  const local_2 = imported(() => fn_9c291bbd(arg), [arg]);
  const local_3 = imported_8((arg) => arg.activeAudioId);
  const local_4 = imported_8((arg) => arg.setActiveAudio);
  const [local_5, local_6] = imported_2(true);
  const [local_7, local_8] = imported_2(0);
  const [local_9, local_10] = imported_2(arg_2);
  const [local_11, local_12] = imported_2(false);
  const local_13 = imported_3(null);
  const local_14 = imported_3(null);
  const local_15 = imported_3(null);
  const local_16 = local_3 === local;
  imported_4(() => {
    if (local_3 !== local && local_13.current && !local_13.current.paused) {
      local_13.current.pause();
      if (local_15.current) {
        cancelAnimationFrame(local_15.current);
        local_15.current = null;
      }
    }
  }, [local_3, local]);
  imported_4(() => {
    const local = new Audio(arg);
    local_13.current = local;
    const local_2 = () => {
      local_10(local.duration || arg_2);
      local_6(false);
    };
    const local_3 = () => {
      local_8(0);
      if (local_15.current) {
        cancelAnimationFrame(local_15.current);
        local_15.current = null;
      }
      local_4(null);
    };
    const local_4 = () => {
      local_6(false);
    };
    local.addEventListener("loadedmetadata", local_2);
    local.addEventListener("ended", local_3);
    local.addEventListener("error", local_4);
    return () => {
      local.removeEventListener("loadedmetadata", local_2);
      local.removeEventListener("ended", local_3);
      local.removeEventListener("error", local_4);
      local.pause();
      local_13.current = null;
      if (local_15.current) {
        cancelAnimationFrame(local_15.current);
      }
      if (imported_8.getState().activeAudioId === local) {
        local_4(null);
      }
    };
  }, [arg, arg_2, local, local_4]);
  const local_17 = imported_5(() => {
    if (local_13.current) {
      local_8(local_13.current.currentTime);
      local_15.current = requestAnimationFrame(local_17);
    }
  }, []);
  const local_18 = imported_5(() => {
    const local = local_13.current;
    !local ||
      local_5 ||
      (local_16
        ? (local.pause(),
          local_15.current &&
            (cancelAnimationFrame(local_15.current), (local_15.current = null)),
          local_4(null))
        : (local_4(local), local.play(), local_17()));
  }, [local_16, local_5, local, local_4, local_17]);
  const local_19 = imported_5(
    (arg) => {
      if (!local_14.current || !local_9) {
        return 0;
      }
      const local = local_14.current.getBoundingClientRect();
      const local_2 = arg.clientX;
      return (
        Math.max(0, Math.min(local_2 - local.left, local.width)) / local.width
      );
    },
    [local_9],
  );
  const local_20 = imported_5(
    (arg) => {
      const local = local_13.current;
      if (!local || !local_9 || local_11) {
        return;
      }
      const local_2 = local_19(arg);
      local.currentTime = local_2 * local_9;
      local_8(local.currentTime);
    },
    [local_9, local_11, local_19],
  );
  const local_21 = imported_5(
    (arg) => {
      const local = local_13.current;
      if (!local || !local_9) {
        return;
      }
      local_12(true);
      const local_2 = local_19(arg);
      local.currentTime = local_2 * local_9;
      local_8(local.currentTime);
    },
    [local_9, local_19],
  );
  imported_4(() => {
    if (!local_11) {
      return;
    }
    const local = (arg) => {
      const local = local_13.current;
      if (!local || !local_9) {
        return;
      }
      const local_2 = local_19(arg);
      local.currentTime = local_2 * local_9;
      local_8(local.currentTime);
    };
    const local_2 = () => {
      local_12(false);
    };
    document.addEventListener("mousemove", local);
    document.addEventListener("mouseup", local_2);
    return () => {
      document.removeEventListener("mousemove", local);
      document.removeEventListener("mouseup", local_2);
    };
  }, [local_11, local_9, local_19]);
  const local_22 = local_9 > 0 ? local_7 / local_9 : 0;
  return imported_6("div", {
    className: `${local_92418e80.voiceMessage} ${local_16 ? local_92418e80.playing : ""}`,
    children: [
      imported_6("button", {
        className: local_92418e80.playButton,
        onClick: local_18,
        disabled: local_5,
        children: local_5
          ? imported_6(imported_7, {
              size: 18,
            })
          : local_16
            ? imported_6(imported_9, {
                size: 18,
              })
            : imported_6(imported_10, {
                size: 18,
              }),
      }),
      imported_6("div", {
        className: local_92418e80.content,
        children: [
          imported_6("div", {
            ref: local_14,
            className: `${local_92418e80.waveform} ${local_11 ? local_92418e80.dragging : ""}`,
            onClick: local_20,
            onMouseDown: local_21,
            children: local_2.map((arg, arg_2) => {
              const local = (arg_2 + 0.5) / local_2.length <= local_22;
              return imported_6(
                "div",
                {
                  className: `${local_92418e80.bar} ${local ? local_92418e80.played : ""}`,
                  style: {
                    height: `${Math.max(4, arg * 24)}px`,
                  },
                },
                arg_2,
              );
            }),
          }),
          imported_6("div", {
            className: local_92418e80.info,
            children: [
              imported_6("span", {
                className: local_92418e80.time,
                children: fn_7352d1cb(
                  local_16 || local_7 > 0 ? local_7 : local_9,
                ),
              }),
              (local_16 || local_7 > 0) &&
                imported_6("span", {
                  className: local_92418e80.duration,
                  children: ["../site/index.html", fn_7352d1cb(local_9)],
                }),
            ],
          }),
        ],
      }),
    ],
  });
}
export { fn_5eac85a0 as default };
