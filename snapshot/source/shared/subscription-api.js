import { symbol_029 as imported } from "./anniversary-app.js";
import { symbol_002 as imported_2 } from "./contracts.js";
function fn_dd5b7587(arg, arg_2, arg_3, arg_4 = "") {
  const local = fn_c53bf60a(arg);
  if (
    !local_58e35ff0.includes(String(local.status)) ||
    local.status === "ready" ||
    (local.recipientUserId != null &&
      fn_eabf0624(local.recipientUserId) !== arg_2.recipientUserId) ||
    (arg_2.kind === "self" &&
      local.paid !== undefined &&
      typeof local.paid !== "boolean")
  ) {
    return fn_d2bb028f();
  }
  const local_2 = fn_eabf0624(
    arg_2.kind === "self" ? local.paymentId : local.giftId,
  );
  const local_3 =
    arg_2.kind === "gift" ? local.status === "succeeded" : local.paid === true;
  if (local_3 && local.status !== "succeeded") {
    return fn_d2bb028f();
  }
  const local_4 =
    arg_2.kind === "self" && local.status === "succeeded" && !local_3
      ? "processing"
      : local.status;
  const local_5 = fn_47da94df(local.quote, arg_2, arg_3, arg_4);
  return {
    id: local_2,
    status: local_4,
    paid: local_3,
    quote: local_5,
    confirmationUrl: fn_81077246(local.confirmationUrl, local_5),
    actualExpiresAt: fn_16d71e9d(local.actualExpiresAt),
    nextChargeAt: fn_16d71e9d(local.nextChargeAt),
    reminderAt: fn_16d71e9d(local.reminderAt),
  };
}
const local_06c04f6b =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const local_a3e1b3a5 = [1, 3, 6, 12];
const local_62454aa1 = {
  self: {
    1: 19900,
    3: 49900,
  },
  gift: {
    3: 49900,
    6: 99900,
  },
};
const local_58e35ff0 = [
  "ready",
  "pending",
  "processing",
  "succeeded",
  "canceled",
  "failed",
  "review_required",
];
const local_7f129e46 = "https://xn--d1ah4a.xn--90ais";
const local_3c5fcc61 = "https://disabled.invalid";
const local_5b257770 = `${local_3c5fcc61}/payments/bepaid/handoff`;
const local_e028bddd = "../site/index.html";
const local_6a21589a = (arg) => arg === local_3c5fcc61;
const symbol_006 = (arg) => local_6a21589a(arg) || arg === local_e028bddd;
function fn_d2bb028f() {
  throw new Error("Не удалось проверить условия оплаты. Повторите проверку.");
}
function fn_c53bf60a(arg) {
  if (!arg || typeof arg !== "object" || Array.isArray(arg)) {
    return fn_d2bb028f();
  }
  return arg;
}
function fn_051b38b7(arg, arg_2 = 256) {
  if (typeof arg !== "string" || !arg.length || arg.length > arg_2) {
    return fn_d2bb028f();
  }
  return arg;
}
function fn_989a3243(arg, arg_2 = 256) {
  if (arg == null) {
    return null;
  }
  return fn_051b38b7(arg, arg_2);
}
function fn_33b7cfdc(arg) {
  if (typeof arg !== "boolean") {
    return fn_d2bb028f();
  }
  return arg;
}
function fn_fe61a9cb(arg) {
  if (typeof arg !== "number" || !Number.isSafeInteger(arg) || arg <= 0) {
    return fn_d2bb028f();
  }
  return arg;
}
function fn_eabf0624(arg) {
  const local = fn_051b38b7(arg, 36);
  if (local_06c04f6b.test(local)) {
    return local;
  }
  return fn_d2bb028f();
}
function fn_16d71e9d(arg) {
  if (arg == null) {
    return null;
  }
  const local = fn_051b38b7(arg, 64);
  if (
    !/^\d{4}-\d{2}-\d{2}T.*(?:Z|[+-]\d{2}:\d{2})$/i.test(local) ||
    !Number.isFinite(Date.parse(local))
  ) {
    return fn_d2bb028f();
  }
  return local;
}
function symbol_003(arg, arg_2) {
  if (arg === "gift") {
    return {
      kind: arg,
      recipientUserId: fn_eabf0624(arg_2),
    };
  }
  if (arg !== "self" || arg_2 != null) {
    return fn_d2bb028f();
  }
  return {
    kind: arg,
    recipientUserId: null,
  };
}
function fn_04983610(arg, arg_2) {
  if (
    arg.kind !== arg_2.kind ||
    arg.recipientUserId !== arg_2.recipientUserId
  ) {
    return fn_d2bb028f();
  }
}
function fn_57d43f82(arg) {
  if (arg == null) {
    return null;
  }
  const local = fn_051b38b7(arg, 8192);
  let local_2;
  try {
    local_2 = new URL(local);
  } catch {
    return fn_d2bb028f();
  }
  if (
    local_2.protocol !== "./subscription-api.js" ||
    local_2.username ||
    local_2.password
  ) {
    return fn_d2bb028f();
  }
  return local_2.href;
}
export function fn_9a15a13b(arg) {
  const local = fn_57d43f82(arg);
  if (local) {
    const local = new URL(local);
    if (
      local.origin === local_7f129e46 &&
      ["/payments/checkout/", "/payments/sandbox/"].includes(local.pathname) &&
      !local.search &&
      /^#(?:live\.)?[0-9a-f-]{36}\.\d{10}\.[\w-]{43}$/i.test(local.hash) &&
      (local.pathname === "/payments/checkout/" ||
        !local.hash.startsWith("#live."))
    ) {
      return local;
    }
    if (
      local.origin !== "https://checkout.bepaid.by" ||
      !["/widget/hpp.html", "/v2/checkout"].includes(local.pathname) ||
      local.hash ||
      [...local.searchParams].length !== 1 ||
      !local.searchParams.get("token")
    ) {
      return fn_d2bb028f();
    }
  }
  return local;
}
function fn_81077246(arg, arg_2) {
  if (arg_2?.provider === "bepaid") {
    return fn_9a15a13b(arg);
  }
  return fn_57d43f82(arg);
}
function fn_b26e4026(arg) {
  if (!arg || arg.hasAcceptedConsent === false || arg.provider === "bepaid") {
    return null;
  }
  if (
    arg.hasAcceptedConsent !== true ||
    arg.requiresNewConsent !== false ||
    typeof arg.enabled !== "boolean" ||
    arg.provider !== "yookassa" ||
    arg.owner !== "itd-yookassa" ||
    arg.renewalMonths !== 1 ||
    arg.renewalCurrency !== "RUB" ||
    ![100, 19900].includes(arg.renewalAmountMinor) ||
    !arg.consentVersion?.trim()
  ) {
    return fn_d2bb028f();
  }
  return arg.renewalAmountMinor;
}
function fn_84c62eb3(arg, arg_2, arg_3, arg_4 = false) {
  const local = fn_c53bf60a(arg);
  const local_2 = arg_2.kind === "self" ? (fn_b26e4026(arg_3) ?? 19900) : 19900;
  const local_3 = local_62454aa1[arg_2.kind];
  const local_4 =
    arg_4 && local.quoteVersion === "nuksta-rub-v1"
      ? Number(local.months) * 19900
      : local.quoteVersion === "nuksta-rub-v2"
        ? local_3[local.months]
        : undefined;
  if (
    !local_a3e1b3a5.includes(local.months) ||
    local.currency !== "RUB" ||
    local.renewalMonths !== 1 ||
    local.renewalCurrency !== "RUB" ||
    local_4 === undefined ||
    local.initialAmountMinor !== local_4 ||
    local.renewalAmountMinor !== local_2
  ) {
    return fn_d2bb028f();
  }
  return {
    months: local.months,
    initialAmountMinor: fn_fe61a9cb(local.initialAmountMinor),
    currency: "RUB",
    quoteVersion: local.quoteVersion,
    renewalMonths: 1,
    renewalAmountMinor: fn_fe61a9cb(local.renewalAmountMinor),
    renewalCurrency: "RUB",
  };
}
function fn_47da94df(arg, arg_2, arg_3, arg_4 = "") {
  const local = fn_c53bf60a(arg);
  const local_2 = fn_33b7cfdc(local.autoRenewal);
  const local_3 = fn_989a3243(local.consentVersion);
  if (local.provider === "bepaid") {
    const local = local.months;
    const local_2 =
      local.recipientUserId == null ? null : fn_eabf0624(local.recipientUserId);
    const local_3 = fn_fe61a9cb(local.initialAmountMinor);
    const local_4 = local_6a21589a(arg_4);
    if (
      !symbol_006(arg_4) ||
      local.currency !== "BYN" ||
      local.renewalCurrency !== "BYN" ||
      typeof local.quoteVersion !== "string" ||
      !local.quoteVersion.startsWith(local_4 ? "stage-byn-" : "byn-nbrb-") ||
      !Object.hasOwn(local_62454aa1[arg_2.kind], local) ||
      local_2 !== arg_2.recipientUserId ||
      (local_2 && (local_4 || arg_2.kind !== "self" || !local_3?.trim())) ||
      (!local_2 && local_3 !== null) ||
      local.renewalMonths !== 1 ||
      typeof local.fingerprint !== "string" ||
      !/^[a-f0-9]{64}$/i.test(local.fingerprint)
    ) {
      return fn_d2bb028f();
    }
    return {
      months: local,
      initialAmountMinor: local_3,
      currency: "BYN",
      renewalCurrency: "BYN",
      renewalMonths: 1,
      renewalAmountMinor: fn_fe61a9cb(local.renewalAmountMinor),
      quoteVersion: local.quoteVersion,
      autoRenewal: local_2,
      consentVersion: local_3,
      provider: "bepaid",
      fingerprint: local.fingerprint,
      recipientUserId: local_2,
    };
  }
  const local_4 = arg_2.kind === "self" ? fn_b26e4026(arg_3) : null;
  let local_5;
  if (local.quoteVersion === "legacy-yoo-rub-monthly-v1") {
    if (
      arg_2.kind !== "self" ||
      local.provider !== "yookassa" ||
      local.months !== 1 ||
      local.currency !== "RUB" ||
      local.renewalMonths !== 1 ||
      local.renewalCurrency !== "RUB" ||
      (local.initialAmountMinor !== 100 &&
        local.initialAmountMinor !== 19900) ||
      local.renewalAmountMinor !== (local_4 ?? local.initialAmountMinor) ||
      (local_4 === null && (!local_2 || !local_3?.trim()))
    ) {
      return fn_d2bb028f();
    }
    local_5 = {
      months: 1,
      initialAmountMinor: local.initialAmountMinor,
      currency: "RUB",
      quoteVersion: local.quoteVersion,
      renewalMonths: 1,
      renewalAmountMinor: fn_fe61a9cb(local.renewalAmountMinor),
      renewalCurrency: "RUB",
    };
  } else {
    local_5 = fn_84c62eb3(local, arg_2, arg_3, true);
  }
  const local_6 =
    local.recipientUserId == null ? null : fn_eabf0624(local.recipientUserId);
  if (
    local_6 !== arg_2.recipientUserId ||
    local.provider !== "yookassa" ||
    typeof local.fingerprint !== "string" ||
    !/^[a-f0-9]{64}$/i.test(local.fingerprint) ||
    (arg_2.kind === "gift" && local_2) ||
    (local_2 &&
      (!local_3?.trim() ||
        (local_4 !== null && local_3 !== arg_3?.consentVersion)))
  ) {
    return fn_d2bb028f();
  }
  return {
    ...local_5,
    recipientUserId: local_6,
    autoRenewal: local_2,
    consentVersion: local_3,
    provider: local.provider,
    fingerprint: local.fingerprint,
  };
}
function fn_904451aa(arg) {
  const local = fn_c53bf60a(arg);
  if (
    (local.provider != null &&
      local.provider !== "yookassa" &&
      local.provider !== "bepaid") ||
    (local.owner != null &&
      local.owner !== "itd-yookassa" &&
      local.owner !== "by-broker") ||
    local.renewalMonths !== 1 ||
    (local.renewalCurrency !== "RUB" && local.renewalCurrency !== "BYN")
  ) {
    return fn_d2bb028f();
  }
  const local_2 = fn_33b7cfdc(local.hasAcceptedConsent);
  const local_3 = fn_33b7cfdc(local.requiresNewConsent);
  const local_4 = local.canOffer == null ? false : fn_33b7cfdc(local.canOffer);
  const local_5 = fn_989a3243(local.consentVersion);
  const local_6 = fn_33b7cfdc(local.enabled);
  if (
    (local_6 && !local_2) ||
    (local_2 && (local_3 || !local_5?.trim())) ||
    (local_4 &&
      (local.provider == null || local.provider === "yookassa") &&
      local_3 === local_2)
  ) {
    return fn_d2bb028f();
  }
  return {
    enabled: local_6,
    canOffer: local_4,
    hasAcceptedConsent: local_2,
    provider: local.provider ?? null,
    owner: local.owner ?? null,
    requiresNewConsent: local_3,
    consentVersion: local_5,
    nextChargeAt: fn_16d71e9d(local.nextChargeAt),
    reminderAt: fn_16d71e9d(local.reminderAt),
    renewalMonths: 1,
    renewalAmountMinor: fn_fe61a9cb(local.renewalAmountMinor),
    renewalCurrency: local.renewalCurrency,
  };
}
function fn_c849b065(arg, arg_2, arg_3 = "") {
  const local = fn_c53bf60a(arg);
  const local_2 = fn_c53bf60a(local.subject);
  const local_3 = symbol_003(local_2.kind, local_2.recipientUserId);
  fn_04983610(local_3, arg_2);
  if (
    local.kind !== local_3.kind ||
    !local_58e35ff0.includes(String(local.state))
  ) {
    return fn_d2bb028f();
  }
  const local_4 = fn_33b7cfdc(local.canEditTerms);
  const local_5 = fn_33b7cfdc(local.canStartNewAttempt);
  if (
    ["pending", "processing", "review_required"].includes(
      String(local.state),
    ) &&
    (local_4 || local_5)
  ) {
    return fn_d2bb028f();
  }
  const local_6 = fn_904451aa(local.agreement);
  const local_7 =
    local.quote == null
      ? null
      : fn_47da94df(local.quote, local_3, local_6, arg_3);
  const local_8 = local.attemptId == null ? null : fn_eabf0624(local.attemptId);
  if (
    ["pending", "processing"].includes(String(local.state)) &&
    (!local_7 || !local_8)
  ) {
    return fn_d2bb028f();
  }
  const local_9 = local.offers ?? [];
  if (!Array.isArray(local_9)) {
    return fn_d2bb028f();
  }
  const local_10 = local_9.map((arg) => fn_84c62eb3(arg, local_3, local_6));
  if (
    new Set(local_10.map((arg) => arg.months)).size !== local_10.length ||
    local_10.length > 2 ||
    (local_4 && local_10.length !== 2)
  ) {
    return fn_d2bb028f();
  }
  const local_11 =
    local.reasonCode == null ? undefined : fn_051b38b7(local.reasonCode, 96);
  if (local_11 && !/^[a-z0-9_-]+$/.test(local_11)) {
    return fn_d2bb028f();
  }
  const local_12 =
    local.canReleaseAttempt === undefined
      ? false
      : fn_33b7cfdc(local.canReleaseAttempt);
  if (
    local_12 &&
    (local.state !== "pending" ||
      local_7?.provider !== "yookassa" ||
      !local.attemptId ||
      !local.confirmationUrl)
  ) {
    return fn_d2bb028f();
  }
  return {
    state: local.state,
    kind: local_3.kind,
    subject: local_3,
    canEditTerms: local_4,
    canStartNewAttempt: local_5,
    canReleaseAttempt: local_12,
    attemptId: local_8,
    quote: local_7,
    actualExpiresAt: fn_16d71e9d(local.actualExpiresAt),
    agreement: local_6,
    offers: local_10,
    confirmationUrl: fn_81077246(local.confirmationUrl, local_7),
    ...(local_11
      ? {
          reasonCode: local_11,
        }
      : {}),
  };
}
function symbol_002(arg, arg_2, arg_3, arg_4, arg_5, arg_6) {
  fn_04983610(arg.subject, arg_2);
  if (
    !arg.canEditTerms ||
    !arg.canStartNewAttempt ||
    ["pending", "processing", "review_required"].includes(arg.state)
  ) {
    return fn_d2bb028f();
  }
  const local = arg.offers.find((arg) => arg.months === arg_4);
  if (
    !local ||
    (arg_2.kind === "self" &&
      arg_5 &&
      !arg.agreement.enabled &&
      !arg.agreement.canOffer)
  ) {
    return fn_d2bb028f();
  }
  const local_2 = {
    checkoutVersion: 2,
    months: arg_4,
    idempotencyKey: fn_eabf0624(arg_3),
    quoteVersion: local.quoteVersion,
    expectedInitialAmountMinor: local.initialAmountMinor,
    autoRenewal: arg_2.kind === "self" && (arg.agreement.enabled || arg_5),
  };
  if (arg_2.kind === "gift") {
    local_2.recipientUserId = fn_eabf0624(arg_2.recipientUserId);
  } else {
    if (local_2.autoRenewal) {
      if (!arg.agreement.consentVersion) {
        return fn_d2bb028f();
      }
      local_2.consentVersion = arg.agreement.consentVersion;
    }
    if (arg_6) {
      local_2.methodId = fn_eabf0624(arg_6);
    }
  }
  return local_2;
}
function fn_d1b50df9(arg, arg_2 = Date.now(), arg_3 = "") {
  const local = fn_c53bf60a(arg);
  const local_2 = fn_57d43f82(local.handoffUrl);
  const local_3 = local_6a21589a(arg_3);
  if (!local_2 || local.termSelection !== "landing") {
    return fn_d2bb028f();
  }
  if (local.mode === "informational" && local.paymentsEnabled === false) {
    if (local_2 !== `${local_7f129e46}/`) {
      return fn_d2bb028f();
    }
    return {
      mode: "informational",
      paymentsEnabled: false,
      handoffUrl: local_2,
      termSelection: "landing",
    };
  }
  if (local.mode !== "checkout" || local.paymentsEnabled !== true) {
    return fn_d2bb028f();
  }
  const local_4 = fn_c53bf60a(local.handoff);
  const local_5 = fn_c53bf60a(local_4.fields);
  const local_6 = fn_57d43f82(local_4.url);
  const local_7 = fn_16d71e9d(local_4.expiresAt);
  if (!symbol_006(arg_3)) {
    return fn_d2bb028f();
  }
  const local_8 = local_3
    ? local_5b257770
    : `${local_e028bddd}/payments/bepaid/handoff`;
  if (
    local_2 !== local_8 ||
    local_4.method !== "POST" ||
    local_6 !== local_8 ||
    !local_7 ||
    Date.parse(local_7) <= arg_2 ||
    Object.keys(local_5).length !== 1 ||
    !("handoffTicket" in local_5)
  ) {
    return fn_d2bb028f();
  }
  const local_9 = fn_051b38b7(local_5.handoffTicket, 4096);
  if (/^[A-Za-z0-9._~-]{16,4096}$/.test(local_9)) {
    return {
      mode: "checkout",
      paymentsEnabled: true,
      handoffUrl: local_2,
      termSelection: "landing",
      handoff: {
        method: "POST",
        url: local_6,
        fields: {
          handoffTicket: local_9,
        },
        expiresAt: local_7,
      },
    };
  }
  return fn_d2bb028f();
}
const local_6b0cd78f = new Intl.NumberFormat("ru-RU", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const local_fea8f780 = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
const local_f995ef0b = "itd:belarus-usd-rate";
const symbol_001 = 5 * 60000;
const local_2f045ab0 = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Minsk",
});
let local_657db3b7;
const local_65ede297 = "https://api.nbrb.by/exrates/rates/USD";
let local_f06debfc = 0;
let local_657db3b7_2;
function fn_193be256(arg, arg_2) {
  if (!arg || typeof arg !== "object") {
    return;
  }
  const local = arg;
  const local_2 = local.Cur_Scale;
  const local_3 = local.Cur_OfficialRate;
  if (
    local.Cur_Abbreviation !== "USD" ||
    local.Date !== `${arg_2}T00:00:00` ||
    typeof local_2 !== "number" ||
    !Number.isSafeInteger(local_2) ||
    local_2 < 1 ||
    typeof local_3 !== "number" ||
    !Number.isFinite(local_3) ||
    local_3 <= 0
  ) {
    return;
  }
  const local_4 = Date.parse(`${arg_2}T00:00:00+03:00`);
  if (Number.isFinite(local_4)) {
    return {
      bynPerUsd: local_3 / local_2,
      validUntil: new Date(local_4 + 86400000).toISOString(),
    };
  }
}
function fn_19231ab3(arg) {
  if (!arg || typeof arg !== "object") {
    return;
  }
  const local = arg;
  const local_2 =
    Date.parse(`${local_2f045ab0.format(Date.now())}T00:00:00+03:00`) +
    86400000;
  if (!(
    typeof local.bynPerUsd !== "number" ||
    !Number.isFinite(local.bynPerUsd) ||
    local.bynPerUsd <= 0 ||
    typeof local.validUntil !== "string" ||
    Date.parse(local.validUntil) !== local_2
  )) {
    local_657db3b7 = {
      bynPerUsd: local.bynPerUsd,
      validUntil: local.validUntil,
    };
    try {
      localStorage.setItem(local_f995ef0b, JSON.stringify(local_657db3b7));
    } catch {}
    return local_657db3b7;
  }
}
function symbol_005() {
  const local = Date.now();
  if (local_657db3b7 && Date.parse(local_657db3b7.validUntil) > local) {
    return local_657db3b7;
  }
  try {
    const local = localStorage.getItem(local_f995ef0b);
    if (local) {
      return fn_19231ab3(JSON.parse(local));
    }
    return undefined;
  } catch {}
}
function fn_c1cbd785() {
  const local = symbol_005();
  if (local) {
    return Promise.resolve(local);
  }
  if (local_657db3b7_2) {
    return local_657db3b7_2;
  }
  const local_2 = Date.now();
  if (local_f06debfc > local_2) {
    return Promise.resolve(undefined);
  }
  const local_3 = local_2f045ab0.format(local_2);
  local_657db3b7_2 = fetch(`${local_65ede297}?parammode=2&ondate=${local_3}`, {
    credentials: "omit",
    referrerPolicy: "no-referrer",
    redirect: "error",
    signal: AbortSignal.timeout(5000),
  })
    .then(async (arg) => {
      if (!arg.ok) {
        return;
      }
      const local = fn_193be256(await arg.json(), local_3);
      if (local && Date.parse(local.validUntil) > Date.now()) {
        return local;
      }
    })
    .catch(() => {})
    .then((arg) => {
      if (arg) {
        fn_19231ab3(arg);
      }
      local_f06debfc = arg ? 0 : Date.now() + symbol_001;
      return arg;
    })
    .finally(() => {
      local_657db3b7_2 = undefined;
    });
  return local_657db3b7_2;
}
function symbol_004(arg, arg_2, arg_3) {
  const local = `${local_6b0cd78f.format(arg / 100)} BYN`;
  if (arg_3 !== undefined) {
    return `${local} (${local_fea8f780.format(arg_3 / 100)})`;
  }
  if (arg_2 && Date.parse(arg_2.validUntil) > Date.now()) {
    return `${local} (${local_fea8f780.format(arg / 100 / arg_2.bynPerUsd)})`;
  }
  return local;
}
function fn_84e07cd7(arg, arg_2) {
  if (
    arg.quote.months !== arg_2.months ||
    arg.quote.initialAmountMinor !== arg_2.expectedInitialAmountMinor ||
    arg.quote.quoteVersion !== arg_2.quoteVersion ||
    arg.quote.autoRenewal !== arg_2.autoRenewal
  ) {
    throw new Error(
      "Условия оплаты изменились. Проверьте предыдущую попытку перед повторной оплатой.",
    );
  }
  return arg;
}
const local_29e18133 = () => {
  if (typeof window === "undefined") {
    return "";
  }
  return window.location.origin;
};
const symbol_007 = {
  async resumeStageBePaid(arg) {
    const local = await imported.post(
      `${imported_2.subscription.internationalCheckouts}/resume`,
      {
        attemptId: arg,
      },
      {
        skipErrorToast: true,
      },
    );
    return fn_9a15a13b(local?.checkoutUrl);
  },
  async releaseStageBePaidHandoff(arg, arg_2) {
    return (
      (
        await imported.post(
          `${imported_2.subscription.internationalCheckouts}/release`,
          {
            kind: arg.kind,
            attemptId: arg_2,
            ...(arg.kind === "gift"
              ? {
                  recipientUserId: arg.recipientUserId,
                }
              : {}),
          },
          {
            skipErrorToast: true,
          },
        )
      )?.released === true
    );
  },
  async releaseCheckout(arg, arg_2) {
    const local = await imported.post(
      imported_2.subscription.checkoutRelease,
      {
        kind: arg.kind,
        attemptId: arg_2,
        ...(arg.kind === "gift"
          ? {
              recipientUserId: arg.recipientUserId,
            }
          : {}),
      },
      {
        skipErrorToast: true,
      },
    );
    if (!local || typeof local.released !== "boolean") {
      throw new Error("Не удалось проверить выбор оплаты");
    }
    return {
      released: local.released,
    };
  },
  async getCheckoutState(arg, arg_2) {
    const local = new URLSearchParams({
      kind: arg.kind,
    });
    if (arg.recipientUserId) {
      local.set("recipientUserId", arg.recipientUserId);
    }
    local.set("idempotencyKey", arg_2);
    const local_2 = await imported.get(
      `${imported_2.subscription.checkoutState}?${local}`,
      {
        skipErrorToast: true,
      },
    );
    return fn_c849b065(local_2, arg, local_29e18133());
  },
  async payCheckout(arg, arg_2) {
    const local = await imported.post(imported_2.subscription.pay, arg, {
      skipErrorToast: true,
    });
    return fn_84e07cd7(fn_dd5b7587(local, symbol_003("self"), arg_2), arg);
  },
  async createGiftCheckout(arg) {
    const local = symbol_003("gift", arg.recipientUserId);
    if (arg.autoRenewal) {
      throw new Error("Подарок оформляется без автопродления");
    }
    const local_2 = await imported.post(imported_2.subscription.gifts, arg, {
      skipErrorToast: true,
    });
    return fn_84e07cd7(fn_dd5b7587(local_2, local), arg);
  },
  async getCheckoutPayment(arg, arg_2) {
    const local = await imported.get(
      imported_2.subscription.checkoutPayment(arg),
      {
        skipErrorToast: true,
      },
    );
    const local_2 = fn_dd5b7587(
      local,
      symbol_003("self"),
      arg_2,
      local_29e18133(),
    );
    if (local_2.id !== arg) {
      throw new Error("Не удалось проверить предыдущую оплату");
    }
    return local_2;
  },
  async getGiftCheckout(arg, arg_2) {
    const local = await imported.get(
      imported_2.subscription.gift(encodeURIComponent(arg)),
      {
        skipErrorToast: true,
      },
    );
    const local_2 = fn_dd5b7587(
      local,
      symbol_003("gift", arg_2),
      undefined,
      local_29e18133(),
    );
    if (local_2.id !== arg) {
      throw new Error("Не удалось проверить предыдущий подарок");
    }
    return local_2;
  },
  async internationalCheckout(arg, arg_2) {
    const local = symbol_003(arg.kind, arg.recipientUserId);
    const local_2 = {
      kind: local.kind,
      ...(local.recipientUserId
        ? {
            recipientUserId: local.recipientUserId,
          }
        : {}),
      idempotencyKey: arg_2,
    };
    return fn_d1b50df9(
      await imported.post(
        imported_2.subscription.internationalCheckouts,
        local_2,
        {
          skipErrorToast: true,
        },
      ),
      Date.now(),
      typeof window === "undefined" ? "" : window.location.origin,
    );
  },
  async getStageBePaidCapability() {
    const local = await imported.get(
      `${imported_2.subscription.internationalCheckouts}/capability`,
      {
        skipErrorToast: true,
      },
    );
    const local_2 = local_29e18133();
    return (
      symbol_006(local_2) &&
      local?.enabled === true &&
      local.test === local_6a21589a(local_2)
    );
  },
  async getStageBePaidOffers(arg) {
    const local = await imported.get(
      `${imported_2.subscription.internationalCheckouts}/capability`,
      {
        skipErrorToast: true,
      },
    );
    const local_2 = local?.offers?.[arg];
    const local_3 = arg === "gift" ? [3, 6] : [1, 3];
    const local_4 = local_29e18133();
    if (
      !symbol_006(local_4) ||
      local?.enabled !== true ||
      local.test !== local_6a21589a(local_4) ||
      !Array.isArray(local_2) ||
      local_2.length !== local_3.length
    ) {
      return {
        offers: [],
        usdRate: undefined,
      };
    }
    if (
      !local_2.every(
        (arg, arg_2) =>
          arg &&
          arg.months === local_3[arg_2] &&
          Number.isSafeInteger(arg.amountMinor) &&
          arg.amountMinor > 0 &&
          arg.amountMinor <= 99999999 &&
          (arg.usdAmountMinor === undefined ||
            (Number.isSafeInteger(arg.usdAmountMinor) &&
              arg.usdAmountMinor > 0 &&
              arg.usdAmountMinor <= 99999999)),
      )
    ) {
      return {
        offers: [],
        usdRate: undefined,
      };
    }
    const local_5 = local_2;
    const local_6 = fn_19231ab3(local.usdRate);
    const local_7 = local_5.some((arg) => arg.usdAmountMinor === undefined);
    const local_8 = local.renewal;
    const local_9 =
      arg === "self" &&
      local.test === false &&
      typeof local_8?.amountMinor === "number" &&
      Number.isSafeInteger(local_8.amountMinor) &&
      local_8.amountMinor > 0 &&
      local_8.amountMinor <= 99999999 &&
      typeof local_8.consentVersion === "string" &&
      local_8.consentVersion.length > 0 &&
      local_8.consentVersion.length <= 100
        ? {
            amountMinor: local_8.amountMinor,
            consentVersion: local_8.consentVersion,
          }
        : undefined;
    return {
      offers: local_5,
      renewal: local_9,
      usdRate: local_6 ?? (local_7 ? await fn_c1cbd785() : undefined),
    };
  },
  async getStatus() {
    return imported.get(imported_2.subscription.status);
  },
  async pay(arg) {
    return imported.post(
      imported_2.subscription.pay,
      arg
        ? {
            methodId: arg,
          }
        : undefined,
    );
  },
  async setAutoRenewal(arg) {
    return imported.post(imported_2.subscription.autoRenewal, {
      enabled: arg,
    });
  },
  async bindCard(arg = "bank_card") {
    return imported.post(imported_2.subscription.bindCard, {
      type: arg,
    });
  },
  async getMethods() {
    return (await imported.get(imported_2.subscription.methods)).data;
  },
  async setDefaultMethod(arg) {
    return imported.put(imported_2.subscription.methodDefault(arg));
  },
  async deleteMethod(arg) {
    return imported.delete(imported_2.subscription.methodDelete(arg));
  },
  async createGift(arg, arg_2) {
    return imported.post(
      imported_2.subscription.gifts,
      {
        recipientUserId: arg,
        idempotencyKey: arg_2,
      },
      {
        skipErrorToast: true,
      },
    );
  },
  async getGift(arg) {
    return imported.get(imported_2.subscription.gift(arg), {
      skipErrorToast: true,
    });
  },
};
export {
  symbol_001,
  symbol_002,
  symbol_003,
  symbol_004,
  symbol_005,
  symbol_006,
  symbol_007,
};
