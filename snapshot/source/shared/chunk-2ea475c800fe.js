import {
  symbol_029 as imported,
  symbol_047 as imported_2,
  symbol_031 as imported_3,
  symbol_002 as imported_4,
  symbol_035 as imported_5,
  b as imported_6,
  symbol_001 as imported_7,
  symbol_032 as imported_8,
} from "./anniversary-app.js";
import {
  symbol_003 as imported_9,
  symbol_004 as imported_10,
} from "./posts-api.js";
import { symbol_001 as imported_11 } from "./chunk-3d909e8e2e2e.js";
import {
  symbol_001 as imported_12,
  symbol_004 as imported_13,
} from "./chunk-1d4f571ab6f3.js";
import {
  symbol_007 as imported_14,
  symbol_005 as imported_15,
} from "./anniversary-replay.js";
import {
  symbol_002 as imported_16,
  symbol_020 as imported_17,
} from "./contracts.js";
import "./subscription-api.js";
import "./post-header-module.js";
import "./assets.js";
import "./werewolf.js";
import "../components/icon-trash.js";
import "./posts-store.js";
import "./comments-store.js";
const local_f50950e4 = new imported_9(1, 300 * 1000);
const local_f50950e4_2 = new imported_9(1, 300 * 1000);
const local_c07ef0a9 = "data";
const local_898225e5 = {
  async getTrendingHashtags(arg = 10) {
    const local = local_f50950e4.get(local_c07ef0a9);
    if (local) {
      return local;
    }
    const local_2 = await imported.get(
      `${imported_16.hashtags.trending}?limit=${arg}`,
    );
    let local_3;
    if (local_2.data?.hashtags) {
      local_3 = local_2.data.hashtags;
    } else if (Array.isArray(local_2.hashtags)) {
      local_3 = local_2.hashtags;
    } else if (Array.isArray(local_2.data)) {
      local_3 = local_2.data;
    } else {
      local_3 = [];
    }
    const local_4 = local_3.map((arg) => ({
      ...arg,
      count: arg.count ?? arg.postsCount ?? 0,
    }));
    local_f50950e4.set(local_c07ef0a9, local_4);
    return local_4;
  },
  async getPopularAvatars() {
    const local = local_f50950e4_2.get(local_c07ef0a9);
    if (local) {
      return local;
    }
    const local_2 = await imported.get(imported_16.users.topClans);
    const local_3 = (local_2.clans || local_2.data || []).map((arg) => ({
      ...arg,
      count: arg.count ?? arg.memberCount ?? 0,
    }));
    local_f50950e4_2.set(local_c07ef0a9, local_3);
    return local_3;
  },
  async globalSearch(arg, arg_2 = 5, arg_3 = 5) {
    const local = new URLSearchParams({
      q: arg,
      userLimit: String(arg_2),
      hashtagLimit: String(arg_3),
    });
    const local_2 = await imported.get(
      `${imported_16.search.global}?${local.toString()}`,
    );
    const local_3 = local_2.data ?? local_2;
    return {
      users: (local_3.users ?? []).map((arg) => ({
        ...arg,
        halloween: imported_17(arg.halloween),
      })),
      hashtags: (local_3.hashtags ?? []).map((arg) => ({
        ...arg,
        count: arg.count ?? arg.postsCount ?? 0,
      })),
    };
  },
};
const local_b43a3605 = "yr26_JpX3k6aU";
const local_2d835f54 = "yr26_5-VEd8Sb";
const local_d50046a7 = "yr26_FfyBsOmx";
const local_f42e0880 = "yr26_t-Xy0mo3";
const local_f5310b11 = "yr26_ApCuurkD";
const local_99a66b18 = "yr26_rXKdohyx";
const local_81af2a46 = "yr26_MGN2tg0U";
const local_be369540 = "yr26_lm-d9ump";
const local_89c1bbe1 = "yr26_8mge4k7R";
const local_7c150306 = "yr26_-U7adY75";
const local_5f4fdb9c = "yr26_PKgTNPVO";
const local_ca5495c1 = "yr26_ABXSu4kd";
const local_087dceb6 = "yr26_7UWwabPo";
const local_35f6fccc = "yr26_Q-lUZRhy";
const local_cd331577 = "yr26_UBJ6RLtV";
const local_59bc36fa = "yr26_AZjM7ojY";
const local_6ba984d4 = {
  modal: local_b43a3605,
  info: local_2d835f54,
  picker: local_d50046a7,
  stage: local_f42e0880,
  glow: local_f5310b11,
  pin: local_99a66b18,
  sparkles: local_81af2a46,
  capsule: local_be369540,
  skeleton: local_89c1bbe1,
  features: local_7c150306,
  primary: local_5f4fdb9c,
  secondary: local_ca5495c1,
  retry: local_087dceb6,
  person: local_35f6fccc,
  results: local_cd331577,
  subscriptionStatus: local_59bc36fa,
};
const local_dcea9abb = (arg) => {
  if (arg % 10 >= 2 && arg % 10 <= 4 && (arg % 100 < 12 || arg % 100 > 14)) {
    return "раза";
  }
  return "раз";
};
const local_7053fd03 =
  "У пользователя уже есть подписка. Подарить ещё одну нельзя.";
function fn_a8530064({
  userId: arg,
  name: arg_2,
  image: arg_3,
  onClose: arg_4,
}) {
  const local = imported_2((arg) => arg.profile?.id);
  const [local_2, local_3] = imported_3(null);
  const [local_4, local_5] = imported_3(0);
  const [local_6, local_7] = imported_3(false);
  const [local_8, local_9] = imported_3(0);
  const [local_10, local_11] = imported_3("info");
  const [local_12, local_13] = imported_3("");
  const [local_14, local_15] = imported_3([]);
  const [local_16, local_17] = imported_3(false);
  const [local_18, local_19] = imported_3(false);
  const [local_20, local_21] = imported_3(null);
  const [local_22, local_23] = imported_3(false);
  const [local_24, local_25] = imported_3(false);
  const local_26 = imported_4(null);
  imported_5(() => {
    let local = true;
    local_7(false);
    imported_14(arg)
      .then((arg) => {
        if (local) {
          local_3(arg);
        }
      })
      .catch(() => {
        if (local) {
          local_7(true);
        }
      });
    return () => {
      local = false;
    };
  }, [arg, local_8]);
  imported_5(() => {
    if (local_2 === null) {
      return;
    }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      local_5(local_2);
      return;
    }
    let local = 0;
    const local_2 = performance.now();
    const local_3 = (arg) => {
      const local = Math.min(1, (arg - local_2) / 650);
      local_5(Math.round(local_2 * (1 - (1 - local) ** 3)));
      if (local < 1) {
        local = requestAnimationFrame(local_3);
      }
    };
    local = requestAnimationFrame(local_3);
    return () => cancelAnimationFrame(local);
  }, [local_2]);
  imported_5(() => {
    local_15([]);
    local_19(false);
    local_23(false);
    local_25(false);
    const local = local_12.trim();
    if (local_10 !== "pick" || !local || local.length < 2) {
      local_17(false);
      return;
    }
    let local_2 = true;
    local_17(true);
    const local_3 = setTimeout(() => {
      local_898225e5
        .globalSearch(local.slice(0, 100), 20, 1)
        .then((arg) => {
          if (local_2) {
            local_15(
              arg.users.filter((arg) => {
                const local = arg.userId ?? arg.id;
                return (
                  local &&
                  local !== local &&
                  local !== imported_15 &&
                  local !== "00000000-0000-0000-0000-000000000000"
                );
              }),
            );
          }
        })
        .catch(() => {
          if (local_2) {
            local_19(true);
          }
        })
        .finally(() => {
          if (local_2) {
            local_17(false);
          }
        });
    }, 300);
    return () => {
      local_2 = false;
      local_26.current = null;
      clearTimeout(local_3);
    };
  }, [local_12, local_10, local]);
  const local_27 = async (arg) => {
    const local = arg.userId ?? arg.id;
    if (
      !local ||
      !local ||
      local === local ||
      imported_2.getState().profile?.id !== local ||
      arg.hasNuksta ||
      local_26.current
    ) {
      return;
    }
    const local_2 = Symbol();
    const local_3 = imported_8.captureRequest();
    const local_4 = () =>
      local_26.current === local_2 &&
      local_3() &&
      imported_2.getState().profile?.id === local;
    local_26.current = local_2;
    local_23(true);
    local_25(false);
    try {
      const local = await imported_13.getProfileByUsername(local, {
        force: true,
        silent: true,
      });
      if (!local_4()) {
        return;
      }
      if (local.id !== local || local.isDeleted) {
        throw new Error("Recipient unavailable");
      }
      if (local.hasNuksta === true || local.subscription?.isActive === true) {
        local_15((arg) =>
          arg.map((arg) => {
            if ((arg.userId ?? arg.id) === local) {
              return {
                ...arg,
                hasNuksta: true,
              };
            }
            return arg;
          }),
        );
        return;
      }
      if (local.hasNuksta !== false && local.subscription?.isActive !== false) {
        throw new Error("Unknown subscription status");
      }
      local_21({
        id: local,
        name: arg.displayName,
        username: arg.username ?? undefined,
        avatar: arg.avatar,
      });
    } catch {
      if (local_4()) {
        local_25(true);
      }
    } finally {
      if (local_26.current === local_2) {
        local_26.current = null;
        local_23(false);
      }
    }
  };
  if (local_20) {
    return imported_6(imported_12, {
      isOpen: true,
      recipient: local_20,
      onClose: arg_4,
    });
  }
  return imported_7(
    imported_6(imported_10, {
      title: local_10 === "info" ? "Даритель НУКСТА" : "Кому подарить НУКСТА",
      onClose: arg_4,
      className: local_6ba984d4.modal,
      children:
        local_10 === "info"
          ? imported_6("div", {
              className: local_6ba984d4.info,
              children: [
                imported_6("div", {
                  className: local_6ba984d4.stage,
                  children: [
                    imported_6("span", {
                      className: local_6ba984d4.glow,
                    }),
                    imported_6("span", {
                      className: local_6ba984d4.sparkles,
                      "aria-hidden": "true",
                      children: "✦",
                    }),
                    imported_6("img", {
                      className: local_6ba984d4.pin,
                      src: arg_3,
                      alt: "Пин дарителя НУКСТА",
                      width: 150,
                      height: 150,
                    }),
                    imported_6("div", {
                      className: local_6ba984d4.capsule,
                      "aria-label":
                        local_2 === null
                          ? "Загружаем число подарков"
                          : `${local_2} подарков НУКСТЫ`,
                      children:
                        local_2 === null
                          ? imported_6("span", {
                              className: local_6ba984d4.skeleton,
                            })
                          : local_4.toLocaleString("ru-RU"),
                    }),
                  ],
                }),
                imported_6("h2", {
                  children:
                    local_2 === null
                      ? `${local === arg ? "Ты" : arg_2} — даритель НУКСТА`
                      : `${local === arg ? "Ты" : arg_2} подарил НУКСТА ${local_2.toLocaleString("ru-RU")} ${local_dcea9abb(local_2)}`,
                }),
                local_6 &&
                  imported_6("button", {
                    className: local_6ba984d4.retry,
                    onClick: () => local_9((arg) => arg + 1),
                    children: "Обновить число подарков",
                  }),
                imported_6("div", {
                  className: local_6ba984d4.features,
                  children: [
                    imported_6("h3", {
                      children: "Что даёт НУКСТА",
                    }),
                    imported_6("div", {
                      children: [
                        imported_6("span", {
                          "aria-hidden": "true",
                          children: "↗",
                        }),
                        imported_6("p", {
                          children: [
                            imported_6("strong", {
                              children: "Пишите кому угодно",
                            }),
                            "С НУКСТА можно писать в личку любому, кто открыт для сообщений.",
                          ],
                        }),
                      ],
                    }),
                    imported_6("div", {
                      children: [
                        imported_6("span", {
                          "aria-hidden": "true",
                          children: "✦",
                        }),
                        imported_6("p", {
                          children: [
                            imported_6("strong", {
                              children: "Видно издалека",
                            }),
                            "Ник с градиентом и пин рядом с именем.",
                          ],
                        }),
                      ],
                    }),
                    imported_6("div", {
                      children: [
                        imported_6("span", {
                          "aria-hidden": "true",
                          children: "♡",
                        }),
                        imported_6("p", {
                          children: [
                            imported_6("strong", {
                              children: "Подарок виден всем",
                            }),
                            "Каждый подарок прибавляется к счётчику на пине дарителя.",
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                imported_6("button", {
                  className: local_6ba984d4.primary,
                  disabled: !local,
                  onClick: () => local_11("pick"),
                  children: "Подарить НУКСТА",
                }),
                imported_6("button", {
                  className: local_6ba984d4.secondary,
                  onClick: arg_4,
                  children: "Не сейчас",
                }),
              ],
            })
          : imported_6("div", {
              className: local_6ba984d4.picker,
              children: [
                imported_6("input", {
                  autoFocus: true,
                  value: local_12,
                  maxLength: 100,
                  placeholder: "Имя или @никнейм",
                  "aria-label": "Найти получателя подарка",
                  onInput: (arg) => {
                    local_26.current = null;
                    local_15([]);
                    local_13(arg.currentTarget.value);
                  },
                }),
                imported_6("div", {
                  className: local_6ba984d4.results,
                  "aria-busy": local_16,
                  children: [
                    local_14.map((arg) =>
                      imported_6(
                        "button",
                        {
                          type: "button",
                          className: local_6ba984d4.person,
                          "aria-disabled": arg.hasNuksta === true || local_22,
                          title: arg.hasNuksta ? local_7053fd03 : undefined,
                          onClick: () => {
                            local_27(arg);
                          },
                          children: [
                            imported_6(imported_11, {
                              src: arg.avatar,
                              size: "sm",
                            }),
                            imported_6("span", {
                              children: [
                                imported_6("strong", {
                                  children: arg.displayName,
                                }),
                                imported_6("small", {
                                  children: ["@", arg.username],
                                }),
                                arg.hasNuksta &&
                                  imported_6("small", {
                                    className:
                                      local_6ba984d4.subscriptionStatus,
                                    children: "Уже есть подписка",
                                  }),
                              ],
                            }),
                          ],
                        },
                        arg.userId ?? arg.id,
                      ),
                    ),
                    local_16
                      ? imported_6("p", {
                          children: "Ищем…",
                        })
                      : local_18
                        ? imported_6("p", {
                            role: "alert",
                            children:
                              "Не удалось загрузить пользователей. Попробуйте ещё раз.",
                          })
                        : local_12.trim().length >= 2 && !local_14.length
                          ? imported_6("p", {
                              children: "Никого не нашли",
                            })
                          : null,
                    local_22 &&
                      imported_6("p", {
                        role: "status",
                        children: "Проверяем подписку…",
                      }),
                    local_24 &&
                      imported_6("p", {
                        role: "alert",
                        children:
                          "Не удалось проверить подписку. Попробуйте ещё раз.",
                      }),
                  ],
                }),
                imported_6("button", {
                  className: local_6ba984d4.secondary,
                  onClick: () => {
                    local_26.current = null;
                    local_11("info");
                  },
                  children: "Назад",
                }),
              ],
            }),
    }),
    document.body,
  );
}
export { fn_a8530064 as default };
