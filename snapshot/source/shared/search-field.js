const local_2cae01a0 = Object.defineProperty;
const local_4c7f2b13 = (arg, arg_2, arg_3) => {
  if (arg_2 in arg) {
    return local_2cae01a0(arg, arg_2, {
      enumerable: true,
      configurable: true,
      writable: true,
      value: arg_3,
    });
  }
  return (arg[arg_2] = arg_3);
};
const local_a414d8bb = (arg, arg_2, arg_3) =>
  local_4c7f2b13(arg, typeof arg_2 !== "symbol" ? arg_2 + "" : arg_2, arg_3);
import {
  symbol_028 as imported,
  symbol_001 as imported_2,
  symbol_027 as imported_3,
  symbol_040 as imported_4,
  symbol_010 as imported_5,
  symbol_031 as imported_6,
  symbol_022 as imported_7,
} from "./button.js";
import "./telemetry.js";
const local_caaaf9f3 = "itd-antifraud";
const local_65265854 = "keys";
const local_b23e593e = "device";
const local_75a94e43 = (arg) =>
  new Promise((arg, arg_2) => {
    arg.onsuccess = () => arg(arg.result);
    arg.onerror = () => arg_2(arg.error);
  });
async function fn_381f816e(arg) {
  const local = indexedDB.open(local_caaaf9f3, 1);
  local.onupgradeneeded = () => local.result.createObjectStore(local_65265854);
  return (await local_75a94e43(local))
    .transaction(local_65265854, arg)
    .objectStore(local_65265854);
}
const local_9118289e = async () =>
  local_75a94e43((await fn_381f816e("readonly")).get(local_b23e593e));
async function fn_525bd6c3() {
  try {
    let local = await local_9118289e();
    if (!local) {
      const local = await crypto.subtle.generateKey(
        {
          name: "ECDSA",
          namedCurve: "P-256",
        },
        false,
        ["sign", "verify"],
      );
      local = await local_75a94e43(
        (await fn_381f816e("readwrite")).add(local, local_b23e593e),
      ).then(() => local, local_9118289e);
    }
    if (!local) {
      return null;
    }
    const { x: local_2, y: local_3 } = await crypto.subtle.exportKey(
      "jwk",
      local.publicKey,
    );
    if (local_2 && local_3) {
      return {
        pair: local,
        publicKey: {
          x: local_2,
          y: local_3,
        },
      };
    }
    return null;
  } catch {
    return null;
  }
}
const local_f06debfc = 1500;
let local_0a9fda83 = null;
let local_0a9fda83_2 = null;
let local_9b12006c = false;
function fn_d5d76aff() {
  local_0a9fda83 ??= fn_525bd6c3().then((arg) => (local_0a9fda83_2 = arg));
  if (local_9b12006c) {
    return Promise.resolve(local_0a9fda83_2);
  }
  const local = new Promise((arg) =>
    setTimeout(() => {
      local_9b12006c = true;
      arg(null);
    }, local_f06debfc),
  );
  return Promise.race([local_0a9fda83, local]);
}
async function fn_5ddb17d8() {
  let local;
  const local_2 =
    (local = await fn_d5d76aff()) == null ? undefined : local.publicKey;
  if (local_2) {
    return `${local_2.x}.${local_2.y}`;
  }
  return null;
}
const local_7f3ff7c4 = (arg) =>
  btoa(String.fromCharCode(...new Uint8Array(arg)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
async function symbol_010(arg) {
  const local = await fn_d5d76aff();
  if (!local) {
    return null;
  }
  const local_2 = await crypto.subtle.sign(
    {
      name: "ECDSA",
      hash: "SHA-256",
    },
    local.pair.privateKey,
    new TextEncoder().encode(arg),
  );
  return {
    key: local.publicKey,
    sig: local_7f3ff7c4(local_2),
  };
}
const local_c12e7898 = "../site/index.html".replace(/\/$/, "");
function symbol_004(arg) {
  return local_c12e7898 + arg;
}
function symbol_003(arg) {
  if (
    local_c12e7898 &&
    (arg === local_c12e7898 || arg.startsWith(`${local_c12e7898}/`))
  ) {
    return arg.slice(local_c12e7898.length) || "../site/index.html";
  }
  return arg;
}
class symbol_001 extends Error {
  constructor(arg, arg_2, arg_3 = {}) {
    super(arg);
    local_a414d8bb(this, "code");
    local_a414d8bb(this, "status");
    local_a414d8bb(this, "retryIn");
    local_a414d8bb(this, "attemptsLeft");
    this.code = arg;
    this.status = arg_2;
    this.retryIn = arg_3.retryIn ?? 0;
    this.attemptsLeft = arg_3.attemptsLeft;
  }
}
const local_5b58691b = "/api/awards";
const local_f06debfc_2 = 20000;
const local_c438600e = (arg, arg_2) => {
  if (typeof arg_2 === "string" && arg_2.startsWith("/mock/")) {
    return symbol_004(arg_2);
  }
  return arg_2;
};
async function fn_dd1dfa79(arg, arg_2) {
  const local = new AbortController();
  const local_2 = setTimeout(() => local.abort(), local_f06debfc_2);
  try {
    const local = await fetch(arg, {
      ...arg_2,
      signal: local.signal,
    });
    const local_2 = await local
      .text()
      .then((arg) => JSON.parse(arg, local_c438600e))
      .catch(() => null);
    if (local.signal.aborted) {
      throw new symbol_001("TIMEOUT", 0);
    }
    return {
      response: local,
      data: local_2,
    };
  } catch (error) {
    throw local.signal.aborted ? new symbol_001("TIMEOUT", 0) : error;
  } finally {
    clearTimeout(local_2);
  }
}
const local_15213d5c = [600, 1500];
const local_bc1a5e24 = new Set([502, 503, 504]);
const local_99b9de68 = (arg) => new Promise((arg) => setTimeout(arg, arg));
const local_79602e84 = async (arg, arg_2, arg_3) => {
  var local;
  const local_2 = await fn_5ddb17d8();
  const local_3 = {
    method: arg,
    credentials: "include",
    headers: {
      ...(arg_3
        ? {
            "content-type": "application/json",
          }
        : {}),
      ...(local_2
        ? {
            "x-device-key": local_2,
          }
        : {}),
    },
    body: arg_3 ? JSON.stringify(arg_3) : undefined,
  };
  for (let local = 0; ; local++) {
    const local = arg === "GET" && local < local_15213d5c.length;
    try {
      const { response: local, data: local_2 } = await fn_dd1dfa79(
        local_5b58691b + arg_2,
        local_3,
      );
      const local_3 =
        local.ok &&
        !!(
          (local = local.headers.get("content-type")) != null &&
          local.includes("text/html")
        );
      if (local && (local_3 || local_bc1a5e24.has(local.status))) {
        await local_99b9de68(local_15213d5c[local]);
        continue;
      }
      if (local_3) {
        throw new symbol_001("REQUEST_FAILED", local.status);
      }
      if (!local.ok) {
        const local = local_2 == null ? undefined : local_2.error;
        const local_2 =
          local.status === 429 ? "TOO_MANY_REQUESTS" : "REQUEST_FAILED";
        throw new symbol_001(
          (local == null ? undefined : local.code) ?? local_2,
          local.status,
          {
            retryIn: local == null ? undefined : local.retryIn,
            attemptsLeft: local == null ? undefined : local.attemptsLeft,
          },
        );
      }
      return local_2;
    } catch (error) {
      if (!local || error instanceof symbol_001) {
        throw error;
      }
      await local_99b9de68(local_15213d5c[local]);
    }
  }
};
let local_f090a36f = local_79602e84;
const symbol_008 = {
  get: (arg) => local_f090a36f("GET", arg),
  post: (arg, arg_2 = {}) => local_f090a36f("POST", arg, arg_2),
};
const local_94d6f8a8 = (arg) => local_5b58691b + arg;
const local_cd64398e = (arg) => arg.kind === "soon";
const symbol_015 = {
  get: () =>
    symbol_008.get("/award").then((arg) => ({
      ...arg,
      nominations: arg.nominations.filter((arg) => !local_cd64398e(arg)),
      upcoming: arg.nominations.filter(local_cd64398e),
    })),
  searchChannels: (
    arg,
    { deep: arg_2 = false, kind: arg_3 = "channel" } = {},
  ) =>
    symbol_008.get(
      `/channels/search?q=${encodeURIComponent(arg)}${arg_2 ? "&deep=1" : ""}${arg_3 === "video" ? "&kind=video" : ""}`,
    ),
  nominationNames: (arg, arg_2) =>
    symbol_008
      .get(
        `/nominations/${encodeURIComponent(arg)}/notes?q=${encodeURIComponent(arg_2)}`,
      )
      .then((arg) => arg.notes),
};
export const local_0140249f = imported({
  status: "loading",
});
async function symbol_005() {
  if (local_0140249f.get().status !== "ready") {
    local_0140249f.set({
      status: "loading",
    });
  }
  try {
    const local = await symbol_015.get();
    local_0140249f.set({
      status: "ready",
      award: local,
    });
  } catch {
    local_0140249f.set({
      status: "error",
    });
  }
}
function symbol_019(arg) {
  local_0140249f.set((arg) => {
    if (arg.status === "ready") {
      return {
        ...arg,
        award: {
          ...arg.award,
          results: arg,
        },
      };
    }
    return arg;
  });
}
const local_3c19d544 = {
  а: "a",
  б: "b",
  в: "v",
  г: "g",
  д: "d",
  е: "e",
  ё: "e",
  ж: "zh",
  з: "z",
  и: "i",
  й: "i",
  к: "k",
  л: "l",
  м: "m",
  н: "n",
  о: "o",
  п: "p",
  р: "r",
  с: "s",
  т: "t",
  у: "u",
  ф: "f",
  х: "h",
  ц: "ts",
  ч: "ch",
  ш: "sh",
  щ: "sh",
  ъ: "",
  ы: "i",
  ь: "",
  э: "e",
  ю: "u",
  я: "ya",
};
function fn_f0142ddd(arg) {
  return [...arg.normalize("NFKC").toLowerCase()]
    .map((arg) => local_3c19d544[arg] ?? arg)
    .join("")
    .replace(/ck|q/g, "k")
    .replace(/ph/g, "f")
    .replace(/kh/g, "h")
    .replace(/j/g, "dzh")
    .replace(/c(?=[eiy])/g, "s")
    .replace(/c(?!h)/g, "k")
    .replace(/w/g, "v")
    .replace(/y/g, "i")
    .replace(/x/g, "ks")
    .replace(/[^a-z0-9]/g, "")
    .replace(/([a-z])\1+/g, "$1");
}
const symbol_013 = (arg, arg_2) => {
  const local = fn_f0142ddd(arg_2);
  return local.length > 0 && fn_f0142ddd(arg).includes(local);
};
function symbol_016(arg, [arg_2, arg_3, arg_4]) {
  const local = arg % 10;
  const local_2 = arg % 100;
  if (local === 1 && local_2 !== 11) {
    return arg_2;
  }
  if (local >= 2 && local <= 4 && (local_2 < 12 || local_2 > 14)) {
    return arg_3;
  }
  return arg_4;
}
const local_4e6df7d6 = {
  get: () => symbol_008.get("/session").then((arg) => arg.user),
  logout: () => symbol_008.post("/session/logout"),
};
const symbol_009 = imported({
  status: "loading",
});
export const local_f799a646 = (arg) =>
  symbol_009.set(
    arg
      ? {
          status: "user",
          user: arg,
        }
      : {
          status: "guest",
        },
  );
async function symbol_007() {
  try {
    local_f799a646(await local_4e6df7d6.get());
  } catch {
    local_f799a646(null);
  }
}
async function symbol_012() {
  await local_4e6df7d6.logout();
  local_f799a646(null);
}
function symbol_006(arg) {
  if (arg < 60) {
    return `${arg} с`;
  }
  if (arg < 3600) {
    return `${Math.ceil(arg / 60)} мин`;
  }
  return `${Math.ceil(arg / 3600)} ч`;
}
function fn_670f63f7(arg) {
  const local = Number(arg == null ? undefined : arg.retryIn);
  if (Number.isFinite(local) && local > 0) {
    return Math.ceil(local);
  }
  return 0;
}
function symbol_021(arg, { type: arg_2, codeLength: arg_3 }) {
  const local = arg.replace(/\D/g, "");
  if (arg_2 === "missed_call" && local.length >= 10) {
    return local.slice(-arg_3);
  }
  return local.slice(0, arg_3);
}
const local_8f13e904 = (arg) =>
  arg.type === "missed_call" || arg.type === "voice_call";
function symbol_011(arg) {
  if (local_8f13e904(arg)) {
    return "Звоним вам";
  }
  if (arg.type === "message") {
    return "Код в мессенджере";
  }
  if (arg.type === "push") {
    return "Код в приложении ИТД";
  }
  return "Отправили СМС";
}
function symbol_018({ type: arg, codeLength: arg_2 }) {
  switch (arg) {
    case "missed_call":
      return `Сейчас позвонит незнакомый номер. Трубку брать не нужно, введите последние ${arg_2} ${symbol_016(arg_2, ["цифру", "цифры", "цифр"])} этого номера.`;
    case "voice_call":
      return "Сейчас позвонит робот и продиктует код. Введите его ниже.";
    case "message":
      return "Введите код из мессенджера";
    case "push":
      return "Код пришёл в уведомлении ИТД на телефоне, где вы вошли в приложение. Введите его ниже.";
    default:
      return "Введите код из сообщения.";
  }
}
function symbol_020(arg, arg_2) {
  const local =
    arg.type === "message"
      ? "Запросить звонок"
      : local_8f13e904(arg)
        ? "Позвонить ещё раз"
        : "Отправить код ещё раз";
  if (arg_2 > 0) {
    return `Повторить через ${symbol_006(arg_2)}`;
  }
  return local;
}
const local_0bd6abcf = {
  INVALID_PHONE: "Проверьте номер: нужен мобильный.",
  CAPTCHA_FAILED:
    "Не получилось отправить запрос. Обновите страницу и попробуйте ещё раз.",
  TOO_MANY_REQUESTS:
    "Слишком много попыток подряд. Подождите немного и попробуйте снова.",
  DELIVERY_FAILED:
    "Не получилось отправить код. Проверьте номер или попробуйте позже.",
  TEMPORARILY_UNAVAILABLE:
    "Сейчас не можем отправить код. Попробуйте чуть позже.",
  CALLS_BUSY:
    "Сейчас много запросов на звонок. Попробуйте ещё раз через несколько секунд.",
  CALLS_BUDGET_EXHAUSTED:
    "Звонков сейчас слишком много. Нажмите «Позвонить самому» или попробуйте через минуту.",
  ACCOUNT_BANNED: "Этот аккаунт ИТД заблокирован, голосовать с ним нельзя.",
  INVALID_FLOW_TOKEN: "Время на подтверждение вышло, начните заново.",
  CODE_EXPIRED: "Этот код больше не действует, запросите новый.",
  CODE_BURNED:
    "Слишком много неверных кодов. Отправьте номер ещё раз, придёт новый код.",
  TIMEOUT: "Ответ не пришёл. Проверьте интернет и попробуйте ещё раз.",
  PHONE_IN_USE:
    "Этот номер уже привязан к другому аккаунту. Войдите через него или укажите другой номер.",
};
const symbol_022 = (arg) =>
  arg instanceof symbol_001 &&
  (arg.code === "CODE_EXPIRED" ||
    (arg.code === "INVALID_CODE" && arg.attemptsLeft === 0));
function symbol_017(arg) {
  if (!(arg instanceof symbol_001)) {
    return "Что-то пошло не так, попробуйте ещё раз.";
  }
  if (arg.code === "INVALID_CODE") {
    const local = arg.attemptsLeft;
    if (local === 0) {
      return "Код не подошёл, попытки закончились. Запросите новый код.";
    }
    if (local) {
      return `Код не подошёл. Осталось ${local} ${symbol_016(local, ["попытка", "попытки", "попыток"])}.`;
    }
    return "Код не подошёл, проверьте цифры.";
  }
  return local_0bd6abcf[arg.code] ?? "Что-то пошло не так, попробуйте ещё раз.";
}
const symbol_014 = {
  itdLoginUrl: (arg) =>
    local_94d6f8a8(`/auth/itd/start?return_to=${encodeURIComponent(arg)}`),
  itdMockLogin: () =>
    Promise.reject(new Error("ITD mock login exists only on the mock stand")),
  powChallenge: () => symbol_008.get("/auth/pow"),
  sendCode: async (arg, arg_2, arg_3) => {
    const local = await symbol_008.post(
      "/auth/phone/start",
      arg_3 === "reverse"
        ? {
            phone: arg,
            pow: arg_2,
            method: arg_3,
          }
        : {
            phone: arg,
            pow: arg_2,
            telegram: true,
          },
    );
    return {
      ...local,
      retryIn: fn_670f63f7(local),
      reverseIssuedAt: local.reverseCall ? Date.now() : undefined,
    };
  },
  resendCode: async (arg) => {
    const local = await symbol_008.post("/auth/phone/resend", {
      flowToken: arg,
    });
    return {
      delivery: local.delivery,
      retryIn: fn_670f63f7(local),
    };
  },
  startReverse: (arg, arg_2) =>
    symbol_008.post("/auth/phone/reverse/start", {
      flowToken: arg,
      previousAttempt: arg_2,
    }),
  reverseStatus: (arg) =>
    symbol_008.post("/auth/phone/reverse/status", {
      flowToken: arg,
    }),
  completeReverse: (arg) =>
    symbol_008
      .post("/auth/phone/reverse/complete", {
        flowToken: arg,
      })
      .then((arg) => arg.user),
  verifyCode: (arg, arg_2) =>
    symbol_008
      .post("/auth/phone/verify", {
        flowToken: arg,
        code: arg_2,
      })
      .then((arg) => arg.user),
};
const local_8757611e = "_field_1ka7i_1";
const local_aade2dfd = "_input_1ka7i_16";
const local_b012d3d6 = "_clear_1ka7i_35";
const local_84b00f5b = {
  field: local_8757611e,
  input: local_aade2dfd,
  clear: local_b012d3d6,
};
function symbol_002({
  value: arg,
  onChange: arg_2,
  placeholder: arg_3,
  label: arg_4,
  isAutoFocus: arg_5,
  class: arg_6,
}) {
  const local = imported_2(null);
  imported_3(() => {
    var local;
    arg_5 &&
      ((local = local.current) == null ||
        local.focus({
          preventScroll: true,
        }));
  }, [arg_5]);
  return imported_4("label", {
    class: imported_7(local_84b00f5b.field, arg_6),
    children: [
      imported_4(imported_5, {
        size: 20,
      }),
      imported_4("input", {
        ref: local,
        class: local_84b00f5b.input,
        type: "search",
        placeholder: arg_3,
        value: arg,
        onInput: (arg) => arg_2(arg.currentTarget.value),
        "aria-label": arg_4,
        autofocus: arg_5,
      }),
      arg &&
        imported_4("button", {
          type: "button",
          class: local_84b00f5b.clear,
          onClick: () => arg_2(""),
          "aria-label": "Очистить",
          children: imported_4(imported_6, {
            size: 18,
          }),
        }),
    ],
  });
}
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
