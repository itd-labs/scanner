import {
  symbol_084 as imported,
  symbol_220 as imported_2,
  symbol_280 as imported_3,
  symbol_085 as imported_4,
  symbol_086 as imported_5,
  symbol_087 as imported_6,
  symbol_088 as imported_7,
  symbol_089 as imported_8,
  symbol_090 as imported_9,
  symbol_091 as imported_10,
  symbol_092 as imported_11,
  symbol_040 as imported_12,
} from "./acd6c615252e26f5ceb.js";
const { usePeerProfile: symbol_001, subscribePeerProfilePoll } = ((
  arg,
  arg_2,
  arg_3,
  arg_4,
  arg_5,
  arg_6,
  arg_7,
  arg_8,
  arg_9,
  arg_10,
  arg_11,
  arg_12,
) => {
  const local = new Map();
  const local_2 = 35000;
  const local_3 = 600;
  const local_4 = new Map();
  arg_11(() => {
    for (const local of local.values()) {
      local.stopLive?.();
    }
    local.clear();
    for (const { timer: local } of local_4.values()) {
      clearTimeout(local);
    }
    local_4.clear();
  });
  const local_5 = () =>
    typeof document === "undefined" || document.visibilityState === "visible";
  function fn(arg) {
    clearTimeout(arg.timer);
    if (local_5()) {
      arg.callbacks.forEach((arg) => arg());
    }
    if (arg.callbacks.size) {
      arg.timer = setTimeout(() => fn(arg), local_2);
    }
  }
  function subscribePeerProfilePoll(arg, arg_2, arg_3) {
    const local = `${arg_9()}:${arg}:${arg_2}`;
    let local_2 = local_4.get(local);
    if (!local_2) {
      local_2 = {
        callbacks: new Set(),
      };
      const local = local_2;
      local_2.timer = setTimeout(() => fn(local), local_2);
      local_4.set(local, local_2);
    }
    const local_3 = local_2;
    local_3.callbacks.add(arg_3);
    return () => {
      local_3.callbacks.delete(arg_3);
      if (!local_3.callbacks.size) {
        clearTimeout(local_3.timer);
        if (local_4.get(local) === local_3) {
          local_4.delete(local);
        }
      }
    };
  }
  function fn_2(arg, arg_2 = true, arg_3 = true) {
    const local = arg_7()?.id;
    const local_2 = arg_9();
    const local_3 = local && arg ? `${local_2}:${local}:${arg}` : "";
    const [, local_4] = arg_6(0);
    arg_5(() => {
      if (!local || !arg || !arg_2) {
        return;
      }
      let local = local.get(local_3);
      if (!local) {
        if (local.size >= 20) {
          for (const [local, local_2] of local) {
            if (!local_2.listeners.size) {
              local.delete(local);
              break;
            }
          }
        }
        local = {
          profile: null,
          updatedAt: 0,
          revision: 0,
          listeners: new Set(),
          liveCount: 0,
        };
        local.set(local_3, local);
      }
      const local_2 = local;
      const local_3 = () => local_4((arg) => arg + 1);
      local_2.listeners.add(local_3);
      const local_4 = () => local_2.listeners.forEach((arg) => arg());
      const local_5 = () => arg_10(local_2) && local.get(local_3) === local_2;
      const local_6 = () => {
        if (!local_2.profile) {
          return;
        }
        const local = arg_2(local_2.profile, false);
        if (
          local.online !== local_2.profile.online ||
          local.lastSeen?.unit !== local_2.profile.lastSeen?.unit
        ) {
          local_2.profile = local;
          local_4();
        }
      };
      const local_7 = (arg = false) => {
        if (
          !local_5() ||
          local_2.pending ||
          !local_5() ||
          (!arg && Date.now() - local_2.updatedAt <= 60000)
        ) {
          return;
        }
        const local = local_2.revision;
        local_2.pending = arg_8
          .getProfileByUsername(arg, {
            force: true,
            silent: true,
          })
          .then((arg) => {
            if (!local_5() || local_2.revision !== local) {
              return;
            }
            local_2.profile = arg_2(arg);
            local_2.updatedAt = Date.now();
            if (arg !== local && arg.displayName) {
              arg_12({
                ownerId: local,
                peerId: arg,
                displayName: arg.displayName,
                session: local_2,
              });
            }
            local_4();
          })
          .catch(() => {
            if (local_5() && local_2.revision === local) {
              local_6();
            }
          })
          .finally(() => {
            local_2.pending = undefined;
            if (local_5() && local_2.liveCount && local_2.revision !== local) {
              local_7(true);
            }
          });
      };
      const local_8 = () => {
        local_2.revision++;
        local_2.updatedAt = 0;
        local_6();
        local_7(true);
      };
      if (arg_3 && ++local_2.liveCount === 1) {
        const local = arg_3(local_8);
        let local_2;
        const local_3 = arg_4((arg, arg_2) => {
          if (arg && arg !== arg) {
            return;
          }
          local_2.revision++;
          local_2.updatedAt = 0;
          const local =
            arg_2 &&
            (arg_2.previousOnline === arg_2.online ||
              (arg_2.previousOnline === undefined &&
                local_2.profile &&
                Boolean(local_2.profile.online) === arg_2.online));
          if (!local || !local_5()) {
            clearTimeout(local_2);
            local_2 = undefined;
            local_6();
          } else if (local_2 === undefined) {
            local_2 = setTimeout(() => {
              local_2 = undefined;
              if (local_5() && !local_2.updatedAt) {
                local_6();
              }
            }, local_3);
          }
          const local_2 = local_4.get(local_3);
          if (local_2) {
            fn(local_2);
          }
        });
        const local_4 = () => {
          if (local_5()) {
            local_8();
          }
        };
        const local_5 = subscribePeerProfilePoll(local, arg, () =>
          local_7(true),
        );
        if (typeof document !== "undefined") {
          document.addEventListener("visibilitychange", local_4);
        }
        local_2.stopLive = () => {
          local();
          local_3();
          local_5();
          clearTimeout(local_2);
          if (typeof document !== "undefined") {
            document.removeEventListener("visibilitychange", local_4);
          }
        };
        local_8();
      } else {
        local_7();
      }
      local_3();
      return () => {
        local_2.listeners.delete(local_3);
        if (arg_3 && --local_2.liveCount === 0) {
          local_2.stopLive?.();
          local_2.stopLive = undefined;
          local_2.revision++;
          local_6();
        }
      };
    }, [local_3, local, arg, arg_2, local_2, arg_3]);
    const local_5 = local_3 && arg_2 ? local.get(local_3) : undefined;
    if (local_5?.profile) {
      return arg_2(local_5.profile, arg() && local_5.liveCount > 0);
    }
    return null;
  }
  return {
    usePeerProfile: fn_2,
    subscribePeerProfilePoll,
  };
})(
  imported_11,
  imported_8,
  imported_5,
  imported_6,
  imported_3,
  imported_2,
  imported,
  imported_9,
  imported_4,
  imported_7,
  imported_12,
  imported_10,
);
export function fn_8a3f472f(arg, arg_2) {
  return `${arg_2 === "male" ? "был" : arg_2 === "female" ? "была" : "был(а)"} ${fn_fa935f2f(arg) ?? "недавно"}`;
}
function fn_0f3f04de(arg, arg_2, arg_3, arg_4) {
  const local = Math.abs(arg);
  const local_2 = local % 10;
  const local_3 = local % 100;
  if (local_3 >= 11 && local_3 <= 19) {
    return arg_4;
  }
  if (local_2 === 1) {
    return arg_2;
  }
  if (local_2 >= 2 && local_2 <= 4) {
    return arg_3;
  }
  return arg_4;
}
export function fn_fa935f2f(arg) {
  if (!arg) {
    return null;
  }
  switch (arg.unit) {
    case "just_now":
      return "только что";
    case "minutes": {
      const local = arg.value ?? 1;
      const local_2 = fn_0f3f04de(local, "минуту", "минуты", "минут");
      return `${local} ${local_2} назад`;
    }
    case "hours": {
      const local = arg.value ?? 1;
      const local_2 = fn_0f3f04de(local, "час", "часа", "часов");
      return `${local} ${local_2} назад`;
    }
    case "recently":
      return "недавно";
    case "this_week":
      return "на этой неделе";
    case "this_month":
      return "в этом месяце";
    case "long_ago":
      return "давно";
    default:
      return null;
  }
}
export { symbol_001, subscribePeerProfilePoll };
