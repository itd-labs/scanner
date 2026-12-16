import {
  symbol_010 as imported,
  symbol_013 as imported_2,
  symbol_015 as imported_3,
  symbol_016 as imported_4,
  symbol_021 as imported_5,
  symbol_017 as imported_6,
  symbol_018 as imported_7,
  symbol_019 as imported_8,
  symbol_022 as imported_9,
  symbol_023 as imported_10,
  symbol_025 as imported_11,
  symbol_027 as imported_12,
  symbol_003 as imported_13,
  symbol_028 as imported_14,
} from "./anniversary-replay.js";
import {
  b as imported_15,
  symbol_029 as imported_16,
  symbol_009 as imported_17,
  symbol_020 as imported_18,
  symbol_031 as imported_19,
  symbol_002 as imported_20,
  symbol_035 as imported_21,
  symbol_047 as imported_22,
  symbol_001 as imported_23,
  symbol_046 as imported_24,
  symbol_032 as imported_25,
} from "./anniversary-app.js";
import {
  symbol_003 as imported_26,
  symbol_005 as imported_27,
  symbol_004 as imported_28,
} from "./posts-api.js";
import {
  symbol_002 as imported_29,
  symbol_020 as imported_30,
} from "./contracts.js";
import { symbol_001 as imported_31 } from "./chunk-3d909e8e2e2e.js";
import {
  symbol_004 as imported_32,
  symbol_006 as imported_33,
  symbol_007 as imported_34,
  symbol_001 as imported_35,
  symbol_005 as imported_36,
  symbol_003 as imported_37,
  symbol_002 as imported_38,
  a as imported_39,
} from "./subscription-api.js";
const local_db09a5f5 = ({ size: arg = 24 }) =>
  imported_15("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    children: [
      imported_15("path", {
        fill: "currentColor",
        fillRule: "evenodd",
        d: "M10.84 10.355a6.684 6.684 0 0 1 7.462-1.374c.158.071.331-.078.268-.24a8.109 8.109 0 0 0-1.825-2.773 8.175 8.175 0 0 0-5.837-2.429A8.175 8.175 0 0 0 5.07 5.968a8.338 8.338 0 0 0-1.66 9.34c.162.394.297.74.297 1.047 0 .326-.135.72-.26 1.094-.23.663-.46 1.354.02 1.844.49.49 1.18.25 1.843.019.374-.135.758-.26 1.075-.26.307 0 .653.135 1.047.289.958.45 2.123.793 3.22.786.176 0 .24-.222.108-.339-2.656-2.359-2.297-7.039.08-9.433Z",
        clipRule: "evenodd",
      }),
      imported_15("path", {
        fill: "currentColor",
        fillRule: "evenodd",
        d: "M20.34 17.93c0-.154.064-.324.164-.576a5.052 5.052 0 0 0-1.002-5.662 4.959 4.959 0 0 0-3.537-1.469 4.958 4.958 0 0 0-3.537 1.47 5.034 5.034 0 0 0 0 7.095A5.011 5.011 0 0 0 18.06 19.8c.229-.093.426-.173.586-.173.178.001.397.077.61.15.406.14.866.299 1.196-.033.33-.332.174-.791.036-1.197-.073-.215-.149-.436-.149-.617Z",
        clipRule: "evenodd",
      }),
    ],
  });
function fn_f0868670(arg) {
  const local = {
    ...arg,
  };
  local.halloween = imported_30(arg.halloween);
  if ("verified" in local && !("isVerified" in local)) {
    local.isVerified = local.verified;
  }
  if (!("isVerified" in local)) {
    local.isVerified = false;
  }
  if (!("isPrivate" in local) || local.isPrivate === undefined) {
    local.isPrivate = false;
  }
  if (typeof local.banner === "string") {
    local.banner = {
      url: local.banner,
    };
  }
  if (
    !local.stats &&
    ("followersCount" in local || "followingCount" in local)
  ) {
    local.stats = {
      followers: local.followersCount ?? 0,
      following: local.followingCount ?? 0,
    };
  }
  if (
    !local.interaction &&
    ("isFollowing" in local ||
      "isFollowedBy" in local ||
      "isBlockedByMe" in local ||
      "isBlocking" in local ||
      "isBlockedByThem" in local)
  ) {
    local.interaction = {
      isFollowing: local.isFollowing ?? false,
      isFollowedBy: local.isFollowedBy ?? false,
      hasOutgoingRequest: local.hasOutgoingRequest ?? false,
      hasIncomingRequest: local.hasIncomingRequest ?? false,
      isBlocking: local.isBlocking ?? local.isBlockedByMe ?? false,
      isBlockedBy: local.isBlockedBy ?? local.isBlockedByThem ?? false,
    };
  }
  if (
    !local.privacySettings &&
    ("wallAccess" in local || "likesVisibility" in local)
  ) {
    local.privacySettings = {
      whoCanPostOnWall: local.wallAccess ?? "everyone",
      whoCanSeeMyPostReactions: local.likesVisibility ?? "everyone",
    };
  }
  return local;
}
let local_f06debfc = 0;
let local_f06debfc_2 = 0;
let local_f06debfc_3 = 0;
let local_f06debfc_4 = 0;
const local_a1e12a9e = new Map();
imported_9((arg) => {
  arg || local_f06debfc++;
});
const local_f50950e4 = new imported_26(100, 300 * 1000);
const local_aad0de78 = 60 * 1000;
imported_10(() => local_f50950e4.clear());
imported_11(() => {
  local_f06debfc_4++;
  local_a1e12a9e.clear();
  local_f50950e4.clear();
  imported_12();
});
function fn_d3d82b5f(arg) {
  const local = local_f50950e4.get(arg);
  if (local) {
    return imported_8(
      local.profile,
      imported_4() &&
        local.epoch === local_f06debfc &&
        imported_5(local.profile.id) <= local.peerRevision,
    );
  }
}
setInterval(() => local_f50950e4.cleanup(), 120 * 1000);
const symbol_004 = {
  async checkUsername(arg) {
    return (
      await imported_16.get(
        `/users/check-username?username=${encodeURIComponent(arg)}`,
      )
    ).available;
  },
  async createProfile(arg) {
    return await imported_16.post("/users/profile", arg);
  },
  async getMyProfile() {
    const local = await imported_16.get(imported_29.users.me, {
      skipErrorToast: [404],
    });
    return fn_f0868670(local);
  },
  async updateProfile(arg) {
    return await imported_16.put(imported_29.users.updateProfile, arg);
  },
  async getProfileByUsername(arg, arg_2) {
    const local = arg.toLowerCase();
    const local_2 = arg_2?.silent === true;
    if (arg_2?.force) {
      local_f50950e4.delete(local);
      return this._fetchAndCacheProfile(arg, local, local_2);
    }
    const local_3 = fn_d3d82b5f(local);
    if (local_3) {
      return (
        (!local_2 || !local_f50950e4.isFresh(local, local_aad0de78)) &&
          this._fetchAndCacheProfile(arg, local, local_2).catch(() => {}),
        local_3
      );
    }
    return this._fetchAndCacheProfile(arg, local, local_2);
  },
  getCachedProfile(arg) {
    return fn_d3d82b5f(arg.toLowerCase()) ?? null;
  },
  async _fetchAndCacheProfile(arg, arg_2, arg_3 = false) {
    const local = imported_6();
    const local_2 = imported_7();
    const local_3 = local_f06debfc;
    const local_4 = imported_2();
    const local_5 = local_f06debfc_4;
    const local_6 = JSON.stringify([
      local_4,
      arg_2,
      arg_3,
      local,
      local_2,
      local_3,
      local_5,
    ]);
    const local_7 = local_a1e12a9e.get(local_6);
    if (local_7) {
      return local_7;
    }
    const local_8 = (async () => {
      const local = await imported_16.get(imported_29.users.profile(arg), {
        skipErrorToast: arg_3 ? true : [imported_17.NOT_FOUND],
      });
      const local_2 = imported_8(
        fn_f0868670(local),
        imported_4() &&
          local === imported_6() &&
          local_3 === local_f06debfc &&
          imported_5(local.id) <= local_2,
      );
      if (imported(local_4) && local_5 === local_f06debfc_4) {
        local_f50950e4.set(arg_2, {
          profile: local_2,
          peerRevision: imported_5(local_2.id),
          epoch: local_f06debfc,
        });
      }
      return local_2;
    })();
    local_a1e12a9e.set(local_6, local_8);
    try {
      return await local_8;
    } finally {
      if (local_a1e12a9e.get(local_6) === local_8) {
        local_a1e12a9e.delete(local_6);
      }
    }
  },
  invalidateProfileCache(arg) {
    local_f06debfc_4++;
    local_f50950e4.delete(arg.toLowerCase());
  },
  updateProfileCache(arg, arg_2) {
    local_f06debfc_4++;
    const local = arg.toLowerCase();
    const local_2 = fn_d3d82b5f(local);
    if (local_2) {
      local_f50950e4.set(local, {
        profile: {
          ...local_2,
          ...arg_2,
        },
        peerRevision: imported_5(local_2.id),
        epoch: local_f06debfc,
      });
    }
  },
  async followUser(arg) {
    await imported_16.post(imported_29.users.follow(arg), {});
  },
  async unfollowUser(arg) {
    await imported_16.delete(imported_29.users.follow(arg));
  },
  async pinPost(arg) {
    await imported_16.post(imported_29.posts.pin(arg));
  },
  async unpinPost(arg) {
    await imported_16.delete(imported_29.posts.pin(arg));
  },
  async getPrivacySettings() {
    const local = imported_2();
    const local_2 = imported_6();
    const local_3 = local_f06debfc_2;
    const local_4 = await imported_16.get(imported_29.users.privacy);
    const local_5 =
      imported(local) &&
      local_2 === imported_6() &&
      local_3 === local_f06debfc_2 &&
      local_f06debfc_3 === 0;
    if (local_5) {
      imported_3(local_4.showLastSeen ?? true);
    }
    return {
      isPrivate: local_4.isPrivate ?? false,
      showLastSeen: local_5 ? (local_4.showLastSeen ?? true) : imported_4(),
      whoCanPostOnWall:
        local_4.whoCanPostOnWall ?? local_4.wallAccess ?? "everyone",
      whoCanSeeMyPostReactions:
        local_4.whoCanSeeMyPostReactions ??
        local_4.likesVisibility ??
        "everyone",
      whoCanMessageMe:
        local_4.whoCanMessageMe ?? local_4.messageAccess ?? "everyone",
    };
  },
  async updatePrivacySettings(arg) {
    const local = {};
    if (arg.whoCanPostOnWall) {
      local.wallAccess = arg.whoCanPostOnWall;
    }
    if (arg.whoCanSeeMyPostReactions) {
      local.likesVisibility = arg.whoCanSeeMyPostReactions;
    }
    if (arg.whoCanMessageMe) {
      local.messageAccess = arg.whoCanMessageMe;
    }
    if (arg.showLastSeen !== undefined) {
      local.showLastSeen = arg.showLastSeen;
    }
    const local_2 = imported_2();
    const local_3 = arg.showLastSeen !== undefined;
    local_3 && (local_f06debfc_2++, local_f06debfc_3++);
    try {
      await imported_16.put(imported_29.users.privacy, local);
      if (arg.showLastSeen !== undefined && imported(local_2)) {
        imported_3(arg.showLastSeen);
      }
    } finally {
      local_3 && (local_f06debfc_2++, local_f06debfc_3--);
    }
  },
  async getVerificationStatus() {
    try {
      return await imported_16.get(imported_29.verification.status);
    } catch (error) {
      if (
        error &&
        typeof error === "object" &&
        "status" in error &&
        error.status === 404
      ) {
        return null;
      }
      throw error;
    }
  },
  async submitVerificationRequest(arg) {
    return await imported_16.post(imported_29.verification.submit, {
      videoUrl: arg,
    });
  },
  async getMyPins() {
    const local = await imported_16.get(imported_29.users.pins);
    const local_2 = local.data ?? local;
    return {
      pins: local_2.pins ?? [],
      activePin: local_2.activePin ?? null,
    };
  },
  async setActivePin(arg) {
    await imported_16.put(imported_29.users.setPin, {
      slug: arg,
    });
  },
  async removeActivePin() {
    await imported_16.delete(imported_29.users.setPin);
  },
  async deleteAccount() {
    await imported_16.delete(imported_29.users.deleteAccount);
  },
  async restoreAccount() {
    await imported_16.post(imported_29.users.restoreAccount);
  },
};
const local_4154c711 = "yr26_TuvoO9Wj";
const local_9d490dff = "yr26_GiGu5Ifn";
const local_dc52c031 = "yr26_WONlst8E";
const local_280dc7a0 = "yr26_mZPurQTz";
const local_7791a442 = "yr26_JfCd-OQH";
const local_9958368e = "yr26_uwYjnPlT";
const local_05bad8f9 = "yr26_Zg1Q2Li5";
const local_3382b58f = "yr26_w33pcNmz";
const local_a1e7e0e9 = "yr26_ta2031Bk";
const local_a9ce7776 = "yr26_6yxBCtOl";
const local_d036b26a = "yr26_kwpfSoKt";
const local_a652e08b = "yr26_BgTUrnvC";
const local_2ec7430a = "yr26_WKrOJBZZ";
const local_18482d2f = "yr26_v7PiDdnx";
const local_03e55acd = "yr26_tzgcju4v";
const local_f71d39a5 = "yr26_xsDIfSpk";
const local_7b7a9ff6 = "yr26_1OvbvfYR";
const local_af619ec4 = "yr26_XFK6z7hM";
const local_e743aaf5 = "yr26_0v3up5RD";
const local_03a7a3cc = "yr26_joa9UrOo";
const local_b98e2b72 = "yr26_nc8SSH33";
const local_570203d7 = "yr26_qLvhM0nE";
const local_5a2b359c = "yr26_WPCQXXG6";
const local_f2205584 = "yr26_zxFn-nG-";
const local_bba16ff0 = "yr26_iPgZuZy-";
const local_a39e8f46 = "yr26_bqhN6Jgy";
const local_f1b11689 = "yr26_J-pXbRJr";
const local_276191cd = "yr26_qubCB1lZ";
const symbol_005 = {
  modal: local_4154c711,
  sub: local_9d490dff,
  top: local_dc52c031,
  bottom: local_280dc7a0,
  title: local_7791a442,
  section: local_9958368e,
  profileSection: local_05bad8f9,
  label: local_3382b58f,
  labelRow: local_a1e7e0e9,
  dim: local_a9ce7776,
  row: local_d036b26a,
  icon: local_a652e08b,
  iconGradient: local_2ec7430a,
  name: local_18482d2f,
  nameGradient: local_03e55acd,
  namePinBadge: local_f71d39a5,
  promoImage: local_7b7a9ff6,
  features: local_af619ec4,
  featureContent: local_e743aaf5,
  featureTitle: local_03a7a3cc,
  gradientText: local_b98e2b72,
  soon: local_570203d7,
  infoBtn: local_5a2b359c,
  footer: local_f2205584,
  methodSelectRow: local_bba16ff0,
  methodSelectLabel: local_a39e8f46,
  methodSelect: local_f1b11689,
  subscribeBtn: local_276191cd,
};
const local_a3b09dcc = "yr26_JZx3Mnv9";
const local_e3cffaad = {
  cancelBtn: local_a3b09dcc,
};
const local_2f47b83f = "yr26_NPhi21Ft";
const local_bd5b6eef = "yr26_zBhgQmBq";
const local_6b1d4a55 = "yr26_-hGC73Et";
const local_2859ddcf = "yr26_obYMvlTs";
const local_c962e18c = "yr26_GjQZuuZa";
const local_5cdf0def = "yr26_gr2nCItH";
const local_daf2f2ee = "yr26_ItSRFi0h";
const local_1aa9bab2 = "yr26_ixF-Te8Z";
const local_c074f495 = "yr26_OM3Y-zMV";
const local_f07a7868 = "yr26_lATV-Bfd";
const local_732f17b2 = "yr26_kcwqrDEv";
const local_7743a651 = "yr26_1UTTljv4";
const local_5910f1d2 = "yr26_-Wu6s4qV";
const local_987c3754 = "yr26_HRwOLfKQ";
const local_61bc158c = "yr26_WcDpq79n";
const local_91bebffb = "yr26_hJEkCKqU";
const local_78c57f83 = "yr26_OdTqNHu3";
const local_9f3d11e6 = "yr26_CI3Jh-nY";
const local_a9a48bda = "yr26_7d4Hq04-";
const local_f849c700 = "yr26_2uZFDzX7";
const local_36276f80 = "yr26_JUl84Cyz";
const local_b083d537 = {
  panel: local_2f47b83f,
  stage: local_bd5b6eef,
  heading: local_6b1d4a55,
  back: local_2859ddcf,
  primary: local_c962e18c,
  secondary: local_5cdf0def,
  reselect: local_daf2f2ee,
  terms: local_1aa9bab2,
  term: local_c074f495,
  consent: local_f07a7868,
  selected: local_732f17b2,
  amount: local_7743a651,
  summary: local_5910f1d2,
  recipient: local_987c3754,
  notice: local_61bc158c,
  message: local_91bebffb,
  legal: local_78c57f83,
  textButton: local_9f3d11e6,
  loading: local_a9a48bda,
  expiry: local_f849c700,
  srOnly: local_36276f80,
};
const local_57962c9e = (arg) =>
  `${new Intl.NumberFormat("ru-RU", {
    maximumFractionDigits: 2,
  })
    .format(arg / 100)
    .replace(/[\u00a0\u202f]/g, "./chunk-1d4f571ab6f3.js")} ₽`;
const local_c9179fb5 = (arg) =>
  `${arg} ${arg === 1 ? "месяц" : arg === 3 ? "месяца" : "месяцев"}`;
const local_8ba4b2fe = (arg) => Number.isSafeInteger(arg) && arg > 0;
function symbol_002(arg) {
  const { step: local, kind: local_2, quote: local_3 } = arg;
  const local_4 = !!arg.onReturnToPending;
  const local_5 =
    arg.stageBePaidAvailable === true ||
    (local_4 && arg.providerLabel === "bePaid");
  const local_6 = local === "creating" || local === "resolving";
  const local_7 =
    arg.canEditTerms && arg.canStartNewAttempt && !local_6 && !local_4;
  const local_8 =
    local_3 &&
    arg.offers.some(
      (arg) =>
        arg.months === local_3.months &&
        arg.initialAmountMinor === local_3.initialAmountMinor &&
        arg.quoteVersion === local_3.quoteVersion,
    );
  const local_9 =
    local === "terms" &&
    local_7 &&
    local_3 &&
    local_3.months === arg.months &&
    local_3.currency === "RUB" &&
    local_8ba4b2fe(local_3.initialAmountMinor) &&
    local_8;
  const local_10 =
    local_2 === "self" && arg.canOfferAutoRenewal && !arg.agreement.enabled;
  const local_11 =
    local === "routes"
      ? "Способ оплаты"
      : local === "terms" || local === "internationalTerms"
        ? "Срок подписки"
        : null;
  const local_12 = arg.stageBePaidOffers?.find(
    (arg) => arg.months === arg.selectedStageMonths,
  );
  const local_13 = arg.usdRate;
  const local_14 = (arg, arg_2) => {
    if (arg.usdRatePending) {
      return "Загружаем цену…";
    }
    return imported_32(arg, local_13, arg_2);
  };
  const local_15 = `${symbol_005.subscribeBtn} ${local_b083d537.primary}`;
  const local_16 =
    local_3 && local_8ba4b2fe(local_3.initialAmountMinor)
      ? imported_15("div", {
          className: local_b083d537.summary,
          children: [
            local_2 === "gift" &&
              arg.recipientName &&
              imported_15("div", {
                className: local_b083d537.recipient,
                children: ["Подарок для ", arg.recipientName],
              }),
            imported_15("div", {
              children: [
                "НУКСТА · ",
                local_c9179fb5(local_3.months),
                " · ",
                imported_15("strong", {
                  children:
                    local_3.currency === "BYN"
                      ? local_14(local_3.initialAmountMinor)
                      : local_57962c9e(local_3.initialAmountMinor),
                }),
              ],
            }),
          ],
        })
      : null;
  return imported_15("section", {
    className: local_b083d537.panel,
    "data-purchase-step": local,
    "aria-busy": local_6 || arg.internationalBusy,
    tabIndex: -1,
    ref: (arg) => {
      if (!arg) {
        return;
      }
      const local = arg.dataset.focusedStep;
      arg.dataset.focusedStep = local;
      if (
        !local ||
        local === local ||
        (local === "resolving" && local === "overview")
      ) {
        return;
      }
      const local_2 =
        arg.querySelector("[data-purchase-heading]") ??
        arg.querySelector("button:not(:disabled)") ??
        arg;
      local_2.focus({
        preventScroll: true,
      });
      requestAnimationFrame(() => {
        if (!arg.isConnected || arg.dataset.focusedStep !== local) {
          return;
        }
        const local = arg.closest("[data-purchase-scroll]");
        if (
          local &&
          (local === "routes" ||
            local === "terms" ||
            local === "internationalTerms")
        ) {
          local.scrollTo({
            top: local.scrollHeight,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
              .matches
              ? "instant"
              : "smooth",
          });
        } else {
          local_2.scrollIntoView({
            block: "nearest",
          });
        }
      });
    },
    children: imported_15(
      "div",
      {
        className: local_b083d537.stage,
        children: [
          local_11 &&
            imported_15("h3", {
              className: local_b083d537.heading,
              tabIndex: -1,
              "data-purchase-heading": true,
              children: local_11,
            }),
          local === "overview" &&
            imported_15("button", {
              type: "button",
              className: local_15,
              disabled: !local_7,
              onClick: () => {
                if (local_7) {
                  arg.onBegin();
                }
              },
              children: local_2 === "gift" ? "Подарить" : "Купить",
            }),
          local === "routes" &&
            imported_15(imported_18, {
              children: [
                imported_15("button", {
                  type: "button",
                  className: local_15,
                  disabled: !local_7 || arg.internationalBusy,
                  onClick: () => {
                    if (local_7 && !arg.internationalBusy) {
                      arg.onRubles();
                    }
                  },
                  children: "Оплатить в рублях",
                }),
                local_5 &&
                  imported_15("button", {
                    type: "button",
                    className: local_b083d537.secondary,
                    disabled: !local_5 || !local_7 || arg.internationalBusy,
                    onClick: () => {
                      if (local_5 && local_7 && !arg.internationalBusy) {
                        arg.onInternational();
                      }
                    },
                    children: arg.internationalBusy
                      ? imported_15("span", {
                          className: local_b083d537.loading,
                          children: [
                            imported_15(imported_27, {
                              size: "xs",
                            }),
                            " Открываем оплату…",
                          ],
                        })
                      : "Другие способы оплаты",
                  }),
                local_4 &&
                  imported_15(imported_18, {
                    children: [
                      imported_15("p", {
                        className: local_b083d537.notice,
                        children:
                          "Текущий счёт ещё открыт. После его закрытия можно будет выбрать способ оплаты.",
                      }),
                      imported_15("button", {
                        type: "button",
                        className: local_b083d537.secondary,
                        onClick: arg.onCheckStatus,
                        children: "Проверить статус",
                      }),
                      imported_15("button", {
                        type: "button",
                        className: local_b083d537.secondary,
                        onClick: arg.onReturnToPending,
                        children: "К текущей оплате",
                      }),
                    ],
                  }),
                arg.internationalUnavailable &&
                  imported_15("div", {
                    className: local_b083d537.message,
                    role: "alert",
                    children: [
                      arg.internationalUnavailable,
                      arg.onInternationalPreview &&
                        imported_15("button", {
                          type: "button",
                          className: local_b083d537.textButton,
                          onClick: arg.onInternationalPreview,
                          children: "Информация об оплате",
                        }),
                    ],
                  }),
              ],
            }),
          local === "internationalTerms" &&
            imported_15(imported_18, {
              children: [
                arg.usdRatePending
                  ? imported_15("p", {
                      className: local_b083d537.loading,
                      role: "status",
                      children: [
                        imported_15(imported_27, {
                          size: "xs",
                        }),
                        "Загружаем цены…",
                      ],
                    })
                  : imported_15("fieldset", {
                      className: local_b083d537.terms,
                      disabled: !local_7 || arg.internationalBusy,
                      children: [
                        imported_15("legend", {
                          className: local_b083d537.srOnly,
                          children: "Выберите срок подписки",
                        }),
                        arg.stageBePaidOffers?.map((arg) =>
                          imported_15(
                            "label",
                            {
                              className: `${local_b083d537.term} ${arg.selectedStageMonths === arg.months ? local_b083d537.selected : ""}`,
                              children: [
                                imported_15("input", {
                                  type: "radio",
                                  name: `nuksta-${local_2}-bepaid-months`,
                                  checked:
                                    arg.selectedStageMonths === arg.months,
                                  onChange: () =>
                                    arg.onStageMonthsChange?.(arg.months),
                                }),
                                imported_15("span", {
                                  children: local_c9179fb5(arg.months),
                                }),
                                imported_15("span", {
                                  className: local_b083d537.amount,
                                  children: local_14(
                                    arg.amountMinor,
                                    arg.usdAmountMinor,
                                  ),
                                }),
                              ],
                            },
                            arg.months,
                          ),
                        ),
                      ],
                    }),
                local_2 === "self" &&
                arg.internationalRenewal &&
                !arg.usdRatePending
                  ? imported_15("label", {
                      className: local_b083d537.consent,
                      children: [
                        imported_15("input", {
                          type: "checkbox",
                          checked: arg.internationalAuto === true,
                          disabled: !local_7 || arg.internationalBusy,
                          onChange: (arg) =>
                            arg.onInternationalAutoChange?.(
                              arg.currentTarget.checked,
                            ),
                        }),
                        imported_15("span", {
                          children: [
                            "Подключить автопродление за ",
                            new Intl.NumberFormat("ru-RU", {
                              minimumFractionDigits: 2,
                            }).format(
                              arg.internationalRenewal.amountMinor / 100,
                            ),
                            " BYN в месяц.",
                            "./chunk-1d4f571ab6f3.js",
                            imported_15("a", {
                              href: "https://xn--d1ah4a.xn--90ais/legal/recurring/",
                              target: "_blank",
                              rel: "noopener noreferrer",
                              children: "Условия автопродления",
                            }),
                          ],
                        }),
                      ],
                    })
                  : imported_15("p", {
                      className: local_b083d537.notice,
                      children: "Оплата через bePaid без автопродления.",
                    }),
                local_13 &&
                  imported_15("p", {
                    className: local_b083d537.notice,
                    children: "Сумма в долларах ориентировочная.",
                  }),
                imported_15("p", {
                  className: local_b083d537.legal,
                  children: imported_15("a", {
                    href: "https://xn--d1ah4a.xn--90ais/legal/offer/",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    children: "Публичная оферта",
                  }),
                }),
                imported_15("button", {
                  type: "button",
                  className: local_15,
                  disabled:
                    !local_12 ||
                    !local_7 ||
                    arg.internationalBusy ||
                    arg.usdRatePending,
                  onClick: arg.onStagePay,
                  children: arg.internationalBusy
                    ? imported_15("span", {
                        className: local_b083d537.loading,
                        children: [
                          imported_15(imported_27, {
                            size: "xs",
                          }),
                          " Открываем оплату…",
                        ],
                      })
                    : "Перейти к оплате",
                }),
              ],
            }),
          local === "terms" &&
            imported_15(imported_18, {
              children: [
                imported_15("fieldset", {
                  className: local_b083d537.terms,
                  disabled: !local_7,
                  children: [
                    imported_15("legend", {
                      className: local_b083d537.srOnly,
                      children: "Выберите срок подписки",
                    }),
                    arg.offers.map((arg) =>
                      imported_15(
                        "label",
                        {
                          className: `${local_b083d537.term} ${arg.months === arg.months ? local_b083d537.selected : ""}`,
                          children: [
                            imported_15("input", {
                              type: "radio",
                              name: `nuksta-${local_2}-months`,
                              value: arg.months,
                              checked: arg.months === arg.months,
                              onChange: () => {
                                if (local_7) {
                                  arg.onMonthsChange(arg.months);
                                }
                              },
                            }),
                            imported_15("span", {
                              children: local_c9179fb5(arg.months),
                            }),
                            imported_15("span", {
                              className: local_b083d537.amount,
                              children: local_57962c9e(arg.initialAmountMinor),
                            }),
                          ],
                        },
                        arg.months,
                      ),
                    ),
                  ],
                }),
                local_16,
                arg.methodSelector,
                local_2 === "gift"
                  ? imported_15("p", {
                      className: local_b083d537.notice,
                      children:
                        "Это разовый подарок. Автопродление не подключается",
                    })
                  : arg.agreement.enabled
                    ? imported_15("p", {
                        className: local_b083d537.notice,
                        children:
                          arg.agreement.summary || "Автопродление подключено",
                      })
                    : local_10
                      ? imported_15("label", {
                          className: local_b083d537.consent,
                          children: [
                            imported_15("input", {
                              type: "checkbox",
                              checked: arg.newAutoConsent,
                              disabled: !local_7,
                              onChange: (arg) => {
                                if (local_7) {
                                  arg.onNewAutoConsentChange(
                                    arg.currentTarget.checked,
                                  );
                                }
                              },
                            }),
                            imported_15("span", {
                              children: [
                                arg.agreement.requiresNewConsent
                                  ? "Подключить"
                                  : "Включить",
                                " автопродление. ",
                                imported_15("a", {
                                  href: "/recurring-terms",
                                  target: "_blank",
                                  rel: "noopener noreferrer",
                                  children: "Условия автопродления",
                                }),
                              ],
                            }),
                          ],
                        })
                      : imported_15("p", {
                          className: local_b083d537.notice,
                          children: "Новое автопродление не подключается",
                        }),
                local_2 === "self" &&
                  local_10 &&
                  arg.newAutoConsent &&
                  local_3 &&
                  imported_15("p", {
                    className: local_b083d537.notice,
                    children: [
                      "Далее — ",
                      local_57962c9e(local_3.renewalAmountMinor),
                      " каждый месяц после окончания оплаченного срока. Напомним за 3 дня до окончания.",
                    ],
                  }),
                imported_15("p", {
                  className: local_b083d537.legal,
                  children: imported_15("a", {
                    href: "/subscription-terms",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    children: "Условия платного доступа ИТД НУКСТА",
                  }),
                }),
                imported_15("button", {
                  type: "button",
                  className: local_15,
                  disabled: !local_9,
                  onClick: () => {
                    if (local_9) {
                      arg.onPay();
                    }
                  },
                  children: local_3
                    ? `${local_2 === "gift" ? "Подарить за" : "Оплатить"} ${local_57962c9e(local_3.initialAmountMinor)}`
                    : "Загружаем условия…",
                }),
              ],
            }),
          local === "resolving" &&
            imported_15("p", {
              className: local_b083d537.loading,
              role: "status",
              children: [
                imported_15(imported_27, {
                  size: "xs",
                }),
                "Проверяем предыдущую оплату…",
              ],
            }),
          local === "creating" &&
            imported_15(imported_18, {
              children: [
                local_16,
                imported_15("p", {
                  className: local_b083d537.loading,
                  role: "status",
                  children: [
                    imported_15(imported_27, {
                      size: "xs",
                    }),
                    local_2 === "gift"
                      ? "Оформляем подарок…"
                      : "Открываем оплату…",
                  ],
                }),
              ],
            }),
          local === "pending" &&
            imported_15(imported_18, {
              children: [
                local_16,
                arg.providerLabel &&
                  imported_15("p", {
                    className: local_b083d537.notice,
                    children: ["Оплата через ", arg.providerLabel],
                  }),
                arg.pendingSummary &&
                  imported_15("p", {
                    className: local_b083d537.notice,
                    children: arg.pendingSummary,
                  }),
                imported_15("p", {
                  className: local_b083d537.notice,
                  role: "status",
                  children: "Ожидаем подтверждение оплаты",
                }),
                arg.canResume === true &&
                  imported_15("button", {
                    type: "button",
                    className: local_15,
                    disabled: arg.internationalBusy,
                    onClick: arg.onResume,
                    children: "Продолжить оплату",
                  }),
                imported_15("button", {
                  type: "button",
                  className: local_b083d537.secondary,
                  onClick: arg.onCheckStatus,
                  children: "Проверить статус",
                }),
                arg.canReselect &&
                  imported_15("button", {
                    type: "button",
                    className: local_b083d537.reselect,
                    onClick: arg.onReselect,
                    children: "Вернуться к выбору",
                  }),
                arg.canSwitchStagePayment &&
                  imported_15("button", {
                    type: "button",
                    className: local_b083d537.reselect,
                    onClick: arg.onSwitchStagePayment,
                    children: "Сменить способ оплаты",
                  }),
                imported_15("p", {
                  className: local_b083d537.notice,
                  children:
                    "Закрытие окна не отменяет платёж. Повторно оплачивать не нужно.",
                }),
              ],
            }),
          local === "reviewRequired" &&
            imported_15(imported_18, {
              children: [
                local_16,
                arg.canRestartStageBePaid
                  ? imported_15(imported_18, {
                      children: [
                        imported_15("p", {
                          className: local_b083d537.notice,
                          role: "status",
                          children:
                            "Оплата не начиналась. Можно вернуться к выбору.",
                        }),
                        imported_15("button", {
                          type: "button",
                          className: local_15,
                          onClick: arg.onRestartStageBePaid,
                          children: "Начать заново",
                        }),
                      ],
                    })
                  : imported_15("p", {
                      className: local_b083d537.message,
                      role: "alert",
                      children:
                        "Статус оплаты нужно проверить в поддержке. Повторно оплачивать не нужно.",
                    }),
              ],
            }),
          local === "active" &&
            imported_15("p", {
              className: local_b083d537.notice,
              role: "status",
              children: [
                "Подписка активна",
                arg.actualExpiryLabel &&
                  imported_15("span", {
                    className: local_b083d537.expiry,
                    children: ["Действует до ", arg.actualExpiryLabel],
                  }),
              ],
            }),
          arg.error &&
            imported_15("div", {
              className: local_b083d537.message,
              role: "alert",
              children: [
                arg.error,
                (local === "resolving" || local === "terms") &&
                  imported_15("button", {
                    type: "button",
                    className: local_b083d537.textButton,
                    onClick: arg.onRetryRead,
                    children: "Повторить проверку",
                  }),
              ],
            }),
          !local_4 &&
            (local === "routes" ||
              local === "terms" ||
              local === "internationalTerms") &&
            imported_15("button", {
              type: "button",
              className: local_b083d537.back,
              disabled: arg.internationalBusy || !local_7,
              onClick: () => {
                if (local_7 && !arg.internationalBusy) {
                  arg.onBack();
                }
              },
              children: "Назад",
            }),
        ],
      },
      local,
    ),
  });
}
const local_a1e12a9e_2 = new Map();
const local_e5892471 = (arg, arg_2) => `itd:gift-attempt:${arg}:${arg_2}`;
function fn_a4652e59(arg, arg_2) {
  const local = local_e5892471(arg, arg_2);
  let local_2 = local_a1e12a9e_2.get(local);
  try {
    local_2 = sessionStorage.getItem(local) ?? local_2;
  } catch {}
  if (!local_2 || !/^[0-9a-f-]{36}$/i.test(local_2)) {
    local_2 = crypto.randomUUID();
  }
  local_a1e12a9e_2.set(local, local_2);
  try {
    sessionStorage.setItem(local, local_2);
  } catch {}
  return local_2;
}
function fn_f59e472a(arg, arg_2) {
  const local = local_e5892471(arg, arg_2);
  local_a1e12a9e_2.delete(local);
  try {
    sessionStorage.removeItem(local);
  } catch {}
}
const local_6ee9dfd5 = "itdBePaidBack";
const local_ecfb682b = "itdBePaidReturn";
const local_48b06a35 = () =>
  window.location.pathname + window.location.search + window.location.hash;
function fn_9fd353ea(arg) {
  const local = {
    ...window.history.state,
  };
  if (arg) {
    local[local_6ee9dfd5] = arg;
  } else {
    delete local[local_6ee9dfd5];
  }
  window.history.replaceState(local, "");
}
function fn_d72b1f7f(arg, arg_2) {
  try {
    if (arg_2 && imported_33(window.location.origin)) {
      const local = {
        ...arg_2,
        path: local_48b06a35(),
        openedAt: Date.now(),
      };
      fn_9fd353ea(local);
      try {
        window.sessionStorage.setItem(local_ecfb682b, JSON.stringify(local));
      } catch {}
    }
  } catch {}
  try {
    window.location.assign(arg);
  } catch (error) {
    fn_72dd2ec7();
    throw error;
  }
}
function fn_72dd2ec7() {
  try {
    if (
      imported_33(window.location.origin) &&
      window.history.state?.[local_6ee9dfd5]
    ) {
      fn_9fd353ea(null);
    }
  } catch {}
}
const local_a1e12a9e_3 = new Map();
function fn_da45f5b9(arg) {
  const local = `itd:self-attempt:${arg}`;
  let local_2 = local_a1e12a9e_3.get(arg);
  try {
    local_2 = sessionStorage.getItem(local) ?? local_2;
  } catch {}
  if (!local_2 || !/^[0-9a-f-]{36}$/i.test(local_2)) {
    local_2 = crypto.randomUUID();
  }
  local_a1e12a9e_3.set(arg, local_2);
  try {
    sessionStorage.setItem(local, local_2);
  } catch {}
  return local_2;
}
function fn_451f0732(arg) {
  local_a1e12a9e_3.delete(arg);
  try {
    sessionStorage.removeItem(`itd:self-attempt:${arg}`);
  } catch {}
}
const local_a4011b04 = (arg) => {
  const local = imported_36();
  return {
    scope: arg,
    step: "resolving",
    months: 1,
    auto: false,
    state: null,
    attempt: null,
    error: null,
    internationalBusy: false,
    unavailable: null,
    preview: null,
    usdRate: local,
    usdRatePending: !local,
    stageBePaidAvailable: false,
    stageBePaidOffers: [],
    internationalAuto: false,
    selectedStageMonths: null,
    stageSwitchRequested: false,
  };
};
const local_92fb4f6d = [
  "months",
  "initialAmountMinor",
  "currency",
  "quoteVersion",
  "renewalMonths",
  "renewalAmountMinor",
  "renewalCurrency",
  "autoRenewal",
  "consentVersion",
  "provider",
  "fingerprint",
  "recipientUserId",
];
const local_882224b7 = (arg, arg_2) =>
  !!arg && !!arg_2 && local_92fb4f6d.every((arg) => arg[arg] === arg_2[arg]);
const local_d7512db8 = (arg) => {
  if (arg) {
    return new Intl.DateTimeFormat("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(arg));
  }
  return null;
};
const local_f485d0a6 =
  "Не удалось проверить оплату. Повторите проверку; повторно платить не нужно.";
const local_6f5f57fb = {
  recipient_not_found: "Получатель не найден",
  recipient_already_subscribed: "У пользователя уже есть подписка",
  cannot_gift_yourself: "Нельзя подарить подписку себе",
  gift_payment_unavailable: "Не удалось создать платёж. Попробуйте позже",
  gift_payment_review_required:
    "Статус предыдущего платежа нужно проверить в поддержке. Повторно оплачивать не нужно",
  gift_recipient_conflict:
    "Этот платёж создан для другого получателя. Откройте окно подарка ещё раз",
  quote_changed:
    "Условия оплаты изменились. Проверьте их перед новой попыткой.",
};
const local_b60cae7c = (arg) => {
  if (
    arg &&
    typeof arg === "object" &&
    "code" in arg &&
    typeof arg.code === "string"
  ) {
    return local_6f5f57fb[arg.code] ?? null;
  }
  return null;
};
function symbol_006(arg) {
  const local = `${arg.open}:${arg.eligible}:${arg.ownerId}:${arg.kind}:${arg.recipientId}:${arg.scopeKey}`;
  const [local_2, local_3] = imported_19(() => local_a4011b04(local));
  const local_4 = local_2.scope === local ? local_2 : local_a4011b04(local);
  const local_5 = imported_20(arg);
  local_5.current = arg;
  const local_6 = imported_20(true);
  const local_7 = imported_20(false);
  const local_8 = imported_20(0);
  const local_9 = imported_20(0);
  const local_10 = imported_20(false);
  const local_11 = imported_20(local_4);
  local_11.current = local_4;
  const local_12 = imported_20(null);
  const local_13 = imported_20(0);
  const local_14 = imported_20(null);
  const local_15 = (arg) => {
    local_11.current = {
      ...local_11.current,
      ...arg,
    };
    local_3(local_11.current);
  };
  const local_16 = () => {
    local_13.current++;
    if (local_12.current !== null) {
      clearInterval(local_12.current);
    }
    local_12.current = null;
    local_14.current?.cleanup();
    local_14.current = null;
  };
  const local_17 = () => {
    const local = local_5.current;
    const local_2 = local_8.current;
    const local_3 = local.captureCurrent();
    return () =>
      local_6.current &&
      !local_7.current &&
      local_5.current.open &&
      local_5.current.eligible &&
      local_8.current === local_2 &&
      local_5.current.scopeKey === local.scopeKey &&
      local_5.current.ownerId === local.ownerId &&
      local_5.current.recipientId === local.recipientId &&
      local_5.current.kind === local.kind &&
      local_3();
  };
  const local_18 = () =>
    imported_37(local_5.current.kind, local_5.current.recipientId);
  const local_19 = () => {
    const local = local_5.current;
    if (!local.ownerId) {
      throw new Error("Требуется авторизация");
    }
    if (local.kind === "gift") {
      return fn_a4652e59(local.ownerId, local.recipientId);
    }
    return fn_da45f5b9(local.ownerId);
  };
  const local_20 = () => {
    const local = local_5.current;
    local.ownerId &&
      (local.kind === "gift"
        ? fn_f59e472a(local.ownerId, local.recipientId)
        : fn_451f0732(local.ownerId));
  };
  const local_21 = () => {
    local_16();
    local_20();
    local_7.current = true;
    local_5.current.onSucceeded();
  };
  const local_22 = (arg) =>
    arg?.provider === "bepaid" &&
    typeof window !== "undefined" &&
    imported_33(window.location.origin);
  const local_23 = (arg) => {
    const {
      ownerId: local,
      kind: local_2,
      recipientId: local_3,
      recipientName: local_4,
      recipientUsername: local_5,
    } = local_5.current;
    fn_d72b1f7f(
      arg,
      local
        ? local_2 === "self"
          ? {
              ownerId: local,
              kind: local_2,
            }
          : local_3 && local_4 !== null
            ? {
                ownerId: local,
                kind: local_2,
                recipient: {
                  id: local_3,
                  name: local_4,
                  username: local_5,
                },
              }
            : null
        : null,
    );
  };
  const local_24 = (arg) =>
    !!arg &&
    typeof window !== "undefined" &&
    imported_33(window.location.origin);
  const local_25 = async () => {
    const local = local_17();
    local_20();
    local_15({
      stageSwitchRequested: false,
    });
    await fn();
    if (local() && local_11.current.step === "overview") {
      local_15({
        step: "routes",
      });
    }
  };
  const local_26 = () => {
    const local = local_11.current.state;
    return (
      !local_10.current &&
      !local_7.current &&
      local_5.current.open &&
      local_5.current.eligible &&
      !!local?.canEditTerms &&
      !!local.canStartNewAttempt &&
      ![
        "pending",
        "creating",
        "resolving",
        "reviewRequired",
        "active",
      ].includes(local_11.current.step)
    );
  };
  const local_27 = (arg) => {
    local_15({
      attempt: arg,
      error: null,
    });
    if (arg.paid && arg.status === "succeeded") {
      local_21();
      return;
    }
    if (arg.status === "failed" || arg.status === "review_required") {
      local_16();
      local_15({
        step: "reviewRequired",
      });
      return;
    }
    if (arg.status === "canceled") {
      local_16();
      if (local_24(arg.quote)) {
        local_25();
      } else {
        fn(true);
      }
      return;
    }
    local_15({
      step: "pending",
    });
  };
  const local_28 = (arg) => {
    local_16();
    const local = local_13.current;
    const local_2 = local_17();
    const local_3 = local_18();
    const local_4 = Date.now() + 8 * 60000;
    const local_5 = local_19();
    const local_6 =
      local_11.current.attempt?.quote ?? local_11.current.state?.quote;
    const local_7 = local_6?.provider === "yookassa" && local_24(local_6);
    let local_8 = false;
    let local_9 = -Infinity;
    const local_10 = async (arg = false) => {
      if (!local_2() || local !== local_13.current) {
        return;
      }
      const local = Date.now();
      if (local >= local_4) {
        if (!local_7) {
          local_16();
          local_15({
            error:
              "Подтверждение задерживается. Проверьте статус позже; повторно платить не нужно.",
          });
          return;
        }
        if (!arg && local - local_9 < 30000) {
          return;
        }
      }
      if (
        !(local_7 && typeof document !== "undefined" && document.hidden) &&
        !local_8
      ) {
        local_8 = true;
        local_9 = local;
        try {
          const local =
            local_3.kind === "gift"
              ? await imported_34.getGiftCheckout(arg, local_3.recipientUserId)
              : await imported_34.getCheckoutPayment(
                  arg,
                  local_11.current.state?.agreement,
                );
          if (!local_2() || local !== local_13.current) {
            return;
          }
          if (!local_882224b7(local_6, local.quote)) {
            local_16();
            local_15({
              step: "reviewRequired",
              error:
                "Условия предыдущей оплаты изменились. Повторно платить не нужно.",
            });
            return;
          }
          local_27(local);
          if (
            !local_2() ||
            local !== local_13.current ||
            local_11.current.step !== "pending"
          ) {
            return;
          }
          const local_2 = await imported_34.getCheckoutState(local_3, local_5);
          if (!local_2() || local !== local_13.current) {
            return;
          }
          if (local_2.state === "succeeded") {
            local_21();
            return;
          }
          if (
            ["pending", "processing"].includes(local_2.state) &&
            local_2.attemptId === arg &&
            local_882224b7(local_6, local_2.quote)
          ) {
            local_15({
              state: local_2,
              attempt: {
                ...local,
                confirmationUrl: local_2.confirmationUrl,
              },
              error: null,
            });
          } else if (
            local_2.state === "canceled" &&
            local_2.canEditTerms &&
            local_2.canStartNewAttempt
          ) {
            local_16();
            local_20();
            local_15({
              state: local_2,
              attempt: null,
              stageSwitchRequested: false,
              step: local_24(local_6) ? "routes" : "terms",
            });
          } else {
            local_16();
            local_15({
              state: local_2,
              step: "reviewRequired",
            });
          }
        } catch {
          if (local_2() && local === local_13.current) {
            local_15({
              error: local_f485d0a6,
            });
          }
        } finally {
          local_8 = false;
        }
      }
    };
    if (local_7) {
      const local = () => {
        local_10(true);
      };
      window.addEventListener?.("focus", local);
      if (typeof document !== "undefined") {
        document.addEventListener("visibilitychange", local);
      }
      local_14.current = {
        refresh: local,
        cleanup: () => {
          window.removeEventListener?.("focus", local);
          if (typeof document !== "undefined") {
            document.removeEventListener("visibilitychange", local);
          }
        },
      };
    }
    local_12.current = setInterval(() => {
      local_10();
    }, 2000);
    local_10();
  };
  async function fn(arg = false, arg_2 = null, arg_3 = false) {
    if (
      !local_5.current.open ||
      !local_5.current.eligible ||
      !local_5.current.ownerId ||
      local_7.current ||
      local_10.current
    ) {
      return;
    }
    const local = local_17();
    const local_2 = ++local_9.current;
    const local_3 = local_18();
    local_15({
      step: "resolving",
      error: null,
    });
    try {
      const local = await imported_34.getCheckoutState(local_3, local_19());
      if (!local() || local_2 !== local_9.current) {
        return;
      }
      const local_2 = local_11.current.months;
      const local_3 = local.offers.some((arg) => arg.months === local_2)
        ? local_2
        : (local.offers[0]?.months ?? local_2);
      local_15({
        state: local,
        months: local_3,
        attempt: null,
        error: arg_2,
      });
      if (local.state === "succeeded") {
        local_21();
        return;
      }
      if (local.state === "pending" || local.state === "processing") {
        local_15({
          step: "pending",
          stageSwitchRequested:
            arg_3 &&
            (local_22(local.quote) ||
              (typeof window !== "undefined" &&
                window.location.origin === "https://disabled.invalid")),
        });
        local_28(local.attemptId);
        return;
      }
      if (
        local.state === "review_required" ||
        !local.canEditTerms ||
        !local.canStartNewAttempt
      ) {
        local_15({
          step: "reviewRequired",
        });
        return;
      }
      if (arg || local.state === "canceled" || local.state === "failed") {
        local_20();
      }
      const local_4 =
        arg_3 && local.state === "canceled" && local_24(local.quote);
      local_15({
        step: local_4 ? "routes" : arg ? "terms" : "overview",
      });
    } catch {
      if (local() && local_2 === local_9.current) {
        local_15({
          step: "resolving",
          error: local_f485d0a6,
        });
      }
    }
  }
  imported_21(() => {
    local_6.current = true;
    local_7.current = false;
    local_8.current++;
    local_9.current++;
    local_10.current = false;
    local_16();
    local_15(local_a4011b04(local));
    if (arg.open && arg.eligible && arg.ownerId) {
      fn(false, null, !arg.preferCurrentPayment);
    }
    return () => {
      local_8.current++;
      local_9.current++;
      local_7.current = true;
      local_16();
    };
  }, [
    arg.open,
    arg.eligible,
    arg.ownerId,
    arg.recipientId,
    arg.kind,
    arg.scopeKey,
    arg.preferCurrentPayment,
  ]);
  imported_21(
    () => () => {
      local_6.current = false;
      local_7.current = true;
      local_16();
    },
    [],
  );
  imported_21(() => {
    if (
      !arg.open ||
      !arg.eligible ||
      !arg.ownerId ||
      typeof window === "undefined" ||
      !imported_33(window.location.origin)
    ) {
      return;
    }
    let local = false;
    let local_2;
    const local_3 = arg.captureCurrent();
    const local_4 = async () => {
      try {
        const {
          offers: local,
          usdRate: local_2,
          renewal: local_3,
        } = await imported_34.getStageBePaidOffers(arg.kind);
        if (local || local_7.current || !local_3()) {
          return;
        }
        const local_4 = local_11.current.selectedStageMonths;
        const local_5 = local_11.current.internationalRenewal;
        const local_6 =
          !!local_3 &&
          local_3.amountMinor === local_5?.amountMinor &&
          local_3.consentVersion === local_5?.consentVersion;
        local_15({
          stageBePaidAvailable: local.length > 0,
          stageBePaidOffers: local,
          usdRate: local_2,
          usdRatePending: false,
          internationalRenewal: local_3,
          internationalAuto: local_6 && local_11.current.internationalAuto,
          selectedStageMonths: local.some((arg) => arg.months === local_4)
            ? local_4
            : (local[0]?.months ?? null),
        });
        const local_7 = local_2
          ? Math.max(100, Date.parse(local_2.validUntil) - Date.now() + 50)
          : imported_35;
        local_2 = setTimeout(() => {
          local_4();
        }, local_7);
      } catch {
        if (!local && !local_7.current && local_3()) {
          local_15({
            usdRatePending: false,
          });
          local_2 = setTimeout(() => {
            local_4();
          }, imported_35);
        }
      }
    };
    local_4();
    return () => {
      local = true;
      clearTimeout(local_2);
    };
  }, [local]);
  imported_21(() => {
    if (
      !arg.open ||
      typeof window === "undefined" ||
      typeof window.addEventListener !== "function" ||
      !imported_33(window.location.origin)
    ) {
      return;
    }
    const local = (arg) => {
      if (!(!arg.persisted || !local_5.current.open || local_7.current)) {
        fn_72dd2ec7();
        local_8.current++;
        local_9.current++;
        local_16();
        local_10.current = false;
        local_15({
          internationalBusy: false,
        });
        fn(false, null, true);
      }
    };
    window.addEventListener("pageshow", local);
    return () => window.removeEventListener("pageshow", local);
  }, [local]);
  const local_29 = () => {
    try {
      const local = window.open("", "_blank");
      if (local) {
        local.opener = null;
      }
      return local;
    } catch {
      return null;
    }
  };
  const local_30 = (arg, arg_2 = null) => {
    if (arg_2 && !arg_2.closed) {
      try {
        arg_2.location.href = arg;
        return;
      } catch {
        arg_2.close();
      }
    }
    window.location.href = arg;
  };
  const local_31 = async () => {
    if (!local_26() || local_11.current.step !== "terms") {
      return;
    }
    const local = local_17();
    const local_2 = local_18();
    const local_3 = local_11.current.state;
    let local_4;
    try {
      local_4 = imported_38(
        local_3,
        local_2,
        local_19(),
        local_11.current.months,
        local_11.current.auto,
        local_5.current.methodId,
      );
    } catch {
      local_15({
        error: "Условия изменились. Повторите проверку оплаты.",
      });
      return;
    }
    local_10.current = true;
    local_9.current++;
    local_16();
    const local_5 = local_4.methodId ? null : local_29();
    local_15({
      step: "creating",
      error: null,
    });
    try {
      const local =
        local_2.kind === "gift"
          ? await imported_34.createGiftCheckout(local_4)
          : await imported_34.payCheckout(local_4, local_3.agreement);
      if (!local()) {
        local_5?.close();
        return;
      }
      local_10.current = false;
      local_27(local);
      if (
        local.paid ||
        ["canceled", "failed", "review_required"].includes(local.status)
      ) {
        local_5?.close();
      } else {
        if (local.confirmationUrl) {
          local_30(local.confirmationUrl, local_5);
        } else {
          local_5?.close();
        }
        local_28(local.id);
      }
    } catch (error) {
      local_5?.close();
      if (local()) {
        local_10.current = false;
        await fn(false, local_b60cae7c(error));
      }
    } finally {
      if (local()) {
        local_10.current = false;
      }
    }
  };
  const local_32 = async () => {
    const local = local_11.current.state;
    const local_2 = local_11.current.attempt?.id ?? local?.attemptId;
    if (
      local_10.current ||
      local_11.current.step !== "pending" ||
      !local?.canReleaseAttempt ||
      !local_2 ||
      local_24(local_11.current.attempt?.quote ?? local.quote)
    ) {
      return;
    }
    const local_3 = local_17();
    const local_4 = local_18();
    local_10.current = true;
    local_9.current++;
    local_16();
    local_15({
      step: "resolving",
      error: null,
    });
    try {
      const local = await imported_34.releaseCheckout(local_4, local_2);
      if (!local_3()) {
        return;
      }
      if (local.released) {
        local_20();
        local_15({
          attempt: null,
        });
      }
      local_10.current = false;
      await fn();
      const local_2 = local_11.current;
      if (local_3() && local_2.step === "overview") {
        local_15({
          step: "routes",
        });
      }
    } catch {
      if (local_3()) {
        local_20();
        local_10.current = false;
        await fn(false, "Не удалось обновить выбор. Проверьте статус оплаты.");
      }
    } finally {
      if (local_3()) {
        local_10.current = false;
      }
    }
  };
  const local_33 = () => {
    if (!(
      !local_26() ||
      local_11.current.step !== "routes" ||
      !local_11.current.stageBePaidAvailable ||
      typeof window === "undefined" ||
      !imported_33(window.location.origin)
    )) {
      local_15({
        step: "internationalTerms",
        unavailable: null,
        error: null,
      });
    }
  };
  const local_34 = async () => {
    if (
      !local_26() ||
      local_11.current.step !== "internationalTerms" ||
      !local_11.current.stageBePaidAvailable ||
      local_11.current.usdRatePending ||
      typeof window === "undefined" ||
      !imported_33(window.location.origin)
    ) {
      return;
    }
    const local = local_11.current.stageBePaidOffers.find(
      (arg) => arg.months === local_11.current.selectedStageMonths,
    );
    if (!local) {
      return;
    }
    const local_2 = local_11.current.internationalAuto
      ? local_11.current.internationalRenewal
      : undefined;
    const local_3 = local_17();
    const local_4 = local_18();
    let local_5 = false;
    let local_6 = false;
    local_10.current = true;
    local_9.current++;
    local_15({
      internationalBusy: true,
      error: null,
      unavailable: null,
    });
    try {
      const local = await imported_34.internationalCheckout(
        local_4,
        crypto.randomUUID(),
      );
      if (!local_3()) {
        return;
      }
      if (local.mode === "informational") {
        local_15({
          step: "routes",
          stageBePaidAvailable: false,
          unavailable: "Оплата через bePaid сейчас недоступна.",
        });
      } else {
        const local = await fetch(new URL("./pay", local.handoff.url), {
          method: "POST",
          credentials: "same-origin",
          redirect: "error",
          cache: "no-store",
          headers: {
            Accept: "application/json",
          },
          signal: AbortSignal.timeout(25000),
          body: new URLSearchParams({
            handoffTicket: local.handoff.fields.handoffTicket,
            months: String(local.months),
            amountMinor: String(local.amountMinor),
            ...(local_2
              ? {
                  consentVersion: local_2.consentVersion,
                  renewalAmountMinor: String(local_2.amountMinor),
                }
              : {}),
            theme: window.matchMedia?.("(prefers-color-scheme: dark)").matches
              ? "dark"
              : "light",
          }),
        });
        if (!local_3()) {
          return;
        }
        if (!local.ok) {
          throw new Error("Не удалось открыть оплату");
        }
        const local_2 = await local.json();
        if (!local_3()) {
          return;
        }
        const local_3 = imported_39(local_2?.checkoutUrl);
        if (!local_3) {
          throw new Error("Не удалось открыть оплату");
        }
        local_23(local_3);
        local_5 = true;
        local_15({
          step: "resolving",
        });
      }
    } catch {
      if (local_3()) {
        local_5 = true;
        local_6 = true;
        local_15({
          step: "resolving",
        });
      }
    } finally {
      if (local_3()) {
        local_10.current = false;
        local_15({
          internationalBusy: false,
        });
        if (local_5) {
          fn().then(() => {
            if (local_6 && local_3() && local_11.current.step === "overview") {
              local_15({
                step: "routes",
                unavailable:
                  "Не удалось открыть bePaid. Попробуйте ещё раз или выберите другой способ.",
              });
            }
          });
        }
      }
    }
  };
  const local_35 = local_4.attempt?.quote ?? local_4.state?.quote ?? null;
  const local_36 =
    local_4.step === "reviewRequired" &&
    local_4.state?.reasonCode === "stage_bepaid_handoff_unpaid" &&
    !!local_4.state.attemptId &&
    typeof window !== "undefined" &&
    imported_33(window.location.origin);
  const local_37 = async () => {
    const local = local_11.current.state;
    if (
      local_10.current ||
      !local_36 ||
      local?.reasonCode !== "stage_bepaid_handoff_unpaid" ||
      !local.attemptId
    ) {
      return;
    }
    const local_2 = local_17();
    const local_3 = local_18();
    local_10.current = true;
    local_9.current++;
    local_15({
      step: "resolving",
      error: null,
    });
    try {
      const local = await imported_34.releaseStageBePaidHandoff(
        local_3,
        local.attemptId,
      );
      if (!local_2()) {
        return;
      }
      if (local) {
        local_20();
      }
      local_10.current = false;
      await fn();
      if (local && local_2() && local_11.current.step === "overview") {
        local_15({
          step: "routes",
        });
      }
    } catch {
      if (local_2()) {
        local_10.current = false;
        await fn(false, "Не удалось проверить предыдущую попытку.");
      }
    } finally {
      if (local_2()) {
        local_10.current = false;
      }
    }
  };
  const local_38 = ["pending", "reviewRequired"].includes(local_4.step)
    ? local_35
    : (local_4.state?.offers.find((arg) => arg.months === local_4.months) ??
      null);
  const local_39 = local_4.state?.agreement;
  const local_40 = local_d7512db8(local_39?.nextChargeAt);
  const local_41 = local_4.usdRate;
  const local_42 = (arg, arg_2) => {
    if (arg_2 === "BYN") {
      return imported_32(arg, local_41);
    }
    return `${new Intl.NumberFormat("ru-RU").format(arg / 100)} ₽`;
  };
  const local_43 = local_39?.enabled
    ? `Автопродление подключено: ${local_42(local_39.renewalAmountMinor, local_39.renewalCurrency)} каждый месяц${local_40 ? `, следующее списание ${local_40}` : " после окончания оплаченного срока"}. Напомним за 3 дня.`
    : null;
  const local_44 = local_4.step === "pending" && local_4.stageSwitchRequested;
  return {
    panel: {
      kind: arg.kind,
      step: local_44 ? "routes" : local_4.step,
      months: local_4.months,
      newAutoConsent: local_4.auto,
      canEditTerms: !!local_4.state?.canEditTerms,
      canStartNewAttempt: !!local_4.state?.canStartNewAttempt,
      canOfferAutoRenewal: !!local_39?.canOffer,
      agreement: {
        enabled: !!local_39?.enabled,
        requiresNewConsent: !!local_39?.requiresNewConsent,
        summary: local_43,
      },
      offers: local_4.state?.offers ?? [],
      quote: local_38,
      recipientName: arg.recipientName,
      error: local_4.error,
      internationalBusy: local_4.internationalBusy,
      internationalUnavailable: local_4.unavailable,
      stageBePaidAvailable: local_4.stageBePaidAvailable,
      usdRate: local_41,
      usdRatePending: local_4.usdRatePending,
      internationalRenewal: local_4.internationalRenewal,
      internationalAuto: local_4.internationalAuto,
      onInternationalAutoChange: (arg) => {
        if (
          local_26() &&
          local_11.current.step === "internationalTerms" &&
          local_11.current.internationalRenewal
        ) {
          local_15({
            internationalAuto: arg,
          });
        }
      },
      stageBePaidOffers: local_4.stageBePaidOffers,
      selectedStageMonths: local_4.selectedStageMonths,
      onStageMonthsChange: (arg) => {
        if (
          local_26() &&
          local_11.current.step === "internationalTerms" &&
          local_11.current.stageBePaidOffers.some((arg) => arg.months === arg)
        ) {
          local_15({
            selectedStageMonths: arg,
          });
        }
      },
      onStagePay: local_34,
      canRestartStageBePaid: local_36,
      onRestartStageBePaid: local_37,
      canResume: !!(
        local_4.attempt?.confirmationUrl ?? local_4.state?.confirmationUrl
      ),
      actualExpiryLabel: local_d7512db8(local_4.state?.actualExpiresAt),
      canReselect:
        local_4.step === "pending" &&
        local_4.state?.canReleaseAttempt === true &&
        !local_24(local_35),
      onReselect: local_32,
      canSwitchStagePayment: local_4.step === "pending" && local_24(local_35),
      onSwitchStagePayment: () => {
        const local = local_11.current;
        if (!(
          local_10.current ||
          local.step !== "pending" ||
          local.stageSwitchRequested ||
          !local_24(local.attempt?.quote ?? local.state?.quote)
        )) {
          local_15({
            stageSwitchRequested: true,
            error: null,
          });
          local_14.current?.refresh();
        }
      },
      onReturnToPending: local_44
        ? () =>
            local_15({
              stageSwitchRequested: false,
            })
        : undefined,
      providerLabel: local_35
        ? local_35.provider === "yookassa"
          ? "ЮKassa"
          : "bePaid"
        : null,
      pendingSummary: local_35
        ? arg.kind === "gift"
          ? "Разовый подарок, без автопродления."
          : `${local_35.autoRenewal ? `В этой оплате выбрано автопродление: ${local_42(local_35.renewalAmountMinor, local_35.renewalCurrency)} каждый месяц.` : "В этой оплате автопродление не выбрано."}${local_39 ? ` Сейчас автопродление ${local_39.enabled ? "включено" : "выключено"}.` : ""}`
        : null,
      onBegin: () => {
        if (local_26()) {
          local_15({
            step: "routes",
          });
        }
      },
      onRubles: () => {
        if (local_26()) {
          local_15({
            step: "terms",
            unavailable: null,
          });
        }
      },
      onBack: () => {
        if (local_26()) {
          local_15({
            step:
              local_4.step === "terms" || local_4.step === "internationalTerms"
                ? "routes"
                : "overview",
            error: null,
          });
        }
      },
      onMonthsChange: (arg) => {
        if (
          local_26() &&
          local_11.current.step === "terms" &&
          local_11.current.state?.offers.some((arg) => arg.months === arg)
        ) {
          local_15({
            months: arg,
          });
        }
      },
      onNewAutoConsentChange: (arg) => {
        if (local_26() && !local_39?.enabled && local_39?.canOffer) {
          local_15({
            auto: arg,
          });
        }
      },
      onPay: local_31,
      onInternational: local_33,
      onResume: async () => {
        const local = local_11.current;
        const local_2 =
          local.attempt?.confirmationUrl ?? local.state?.confirmationUrl;
        if (local.step !== "pending" || !local_2 || local_10.current) {
          return;
        }
        if (!local_22(local.attempt?.quote ?? local.state?.quote)) {
          local_30(local_2, local_29());
          return;
        }
        const local_3 = local.attempt?.id ?? local.state?.attemptId;
        if (!local_3) {
          return;
        }
        const local_4 = local_17();
        local_10.current = true;
        local_15({
          internationalBusy: true,
          error: null,
        });
        try {
          const local = await imported_34.resumeStageBePaid(local_3);
          if (!local_4()) {
            return;
          }
          if (local) {
            local_23(local);
          } else {
            local_28(local_3);
          }
        } catch {
          if (local_4()) {
            local_15({
              error: "Не удалось продолжить оплату. Проверьте её статус.",
            });
          }
        } finally {
          if (local_4()) {
            local_10.current = false;
            local_15({
              internationalBusy: false,
            });
          }
        }
      },
      onCheckStatus: () => {
        if (local_10.current) {
          return;
        }
        if (local_14.current) {
          local_14.current.refresh();
          return;
        }
        const local = local_11.current;
        const local_2 = local.attempt?.id ?? local.state?.attemptId;
        if (
          local.step === "pending" &&
          local_2 &&
          local_24(local.attempt?.quote ?? local.state?.quote)
        ) {
          local_28(local_2);
        } else {
          local_16();
          fn();
        }
      },
      onRetryRead: () => {
        fn();
      },
      ...(local_4.preview
        ? {
            onInternationalPreview: () => local_30(local_4.preview, local_29()),
          }
        : {}),
    },
    dismiss() {
      local_7.current = true;
      local_8.current++;
      local_9.current++;
      local_16();
      local_5.current.onClose();
    },
  };
}
function symbol_003(arg, arg_2) {
  const local = imported_20(null);
  imported_21(() => {
    const local = local.current?.parentElement?.parentElement;
    const local_2 = local?.parentElement;
    if (!arg || !local || !local_2) {
      return;
    }
    const local_3 = document.activeElement;
    const local_4 = [
      "role",
      "aria-modal",
      "aria-label",
      "data-purchase-dialog",
    ];
    const local_5 = local_4.map((arg) => local.getAttribute(arg));
    const local_6 = local_2.getAttribute("data-purchase-overlay");
    local.setAttribute("role", "dialog");
    local.setAttribute("aria-modal", "true");
    local.setAttribute("aria-label", arg_2);
    local.setAttribute("data-purchase-dialog", "");
    local_2.setAttribute("data-purchase-overlay", "");
    const local_7 = () =>
      Array.from(
        local.querySelectorAll(
          'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), [tabindex="0"]',
        ),
      ).filter((arg) => arg.getClientRects().length > 0);
    const local_8 = local_7()[0];
    const local_9 = local_8?.getAttribute("aria-label");
    if (
      local_8?.tagName === "BUTTON" &&
      !local_8.textContent?.trim() &&
      !local_9
    ) {
      local_8.setAttribute("aria-label", "Закрыть");
    }
    const local_10 = (arg) => {
      if (arg.key !== "Tab") {
        return;
      }
      const local = local_7();
      const local_2 = local[0];
      const local_3 = local.at(-1);
      !local_2 ||
        !local_3 ||
        (arg.shiftKey &&
        (document.activeElement === local_2 ||
          !local.contains(document.activeElement))
          ? (arg.preventDefault(), local_3.focus())
          : !arg.shiftKey &&
            (document.activeElement === local_3 ||
              !local.contains(document.activeElement)) &&
            (arg.preventDefault(), local_2.focus()));
    };
    local.addEventListener("keydown", local_10);
    local.contains(document.activeElement) ||
      local_8?.focus({
        preventScroll: true,
      });
    return () => {
      local.removeEventListener("keydown", local_10);
      local_4.forEach((arg, arg_2) => {
        if (local_5[arg_2] === null) {
          return local.removeAttribute(arg);
        }
        return local.setAttribute(arg, local_5[arg_2]);
      });
      if (local_6 === null) {
        local_2.removeAttribute("data-purchase-overlay");
      } else {
        local_2.setAttribute("data-purchase-overlay", local_6);
      }
      if (local_8 && local_9 === null) {
        local_8.removeAttribute("aria-label");
      }
      if (local_3?.isConnected) {
        local_3.focus({
          preventScroll: true,
        });
      }
    };
  }, [arg, arg_2]);
  return local;
}
function symbol_001({
  isOpen: arg,
  onClose: arg_2,
  recipient: arg_3,
  onSucceeded: arg_4,
  preferCurrentPayment: arg_5,
}) {
  const local = imported_22((arg) => arg.status);
  const local_2 = imported_22((arg) => arg.profile?.id);
  const local_3 = imported_20(false);
  const local_4 = imported_20(true);
  const local_5 = imported_20(0);
  const local_6 = `${arg}:${local}:${local_2}:${arg_3.id}`;
  const local_7 = imported_20(local_6);
  local_7.current = local_6;
  const local_8 = () => {
    const local = imported_25.captureRequest();
    const local_2 = local_5.current;
    return () =>
      local_4.current &&
      !local_3.current &&
      local_7.current === local_6 &&
      local_5.current === local_2 &&
      local() &&
      imported_22.getState().status === "authenticated" &&
      imported_22.getState().profile?.id === local_2;
  };
  const local_9 = () => {
    local_5.current++;
    local_3.current = true;
    arg_2();
  };
  imported_21(() => {
    local_5.current++;
    local_3.current = !arg;
  }, [arg, local_2, arg_3.id, local]);
  imported_21(() => {
    local_4.current = true;
    return () => {
      local_4.current = false;
    };
  }, []);
  const local_10 = symbol_006({
    preferCurrentPayment: arg_5,
    open: arg,
    eligible: local === "authenticated",
    ownerId: local_2 ?? null,
    kind: "gift",
    recipientId: arg_3.id,
    recipientName: arg_3.name,
    recipientUsername: arg_3.username,
    scopeKey: local_6,
    captureCurrent: local_8,
    onClose: local_9,
    onSucceeded: () => {
      imported_14();
      imported_24.success("Подписка для пользователя оформлена");
      arg_4?.();
      local_9();
    },
  });
  const local_11 = symbol_003(arg, `Подарить ИТД НУКСТА — ${arg_3.name}`);
  if (arg) {
    return imported_23(
      imported_15(imported_28, {
        onClose: local_10.dismiss,
        showHeader: false,
        frameless: true,
        className: symbol_005.modal,
        children: [
          imported_15(imported_13, {}),
          imported_15("div", {
            className: symbol_005.sub,
            ref: local_11,
            "data-purchase-scroll": true,
            children: [
              imported_15("div", {
                className: symbol_005.top,
                children: [
                  imported_15("div", {
                    className: symbol_005.title,
                    children: "Подарить ИТД НУКСТА",
                  }),
                  imported_15("div", {
                    className: `${symbol_005.section} ${symbol_005.profileSection}`,
                    children: [
                      imported_15("div", {
                        className: symbol_005.label,
                        children: "Подписка в подарок",
                      }),
                      imported_15("div", {
                        className: symbol_005.row,
                        children: [
                          imported_15(imported_31, {
                            src: arg_3.avatar || null,
                            size: "sm",
                          }),
                          imported_15("div", {
                            children: [
                              imported_15("div", {
                                className: symbol_005.name,
                                children: [
                                  imported_15("span", {
                                    className: symbol_005.nameGradient,
                                    children: arg_3.name,
                                  }),
                                  imported_15("img", {
                                    src: "https://cdn.xn--d1ah4a.com/public/pins/nuksta.gif",
                                    alt: "НУКСТА",
                                    width: 24,
                                    height: 24,
                                    className: symbol_005.namePinBadge,
                                  }),
                                ],
                              }),
                              arg_3.username
                                ? imported_15("div", {
                                    className: symbol_005.dim,
                                    children: ["@", arg_3.username],
                                  })
                                : imported_15("div", {
                                    className: symbol_005.dim,
                                    children: "получатель подарка",
                                  }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              imported_15("img", {
                src: "../assets/purchase-20261118.webp",
                alt: "",
                width: 960,
                height: 683,
                decoding: "async",
                className: symbol_005.promoImage,
              }),
              imported_15("div", {
                className: symbol_005.bottom,
                children: [
                  imported_15("div", {
                    className: symbol_005.section,
                    children: [
                      imported_15("div", {
                        className: symbol_005.labelRow,
                        children: imported_15("span", {
                          className: symbol_005.label,
                          children: "Что получит пользователь",
                        }),
                      }),
                      imported_15("div", {
                        className: symbol_005.features,
                        children: [
                          imported_15("div", {
                            className: symbol_005.row,
                            children: [
                              imported_15("span", {
                                className: symbol_005.icon,
                                children: imported_15(local_db09a5f5, {
                                  size: 20,
                                }),
                              }),
                              imported_15("div", {
                                className: symbol_005.featureTitle,
                                children: "Доступ к отправке личных сообщений",
                              }),
                            ],
                          }),
                          imported_15("div", {
                            className: symbol_005.row,
                            children: [
                              imported_15("span", {
                                className: symbol_005.icon,
                                children: imported_15("div", {
                                  className: symbol_005.iconGradient,
                                }),
                              }),
                              imported_15("div", {
                                className: `${symbol_005.featureTitle} ${symbol_005.gradientText}`,
                                children: "Уникальный цвет ника",
                              }),
                            ],
                          }),
                          imported_15("div", {
                            className: symbol_005.row,
                            children: [
                              imported_15("span", {
                                className: symbol_005.icon,
                                children: imported_15("img", {
                                  src: "https://cdn.xn--d1ah4a.com/public/pins/nuksta.gif",
                                  alt: "Пин поддерживателя",
                                  width: 20,
                                  height: 20,
                                }),
                              }),
                              imported_15("div", {
                                className: symbol_005.featureTitle,
                                children: "Пин поддерживателя",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  imported_15("div", {
                    className: symbol_005.footer,
                    children: [
                      imported_15(symbol_002, {
                        ...local_10.panel,
                      }),
                      imported_15("button", {
                        type: "button",
                        className: local_e3cffaad.cancelBtn,
                        onClick: local_10.dismiss,
                        children: "Закрыть",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      document.body,
    );
  }
  return null;
}
export {
  symbol_001,
  symbol_002,
  symbol_003,
  symbol_004,
  symbol_005,
  symbol_006,
};
