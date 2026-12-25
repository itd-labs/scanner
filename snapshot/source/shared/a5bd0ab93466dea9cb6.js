import {
  symbol_012 as imported,
  symbol_280 as imported_2,
  symbol_018 as imported_3,
} from "./acd6c615252e26f5ceb.js";
export function fn_59f80974(arg) {
  const local = imported((arg) => arg.profile?.isPhoneVerified);
  imported_2(() => {
    if (local) {
      window.location.href = "../site/index.html";
      return;
    }
    window.dispatchEvent(new Event(imported_3));
  }, [local]);
  return null;
}
