import {
  symbol_025 as imported,
  symbol_002 as imported_2,
  symbol_049 as imported_3,
  symbol_042 as imported_4,
  symbol_030 as imported_5,
  v as imported_6,
  symbol_020 as imported_7,
  b as imported_8,
  symbol_031 as imported_9,
  symbol_035 as imported_10,
  symbol_006 as imported_11,
  symbol_008 as imported_12,
  symbol_010 as imported_13,
  symbol_021 as imported_14,
  symbol_011 as imported_15,
  symbol_047 as imported_16,
  symbol_012 as imported_17,
  symbol_013 as imported_18,
  symbol_016 as imported_19,
  symbol_029 as imported_20,
  symbol_018 as imported_21,
  symbol_019 as imported_22,
  symbol_022 as imported_23,
  symbol_023 as imported_24,
  q as imported_25,
  symbol_026 as imported_26,
  symbol_027 as imported_27,
} from "./anniversary-app.js";
import {
  symbol_001 as imported_28,
  symbol_002 as imported_29,
  symbol_004 as imported_30,
  symbol_016 as imported_31,
} from "./posts-api.js";
import {
  symbol_004 as imported_32,
  symbol_005 as imported_33,
  symbol_007 as imported_34,
  symbol_001 as imported_35,
  symbol_003 as imported_36,
} from "./chunk-3d909e8e2e2e.js";
import {
  r as imported_37,
  symbol_001 as imported_38,
} from "./events-module.js";
import {
  symbol_005 as imported_39,
  symbol_007 as imported_40,
  symbol_002 as imported_41,
  symbol_008 as imported_42,
  symbol_003 as imported_43,
  symbol_004 as imported_44,
  symbol_006 as imported_45,
  symbol_001 as imported_46,
} from "./post-header-module.js";
import { I as imported_47 } from "../components/icon-zoom-in.js";
import {
  symbol_005 as imported_48,
  symbol_009 as imported_49,
  symbol_010 as imported_50,
} from "./contracts.js";
const local_72151d15 = (arg) => local_8baac862.format(new Date(arg));
const local_fde36742 = new Intl.NumberFormat("ru-RU");
const local_5a0c9e4f = new Intl.PluralRules("ru");
function fn_78050863(arg, arg_2) {
  const local = local_5a0c9e4f.select(arg);
  return arg_2[local === "one" ? 0 : local === "few" ? 1 : 2];
}
const local_d9dca4de = "Europe/Moscow";
const local_087452c8 = new Intl.DateTimeFormat("ru-RU", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: local_d9dca4de,
});
const local_4046e0a2 = new Intl.DateTimeFormat("ru-RU", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "Europe/Moscow",
});
const local_a65a17e5 = (arg, arg_2) =>
  (arg_2 ? local_4046e0a2 : local_087452c8).format(new Date(arg));
const local_8baac862 = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: local_d9dca4de,
});
const local_c37dd738 = new Intl.DateTimeFormat("ru-RU", {
  month: "long",
  timeZone: "UTC",
});
function fn_638ce5cc(arg) {
  if (arg) {
    return local_c37dd738.format(new Date(`${arg}-01T00:00:00Z`));
  }
  return null;
}
function fn_669f53ac(arg) {
  return local_8baac862.format(new Date(`${arg}T00:00:00+03:00`));
}
const local_0cd6f1d4 = imported(false);
function fn_3f5c7448(
  arg,
  arg_2,
  arg_3 = 900,
  arg_4 = 0,
  arg_5 = local_fde36742,
) {
  const local = imported_2(null);
  const local_2 = imported_3(local_0cd6f1d4);
  const local_3 = imported_2(0);
  const local_4 = imported_2({
    start: 0,
    elapsed: 0,
  });
  imported_4(() => {
    local_4.current = {
      start: local_3.current,
      elapsed: 0,
    };
  }, [arg, arg_2, arg_3, arg_4]);
  imported_4(() => {
    const local = local.current;
    if (!local) {
      return;
    }
    const local_2 = local_4.current;
    function fn(arg) {
      local_3.current = arg;
      const local = arg_5.format(arg);
      if (local.textContent !== local) {
        local.textContent = local;
      }
    }
    if (!arg_2 || local_2.elapsed >= arg_3 + arg_4) {
      fn(arg);
      return;
    }
    fn(local_3.current);
    if (local_2) {
      return;
    }
    const local_3 = performance.now() - local_2.elapsed;
    let local_4 = requestAnimationFrame(function fn(arg) {
      local_2.elapsed = Math.max(0, arg - local_3);
      const local = Math.max(0, Math.min(1, (local_2.elapsed - arg_4) / arg_3));
      fn(
        Math.round(
          local_2.start + (arg - local_2.start) * (1 - (1 - local) ** 3),
        ),
      );
      if (local < 1) {
        local_4 = requestAnimationFrame(fn);
      }
    });
    return () => cancelAnimationFrame(local_4);
  }, [arg, arg_2, arg_3, arg_4, arg_5, local_2]);
  return local;
}
const local_1c9896b4 = ["🦎", "🤡", "👾", "💀", "🍅", "😈", "😎"];
const local_549296d2 = "2025-12-16";
const local_2de0fdca = JSON.parse(
  "[[4.9,3.2,1.2,1.2,0.1,1.1,3.8],[2.9,2.5,1.5,1,0,1.3,2.9],[2.4,3.4,1.5,1,0.1,1.4,2.8],[2.4,3.4,1.5,1,0.1,1.4,2.8],[2.2,3.3,1.7,1.1,0.1,1.4,2.6],[2.1,3.2,1.7,1.1,0.1,1.3,2.5],[2,3,1.8,1.2,0.1,1.3,2.5],[1.4,2.9,1.9,1.2,0.1,1.4,2.2],[1.4,3,1.8,1.4,0.1,1.4,2.3],[1.5,2.2,2,1.5,0.1,1.2,2.2],[1.5,2.2,1.9,1.5,0.1,1.2,2.1],[1.8,2.4,1.7,1.4,0.1,1.2,2.2],[1.9,2.5,1.6,1.4,0.1,1.3,2.3],[2.1,2.7,1.3,1.3,0.2,1.2,2.1],[2.1,3.2,1.3,1.3,0.2,1.2,2.1],[2.1,4,1.5,1.3,0.2,0.9,1.5],[2,4.2,1.3,1.3,0.2,0.9,1.1],[2,4.6,1.4,1.2,0.3,0.9,1.3],[1.8,3.9,1.4,1.2,0.2,0.8,1.5],[1.7,3.5,1.3,1.3,0.1,0.7,1.5],[1.5,2.9,1,0.9,0.1,0.5,1.3],[1.2,1.7,0.9,0.8,0.1,0.5,1.4],[0.9,1.2,0.8,0.5,0.1,1.1,1.3],[0.8,1.5,1,0.6,0.1,1.3,1.4],[0.8,1.6,1,0.6,0.1,1.3,1.2],[0.6,1,1,0.6,0.1,1.5,1],[0.5,1,1.1,0.6,0.1,1.6,1],[0.5,1.3,1.1,0.6,0,2.1,1.2],[0.4,1.4,1.1,0.7,0,2.2,1.5],[0.4,2,1.3,1,0,1.9,1.4],[0.3,1.3,0.9,0.6,0,1.5,1.3],[0.2,0.7,0.9,0.5,0,1.5,1.2],[0.3,0.6,0.8,0.6,0,1,1.2],[0.3,0.7,0.5,0.5,0,0.6,1],[0.3,0.6,0.5,0.4,0,0.6,1],[0.3,0.5,0.5,0.3,0,0.8,0.5],[0.3,0.3,0.4,0.3,0,0.6,0.4],[0.3,0.3,0.5,0.4,0,0.6,0.4],[0.3,0.3,0.8,0.4,0,0.6,0.4],[0.3,0.4,0.8,0.4,0,0.9,0.6],[0.3,0.2,1,0.2,0.1,1.1,0.6],[5.1,3.3,1.4,2.2,0.1,1.6,2.3],[6.5,3.8,1.7,2.1,0.1,1.5,1.9],[6.6,3.8,1.8,2.2,0.1,1.5,1.9],[6.5,3.7,1.8,2.2,0.1,1.4,1.8],[6.6,3.6,1.8,2.2,0.1,1.4,1.9],[6.6,3.6,1.8,2.2,0.1,1.4,1.9],[6.7,3.6,1.9,2.2,0.1,1.4,1.8],[6.7,3.5,1.9,2.2,0.1,1.5,1.8],[6.6,3.4,2,2.3,0.1,1.5,1.8],[6.5,3.2,2.1,2.3,0.1,1.5,1.8],[6.7,3.1,2.1,2.3,0,1.6,1.9],[6.6,3.1,2.1,2.3,0,1.6,1.9],[7,3.1,2.1,2.3,0.1,1.7,1.9],[6.8,3.1,2,2.3,0.1,1.5,1.8],[7.1,3.1,2,2.4,0.1,1.3,1.8],[7.1,3.1,2,2.3,0.1,1.2,1.7],[7,3.1,2,2.3,0.1,1.3,1.7],[6.9,3.1,2.1,2.2,0.1,1.3,1.7],[6.9,3.1,2.1,2.2,0.1,1.4,1.7],[6.5,2.9,2.1,2.1,0.1,1.4,1.5],[6.6,2.8,2.1,2.1,0.1,1.5,1.7],[6.3,2.6,2.1,2,0.1,1.7,1.8],[6.3,2.4,2.1,1.9,0.1,2.1,1.9],[6.5,2.5,2,1.7,0.1,2.1,1.8],[6.7,2.3,1.6,1.6,0.1,2.2,1.6],[6.3,1.9,1.9,1.3,0.1,2.1,1.6],[6.5,1.9,2.2,1.3,0,1.9,1.7],[6.2,1.9,2.6,1.5,0,2,1.6],[6.4,2.1,2.4,1.4,0,1.8,1.4],[6.5,2.3,2.4,1.4,0,1.5,1.3],[6.3,2,2.2,1.4,0,1.5,1.3],[6,1.9,2.2,1.6,0,1.6,1.1],[5.9,2.1,2.2,1.7,0,1.6,0.9],[6.2,2.2,2.1,1.8,0,1.7,0.9],[6.4,2.6,1.8,1.8,0,2,0.8],[6.4,2.7,1.9,2,0,2,0.7],[6.5,2.8,2,2.1,0,2.2,0.7],[6.7,2.8,2.2,2.2,0,2.3,0.8],[6.8,2.9,2.2,2.2,0,2.6,1],[6.7,2.9,2.1,2.1,0,2.7,1.1],[6.3,3,2.1,2.2,0.1,2.7,1],[6.2,2.7,2.1,2.2,0.1,2.4,1.1],[6.1,2.5,2,2.3,0.1,2.4,1.2],[5.9,2.3,2,2.2,0.1,2.5,1.2],[5.5,2.3,2.2,2.2,0.1,2.6,1.2],[5.2,2.1,2.2,2.1,0.1,2.3,1.1],[6.2,2.3,2,2,0.1,2,1],[6.6,2.5,1.9,1.8,0.1,1.7,1.1],[6.3,2.6,1.9,1.6,0.1,1.5,1.2],[5.9,2.7,1.9,1.5,0.1,1.5,1.2],[5.7,2.7,1.9,1.4,0.1,1.5,1.3],[5.7,2.7,1.9,1.4,0.2,1.4,1.2],[5.7,2.6,1.9,1.4,0.7,1.4,1.2],[5.4,2.5,1.9,1.4,1.1,1.4,1.2],[5.1,2.5,1.9,1.3,1.6,1.3,1.2],[4.7,2.4,1.9,1.3,2.3,1.3,1.2],[4.3,2.2,1.7,1.2,2.9,1.2,1.1],[4.2,2.2,1.7,1.2,3.4,1.1,1],[4,2.1,1.7,1.2,3.7,1,1],[3.8,2.1,1.6,1.2,3.5,1.1,1.1],[3.8,2.1,1.5,1.2,3.1,1.1,1.1],[3.8,2.1,1.5,1.2,2.8,1.2,1.1],[4,2.1,1.6,1.3,2.3,1.3,1.2],[4.6,1.9,1.8,1.5,1.9,1.5,1.3],[4.7,1.9,1.9,1.5,1.6,1.5,1.2],[4.5,1.9,2,1.5,1.6,1.6,1.2],[4.4,2,2,1.5,1.5,1.5,1.1],[4.5,2,2.1,1.5,1.4,1.5,1],[4.4,2.1,2.1,1.6,1.4,1.3,1],[4.3,2.1,2,1.5,1.3,1.3,1],[4.4,2.2,2,1.4,1.2,1.3,1.1],[4.5,2.2,1.9,1.4,1.6,1.3,1.1],[4.7,2.3,1.9,1.4,2,1.2,1.2],[4.8,2.4,1.9,1.4,2.1,1.2,1.3],[4.9,2.4,1.8,1.4,2.3,1.2,1.3],[5,2.3,1.7,1.4,2.6,1.2,1.3],[5.1,2.3,1.7,1.4,2.8,1.2,1.2],[5.1,2.3,1.6,1.4,3,1.1,1.1],[5,2.3,1.5,1.4,2.9,1.1,1.1],[5.1,2.4,1.4,1.5,2.8,1.2,1],[5,2.2,1.2,1.5,2.8,1.2,0.9],[4.9,2.1,1.3,1.6,2.8,1.3,0.9],[4.9,2.1,1.3,1.6,2.7,1.3,0.9],[5,2.1,1.4,1.6,2.6,1.3,0.9],[5.1,2.1,1.6,1.5,2.5,1.5,1],[5.3,2.2,1.6,1.4,2.5,1.5,1],[5.5,2.1,1.7,1.4,2.5,1.5,1],[5.5,2.2,1.7,1.5,2.5,1.6,0.9],[5.4,2.2,1.6,1.5,2.6,1.7,0.9],[5.4,2.2,1.6,1.7,2.6,1.7,0.8],[5.3,2.1,1.7,1.8,2.5,1.8,0.8],[5.1,2,1.6,1.9,2.7,1.8,0.8],[4.9,1.9,1.6,2.2,2.5,1.8,0.9],[4.7,1.9,1.5,2.2,2.4,1.7,1],[4.8,1.9,1.5,2.3,2.4,1.6,1.2],[5,1.9,1.6,2.2,2.3,1.5,1.3],[5,1.9,1.4,2.1,2.2,1.5,1.4],[5.1,1.9,1.3,2.1,2.1,1.3,1.5],[5.3,1.9,1.3,2,2,1.3,1.5],[5.3,2,1.4,1.8,2.1,1.3,1.6],[5.3,2.1,1.5,1.6,2.3,1.2,1.4],[5.3,2,1.5,1.5,2.5,1.2,1.3],[5.2,2.3,1.5,1.4,2.7,1.2,1.3],[5.1,2.3,1.6,1.3,2.7,1.2,1.2],[5.6,2.4,1.5,1.5,2.1,1.2,1.4],[5.7,2.4,1.5,1.7,1.8,1.1,1.6],[5.6,2.5,1.5,1.8,1.7,1.1,1.5],[5.6,2.5,1.5,1.8,1.6,1.1,1.5],[5.5,2.5,1.5,1.8,1.5,1.1,1.5],[5.5,2.4,1.5,1.8,1.4,1.1,1.5],[5.5,2.4,1.5,1.9,1.4,1.1,1.5],[5.3,2.4,1.5,1.9,1.4,1.1,1.5],[5.1,2.4,1.5,1.8,1.4,1.2,1.4],[5,2.3,1.6,1.8,1.4,1.2,1.3],[4.8,2.2,1.6,1.8,1.4,1.2,1.3],[4.6,2.2,1.8,1.8,1.4,1.2,1.3],[4.3,2.1,1.8,1.8,1.4,1.2,1.2],[4.3,2.3,1.8,1.8,1.4,1.2,1.2],[4.3,2.3,1.8,1.7,1.4,1.3,1.2],[4.2,2.4,1.7,1.8,1.4,1.3,1.2],[4.1,2.3,1.6,1.8,1.4,1.3,1.2],[4.2,2.3,1.5,1.7,1.5,1.4,1.1],[4.3,2.3,1.5,1.7,1.5,1.5,1.1],[4.5,2.4,1.5,1.8,1.5,1.5,1.1],[4.6,2.3,1.5,1.8,1.5,1.5,1],[4.7,2.3,1.6,1.8,1.5,1.4,1],[4.7,2.3,1.6,1.8,1.5,1.3,0.9],[4.9,2.3,1.6,1.7,1.5,1.2,0.9],[4.9,2.3,1.5,1.6,1.4,1.1,1],[5,2.2,1.5,1.6,1.5,1.1,1],[5,2.2,1.5,1.6,1.5,1,1],[5.2,2.1,1.6,1.5,1.5,1,1],[5.2,2,1.5,1.6,1.4,1,1.1],[5.5,1.9,1.6,1.6,1.5,1.1,1.2],[5.4,2,1.6,1.7,1.5,1.2,1.3],[5.5,2,1.7,1.8,1.5,1.2,1.2],[5.3,2,1.8,1.8,1.5,1.2,1.2],[5.3,2,1.8,1.7,1.5,1.2,1.2],[5.1,2,1.9,1.7,1.5,1.3,1.2],[5,2,2,1.6,1.5,1.3,1.1],[4.9,1.9,2,1.6,1.4,1.2,1.1],[5,1.9,2.1,1.5,1.3,1.3,1],[5,1.9,2.1,1.5,1.2,1.2,1],[5.3,1.8,2,1.5,1.2,1.2,0.9],[5.6,1.8,2,1.5,1.2,1.2,0.9],[5.9,1.8,1.9,1.5,1.2,1.1,0.9],[6,1.9,1.8,1.5,1.2,1.1,0.9],[6.3,1.9,1.7,1.5,1.2,1.1,0.8],[6.3,1.9,1.6,1.4,1.3,1,0.8],[6.4,1.9,1.6,1.4,1.3,1.1,0.8],[6.4,1.9,1.7,1.2,1.4,1.1,0.9],[6.2,1.9,1.6,1.2,1.5,1.2,0.8],[6,1.9,1.7,1.1,1.6,1.1,0.8],[5.9,1.8,1.7,1.1,1.7,1.1,0.8],[5.8,1.9,1.8,1,1.7,1.1,0.9],[5.8,1.8,1.8,1,1.7,1.1,1],[5.9,1.6,1.8,1.1,1.7,1,1],[5.9,1.7,1.8,1.1,1.7,1,1],[6,1.8,1.7,1.2,1.7,0.9,1],[6.1,1.9,1.7,1.2,1.6,0.8,1],[6,1.8,1.8,1.3,1.5,0.9,0.9],[6.1,1.7,1.7,1.4,1.6,0.8,0.9],[6,1.8,1.7,1.4,1.6,0.8,0.8],[6.2,1.8,1.7,1.4,1.5,0.9,0.9],[6,1.7,1.7,1.3,1.4,1,0.8],[5.8,1.5,1.7,1.3,1.3,1,0.8],[5.8,1.5,1.6,1.3,1.2,1.2,0.8],[5.9,1.6,1.6,1.4,1.2,1.3,0.8],[5.7,1.8,1.6,1.3,1.2,1.6,0.9],[5.8,1.7,1.6,1.2,1.2,1.6,0.8],[5.5,1.8,1.6,1.3,1.4,1.6,0.7],[5.6,1.9,1.6,1.2,1.5,1.5,0.7],[5.8,1.9,1.6,1.2,1.6,1.6,0.9],[5.9,1.8,1.6,1.1,1.7,1.5,0.8],[5.9,1.8,1.7,1,1.9,1.4,0.8],[5.9,1.7,1.6,0.9,1.9,1.3,0.7],[6,1.6,1.6,1,1.9,1.2,0.7],[5.9,1.5,1.7,0.9,1.8,1.2,0.8],[5.6,1.4,1.7,0.9,1.8,1.2,0.7],[5.6,1.4,1.6,0.8,1.7,1.2,0.6],[5.6,1.4,1.7,0.9,1.6,1.2,0.5],[5.8,1.5,1.5,0.9,1.5,1.3,0.5],[6,1.5,1.5,0.9,1.4,1.2,0.5],[5.8,1.5,1.6,0.8,1.4,1.1,0.5],[5.9,1.6,1.6,0.9,1.4,1.1,0.5],[6.1,1.6,1.8,1,1.3,1.1,0.6],[6.1,1.7,1.8,1.3,1.4,1,0.6],[6.2,1.7,1.8,1.3,1.4,1,0.6],[6,1.6,1.8,1.2,1.5,1,0.7],[6,1.5,1.7,1.3,1.5,1,0.7],[6.2,1.4,1.7,1.3,1.4,1,0.7],[6.7,1.4,1.7,1.3,1.5,1,0.7],[7,1.4,1.7,1.1,1.5,1,0.7],[7.5,1.3,1.7,1,1.4,0.9,0.8],[7.7,1.2,1.7,0.9,1.6,0.8,0.8],[8,1.3,1.7,0.9,1.5,0.8,0.9],[8.1,1.3,1.8,1,1.6,0.8,1.1],[8.4,1.3,1.9,1,1.6,0.8,1],[8,1.4,2,0.9,1.6,0.9,1],[8.1,1.4,1.9,0.9,1.6,0.9,1],[8,1.5,2,1,1.8,1,1.1],[7.8,1.5,2.2,1.1,1.7,1.1,1.1],[7.6,1.6,2.3,1.2,1.7,1.1,0.9],[7.3,1.6,2.2,1.3,1.7,1.1,0.8],[6.9,1.5,2.2,1.4,1.6,1,0.9],[6.8,1.5,2.2,1.4,1.6,1.1,0.9],[6.4,1.5,2.2,1.5,1.5,1.1,0.8],[6.2,1.5,2.4,1.4,1.5,1.1,0.8],[6.4,1.5,2.1,1.3,1.5,1.1,0.7],[6.6,1.4,2,1.3,1.5,1.2,0.8],[6.7,1.5,2,1.2,1.5,1.3,0.8],[6.7,1.5,1.9,1.1,1.5,1.2,0.8],[6.9,1.5,1.8,1,1.5,1.3,0.9],[7.3,1.5,1.7,1,1.5,1.3,0.8],[7.6,1.5,1.7,0.9,1.4,1.2,0.8],[7.7,1.6,1.8,0.9,1.4,1.2,0.8],[7.7,1.6,1.8,0.8,1.3,1.3,0.8],[7.9,1.6,1.9,0.8,1.3,1.3,0.8],[8.1,1.7,1.9,0.9,1.3,1.3,0.7],[8,1.8,2.2,1,1.3,1.2,0.7],[8.1,1.7,2.2,1,1.3,1.2,0.8],[8.1,1.9,2.2,1.1,1.3,1.2,0.9],[8.1,1.8,2.4,1.2,1.3,1.1,0.9],[8.1,1.9,2.4,1.1,1.2,1,0.9],[7.9,1.7,2.4,1.1,1.2,0.9,1.1],[8,1.6,2.5,1.2,1.2,0.8,1.1],[8.2,1.6,2.4,1.2,1.3,0.7,1.1],[8,1.7,2.4,1.1,1.3,0.7,1],[7.9,1.6,2.5,1.2,1.4,0.6,1.1],[7.9,1.6,2.4,1.2,1.4,0.6,1.1],[7.9,1.6,2.3,1.3,1.6,0.6,1.2],[8.1,1.6,2.3,1.2,1.7,0.6,1.1],[8,1.7,2.3,1.1,1.7,0.5,1.1],[7.9,1.7,2.2,1.2,1.6,0.6,1.2],[7.9,1.6,2.2,1.3,1.6,0.6,1.2],[7.7,1.6,2.1,1.1,1.5,0.6,1.4],[7.6,1.7,2.1,1.1,1.5,0.6,1.3],[7.5,1.8,2.1,1.1,1.4,0.6,1.2],[7.3,1.9,2,1.1,1.4,0.5,1.1],[7.4,1.9,2.1,1.1,1.3,0.5,1.2],[7.4,1.9,2.1,1,1.4,0.5,1.1],[7.5,1.9,2.2,1,1.4,0.4,1.1],[7.8,2.1,2.3,1,1.5,0.5,1],[7.8,2,2.3,0.9,1.5,0.5,1],[8,2.1,2.4,0.9,1.5,0.5,1],[8.4,1.9,2.5,0.9,1.6,0.5,1],[8.4,1.8,2.6,0.9,1.6,0.5,0.9],[8.7,1.8,2.6,0.8,1.6,0.6,1],[8.6,1.7,2.3,0.8,1.8,0.8,0.9],[8.4,1.7,2.3,0.9,1.8,0.8,0.9],[8.5,1.7,2.4,0.9,1.8,0.8,0.9],[8.3,1.6,2.3,0.9,1.8,0.8,0.9],[8.2,1.6,2.2,0.9,1.8,0.8,0.9],[8.1,1.6,2.2,0.9,1.8,0.8,1],[7.9,1.6,2.2,1,1.9,0.9,1],[7.5,1.7,2.2,1,1.8,0.8,1],[7.4,1.6,2.3,0.9,1.8,0.8,1],[7.1,1.6,2.1,0.9,1.7,0.8,0.9],[7.1,1.5,2,0.9,1.8,0.8,0.9],[7.1,1.6,2,0.8,1.8,0.8,0.9],[7.3,1.6,2,0.8,1.8,0.7,0.9],[7.2,1.7,1.9,0.7,1.9,0.6,0.9],[7.4,1.9,1.9,0.7,1.8,0.6,0.8],[7.7,2.1,1.7,0.7,1.9,0.6,0.8],[7.9,2.2,1.9,0.7,1.9,0.7,0.9],[7.6,2.2,2,0.7,1.8,0.7,0.9],[7.5,2.1,2,0.7,1.9,0.7,0.8],[7.4,2.1,2,0.7,1.9,0.8,0.8],[7.5,2,1.9,0.6,1.8,0.8,0.7],[7.7,1.6,1.9,0.6,1.8,0.9,0.8],[7.9,1.3,1.9,0.6,1.8,0.8,0.8],[7.9,1.2,1.9,0.7,1.9,0.8,0.7],[8.2,1.3,2,0.7,1.8,0.9,0.6],[8.2,1.4,2,0.7,1.9,0.9,0.6],[8.1,1.5,2,0.7,1.8,0.9,0.7],[8.4,1.5,2,0.8,1.8,1.1,0.8],[8.5,1.5,2.1,0.9,2,1.1,0.8],[8.6,1.4,2.2,1,2.1,1.2,0.8],[8.5,1.4,2.2,1,2.2,1.2,0.8],[8.5,1.3,2.2,1,2.3,1.3,0.8],[8.5,1.3,2.3,1.1,2.3,1.3,0.8],[8.5,1.2,2.3,1.1,2.3,1.3,0.8],[8.4,1.1,2.4,1.2,2.4,1.3,0.8],[8.1,1.2,2.3,1.2,2.4,1.3,0.8],[7.6,1.2,2.3,1.2,2.3,1.2,0.8],[7.6,1.2,2.1,1.4,2.1,1.2,0.9],[7.3,1.3,1.9,1.4,2,1.2,0.9],[7.3,1.3,2,1.4,1.9,1.2,0.9],[7.3,1.4,1.9,1.5,1.9,1.1,0.9],[7.5,1.3,1.9,1.6,1.9,1,0.8],[7.5,1.3,1.9,1.7,1.8,1,0.8],[7.9,1.2,1.7,1.9,1.9,1.1,0.8],[7.8,1.2,1.7,1.9,1.9,1.1,0.8],[8,1.2,1.6,1.9,1.8,1.1,0.8],[7.9,1.2,1.4,1.9,2,1.1,0.7],[7.7,1.2,1.5,1.9,1.9,1.1,0.8],[7.7,1.2,1.7,2,1.9,1.2,0.9],[7.9,1.2,1.8,1.8,1.9,1.2,0.9],[8,1.3,1.8,1.7,1.9,1.1,0.8],[8.2,1.3,1.9,1.6,1.9,1.1,0.8],[8.4,1.3,2,1.5,1.8,1.1,0.9],[8.5,1.4,1.9,1.5,1.6,1.1,0.9],[8.2,1.5,1.9,1.5,1.6,1.2,1],[8,1.4,1.9,1.4,1.6,1.1,1],[7.9,1.5,1.9,1.3,1.7,1.1,1],[7.7,1.5,1.9,1.3,1.8,1.1,1],[7.5,1.6,1.9,1.2,1.8,1.1,1],[7.5,1.6,1.9,1.2,1.9,1.1,1],[7.3,1.5,2,1.1,2,1.2,1],[7.5,1.5,2,1,2.1,1.1,0.9],[7.8,1.5,2,1.2,2.2,1.2,0.9],[7.7,1.5,2,1.3,2.2,1.2,0.8],[7.8,1.5,2,1.3,2.1,1.2,0.8],[7.9,1.5,2,1.4,2,1.3,0.8],[8,1.4,2,1.5,2.1,1.3,0.9],[7.9,1.5,2,1.5,2,1.3,0.9],[8,1.5,1.8,1.5,2,1.2,0.9],[7.7,1.6,1.8,1.5,1.9,1.3,0.8],[7.6,1.6,1.7,1.6,1.9,1.3,0.8],[7.6,1.5,1.8,2,1.9,1.3,0.7],[7.5,1.5,1.8,2.2,1.9,1.2,0.8],[7.3,1.5,1.8,2.2,1.8,1.1,0.8],[7.4,1.5,1.9,2.1,1.8,1.1,0.9],[7.2,1.6,1.9,2.2,1.7,1.1,0.8]]",
);
const local_84b00f5b = {
  labels: local_1c9896b4,
  start: local_549296d2,
  shares: local_2de0fdca,
};
const local_1b76154c = "../assets/chalk-icon-mga-qzg0s-2.svg";
const local_dc35ee8e = "../assets/post-alice-cp3-egm8-u.webp";
const local_83d01f71 = "../assets/post-alice-cv-yd-dj.webp";
const local_ba8e7133 = imported(() => {});
function fn_8d120d40({ onCover: arg, children: arg_2 }) {
  imported_4(() => {
    arg(true);
    return () => arg(false);
  }, [arg]);
  return arg_2;
}
function fn_0e1df71c() {
  const local = imported_3(local_ba8e7133);
  const { openModal: local_2 } = imported_5();
  return (arg) =>
    local_2((arg) =>
      imported_6(
        imported_7,
        null,
        imported_6(
          fn_8d120d40,
          {
            onCover: local,
          },
          arg(arg),
        ),
      ),
    );
}
const local_50234fbd = "yr26_vCesLLaG";
const local_d3bb59ad = "yr26_B35-3ZJb";
const local_39201f1d = "yr26_sosF4tNK";
const local_b25aa083 = "yr26_IFQfgKL9";
const local_960709d8 = {
  trigger: local_50234fbd,
  zoomHint: local_d3bb59ad,
  tools: local_39201f1d,
  viewport: local_b25aa083,
};
function fn_f1ebbde0({ src: arg, alt: arg_2, close: arg_3 }) {
  const [local, local_2] = imported_9(false);
  return imported_8(imported_30, {
    title: "Просмотр изображения",
    showHeader: false,
    onClose: arg_3,
    size: "wide",
    children: [
      imported_8("div", {
        className: local_960709d8.tools,
        children: [
          imported_8("strong", {
            children: "Изображение",
          }),
          imported_8(imported_28, {
            variant: "secondary",
            size: "sm",
            "aria-pressed": local,
            onClick: () => local_2(!local),
            children: local ? "Уменьшить" : "Увеличить",
          }),
          imported_8(imported_28, {
            variant: "ghost",
            iconOnly: true,
            size: "sm",
            "aria-label": "Закрыть изображение",
            onClick: arg_3,
            children: imported_8(imported_29, {
              size: 16,
            }),
          }),
        ],
      }),
      imported_8("div", {
        className: local_960709d8.viewport,
        "data-zoom": local,
        tabIndex: 0,
        "aria-label": "Область изображения",
        children: imported_8("img", {
          src: arg,
          alt: arg_2,
        }),
      }),
    ],
  });
}
function fn_19c038a6({
  src: arg,
  fullSrc: arg_2,
  alt: arg_3,
  className: arg_4,
  showZoomHint: arg_5 = false,
  onError: arg_6,
}) {
  const local = fn_0e1df71c();
  const local_2 = () =>
    local((arg) =>
      imported_8(fn_f1ebbde0, {
        src: arg_2 || arg,
        alt: arg_3,
        close: arg,
      }),
    );
  return imported_8("button", {
    type: "button",
    className: local_960709d8.trigger,
    onClick: (arg) => {
      arg.currentTarget.focus({
        preventScroll: true,
      });
      local_2();
    },
    "aria-label": `Открыть изображение: ${arg_3}`,
    children: [
      imported_8("img", {
        className: arg_4,
        src: arg,
        alt: "",
        onError: arg_6,
      }),
      arg_5 &&
        imported_8("span", {
          className: local_960709d8.zoomHint,
          "aria-hidden": "true",
          children: imported_8(imported_47, {
            size: 16,
          }),
        }),
    ],
  });
}
const local_6e0d7866 = "yr26_imN5MQf7";
const local_33582695 = "yr26_9WXk3h-n";
const local_d27fdcdb = "yr26_IV1Xc5Zq";
const local_7a24c0de = "yr26_PLbUv5ms";
const local_52b29718 = "yr26_yXZtVi-O";
const local_db4e01f7 = "yr26_OOny8PiE";
const local_0e21dba6 = {
  supplies: local_6e0d7866,
  correction: local_33582695,
  srOnly: local_d27fdcdb,
  mistake: local_7a24c0de,
  hunt: local_52b29718,
  sweets: local_db4e01f7,
};
const local_c3ad7e8d = [
  "M3 41Q14 42 29 5Q32 -1 33 9L35 35Q36 44 43 37M10 29L41 24",
  "M39 39Q46 47 57 19Q59 16 59 21Q56 49 70 35",
  "M72 21Q63 57 86 21Q78 50 96 31",
  "M110 23C100 9 84 57 115 33",
  "M128 21C112 17 109 49 124 39C134 32 134 16 125 22Q130 31 141 25",
  "M144 21C130 54 152 37 160 20Q151 51 174 30M148 7Q152 15 163 5",
];
function fn_bcd66966({ title: arg }) {
  return imported_8(imported_7, {
    children: [
      imported_8("div", {
        className: local_0e21dba6.supplies,
        children: [
          imported_8("img", {
            src: imported_39,
            alt: "Корректор",
          }),
          imported_8(fn_19c038a6, {
            src: local_dc35ee8e,
            fullSrc: local_83d01f71,
            alt: "Школьный ивент",
          }),
          imported_8("img", {
            src: local_1b76154c,
            alt: "Мелки",
          }),
          imported_8("img", {
            src: imported_40,
            alt: "Красная ручка",
          }),
        ],
      }),
      imported_8("h3", {
        className: local_0e21dba6.correction,
        children: [
          imported_8("span", {
            className: local_0e21dba6.srOnly,
            children: arg,
          }),
          imported_8("span", {
            "aria-hidden": "true",
            children: [
              "Школа с ",
              imported_8("span", {
                className: local_0e21dba6.mistake,
                children: [
                  "ИТД",
                  imported_8("svg", {
                    viewBox: "0 0 108 36",
                    children: imported_8("path", {
                      pathLength: 1,
                      d: "M3 23Q39 13 105 8Q47 15 8 29",
                    }),
                  }),
                  imported_8("svg", {
                    viewBox: "0 0 180 50",
                    children: local_c3ad7e8d.map((arg, arg_2) =>
                      imported_8(
                        "path",
                        {
                          d: arg,
                          pathLength: 1,
                          style: {
                            animationDelay: `${1.15 + arg_2 * 0.17}s`,
                          },
                        },
                        arg_2,
                      ),
                    ),
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
const local_4072b6b1 = [
  "eye-lollipop.webp",
  "toffee.webp",
  "chocolate-bat.webp",
  "toffee.webp",
];
function fn_3aa85a4e() {
  const local = imported_2(null);
  const local_2 = imported_2();
  const local_3 = imported_2();
  const [local_4, local_5] = imported_9(0);
  imported_4(() => {
    const local = imported_32("100%", imported_37);
    local_2.current = local;
    local.current?.append(local);
    return () => {
      clearTimeout(local_3.current);
      imported_33(local);
      local.remove();
    };
  }, []);
  function fn() {
    const local = local_2.current;
    if (local) {
      local_5(local_4 + 1);
      imported_34(local, "poof");
      clearTimeout(local_3.current);
      local_3.current = window.setTimeout(
        () => imported_34(local, "idle"),
        1400,
      );
    }
  }
  return imported_8("div", {
    className: local_0e21dba6.hunt,
    children: [
      imported_8("button", {
        ref: local,
        type: "button",
        "data-interactive": true,
        "aria-label": "Испугать призрака",
        onClick: fn,
      }),
      imported_8(
        "div",
        {
          className: local_0e21dba6.sweets,
          "aria-hidden": "true",
          children: local_4072b6b1.map((arg, arg_2) =>
            imported_8(
              "img",
              {
                alt: "",
                src: imported_37(arg),
                style: {
                  "--i": arg_2,
                },
              },
              arg_2,
            ),
          ),
        },
        local_4,
      ),
    ],
  });
}
const local_9a0d977f = "yr26_jReEazFr";
const local_ae50b361 = "yr26_5ZXEzmPJ";
const local_4ae1eafe = {
  heading: local_9a0d977f,
  source: local_ae50b361,
};
function fn_3181c2ad({ text: arg }) {
  return imported_8(imported_7, {
    children: arg.split("./recap-story.js").map((arg, arg_2) =>
      imported_8(
        imported_7,
        {
          children: [
            arg_2 > 0 && "./recap-story.js",
            imported_8("span", {
              "data-word": true,
              style: {
                "--w": arg_2,
              },
              children: arg,
            }),
          ],
        },
        arg_2,
      ),
    ),
  });
}
function fn_8f2d48fb({ title: arg, children: arg_2 }) {
  return imported_8("header", {
    className: local_4ae1eafe.heading,
    "data-story-heading": true,
    children: [
      imported_8("h3", {
        children: imported_8(fn_3181c2ad, {
          text: arg,
        }),
      }),
      arg_2 &&
        imported_8("p", {
          children:
            typeof arg_2 === "string"
              ? imported_8(fn_3181c2ad, {
                  text: arg_2,
                })
              : arg_2,
        }),
    ],
  });
}
function fn_002152a6({ postUrl: arg, children: arg_2 }) {
  return imported_8("span", {
    className: local_4ae1eafe.source,
    children: [
      arg_2,
      imported_8("a", {
        href: arg,
        target: "_blank",
        rel: "noopener noreferrer",
        children: "Открыть пост",
      }),
    ],
  });
}
const local_8e95d081 = "../assets/post-android-cqa-no-rp-v.webp";
const local_c604b9f2 = "../assets/post-clans-c93-fc2-e6.webp";
const local_6f00399c = "../assets/post-drawing-cd3k-jbuk.webp";
const local_90179d6f = "../assets/post-first-itd-y-gfc-nqyx.webp";
const local_62e85de5 = "../assets/post-first-meme-cd-cno-go.webp";
const local_33660a2e = "../assets/post-ios-dm-giy-ovo.webp";
const local_fa78c885 = "../assets/post-million-b-ux9-lddl.webp";
const local_bdd3b6a7 = "../assets/post-pixels-dgxob-ilj.webp";
const local_07c6ff2c = "../assets/post-android-cyv-hom-x.webp";
const local_36184779 = "../assets/post-clans-dk-thpvc.webp";
const local_d2601c69 = "../assets/post-drawing-bvnrne-jd.webp";
const local_04b04334 = "../assets/post-first-itd-dcxano-o.webp";
const local_d54d1d4a = "../assets/post-first-meme-oq-csz020.webp";
const local_b2d8f3c6 = "../assets/post-ios-bio-cml1i.webp";
const local_ee8270ef = "../assets/post-million-63-nb7-w9.webp";
const local_a6dc4ee7 = "../assets/post-pixels-byxavy1n.webp";
const local_15517b1d = [
  {
    kind: "first-itd",
    title: "Первый пост в ИТД",
    short: "Первый пост",
    id: "40d6f96a-9353-4edb-8712-ba2e60eaceca",
    date: "2025-12-16T20:52:15.803697+03:00",
    text: "первый пост итд",
    likes: 13481,
    comments: 1237,
    reposts: 877,
    views: 57940,
    description: "В пустой ленте появился первый пост Новки",
  },
  {
    kind: "first-meme",
    title: "Первый мем",
    short: "Первый мем",
    id: "1197e97b-92ae-4ab2-b477-5be11a757948",
    date: "2025-12-16T22:10:05.266539+03:00",
    text: "первый мем итд #мем",
    likes: 4113,
    comments: 327,
    reposts: 196,
    views: 24953,
    description: "В {time} Новки выложил первый мем",
  },
  {
    kind: "drawing",
    title: "Рисовалка в ИТД",
    short: "Рисовалка",
    id: "29a3171f-1308-4d18-9cc1-e5e1bd1c291e",
    date: "2026-01-28T11:27:59.581797+03:00",
    text: "рисовалка итд",
    likes: 4613,
    comments: 681,
    reposts: 76,
    views: 45925,
    description:
      'Теперь можно было рисовать прямо в посте, и Новки начал с "Всем доброе утро"',
  },
  {
    kind: "followers",
    title: "Первые 100 тысяч подписчиков у Новки",
    short: "100 тысяч",
    id: "4227937d-e4fb-49cd-a236-69d2b39ed4e3",
    date: "2026-02-18T21:17:18.752774+03:00",
    text: "сто тыщ подписчиков в итд!! кто знает какие тут награды за это выдают???",
    likes: 1881,
    comments: 180,
    reposts: 16,
    views: 19666,
    description: "",
  },
  {
    kind: "clans",
    title: "Кланы захватывают посты",
    short: "Кланы",
    id: "15b367ee-8e77-4c3a-b8f7-0f06e4d98cfd",
    date: "2026-03-01T11:19:46.859223+03:00",
    text: `мы добавили захваты постов итд

пользователи чьего клана больше лайкают любой пост, те его и захватывают. на посте появляется надпись "захвачен" и эмоджи клана! вот такие дела :)) чуть позже добавим еще топы по захватам и прочую стату,…`,
    likes: 1829,
    comments: 88,
    reposts: 31,
    views: 14495,
    description:
      "Пост доставался клану, который ставил больше всего лайков. Под постом появлялся эмодзи победителя",
  },
  {
    kind: "android",
    title: "ИТД вышел на Android",
    short: "Google Play",
    id: "61cc7a51-2260-4fae-beec-df566bac1a68",
    date: "2026-03-11T09:40:40.290418+03:00",
    text: "итд только что официально вышла в плеймаркете! андроеды ликуем!!! 🎉",
    likes: 7484,
    comments: 192,
    reposts: 68,
    views: 57772,
    description: "Приложение появилось в Google Play",
  },
  {
    kind: "ios",
    title: "ИТД появился на iPhone",
    short: "App Store",
    id: "09aaed3c-78c1-4018-aeb7-1d9f7ff33526",
    date: "2026-03-13T10:13:59.656307+03:00",
    text: "айфоновчане, ликуем!! итд только что стало доступно в эпсторе 🎉",
    likes: 11016,
    comments: 273,
    reposts: 50,
    views: 121595,
    description: "Через два дня ИТД вышел и в App Store",
  },
  {
    kind: "million",
    title: "Миллион постов",
    short: "1 млн постов",
    id: "f3915984-4504-432a-ac2c-e29bbf7b9df6",
    date: "2026-03-14T19:02:06.454815+03:00",
    text: "сегодня в итд стало 1 миллион постов 🎉",
    likes: 8757,
    comments: 206,
    reposts: 69,
    views: 64161,
    description: "В этот день Новки объявил, что в ИТД уже миллион постов",
  },
  {
    kind: "pixels",
    title: "PixelBattle",
    short: "PixelBattle",
    id: "03f23985-d120-4543-8c63-5867a9da8224",
    date: "2026-03-18T02:54:11.534741+03:00",
    text: "ЙООООУ!! КАК ВАМ НАЧАЛО ПИКСЕЛЬ БАТТЛА?? что строите??? всем рисункам желаю удачно прожить ночь!",
    likes: 1578,
    comments: 109,
    reposts: 9,
    views: 21302,
    description: "За неделю на общем холсте поставили 19 713 820 пикселей",
  },
  {
    kind: "exam",
    title: "ЕПЭПЮ",
    short: "ЕПЭПЮ",
    id: "01cb94a4-57b0-45ca-80e3-6b17bd118dff",
    date: "2026-05-04T21:01:35.244822+03:00",
    text: "секретный план по завалу всем ЕПЭПЮ",
    likes: 4166,
    comments: 278,
    reposts: 18,
    views: 70303,
    description: "На экзамене по YouTube сдали 65 155 работ",
  },
  {
    kind: "alice",
    title: "Школа с Алисой",
    short: "Алиса",
    id: "5dde28d0-1b5b-419b-949b-040a211f5145",
    date: "2026-09-29T21:32:26.416492+03:00",
    text: `Итак, ребятки! С сегодняшнего дня все Чечики официально отправляются в школу, школьно-осенний ивент начался! 🍂

На протяжении всего ивента вас ждёт очень много приколов, новых механик и всякого школьного беспредела. Пока ивент доступен…`,
    likes: 431,
    comments: 36,
    reposts: 6,
    views: 3615,
    description:
      "За задание от Алисы давали мелки, а на них покупали красную ручку и корректор, чтобы править чужие посты",
  },
  {
    kind: "halloween",
    title: "Хеллоуин",
    short: "Хеллоуин",
    id: "99838135-d70b-4da5-9a85-c47404197ef5",
    date: "2026-10-26T10:43:29.475505+03:00",
    text: "всем доброе утро!! сильно не грустите, что школьный ивент закончился, в ночь с 27 на 28 в итд придет ХЭЛЛОУИН!! 🎃👻",
    likes: 855,
    comments: 121,
    reposts: 37,
    views: 7367,
    description:
      "В ленте завелись призраки, и мы вместе с друзьями изгоняли их и охотились за Ириской",
  },
  {
    kind: "chats",
    title: "Личные сообщения",
    short: "Личные чаты",
    id: "2733cecb-fce5-46f3-996a-ac6130e7810f",
    date: "2026-11-21T22:08:46.146249+03:00",
    text: "хахвахв обожаю личку в итд, супер угар",
    likes: 1547,
    comments: 187,
    reposts: 11,
    views: 18142,
    description: "Разговор из комментариев можно было продолжить в личке",
  },
];
const local_45f4283f = {
  "./art/post-alice.webp": local_dc35ee8e,
  "./art/post-android.webp": local_8e95d081,
  "./art/post-clans.webp": local_c604b9f2,
  "./art/post-drawing.webp": local_6f00399c,
  "./art/post-first-itd.webp": local_90179d6f,
  "./art/post-first-meme.webp": local_62e85de5,
  "./art/post-ios.webp": local_33660a2e,
  "./art/post-million.webp": local_fa78c885,
  "./art/post-pixels.webp": local_bdd3b6a7,
};
const local_d25fb189 = {
  "./art/full/post-alice.webp": local_83d01f71,
  "./art/full/post-android.webp": local_07c6ff2c,
  "./art/full/post-clans.webp": local_36184779,
  "./art/full/post-drawing.webp": local_d2601c69,
  "./art/full/post-first-itd.webp": local_04b04334,
  "./art/full/post-first-meme.webp": local_d54d1d4a,
  "./art/full/post-ios.webp": local_b2d8f3c6,
  "./art/full/post-million.webp": local_ee8270ef,
  "./art/full/post-pixels.webp": local_a6dc4ee7,
};
const local_551d7dd7 = local_15517b1d.map((arg) => ({
  ...arg,
  image: local_45f4283f[`./art/post-${arg.kind}.webp`],
  fullImage: local_d25fb189[`./art/full/post-${arg.kind}.webp`],
}));
const local_bf5ec767 = (arg) => `https://итд.com/@nowkie/post/${arg}`;
const local_9573f22a = "../assets/final-canvas-dodms-bv-n.png";
const local_8fb05de2 = "yr26_2pNPXqQ3";
const local_2e8b932f = "yr26_e26SSaze";
const local_b0f32a44 = "yr26_sh8hw-xR";
const local_f9e2d116 = "yr26_qB2HcCw-";
const local_660b8bd4 = "yr26_Zx-MyMPi";
const local_0069b88b = "yr26_FB-JSR4C";
const local_5dfabf00 = "yr26_2R-sZCBm";
const local_9052e3cf = "yr26_xeJkoT9P";
const local_05076949 = "yr26_yWTD0FMx";
const local_0c4e6fdd = "yr26_eEF3p6Fk";
const local_e265632f = "yr26_NFCsHzvb";
const local_7c852a7e = "yr26_ND5XeImM";
const local_fe020361 = {
  canvasTools: local_8fb05de2,
  canvasViewport: local_2e8b932f,
  battle: local_b0f32a44,
  head: local_f9e2d116,
  figure: local_660b8bd4,
  stage: local_0069b88b,
  frame: local_5dfabf00,
  zoom: local_9052e3cf,
  board: local_05076949,
  whole: local_0c4e6fdd,
  mode: local_e265632f,
  palette: local_7c852a7e,
};
const local_070c9deb = [
  "#7054e3",
  "#f8cf55",
  "#f06a79",
  "#46a988",
  "#3b85ca",
  "#242729",
  "#faf4dd",
];
const local_f9b926a6 = [
  "Фиолетовый",
  "Жёлтый",
  "Розовый",
  "Зелёный",
  "Синий",
  "Чёрный",
  "Белый",
];
const local_f06debfc = 28;
const local_f06debfc_2 = 28;
const local_19904179 = [0, 0.2, 0.4, 0.6, 0.8, 1].map((arg) => ({
  scale: String((1024 / local_f06debfc) ** arg),
}));
function fn_4c37cb8a({ close: arg }) {
  const [local, local_2] = imported_9(false);
  return imported_8(imported_30, {
    title: "Финальный холст PixelBattle",
    showHeader: false,
    onClose: arg,
    size: "wide",
    children: [
      imported_8("div", {
        className: local_fe020361.canvasTools,
        children: [
          imported_8("strong", {
            children: "PixelBattle",
          }),
          imported_8(imported_28, {
            variant: "secondary",
            size: "sm",
            "aria-pressed": local,
            onClick: () => local_2(!local),
            children: local ? "Уменьшить" : "Увеличить",
          }),
          imported_8(imported_28, {
            variant: "ghost",
            iconOnly: true,
            size: "sm",
            "aria-label": "Закрыть холст",
            onClick: arg,
            children: imported_8(imported_29, {
              size: 16,
            }),
          }),
        ],
      }),
      imported_8("div", {
        className: local_fe020361.canvasViewport,
        "data-zoom": local,
        tabIndex: 0,
        children: imported_8("img", {
          src: local_9573f22a,
          width: "1024",
          height: "1024",
          alt: "Финальный холст PixelBattle целиком",
        }),
      }),
    ],
  });
}
function fn_465ddf64() {
  const local = fn_0e1df71c();
  return () =>
    local((arg) =>
      imported_8(fn_4c37cb8a, {
        close: arg,
      }),
    );
}
function fn_f378a83b({ book: arg, date: arg_2, url: arg_3, animate: arg_4 }) {
  const local = fn_3f5c7448(19713820, arg_4, 1900, 700);
  const [local_2, local_3] = imported_9(false);
  const local_4 = fn_465ddf64();
  const [local_5, local_6] = imported_9(arg.ink);
  const [local_7, local_8] = imported_9({
    x: 14,
    y: 6,
  });
  const [local_9, local_10] = imported_9(0);
  const local_11 = imported_2(null);
  const local_12 = imported_2(null);
  const local_13 = imported_2(null);
  const local_14 = imported_2(false);
  imported_4(() => {
    const local = local_11.current?.getContext("2d");
    if (local) {
      local.clearRect(0, 0, local_f06debfc, local_f06debfc_2);
      for (const [local, local_2] of arg.pixels) {
        local.fillStyle = local_2;
        local.fillRect(
          local % local_f06debfc,
          Math.floor(local / local_f06debfc),
          1,
          1,
        );
      }
    }
  }, [local_9, arg]);
  imported_10(() => {
    if (local_14.current !== local_2) {
      local_14.current = local_2;
      arg_4 &&
        local_12.current?.animate(
          local_2 ? local_19904179 : [...local_19904179].reverse(),
          {
            duration: 1100,
            easing: "cubic-bezier(.45,0,.2,1)",
          },
        );
    }
  }, [local_2, arg_4]);
  const local_15 = (arg, arg_2) => {
    local_8({
      x: arg,
      y: arg_2,
    });
    arg.pixels.set(arg_2 * local_f06debfc + arg, local_070c9deb[local_5]);
    local_10((arg) => arg + 1);
  };
  const local_16 = () => {
    local_3(true);
    local_13.current?.focus({
      preventScroll: true,
    });
  };
  return imported_8("div", {
    className: local_fe020361.battle,
    "data-event": "pixels",
    "data-editing": local_2 || undefined,
    children: [
      imported_8("header", {
        className: local_fe020361.head,
        children: [
          imported_8("h3", {
            children: imported_8(fn_3181c2ad, {
              text: "PixelBattle",
            }),
          }),
          imported_8("strong", {
            className: local_fe020361.figure,
            ref: local,
          }),
          imported_8("p", {
            children: "пикселей поставили за неделю",
          }),
          imported_8(fn_002152a6, {
            postUrl: arg_3,
            children: arg_2,
          }),
        ],
      }),
      imported_8("div", {
        className: local_fe020361.stage,
        children: imported_8("div", {
          className: local_fe020361.frame,
          "data-interactive": true,
          children: [
            imported_8("div", {
              className: local_fe020361.zoom,
              ref: local_12,
              children: [
                imported_8("img", {
                  src: local_9573f22a,
                  width: "1024",
                  height: "1024",
                  alt: "Финальный холст PixelBattle",
                }),
                imported_8("canvas", {
                  ref: local_11,
                  width: local_f06debfc,
                  height: local_f06debfc_2,
                }),
              ],
            }),
            imported_8("div", {
              ref: local_13,
              className: local_fe020361.board,
              tabIndex: 0,
              "aria-label":
                "Выбери клетку стрелками и поставь пиксель пробелом",
              onFocus: () => local_3(true),
              onPointerDown: (arg) => {
                if (!local_2) {
                  local_3(true);
                  return;
                }
                const local = arg.currentTarget.getBoundingClientRect();
                local_15(
                  Math.max(
                    0,
                    Math.min(
                      local_f06debfc - 1,
                      Math.floor(
                        ((arg.clientX - local.left) / local.width) *
                          local_f06debfc,
                      ),
                    ),
                  ),
                  Math.max(
                    0,
                    Math.min(
                      local_f06debfc_2 - 1,
                      Math.floor(
                        ((arg.clientY - local.top) / local.height) *
                          local_f06debfc_2,
                      ),
                    ),
                  ),
                );
              },
              onKeyDown: (arg) => {
                const local = {
                  ArrowLeft: [-1, 0],
                  ArrowRight: [1, 0],
                  ArrowUp: [0, -1],
                  ArrowDown: [0, 1],
                };
                if (local[arg.key]) {
                  arg.stopPropagation();
                  arg.preventDefault();
                  const [local, local_2] = local[arg.key];
                  local_8({
                    x: Math.min(
                      local_f06debfc - 1,
                      Math.max(0, local_7.x + local),
                    ),
                    y: Math.min(
                      local_f06debfc_2 - 1,
                      Math.max(0, local_7.y + local_2),
                    ),
                  });
                }
                if (arg.key === "./recap-story.js" || arg.key === "Enter") {
                  arg.preventDefault();
                  local_15(local_7.x, local_7.y);
                }
              },
              children: imported_8("i", {
                style: {
                  left: `${(local_7.x / local_f06debfc) * 100}%`,
                  top: `${(local_7.y / local_f06debfc_2) * 100}%`,
                },
              }),
            }),
            imported_8("button", {
              type: "button",
              className: local_fe020361.whole,
              onClick: (arg) => {
                arg.currentTarget.focus({
                  preventScroll: true,
                });
                local_4();
              },
              children: "Весь холст",
            }),
            imported_8("button", {
              type: "button",
              className: local_fe020361.mode,
              onClick: () => {
                if (local_2) {
                  return local_3(false);
                }
                return local_16();
              },
              children: local_2 ? "Отдалить" : "Поставь свой пиксель",
            }),
          ],
        }),
      }),
      imported_8("div", {
        className: local_fe020361.palette,
        "data-interactive": true,
        children: local_070c9deb.map((arg, arg_2) =>
          imported_8(
            "button",
            {
              type: "button",
              style: {
                "--swatch": arg,
              },
              "aria-label": local_f9b926a6[arg_2],
              "aria-pressed": local_5 === arg_2,
              onClick: () => {
                arg.ink = arg_2;
                local_6(arg_2);
                local_16();
              },
            },
            arg,
          ),
        ),
      }),
    ],
  });
}
const local_10cd027f = [
  {
    text: "Какой русскоязычный YouTube-канал из перечисленных первым достиг отметки в 1 000 000 подписчиков?",
    options: ["This is Хорошо", "+100500", "Kate Clapp", "AdamThomasMoran"],
    correct: 1,
  },
  {
    text: "Какой повар принимал участие в видеороликах на канале Exile?",
    options: [
      "Евгений Викентьев",
      "Константин Ивлев",
      "Oblomoff",
      "Гордон Рамзи",
    ],
    correct: 0,
  },
  {
    text: "Какие из перечисленных сервисов входят в экосистему YouTube?",
    options: [
      "YouTube Kids, YouTube Music, YouTube Premium, YouTube Studio",
      "YouTube Kids, YouTube Studio, YouTube Music, ContentID",
      "YouTube Kids, YouTube Music, YouTube Premium, YouTube TV",
      "YouTube Premium, YouTube Kids, YouTube Music",
    ],
    correct: 2,
  },
  {
    text: 'Кто из перечисленных блогеров-реакционеров участвовал в телешоу "Мужское / Женское"?',
    options: ["Приятный Ильдар", "Юлик", "Кузьма", "Юрий Хованский"],
    correct: 0,
  },
  {
    text: `Под какими видеороликами YouTube автоматически ограничивает или отключает комментарии?
(Вопрос от: MiSTiK31)`,
    options: [
      "Под видео с возрастным ограничением 18+",
      "Под видео с Copyright Claim",
      "Под видео, в названии которых есть запрещённые слова",
      "Под видео, отмеченные как предназначенные для детей",
    ],
    correct: 3,
  },
  {
    text: "На какой из перечисленных фильмов блогер BadComedian НЕ выпускал обзор?",
    options: [
      "Движение вверх",
      "Горько!",
      "Голодные игры",
      "Наша Russia: Яйца судьбы",
    ],
    correct: 3,
  },
  {
    text: "Что произойдёт при зажатии клавиши пробел во время просмотра видеоролика на YouTube?",
    correct: 0,
    options: [
      "Видео ускорится до 2x",
      "Видео будет постоянно ставиться на паузу и снова запускаться",
      "Откроется полноэкранный режим",
      "Видео перемотается на 10 секунд вперёд",
    ],
  },
  {
    text: 'Выберите правильный перевод выражения "КВАЧЕ КВАЛЬКОНЕ".',
    options: [
      "Здесь кто-то есть?",
      "Здесь кто-то есть.",
      "Там кто-то есть?",
      "Здесь никого нет.",
    ],
    correct: 0,
  },
  {
    text: "Какой ролик в русскоязычном сегменте YouTube первым набрал 1 миллиард просмотров?",
    options: [
      "Miyagi & Эндшпиль feat. Рем Дигга, I Got Love",
      "Little Big, SKIBIDI",
      "Маша и Медведь, Маша плюс каша",
      "Грибы, Тает Лед",
    ],
    correct: 2,
  },
  {
    text: 'Кто стал первым участником шоу "50 хейтеров" на канале Егорик?',
    options: ["Егорик", "Амина Tenderlybae", "Даша Дошик", "Бустер"],
    correct: 0,
  },
  {
    text: "В каком году YouTube убрал публичное отображение количества дизлайков?",
    options: ["2019", "2021", "2020", "2022"],
    correct: 1,
  },
  {
    text: "Прохождение какой игры было в самом первом видео на канале Дмитрия Куплинова?",
    options: ["Postal 2", "Far Cry 3", "Amnesia: The Dark Descent", "Penumbra"],
    correct: 0,
  },
  {
    text: "Какое шоу, начавшееся на YouTube, НЕ выходило на телевидении?",
    options: [
      "+100500 (Максим Голополосов)",
      "Прятки (Exile)",
      "Ghostbuster (Дима Масленников)",
      "This is Хорошо (Стас Давыдов)",
      "Реутов ТВ (Сергей Мезенцев, Владимир Маркони)",
    ],
    correct: 1,
  },
  {
    text: "Какую необычную награду, помимо стандартных кнопок за количество подписчиков, YouTube однажды вручил за активность под видео?",
    options: [
      "За комментарий, набравший больше всего ответов",
      "Чёрная кнопка YouTube",
      "За рекордное удержание на видеоролике",
      "За самый вирусный ролик года",
      "За самый залайканный комментарий",
    ],
    correct: 4,
  },
  {
    text: 'Какой пародии на клип "Тает лёд" группы "Грибы" НЕ существовало?',
    options: [
      "Влад А4, Между нами тает срок",
      "МС Ботаник, МАМКИ ДОМА НЕТ",
      "Поззи, Между нами тает Блок (Майнкрафт пародия)",
      "МС Хованский & Соболев, Пиво пьёт",
      "Тает Лёд (ПАРОДИЯ) Школа №7 г. Владивосток",
    ],
    correct: 2,
  },
  {
    text: "Кто написал музыку для альбома Влада Бумаги (А4)?",
    options: ["Slava Marlow", "MORGENSHTERN*", "Мукка", "Егор Крид"],
    correct: 0,
  },
  {
    text: "В каком году TheBrainDit впервые показал своё лицо?",
    options: ["2017", "2018", "2019", "2020"],
    correct: 1,
  },
  {
    text: "До какого года на YouTube использовалась система оценки видео по пятизвёздочной шкале?",
    options: ["2005", "2007", "2009", "2011", "Такой системы не было"],
    correct: 2,
  },
  {
    text: `В какой день на YouTube было опубликовано самое первое видео?
(Вопрос от: MiSTiK31)`,
    options: [
      "14 февраля 2005",
      "23 апреля 2005",
      "1 мая 2005",
      "15 декабря 2005",
    ],
    correct: 1,
  },
  {
    text: `Как расшифровывается аббревиатура RYTP?
(Вопрос от: Сыендук)`,
    options: [
      "Reliable YouTube Partner",
      "Radical YouTube Party",
      "Random YouTube Page",
      "Russian YouTube Poop",
    ],
    correct: 3,
  },
];
const local_f728cbae = "../assets/exam-c1-coo-ukf.webp";
const local_c76dbb55 = "yr26_cKV1n6jg";
const local_234cb0f9 = "yr26_pZzUnqNd";
const local_12156fef = "yr26_ntg9LgYH";
const local_f7384a81 = "yr26_W2qt8o-g";
const local_960709d8_2 = {
  desk: local_c76dbb55,
  sheet: local_234cb0f9,
  answers: local_12156fef,
  mark: local_f7384a81,
};
function fn_f6e2afe0({ book: arg, date: arg_2, url: arg_3, animate: arg_4 }) {
  const [local] = imported_9(() => imported_13(arg, local_10cd027f.length));
  const [local_2, local_3] = imported_9(arg.quiz.index);
  const [local_4, local_5] = imported_9(arg.quiz.answers[local_2]);
  const local_6 = fn_3f5c7448(65155, arg_4, 1450, 1000);
  const local_7 = imported_2(null);
  const local_8 = imported_2(null);
  const local_9 = local_10cd027f[local[local_2]];
  const local_10 = local_2 === local.length - 1;
  const local_11 = arg.quiz.answers.filter(
    (arg, arg_2) => arg === local_10cd027f[local[arg_2]].correct,
  ).length;
  const local_12 =
    local_11 >= 18 ? 5 : local_11 >= 14 ? 4 : local_11 >= 10 ? 3 : 2;
  function fn(arg) {
    imported_12(arg, local_2, arg);
    local_5(arg);
    requestAnimationFrame(() =>
      local_7.current?.focus({
        preventScroll: true,
      }),
    );
  }
  function fn_2() {
    imported_11(arg, local_2 + 1);
    local_3(local_2 + 1);
    local_5(undefined);
    requestAnimationFrame(() =>
      local_8.current?.focus({
        preventScroll: true,
      }),
    );
  }
  return imported_8("div", {
    className: local_960709d8_2.desk,
    "data-event": "exam",
    children: [
      imported_8("header", {
        children: [
          imported_8("p", {
            children: [
              imported_8("b", {
                children: arg_2,
              }),
              "./recap-story.js",
              imported_8(fn_3181c2ad, {
                text: "на экзамене по YouTube сдали",
              }),
              "./recap-story.js",
              imported_8("strong", {
                ref: local_6,
              }),
              " работ",
            ],
          }),
          imported_8(fn_002152a6, {
            postUrl: arg_3,
            children: null,
          }),
        ],
      }),
      imported_8(
        "div",
        {
          className: local_960709d8_2.sheet,
          "data-interactive": true,
          style: {
            "--delay": local_2 ? "0s" : ".96s",
          },
          children: [
            imported_8("header", {
              children: [
                imported_8("h3", {
                  children: [
                    imported_8("img", {
                      src: local_f728cbae,
                      alt: "",
                    }),
                    "ЕПЭПЮ",
                  ],
                }),
                imported_8("div", {
                  className: local_960709d8_2.mark,
                  "aria-live": "polite",
                  children:
                    local_4 === undefined
                      ? imported_8("span", {
                          children: [
                            "Билет № ",
                            local_2 + 1,
                            " из ",
                            local.length,
                          ],
                        })
                      : imported_8(imported_7, {
                          children: [
                            imported_8("em", {
                              children:
                                local_4 === local_9.correct ? "Верно!" : "Мимо",
                            }),
                            local_10
                              ? imported_8("strong", {
                                  children: [
                                    "Оценка ",
                                    local_12,
                                    ", ",
                                    local_11,
                                    " из ",
                                    local.length,
                                  ],
                                })
                              : imported_8("button", {
                                  type: "button",
                                  ref: local_7,
                                  onClick: fn_2,
                                  "aria-label": "Следующий билет",
                                  children: "Дальше",
                                }),
                          ],
                        }),
                }),
              ],
            }),
            imported_8("p", {
              children: local_9.text,
            }),
            imported_8("div", {
              className: local_960709d8_2.answers,
              children: local_9.options.map((arg, arg_2) =>
                imported_8(
                  "button",
                  {
                    type: "button",
                    ref: arg_2 === 0 ? local_8 : undefined,
                    "data-result":
                      local_4 === undefined
                        ? ""
                        : arg_2 === local_9.correct
                          ? "right"
                          : arg_2 === local_4
                            ? "wrong"
                            : "",
                    "aria-pressed": local_4 === arg_2,
                    disabled: local_4 !== undefined,
                    onClick: () => fn(arg_2),
                    children: [
                      imported_8("i", {
                        "aria-hidden": "true",
                      }),
                      imported_8("span", {
                        children: arg,
                      }),
                      local_4 !== undefined &&
                        arg_2 === local_9.correct &&
                        imported_8("svg", {
                          viewBox: "0 0 26 22",
                          "aria-hidden": "true",
                          children: imported_8("path", {
                            pathLength: "1",
                            d: "M2 10Q7 13 10 20Q18 4 24 2",
                          }),
                        }),
                    ],
                  },
                  arg,
                ),
              ),
            }),
          ],
        },
        local_2,
      ),
    ],
  });
}
const local_7d0b01e7 = [
  "В январе у тебя появится новая традиция. Пока что начни с выходного",
  "Скоро в ленте попадётся человек с точно таким же чувством юмора",
  'Кто-то напишет тебе "я тоже" и у вас накопится тысяча своих шуток',
  "Фотография, которую ты собирался удалить, станет твоей любимой",
  "Жди хорошую новость в самый обычный вторник",
  "В этом году ты наконец встретишься с кем-то из интернета",
  "Ты всё-таки попробуешь то, что давно откладывал. Получится со второго раза",
  "В 2027 у тебя появится повод купить торт без повода",
  "Летом ты будешь вспоминать этот декабрь с улыбкой",
  "Знакомое имя вдруг всплывёт в уведомлениях. Ты обрадуешься",
  "Первый блин получится. Второй придётся отдать коту",
  "В этом году ты ляжешь спать пораньше. Один раз точно",
  "Плейлист пополнится песней, которую ты раньше пропускал",
  "Ты найдёшь деньги в кармане весенней куртки. Положи их туда сейчас",
  "Случайная прогулка растянется до утра. Заряди телефон",
  "Кто-то прибережёт для тебя последнюю мандаринку",
  "У тебя получится фотография на аватарку с первой попытки",
  "Самая хорошая идея придёт в душе. В этот раз ты её запомнишь",
  "В январе ты перестанешь путать год в датах. Ладно, в феврале",
  "В 2027 у тебя появится новое любимое место. Дорогу туда покажет друг",
  "Ты вовремя вспомнишь пароль. Удивятся все, включая тебя",
  "Встретишь собаку, которая очень тебе обрадуется",
  "В этом году кто-то испечёт тебе настоящее печенье",
  "У тебя есть ровно год, чтобы найти вторую половинку. Печенья, конечно",
];
const local_c3f11009 = [
  'Однажды ты нажмёшь "Опубликовать" до того, как передумаешь. И правильно сделаешь',
  "Пост из одной строчки обгонит тот, который ты писал весь вечер",
  "Кто-то пришлёт тебе твой же мем. Сделай вид, что видишь его впервые",
  "Первый пост после каникул ты напишешь прямо в очереди за кофе",
  "Старый черновик наконец попадёт в ленту. Пора",
];
const local_b7f19f61 = [
  "Под одним постом ты найдёшь собеседника на весь год",
  "Твой комментарий соберёт больше лайков, чем сам пост. Автор тоже лайкнет",
  "Одна короткая шутка под постом перерастёт в очень длинную переписку",
  "В 2027 у тебя появится человек, которому можно скидывать вообще всё",
];
function fn_77b58062(arg, arg_2) {
  const local = local_7d0b01e7.concat(
    arg.posts > 0 ? local_c3f11009 : [],
    arg.comments > 0 ? local_b7f19f61 : [],
  );
  const local_2 =
    (arg_2 ^
      Math.imul(arg.posts + 17, 31337) ^
      Math.imul(arg.likesGiven + 1, 7723) ^
      arg.comments) >>>
    0;
  return local[local_2 % local.length];
}
const local_751bf55c = [
  {
    key: "posts",
    label: "Публикации",
    short: "Посты",
  },
  {
    key: "comments",
    label: "Комментарии",
    short: "Комментарии",
  },
  {
    key: "likesGiven",
    label: "Поставленные лайки",
    short: "Лайки от тебя",
  },
];
function fn_41aa17dc(arg) {
  if (
    typeof arg === "number" &&
    Number.isInteger(arg) &&
    arg >= 1 &&
    arg <= 100
  ) {
    return arg;
  }
  return null;
}
const local_0086c774 = (arg, arg_2) =>
  `${local_fde36742.format(arg)} ${fn_78050863(arg, arg_2)}`;
function fn_88533eac(arg) {
  const local = {
    posts: ["пост", "поста", "постов"],
    comments: ["комментарий", "комментария", "комментариев"],
    likesGiven: ["лайк", "лайка", "лайков"],
  };
  return local_751bf55c.map(({ key: arg, label: arg_2, short: arg_3 }) => {
    const local = arg[arg];
    const local_2 = arg.community?.[arg];
    const local_3 = local > 0 ? fn_41aa17dc(local_2) : null;
    const local_4 = local_0086c774(local, [...local[arg]]);
    return {
      key: arg,
      label: arg === "likesGiven" ? "Лайки от тебя" : arg_2,
      short: arg_3,
      value: local_4,
      badge: local_3 === null ? null : `Топ ${local_3}%`,
    };
  });
}
function fn_071a1242(arg) {
  const local = local_0086c774(arg.posts, ["пост", "поста", "постов"]);
  const local_2 = local_0086c774(arg.comments, [
    "комментарий",
    "комментария",
    "комментариев",
  ]);
  const local_3 = local_0086c774(arg.likesGiven, ["лайк", "лайка", "лайков"]);
  const local_4 = arg.streak?.days ?? 0;
  const local_5 = arg.topPost?.likes ?? 0;
  const local_6 = local_0086c774(local_5, ["лайк", "лайка", "лайков"]);
  const local_7 = local_0086c774(arg.likesReceived, [
    "лайк",
    "лайка",
    "лайков",
  ]);
  const local_8 = local_0086c774(arg.reposts, ["раз", "раза", "раз"]);
  const local_9 = `${local_0086c774(local_4, ["день", "дня", "дней"])} подряд ты что-то публиковал, комментировал или ставил лайки`;
  if (local_4 >= 100) {
    return {
      name: "Прописка в ИТД",
      detail: local_9,
    };
  }
  if (local_5 >= 1000) {
    return {
      name: "Местная знаменитость",
      detail: `Один твой пост собрал ${local_6}`,
    };
  }
  if (local_4 >= 30) {
    return {
      name: "Без выходных",
      detail: local_9,
    };
  }
  if (arg.posts === 1 && local_5 >= 10) {
    return {
      name: "Один пост, и тот хит",
      detail: `Твой единственный пост за год собрал ${local_6}`,
    };
  }
  if (local_5 >= 100 && local_5 * 2 > arg.likesReceived) {
    return {
      name: "Вот это залетело",
      detail: `Один пост собрал ${local_6}. Это больше половины всех лайков на твоих постах`,
    };
  }
  if (arg.posts >= 10 && arg.likesReceived >= 1000) {
    return {
      name: "Любимчик ленты",
      detail: `За год твои публикации собрали ${local_7}`,
    };
  }
  if (arg.comments >= 100 && !arg.posts) {
    return {
      name: "Я только в комменты",
      detail: `За год от тебя ${local_2} и ни одного поста`,
    };
  }
  if (arg.comments >= 365 && arg.comments > 5 * arg.posts) {
    return {
      name: "Есть что добавить",
      detail: `Ты оставил ${local_2} за год`,
    };
  }
  if (arg.posts >= 365) {
    return {
      name: "Своя редакция",
      detail: `За год ты выпустил ${local}`,
    };
  }
  if (arg.posts >= 100 && arg.posts > arg.comments) {
    return {
      name: "Пост за постом",
      detail: `За год ты написал ${local}`,
    };
  }
  const local_10 = arg.memeReposts ?? 0;
  if (
    local_10 >= 3 &&
    local_10 <= arg.reposts &&
    local_10 >= Math.ceil(arg.reposts / 2)
  ) {
    return {
      name: "Охотник за мемами",
      detail: `Из ${local_fde36742.format(arg.reposts)} репостов ${local_fde36742.format(local_10)} были с тегом #мем или #мемы`,
    };
  }
  if (arg.reposts >= 50 && arg.reposts > arg.posts * 2) {
    return {
      name: "Смотри, что нашёл",
      detail: `Ты поделился постами ${local_8}`,
    };
  }
  if (
    arg.likesGiven >= 1000 &&
    arg.likesGiven > 5 * (arg.posts + arg.comments)
  ) {
    return {
      name: "Сердечек не жалко",
      detail: `За год ты поставил ${local_3}`,
    };
  }
  if (local_4 >= 7) {
    return {
      name: "Всегда на связи",
      detail: local_9,
    };
  }
  if (arg.posts === 1 && !arg.reposts && !arg.comments) {
    return {
      name: "Проба пера",
      detail: "За год ты написал один пост",
    };
  }
  if (!arg.posts && !arg.reposts && !arg.comments && arg.likesGiven > 0) {
    return {
      name: "Молча лайкнул",
      detail: `Без постов и комментариев, зато от тебя ${local_3}`,
    };
  }
  const local_11 = arg.commentsReceived ?? 0;
  if (
    arg.posts > 0 &&
    local_11 >= 10 &&
    local_11 >= 2 * arg.posts &&
    local_11 >= arg.comments
  ) {
    return {
      name: "Генератор обсуждений",
      detail: `Под твоими публикациями ${local_0086c774(local_11, ["комментарий", "комментария", "комментариев"])}`,
    };
  }
  if (arg.posts >= 3 && arg.comments >= 5 && arg.likesGiven >= 10) {
    return {
      name: "Душа сообщества",
      detail: `За год от тебя ${local}, ${local_2} и ${local_3}`,
    };
  }
  if (arg.comments > 0 && arg.comments >= arg.posts) {
    return {
      name: "Главный собеседник",
      detail: `За год от тебя ${local_2}`,
    };
  }
  if (arg.posts > 0) {
    return {
      name: "Автор года",
      detail: `Ты опубликовал ${local}`,
    };
  }
  if (arg.reposts > 0 && arg.reposts >= arg.likesGiven) {
    return {
      name: "Находка для ленты",
      detail: `Ты поделился постами ${local_0086c774(arg.reposts, ["раз", "раза", "раз"])}`,
    };
  }
  if (arg.likesGiven > 0) {
    return {
      name: "Щедрый на лайки",
      detail: `Ты поставил ${local_3}`,
    };
  }
  return {
    name: "Тихий наблюдатель",
    detail: "За год ни одного поста, комментария, репоста или лайка",
  };
}
const local_f204ae99 = {
  apps: "ИТД в телефоне",
  race: "Гонка кланов",
  museum: "Музей года",
  crowd: "Твой круг",
  ascent: "Год в ленте",
  words: "Твои слова",
  cookie: "Что там в 2027?",
  gift: "Подарок от ИТД",
};
const local_1a60bae1 = (arg, arg_2) => {
  if (arg_2) {
    return [
      {
        kind: arg,
        label: local_f204ae99[arg],
        stamp: "ИТД 1 год",
      },
    ];
  }
  return [];
};
const local_2293605f = (arg) => local_fde36742.format(arg);
const local_6fd692fd = (arg) => Number.isSafeInteger(arg) && Number(arg) > 0;
const local_05ada11f = new Intl.DateTimeFormat("ru-RU", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Moscow",
});
const local_72151d15_2 = (arg) => local_05ada11f.format(new Date(arg));
const local_56d1ad91 = [
  {
    mark: 0.85,
    college: "Гарвард",
    specialty: "Кафедра мемов",
    note: "Объясняет так, что даже я записываю.",
  },
  {
    mark: 0.6,
    college: "ИТМО",
    specialty: "Алгоритмы ленты",
    note: "Починил проектор. Теперь у нас есть кино по пятницам.",
  },
  {
    mark: 0,
    college: "Хогвартс",
    specialty: "Магия монтажа",
    note: "Умеет рассмешить весь класс. Меня тоже.",
  },
];
function fn_9f09248b(arg, arg_2) {
  const local = arg / arg_2;
  return {
    ...local_56d1ad91.find((arg) => local >= arg.mark),
    average: Math.round(local * 50) / 10,
  };
}
const local_f090a36f = fn_77b58062;
function fn_5a30e11d(arg) {
  let local = 2166136261;
  for (const local of arg) {
    local = Math.imul(local ^ local.codePointAt(0), 16777619);
  }
  return local >>> 0;
}
const local_f06debfc_3 = 79700000;
function fn_361733bf(arg, arg_2) {
  return [
    ...local_1a60bae1("museum", arg_2.gallery?.length || arg_2.picks?.length),
    ...local_1a60bae1(
      "crowd",
      arg_2.favorites?.length ||
        (arg_2.nowkie && arg_2.nowkie.likes + arg_2.nowkie.reposts > 0) ||
        arg_2.ranks ||
        arg_2.missedClan ||
        fn_88533eac(arg).some((arg) => arg.badge),
    ),
    ...local_1a60bae1(
      "ascent",
      local_6fd692fd(arg_2.swipes) || local_6fd692fd(arg_2.activeMinutes),
    ),
    ...local_1a60bae1(
      "words",
      arg_2.tags?.length ||
        local_6fd692fd(arg_2.characters) ||
        arg_2.words?.length ||
        (arg_2.languages?.length ?? 0) > 1,
    ),
    ...local_1a60bae1("cookie", true),
  ];
}
const local_655208b0 = "yr26_GvvDfD3M";
const local_034ded64 = "yr26_-39RvCqB";
const local_0ece90ce = "yr26_udyJBiBK";
const local_76046b4a = "yr26_-sfptAIw";
const local_8067c270 = "yr26_jWfvPedQ";
const local_389871fe = "yr26_VQG-OqJm";
const local_754eb128 = {
  page: local_655208b0,
  cta: local_034ded64,
  tabs: local_0ece90ce,
  browse: local_76046b4a,
  huge: local_8067c270,
  link: local_389871fe,
};
function fn_05ef3709({
  title: arg,
  sub: arg_2,
  children: arg_3,
  center: arg_4 = true,
}) {
  return imported_8("section", {
    className: local_754eb128.page,
    "data-center": arg_4,
    children: [
      imported_8("header", {
        "data-story-heading": true,
        children: [
          imported_8("h3", {
            children: imported_8(fn_3181c2ad, {
              text: arg,
            }),
          }),
          arg_2 &&
            imported_8("p", {
              children: imported_8(fn_3181c2ad, {
                text: arg_2,
              }),
            }),
        ],
      }),
      arg_3,
    ],
  });
}
function fn_7f453fc8({ values: arg, value: arg_2, select: arg_3 }) {
  return imported_8("div", {
    className: local_754eb128.tabs,
    role: "group",
    "data-switch": true,
    style: {
      "--n": arg.length,
    },
    children: arg.map((arg, arg_2) =>
      imported_8(
        "button",
        {
          type: "button",
          "aria-pressed": arg_2 === arg_2,
          onClick: () => arg_3(arg_2),
          children: imported_8("span", {
            children: [
              arg,
              imported_8("svg", {
                viewBox: "0 0 100 12",
                preserveAspectRatio: "none",
                "aria-hidden": "true",
                children: imported_8("path", {
                  d: "M3 8.6C27 4.8 58 3.4 97 4.6C71 6 45 7.6 21 10.6",
                }),
              }),
            ],
          }),
        },
        arg,
      ),
    ),
  });
}
function fn_4766b3a5({ pos: arg, total: arg_2, select: arg_3, label: arg_4 }) {
  return imported_8("div", {
    className: local_754eb128.browse,
    children: [
      imported_8("button", {
        type: "button",
        "aria-label": "Предыдущее",
        onClick: () => arg_3((arg + arg_2 - 1) % arg_2),
        children: "‹",
      }),
      imported_8("b", {
        "aria-live": "polite",
        children: arg_4,
      }),
      imported_8("button", {
        type: "button",
        "aria-label": "Следующее",
        onClick: () => arg_3((arg + 1) % arg_2),
        children: "›",
      }),
    ],
  });
}
function fn_1b334e98({ x: arg, y: arg_2, r: arg_3 = 5 }) {
  return imported_8("path", {
    transform: `translate(${arg} ${arg_2}) scale(${arg_3 / 10})`,
    fill: "currentColor",
    d: "M0-10Q1-1 10 0Q1 1 0 10Q-1 1-10 0Q-1-1 0-10",
  });
}
function fn_26f71911({
  text: arg,
  label: arg_2,
  share: arg_3,
  subtitle: arg_4 = "ИТД 1 год",
}) {
  const [local, local_2] = imported_9(false);
  const [local_3, local_4] = imported_9(false);
  async function fn(arg) {
    const local = arg.currentTarget;
    local_4(true);
    try {
      await document.fonts.ready;
      const local = document.createElement("canvas");
      local.width = 1080;
      local.height = 1080;
      const local_2 = local.getContext("2d");
      const local_3 = local_2.createLinearGradient(0, 0, 1080, 1080);
      local_3.addColorStop(0, "#100a2d");
      local_3.addColorStop(0.65, "#48309c");
      local_3.addColorStop(1, "#1c87e1");
      local_2.fillStyle = local_3;
      local_2.fillRect(0, 0, 1080, 1080);
      for (let local = 0; local < 140; local++) {
        const local = (local * 157) % 1080;
        const local_2 = (local * local * 7) % 1080;
        local_2.fillStyle = local % 4 ? "#d5e9ff70" : "#fff1aa";
        local_2.fillRect(local, local_2, (local % 5) + 2, (local % 5) + 2);
      }
      local_2.textAlign = "center";
      local_2.fillStyle = "#ffda86";
      local_2.font = "700 44px Arial";
      local_2.fillText(arg_4, 540, 154, 944);
      let local_4 = [];
      let local_5 = 92;
      for (; local_5 > 28; local_5 -= 2) {
        local_4 = [""];
        local_2.font = `bold ${local_5}px Arial`;
        for (const local of arg.trim().split(/\s+/)) {
          const local = `${local_4.at(-1)} ${local}`.trim();
          if (local_2.measureText(local).width > 926 && local_4.at(-1)) {
            local_4.push(local);
          } else {
            local_4[local_4.length - 1] = local;
          }
        }
        if (
          local_4.length * local_5 * 1.12 < 555 &&
          local_4.every((arg) => local_2.measureText(arg).width <= 926)
        ) {
          break;
        }
      }
      local_2.fillStyle = "white";
      local_4.forEach((arg, arg_2) =>
        local_2.fillText(
          arg,
          540,
          555 + (arg_2 - (local_4.length - 1) * 0.5) * local_5 * 1.12,
          926,
        ),
      );
      local_2.font = "bold 40px Arial";
      local_2.fillText("ИТД   1 год", 540, 963);
      const local_6 = await new Promise((arg) =>
        local.toBlob(arg, "image/png"),
      );
      if (!local_6) {
        throw Error();
      }
      if (local.isConnected) {
        arg_3(
          new File([local_6], "itd-postcard.png", {
            type: "image/png",
          }),
        );
      }
    } catch {
      local_2(true);
    } finally {
      local_4(false);
    }
  }
  return imported_8(imported_7, {
    children: [
      imported_8("button", {
        className: local_754eb128.cta,
        type: "button",
        onClick: fn,
        disabled: !arg.trim() || local_3,
        children: arg_2,
      }),
      local &&
        imported_8("small", {
          role: "alert",
          children: "Не получилось собрать картинку",
        }),
    ],
  });
}
function fn_73065a77(arg, arg_2, arg_3, arg_4, arg_5 = 0, arg_6 = 30) {
  const local = imported_2(0);
  const local_2 = imported_2(arg_4);
  imported_4(() => {
    local_2.current = arg_4;
  });
  imported_4(() => {
    local.current = 0;
  }, [arg_5]);
  imported_4(() => {
    if (arg_3) {
      local_2.current(arg);
      return;
    }
    local_2.current(local.current);
    if (arg_2 || local.current >= arg) {
      return;
    }
    const local = local.current;
    const local_2 = performance.now();
    let local_3 = 0;
    let local_4 = -100;
    function fn(arg) {
      const local = Math.min(arg, local + Math.max(0, arg - local_2));
      if (local - local_4 >= arg_6 || local === arg) {
        local.current = local_4 = local;
        local_2.current(local);
      }
      if (local < arg) {
        local_3 = requestAnimationFrame(fn);
      }
    }
    local_3 = requestAnimationFrame(fn);
    return () => cancelAnimationFrame(local_3);
  }, [arg, arg_2, arg_3, arg_5, arg_6]);
}
const local_54007633 = (arg, arg_2, arg_3) =>
  Math.max(0, Math.min(1, (arg - arg_2) / (arg_3 - arg_2)));
function fn_dfc3d5d9(arg) {
  return arg * arg * (3 - 2 * arg);
}
const local_2c787c8a = "yr26_RXqEVrJJ";
const local_a4bb08ea = "yr26_X3b-OJLA";
const local_5d8be65c = "yr26_okiWEEdD";
const local_87c28b50 = "yr26_TVdaJqKC";
const local_12d2f360 = "yr26_7AJ4tr8d";
const local_ffd3064e = "yr26_nj66BoiX";
const local_b63c4787 = "yr26_fdxXRoVP";
const local_3aeea818 = "yr26_XPjW6ETM";
const local_416c16b5 = "yr26_4EgfeKUy";
const local_f52d15b7 = "yr26_v5YjkWT0";
const local_1a084e10 = "yr26_ZGPoOU7q";
const local_c4c514d2 = "yr26_AwiwPJxG";
const local_b09702d1 = "yr26_n8SbF1Xo";
const local_9d52c0a9 = "yr26_MJ-uAVHL";
const local_5148dbc4 = "yr26_F58B-BJ6";
const local_77d4941b = {
  board: local_2c787c8a,
  score: local_a4bb08ea,
  average: local_5d8be65c,
  note: local_87c28b50,
  bar: local_12d2f360,
  places: local_ffd3064e,
  pass: local_b63c4787,
  tally: local_3aeea818,
  posts: local_416c16b5,
  post: local_f52d15b7,
  line: local_1a084e10,
  typo: local_c4c514d2,
  hand: local_b09702d1,
  choices: local_9d52c0a9,
  fixed: local_5148dbc4,
};
const local_f06debfc_4 = 650;
const local_f06debfc_5 = 1800;
function fn_2007514b({ d: arg, paused: arg_2, reduced: arg_3 }) {
  const { score: local, max: local_2 } = arg.exam;
  const local_3 = local / local_2;
  const local_4 = fn_9f09248b(local, local_2);
  const local_5 = imported_2(null);
  const local_6 = imported_2(null);
  fn_73065a77(
    local_f06debfc_4 + local_f06debfc_5 + 300,
    arg_2,
    arg_3,
    (arg) => {
      const local = local_5.current;
      if (!local) {
        return;
      }
      const local_2 =
        1 -
        (1 -
          local_54007633(
            arg,
            local_f06debfc_4,
            local_f06debfc_4 + local_f06debfc_5,
          )) **
          2;
      local.style.setProperty("--fill", String(local_2 * local_3));
      local_6.current.replaceChildren(String(Math.round(local_2 * local)));
      local.querySelectorAll("[data-mark]").forEach((arg) => {
        arg.setAttribute(
          "data-open",
          String(
            arg > local_f06debfc_4 &&
              local_2 * local_3 >= Number(arg.dataset.mark),
          ),
        );
      });
      local.setAttribute(
        "data-done",
        String(arg >= local_f06debfc_4 + local_f06debfc_5 + 150),
      );
    },
  );
  return imported_8(fn_05ef3709, {
    title: "Куда берут с ЕПЭПЮ?",
    children: [
      imported_8("div", {
        ref: local_5,
        className: local_77d4941b.board,
        "data-done": "false",
        children: [
          imported_8("div", {
            className: local_77d4941b.score,
            children: [
              imported_8("b", {
                ref: local_6,
                children: "0",
              }),
              imported_8("span", {
                children: ["из ", local_2],
              }),
              imported_8("div", {
                className: local_77d4941b.average,
                children: [
                  imported_8("strong", {
                    children: [
                      local_4.average.toLocaleString("ru", {
                        minimumFractionDigits: 1,
                      }),
                      " из 5",
                    ],
                  }),
                  imported_8("small", {
                    children: "Средний балл",
                  }),
                ],
              }),
            ],
          }),
          imported_8("div", {
            className: local_77d4941b.bar,
            children: [
              imported_8("i", {}),
              local_56d1ad91
                .filter((arg) => arg.mark)
                .map(({ mark: arg }) =>
                  imported_8(
                    "span",
                    {
                      style: {
                        left: `${arg * 100}%`,
                      },
                    },
                    arg,
                  ),
                ),
            ],
          }),
          imported_8("ol", {
            className: local_77d4941b.places,
            children: local_56d1ad91.map(
              ({ mark: arg, college: arg_2, specialty: arg_3 }) =>
                imported_8(
                  "li",
                  {
                    "data-mark": arg,
                    "data-open": "false",
                    "data-chosen": arg === local_4.mark || undefined,
                    children: [
                      imported_8("svg", {
                        viewBox: "0 0 24 24",
                        "aria-hidden": "true",
                        children: [
                          imported_8("circle", {
                            cx: "12",
                            cy: "12",
                            r: "10",
                          }),
                          imported_8("path", {
                            d: "M7.5 12.5l3 3 6-6.5",
                          }),
                        ],
                      }),
                      imported_8("div", {
                        children: [
                          imported_8("b", {
                            children: arg_2,
                          }),
                          imported_8("small", {
                            children: arg_3,
                          }),
                        ],
                      }),
                      imported_8("span", {
                        className: local_77d4941b.pass,
                        children: [
                          imported_8("span", {
                            children: arg
                              ? `от ${Math.ceil(arg * local_2)}`
                              : "любой балл",
                          }),
                          arg === local_4.mark &&
                            imported_8("em", {
                              children: "Зачислен",
                            }),
                        ],
                      }),
                    ],
                  },
                  arg,
                ),
            ),
          }),
        ],
      }),
      imported_8("div", {
        className: local_77d4941b.note,
        children: [
          imported_8("small", {
            children: "Классный руководитель о тебе",
          }),
          imported_8("p", {
            children: ['"', local_4.note, '"'],
          }),
        ],
      }),
    ],
  });
}
function fn_c4cf1f64({ d: arg, drafts: arg_2, name: arg_3 }) {
  const local = arg.edits.slice(0, 2);
  const [local_2, local_3] = imported_9(arg_2.corrected ?? []);
  const [local_4] = imported_9(() => new Set(local_2));
  const [local_5, local_6] = imported_9([]);
  const [local_7, local_8] = imported_9(-1);
  function fn(arg, arg_2) {
    if (arg === local[arg_2].right) {
      arg_2.corrected = local_2.concat(arg_2);
      local_8(-1);
      local_3(arg_2.corrected);
    } else {
      local_8(arg_2);
      local_6(local_5.concat(arg_2 + arg));
    }
  }
  const local_9 = arg_3 || "Ты";
  return imported_8(fn_05ef3709, {
    title: "К доске!",
    sub:
      local.length > 1
        ? "В твоих текстах нашлась пара опечаток. Как напишешь сейчас?"
        : "В твоих текстах нашлась опечатка. Как напишешь сейчас?",
    children: [
      imported_8("div", {
        className: local_77d4941b.tally,
        children: [
          imported_8("img", {
            src: imported_40,
            alt: "",
          }),
          imported_8("span", {
            children: [
              "Исправлено ",
              imported_8(
                "b",
                {
                  children: local_2.length,
                },
                local_2.length,
              ),
              " из ",
              local.length,
            ],
          }),
        ],
      }),
      imported_8("div", {
        className: local_77d4941b.posts,
        children: local.map((arg, arg_2) => {
          const local = local_2.includes(arg_2);
          return imported_8(
            "article",
            {
              className: local_77d4941b.post,
              "data-fixed": local,
              "data-still": local_4.has(arg_2) || undefined,
              children: [
                imported_8("header", {
                  children: [
                    imported_8("i", {
                      "aria-hidden": "true",
                      children: local_9[0].toUpperCase(),
                    }),
                    imported_8("b", {
                      children: local_9,
                    }),
                    imported_8("small", {
                      children: "в твоём посте",
                    }),
                  ],
                }),
                imported_8("p", {
                  className: local_77d4941b.line,
                  children: [
                    imported_8("span", {
                      className: local_77d4941b.typo,
                      children: [arg.word, imported_8("i", {})],
                    }),
                    local &&
                      imported_8("em", {
                        className: local_77d4941b.hand,
                        children: arg.right,
                      }),
                  ],
                }),
                local
                  ? imported_8("p", {
                      className: local_77d4941b.fixed,
                      children: "Красная ручка поправила",
                    })
                  : imported_8("div", {
                      className: local_77d4941b.choices,
                      children: (arg_2 % 2
                        ? [arg.right, arg.wrong]
                        : [arg.wrong, arg.right]
                      ).map((arg) => {
                        const local = local_5.includes(arg_2 + arg);
                        return imported_8(
                          "button",
                          {
                            type: "button",
                            "data-choice": true,
                            "data-wrong": local || undefined,
                            disabled: local,
                            onClick: () => fn(arg, arg_2),
                            children: arg,
                          },
                          arg,
                        );
                      }),
                    }),
              ],
            },
            arg.word,
          );
        }),
      }),
      imported_8("span", {
        role: "status",
        children:
          local_2.length === local.length
            ? "Теперь всё верно!"
            : local_7 === -1
              ? "Старые посты останутся как были"
              : "Почти! Попробуй другой вариант",
      }),
    ],
  });
}
const local_ed5c22c6 = "../assets/story-chechik-b-sv-uc1.png";
const local_8fdb5178 = "../assets/toffee-dzo-bv0gr.webp";
const local_86603274 = "../assets/chocolate-bat-dm5-mw-tfh.webp";
const local_d8ed265c = "../assets/eye-lollipop-unm-vi-tg1.webp";
const local_4f5257de = [
  local_8fdb5178,
  local_86603274,
  local_d8ed265c,
  local_ed5c22c6,
];
function fn_942b3b5b({
  total: arg,
  all: arg_2,
  paused: arg_3,
  reduced: arg_4,
  seed: arg_5,
}) {
  const local = imported_2(null);
  const [local_2, local_3] = imported_9();
  imported_10(() => {
    let local = true;
    Promise.all(
      local_4f5257de.map(async (arg) => {
        const local = new Image();
        local.src = arg;
        await local.decode();
        return local;
      }),
    )
      .then((arg) => {
        if (local) {
          local_3(arg);
        }
      })
      .catch(() => {});
    return () => {
      local = false;
    };
  }, []);
  const local_4 = imported_14(() => {
    let local = arg_5 || 151;
    const local_2 = () =>
      (local = (Math.imul(1664525, local) + 1013904223) >>> 0) / 4294967296;
    const local_3 = Math.min(arg, arg_2 ? 2500 : 1800);
    const local_4 = Math.min(72, Math.sqrt(84000 / Math.max(1, local_3)));
    const local_5 = Array.from(
      {
        length: local_3,
      },
      (arg, arg_2) => {
        const local = Math.sqrt(1 - local_2());
        const local_2 = (local_2() - 0.5) * 2 * local;
        const local_3 =
          (1 - local) * (arg_2 ? 246 : Math.min(220, Math.sqrt(local_3) * 17));
        return {
          x: 180 + local_2 * (161 - local_4 / 3),
          y: 287 - local_3 - local_4 * 0.33,
          size: local_4 * (0.81 + local_2() * 0.55),
          angle: (local_2() - 0.5) * 2.9,
          index: arg_2 % 3,
          drift: local_2() * 90 - 45,
        };
      },
    ).sort((arg, arg_2) => arg_2.y - arg.y);
    const local_6 = document.createElement("canvas");
    local_6.width = 720;
    local_6.height = 612;
    local_6.getContext("2d").scale(2, 2);
    return {
      items: local_5,
      sheet: local_6,
      landed: 0,
    };
  }, [arg, arg_2, arg_5]);
  const local_5 = arg_2 ? 10800 : 3900;
  fn_73065a77(
    local_5,
    arg_3 || !local_2,
    arg_4,
    (arg) => {
      if (!local_2 || !local.current) {
        return;
      }
      const local = local.current.getContext("2d");
      const { items: local_2, sheet: local_3 } = local_4;
      const local_4 = local_3.getContext("2d");
      local.setTransform(2, 0, 0, 2, 0, 0);
      local.clearRect(0, 0, 360, 306);
      function fn(arg, arg_2, arg_3, arg_4, arg_5, arg_6) {
        arg.save();
        arg.translate(arg_2, arg_3);
        arg.rotate(arg_5);
        const local = local_2[arg_6];
        const local_2 = arg_4 / Math.max(local.width, local.height);
        arg.scale(local_2, local_2);
        arg.drawImage(local, -local.width / 2, -local.height / 2);
        arg.restore();
      }
      const local_5 = arg_2 ? fn_dfc3d5d9(local_54007633(arg, 2480, 3640)) : 1;
      const local_6 = arg_2 ? 1 - 0.86 * local_5 : 0.36;
      const local_7 = arg_2
        ? [860, 1550, 1810, 2030].reduce(
            (arg, arg_2) =>
              arg + Math.sin(Math.PI * local_54007633(arg, arg_2, arg_2 + 225)),
            0,
          )
        : 0;
      const local_8 = 190 * local_6;
      const local_9 = (158 - 22 * local_7) * local_6;
      local.fillStyle = "#130d455e";
      local.beginPath();
      local.ellipse(180, 289, 139, 10, 0, 0, Math.PI * 2);
      local.fill();
      local.imageSmoothingEnabled = false;
      local.drawImage(
        local_2[3],
        36 * (Math.floor(arg / 195) % 8),
        510,
        36,
        30,
        180 - local_8 / 2,
        293 - local_9,
        local_8,
        local_9,
      );
      local.imageSmoothingEnabled = true;
      const local_10 = arg_2 ? Math.min(arg, 4) : 0;
      for (let local = 0; local < local_10; local++) {
        const local = [860, 1550, 1810, 2030][local];
        const local_2 = local_54007633(arg, local - 590, local);
        const local_3 = local_54007633(arg, local, local + 560);
        const local_4 =
          [-30, 22, 0, -16][local] + (local % 2 ? 1 : -1) * 74 * local_3;
        const local_5 =
          -48 +
          204 * local_2 * local_2 +
          109 * local_3 * local_3 -
          49 * Math.sin(Math.PI * local_3);
        fn(
          local,
          180 + local_4 * local_6,
          288 + (local_5 - 288) * local_6,
          58 * local_6,
          (local_2 + local_3) * 3,
          local % 3,
        );
      }
      const local_11 = arg_2 ? 3150 : 0;
      const local_12 = arg_2 ? 455 : 650;
      const local_13 = local_5 - local_12 - local_11;
      const local_14 = local_2.length - local_10;
      const local_15 = Math.floor(
        local_14 * local_54007633(arg, local_11, local_11 + local_13),
      );
      const local_16 = Math.floor(
        local_14 * local_54007633(arg, local_11 + local_12, local_5),
      );
      while (local_4.landed < local_16) {
        const local = local_2[local_4.landed++];
        fn(local_4, local.x, local.y, local.size, local.angle, local.index);
      }
      local.drawImage(local_3, 0, 0, 360, 306);
      for (let local = local_16; local < local_15; local++) {
        const local = local_2[local];
        const local_2 = local_54007633(
          arg,
          local_11 + (local_13 * (local + 1)) / local_14,
          local_11 + (local_13 * (local + 1)) / local_14 + local_12,
        );
        fn(
          local,
          local.x + local.drift * (1 - local_2),
          -30 + (30 + local.y) * local_2 * local_2,
          local.size,
          local.angle + 4 * (1 - local_2),
          local.index,
        );
      }
      local.current.dataset.landed = String(local_16 + local_10);
    },
    local_2 ? 1 : 0,
  );
  return imported_8("canvas", {
    ref: local,
    width: 720,
    height: 612,
    style: {
      width: "100%",
      maxHeight: "var(--pile,38dvh)",
      objectFit: "contain",
    },
    "aria-label": `Куча конфет, всего ${local_2293605f(arg)}`,
  });
}
function fn_32893a80({ d: arg, reduced: arg_2, paused: arg_3, seed: arg_4 }) {
  const [local, local_2] = imported_9(false);
  const local_3 = arg.candies;
  const local_4 = local ? local_3.all : local_3.earned;
  return imported_8(fn_05ef3709, {
    title: "Сладкий улов",
    sub: local
      ? "Вот сколько конфет собрали все вместе"
      : "Столько конфет ты собрал на Хеллоуин",
    children: [
      imported_8("strong", {
        style: {
          fontSize: "clamp(42px,13cqw,76px)",
          lineHeight: 1,
          color: "#ffdf90",
          letterSpacing: "-.055em",
        },
        children: local_2293605f(local_4),
      }),
      imported_8(
        fn_942b3b5b,
        {
          total: local_4,
          all: local,
          paused: arg_3,
          reduced: arg_2,
          seed: arg_4,
        },
        String(local),
      ),
      !!local_3.all &&
        imported_8(fn_7f453fc8, {
          values: ["Мой улов", "Весь ИТД"],
          value: Number(local),
          select: (arg) => local_2(!!arg),
        }),
    ],
  });
}
const local_a77ce9b9 = {
  exam: {
    tabs: ["Билеты", "Мой балл"],
    after: 9000,
    Beat: fn_2007514b,
    has: ({ exam: arg }) =>
      !!arg && arg.max > 0 && arg.score >= 0 && arg.score <= arg.max,
  },
  alice: {
    tabs: ["Школа", "Опечатки"],
    after: 7000,
    Beat: fn_c4cf1f64,
    has: (arg) => !!arg.edits?.length,
  },
  halloween: {
    tabs: ["Ночь", "Конфеты"],
    after: 6500,
    Beat: fn_32893a80,
    has: ({ candies: arg }) => !!(arg?.earned || arg?.all),
  },
};
function fn_5dd7282e({
  chapter: arg,
  item: arg_2,
  book: arg_3,
  onTour: arg_4,
  animate: arg_5,
  follow: arg_6,
}) {
  const local = arg.kind;
  const local_2 = {
    book: arg_3,
    date: arg.date,
    url: local_bf5ec767(arg_2.id),
    animate: arg_5,
  };
  const local_3 = local === "pixels" ? undefined : local_a77ce9b9[local];
  const local_4 = !!local_3?.has(arg_6.d);
  const [local_5, local_6] = imported_9(0);
  const [local_7, local_8] = imported_9(false);
  fn_73065a77(
    local_3?.after ?? 0,
    !local_4 || local_5 > 0 || local_7 || arg_6.paused || arg_6.reduced,
    false,
    (arg) => {
      if (local_3 && local_4 && arg >= local_3.after) {
        local_6(1);
      }
    },
  );
  if (local === "pixels") {
    return imported_8(fn_f378a83b, {
      ...local_2,
    });
  }
  const local_9 = (arg) =>
    local !== "exam" &&
    imported_8("button", {
      className: arg,
      "data-interactive": true,
      type: "button",
      onClick: () => arg_4(local),
      children: [
        local === "alice"
          ? "Открыть школьную ленту"
          : "Заглянуть в ночную ленту",
        "./recap-story.js",
        imported_8(imported_15, {
          size: 16,
        }),
      ],
    });
  const local_10 =
    local === "exam"
      ? imported_8(fn_f6e2afe0, {
          ...local_2,
        })
      : imported_8("div", {
          className: imported_38.chapter,
          "data-event": local,
          children: [
            local === "halloween" && imported_8(fn_3aa85a4e, {}),
            imported_8("b", {
              className: imported_38.period,
              children: arg.date,
            }),
            local === "alice"
              ? imported_8(fn_bcd66966, {
                  title: arg_2.title,
                })
              : imported_8("h3", {
                  children: imported_8(fn_3181c2ad, {
                    text: arg_2.title,
                  }),
                }),
            imported_8("p", {
              children: imported_8(fn_3181c2ad, {
                text: arg_2.description,
              }),
            }),
            local_9(imported_38.openTour),
            imported_8(fn_002152a6, {
              postUrl: local_2.url,
              children: null,
            }),
          ],
        });
  if (!local_3 || !local_4) {
    return local_10;
  }
  return imported_8("div", {
    className: imported_38.merged,
    "data-event": local,
    "data-beat": local_5,
    children: [
      imported_8("div", {
        className: imported_38.beats,
        children: imported_8(fn_7f453fc8, {
          values: local_3.tabs,
          value: local_5,
          select: (arg) => {
            local_8(true);
            local_6(arg);
          },
        }),
      }),
      local_5
        ? imported_8(
            "div",
            {
              className: imported_38.follow,
              "data-stop": arg_6.paused || undefined,
              children: [
                imported_8(local_3.Beat, {
                  ...arg_6,
                }),
                local_9(imported_38.tourLink),
              ],
            },
            "follow",
          )
        : imported_8(
            "div",
            {
              onPointerDown: () => local_8(true),
              onFocusIn: () => local_8(true),
              children: local_10,
            },
            "intro",
          ),
    ],
  });
}
const local_51c28f4c = [
  "Первый день",
  "Через неделю",
  "Через месяц",
  "Через полгода",
  "К концу года",
];
const local_5626b335 = ["День", "Неделя", "Месяц", "Полгода", "Итог"];
const local_9b5a0ac7 = [
  {
    kind: "growth-posts",
    title: "Посты",
    short: "Посты",
  },
  {
    kind: "growth-people",
    title: "Как рос ИТД",
    short: "Люди",
  },
];
function fn_95f1a416(arg) {
  if (
    !(!arg || !fn_dec85d47(arg.dates) || !fn_dec85d47(arg.peopleDates)) &&
    [arg.people, arg.posts].every(
      (arg) =>
        Array.isArray(arg) &&
        arg.length === local_51c28f4c.length &&
        arg.every(
          (arg, arg_2) =>
            Number.isSafeInteger(arg) &&
            arg >= 0 &&
            (!arg_2 || arg >= arg[arg_2 - 1]),
        ),
    )
  ) {
    return arg;
  }
}
const local_0a006009 = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  timeZone: "Europe/Moscow",
});
function fn_dec85d47(arg) {
  if (!(
    !Array.isArray(arg) ||
    arg.length !== local_51c28f4c.length ||
    !arg.every((arg) => Number.isFinite(Date.parse(arg)))
  )) {
    return arg.map((arg) =>
      local_0a006009.format(new Date(arg)).replace(/\.$/, ""),
    );
  }
}
function fn_60f5e66a(arg) {
  const local = arg <= 160 ? 1 : Math.ceil(arg / 160);
  const local_2 = Math.ceil(arg / local);
  return {
    scale: local,
    count: local_2,
    cols: Math.max(4, Math.ceil(Math.sqrt(local_2 * 2))),
  };
}
const local_e6954b15 = "yr26_gOKUgcEi";
const local_09949420 = "yr26_MRHOqwH-";
const local_e0bf3904 = "yr26_aW-9auWd";
const local_fd34eba8 = {
  growth: local_e6954b15,
  hero: local_09949420,
  row: local_e0bf3904,
};
const local_c503e910 = local_9b5a0ac7[0];
const local_0a006009_2 = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  timeZone: "Europe/Moscow",
});
function fn_6fa5dedb({ data: arg, still: arg_2 }) {
  const local = fn_dec85d47(arg.dates);
  const local_2 = arg.posts;
  const local_3 = local_2[local_2.length - 1];
  const local_4 = fn_3f5c7448(local_3, !arg_2, 1450);
  return imported_8("div", {
    className: local_fd34eba8.growth,
    "data-series": local_c503e910.kind,
    children: [
      imported_8("div", {
        className: local_fd34eba8.hero,
        children: [
          imported_8("strong", {
            ref: local_4,
          }),
          imported_8("span", {
            children: [
              fn_78050863(local_3, ["пост", "поста", "постов"]),
              " к ",
              local_0a006009_2.format(new Date(arg.dates[local_2.length - 1])),
            ],
          }),
        ],
      }),
      imported_8("ol", {
        className: local_fd34eba8.row,
        children: local_2.slice(0, -1).map((arg, arg_2) =>
          imported_8(
            "li",
            {
              style: {
                "--i": arg_2,
              },
              children: [
                imported_8("time", {
                  dateTime: arg.dates[arg_2],
                  children: local?.[arg_2] ?? local_5626b335[arg_2],
                }),
                imported_8("b", {
                  children: local_fde36742.format(arg),
                }),
                imported_8("div", {
                  "aria-hidden": "true",
                  children: imported_8("i", {
                    style: {
                      transform: `scaleX(${arg / Math.max(local_3, 1)})`,
                    },
                  }),
                }),
              ],
            },
            arg.dates[arg_2],
          ),
        ),
      }),
    ],
  });
}
function fn_c9cadcc0(arg, arg_2, arg_3) {
  const local = local_51c28f4c.length - 1;
  const [local_2, local_3] = imported_9();
  const [local_4, local_5] = imported_9(0);
  const local_6 = local_2 ?? (arg_2 ? local : local_4);
  imported_10(() => {
    if (arg_3 || arg_2 || local_2 !== undefined || local_4 === local) {
      return;
    }
    const local = window.setTimeout(() => local_5(local_4 + 1), 2450);
    return () => clearTimeout(local);
  }, [local_4, local, local_2, arg_3, arg_2]);
  const local_7 = arg[local_6];
  const local_8 = fn_3f5c7448(local_7, !arg_2, 1600);
  return {
    step: local_6,
    value: local_7,
    counter: local_8,
    select: local_3,
  };
}
const local_7720f418 = "yr26_CgeLwfMu";
const local_6855a010 = "yr26_N5jtgdL0";
const local_75506439 = "yr26_13WZE6BL";
const local_eb0a952c = "yr26_oB33cjPf";
const local_38be9cc3 = "yr26_rnDFYuWe";
const local_e525a094 = {
  chapter: local_7720f418,
  people: local_6855a010,
  stage: local_75506439,
  crowd: local_eb0a952c,
  timeline: local_38be9cc3,
};
const local_c503e910_2 = local_9b5a0ac7[1];
const local_42d0e2f2 = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const local_91b7379f = (arg) =>
  local_42d0e2f2.format(new Date(arg)).replace(/\s+г\.$/, "");
const local_893e4685 = new Intl.NumberFormat("ru-RU", {
  notation: "compact",
  maximumSignificantDigits: 2,
});
function fn_f67cae92({ value: arg, leaving: arg_2 }) {
  const { cols: local, count: local_2 } = fn_60f5e66a(arg);
  return imported_8("div", {
    className: local_e525a094.crowd,
    "data-leaving": arg_2 || undefined,
    "aria-hidden": "true",
    style: {
      "--cols": local,
      "--gap": local > 20 ? "2px" : "4px",
    },
    children: Array.from(
      {
        length: local_2,
      },
      (arg, arg_2) =>
        imported_8(
          "i",
          {
            "data-dot": true,
            style: {
              "--d": `${350 + (((arg_2 % local) + Math.floor(arg_2 / local)) * 900) / (local + local_2 / local)}ms`,
            },
          },
          arg_2,
        ),
    ),
  });
}
function fn_221d2942(arg) {
  const [local, local_2] = imported_9(0);
  const [local_3, local_4] = imported_9(false);
  imported_10(() => {
    if (arg.still || arg.paused || local_3 || local) {
      return;
    }
    const local = window.setTimeout(() => local_2(1), 12500);
    return () => clearTimeout(local);
  }, [arg.still, arg.paused, local_3, local]);
  return imported_8("div", {
    className: local_e525a094.chapter,
    children: [
      imported_8("h3", {
        children: imported_8(fn_3181c2ad, {
          text: local_c503e910_2.title,
        }),
      }),
      imported_8(fn_7f453fc8, {
        values: [local_c503e910_2.short, local_9b5a0ac7[0].short],
        value: local,
        select: (arg) => {
          local_4(true);
          local_2(arg);
        },
      }),
      local
        ? imported_8(fn_6fa5dedb, {
            ...arg,
          })
        : imported_8(fn_64aaebf3, {
            ...arg,
            onPick: () => local_4(true),
          }),
    ],
  });
}
function fn_64aaebf3({
  data: arg,
  still: arg_2,
  paused: arg_3,
  onPick: arg_4,
}) {
  const local = fn_dec85d47(arg.peopleDates);
  const local_2 = arg.people;
  const {
    step: local_3,
    value: local_4,
    counter: local_5,
    select: local_6,
  } = fn_c9cadcc0(local_2, arg_2, arg_3);
  const local_7 = imported_2(local_3);
  const [local_8, local_9] = imported_9();
  imported_10(() => {
    if (local_7.current === local_3) {
      return;
    }
    local_9(local_7.current);
    local_7.current = local_3;
    const local = window.setTimeout(() => local_9(undefined), 650);
    return () => clearTimeout(local);
  }, [local_3]);
  return imported_8("div", {
    className: local_e525a094.people,
    "data-series": local_c503e910_2.kind,
    children: [
      imported_8("header", {
        children: [
          imported_8(
            "time",
            {
              dateTime: arg.peopleDates[local_3],
              children: local_91b7379f(arg.peopleDates[local_3]),
            },
            local_3,
          ),
          imported_8("span", {
            children: "Больше",
          }),
          imported_8("strong", {
            ref: local_5,
          }),
          "пользователей",
        ],
      }),
      imported_8("div", {
        className: local_e525a094.stage,
        children: [
          local_8 !== undefined &&
            !arg_2 &&
            imported_8(
              fn_f67cae92,
              {
                value: local_2[local_8],
                leaving: true,
              },
              `out${local_8}`,
            ),
          imported_8(
            fn_f67cae92,
            {
              value: local_4,
            },
            local_3,
          ),
        ],
      }),
      imported_8(
        "p",
        {
          children: imported_8(fn_3181c2ad, {
            text: [
              "Первый день в ИТД",
              "Прошла всего неделя",
              "Первый месяц вместе",
              "Нас уже сто тысяч",
              "А теперь нас больше миллиона",
            ][local_3],
          }),
        },
        local_3,
      ),
      imported_8("div", {
        className: local_e525a094.timeline,
        "data-interactive": true,
        style: {
          "--step": local_3,
        },
        children: local_51c28f4c.map((arg, arg_2) =>
          imported_8(
            "button",
            {
              type: "button",
              "aria-label": `${local_91b7379f(arg.peopleDates[arg_2]) || arg}, больше ${local_fde36742.format(local_2[arg_2])}`,
              "aria-pressed": local_3 === arg_2,
              "data-state":
                arg_2 < local_3 ? "past" : arg_2 === local_3 ? "now" : "next",
              onClick: () => {
                arg_4();
                local_6(arg_2);
              },
              children: [
                imported_8("b", {
                  children: [
                    local_893e4685
                      .format(local_2[arg_2])
                      .replace(/\s*тыс\.?/, " тыс"),
                    "+",
                  ],
                }),
                imported_8("span", {
                  children: local?.[arg_2] ?? local_5626b335[arg_2],
                }),
              ],
            },
            arg,
          ),
        ),
      }),
    ],
  });
}
const local_44d68bba = Math.PI * 2;
const local_c9609ed4 = [
  "#ffce60",
  "#64dbc5",
  "#79caff",
  "#ff9162",
  "#ff9bc2",
  "#b4acff",
  "#b0e688",
  "#ffa6ee",
];
function fn_7e152370(arg, arg_2) {
  const local = arg_2.reduce((arg, arg_2) => arg + arg_2, 0);
  let local_2 =
    ((((arg % local_44d68bba) + local_44d68bba) % local_44d68bba) /
      local_44d68bba) *
    local;
  const local_3 = arg_2.findIndex((arg) => (local_2 -= arg) < 0);
  if (local_3 < 0) {
    return arg_2.length - 1;
  }
  return local_3;
}
function fn_6dba003f(arg, arg_2) {
  const local = arg_2.reduce((arg, arg_2) => arg + arg_2, 0);
  return (
    ((arg_2.slice(0, arg).reduce((arg, arg_2) => arg + arg_2, 0) +
      arg_2[arg] / 2) /
      local) *
    local_44d68bba
  );
}
function fn_3ac3b1af(arg) {
  return () => {
    arg = (arg + 1831565813) | 0;
    let local = Math.imul(arg ^ (arg >>> 15), arg | 1);
    local ^= local + Math.imul(local ^ (local >>> 7), local | 61);
    return ((local ^ (local >>> 14)) >>> 0) / 4294967296;
  };
}
function fn_54bcc586(arg, arg_2) {
  const local = fn_3ac3b1af(5);
  const local_2 = [0];
  const local_3 = [0];
  const local_4 = [0];
  const local_5 = [0];
  const local_6 = [-1];
  const local_7 = [0];
  const local_8 = [];
  const local_9 = [0, 70, 175, 370];
  let local_10 = [0];
  for (let local = 1; local <= 3; local++) {
    const local = [];
    const local_2 = local_44d68bba / local_10.length;
    for (const local of local_10) {
      const local =
        local === 1 ? arg : 2 + Math.floor(local() * (local === 2 ? 3 : 4));
      for (let local = 0; local < local; local++) {
        const local =
          local === 1
            ? (local / local) * local_44d68bba + local() * 0.15
            : local_7[local] +
              ((local - (local - 1) / 2) * local_2 * 0.9) / local +
              (local() - 0.5) * 0.03;
        const local_2 = local_9[local] * (0.85 + local() * 0.3);
        local_8.push([local, local_2.length]);
        local.push(local_2.length);
        local_2.push(Math.cos(local) * local_2);
        local_3.push(Math.sin(local) * local_2);
        local_4.push((local() - 0.5) * local_2 * 0.7);
        local_5.push(local);
        local_6.push(local);
        local_7.push(local);
      }
    }
    local_10 = local;
  }
  const local_11 = local_10;
  const local_12 = [...local_11].sort(
    (arg, arg_2) =>
      ((Math.atan2(local_3[arg], local_2[arg]) + local_44d68bba) %
        local_44d68bba) -
      ((Math.atan2(local_3[arg_2], local_2[arg_2]) + local_44d68bba) %
        local_44d68bba),
  );
  for (let local = 0; local < 260; local++) {
    const local = 1 + Math.floor(local() * (local_2.length - 1));
    const local_2 = local + 1 + Math.floor(local() * 6);
    if (
      local_2 < local_2.length &&
      Math.abs(local_5[local] - local_5[local_2]) <= 1
    ) {
      local_8.push([local, local_2]);
    }
  }
  for (let local = 0; local < 1900; local++) {
    const local = local % 3;
    const local_2 = local();
    const local_3 =
      (local * local_44d68bba) / 3 + local_2 * 3.4 + (local() - 0.5) * 0.55;
    const local_4 = 430 + local_2 * 1450 + (local() - 0.5) * 140;
    const local_5 = Math.cos(local_3) * local_4;
    const local_6 = Math.sin(local_3) * local_4;
    const local_7 =
      local_12[
        Math.floor(
          (((Math.atan2(local_6, local_5) + local_44d68bba) % local_44d68bba) /
            local_44d68bba) *
            local_12.length,
        ) % local_12.length
      ];
    if (local % 3 === 0 && local_4 < 900) {
      local_8.push([local_7, local_2.length]);
    }
    local_2.push(local_5);
    local_3.push(local_6);
    local_4.push((local() - 0.5) * (170 * (1 - local_2) + 30));
    local_5.push(4);
    local_6.push(local_7);
    local_7.push(local_3);
  }
  return {
    sx: new Float32Array(local_2.length),
    sy: new Float32Array(local_2.length),
    x: Float32Array.from(local_2),
    y: Float32Array.from(local_3),
    z: Float32Array.from(local_4),
    level: Uint8Array.from(local_5),
    parent: Int32Array.from(local_6),
    edges: local_8,
    leaves: local_11,
    distance: Float32Array.from(
      local_2.map((arg, arg_2) => Math.hypot(arg, local_3[arg_2])),
    ),
    clan: Uint8Array.from(
      local_2.map((arg, arg_2) =>
        fn_7e152370(Math.atan2(local_3[arg_2], arg), arg_2),
      ),
    ),
  };
}
const local_f06debfc_6 = 2300;
function fn_1ebed6c5(arg, arg_2) {
  const local = fn_3ac3b1af(9);
  const local_2 = document.createElement("canvas");
  local_2.width = arg;
  local_2.height = arg;
  const local_3 = local_2.getContext("2d");
  const local_4 = arg / 2;
  const local_5 = local_4 / local_f06debfc_6;
  for (let local = 0; local < 15000; local++) {
    const local = local % 3;
    const local_2 = local() ** 0.8;
    const local_3 = local % 4 === 0 ? 1.6 : 0.6;
    const local_4 =
      (local * local_44d68bba) / 3 + local_2 * 3.4 + (local() - 0.5) * local_3;
    const local_5 = 300 + local_2 * 1900 + (local() - 0.5) * 260;
    const local_6 = local() < 0.45;
    local_3.globalAlpha = 0.35 + local() * 0.55;
    local_3.fillStyle = local_6
      ? local_c9609ed4[fn_7e152370(local_4, arg_2) % local_c9609ed4.length]
      : local() < 0.1
        ? "#ffe196"
        : "#96beff";
    local_3.fillRect(
      local_4 + Math.cos(local_4) * local_5 * local_5,
      local_4 + Math.sin(local_4) * local_5 * local_5,
      2.4,
      2.4,
    );
  }
  return local_2;
}
const local_b21a4ade = "yr26_OEFVLv7i";
const local_0baed3f3 = "yr26_2sr72xKb";
const local_e59c9e0a = "yr26_Uq0V-jmR";
const local_50385ef8 = "yr26_A-oAG4T-";
const local_9c833722 = "yr26_DZOl3ghl";
const local_660faf9b = "yr26_g7v-GrHc";
const local_842d228d = "yr26_DxNwWg2P";
const local_97aedcf6 = "yr26_y4IguDQz";
const local_4d93d268 = "yr26_jMUPRu4c";
const local_f2736355 = "yr26_kL8yopJb";
const local_5628340b = "yr26_85yxsVR1";
const local_0918a4e8 = {
  network: local_b21a4ade,
  sky: local_0baed3f3,
  canvas: local_e59c9e0a,
  people: local_50385ef8,
  me: local_9c833722,
  person: local_660faf9b,
  face: local_842d228d,
  beat: local_97aedcf6,
  final: local_4d93d268,
  hint: local_f2736355,
  thanks: local_5628340b,
};
const local_00610d3e = [0, 500, 2200, 3700, 5200];
const local_48a5aa5e = [
  [0, 110],
  [1800, 110],
  [3600, 270],
  [5000, 540],
  [7600, 1950],
  [10500, 2500],
];
const local_a3e1b3a5 = [0, 1900, 4200, 7200];
const local_f06debfc_7 = 300;
const local_f06debfc_8 = 2200;
const local_7f9d837d = () => Math.min(1.5, window.devicePixelRatio || 1);
const local_f06debfc_9 = 30;
const local_00610d3e_2 = [3.4, 2.8, 2.3, 1.9, 1.6];
function fn_863ca0af(arg, arg_2, arg_3) {
  const local = (arg, arg_2) =>
    parseInt(arg.slice(1 + arg_2 * 2, 3 + arg_2 * 2), 16);
  return `#${[0, 1, 2]
    .map((arg) =>
      Math.round(local(arg, arg) * (1 - arg_3) + local(arg_2, arg) * arg_3)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
}
function fn_095149e7(arg) {
  const local = local_48a5aa5e.findIndex(([arg]) => arg > arg);
  if (local === -1) {
    return local_48a5aa5e[local_48a5aa5e.length - 1][1];
  }
  if (local === 0) {
    return local_48a5aa5e[0][1];
  }
  const [local_2, local_3] = local_48a5aa5e[local - 1];
  const [local_4, local_5] = local_48a5aa5e[local];
  const local_6 = (arg - local_2) / (local_4 - local_2);
  const local_7 =
    local_6 < 0.5 ? 4 * local_6 ** 3 : 1 - (-2 * local_6 + 2) ** 3 / 2;
  return Math.exp(
    Math.log(local_3) + (Math.log(local_5) - Math.log(local_3)) * local_7,
  );
}
function fn_384458c5(arg, arg_2) {
  const local = [arg_2];
  while (arg.parent[local[0]] >= 0) {
    local.unshift(arg.parent[local[0]]);
  }
  return local;
}
const local_2fb14149 = (arg) =>
  Math.min(1, Math.max(0, (arg - 4500) / 3500)) * 0.95;
function fn_6368d420(arg, arg_2, arg_3, arg_4) {
  const local = fn_095149e7(arg_3) * arg_4.zoom;
  const local_2 = Math.max(0, arg_3 - 6000) * 0.000025 + arg_4.spin;
  const local_3 = Math.max(
    -1.45,
    Math.min(1.45, local_2fb14149(arg_3) + arg_4.pitch),
  );
  const local_4 = Math.cos(local_2);
  const local_5 = Math.sin(local_2);
  const local_6 = Math.cos(local_3);
  const local_7 = Math.sin(local_3);
  const local_8 =
    Math.min(arg.width, arg.height / Math.max(0.74, local_6)) / 2 / local;
  const { sx: local_9, sy: local_10 } = arg_2;
  const local_11 = arg.width / 2;
  const local_12 = arg.height / 2;
  const local_13 = local * 3;
  for (let local = 0; local < arg_2.x.length; local++) {
    const local = arg_2.x[local] * local_4 - arg_2.y[local] * local_5;
    const local_2 = arg_2.x[local] * local_5 + arg_2.y[local] * local_4;
    const local_3 = local_2 * local_6 - arg_2.z[local] * local_7;
    const local_4 = local_2 * local_7 + arg_2.z[local] * local_6;
    const local_5 = local_13 / (local_13 + local_4);
    local_9[local] = local_11 + local * local_5 * local_8;
    local_10[local] = local_12 + local_3 * local_5 * local_8;
  }
  return {
    sx: local_9,
    sy: local_10,
    scale: local_8,
    spin: local_2,
    pitch: local_3,
    radius: local,
    place: (arg, arg_2) => {
      const local = arg * local_4 - arg_2 * local_5;
      const local_2 = arg * local_5 + arg_2 * local_4;
      const local_3 = local_13 / (local_13 + local_2 * local_7);
      return [
        local_11 + local * local_3 * local_8,
        local_12 + local_2 * local_6 * local_3 * local_8,
      ];
    },
  };
}
function fn_87f06470(arg, arg_2, arg_3) {
  arg.setTransform(1, 0, 0, 1, arg_2.width / 2, arg_2.height / 2);
  arg.scale(arg_3.scale, arg_3.scale * Math.cos(arg_3.pitch));
  arg.rotate(arg_3.spin);
}
function fn_e6bd6d1d(arg, arg_2, arg_3, arg_4, arg_5 = 0) {
  arg.beginPath();
  for (let local = arg_5; local < arg_2.sx.length; local++) {
    if (arg_4(local)) {
      arg.moveTo(arg_2.sx[local] + arg_3, arg_2.sy[local]);
      arg.arc(arg_2.sx[local], arg_2.sy[local], arg_3, 0, 7);
    }
  }
  arg.fill();
}
function fn_7d15d796(
  arg,
  arg_2,
  arg_3,
  arg_4,
  arg_5,
  arg_6,
  arg_7,
  arg_8,
  arg_9,
) {
  const local = arg.getContext("2d");
  if (!local) {
    return;
  }
  const local_2 = fn_6368d420(arg, arg_2, arg_5, arg_8);
  const { sx: local_3, sy: local_4 } = local_2;
  const local_5 = local_7f9d837d();
  const local_6 = local_00610d3e.map((arg) =>
    Math.max(0, Math.min(1, (arg_5 - arg) / 900)),
  );
  local.setTransform(1, 0, 0, 1, 0, 0);
  local.clearRect(0, 0, arg.width, arg.height);
  local.globalCompositeOperation = "lighter";
  local.globalAlpha =
    local_6[4] * 0.9 * Math.max(0, Math.min(1, (local_2.radius - 500) / 800));
  if (local.globalAlpha > 0) {
    fn_87f06470(local, arg, local_2);
    local.drawImage(
      arg_3,
      -local_f06debfc_6,
      -local_f06debfc_6,
      local_f06debfc_6 * 2,
      local_f06debfc_6 * 2,
    );
    local.setTransform(1, 0, 0, 1, 0, 0);
  }
  local.globalAlpha = 1;
  local.lineWidth = local_5;
  [
    [0.55, 2],
    [0.3, 3],
    [0.1, 4],
  ].forEach(([arg, arg_2], arg_3) => {
    local.strokeStyle = `rgb(111 207 255 / ${arg * local_6[arg_2]})`;
    local.beginPath();
    for (const [local, local_2] of arg_4[arg_3]) {
      local.moveTo(local_3[local], local_4[local]);
      local.lineTo(local_3[local_2], local_4[local_2]);
    }
    local.stroke();
  });
  const local_7 = [0, 3.4, 2.6, 2, 1.3];
  const local_8 = ["", "#ffffff", "#cfe6ff", "#8fc7ff", "#8fb8ff"];
  const local_9 = [0, 0.25, 0.4, 0.5, 0.55];
  for (let local = 1; local <= 4; local++) {
    if (local_6[local]) {
      local.globalAlpha = local_6[local] * (local === 4 ? 0.75 : 1);
      arg_9.shares.forEach((arg, arg_2) => {
        local.fillStyle = fn_863ca0af(
          local_8[local],
          local_c9609ed4[arg_2 % local_c9609ed4.length],
          local_9[local],
        );
        fn_e6bd6d1d(
          local,
          local_2,
          local_7[local] * local_5,
          (arg) => arg_2.level[arg] === local && arg_2.clan[arg] === arg_2,
        );
      });
    }
  }
  const local_10 = Math.min(1, Math.max(0, (local_2.radius - 300) / 600));
  arg_9.favorites.forEach((arg, arg_2) => {
    const local = Math.max(0, Math.min(1, (arg_5 - 600 - arg_2 * 220) / 500));
    if (local) {
      local.globalAlpha = (1 - arg_2 * 0.12) * (1 - local_10 * 0.45);
      local.strokeStyle = "#ffd75e";
      local.lineWidth =
        local_00610d3e_2[arg_2] * local_5 * (1 - local_10 * 0.5);
      local.beginPath();
      local.moveTo(local_3[0], local_4[0]);
      local.lineTo(
        local_3[0] + (local_3[arg] - local_3[0]) * local,
        local_4[0] + (local_4[arg] - local_4[0]) * local,
      );
      local.stroke();
    }
  });
  local.globalAlpha = 1;
  for (const local of arg_6) {
    const local = (arg_5 - local.start) / local_f06debfc_7;
    const local_2 = Math.floor(local);
    if (local_2 < 0 || local_2 >= local.chain.length - 1) {
      continue;
    }
    const local_3 = local.chain[local_2];
    const local_4 = local.chain[local_2 + 1];
    const local_5 = local - local_2;
    const local_6 =
      local_3[local_3] + (local_3[local_4] - local_3[local_3]) * local_5;
    const local_7 =
      local_4[local_3] + (local_4[local_4] - local_4[local_3]) * local_5;
    local.strokeStyle = local.warm ? "#ffd75e" : "#ff8fb1";
    local.lineWidth = 1.6 * local_5;
    local.beginPath();
    local.moveTo(local_3[local_3], local_4[local_3]);
    local.lineTo(local_6, local_7);
    local.stroke();
    local.fillStyle = "#fff";
    local.beginPath();
    local.arc(local_6, local_7, 2.4 * local_5, 0, 7);
    local.fill();
  }
  for (const local of arg_7) {
    const local = (arg_5 - local) / local_f06debfc_8;
    if (local < 0 || local > 1) {
      continue;
    }
    const local_2 = local * local_f06debfc_6;
    fn_87f06470(local, arg, local_2);
    local.strokeStyle = `rgb(255 215 94 / ${0.8 * (1 - local)})`;
    local.lineWidth = (3 * local_5) / local_2.scale;
    local.beginPath();
    local.arc(0, 0, local_2, 0, 7);
    local.stroke();
    local.setTransform(1, 0, 0, 1, 0, 0);
    local.fillStyle = `rgb(255 225 140 / ${1 - local * 0.6})`;
    fn_e6bd6d1d(
      local,
      local_2,
      2.4 * local_5,
      (arg) => Math.abs(arg_2.distance[arg] - local_2) < 140,
      1,
    );
  }
  if (arg_8.picked) {
    local.strokeStyle = "#ffd75e";
    local.lineWidth = 2.5 * local_5;
    local.beginPath();
    arg_8.picked.forEach((arg, arg_2) => {
      if (arg_2) {
        return local.lineTo(local_3[arg], local_4[arg]);
      }
      return local.moveTo(local_3[arg], local_4[arg]);
    });
    local.stroke();
    const local = arg_8.picked[arg_8.picked.length - 1];
    local.lineWidth = 2 * local_5;
    local.beginPath();
    local.arc(local_3[local], local_4[local], 9 * local_5, 0, 7);
    local.stroke();
  }
  local.globalCompositeOperation = "source-over";
  const local_11 = local_6[4] * Math.max(0, Math.min(1, (arg_5 - 7600) / 900));
  if (local_11) {
    local.globalAlpha = local_11;
    local.font = `${15 * local_5}px sans-serif`;
    local.textAlign = "center";
    local.textBaseline = "middle";
    arg_9.shares.forEach((arg, arg_2) => {
      const local = fn_6dba003f(arg_2, arg_9.shares);
      local.fillText(
        arg_9.labels[arg_2],
        ...local_2.place(Math.cos(local) * 1650, Math.sin(local) * 1650),
      );
    });
    local.globalAlpha = 1;
  }
  if (arg_9.me) {
    arg_9.me.style.transform = `translate(${local_3[0] / local_5}px, ${local_4[0] / local_5}px) scale(${Math.max(0.42, 1 - local_10 * 0.58)})`;
    arg_9.me.style.opacity = String(local_6[0]);
  } else {
    local.fillStyle = "#ffd75e33";
    local.beginPath();
    local.arc(local_3[0], local_4[0], 15 * local_5, 0, 7);
    local.fill();
    local.fillStyle = "#ffd75e";
    local.beginPath();
    local.arc(local_3[0], local_4[0], 6.5 * local_5, 0, 7);
    local.fill();
  }
  arg_9.people.forEach((arg, arg_2) => {
    const local = Math.max(0, Math.min(1, (arg_5 - 1000 - arg_2 * 220) / 400));
    const local_2 = arg_9.favorites[arg_2];
    arg.style.transform = `translate(${local_3[local_2] / local_5}px, ${local_4[local_2] / local_5}px) scale(${Math.max(0.7, Math.min(1, 130 / local_2.radius)) * (0.85 + 0.15 * local)})`;
    arg.style.opacity = String(
      local * Math.max(0, Math.min(1, (360 - local_2.radius) / 80)),
    );
    arg.style.setProperty(
      "--name",
      String(Math.max(0, Math.min(1, (190 - local_2.radius) / 40))),
    );
  });
  return local_2;
}
function fn_d365c6bf({
  recap: arg,
  extra: arg_2,
  still: arg_3,
  paused: arg_4,
}) {
  const local = imported_16((arg) => arg.profile);
  const local_2 = imported_14(() => {
    if (arg) {
      return arg_2.favorites?.slice(0, 5) ?? [];
    }
    return [];
  }, [arg, arg_2.favorites]);
  const local_3 = imported_14(
    () => arg_2.race.shares[arg_2.race.shares.length - 1],
    [arg_2.race],
  );
  const local_4 = imported_14(
    () => fn_54bcc586(local_f06debfc_9, local_3),
    [local_3],
  );
  const local_5 = imported_2(null);
  const local_6 = imported_14(() => {
    const local = [[], [], []];
    for (const local of local_4.edges) {
      local[
        Math.max(
          0,
          Math.max(local_4.level[local[0]], local_4.level[local[1]]) - 2,
        )
      ].push(local);
    }
    return local;
  }, [local_4]);
  const local_7 = imported_2(null);
  const local_8 = imported_2(arg_3 ? 9000 : 0);
  const local_9 = imported_2([]);
  const local_10 = imported_2([]);
  const local_11 = imported_2({
    zoom: 1,
    spin: 0,
    pitch: 0,
    picked: null,
  });
  const [local_12, local_13] = imported_9();
  const local_14 = imported_14(() => fn_1ebed6c5(960, local_3), [local_3]);
  const local_15 = imported_2(arg_4);
  imported_10(() => {
    local_15.current = arg_4;
  }, [arg_4]);
  const [local_16, local_17] = imported_9(
    arg_3 ? local_a3e1b3a5.length - 1 : 0,
  );
  imported_10(() => {
    const local = local_7.current;
    if (!local) {
      return;
    }
    let local_2 = true;
    const local_3 = () => {
      local_2 = true;
      local.width = Math.round(local.clientWidth * local_7f9d837d());
      local.height = Math.round(local.clientHeight * local_7f9d837d());
    };
    local_3();
    let local_4 = performance.now();
    let local_5 = 0;
    let local_6 = 0;
    let local_7;
    const local_8 = {
      favorites: local_2.map(
        (arg, arg_2) =>
          1 + arg_2 * Math.floor(local_f06debfc_9 / local_2.length),
      ),
      shares: local_3,
      labels: arg_2.race.labels,
      me: local_5.current?.querySelector("[data-me]") ?? null,
      people: [...(local_5.current?.querySelectorAll("[data-person]") ?? [])],
    };
    const local_9 = (arg) => {
      local_5 = arg_3 ? 0 : requestAnimationFrame(local_9);
      if (!local_2 && (local_15.current || arg - local_4 < 32)) {
        if (local_15.current) {
          local_4 = arg;
        }
        return;
      }
      local_2 = false;
      if (!local_15.current) {
        local_8.current += Math.min(250, arg - local_4);
      }
      local_4 = arg;
      const local = local_8.current;
      if (!arg_3 && local > 1500 && local - local_6 > 260) {
        local_6 = local;
        local_9.current.push({
          chain: fn_384458c5(
            local_4,
            local_4.leaves[Math.floor(Math.random() * local_4.leaves.length)],
          ),
          start: local,
          warm: Math.random() < 0.6,
        });
      }
      local_9.current = local_9.current.filter(
        (arg) => local - arg.start < arg.chain.length * local_f06debfc_7,
      );
      local_10.current = local_10.current.filter(
        (arg) => local - arg < local_f06debfc_8,
      );
      local_7 = fn_7d15d796(
        local,
        local_4,
        local_14,
        local_6,
        local,
        local_9.current,
        local_10.current,
        local_11.current,
        local_8,
      );
      local_17(local_a3e1b3a5.filter((arg) => local >= arg).length - 1);
    };
    local_5 = requestAnimationFrame(local_9);
    const local_10 = () => {
      local_2 = true;
      if (!local_5) {
        local_5 = requestAnimationFrame(local_9);
      }
    };
    const local_11 = new ResizeObserver(() => {
      local_3();
      local_10();
    });
    local_11.observe(local);
    const local_12 = (arg) => {
      local_10();
      local_11.current.zoom = Math.min(
        1.4,
        Math.max(0.04, local_11.current.zoom * arg),
      );
    };
    const local_13 = (arg) => {
      arg.preventDefault();
      local_12(Math.exp(arg.deltaY * 0.0015));
    };
    const local_14 = new Map();
    let local_15 = {
      x: 0,
      y: 0,
      spin: 0,
      pitch: 0,
      distance: 0,
      zoom: 1,
      moved: false,
    };
    const local_16 = () => {
      const [local, local_2] = [...local_14.values()];
      const local_3 = local_11.current;
      local_15 = {
        x: local.x,
        y: local.y,
        spin: local_3.spin,
        pitch: local_3.pitch,
        distance: local_2
          ? Math.hypot(local.x - local_2.x, local.y - local_2.y)
          : 0,
        zoom: local_3.zoom,
        moved: local_14.size > 1,
      };
    };
    const local_17 = (arg) => {
      local.setPointerCapture(arg.pointerId);
      local_14.set(arg.pointerId, {
        x: arg.clientX,
        y: arg.clientY,
      });
      local_16();
    };
    const local_18 = (arg) => {
      if (!local_14.has(arg.pointerId)) {
        return;
      }
      local_10();
      local_14.set(arg.pointerId, {
        x: arg.clientX,
        y: arg.clientY,
      });
      const [local, local_2] = [...local_14.values()];
      const local_3 = local_11.current;
      if (local_2) {
        local_3.zoom = Math.min(
          1.4,
          Math.max(
            0.04,
            (local_15.zoom * local_15.distance) /
              Math.hypot(local.x - local_2.x, local.y - local_2.y),
          ),
        );
        return;
      }
      const local_4 = local.x - local_15.x;
      const local_5 = local.y - local_15.y;
      if (Math.hypot(local_4, local_5) > 6) {
        local_15.moved = true;
      }
      local_3.spin = local_15.spin + local_4 * 0.008;
      local_3.pitch = Math.max(
        -1.45 - local_2fb14149(local_8.current),
        Math.min(
          1.45 - local_2fb14149(local_8.current),
          local_15.pitch + local_5 * 0.006,
        ),
      );
    };
    const local_19 = (arg) => {
      if (!local_14.delete(arg.pointerId)) {
        return;
      }
      local_10();
      if (local_14.size) {
        return local_16();
      }
      if (local_15.moved || !local_7) {
        return;
      }
      const local = local.getBoundingClientRect();
      const local_2 = (arg.clientX - local.left) * local_7f9d837d();
      const local_3 = (arg.clientY - local.top) * local_7f9d837d();
      let local_4 = -1;
      let local_5 = 18 * local_7f9d837d();
      for (let local = 1; local < local_7.sx.length; local++) {
        const local = Math.hypot(
          local_7.sx[local] - local_2,
          local_7.sy[local] - local_3,
        );
        if (local < local_5) {
          local_4 = local;
          local_5 = local;
        }
      }
      if (local_4 < 0) {
        local_11.current.picked = null;
        local_13(undefined);
        if (!arg_3 && local_10.current.length < 8) {
          local_10.current.push(local_8.current);
        }
        return;
      }
      const local_6 = fn_384458c5(local_4, local_4);
      local_11.current.picked = local_6;
      local_13(local_6.length - 1);
      if (!arg_3 && local_9.current.length < 20) {
        for (let local = 0; local < 4; local++) {
          local_9.current.push({
            chain: local_6,
            start: local_8.current + local * 140,
            warm: true,
          });
        }
      }
    };
    local.addEventListener("wheel", local_13, {
      passive: false,
    });
    local.addEventListener("pointerdown", local_17);
    local.addEventListener("pointermove", local_18);
    local.addEventListener("pointerup", local_19);
    local.addEventListener("pointercancel", local_19);
    return () => {
      cancelAnimationFrame(local_5);
      local_11.disconnect();
      local.removeEventListener("wheel", local_13);
      local.removeEventListener("pointerdown", local_17);
      local.removeEventListener("pointermove", local_18);
      local.removeEventListener("pointerup", local_19);
      local.removeEventListener("pointercancel", local_19);
    };
  }, [local_4, local_14, local_6, arg_3, local_2, local_3, arg_2.race, arg]);
  const local_18 = [
    arg ? "Это ты" : "Это один человек в ИТД",
    "У каждого здесь есть свои люди",
    "И у каждого из них тоже",
  ];
  return imported_8("div", {
    className: local_0918a4e8.network,
    children: [
      imported_8("div", {
        className: local_0918a4e8.sky,
        children: [
          imported_8("canvas", {
            ref: local_7,
            className: local_0918a4e8.canvas,
            "aria-hidden": "true",
            "data-interactive": true,
          }),
          imported_8("div", {
            ref: local_5,
            className: local_0918a4e8.people,
            "aria-hidden": "true",
            children: [
              arg &&
                imported_8("div", {
                  "data-me": true,
                  className: local_0918a4e8.me,
                  children: imported_8(imported_35, {
                    src: local?.avatar || arg_2.ranks?.emoji || null,
                    baseAvatar: local?.baseAvatar,
                    username: local?.username,
                    size: "sm",
                    className: local_0918a4e8.face,
                  }),
                }),
              local_2.map((arg) =>
                imported_8(
                  "div",
                  {
                    "data-person": true,
                    className: local_0918a4e8.person,
                    children: [
                      imported_8(imported_35, {
                        src: arg.emoji || null,
                        username: arg.handle,
                        size: "sm",
                        className: local_0918a4e8.face,
                      }),
                      imported_8("b", {
                        children: arg.name,
                      }),
                    ],
                  },
                  arg.handle,
                ),
              ),
            ],
          }),
        ],
      }),
      local_16 < 3
        ? imported_8(
            "p",
            {
              className: local_0918a4e8.beat,
              children: local_18[local_16],
            },
            local_16,
          )
        : imported_8("div", {
            className: local_0918a4e8.final,
            children: [
              imported_8("span", {
                children: "В ИТД уже",
              }),
              imported_8("strong", {
                children: "больше миллиона",
              }),
              imported_8("b", {
                children: "пользователей",
              }),
              imported_8("p", {
                className: local_0918a4e8.thanks,
                "data-paused": arg_4,
                "data-still": arg_3,
                "aria-label": "Спасибо, что ты с нами",
                children: ["Спасибо,", "что", "ты", "с нами"].map(
                  (arg, arg_2) =>
                    imported_8(
                      "span",
                      {
                        "aria-hidden": "true",
                        style: {
                          "--part": arg_2,
                        },
                        children: [arg, arg_2 < 3 && "./recap-story.js"],
                      },
                      arg,
                    ),
                ),
              }),
            ],
          }),
      local_16 === 3 &&
        !!local_12 &&
        imported_8(
          "small",
          {
            className: local_0918a4e8.hint,
            children: `На этой схеме между вами ${local_12} ${fn_78050863(local_12, ["рукопожатие", "рукопожатия", "рукопожатий"])}`,
          },
          local_12,
        ),
    ],
  });
}
function fn_93924871(arg, arg_2) {
  const local = Date.parse(`${arg}T00:00:00+03:00`);
  return Math.floor((Date.parse(arg_2) - local) / 86400000) + 1;
}
function fn_ad17c6ed({ peakWeekday: arg, peakHour: arg_2 }) {
  return (
    Number.isInteger(arg) &&
    Number.isInteger(arg_2) &&
    arg >= 1 &&
    arg <= 7 &&
    arg_2 >= 0 &&
    arg_2 < 24
  );
}
function fn_b566c86f(arg) {
  const local = [];
  const local_2 = arg.topPost;
  const local_3 = local_2 && arg.firstPost?.id === local_2.id;
  if (arg.firstPost) {
    local.push({
      kind: "first",
      title: local_3
        ? "Твой первый пост и рекорд по лайкам"
        : "Твой первый пост",
      post: arg.firstPost,
      likes: local_3 ? local_2.likes : undefined,
    });
  }
  if (local_2 && !local_3) {
    local.push({
      kind: "favorite",
      title: "Твой рекорд по лайкам",
      post: local_2,
      likes: local_2.likes,
    });
  }
  if (
    arg.posts ||
    arg.comments ||
    arg.commentsReceived ||
    arg.reposts ||
    arg.likesGiven ||
    arg.likesReceived
  ) {
    local.push({
      kind: "writing",
      title: "Что ты делал в ИТД",
    });
  }
  if (arg.postViews != null || arg.newFollowers != null) {
    local.push({
      kind: "reach",
      title: "Твоя аудитория",
    });
  }
  if (arg.favoriteEmoji?.emoji && arg.favoriteEmoji.count > 0) {
    local.push({
      kind: "emoji",
      title: "Твой любимый эмодзи",
    });
  }
  if (
    fn_ad17c6ed(arg) ||
    arg.activeMonth ||
    (arg.streak && arg.streak.days >= 2)
  ) {
    local.push({
      kind: "rhythm",
      title: "Твой ритм",
    });
  }
  if (arg.streak !== undefined) {
    local.push({
      kind: "title",
      title: "Твоё звание года",
    });
  }
  return local;
}
const local_ee089309 = "yr26_pJOQOsyJ";
const local_f2afbd36 = "yr26_3UEkAETZ";
const local_f545f326 = "yr26_gX0ZMo-j";
const local_89af04bf = "yr26_TEQmxBJJ";
const local_34738414 = "yr26_0aRQfRsW";
const local_5c7cd1e6 = "yr26_o7-H10jY";
const local_ea0273ff = "yr26_LGYRudpT";
const local_c68a83b8 = "yr26_p5rpfR9i";
const local_a52dd844 = "yr26_-ptDryg9";
const local_337ddd96 = "yr26_1-8kNRTg";
const symbol_003 = {
  modal: local_ee089309,
  header: local_f2afbd36,
  snapshot: local_f545f326,
  poster: local_89af04bf,
  status: local_34738414,
  srOnly: local_5c7cd1e6,
  snapshotBody: local_ea0273ff,
  snapshotByline: local_c68a83b8,
  snapshotText: local_a52dd844,
  snapshotImage: local_337ddd96,
};
const local_a05debf2 = "yr26_SWI6I0qD";
const local_743caf7a = "yr26_PQEvCknv";
const local_2218c5a8 = "yr26_oJ8fQF61";
const local_856bf94a = "yr26_v1ma8C1d";
const local_eb38792d = "yr26_JfFsWFBI";
const local_d7c14dbb = "yr26_QKBe-fLF";
const local_be2f7d6b = {
  shortDate: local_a05debf2,
  fullDate: local_743caf7a,
  author: local_2218c5a8,
  counts: local_856bf94a,
  pictures: local_eb38792d,
  note: local_d7c14dbb,
};
function fn_30f50c58(arg, arg_2, arg_3) {
  if (arg.id !== arg_2 || arg.author.id !== arg_3) {
    return [];
  }
  const local = [];
  for (const local of arg.attachments) {
    if (local.type !== "image" && local.type !== "media") {
      continue;
    }
    const local = local.type === "media" ? local.media : local;
    if (!(
      local?.type !== "image" ||
      local.spoiler ||
      local.spoiler ||
      !local.url
    )) {
      local.push({
        src: local.thumbnailUrl || local.url,
        full: local.url,
      });
    }
  }
  return local;
}
function fn_b0862805({ image: arg, alt: arg_2 }) {
  const [local, local_2] = imported_9(arg.src);
  if (local) {
    return imported_8(fn_19c038a6, {
      className: symbol_003.snapshotImage,
      alt: arg_2,
      src: local,
      fullSrc: arg.full,
      onError: () => local_2(local === arg.full ? "" : arg.full),
      showZoomHint: true,
    });
  }
  return imported_8("small", {
    className: local_be2f7d6b.note,
    children: "Фото не загрузилось",
  });
}
function fn_a7947d72({ id: arg, owner: arg_2, empty: arg_3 }) {
  const [local, local_2] = imported_9();
  imported_10(() => {
    const local = new AbortController();
    const local_2 = {
      skipErrorToast: true,
      signal: local.signal,
    };
    imported_31
      .getPost(arg, local_2)
      .then((arg) => {
        if (!local.signal.aborted) {
          local_2(fn_30f50c58(arg, arg, arg_2));
        }
      })
      .catch(() => {
        if (!local.signal.aborted) {
          local_2(null);
        }
      });
    return () => local.abort();
  }, [arg, arg_2]);
  if (local?.length) {
    return imported_8("div", {
      className: local_be2f7d6b.pictures,
      "data-post-pictures": local.length,
      children: local.map((arg, arg_2) =>
        imported_8(
          fn_b0862805,
          {
            image: arg,
            alt:
              local.length === 1
                ? "Фото из твоего поста"
                : `Фото ${arg_2 + 1} из ${local.length}`,
          },
          arg.full + arg_2,
        ),
      ),
    });
  }
  if (arg_3) {
    return imported_8("span", {
      className: local_be2f7d6b.note,
      "data-post-pictures": true,
      role: "status",
      children:
        local === undefined
          ? "Загружаем вложения…"
          : local === null
            ? "Не удалось загрузить вложения"
            : "Вложения можно посмотреть в самом посте",
    });
  }
  return null;
}
const local_39b20d51 = {
  displayName: "Илья Новки",
  username: "nowkie",
  avatar: "🦎",
};
const local_7d0d7386 = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumSignificantDigits: 2,
});
const local_7d0d7386_2 = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 1,
});
function fn_47b22914({ value: arg, animate: arg_2 }) {
  const local = fn_3f5c7448(arg, arg_2, 1900, 600, local_7d0d7386_2);
  return imported_8("span", {
    ref: local,
  });
}
function fn_531acb8a({ post: arg, identity: arg_2, countUp: arg_3 }) {
  const local = arg_2 ?? local_39b20d51;
  const local_2 = arg_2
    ? `/@${encodeURIComponent(local.username)}/post/${arg.id}`
    : local_bf5ec767(arg.id);
  const local_3 = local_72151d15(arg.date);
  return imported_8("div", {
    className: symbol_003.snapshot,
    "data-story-post": true,
    children: [
      imported_8(imported_35, {
        username: local.username,
        src: local.avatar ?? null,
        baseAvatar: arg_2?.baseAvatar,
        size: "sm",
      }),
      imported_8("div", {
        className: symbol_003.snapshotBody,
        children: [
          imported_8("div", {
            className: symbol_003.snapshotByline,
            children: [
              imported_8("span", {
                className: local_be2f7d6b.author,
                children: [
                  imported_8("b", {
                    children: local.displayName || local.username,
                  }),
                  !arg_2 &&
                    imported_8(imported_41, {
                      size: 14,
                    }),
                ],
              }),
              imported_8(fn_002152a6, {
                postUrl: local_2,
                children:
                  arg_2 &&
                  imported_8("time", {
                    className: imported_42.time,
                    dateTime: arg.date,
                    "aria-label": local_3,
                    title: local_3,
                    children: [
                      imported_8("span", {
                        className: local_be2f7d6b.fullDate,
                        children: local_3,
                      }),
                      imported_8("span", {
                        className: local_be2f7d6b.shortDate,
                        children: local_a65a17e5(arg.date, !arg_2),
                      }),
                    ],
                  }),
              }),
            ],
          }),
          arg.text.trim() &&
            imported_8("div", {
              className: `${imported_43.text} ${symbol_003.snapshotText}`,
              children: imported_8(imported_36, {
                text: arg.text,
              }),
            }),
          arg_2 &&
            imported_8(
              fn_a7947d72,
              {
                id: arg.id,
                owner: arg_2.accountId,
                empty: !arg.text.trim(),
              },
              arg_2.accountId + arg.id,
            ),
          arg.image &&
            imported_8(fn_19c038a6, {
              className: symbol_003.snapshotImage,
              src: arg.image,
              fullSrc: arg.fullImage,
              showZoomHint: true,
              alt: `Вложение из поста @${local.username}`,
            }),
        ],
      }),
      [arg.likes, arg.comments, arg.reposts, arg.views].some(
        (arg) => arg !== undefined,
      ) &&
        imported_8("footer", {
          className: local_be2f7d6b.counts,
          children: [
            [arg.likes, imported_44, "Лайки"],
            [arg.comments, imported_48, "Комментарии"],
            [arg.reposts, imported_49, "Репосты"],
            [arg.views, imported_50, "Просмотры"],
          ].map(
            ([arg, arg_2, arg_3]) =>
              arg !== undefined &&
              imported_8(
                "span",
                {
                  className: imported_45.views,
                  "aria-label": `${arg_3}, ${arg}`,
                  children: [
                    imported_8(arg_2, {
                      size: 15,
                    }),
                    arg_3 !== undefined
                      ? imported_8(fn_47b22914, {
                          value: arg,
                          animate: arg_3,
                        })
                      : arg >= 1000000
                        ? imported_8("span", {
                            children: local_7d0d7386.format(arg),
                          })
                        : imported_8(imported_46, {
                            value: arg,
                          }),
                  ],
                },
                arg_3,
              ),
          ),
        }),
    ],
  });
}
const local_4ecba96b = "yr26_JZ3LX7vq";
const local_778c0f62 = "yr26_yrLJ8gdS";
const local_5b7c6d8b = "yr26_-7VSj7-4";
const local_9a866299 = "yr26_a8qJn9FP";
const local_b2c703df = "yr26_QtXeCMCc";
const local_5b54e8da = "yr26_9gEyoHhV";
const local_e0995957 = "yr26_NphrhOSH";
const local_c8d8aaae = "yr26_sRZV74bD";
const local_0d496704 = "yr26_eMjMM6K-";
const local_eec8e6b0 = "yr26_QjzdCxWH";
const local_06767047 = "yr26_grDKDdsy";
const local_ca5811cc = "yr26_I6TRtCRX";
const local_e7291e76 = {
  birthday: local_4ecba96b,
  milestone: local_778c0f62,
  flame: local_5b7c6d8b,
  stamp: local_9a866299,
  brush: local_b2c703df,
  crowd: local_5b54e8da,
  clans: local_e0995957,
  stack: local_c8d8aaae,
  copy: local_0d496704,
  phone: local_eec8e6b0,
  status: local_06767047,
  million: local_ca5811cc,
};
const local_2c91a5ec = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Europe/Moscow",
});
const local_05ada11f_2 = new Intl.DateTimeFormat("ru-RU", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Moscow",
});
function fn_82305ea5({ animate: arg }) {
  const local = fn_3f5c7448(100000, arg, 2300);
  return imported_8("header", {
    className: local_e7291e76.crowd,
    children: [
      imported_8("svg", {
        viewBox: "0 0 300 65",
        "aria-hidden": "true",
        children: Array.from(
          {
            length: 3,
          },
          (arg, arg_2) =>
            imported_8(
              "g",
              {
                transform: `translate(${arg_2 % 2 ? 24 : 12} ${10 + arg_2 * 17})`,
                children: Array.from(
                  {
                    length: 12 - (arg_2 % 2),
                  },
                  (arg, arg_2) =>
                    imported_8(
                      "path",
                      {
                        style: {
                          "--i": arg_2 * 11 + ((arg_2 * 5) % 12),
                        },
                        transform: `translate(${arg_2 * 25})`,
                        d: "M-7 0a7 7 0 1 0 14 0 7 7 0 1 0-14 0M-11 19a11 10 0 0 1 22 0v2h-22z",
                      },
                      arg_2,
                    ),
                ),
              },
              arg_2,
            ),
        ),
      }),
      imported_8("h3", {
        children: [
          imported_8("strong", {
            ref: local,
          }),
          imported_8(fn_3181c2ad, {
            text: "подписчиков у Новки",
          }),
        ],
      }),
    ],
  });
}
function fn_9b67144f() {
  return imported_8("div", {
    className: local_e7291e76.clans,
    "aria-hidden": "true",
    children: [
      imported_8("span", {
        className: imported_45.capturedEmoji,
        children: "🦎",
      }),
      imported_8("span", {
        children: "🐸",
      }),
      imported_8("span", {
        className: imported_45.capturedText,
        children: "Пост захвачен",
      }),
    ],
  });
}
const local_39fedc56 = new Intl.NumberFormat("ru-RU", {
  minimumIntegerDigits: 2,
});
function fn_6086134e({ date: arg, animate: arg_2 }) {
  const [local, local_2] = local_05ada11f_2
    .format(new Date(arg))
    .split(":")
    .map(Number);
  const local_3 = fn_3f5c7448(local, arg_2, 1200, 300, local_39fedc56);
  const local_4 = fn_3f5c7448(local_2, arg_2, 1300, 410, local_39fedc56);
  return imported_8("time", {
    dateTime: arg,
    children: [
      imported_8("span", {
        ref: local_3,
      }),
      ":",
      imported_8("span", {
        ref: local_4,
      }),
    ],
  });
}
function fn_632fcb36({ animate: arg }) {
  const local = fn_3f5c7448(1000000, arg, 1800, 330);
  return imported_8("h3", {
    className: local_e7291e76.million,
    children: [
      imported_8("strong", {
        ref: local,
      }),
      "./recap-story.js",
      imported_8(fn_3181c2ad, {
        text: "постов",
      }),
    ],
  });
}
function fn_6b5ee748({ item: arg, animate: arg_2 }) {
  const {
    kind: local,
    title: local_2,
    description: local_3,
    date: local_4,
  } = arg;
  const local_5 = imported_8(fn_531acb8a, {
    post: arg,
    countUp: local === "first-meme" ? arg_2 : undefined,
  });
  const local_6 = imported_8("time", {
    className: local_e7291e76.stamp,
    dateTime: local_4,
    children: local_2c91a5ec.format(new Date(local_4)).replace(/\s+г\.$/, ""),
  });
  const local_7 = imported_8("time", {
    dateTime: local_4,
    children: local_05ada11f_2.format(new Date(local_4)),
  });
  const local_8 = imported_8(fn_8f2d48fb, {
    title: local_2,
    children:
      local === "first-meme"
        ? local_3.replace("{time}", local_05ada11f_2.format(new Date(local_4)))
        : local_3,
  });
  return imported_8("div", {
    className: local_e7291e76.milestone,
    "data-moment": local,
    children: [
      local !== "first-meme" && local_6,
      local === "first-itd"
        ? imported_8(imported_7, {
            children: [
              imported_8(fn_6086134e, {
                date: local_4,
                animate: arg_2,
              }),
              local_8,
              local_5,
            ],
          })
        : local === "first-meme"
          ? imported_8(imported_7, {
              children: [
                imported_8("div", {
                  className: local_e7291e76.stack,
                  children: [
                    [0, 1].map((arg) =>
                      imported_8(
                        "div",
                        {
                          className: local_e7291e76.copy,
                          "aria-hidden": "true",
                          children: imported_8("img", {
                            src: arg.image,
                            alt: "",
                          }),
                        },
                        arg,
                      ),
                    ),
                    local_5,
                  ],
                }),
                local_6,
                local_8,
              ],
            })
          : local === "followers"
            ? imported_8(imported_7, {
                children: [
                  imported_8(fn_82305ea5, {
                    animate: arg_2,
                  }),
                  local_5,
                ],
              })
            : local === "million"
              ? imported_8(imported_7, {
                  children: [
                    imported_8(fn_632fcb36, {
                      animate: arg_2,
                    }),
                    local_5,
                    imported_8("p", {
                      children: imported_8(fn_3181c2ad, {
                        text: local_3,
                      }),
                    }),
                  ],
                })
              : local === "android" || local === "ios"
                ? imported_8(imported_7, {
                    children: [
                      local_8,
                      imported_8("div", {
                        className: local_e7291e76.phone,
                        children: [
                          imported_8("div", {
                            className: local_e7291e76.status,
                            children: [local_7, imported_8(imported_17, {})],
                          }),
                          local_5,
                        ],
                      }),
                    ],
                  })
                : imported_8(imported_7, {
                    children: [
                      local_8,
                      local === "drawing" &&
                        imported_8("svg", {
                          className: local_e7291e76.brush,
                          viewBox: "0 0 300 24",
                          "aria-hidden": "true",
                          children: imported_8("path", {
                            pathLength: 1,
                            d: "M4 14Q158 -6 291 9Q158 8 87 20",
                          }),
                        }),
                      local_5,
                      local === "clans" && imported_8(fn_9b67144f, {}),
                    ],
                  }),
    ],
  });
}
function fn_38845588() {
  const [local, local_2] = imported_9(true);
  return imported_8("div", {
    className: local_e7291e76.birthday,
    children: [
      imported_8("button", {
        type: "button",
        "data-interactive": true,
        "aria-label": local ? "Задуть свечу" : "Зажечь свечу",
        onClick: () => local_2(!local),
        children: imported_8("svg", {
          viewBox: "0 0 64 56",
          "shape-rendering": "crispEdges",
          "aria-hidden": "true",
          children: [
            local &&
              imported_8("g", {
                className: local_e7291e76.flame,
                children: [
                  imported_8("path", {
                    fill: "#ffae55",
                    d: "M31 1h2v4h2v3h2v6h-2v2h-6v-2h-2V9h2V6h2z",
                  }),
                  imported_8("path", {
                    fill: "#fff3ad",
                    d: "M31 8h2v3h1v4h-4v-4h1z",
                  }),
                ],
              }),
            imported_8("path", {
              fill: "#fdf3dc",
              d: "M31 16h2v4h-2zM25 23h3v-2h2v-2h5v12h-6v-7h-4zM9 35h46v16H9z",
            }),
            imported_8("path", {
              fill: "#f79691",
              d: "M9 41h46v4H9zM9 48h46v3H9zM29 26l6-3v3l-6 3z",
            }),
            imported_8("path", {
              fill: "#f5bf62",
              d: "M3 51h58v2h-4v2H7v-2H3z",
            }),
            imported_8("path", {
              fill: "#fff9ea",
              d: "M7 32h3v-2h44v2h3v6h-4v2h-4v-3h-7v6h-4v-6H27v2h-5v-2h-5v5h-4v-5H7z",
            }),
            imported_8("path", {
              fill: "#fa6474",
              d: "M12 31v-5h2v-2h4v2h2v5zm32 0v-5h2v-2h4v2h2v5z",
            }),
          ],
        }),
      }),
      imported_8("h3", {
        children: imported_8(fn_3181c2ad, {
          text: "День рождения ИТД",
        }),
      }),
      imported_8("time", {
        dateTime: "2025-12-16",
        children: [
          "16 декабря ",
          imported_8("span", {
            children: "2025",
          }),
        ],
      }),
      imported_8("p", {
        children: imported_8(fn_3181c2ad, {
          text: "В этот вечер Новки написал первый пост в ИТД",
        }),
      }),
    ],
  });
}
const local_6e4d49d5 = "yr26_XiLMSpJY";
const local_00fdd017 = "yr26_gPqYluNI";
const local_4ae1eafe_2 = {
  stats: local_6e4d49d5,
  views: local_00fdd017,
};
function fn_2b0f5946({ value: arg, animate: arg_2, delay: arg_3 = 550 }) {
  const local = fn_3f5c7448(arg, arg_2, 1700, arg_3);
  return imported_8("strong", {
    ref: local,
    style: {
      "--digits": Math.max(4, String(arg).length),
    },
    children: local_fde36742.format(arg),
  });
}
function fn_67eba5a7({ emoji: arg, count: arg_2, animate: arg_3 }) {
  const local = fn_3f5c7448(arg_2, arg_3, 1300, 1680);
  const [local_2, local_3] = imported_9(0);
  return imported_8(imported_7, {
    children: [
      imported_8("button", {
        type: "button",
        "data-interactive": true,
        onClick: () => local_3(local_2 + 1),
        "aria-label": `Запустить салют из ${arg}`,
        children: [
          arg,
          local_2 > 0 &&
            imported_8(
              "span",
              {
                "aria-hidden": "true",
                children: Array.from(
                  {
                    length: 10,
                  },
                  (arg, arg_2) =>
                    imported_8(
                      "i",
                      {
                        style: {
                          rotate: `${arg_2 * 36}deg`,
                        },
                        children: arg,
                      },
                      arg_2,
                    ),
                ),
              },
              local_2,
            ),
        ],
      }),
      imported_8("p", {
        children: [
          imported_8("b", {
            children: [
              imported_8("span", {
                ref: local,
              }),
              "./recap-story.js",
              fn_78050863(arg_2, ["раз", "раза", "раз"]),
            ],
          }),
          "./recap-story.js",
          imported_8(fn_3181c2ad, {
            text: "в постах и комментариях",
          }),
        ],
      }),
    ],
  });
}
function fn_8c751ce5({
  kind: arg,
  title: arg_2,
  recap: arg_3,
  animate: arg_4,
}) {
  const {
    postViews: local,
    newFollowers: local_2,
    favoriteEmoji: local_3,
  } = arg_3;
  return imported_8("div", {
    className: local_4ae1eafe_2.stats,
    "data-stat": arg,
    children: [
      imported_8(fn_8f2d48fb, {
        title: arg_2,
        children: null,
      }),
      arg === "reach" &&
        imported_8(imported_7, {
          children: [
            local != null &&
              imported_8("div", {
                className: local_4ae1eafe_2.views,
                children: [
                  imported_8(imported_50, {
                    size: 62,
                  }),
                  imported_8(fn_2b0f5946, {
                    value: local,
                    animate: arg_4,
                  }),
                  imported_8(fn_3181c2ad, {
                    text: `${fn_78050863(local, ["просмотр", "просмотра", "просмотров"])} твоих постов`,
                  }),
                ],
              }),
            local != null &&
              arg_3.posts > 0 &&
              imported_8("p", {
                children: [
                  imported_8(fn_3181c2ad, {
                    text: "В среднем на пост",
                  }),
                  "./recap-story.js",
                  imported_8("b", {
                    children: local_fde36742.format(
                      Math.round(local / arg_3.posts),
                    ),
                  }),
                ],
              }),
            local_2 != null &&
              imported_8("p", {
                children: [
                  imported_8(fn_2b0f5946, {
                    value: local_2,
                    animate: arg_4,
                    delay: 1680,
                  }),
                  "./recap-story.js",
                  imported_8(fn_3181c2ad, {
                    text: `${fn_78050863(local_2, ["новый подписчик", "новых подписчика", "новых подписчиков"])} за год`,
                  }),
                ],
              }),
          ],
        }),
      arg === "emoji" &&
        local_3 &&
        imported_8(fn_67eba5a7, {
          ...local_3,
          animate: arg_4,
        }),
    ],
  });
}
const local_5d3bbb06 = {
  k: "#1b1530",
  w: "#ffffff",
  y: "#ffd75e",
  o: "#ff9f43",
  r: "#e5484d",
  p: "#ff8fb1",
  b: "#4aa3ff",
  d: "#1d5fd1",
  g: "#5ed17a",
  n: "#8a5a3c",
  s: "#c9d3e6",
  c: "#3a3a46",
};
const local_e3f87f6f = (arg) =>
  [
    "................",
    "..kkkk....kkkk..",
    ".k____k..k____k.",
    "k__ww__kk______k",
    "k__w___________k",
    "k______________k",
    "k______________k",
    ".k____________k.",
    "..k__________k..",
    "...k________k...",
    "....k______k....",
    ".....k____k.....",
    "......k__k......",
    ".......kk.......",
  ].map((arg) => arg.replaceAll("_", arg));
const local_ad1891ae = {
  "Прописка в ИТД": [
    "................",
    ".......kk.......",
    "......krrk......",
    ".....krrrrk.....",
    "....krrrrrrk....",
    "...krrrrrrrrk...",
    "..krrrrrrrrrrk..",
    ".kkkkkkkkkkkkkk.",
    "..kwwwwwwwwwwk..",
    "..kwbbwwwwnnwk..",
    "..kwbbwwwwnnwk..",
    "..kwwwwwwwnnwk..",
    "..kwwwwwwwnnwk..",
    "..kwwwwwwwnnwk..",
    "..kkkkkkkkkkkk..",
  ],
  "Местная знаменитость": [
    ".......kk.......",
    "......kyyk......",
    "......kyyk......",
    ".....kyyyyk.....",
    "kkkkkkyyyykkkkkk",
    "kyyyyyyyyyyyyyyk",
    ".kyyyyywwyyyyyk.",
    "..kyyyyywyyyyk..",
    "...kyyyyyyyyk...",
    "...kyyyyyyyyk...",
    "..kyyyyyyyyyyk..",
    "..kyyykkkkyyyk..",
    ".kyyyk....kyyyk.",
    ".kyyk......kyyk.",
    ".kkk........kkk.",
  ],
  "Без выходных": [
    "......k.........",
    ".....kok........",
    ".....kook.......",
    "....koook...k...",
    "....kooook.kok..",
    "...koooooookook.",
    "...kooooooooook.",
    "..kooooyyoooook.",
    "..koooyyyyooook.",
    "..kooyyyyyyoook.",
    "..kooyywwyyoook.",
    "..kooyywwwyyok..",
    "...koyywwwyyok..",
    "....kyywwwyyk...",
    ".....kkkkkkk....",
  ],
  "Один пост, и тот хит": [
    "................",
    ".....kkkkkk.....",
    "...kkrrrrrrkk...",
    "..krrwwwwwwrrk..",
    "..krwwrrrrwwrk..",
    ".krrwrrwwrrwrrk.",
    ".krwwrwwwwrwwrk.",
    ".krwrrwkkwrrwrk.",
    ".krwrrwkkwrrwrk.",
    ".krwwrwwwwrwwrk.",
    ".krrwrrwwrrwrrk.",
    "..krwwrrrrwwrk..",
    "..krrwwwwwwrrk..",
    "...kkrrrrrrkk...",
    ".....kkkkkk.....",
  ],
  "Вот это залетело": [
    ".......kk.......",
    "......kwwk......",
    ".....kwwwwk.....",
    ".....kwbbwk.....",
    ".....kwbbwk.....",
    ".....kwwwwk.....",
    "....kkwwwwkk....",
    "...krkwwwwkrk...",
    "..krrkwwwwkrrk..",
    "..krkkkkkkkkrk..",
    "..kk.kooook.kk..",
    ".....kyooyk.....",
    "......kyyk......",
    "......koyk......",
    ".......kk.......",
  ],
  "Любимчик ленты": local_e3f87f6f("y"),
  "Я только в комменты": [
    "................",
    "..kkkkkkkkkkkk..",
    ".kwwwwwwwwwwwwk.",
    "kwwwwwwwwwwwwwwk",
    "kwwkkwwkkwwkkwwk",
    "kwwkkwwkkwwkkwwk",
    "kwwwwwwwwwwwwwwk",
    "kwwwwwwwwwwwwwwk",
    ".kwwwwwwwwwwwwk.",
    "..kkkwkkkkkkkk..",
    "....kwk.........",
    "....kk..........",
  ],
  "Есть что добавить": [
    "............kk..",
    "...........kppk.",
    "..........kpppk.",
    ".........ksspk..",
    "........kyyssk..",
    ".......kyyyyk...",
    "......kyyyyk....",
    ".....kyyyyk.....",
    "....kyyyyk......",
    "...knyyyk.......",
    "...knnyk........",
    "..kknnk.........",
    "..kkkk..........",
    ".kk.............",
  ],
  "Своя редакция": [
    "................",
    ".kkkkkkkkkkkkk..",
    ".kwwwwwwwwwwwkk.",
    ".kwkkkkkkkkkwkwk",
    ".kwwwwwwwwwwwkwk",
    ".kwkkkkwwsswwkwk",
    ".kwwwwwwwsswwkwk",
    ".kwkkkkwwwwwwkwk",
    ".kwwwwwwkkkkwkwk",
    ".kwkkkkwwwwwwkwk",
    ".kwwwwwwkkkkwkwk",
    ".kwwwwwwwwwwwkwk",
    ".kkkkkkkkkkkkkkk",
  ],
  "Пост за постом": [
    "................",
    ".....kkkkkkkkk..",
    ".....kwwwwwwwk..",
    "...kkkkkkkkkwk..",
    "...kwwwwwwwkwk..",
    ".kkkkkkkkkkkwk..",
    ".kwwwwwwwwwkkk..",
    ".kwkkkkkwwwk....",
    ".kwwwwwwwwwk....",
    ".kwkkkkkkwwk....",
    ".kwwwwwwwwwk....",
    ".kbbwwwwwwwk....",
    ".kkkkkkkkkkk....",
  ],
  "Охотник за мемами": [
    "....kkkkkkkk....",
    "..kkyyyyyyyykk..",
    ".kyyyyyyyyyyyyk.",
    ".kyykkyyyykkyyk.",
    "kyykyykyykyykyyk",
    "bkyyyyyyyyyyyykb",
    "bbyyyyyyyyyyyybb",
    "kyykkkkkkkkkkyyk",
    "kyykwwwwwwwwkyyk",
    "kyykrrrrrrrrkyyk",
    ".kyykrrrrrrkyyk.",
    ".kyyykkkkkkyyyk.",
    "..kkyyyyyyyykk..",
    "....kkkkkkkk....",
  ],
  "Смотри, что нашёл": [
    "................",
    "................",
    "................",
    "..kkkk....kkkk..",
    ".kwwwwk..kwwwwk.",
    "kwwwwwwkkwwwwwwk",
    "kwwwkkwkkwwwkkwk",
    "kwwwkkwkkwwwkkwk",
    "kwwwkkwkkwwwkkwk",
    "kwwwwwwkkwwwwwwk",
    ".kwwwwk..kwwwwk.",
    "..kkkk....kkkk..",
  ],
  "Сердечек не жалко": local_e3f87f6f("r"),
  "Всегда на связи": [
    "................",
    "....kkkkkkkk.kk.",
    "....kcccccckkrrk",
    "....kcbbbbckkrrk",
    "....kcbwwbck.kk.",
    "....kcbbbbck....",
    "....kcbwbbck....",
    "....kcbbbbck....",
    "....kcbwwbck....",
    "....kcbbbbck....",
    "....kcbbbbck....",
    "....kcccccck....",
    "....kccwwcck....",
    "....kkkkkkkk....",
  ],
  "Проба пера": [
    "............kk..",
    "..........kkwk..",
    ".........kwwwk..",
    "........kwwswk..",
    ".......kwwswwk..",
    "......kwwswwk...",
    ".....kwwswwk....",
    "....kwwswwk.....",
    "...kwwswwk......",
    "...kwswwk.......",
    "...kswkk........",
    "..ksk...........",
    ".kk.............",
  ],
  "Молча лайкнул": [
    "....kkkkkkkk....",
    "..kkyyyyyyyykk..",
    ".kyyyyyyyyyyyyk.",
    ".kyyyyyyyyyyyyk.",
    "kyykkkyyyykkkyyk",
    "kyyyyyyyyyyyyyyk",
    "kyyyyykookyyyyyk",
    "kyyyyykookyyyyyk",
    "kyykkkkookkkkyyk",
    ".kyyyykookyyyyk.",
    ".kyyyykookyyyyk.",
    "..kkyykookyykk..",
    "....kkkookkk....",
    "......kkkk......",
  ],
  "Генератор обсуждений": [
    ".kkkkkkkk.......",
    "kwwwwwwwwk......",
    "kwkkwkkwwk......",
    "kwwwwwwwwk......",
    "kwwkkkkkkkkkk...",
    ".kkkkbbbbbbbbk..",
    "...kbbbbbbbbbbk.",
    "...kbwwbwwbwwbk.",
    "...kbbbbbbbbbbk.",
    "....kbbbbbbbbk..",
    ".....kkkkkkbk...",
    "..........kbk...",
    "...........kk...",
  ],
  "Душа сообщества": [
    "................",
    "......kkkk......",
    ".....kyyyyk.....",
    "..kk.kyyyyk.kk..",
    ".kbbkkyyyykkrrk.",
    ".kbbk.kkkk.krrk.",
    "..kk.kyyyyk.kk..",
    ".kbbkyyyyyykrrk.",
    "kbbbkyyyyyykrrrk",
    "kbbbkyyyyyykrrrk",
    "kkkkkkkkkkkkkkkk",
  ],
  "Главный собеседник": [
    "....k..k..k.....",
    ".....k..k..k....",
    "....k..k..k.....",
    "................",
    ".kkkkkkkkkkkk...",
    ".kwwwwwwwwwwkkk.",
    ".kwnnnnnnnnwk.k.",
    ".kwwwwwwwwwwk.k.",
    ".kwwwwwwwwwwkkk.",
    ".kwwwwwwwwwwk...",
    "..kwwwwwwwwk....",
    "...kkkkkkkk.....",
    ".kkkkkkkkkkkkk..",
  ],
  "Автор года": [
    "..kkkkkkkkkkkk..",
    "kkkyyyyyywyyykkk",
    "kykyyyyyywyyykyk",
    "kykyyyyyyyyyykyk",
    ".kkyyyyyyyyyykk.",
    "...kyyyyyyyyk...",
    "....kyyyyyyk....",
    ".....kkyykk.....",
    "......kyyk......",
    "......kyyk......",
    "....kkkkkkkk....",
    "....knnnnnnk....",
    "....kkkkkkkk....",
  ],
  "Находка для ленты": [
    "................",
    "...kkkkkkkkkk...",
    "..kbbwbbbbwbbk..",
    ".kbbwbbbbbbwbbk.",
    "kkkkkkkkkkkkkkkk",
    ".kbbbbwbbwbbbbk.",
    "..kbbbbwwbbbbk..",
    "...kbbbbbbbbk...",
    "....kbbbbbbk....",
    ".....kbbbbk.....",
    "......kbbk......",
    ".......kk.......",
  ],
  "Щедрый на лайки": local_e3f87f6f("p").map((arg, arg_2) => {
    if (arg_2 === 6) {
      return arg.replaceAll("p", "y");
    }
    return (
      arg.slice(0, 7) +
      (arg[7] === "p" ? "y" : arg[7]) +
      (arg[8] === "p" ? "y" : arg[8]) +
      arg.slice(9)
    );
  }),
  "Тихий наблюдатель": [
    "..............k.",
    "............kksk",
    "..........kksssk",
    "........kksssskk",
    "......kkssssskk.",
    "....kkdssssskk..",
    "...kddkssskk....",
    "..kdddkkkk......",
    "..kddk.kk.......",
    "...kk..k.k......",
    "......k...k.....",
    ".....k.....k....",
  ],
};
function fn_7b95c883({ rows: arg, className: arg_2 }) {
  const local = [];
  arg.forEach((arg, arg_2) => {
    for (let local = 0; local < arg.length;) {
      let local = local;
      while (arg[local] === arg[local]) {
        local++;
      }
      if (arg[local] !== ".") {
        local.push(
          imported_8(
            "rect",
            {
              x: local,
              y: arg_2,
              width: local - local,
              height: 1,
              fill: local_5d3bbb06[arg[local]],
            },
            `${local}:${arg_2}`,
          ),
        );
      }
      local = local;
    }
  });
  return imported_8("svg", {
    className: arg_2,
    viewBox: `0 0 16 ${Math.max(16, arg.length)}`,
    "shape-rendering": "crispEdges",
    "aria-hidden": "true",
    children: local,
  });
}
const local_6d8e27b7 = "yr26_8SK1U4Ay";
const local_14ad7c42 = "yr26_5DIDMMyT";
const local_11fde173 = "yr26_JwfrbM36";
const local_d1c9b54d = "yr26_U0Cqnzkj";
const local_71158550 = "yr26_ITrwxLPj";
const local_22607f35 = "yr26_EtTNyAQe";
const local_eab43c9e = "yr26_ZJevokxa";
const local_9b64b1e9 = {
  rhythm: local_6d8e27b7,
  peak: local_14ad7c42,
  page: local_11fde173,
  dial: local_d1c9b54d,
  calendar: local_71158550,
  run: local_22607f35,
  months: local_eab43c9e,
};
const local_eeac6be9 = new Intl.DateTimeFormat("sv-SE", {
  year: "numeric",
  month: "2-digit",
  timeZone: "Europe/Moscow",
});
const local_85fbcb00 = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  timeZone: "UTC",
});
const local_42d0e2f2_2 = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const local_d83c81d6 = [
  "Янв",
  "Фев",
  "Мар",
  "Апр",
  "Май",
  "Июн",
  "Июл",
  "Авг",
  "Сен",
  "Окт",
  "Ноя",
  "Дек",
];
const local_4574c640 = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];
const local_1f3a2673 = [
  "понедельникам",
  "вторникам",
  "средам",
  "четвергам",
  "пятницам",
  "субботам",
  "воскресеньям",
];
function fn_2fadc4a1({ hour: arg }) {
  const local = (arg % 12) * 30;
  return imported_8("div", {
    className: local_9b64b1e9.dial,
    "aria-hidden": "true",
    children: imported_8("svg", {
      viewBox: "0 0 120 120",
      children: [
        Array.from(
          {
            length: 12,
          },
          (arg, arg_2) =>
            imported_8(
              "path",
              {
                d: arg_2 % 3 ? "M60 5v6" : "M60 5v11",
                transform: `rotate(${arg_2 * 30} 60 60)`,
              },
              arg_2,
            ),
        ),
        imported_8("g", {
          style: {
            "--from": `${local - 360}deg`,
            transform: `rotate(${local}deg)`,
          },
          children: [
            imported_8("path", {
              d: "M60 60V22",
            }),
            imported_8("circle", {
              cx: "60",
              cy: "16",
              r: "7",
            }),
          ],
        }),
        imported_8("circle", {
          cx: "60",
          cy: "60",
          r: "4",
        }),
      ],
    }),
  });
}
function fn_6a8586ed({ month: arg, streak: arg_2 }) {
  const [local, local_2] = arg.split("-").map(Number);
  const local_3 =
    (new Date(Date.UTC(local, local_2 - 1, 1)).getUTCDay() + 6) % 7;
  const local_4 = new Date(Date.UTC(local, local_2, 0)).getUTCDate();
  let local_5 = 0;
  const local_6 = (arg) => {
    const local = `${arg}-${String(arg + 1).padStart(2, "0")}`;
    return (
      arg >= 0 &&
      arg < local_4 &&
      !!arg_2 &&
      arg_2.days >= 2 &&
      local >= arg_2.start &&
      local <= arg_2.end
    );
  };
  return imported_8("div", {
    className: local_9b64b1e9.calendar,
    "aria-hidden": "true",
    children: [
      local_4574c640.map((arg) =>
        imported_8(
          "b",
          {
            children: arg,
          },
          arg,
        ),
      ),
      Array.from(
        {
          length: local_4,
        },
        (arg, arg_2) => {
          const local = (local_3 + arg_2) % 7;
          const local_2 = local_6(arg_2)
            ? (!local_6(arg_2 - 1) || local === 0 ? "s" : "") +
              (!local_6(arg_2 + 1) || local === 6 ? "e" : "")
            : undefined;
          return imported_8(
            "span",
            {
              "data-run": local_2,
              style: {
                gridColumnStart: arg_2 ? undefined : local_3 + 1,
                "--day": arg_2,
                "--run": local_2 === undefined ? 0 : local_5++,
              },
              children: arg_2 + 1,
            },
            arg_2,
          );
        },
      ),
    ],
  });
}
function fn_f46e2126(arg) {
  const local = local_eeac6be9.format(new Date(arg.startsAt));
  const local_2 = local_eeac6be9.format(new Date(Date.parse(arg.endsAt) - 1));
  const [local_3, local_4] = local.split("-").map(Number);
  const local_5 = [];
  for (let local = 0; local < 24; local++) {
    const local = new Date(Date.UTC(local_3, local_4 - 1 + local))
      .toISOString()
      .slice(0, 7);
    if (local > local_2) {
      break;
    }
    local_5.push(local);
  }
  return local_5;
}
function fn_af83476c({ recap: arg, selected: arg_2, select: arg_3 }) {
  const local = fn_f46e2126(arg);
  const local_2 = new Map(arg.monthlyActivity?.map((arg) => [arg.month, arg]));
  const local_3 = Math.max(
    1,
    ...[...local_2.values()].map((arg) => arg.posts + arg.comments),
  );
  const local_4 = new Set();
  const local_5 = local.indexOf(arg.activeMonth ?? "");
  if (local_5 >= 0) {
    local_4.add(local_5);
  }
  for (const local of [0, local.length - 1, ...local.keys()]) {
    if ([...local_4].every((arg) => Math.abs(arg - local) >= 3)) {
      local_4.add(local);
    }
  }
  return imported_8("figure", {
    className: local_9b64b1e9.months,
    "data-interactive": true,
    children: [
      imported_8("figcaption", {
        children: "Нажми на месяц, чтобы открыть его",
      }),
      imported_8("div", {
        children: local.map((arg, arg_2) => {
          const local = local_2.get(arg);
          const local_2 = local ? local.posts + local.comments : 0;
          return imported_8(
            "button",
            {
              type: "button",
              "aria-pressed": arg_2 === arg,
              "data-peak": arg === arg.activeMonth,
              "aria-label": `${fn_638ce5cc(arg)} ${arg.slice(0, 4)}, ${local_fde36742.format(local_2)}`,
              onClick: () => arg_3(arg),
              children: [
                imported_8("i", {
                  style: {
                    height: `${Math.max(5, (100 * local_2) / local_3)}%`,
                    "--i": arg_2,
                  },
                }),
                imported_8("span", {
                  children:
                    local_4.has(arg_2) &&
                    local_d83c81d6[Number(arg.slice(5)) - 1],
                }),
              ],
            },
            arg,
          );
        }),
      }),
    ],
  });
}
function fn_496c6778({ recap: arg, title: arg_2 }) {
  const {
    streak: local,
    activeMonth: local_2,
    peakWeekday: local_3,
    peakHour: local_4,
  } = arg;
  const local_5 = local && local.days >= 2 ? local : null;
  const [local_6, local_7] = imported_9(
    local_2 ?? local_5?.end.slice(0, 7) ?? null,
  );
  const [local_8, local_9] = imported_9(false);
  const local_10 =
    local_5?.start.slice(0, 4) === local_5?.end.slice(0, 4)
      ? local_85fbcb00
      : local_42d0e2f2_2;
  const local_11 =
    local_6 && arg.monthlyActivity?.length
      ? (arg.monthlyActivity.find((arg) => arg.month === local_6) ?? {
          posts: 0,
          comments: 0,
        })
      : undefined;
  return imported_8("div", {
    className: local_9b64b1e9.rhythm,
    "data-picked": local_8 || undefined,
    children: [
      imported_8(fn_8f2d48fb, {
        title: arg_2,
        children: null,
      }),
      fn_ad17c6ed(arg) &&
        imported_8("div", {
          className: local_9b64b1e9.peak,
          children: [
            imported_8(fn_2fadc4a1, {
              hour: local_4,
            }),
            imported_8("p", {
              children: [
                imported_8("b", {
                  children: [
                    "Что ты делал в ",
                    local_4,
                    ":00 по ",
                    local_1f3a2673[local_3 - 1],
                    "?",
                  ],
                }),
                imported_8("span", {
                  children:
                    "В этот час ты чаще всего писал посты и комментарии",
                }),
              ],
            }),
          ],
        }),
      local_6 &&
        imported_8("div", {
          className: local_9b64b1e9.page,
          "aria-live": "polite",
          children: [
            imported_8("header", {
              children: [
                imported_8("time", {
                  dateTime: local_6,
                  children: [
                    fn_638ce5cc(local_6),
                    imported_8("span", {
                      children: local_6.slice(0, 4),
                    }),
                  ],
                }),
                local_6 === local_2 &&
                  imported_8("small", {
                    children: "Самый активный месяц",
                  }),
                local_11 &&
                  imported_8("p", {
                    children: [
                      local_fde36742.format(local_11.posts),
                      "./recap-story.js",
                      fn_78050863(local_11.posts, ["пост", "поста", "постов"]),
                      " и ",
                      local_fde36742.format(local_11.comments),
                      "./recap-story.js",
                      fn_78050863(local_11.comments, [
                        "комментарий",
                        "комментария",
                        "комментариев",
                      ]),
                    ],
                  }),
              ],
            }),
            imported_8(fn_6a8586ed, {
              month: local_6,
              streak: local_5,
            }),
          ],
        }),
      local_6 &&
        local_5 &&
        imported_8("p", {
          className: local_9b64b1e9.run,
          children: [
            imported_8("i", {}),
            imported_8("b", {
              children: [
                local_fde36742.format(local_5.days),
                "./recap-story.js",
                fn_78050863(local_5.days, ["день", "дня", "дней"]),
                " подряд",
              ],
            }),
            "./recap-story.js",
            "ты писал, ставил лайки или делал репосты, с ",
            local_10.format(new Date(local_5.start)),
            " по ",
            local_10.format(new Date(local_5.end)),
          ],
        }),
      !!arg.monthlyActivity?.length &&
        local_6 &&
        imported_8(fn_af83476c, {
          recap: arg,
          selected: local_6,
          select: (arg) => {
            local_9(true);
            local_7(arg);
          },
        }),
    ],
  });
}
const local_e9c8aa31 = "yr26_ZE-HxGe3";
const local_f87217a9 = "yr26_x1Wddap1";
const local_512e09a6 = "yr26_PmuQS3VB";
const local_1a72603f = "yr26_FgYf2Z7u";
const local_857f8c75 = "yr26_ltx5Bixb";
const local_d12c63c1 = "yr26_UDFF9bzt";
const local_a4da2ba4 = {
  writing: local_e9c8aa31,
  hero: local_f87217a9,
  total: local_512e09a6,
  months: local_1a72603f,
  line: local_857f8c75,
  facts: local_d12c63c1,
};
const local_2293605f_2 = (arg) => local_fde36742.format(arg);
const local_763dad94 = [
  "январе",
  "феврале",
  "марте",
  "апреле",
  "мае",
  "июне",
  "июле",
  "августе",
  "сентябре",
  "октябре",
  "ноябре",
  "декабре",
];
const local_893e4685_2 = new Intl.NumberFormat("ru-RU", {
  notation: "compact",
  maximumSignificantDigits: 2,
});
function fn_beadd6dd(arg) {
  if (arg.posts === 0) {
    return "В этом году ты обошёлся без своих постов";
  }
  const local = arg.monthlyActivity ?? [];
  const local_2 = local.reduce((arg, arg_2) => Math.max(arg, arg_2.posts), 0);
  const local_3 = local.filter((arg) => arg.posts === local_2);
  if (local_2 > 0 && local_3.length === 1) {
    const local = local_763dad94[Number(local_3[0].month.slice(5)) - 1];
    if (local) {
      return `Больше всего постов в ${local} (${local_2293605f_2(local_2)})`;
    }
  }
  return null;
}
function fn_0b2b4339({ recap: arg }) {
  const local = arg.monthlyActivity;
  if (!local || local.length < 2 || !arg.posts) {
    return null;
  }
  const local_2 = Math.max(1, ...local.map((arg) => arg.posts));
  return imported_8("div", {
    className: local_a4da2ba4.months,
    "aria-label": "Посты по месяцам",
    children: local.map(({ month: arg, posts: arg_2 }, arg_3) => {
      const local = fn_638ce5cc(arg) ?? arg;
      return imported_8(
        "div",
        {
          title: `${local} ${arg.slice(0, 4)}, ${local_2293605f_2(arg_2)}`,
          "data-peak": arg_2 === local_2 || undefined,
          children: [
            imported_8("b", {
              children:
                arg_2 === local_2
                  ? arg_2 > 9999
                    ? local_893e4685_2.format(arg_2)
                    : local_2293605f_2(arg_2)
                  : "",
            }),
            imported_8("i", {
              style: {
                "--h": arg_2 / local_2,
                "--i": arg_3,
              },
            }),
            imported_8("time", {
              dateTime: arg,
              children: local.slice(0, local.length > 6 ? 1 : 3),
            }),
          ],
        },
        arg,
      );
    }),
  });
}
const local_045e6c86 = {
  posts: ["пост", "поста", "постов"],
  comments: ["комментарий", "комментария", "комментариев"],
  reposts: ["репост", "репоста", "репостов"],
  likes: ["лайк", "лайка", "лайков"],
};
function fn_ead336db({
  value: arg,
  words: arg_2,
  delay: arg_3,
  animate: arg_4,
}) {
  const local = fn_3f5c7448(arg, arg_4, 900, arg_3);
  return imported_8(imported_7, {
    children: [
      imported_8("b", {
        ref: local,
      }),
      "./recap-story.js",
      fn_78050863(arg, arg_2),
    ],
  });
}
function fn_322bd5f9({ items: arg }) {
  return imported_8(imported_7, {
    children: arg.map((arg, arg_2) =>
      imported_8(
        imported_7,
        {
          children: [
            arg_2 > 0 && (arg_2 === arg.length - 1 ? " и " : ", "),
            arg,
          ],
        },
        arg_2,
      ),
    ),
  });
}
function fn_0738b0fc(arg) {
  const local = Math.round(arg * 10) / 10;
  return `${local.toLocaleString("ru-RU")} ${Number.isInteger(local) ? fn_78050863(local, ["раз", "раза", "раз"]) : "раза"}`;
}
function fn_b7920951({
  recap: arg,
  title: arg_2,
  identity: arg_3,
  animate: arg_4,
}) {
  const {
    posts: local,
    comments: local_2,
    reposts: local_3,
    likesGiven: local_4,
    likesReceived: local_5,
    commentsReceived: local_6,
    repostsReceived: local_7,
    repostTags: local_8,
  } = arg;
  const local_9 = [
    {
      key: "posts",
      value: local,
    },
    {
      key: "comments",
      value: local_2,
    },
    {
      key: "reposts",
      value: local_3,
    },
    {
      key: "likes",
      value: local_4,
    },
  ];
  const local_10 =
    local > 0
      ? local_9[0]
      : local_9.slice(1).reduce((arg, arg_2) => {
          if (arg_2.value > arg.value) {
            return arg_2;
          }
          return arg;
        }, local_9[0]);
  const local_11 = local_9
    .slice(1)
    .filter((arg) => arg !== local_10 && arg.value > 0);
  const local_12 = fn_3f5c7448(local_10.value, arg_4, 1400, 700);
  const local_13 = [
    {
      value: local_5,
      words: local_045e6c86.likes,
      tail: " на твоих постах",
    },
    {
      value: local_6 ?? 0,
      words: local_045e6c86.comments,
      tail: " под твоими постами",
    },
    {
      value: local_7 ?? 0,
      words: local_045e6c86.reposts,
      tail: " твоих постов",
    },
  ].filter((arg) => arg.value > 0);
  const local_14 =
    local > 0 && local_2 > local * 1.1 ? fn_0738b0fc(local_2 / local) : null;
  const local_15 = local_8?.slice(0, 3) ?? [];
  return imported_8("div", {
    className: local_a4da2ba4.writing,
    children: [
      imported_8(fn_8f2d48fb, {
        title: arg_2,
        children: fn_beadd6dd(arg),
      }),
      imported_8("section", {
        className: local_a4da2ba4.hero,
        children: [
          imported_8("header", {
            children: [
              imported_8(imported_35, {
                src: arg_3.avatar ?? null,
                baseAvatar: arg_3.baseAvatar,
                username: arg_3.username,
                size: "sm",
              }),
              imported_8("b", {
                children: arg_3.displayName || arg_3.username,
              }),
              imported_8("span", {
                children: "за год",
              }),
            ],
          }),
          imported_8("p", {
            className: local_a4da2ba4.total,
            "data-digits":
              String(local_10.value).length > 5 ? "long" : undefined,
            children: [
              imported_8("strong", {
                ref: local_12,
              }),
              "./recap-story.js",
              fn_78050863(local_10.value, local_045e6c86[local_10.key]),
            ],
          }),
          local_10.key === "posts" &&
            imported_8(fn_0b2b4339, {
              recap: arg,
            }),
        ],
      }),
      local_11.length > 0 &&
        imported_8("p", {
          className: local_a4da2ba4.line,
          style: {
            "--d": 0,
          },
          children: [
            "А ещё ",
            imported_8(fn_322bd5f9, {
              items: local_11.map((arg, arg_2) =>
                imported_8(
                  fn_ead336db,
                  {
                    value: arg.value,
                    words: local_045e6c86[arg.key],
                    delay: 1200 + arg_2 * 120,
                    animate: arg_4,
                  },
                  arg.key,
                ),
              ),
            }),
          ],
        }),
      local_13.length > 0 &&
        imported_8("p", {
          className: local_a4da2ba4.line,
          style: {
            "--d": 1,
          },
          children: [
            "Тебе в ответ ",
            imported_8(fn_322bd5f9, {
              items: local_13.map((arg) =>
                imported_8(
                  "span",
                  {
                    children: [
                      imported_8("b", {
                        children: local_2293605f_2(arg.value),
                      }),
                      "./recap-story.js",
                      fn_78050863(arg.value, arg.words) + arg.tail,
                    ],
                  },
                  arg.tail,
                ),
              ),
            }),
          ],
        }),
      (local_14 || local_15.length > 0) &&
        imported_8("ul", {
          className: local_a4da2ba4.facts,
          children: [
            local_14 &&
              imported_8("li", {
                children: ["Комментариев в ", local_14, " больше, чем постов"],
              }),
            local_15.length > 0 &&
              imported_8("li", {
                children: [
                  "В репостах чаще всего ",
                  local_15
                    .map(
                      (arg) => `#${arg.name} (${local_2293605f_2(arg.count)})`,
                    )
                    .join(", "),
                ],
              }),
          ],
        }),
    ],
  });
}
const local_f60fafcd = "yr26_adt9M8-m";
const local_3f79a671 = "yr26_FbGBLVyS";
const local_9c3e90fe = "yr26_gAdbQaJR";
const local_f97a3963 = "yr26_nj1zJ1kV";
const local_4534ff83 = "yr26_KDGOKwwe";
const local_28b58a1d = "yr26_-Asrs2kH";
const local_2c7d691f = "yr26_eXz7IQRp";
const local_7bac7961 = "yr26_JEpXxjs-";
const local_c6c6450f = "yr26_Jzi3eJC2";
const local_7ef2b7e4 = "yr26_rKBT3bvf";
const local_9d382cde = {
  award: local_f60fafcd,
  posts: local_3f79a671,
  likes: local_9c3e90fe,
  firstTime: local_f97a3963,
  welcome: local_4534ff83,
  profile: local_28b58a1d,
  leaf: local_2c7d691f,
  since: local_7bac7961,
  queue: local_c6c6450f,
  you: local_7ef2b7e4,
};
const local_2293605f_3 = (arg) => local_fde36742.format(arg);
const local_c37dd738_2 = new Intl.DateTimeFormat("ru-RU", {
  month: "long",
  timeZone: "UTC",
});
const local_c37dd738_3 = new Intl.DateTimeFormat("ru-RU", {
  weekday: "long",
  timeZone: "UTC",
});
const local_f06debfc_10 = 6;
function fn_f594b8f0({ day: arg }) {
  return imported_8("time", {
    className: local_9d382cde.leaf,
    dateTime: arg,
    children: [
      imported_8("span", {
        children: [
          local_c37dd738_2.format(new Date(arg)),
          "./recap-story.js",
          arg.slice(0, 4),
        ],
      }),
      imported_8("b", {
        children: Number(arg.slice(8, 10)),
      }),
      imported_8("small", {
        children: local_c37dd738_3.format(new Date(arg)),
      }),
    ],
  });
}
function fn_a87cabd1({ joinedOn: arg, identity: arg_2 }) {
  return imported_8("div", {
    className: local_9d382cde.welcome,
    children: [
      imported_8("h3", {
        children: imported_8(fn_3181c2ad, {
          text: "Твой первый день в ИТД",
        }),
      }),
      imported_8(fn_f594b8f0, {
        day: arg,
      }),
      imported_8("p", {
        children: [
          "Привет, @",
          arg_2.username,
          "! Когда ты пришёл, мы уже подвели итоги года",
          imported_8("br", {}),
          "Твой год в ИТД только начинается",
        ],
      }),
    ],
  });
}
function fn_f5bc9a54(arg) {
  if (arg) {
    switch (arg) {
      case 1:
        return "Ты открыл итоги года первым";
      case 2:
        return "До тебя итоги открыл всего один человек";
      default:
        return `До тебя итоги открыли ${local_2293605f_3(arg - 1)} ${fn_78050863(arg - 1, ["человек", "человека", "человек"])}`;
    }
  }
  return "Ты в очереди за итогами года";
}
function fn_2f3640a0({ identity: arg }) {
  return imported_8("span", {
    className: local_9d382cde.you,
    children: [
      imported_8(imported_35, {
        src: arg.avatar ?? null,
        baseAvatar: arg.baseAvatar,
        username: arg.username,
        size: "xl",
      }),
      imported_8("b", {
        children: "Ты",
      }),
    ],
  });
}
function fn_aab73efd({ identity: arg, order: arg_2, animate: arg_3 }) {
  const local = arg_2
    ? Math.min(arg_2 - 1, local_f06debfc_10)
    : local_f06debfc_10;
  const local_2 = fn_3f5c7448(arg_2 ?? 0, arg_3, 1300, 1500);
  return imported_8("figure", {
    className: local_9d382cde.queue,
    children: [
      imported_8("div", {
        "aria-hidden": "true",
        "data-more": !arg_2 || arg_2 - 1 > local_f06debfc_10 || undefined,
        style: {
          "--ahead": local,
        },
        children: [
          Array.from(
            {
              length: local,
            },
            (arg, arg_2) =>
              imported_8(
                "i",
                {
                  style: {
                    "--i": arg_2,
                  },
                },
                arg_2,
              ),
          ),
          imported_8(fn_2f3640a0, {
            identity: arg,
          }),
          [0, 1].map((arg) =>
            imported_8(
              "i",
              {
                "data-later": true,
                style: {
                  "--i": local + 1 + arg,
                },
              },
              `later${arg}`,
            ),
          ),
        ],
      }),
      imported_8("figcaption", {
        "aria-live": "polite",
        children: [
          arg_2
            ? imported_8("strong", {
                children: [
                  "№ ",
                  imported_8("span", {
                    ref: local_2,
                  }),
                ],
              })
            : null,
          imported_8("span", {
            "data-caption": true,
            children: imported_8(fn_3181c2ad, {
              text: fn_f5bc9a54(arg_2),
            }),
          }),
        ],
      }),
    ],
  });
}
function fn_44d48695({
  recap: arg,
  identity: arg_2,
  animate: arg_3,
  queued: arg_4,
  order: arg_5,
}) {
  const local = Math.max(
    1,
    Math.ceil((Date.parse(arg.endsAt) - Date.parse(arg.joinedOn)) / 86400000),
  );
  const local_2 = fn_3f5c7448(local, arg_3, 1500, 700);
  return imported_8("div", {
    className: local_9d382cde.profile,
    "data-queued": arg_4 || undefined,
    children: [
      imported_8("header", {
        children: [
          !arg_4 &&
            imported_8(imported_35, {
              src: arg_2.avatar ?? null,
              baseAvatar: arg_2.baseAvatar,
              username: arg_2.username,
              size: "xl",
            }),
          imported_8("h3", {
            children: imported_8(fn_3181c2ad, {
              text: "А теперь о тебе",
            }),
          }),
          imported_8("b", {
            children: ["@", arg_2.username],
          }),
        ],
      }),
      imported_8("div", {
        className: local_9d382cde.since,
        children: [
          imported_8(fn_f594b8f0, {
            day: arg.joinedOn,
          }),
          imported_8("p", {
            children: [
              imported_8("strong", {
                ref: local_2,
              }),
              "./recap-story.js",
              imported_8(fn_3181c2ad, {
                text: `${fn_78050863(local, ["день", "дня", "дней"])} в ИТД`,
              }),
            ],
          }),
        ],
      }),
      arg_4 &&
        imported_8(fn_aab73efd, {
          identity: arg_2,
          order: arg_5,
          animate: arg_3,
        }),
    ],
  });
}
function fn_5f90348c({ recap: arg, title: arg_2 }) {
  const local = fn_071a1242(arg);
  return imported_8("div", {
    className: local_9d382cde.award,
    children: [
      imported_8(fn_7b95c883, {
        rows: local_ad1891ae[local.name],
      }),
      imported_8("p", {
        children: imported_8(fn_3181c2ad, {
          text: arg_2,
        }),
      }),
      imported_8("h3", {
        children: imported_8(fn_3181c2ad, {
          text: local.name,
        }),
      }),
      imported_8("p", {
        children: imported_8(fn_3181c2ad, {
          text: local.detail,
        }),
      }),
    ],
  });
}
function fn_24e99c27({ value: arg, animate: arg_2 }) {
  const local = fn_3f5c7448(arg, arg_2, 1700, 550);
  return imported_8("strong", {
    "data-likes": true,
    className: local_9d382cde.likes,
    style: {
      "--count-length": local_2293605f_3(arg).length,
    },
    children: [
      imported_8(imported_44, {
        filled: true,
        size: "1em",
      }),
      imported_8("span", {
        ref: local,
      }),
    ],
  });
}
function fn_a44bbced({ stamp: arg, day: arg_2 }) {
  const local = local_72151d15_2(arg);
  const local_2 = Number(local.slice(0, 2));
  const local_3 =
    local_2 < 5
      ? "Все спят, а ты пишешь в ИТД"
      : local_2 < 12
        ? "Утро началось с поста"
        : local_2 < 18
          ? "Посреди дня нашлась минутка"
          : "Вечером, когда все дела позади";
  return imported_8("div", {
    className: local_9d382cde.firstTime,
    children: [
      imported_8("time", {
        dateTime: arg,
        children: local,
      }),
      imported_8("div", {
        children: [
          arg_2 > 0 &&
            imported_8("b", {
              children: ["День ", local_2293605f_3(arg_2), " в ИТД"],
            }),
          imported_8("p", {
            children: local_3,
          }),
        ],
      }),
    ],
  });
}
function fn_372ef1d4({
  moment: arg,
  recap: arg_2,
  identity: arg_3,
  animate: arg_4,
  queued: arg_5,
  order: arg_6,
}) {
  if (!arg) {
    return imported_8(fn_44d48695, {
      recap: arg_2,
      identity: arg_3,
      animate: arg_4,
      queued: arg_5,
      order: arg_6,
    });
  }
  const { post: local, kind: local_2, title: local_3, likes: local_4 } = arg;
  if (local_2 === "reach" || local_2 === "emoji") {
    return imported_8(fn_8c751ce5, {
      kind: local_2,
      title: local_3,
      recap: arg_2,
      animate: arg_4,
    });
  }
  const local_5 =
    local_4 && arg_2.likesReceived && arg_2.posts
      ? (local_4 * arg_2.posts) / arg_2.likesReceived
      : 0;
  const local_6 = local ? fn_93924871(arg_2.joinedOn, local.createdAt) : 0;
  if (local) {
    return imported_8("div", {
      className: local_9d382cde.posts,
      children: [
        local_2 === "favorite" && local_4 !== undefined
          ? imported_8(imported_7, {
              children: [
                imported_8(fn_8f2d48fb, {
                  title: local_3,
                  children: null,
                }),
                imported_8(fn_24e99c27, {
                  value: local_4,
                  animate: arg_4,
                }),
                imported_8("p", {
                  children: imported_8(fn_3181c2ad, {
                    text: fn_78050863(local_4, ["лайк", "лайка", "лайков"]),
                  }),
                }),
                local_5 >= 1.1 &&
                  imported_8("span", {
                    "data-caption": true,
                    children: imported_8(fn_3181c2ad, {
                      text: `В ${local_5.toLocaleString("ru-RU", {
                        maximumFractionDigits: 1,
                      })} раза больше, чем в среднем на пост`,
                    }),
                  }),
              ],
            })
          : imported_8(imported_7, {
              children: [
                imported_8(fn_8f2d48fb, {
                  title: local_3,
                  children:
                    local_4 !== undefined
                      ? "Он же собрал больше всего лайков за год"
                      : null,
                }),
                imported_8(fn_a44bbced, {
                  stamp: local.createdAt,
                  day: local_6,
                }),
              ],
            }),
        imported_8(fn_531acb8a, {
          identity: arg_3,
          post: {
            id: local.id,
            text: local.text,
            date: local.createdAt,
            likes: local_4,
          },
        }),
      ],
    });
  }
  if (local_2 === "writing") {
    return imported_8(fn_b7920951, {
      title: local_3,
      recap: arg_2,
      identity: arg_3,
      animate: arg_4,
    });
  }
  if (local_2 === "rhythm") {
    return imported_8(fn_496c6778, {
      title: local_3,
      recap: arg_2,
    });
  }
  if (local_2 === "title") {
    return imported_8(fn_5f90348c, {
      title: local_3,
      recap: arg_2,
    });
  }
  return null;
}
const local_b42b669d = imported_18.native
  ? {
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {},
    }
  : window.localStorage;
const local_3d499f96 = {
  current: "launch",
  furthest: "launch",
};
const local_96389fa8 = {
  current: "launch",
  furthest: "final",
};
function fn_ab1a9ef8(arg, arg_2 = local_3d499f96) {
  if (arg_2.furthest === "final") {
    return local_96389fa8;
  }
  try {
    if (local_b42b669d.getItem(arg) === "1") {
      return local_96389fa8;
    }
    const local = local_b42b669d.getItem(`${arg}:position`);
    if (local) {
      const local = JSON.parse(local);
      if (
        typeof local?.current === "string" &&
        typeof local?.furthest === "string"
      ) {
        return local;
      }
    }
  } catch {}
  return arg_2;
}
const local_e68152b2 = {
  mosaic: "pixels",
  "pixel-finale": "pixels",
  nuksta: "pixels",
  video: "pixels",
  "exam-results": "exam",
  "summer-datak": "exam",
  "summer-video": "exam",
  admission: "exam",
  redpen: "alice",
  candy: "halloween",
  cinema: "ascent",
  print: "words",
  tags: "words",
  goal: "cookie",
  mail: "cookie",
  visits: "crowd",
  circle: "crowd",
  about: "profile",
  ticket: "profile",
  comments: "writing",
  likes: "writing",
  reposts: "writing",
  month: "rhythm",
  streak: "rhythm",
};
function fn_abcc91af(arg, arg_2) {
  const local = arg.findIndex((arg) => arg.kind === arg_2);
  if (local >= 0) {
    return local;
  }
  const local_2 = local_e68152b2[arg_2];
  if (local_2) {
    return arg.findIndex((arg) => arg.kind === local_2);
  }
  return -1;
}
function fn_931aac79(arg, arg_2, arg_3, arg_4) {
  const local = fn_ab1a9ef8(arg, arg_4);
  if (local.furthest === "final") {
    return local_96389fa8;
  }
  if (arg_3 === arg_2.length - 1) {
    try {
      local_b42b669d.setItem(arg, "1");
      local_b42b669d.removeItem(`${arg}:position`);
    } catch {}
    return local_96389fa8;
  }
  const local_2 = Math.max(
    arg_3,
    fn_abcc91af(arg_2, local.furthest),
    arg_4 ? fn_abcc91af(arg_2, arg_4.furthest) : 0,
  );
  const local_3 = {
    current: arg_2[arg_3].kind,
    furthest: arg_2[local_2].kind,
  };
  if (
    local_3.current !== local.current ||
    local_3.furthest !== local.furthest ||
    !fn_207b5ebf(arg)
  ) {
    try {
      local_b42b669d.setItem(`${arg}:position`, JSON.stringify(local_3));
    } catch {}
  }
  return local_3;
}
function fn_207b5ebf(arg) {
  try {
    return (
      local_b42b669d.getItem(arg) !== null ||
      local_b42b669d.getItem(`${arg}:position`) !== null
    );
  } catch {
    return false;
  }
}
const local_f06debfc_11 = 1300;
const local_f06debfc_12 = 2800;
const local_f06debfc_13 = 480;
const local_f06debfc_14 = 2000;
const local_ec1f0e48 = {
  pixels: ["А помнишь, как мы", "рисовали вместе?"],
  "growth-people": ["Год спустя", "Сколько нас?"],
  profile: ["Мы вспомнили год ИТД", "А каким был твой?"],
  summary: ["Соберём всё вместе", "Твой год в цифрах"],
};
function fn_1df020b2(arg, arg_2) {
  if (arg_2.type === "move") {
    const { target: local, message: local_2 } = arg_2;
    if (local === arg.index || arg.phase === "message") {
      return {
        ...arg,
        index: local,
        target: local,
        phase: "read",
      };
    }
    if (arg.phase === "leave") {
      return {
        ...arg,
        target: local,
        message: undefined,
      };
    }
    return {
      ...arg,
      target: local,
      message: local_2,
      backward: local < arg.index,
      phase: "leave",
    };
  }
  if (arg_2.type === "tick") {
    if (arg_2.from !== arg.phase) {
      return arg;
    }
    if (arg.phase === "cover") {
      return {
        ...arg,
        phase: "reveal",
      };
    }
    if (arg.phase === "leave" && arg.message) {
      return {
        ...arg,
        phase: "message",
      };
    }
  }
  return {
    ...arg,
    index: arg.target,
    phase: "read",
  };
}
const local_905bccb7 = "../assets/full-moon-biw-qfl-n.webp";
const local_bf62195d = "../assets/bat-bmj-kn-xd-s.webp";
const local_955c11ec = "../assets/web-corner-dau-ushig.webp";
const local_a81fca20 = "../assets/moon-c2-es-ek4k.webp";
const local_bb787fd1 = "yr26_2yN8e57P";
const local_c75b5d85 = "yr26_TvaeZWq2";
const local_1f1b7d76 = "yr26_TwQN-kj8";
const local_439cb9cd = "yr26_wFdYpUEx";
const local_c0b2a857 = "yr26_jXSAOv-W";
const local_56e85e47 = "yr26_J-gtDV5p";
const local_a4088dd4 = "yr26_fejmJqaq";
const local_ddb600bc = "yr26_ZfGZ6Xxe";
const local_4ed4ce6e = "yr26_3-qEtYiG";
const local_7fb751c9 = "yr26_rHIIhiVh";
const local_97cf02e2 = "yr26_pufTE--v";
const local_0bec7cad = "yr26_2K1AYCiW";
const local_441197d1 = "yr26_lXnf5-zg";
const local_a7c36f77 = {
  line: local_bb787fd1,
  illustration: local_c75b5d85,
  hearts: local_1f1b7d76,
  heart: local_439cb9cd,
  numeral: local_c0b2a857,
  marquee: local_56e85e47,
  quotes: local_a4088dd4,
  pen: local_ddb600bc,
  web: local_4ed4ce6e,
  moon: local_7fb751c9,
  bat: local_97cf02e2,
  harvest: local_0bec7cad,
  bubble: local_441197d1,
};
const local_cf788a07 = {
  viewBox: "0 0 360 640",
  preserveAspectRatio: "xMidYMid slice",
};
const local_f0ca4fad =
  "M12 21s-7-4.6-9.5-9C.6 8.4 2.6 4 6.5 4c2 0 3.6 1 5.5 3 1.9-2 3.5-3 5.5-3 3.9 0 5.9 4.4 4 8-2.5 4.4-9.5 9-9.5 9z";
const local_e5c37ee5 = (arg) =>
  Array.from(
    {
      length: arg,
    },
    (arg, arg_2) => arg_2,
  );
function fn_44893942({ kind: arg }) {
  switch (arg) {
    case "launch":
      return imported_8("b", {
        className: local_a7c36f77.numeral,
        children: "1",
      });
    case "first-itd":
      return imported_8("b", {
        className: local_a7c36f77.numeral,
        "data-small": true,
        children: "№1",
      });
    case "million":
      return imported_8("div", {
        className: local_a7c36f77.marquee,
        children: local_e5c37ee5(3).map((arg) =>
          imported_8(
            "b",
            {
              children: "1 000 000 постов ".repeat(4),
            },
            arg,
          ),
        ),
      });
    case "alice":
      return imported_8(imported_7, {
        children: [
          imported_8("svg", {
            className: local_a7c36f77.pen,
            viewBox: "0 0 120 56",
            "data-side": "left",
            children: imported_8("path", {
              pathLength: 1,
              stroke: "#f3ead8",
              transform: "translate(-8 -46)",
              d: "M16 101Q37 79 58 48Q54 84 65 98M25 85L66 75M96 73C82 61 64 100 81 95Q89 94 98 71Q91 100 114 84",
            }),
          }),
          imported_8("svg", {
            className: local_a7c36f77.pen,
            viewBox: "0 0 120 56",
            "data-side": "right",
            children: [
              imported_8("path", {
                pathLength: 1,
                d: "M8 50c10-6 16 6 26 0s16 6 26 0 16 6 26 0 16 6 26 0",
              }),
              imported_8("path", {
                pathLength: 1,
                d: "M40 22l14 14 40-34",
              }),
            ],
          }),
        ],
      });
    case "halloween":
      return imported_8(imported_7, {
        children: [
          imported_8("img", {
            className: local_a7c36f77.web,
            src: local_955c11ec,
            alt: "",
          }),
          imported_8("img", {
            className: local_a7c36f77.moon,
            src: local_905bccb7,
            alt: "",
          }),
          local_e5c37ee5(3).map((arg) =>
            imported_8(
              "img",
              {
                className: local_a7c36f77.bat,
                style: {
                  "--n": arg,
                },
                src: local_bf62195d,
                alt: "",
              },
              arg,
            ),
          ),
        ],
      });
    case "crowd":
      return imported_8(imported_7, {
        children: local_e5c37ee5(6).map((arg) =>
          imported_8(
            "i",
            {
              className: local_a7c36f77.bubble,
              style: {
                "--n": arg,
                top: `${9 + arg * 14}%`,
                width: `${18 + (arg % 3) * 6}%`,
              },
            },
            arg,
          ),
        ),
      });
    case "favorite":
      return imported_8(imported_7, {
        children: [
          imported_8("svg", {
            className: local_a7c36f77.hearts,
            ...local_cf788a07,
            children: [
              [-40, 488, 5],
              [262, 470, 6],
            ].map(([arg, arg_2, arg_3]) =>
              imported_8(
                "path",
                {
                  transform: `translate(${arg} ${arg_2}) scale(${arg_3}) rotate(-15 12 12)`,
                  d: local_f0ca4fad,
                },
                arg_2,
              ),
            ),
          }),
          local_e5c37ee5(9).map((arg) =>
            imported_8(
              "svg",
              {
                className: local_a7c36f77.heart,
                viewBox: "0 0 24 24",
                style: {
                  "--n": arg,
                  "--sway": `${(arg % 2) * 10 - 5}cqw`,
                  left: `${4 + arg * 11}%`,
                  width: `${7 + (arg % 3) * 4}cqw`,
                  animationDuration: `${6 + (arg % 4) * 1.3}s`,
                },
                children: imported_8("path", {
                  d: local_f0ca4fad,
                }),
              },
              arg,
            ),
          ),
        ],
      });
    case "words":
      return imported_8("b", {
        className: local_a7c36f77.quotes,
        "aria-hidden": "true",
        children: '"',
      });
    case "cookie":
      return imported_8("img", {
        className: local_a7c36f77.harvest,
        src: local_a81fca20,
        alt: "",
      });
    default:
      return null;
  }
}
function fn_a8acddbc({ scene: arg, kind: arg_2 }) {
  const local = arg.message && local_ec1f0e48[arg.message];
  return imported_8(imported_7, {
    children: [
      imported_8("div", {
        className: local_a7c36f77.illustration,
        "aria-hidden": "true",
        children: imported_8(
          fn_44893942,
          {
            kind: arg_2,
          },
          arg_2,
        ),
      }),
      local &&
        imported_8("div", {
          className: local_a7c36f77.line,
          "aria-hidden": "true",
          "data-open":
            arg.phase === "leave" || arg.phase === "message" || undefined,
          children: [
            imported_8("small", {
              children: imported_8(fn_3181c2ad, {
                text: local[0],
              }),
            }),
            imported_8("strong", {
              children: imported_8(fn_3181c2ad, {
                text: local[1],
              }),
            }),
          ],
        }),
    ],
  });
}
const local_9a0003d8 = {
  blue: {
    tones: ["#06183a", "#0a4cb8", "#2271c8"],
    accent: "#ffd75e",
  },
  night: {
    tones: ["#07080f", "#141a3a", "#2d4296"],
    accent: "#6fcfff",
  },
  plum: {
    tones: ["#170b2b", "#46207c", "#8c52d6"],
    accent: "#ffb86b",
  },
  wine: {
    tones: ["#27081a", "#84204a", "#aa3458"],
    accent: "#ffe08a",
  },
  teal: {
    tones: ["#03201f", "#0a5a55", "#18998a"],
    accent: "#c8ffe9",
  },
  amber: {
    tones: ["#241204", "#7f430b", "#b36d15"],
    accent: "#fff0c2",
  },
};
const local_a4fe452a = (arg) => local_9a0003d8[arg];
const local_fe9825b8 = [
  "fanfare",
  "ink",
  "signal",
  "streams",
  "paint",
  "inkwell",
  "board",
  "mist",
  "rise",
  "streaks",
  "orbit",
  "silk",
  "pulse",
  "quill",
  "beacon",
  "sunburst",
  "tide",
  "flame",
  "spotlight",
  "links",
  "sky",
  "pages",
  "eclipse",
  "contours",
  "aurora",
  "wrap",
  "planet",
];
function fn_2f30d3de(arg, arg_2, arg_3, arg_4) {
  return {
    accent: local_9a0003d8[arg].accent,
    glow: arg_3,
    shade: arg_4,
    mode: arg_2,
  };
}
const local_4f27be7b = {
  launch: fn_2f30d3de("night", "fanfare", "#4aa8ff", "#2a2f9e"),
  "first-itd": fn_2f30d3de("wine", "ink", "#ff6f8f", "#7a1f55"),
  apps: fn_2f30d3de("teal", "signal", "#40dac0", "#0a5f7a"),
  million: fn_2f30d3de("blue", "streams", "#3d9bff", "#3a2fb0"),
  pixels: fn_2f30d3de("night", "paint", "#ff5176", "#5546cb"),
  exam: fn_2f30d3de("amber", "inkwell", "#4d8dff", "#16206e"),
  alice: fn_2f30d3de("amber", "board", "#ff4f45", "#1d4a3a"),
  halloween: fn_2f30d3de("plum", "mist", "#cda8ff", "#3f2575"),
  "growth-people": fn_2f30d3de("night", "rise", "#2f9bff", "#123d8f"),
  race: fn_2f30d3de("night", "streaks", "#42deb5", "#145a6a"),
  profile: fn_2f30d3de("night", "orbit", "#7aa2ff", "#2831a1"),
  first: fn_2f30d3de("plum", "silk", "#f399a1", "#6a3bb8"),
  favorite: fn_2f30d3de("wine", "pulse", "#ff4f74", "#8f1c3a"),
  writing: fn_2f30d3de("plum", "quill", "#d08cff", "#4f2a8a"),
  reach: fn_2f30d3de("night", "beacon", "#46d9ff", "#164f9e"),
  emoji: fn_2f30d3de("amber", "sunburst", "#ffd84a", "#a44a0e"),
  rhythm: fn_2f30d3de("plum", "tide", "#a29cff", "#3a33a8"),
  title: fn_2f30d3de("amber", "flame", "#ff8a3d", "#9e2614"),
  museum: fn_2f30d3de("wine", "spotlight", "#ffc9a6", "#6e1f43"),
  crowd: fn_2f30d3de("night", "links", "#8fa4ff", "#3d34b0"),
  ascent: fn_2f30d3de("blue", "sky", "#61cef8", "#193a9e"),
  words: fn_2f30d3de("plum", "pages", "#c18cff", "#4c2a85"),
  cookie: fn_2f30d3de("amber", "eclipse", "#ffc460", "#9a3f1c"),
  summary: fn_2f30d3de("night", "contours", "#27e9d5", "#0b5f7e"),
  final: fn_2f30d3de("night", "aurora", "#6f9dff", "#2a2a9e"),
  gift: fn_2f30d3de("wine", "wrap", "#ffc062", "#9e1a40"),
  scale: fn_2f30d3de("night", "planet", "#5c8bff", "#1c2380"),
};
function fn_0b6178e6(arg) {
  return local_4f27be7b[arg] ?? local_4f27be7b.launch;
}
const local_e304c571 = "attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}";
const local_d8ef1a04 = `precision highp float;
uniform vec2 size;
uniform vec3 glowA, tintA, glowB, tintB;
uniform float time, progress, energy, plain, weightA[${local_fe9825b8.length}], weightB[${local_fe9825b8.length}];
vec3 glow, tint;
const vec3 gold = vec3(1.,.8,.5);

float halo(float d, float width) {
  float r = d / width;
  return 1. / (1. + r*r);
}
float soft(float d, float width) {
  return exp(-d*d/(width*width));
}
mat2 turn(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c,s,-s,c);
}
float knot(vec2 p) {
  p = fract(p*vec2(.1031,.11369));
  p += dot(p,p.yx+19.19);
  return fract((p.x+p.y)*p.x);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.-2.*f);
  return mix(mix(knot(i),knot(i+vec2(1.,0.)),f.x),mix(knot(i+vec2(0.,1.)),knot(i+1.),f.x),f.y);
}
float heart(vec2 p) {
  p.x = abs(p.x);
  if (p.y+p.x > 1.) return length(p-vec2(.25,.75))-.3536;
  vec2 a = p-vec2(0.,1.), b = p-.5*max(p.x+p.y,0.);
  return sqrt(min(dot(a,a),dot(b,b)))*sign(p.x-p.y);
}
vec3 fanfare(vec2 p, float t) {
  vec2 d = p-vec2(0.,1.05);
  float r = length(d), a = atan(d.x,-d.y);
  float k = (a+.4*r*sin(a))*7./6.2832;
  float ray = soft((fract(k)-.5)*.9*r,.03+.02*r)*exp(-1.2*r);
  vec3 tone = mix(glow,gold,step(.5,fract(floor(k)*.5)));
  return tint*(.14+.4*halo(r,.6)) + tone*ray*(.18+.2*soft(fract(r*.6-t*.4)-.5,.18));
}
vec3 ink(vec2 p, float t) {
  vec2 q = turn(-.55)*p;
  float c = q.y-.35-.18*sin(2.4*q.x+t*.8);
  float low = q.y+.72-.12*sin(2.*q.x-t*.6);
  return tint*(.14+.3*halo(c,.3)+.2*halo(low,.15)) + glow*(.28*soft(c,.05+.03*sin(1.7*q.x-t))+.18*soft(low,.025));
}
vec3 signal(vec2 p, float t) {
  float ra = length(p-vec2(.5,1.)), rb = length(p-vec2(-.5,-1.));
  float wa = soft((fract(ra*2.6-t*.5)-.5)/2.6,.025)*exp(-ra*2.2)*smoothstep(.06,.25,ra);
  float wb = soft((fract(rb*2.6-t*.5)-.5)/2.6,.025)*exp(-rb*2.2)*smoothstep(.06,.25,rb);
  return tint*(.12+.4*exp(-ra*1.8)+.4*exp(-rb*1.8)) + glow*(.3*wa+.25*wb+.12*exp(-ra*3.)+.1*exp(-rb*3.));
}
vec3 streams(vec2 p, float t) {
  vec2 q = turn(.38)*p;
  float v = q.y*1.8+.7*noise(vec2(q.x*1.1-t*.4,q.y*.8));
  float band = soft(fract(v)-.5,.09);
  return tint*(.16+.12*q.x+.1*band) + glow*.2*band*(.5+.5*noise(vec2(q.x*1.5-t*.5,floor(v))));
}
vec3 paint(vec2 p, float t) {
  p *= vec2(1.2,1.);
  float a = p.y-.24*sin(3.*p.x+t)+.45*p.x;
  float b = p.x+.25*cos(4.*p.y-t*.74);
  vec3 canvas = mix(tint,glow,smoothstep(-.2,.15,a));
  canvas = mix(canvas,vec3(.02,.6,.7),.6*smoothstep(-.05,.2,b-.5*a));
  return canvas*(.22+.12*halo(a,.28));
}
vec3 inkwell(vec2 p, float t) {
  vec2 q = p*1.1+vec2(0.,t*.3);
  float f = noise(q*1.2+vec2(noise(q+t*.2),noise(q+3.1-t*.15))*1.4);
  float top = smoothstep(-.3,1.,p.y);
  return tint*(.16+.22*top) + glow*top*(.3*smoothstep(.4,.85,f)+.12*soft(f-.6,.05));
}
vec3 board(vec2 p, float t) {
  vec3 slate = tint*(.32+.08*noise(p*1.2+t*.05));
  float wipe = soft(length(p-vec2(-.45,-.15))-.6,.06)+.7*soft(length(p-vec2(.5,.45))-.42,.05);
  float pen = p.y+.93-.3*p.x-.03*sin(5.*p.x+t);
  float paper = halo(length(p-vec2(-.58,1.08)),.32);
  return slate + vec3(.8,.85,.8)*.035*wipe + glow*(.2*soft(pen,.025)+.06*soft(pen,.1)) + vec3(1.,.86,.62)*.2*paper;
}
vec3 mist(vec2 p, float t) {
  float moon = length(p-vec2(.3,.8));
  float fog = .15*sin(3.1*p.x-t)+.07*cos(6.*p.x+t*.76);
  float veil = halo(p.y+.55-fog,.1)+halo(p.y+.85+.48*fog,.17);
  return tint*(.18+.45*halo(moon,.4)+.2*veil) + glow*(.35*halo(moon,.25)+.1*veil);
}
vec3 rise(vec2 p, float t) {
  vec3 c = tint*(.12+.12*(p.y+1.));
  float shift = fract(t*.08);
  for (int i = 0; i < 3; i++) {
    float fi = float(i)+shift;
    float x = p.x+.5;
    float d = (p.y+1.35-fi*.36-.9*x*x-.25*x)/sqrt(1.+(1.8*x+.25)*(1.8*x+.25));
    c += glow*sin(3.1416*fi/3.)*(.22*soft(d,.02)+.06*soft(d,.1));
  }
  return c;
}
vec3 streaks(vec2 p, float t) {
  float lane = p.y*2.6, id = floor(lane), d = (fract(lane)-.5)/2.6;
  float s = fract(p.x*.5+t*(.5+knot(vec2(id,3.)))*.8+knot(vec2(id,7.))*4.);
  float tail = smoothstep(0.,.6,s)*(1.-smoothstep(.6,.7,s));
  return tint*.18 + glow*tail*(.22*soft(d,.015)+.07*soft(d,.06));
}
vec3 orbit(vec2 p, float t) {
  p = turn(.33*sin(t*.7)-.52)*(p-vec2(0.,.1));
  float arc = length(p*vec2(1.64,1.))-.78-.05*sin(t);
  return tint*(.14+.4*halo(arc,.26)) + glow*(.25*soft(arc,.02)+.12*soft(arc+.22,.03));
}
vec3 silk(vec2 p, float t) {
  float x = p.x-.42*sin(p.y*3.8+t)-.13*sin(5.1*p.y-t);
  float back = p.x+.49*cos(p.y*3.-t*.6);
  return tint*(.14+.5*halo(back,.22)) + glow*.25*soft(x,.06+.08*(.5+.5*sin(6.*p.y+t)));
}
vec3 pulse(vec2 p, float t) {
  float sd = heart((p-vec2(0.,.08))*2.+vec2(0.,.55))*.5;
  float rings = soft((fract(sd*2.5-t*.4)-.5)/2.5,.025)*exp(-max(sd,0.)*2.2)*smoothstep(0.,.06,sd);
  return tint*(.13+.3*exp(-abs(sd)*3.)) + glow*.28*rings;
}
vec3 quill(vec2 p, float t) {
  vec2 q = vec2(p.x+t*.06,p.y+.8)/.2;
  q.x += .45*q.y;
  float cell = fract(q.x)-.5;
  float d = min(abs(length(vec2(cell*1.4,(q.y-.5)*.8))-.4),abs(q.y+.05*cos(cell*6.2832)))*.2;
  return tint*(.14+.12*p.y) + glow*(.25*soft(d,.012)+.07*soft(d,.05));
}
vec3 beacon(vec2 p, float t) {
  vec2 d = p-vec2(-.5,-1.05);
  float r = length(d), a = atan(d.x,d.y);
  float aim = .5+.3*sin(t*.5);
  float beam = halo(a-aim,.12)*smoothstep(0.,.3,r);
  float waves = soft((fract(r*1.6-t*.3)-.5)/1.6,.03)*halo(a-aim,.3);
  return tint*(.14+.25*beam) + glow*(.18*beam*exp(-r*.9)+.25*waves*exp(-r*.9));
}
vec3 sunburst(vec2 p, float t) {
  vec2 d = p-vec2(.42,.95);
  float r = length(d), a = atan(d.x,d.y);
  float rays = pow(.5+.5*cos(a*5.+t*.3),5.)*exp(-r*1.4);
  return tint*(.18+.35*exp(-r*1.5)) + glow*(.25*rays+.35*halo(r,.15));
}
vec3 tide(vec2 p, float t) {
  vec3 c = tint*.16;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float d = p.y+.92-fi*.17-.05*sin(p.x*5.+t*.9+fi*1.7);
    c += glow*(.22*soft(d,.018)+.06*soft(d,.08));
  }
  return c + glow*.15*soft(p.y-.88-.04*sin(p.x*4.-t*.7),.03);
}
vec3 flame(vec2 p, float t) {
  vec2 q = vec2(p.x*2.2+.3*sin(p.y*3.+t),p.y*1.1-t*.6);
  float fire = noise(q)-(p.y+1.)*.8+.3;
  float body = smoothstep(-.1,.4,fire);
  return tint*(.14+.3*body) + glow*(.12*body+.2*soft(fire,.05));
}
vec3 spotlight(vec2 p, float t) {
  float y = 1.13-p.y;
  float x = abs(p.x+.05*sin(t))-.3+.12*y;
  return tint*(.12+.4*halo(x,.05+y*.12)) + glow*(.35*halo(x,.015+y*.077)*halo(y,.5)+.2*halo(p.y+.75,.1)*halo(p.x,.36));
}
vec3 links(vec2 p, float t) {
  vec3 c = tint*.16;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    vec2 o = vec2(.3*sin(t*.3+fi*2.1),.75*cos(t*.23+fi*2.4));
    float d = length(p-o)-.32-.06*fi;
    c += glow*(.2*soft(d,.015)+.04*smoothstep(.03,-.03,d));
  }
  return c;
}
vec3 sky(vec2 p, float t) {
  float height = p.y+.75;
  float cloud = .07*cos(5.*p.x+t)+.03*sin(9.*p.x-t*.6);
  vec3 air = mix(tint,glow,1.-smoothstep(.0,1.2,height));
  return air*.4*(1.-.5*smoothstep(0.,1.5,height)) + mix(gold,glow,.5)*.25*halo(height-cloud,.12);
}
vec3 pages(vec2 p, float t) {
  vec2 d = p-vec2(0.,-1.3);
  float r = length(d), a = atan(d.x,d.y);
  float bend = a+.12*sin(r*3.-t)*r;
  float leaf = (bend-.6*sin(t*.35))*r;
  float fade = smoothstep(.2,.7,r)*(1.-smoothstep(1.,1.6,r));
  return tint*(.14+.2*halo(a,.6)) + glow*fade*(.25*soft(leaf,.02)+.08*soft(leaf,.1));
}
vec3 eclipse(vec2 p, float t) {
  float rim = length(p-vec2(.33,.71))-.26;
  float waves = soft((fract(rim*2.-t*.3)-.5)/2.,.025)*exp(-rim*2.5)*step(0.,rim);
  return tint*(.14+.5*halo(rim,.2)) + glow*(.3*halo(rim,.03)+.25*waves);
}
vec3 contours(vec2 p, float t) {
  vec2 q = p*.9+vec2(t*.3,-t*.2);
  float f = noise(q+.8*vec2(noise(q*1.1+t*.2),noise(q*1.1+5.2-t*.2)));
  float line = soft(fract(f*3.+t*.15)-.5,.06);
  return tint*(.14+.3*f) + glow*.2*line;
}
vec3 aurora(vec2 p, float t) {
  float x = p.x+.18*sin(p.y*1.7+t*.6);
  float folds = (.5+.5*sin(x*8.+3.*noise(vec2(x*1.5,t*.3))))*(.4+.6*noise(vec2(x*2.,t*.2)));
  float band = smoothstep(.45,.8,p.y);
  vec3 tone = mix(glow,gold,smoothstep(.6,1.,p.y)*.6);
  return tint*(.14+.15*band) + tone*folds*band*.35;
}
vec3 wrap(vec2 p, float t) {
  float a = p.x-.43*p.y+.035*sin(t);
  float b = p.x+.58*p.y+.12+.05*cos(t);
  return tint*(.2+.2*halo(a,.2)) + glow*.22*(soft(a,.05)+soft(b,.05));
}
vec3 planet(vec2 p, float t) {
  float rim = length(p-vec2(0.,-2.05))-1.45;
  float inside = smoothstep(.01,-.01,rim);
  return tint*(.1+.3*exp(-abs(rim)*2.5)+.1*inside) + glow*(.3*soft(rim,.012)+.25*halo(rim,.05)*step(0.,rim));
}
vec3 before(vec2 p, float t) {
  glow = glowA;
  tint = tintA;
  vec3 light = vec3(0.);
  ${local_fe9825b8.map(
    (arg, arg_2) =>
      `if(weightA[${arg_2}] > .001) light += weightA[${arg_2}] * ${arg}(p,t);`,
  ).join(`
  `)}
  return light;
}
vec3 after(vec2 p, float t) {
  glow = glowB;
  tint = tintB;
  vec3 light = vec3(0.);
  ${local_fe9825b8.map(
    (arg, arg_2) =>
      `if(weightB[${arg_2}] > .001) light += weightB[${arg_2}] * ${arg}(p,t);`,
  ).join(`
  `)}
  return light;
}
void main() {
  vec2 p = (gl_FragCoord.xy-.5*size)*2./size.y;
  float t = time*.1;
  float aspect = size.x/size.y;
  // A change kicks the whole field into a liquid swirl that settles as the energy decays.
  vec2 swirl = vec2(noise(p*1.1+time*.3),noise(p*1.1+vec2(5.2,1.3)-time*.3))-.5;
  vec2 q = p+swirl*1.8*energy*(1.-plain);
  float cover = progress;
  vec3 light = vec3(0.);
  if (cover < .999) light += (1.-cover)*before(q,t);
  if (cover > .001) light += cover*after(q,t);
  float side = abs(p.x)/aspect;
  float rim = max(smoothstep(.5,1.,abs(p.y)),.6*side*side);
  light *= .5+.5*rim;
  gl_FragColor = vec4(vec3(.012,.013,.024)+light/(1.+light),1.);
}`;
const local_f06debfc_15 = 1200;
const local_f06debfc_16 = 300;
const local_9308d9b8 = 1000 / 30;
const local_9308d9b8_2 = 1000 / 15;
const local_6c5615bf = (arg) =>
  [1, 3, 5].map((arg) => parseInt(arg.slice(arg, arg + 2), 16) / 255);
const local_9b41d682 = (arg) => [
  ...local_6c5615bf(arg.glow),
  ...local_6c5615bf(arg.shade),
  ...local_fe9825b8.map((arg) => +(arg === arg.mode)),
];
const local_83126ddf = (arg, arg_2) =>
  arg.every((arg, arg_2) => Math.abs(arg - arg_2[arg_2]) < 0.001);
function fn_e6bfabcb(arg, arg_2, arg_3) {
  const local = imported_19(
    arg,
    local_e304c571,
    local_d8ef1a04,
    (arg, arg_2) => {
      arg.useProgram(arg_2);
      arg.bindBuffer(arg.ARRAY_BUFFER, arg.createBuffer());
      arg.bufferData(
        arg.ARRAY_BUFFER,
        new Float32Array([-1, -1, 3, -1, -1, 3]),
        arg.STATIC_DRAW,
      );
      const local = arg.getAttribLocation(arg_2, "p");
      arg.enableVertexAttribArray(local);
      arg.vertexAttribPointer(local, 2, arg.FLOAT, false, 0, 0);
      const local_2 = [
        "size",
        "glowA",
        "tintA",
        "glowB",
        "tintB",
        "time",
        "progress",
        "energy",
        "plain",
        "weightA[0]",
        "weightB[0]",
      ];
      const [
        local_3,
        local_4,
        local_5,
        local_6,
        local_7,
        local_8,
        local_9,
        local_10,
        local_11,
        local_12,
        local_13,
      ] = local_2.map((arg) => arg.getUniformLocation(arg_2, arg));
      const local_14 = arg_3 ? local_f06debfc_16 : local_f06debfc_15;
      let local_15 = local_9b41d682(arg_2);
      let local_16 = local_15;
      let local_17 = local_14;
      let local_18 = 0;
      let local_19 = 1;
      let local_20 = 0;
      let local_21 = 0;
      let local_22 = 0;
      let local_23 = 360;
      let local_24 = 0;
      let local_25 = false;
      const local_26 = () => {
        const local = local_17 / local_14;
        return local * local * (3 - 2 * local);
      };
      const local_27 = () => {
        arg.uniform3f(local_4, local_15[0], local_15[1], local_15[2]);
        arg.uniform3f(local_5, local_15[3], local_15[4], local_15[5]);
        arg.uniform3f(local_6, local_16[0], local_16[1], local_16[2]);
        arg.uniform3f(local_7, local_16[3], local_16[4], local_16[5]);
        arg.uniform1fv(local_12, local_15.slice(6));
        arg.uniform1fv(local_13, local_16.slice(6));
        arg.uniform1f(local_8, local_20);
        arg.uniform1f(local_9, local_26());
        arg.uniform1f(local_10, local_18);
        arg.uniform1f(local_11, Number(arg_3));
        arg.drawArrays(arg.TRIANGLES, 0, 3);
      };
      const local_28 = () => {
        const local = Math.min(1, local_23 / Math.max(1, arg.clientHeight));
        arg.width = Math.max(1, Math.round(arg.clientWidth * local));
        arg.height = Math.max(1, Math.round(arg.clientHeight * local));
        arg.viewport(0, 0, arg.width, arg.height);
        arg.uniform2f(local_3, arg.width, arg.height);
      };
      const local_29 = new ResizeObserver(() => {
        local_28();
        local_27();
      });
      local_29.observe(arg);
      const local_30 = (arg) => {
        const local = local_19 < 0 || local_17 < local_14 || local_18 > 0.05;
        if (!local && (!local_25 || arg_3)) {
          local_22 = 0;
          return;
        }
        local_22 = requestAnimationFrame(local_30);
        const local_2 = arg - local_21;
        const local_3 = local ? local_9308d9b8 : local_9308d9b8_2;
        if (local_2 < local_3 - 1) {
          return;
        }
        local_21 = arg;
        if (local_23 > 260) {
          local_24 =
            local_2 > local_3 + 20 ? local_24 + 1 : Math.max(0, local_24 - 1);
          if (local_24 >= 6) {
            local_23 = 260;
            local_28();
          }
        }
        const local_4 = Math.min(local_2, 100) / 1000;
        if (!arg_3) {
          local_20 += local_4 * (1 + local_18 * 6);
        }
        local_18 *= Math.exp(-local_4 * 2.2);
        if (local_17 < local_14 || local_19 < 0) {
          local_17 = Math.max(
            0,
            Math.min(local_14, local_17 + local_19 * Math.min(local_2, 50)),
          );
        }
        if (local_19 < 0 && local_17 === 0) {
          local_16 = local_15;
          local_17 = local_14;
          local_19 = 1;
        }
        local_27();
      };
      const local_31 = () => {
        cancelAnimationFrame(local_22);
        local_22 = 0;
      };
      const local_32 = () => {
        if (!local_22) {
          local_21 = performance.now();
          local_22 = requestAnimationFrame(local_30);
        }
      };
      return {
        setLook() {
          const local = local_9b41d682(arg_2);
          const local_2 = local_19 < 0 || local_17 < local_14;
          if (
            local_2 &&
            local_83126ddf(local, local_19 > 0 ? local_15 : local_16)
          ) {
            local_19 = -local_19;
          } else {
            const local = local_26();
            local_15 = local_2
              ? local_15.map(
                  (arg, arg_2) => arg + (local_16[arg_2] - arg) * local,
                )
              : local_16;
            local_16 = local;
            local_17 = 0;
            local_19 = 1;
          }
          if (!arg_3) {
            local_18 = 1;
          }
          local_32();
        },
        setRunning(arg) {
          local_25 = arg;
          if (arg && !arg_3) {
            local_32();
          }
        },
        dispose() {
          local_29.disconnect();
          local_31();
        },
      };
    },
  );
  return {
    setRunning: local.setRunning,
    dispose: local.dispose,
    setLook(arg) {
      if (arg !== arg_2) {
        arg_2 = arg;
        local.active()?.setLook();
      }
    },
  };
}
const local_3fa54468 = "yr26_1m13EsYw";
const local_3291d554 = "yr26_quXoJaZZ";
const local_cd7e34ac = "yr26_1OdSYK6S";
const local_444710f5 = "yr26_JYxTyiyX";
const local_4951bafe = "yr26_WGyAfkTZ";
const local_11acca5d = "yr26_hY-5g5Hx";
const local_922a21a7 = "yr26_F6aqD8Ep";
const local_ddce5ae9 = "yr26_V73HKKUM";
const local_aa618355 = "yr26_7RCUIBdp";
const local_bf41e54c = {
  posts: local_3fa54468,
  post: local_3291d554,
  panels: local_cd7e34ac,
  caption: local_444710f5,
  other: local_4951bafe,
  people: local_11acca5d,
  guest: local_922a21a7,
  rank: local_ddce5ae9,
  you: local_aa618355,
};
const local_0086c774_2 = (arg, arg_2) =>
  `${local_fde36742.format(arg)} ${fn_78050863(arg, arg_2)}`;
function fn_31e8e0c2() {
  const [local, local_2] = imported_9(0);
  const local_3 = ["android", "ios"].map((arg) =>
    local_551d7dd7.find((arg) => arg.kind === arg),
  );
  return imported_8(fn_05ef3709, {
    title: "ИТД в телефоне",
    sub: "11 марта вышло приложение для Android, а через два дня и для iPhone",
    children: [
      imported_8(fn_7f453fc8, {
        values: ["11 марта, Android", "13 марта, iPhone"],
        value: local,
        select: local_2,
      }),
      imported_8("div", {
        className: local_bf41e54c.posts,
        children: local_3.map((arg, arg_2) =>
          imported_8(
            "div",
            {
              className: local_bf41e54c.post,
              "aria-hidden": local !== arg_2,
              inert: local !== arg_2,
              children: imported_8(fn_531acb8a, {
                post: arg,
              }),
            },
            arg.kind,
          ),
        ),
      }),
    ],
  });
}
const local_11c480be = [
  "Лайки на твоих постах",
  "Репосты твоих постов",
  "Ответы под постами",
  "Новые подписчики",
];
const local_efbeba3b = {
  people: "Свои люди",
  clan: "Клан",
  itd: "Весь ИТД",
};
const local_2337b623 = (arg) =>
  Number(arg.match(/[\d,.]+/)?.[0].replace(",", ".") ?? 100);
function fn_128fab02({ rows: arg }) {
  const [local, ...local_2] = [...arg].sort(
    (arg, arg_2) => local_2337b623(arg.badge) - local_2337b623(arg_2.badge),
  );
  return imported_8("div", {
    className: local_bf41e54c.rank,
    children: [
      imported_8("b", {
        children: local.badge,
      }),
      imported_8("span", {
        children: local.value,
      }),
      local_2.length > 0 &&
        imported_8("dl", {
          children: local_2.map((arg) =>
            imported_8(
              "div",
              {
                children: [
                  imported_8("dt", {
                    children: arg.value,
                  }),
                  imported_8("dd", {
                    children: arg.badge,
                  }),
                ],
              },
              arg.value,
            ),
          ),
        }),
    ],
  });
}
function fn_e096b771({
  d: arg,
  r: arg_2,
  name: arg_3,
  share: arg_4,
  paused: arg_5,
  reduced: arg_6,
}) {
  const local = imported_16((arg) => arg.profile);
  const local_2 = arg.favorites?.slice(0, 5) ?? [];
  const local_3 =
    arg.nowkie && arg.nowkie.likes + arg.nowkie.reposts > 0 ? arg.nowkie : null;
  const local_4 = fn_88533eac(arg_2).filter((arg) => arg.badge);
  const { ranks: local_5, missedClan: local_6 } = arg;
  const local_7 = [
    local_2.length || local_3 ? "people" : null,
    local_5 || local_6 ? "clan" : null,
    local_4.length ? "itd" : null,
  ].filter((arg) => arg !== null);
  const [local_8, local_9] = imported_9(0);
  const [local_10, local_11] = imported_9(false);
  imported_10(() => {
    if (arg_5 || arg_6 || local_10 || local_8 >= local_7.length - 1) {
      return;
    }
    const local = setTimeout(() => local_9(local_8 + 1), 7000);
    return () => clearTimeout(local);
  }, [local_8, local_7.length, arg_5, arg_6, local_10]);
  const local_12 = local_7[local_8];
  return imported_8(fn_05ef3709, {
    title: "Твой круг",
    children: [
      local_7.length > 1 &&
        imported_8(fn_7f453fc8, {
          values: local_7.map((arg) => {
            if (arg === "clan" && local_5) {
              return `${local_efbeba3b.clan} ${local_5.emoji}`;
            }
            return local_efbeba3b[arg];
          }),
          value: local_8,
          select: (arg) => {
            local_11(true);
            local_9(arg);
          },
        }),
      imported_8("div", {
        className: local_bf41e54c.panels,
        children:
          local_12 === "people"
            ? imported_8(imported_7, {
                children: [
                  local_2.length > 0 &&
                    imported_8(imported_7, {
                      children: [
                        imported_8("p", {
                          className: local_bf41e54c.caption,
                          children:
                            "Чьи посты ты чаще всего лайкал и комментировал",
                        }),
                        imported_8("ol", {
                          className: local_bf41e54c.people,
                          children: local_2.map((arg, arg_2) =>
                            imported_8(
                              "li",
                              {
                                children: [
                                  imported_8("strong", {
                                    children: arg_2 + 1,
                                  }),
                                  imported_8(imported_35, {
                                    src: arg.emoji || null,
                                    username: arg.handle,
                                    size: "sm",
                                  }),
                                  imported_8("b", {
                                    children: arg.name,
                                  }),
                                  imported_8("small", {
                                    children: ["@", arg.handle],
                                  }),
                                ],
                              },
                              arg.handle,
                            ),
                          ),
                        }),
                      ],
                    }),
                  local_3 &&
                    imported_8("div", {
                      className: local_bf41e54c.guest,
                      children: [
                        imported_8("strong", {
                          children: local_fde36742.format(
                            local_3.likes || local_3.reposts,
                          ),
                        }),
                        imported_8("div", {
                          children: [
                            imported_8("b", {
                              children: [
                                local_3.likes
                                  ? fn_78050863(local_3.likes, [
                                      "лайк",
                                      "лайка",
                                      "лайков",
                                    ])
                                  : fn_78050863(local_3.reposts, [
                                      "репост",
                                      "репоста",
                                      "репостов",
                                    ]),
                                " от Ильи Новки",
                              ],
                            }),
                            !!local_3.likes &&
                              !!local_3.reposts &&
                              imported_8("small", {
                                children: [
                                  "И ещё ",
                                  local_0086c774_2(local_3.reposts, [
                                    "репост",
                                    "репоста",
                                    "репостов",
                                  ]),
                                ],
                              }),
                          ],
                        }),
                      ],
                    }),
                  local_2[0] &&
                    imported_8(fn_26f71911, {
                      text: "Весь год ждал твои посты. Давай ещё!",
                      share: arg_4,
                      subtitle: `Для @${local_2[0].handle}`,
                      label: `Открытка для @${local_2[0].handle}`,
                    }),
                ],
              })
            : local_12 === "clan"
              ? imported_8(imported_7, {
                  children: [
                    local_5 &&
                      imported_8(fn_128fab02, {
                        rows: local_5.percent.map((arg, arg_2) => ({
                          badge: `Топ ${arg}%`,
                          value: local_11c480be[arg_2],
                        })),
                      }),
                    local_6 &&
                      imported_8("div", {
                        className: local_bf41e54c.other,
                        children: [
                          imported_8("b", {
                            children: ["Ты мог быть в клане ", local_6.emoji],
                          }),
                          imported_8("strong", {
                            children: local_fde36742.format(
                              local_6.interactions,
                            ),
                          }),
                          imported_8("p", {
                            children: [
                              "Столько раз ты ставил лайки и писал комментарии у ",
                              local_0086c774_2(local_6.authors, [
                                "автора",
                                "авторов",
                                "авторов",
                              ]),
                              " из этого клана",
                            ],
                          }),
                        ],
                      }),
                  ],
                })
              : imported_8(imported_7, {
                  children: [
                    imported_8("div", {
                      className: local_bf41e54c.you,
                      children: [
                        imported_8(imported_35, {
                          src:
                            local?.avatar ||
                            local_5?.emoji ||
                            arg_3.trim()[0] ||
                            null,
                          baseAvatar: local?.baseAvatar,
                          username: local?.username,
                          size: "xl",
                        }),
                        imported_8("b", {
                          children: ["@", local?.username || arg_3],
                        }),
                      ],
                    }),
                    imported_8(fn_128fab02, {
                      rows: local_4.map((arg) => ({
                        badge: arg.badge,
                        value:
                          arg.value +
                          (arg.key === "likesGiven" ? " от тебя" : ""),
                      })),
                    }),
                  ],
                }),
      }),
    ],
  });
}
const local_6b3bcdcd = "yr26_AbXc0HUt";
const local_7a46038e = "yr26_OHOpFBh8";
const local_f0f438d0 = "yr26_-g-k0ze6";
const local_cc3850f6 = "yr26_rX2j7ocs";
const local_1afd856d = "yr26_x1rbJ-XH";
const local_c494b9af = "yr26_Hff1uEin";
const local_f9d14ec1 = {
  wall: local_6b3bcdcd,
  exhibit: local_7a46038e,
  lamp: local_f0f438d0,
  frame: local_cc3850f6,
  post: local_1afd856d,
  plaque: local_c494b9af,
};
function fn_b82bf0b8({ work: arg, rank: arg_2, active: arg_3 }) {
  const local = local_551d7dd7.find((arg) => arg.kind === arg.art);
  return imported_8("figure", {
    className: local_f9d14ec1.exhibit,
    "data-active": arg_3,
    "aria-hidden": !arg_3,
    inert: !arg_3,
    children: [
      imported_8("i", {
        className: local_f9d14ec1.lamp,
      }),
      imported_8("div", {
        className: local_f9d14ec1.frame,
        children: imported_8("div", {
          className: `${symbol_003.snapshot} ${local_f9d14ec1.post}`,
          children: [
            imported_8(imported_35, {
              src: arg.author[0],
              size: "sm",
            }),
            imported_8("div", {
              className: symbol_003.snapshotByline,
              children: imported_8("span", {
                className: local_be2f7d6b.author,
                children: imported_8("b", {
                  children: arg.author,
                }),
              }),
            }),
            arg.text.trim() &&
              imported_8("div", {
                className: `${imported_43.text} ${symbol_003.snapshotText}`,
                children: imported_8(imported_36, {
                  text: arg.text,
                }),
              }),
            local?.image &&
              imported_8(fn_19c038a6, {
                className: symbol_003.snapshotImage,
                src: local.image,
                fullSrc: local.fullImage,
                alt: arg.title,
                showZoomHint: true,
              }),
            imported_8("footer", {
              className: local_be2f7d6b.counts,
              children: imported_8("span", {
                className: imported_45.views,
                "aria-label": `Лайки, ${arg.likes}`,
                children: [
                  imported_8(imported_44, {
                    size: 15,
                  }),
                  local_2293605f(arg.likes),
                ],
              }),
            }),
          ],
        }),
      }),
      imported_8("figcaption", {
        className: local_f9d14ec1.plaque,
        children: [
          imported_8("b", {
            children: arg_2
              ? `№${arg_2}`
              : imported_8(imported_48, {
                  size: 22,
                }),
          }),
          imported_8("span", {
            children: [
              imported_8("strong", {
                children: arg_2 ? `"${arg.title}"` : arg.author,
              }),
              arg_2 ? arg.author : `Под постом "${arg.title}"`,
            ],
          }),
        ],
      }),
    ],
  });
}
function fn_1f81e937({ d: arg }) {
  const [local, local_2] = imported_9(arg.gallery?.length ? 0 : 1);
  const [local_3, local_4] = imported_9(0);
  const local_5 = imported_2(null);
  const local_6 = imported_2(false);
  const local_7 = (local ? arg.picks : arg.gallery).slice(0, 5);
  const local_8 = arg.comments?.[local];
  const local_9 = local_8 ? [...local_7, local_8] : local_7;
  const local_10 = local_3 === local_7.length;
  function fn(arg) {
    if (!(!arg.isPrimary || arg.button !== 0)) {
      local_5.current = {
        x: arg.clientX,
        y: arg.clientY,
        id: arg.pointerId,
      };
      local_6.current = false;
    }
  }
  function fn_2(arg) {
    const local = local_5.current;
    if (!local || local.id !== arg.pointerId) {
      return;
    }
    local_5.current = null;
    const local_2 = arg.clientX - local.x;
    if (!(
      Math.abs(local_2) < 32 ||
      Math.abs(local_2) < Math.abs(arg.clientY - local.y)
    )) {
      local_6.current = true;
      local_4(
        Math.max(
          0,
          Math.min(local_9.length - 1, local_3 + (local_2 < 0 ? 1 : -1)),
        ),
      );
    }
  }
  return imported_8(fn_05ef3709, {
    title: "Музей года",
    sub: local_10
      ? "Самый популярный комментарий"
      : "Посты, которые собрали больше всего лайков",
    children: [
      !!arg.picks?.length &&
        !!arg.gallery?.length &&
        imported_8(fn_7f453fc8, {
          values: ["Мой зал", "Общий зал"],
          value: local,
          select: (arg) => {
            local_2(arg);
            local_4(0);
          },
        }),
      imported_8("div", {
        className: local_f9d14ec1.wall,
        "data-interactive": true,
        style: {
          "--offset": -local_3,
        },
        onPointerDown: fn,
        onPointerUp: fn_2,
        onPointerLeave: fn_2,
        onPointerCancel: () => {
          local_5.current = null;
        },
        onDragStart: (arg) => arg.preventDefault(),
        onClickCapture: (arg) => {
          if (local_6.current && arg.detail) {
            arg.stopPropagation();
            arg.preventDefault();
          }
        },
        children: local_9.map((arg, arg_2) =>
          imported_8(
            fn_b82bf0b8,
            {
              work: arg,
              rank: arg_2 < local_7.length ? arg_2 + 1 : null,
              active: arg_2 === local_3,
            },
            `${local}:${arg_2}`,
          ),
        ),
      }),
      local_9.length > 1 &&
        imported_8(fn_4766b3a5, {
          pos: local_3,
          total: local_9.length,
          select: local_4,
          label: local_10
            ? "Комментарий года"
            : `Пост ${local_3 + 1} из ${local_7.length}`,
        }),
    ],
  });
}
const local_f06debfc_17 = 1800;
const local_58eaec6f = "Буду через 15 минут";
const local_d1bd3e60 = [
  {
    size: local_58eaec6f.length,
    title: `Записка на двери магазина "${local_58eaec6f}"`,
  },
  {
    size: 3 * local_f06debfc_17,
    title: "Меню ресторана",
  },
  {
    size: 457 * local_f06debfc_17,
    title: 'Первый том "Войны и мира"',
  },
];
function fn_41b05709(arg) {
  const local = local_d1bd3e60.reduce((arg, arg_2) => {
    if (Math.abs(arg_2.size - arg) < Math.abs(arg.size - arg)) {
      return arg_2;
    }
    return arg;
  });
  const local_2 = (arg / local.size).toLocaleString("ru", {
    maximumFractionDigits: 1,
  });
  return {
    title: local.title,
    multiple: local_2 === "1" ? "" : `× ${local_2}`,
  };
}
const local_27e13202 = "yr26_lW5FsNz0";
const local_289511ec = "yr26_u2YzbQEV";
const local_2db93ffd = "yr26_r03-nzH4";
const local_0ab0f2a1 = "yr26_qhYD4UXc";
const local_5017e70a = "yr26_klNLNDIa";
const local_0d016323 = "yr26_x20ZnRbu";
const local_9593daec = "yr26_htnTXPBR";
const local_b6e60629 = "yr26_3f5uM67G";
const local_3a88ff8e = "yr26_Jl7-1FGj";
const local_2926f668 = {
  content: local_27e13202,
  summary: local_289511ec,
  compose: local_2db93ffd,
  languages: local_0ab0f2a1,
  book: local_5017e70a,
  left: local_0d016323,
  right: local_9593daec,
  words: local_b6e60629,
  hashtags: local_3a88ff8e,
};
function fn_ab9be05d(arg, arg_2, arg_3) {
  const [local, local_2] = imported_9(0);
  const [local_3, local_4] = imported_9(false);
  imported_10(() => {
    if (arg_3 || local_3 || arg < 2) {
      return;
    }
    const local = setInterval(() => local_2((arg) => (arg + 1) % arg), arg_2);
    return () => clearInterval(local);
  }, [arg, arg_2, arg_3, local_3]);
  return [
    local,
    (arg) => {
      local_4(true);
      local_2(arg);
    },
  ];
}
function fn_9ae60801({ tags: arg, stopped: arg_2, hold: arg_3 }) {
  const [local, local_2] = fn_ab9be05d(arg.length, 3800, arg_2);
  return imported_8("ol", {
    className: local_2926f668.hashtags,
    children: arg.map(({ tag: arg, posts: arg_2 }, arg_3) =>
      imported_8(
        "li",
        {
          style: {
            "--i": arg_3,
          },
          children: imported_8("button", {
            type: "button",
            "aria-pressed": local === arg_3,
            onClick: () => {
              arg_3();
              local_2(arg_3);
            },
            children: [
              imported_8("span", {
                children: ["#", arg],
              }),
              imported_8("small", {
                children: [
                  local_2293605f(arg_2),
                  "./recap-story.js",
                  fn_78050863(arg_2, ["пост", "поста", "постов"]),
                ],
              }),
            ],
          }),
        },
        arg,
      ),
    ),
  });
}
function fn_85b503dd({ characters: arg, languages: arg_2, reduced: arg_3 }) {
  const local = Math.ceil(arg / local_f06debfc_17);
  const local_2 = fn_3f5c7448(local, !arg_3, 1450, 400);
  const local_3 = fn_41b05709(arg);
  return imported_8("div", {
    className: local_2926f668.summary,
    children: [
      arg > 0 &&
        imported_8(imported_7, {
          children: [
            imported_8("p", {
              children: [
                local_2293605f(arg),
                "./recap-story.js",
                fn_78050863(arg, ["знак", "знака", "знаков"]),
                " в постах и комментариях",
              ],
            }),
            imported_8("div", {
              className: local_2926f668.book,
              children: [
                imported_8("div", {
                  className: local_2926f668.left,
                  children: [
                    imported_8("strong", {
                      ref: local_2,
                    }),
                    fn_78050863(local, ["страница", "страницы", "страниц"]),
                  ],
                }),
                imported_8("div", {
                  className: local_2926f668.right,
                  children: [
                    imported_8("small", {
                      children: "По объёму",
                    }),
                    imported_8("b", {
                      children: local_3.title,
                    }),
                    local_3.multiple &&
                      imported_8("strong", {
                        children: local_3.multiple,
                      }),
                  ],
                }),
                [0, 1, 2].map((arg) =>
                  imported_8(
                    "em",
                    {
                      style: {
                        "--leaf": arg,
                      },
                      "aria-hidden": "true",
                    },
                    arg,
                  ),
                ),
              ],
            }),
          ],
        }),
      arg_2.length > 1 &&
        imported_8("div", {
          className: local_2926f668.languages,
          children: [
            imported_8("b", {
              children: [
                "Полиглот: ",
                arg_2.length,
                "./recap-story.js",
                fn_78050863(arg_2.length, ["язык", "языка", "языков"]),
              ],
            }),
            imported_8("p", {
              children: arg_2.join(", "),
            }),
          ],
        }),
    ],
  });
}
function fn_a6584fa1({
  d: arg,
  drafts: arg_2,
  share: arg_3,
  reduced: arg_4,
  paused: arg_5,
}) {
  const local = (arg.words ?? []).slice(0, 5);
  const local_2 = (arg.tags ?? []).slice(0, 3);
  const local_3 = (arg.languages?.length ?? 0) > 1;
  const local_4 = [
    ...(local_6fd692fd(arg.characters) || local_3 ? ["Книга"] : []),
    ...(local_2.length ? ["Хештеги"] : []),
    "Пост",
  ];
  const [local_5, local_6] = imported_9(0);
  const [local_7, local_8] = imported_9(false);
  const local_9 = local_4[local_5];
  imported_10(() => {
    if (local_7 || arg_5 || arg_4 || local_9 === "Пост") {
      return;
    }
    const local = setTimeout(
      () => local_6(local_5 + 1),
      local_9 === "Книга" ? 7500 : local_2.length * 3800,
    );
    return () => clearTimeout(local);
  }, [local_7, arg_5, arg_4, local_9, local_5, local_2.length]);
  const [local_10, local_11] = imported_9(arg_2.words ?? []);
  const [local_12, local_13] = imported_9(arg_2.sentence ?? "");
  function fn(arg) {
    arg_2.sentence = arg;
    local_13(arg);
  }
  function fn_2(arg) {
    const local = local_10.includes(arg);
    const local_2 = local
      ? local_10.filter((arg) => arg !== arg)
      : [...local_10, arg];
    arg_2.words = local_2;
    local_11(local_2);
    fn(
      local
        ? local_12
            .split("./recap-story.js")
            .filter((arg) => arg !== local[arg])
            .join("./recap-story.js")
        : `${local_12.trim()} ${local[arg]}`.trim().slice(0, 120),
    );
  }
  return imported_8(fn_05ef3709, {
    title: "Твои слова",
    children: [
      local_4.length > 1 &&
        imported_8(fn_7f453fc8, {
          values: local_4,
          value: local_5,
          select: (arg) => {
            local_8(true);
            local_6(arg);
          },
        }),
      imported_8("div", {
        className: local_2926f668.content,
        children:
          local_9 === "Книга"
            ? imported_8(fn_85b503dd, {
                characters: arg.characters ?? 0,
                languages: arg.languages ?? [],
                reduced: arg_4,
              })
            : local_9 === "Хештеги"
              ? imported_8(fn_9ae60801, {
                  tags: local_2,
                  stopped: arg_5 || arg_4,
                  hold: () => local_8(true),
                })
              : imported_8("div", {
                  className: local_2926f668.compose,
                  children: [
                    imported_8("p", {
                      children: local.length
                        ? "Собери пост из своих частых слов"
                        : "Напиши пару слов о своём годе",
                    }),
                    imported_8("textarea", {
                      "aria-label": "Текст поста",
                      value: local_12,
                      maxLength: 120,
                      onInput: (arg) => fn(arg.currentTarget.value),
                      placeholder: "Мои слова года",
                    }),
                    local.length > 0 &&
                      imported_8("div", {
                        className: local_2926f668.words,
                        children: local.map((arg, arg_2) =>
                          imported_8(
                            "button",
                            {
                              type: "button",
                              "aria-pressed": local_10.includes(arg_2),
                              onClick: () => fn_2(arg_2),
                              children: arg,
                            },
                            arg,
                          ),
                        ),
                      }),
                    imported_8(fn_26f71911, {
                      text: local_12,
                      share: arg_3,
                      label: "В редактор поста",
                      subtitle: "Мои слова года",
                    }),
                  ],
                }),
      }),
    ],
  });
}
const local_760ee3de = "yr26_ONIaIsuz";
const local_b86a5843 = "yr26_vX9Bz6ST";
const local_bf6ee738 = "yr26_XxZe-sIa";
const local_a4e6c3a1 = "yr26_NV6HCkf5";
const local_cf5b56e6 = "yr26_18l-3BNx";
const local_ab3e65a8 = "yr26_JqraCq-K";
const local_8e8f6d94 = "yr26_-jr-EF6m";
const local_d1551968 = "yr26_dqcoRA4X";
const local_db8ccb1e = {
  cinema: local_760ee3de,
  hall: local_b86a5843,
  screen: local_bf6ee738,
  seats: local_a4e6c3a1,
  track: local_cf5b56e6,
  bar: local_ab3e65a8,
  pass: local_8e8f6d94,
  fill: local_d1551968,
};
const local_2e104cd5 = [
  ["Философский камень", 152],
  ["Тайная комната", 161],
  ["Узник Азкабана", 142],
  ["Кубок огня", 157],
  ["Орден Феникса", 138],
  ["Принц-полукровка", 153],
  ["Дары смерти. Часть 1", 146],
  ["Дары смерти. Часть 2", 130],
];
const local_97c8ee24 = [
  [567, 10],
  [549, 10],
  [558, 10],
  [545, 10],
  [563, 10],
  [562, 10],
  [440, 7],
  [432, 6],
];
const local_308caee7 = ["фильм", "фильма", "фильмов"];
const local_6e9878ab = ["сезон", "сезона", "сезонов"];
const local_88226806 = ["серия", "серии", "серий"];
const local_8bc33bc8 = (arg, arg_2) =>
  `${local_2293605f(arg)} ${fn_78050863(arg, arg_2)}`;
function fn_42b662d7(arg, arg_2) {
  const local = arg_2.reduce((arg, arg_2) => arg + arg_2);
  let local_2 = arg % local;
  let local_3 = 0;
  while (local_3 < arg_2.length && local_2 >= arg_2[local_3]) {
    local_2 -= arg_2[local_3++];
  }
  return {
    cycles: Math.floor(arg / local),
    position: local_3,
    rest: local_2,
    fill: (arg % local) / local,
    lengths: arg_2,
  };
}
const local_f06debfc_18 = 55;
const local_eec9d510 = (arg, arg_2, arg_3) => {
  if (arg) {
    return (
      arg_2 +
      (arg > 1 ? ` × ${local_2293605f(arg)}` : "") +
      (arg_3 ? ` и ещё ${arg_3}` : "")
    );
  }
  return arg_3;
};
function fn_46053b6e(arg) {
  const local = fn_42b662d7(
    arg,
    local_2e104cd5.map((arg) => arg[1]),
  );
  const local_2 = fn_42b662d7(
    arg,
    local_97c8ee24.map((arg) => arg[0]),
  );
  const local_3 = fn_42b662d7(arg, [local_f06debfc_18 * 60]);
  const local_4 = Math.floor(local_3.fill * 100);
  const local_5 = [
    local_3.cycles &&
      local_8bc33bc8(local_3.cycles, [
        "прохождение",
        "прохождения",
        "прохождений",
      ]),
    local_3.rest && (local_4 ? `${local_4}%` : "<1%"),
  ]
    .filter(Boolean)
    .join(" и ещё ");
  const [local_6, local_7] = local_97c8ee24[local_2.position];
  const local_8 = Math.floor(local_2.rest / (local_6 / local_7));
  return {
    hp: local,
    got: local_2,
    gta: local_3,
    story: local_5,
    films:
      local_eec9d510(
        local.cycles,
        "Все 8 фильмов",
        local.position
          ? local.cycles
            ? local_2293605f(local.position)
            : local_8bc33bc8(local.position, local_308caee7)
          : "",
      ) || `${local_2293605f(arg)} мин первого фильма`,
    tv:
      local_eec9d510(
        local_2.cycles,
        "Все 8 сезонов",
        [
          local_2.position && local_8bc33bc8(local_2.position, local_6e9878ab),
          local_8 && local_8bc33bc8(local_8, local_88226806),
        ]
          .filter(Boolean)
          .join(" и "),
      ) || `${local_2293605f(arg)} мин первой серии`,
    film: `"${local_2e104cd5[local.position][0]}", ${local.rest + 1}-я минута`,
    episode:
      "" + (local_2.position + 1) + " сезон, " + (local_8 + 1) + " серия",
  };
}
function fn_f5fce850({
  title: arg,
  result: arg_2,
  now: arg_3,
  time: arg_4,
  still: arg_5,
}) {
  const local = arg_4.lengths.reduce((arg, arg_2) => arg + arg_2);
  const local_2 = arg_4.lengths
    .slice(0, -1)
    .map(
      (arg, arg_2) =>
        (arg_4.lengths.slice(0, arg_2 + 1).reduce((arg, arg_2) => arg + arg_2) /
          local) *
        100,
    );
  const local_3 = local_2.length
    ? `linear-gradient(90deg,#000 0${local_2.map((arg) => `,#000 ${arg}%,#0000 ${arg}%,#0000 calc(${arg}% + 3px),#000 calc(${arg}% + 3px)`).join("")})`
    : "none";
  return imported_8("div", {
    className: local_db8ccb1e.track,
    "data-still": arg_5 || undefined,
    style: {
      "--passes": Math.min(arg_4.cycles, 3),
      "--fill": arg_4.fill,
    },
    children: [
      imported_8("span", {
        children: arg,
      }),
      imported_8("b", {
        children: arg_2,
      }),
      imported_8("div", {
        className: local_db8ccb1e.bar,
        style: {
          maskImage: local_3,
          WebkitMaskImage: local_3,
        },
        "aria-hidden": "true",
        children: [
          arg_4.cycles > 0 &&
            imported_8("i", {
              className: local_db8ccb1e.pass,
            }),
          imported_8("i", {
            className: local_db8ccb1e.fill,
          }),
        ],
      }),
      imported_8("small", {
        children: arg_3,
      }),
    ],
  });
}
function fn_3c4a0bb5({ minutes: arg, still: arg_2 }) {
  const [local, local_2, local_3] =
    arg >= 60
      ? [
          Math.floor(arg / 60),
          "ч",
          arg % 60 ? `${local_2293605f(arg % 60)} мин` : "",
        ]
      : [arg, "мин", ""];
  const local_4 = fn_3f5c7448(local, !arg_2, 1500, 350);
  const {
    hp: local_5,
    got: local_6,
    gta: local_7,
    story: local_8,
    films: local_9,
    tv: local_10,
    film: local_11,
    episode: local_12,
  } = fn_46053b6e(arg);
  return imported_8("div", {
    className: local_db8ccb1e.cinema,
    children: [
      imported_8("div", {
        className: local_db8ccb1e.hall,
        "aria-label": `${local_2293605f(local)} ${local_2} ${local_3}`,
        children: [
          imported_8("div", {
            className: local_db8ccb1e.screen,
            children: [
              imported_8("strong", {
                ref: local_4,
              }),
              imported_8("b", {
                children: [local_2, local_3 && ` ${local_3}`],
              }),
            ],
          }),
          imported_8("svg", {
            className: local_db8ccb1e.seats,
            viewBox: "0 0 320 44",
            "aria-hidden": "true",
            children: [
              [0, 1, 2, 3, 4, 5, 6, 7].map((arg) =>
                imported_8(
                  "path",
                  {
                    d: `M${arg * 42 - 14} 44V22q0-12 12-12h18q12 0 12 12V44Z`,
                  },
                  arg,
                ),
              ),
              [0, 1, 2, 3, 4, 5, 6].map((arg) =>
                imported_8(
                  "path",
                  {
                    d: `M${arg * 48 + 8} 44V32q0-9 9-9h22q9 0 9 9V44Z`,
                  },
                  `f${arg}`,
                ),
              ),
            ],
          }),
        ],
      }),
      imported_8(fn_f5fce850, {
        title: "Гарри Поттер",
        result: local_9,
        now: local_11,
        time: local_5,
        still: arg_2,
      }),
      imported_8(fn_f5fce850, {
        title: "Игра престолов",
        result: local_10,
        now: local_12,
        time: local_6,
        still: arg_2,
      }),
      imported_8(fn_f5fce850, {
        title: "GTA 6",
        result: local_8,
        now: `Основной сюжет, около ${local_f06debfc_18} часов`,
        time: local_7,
        still: arg_2,
      }),
    ],
  });
}
const local_f06debfc_19 = 9000;
const local_f06debfc_20 = 10;
const local_f06debfc_21 = 0.15;
const local_f06debfc_22 = 10;
function fn_999a25d6({ shares: arg }) {
  const local = arg.length;
  const local_2 = arg[0].length;
  const local_3 = (arg) => Math.min(local - 1, Math.max(0, arg));
  const local_4 = ((arg) =>
    arg.map((arg, arg_2) => {
      const local = Math.min(arg, arg_2, local - 1 - arg_2);
      return arg[arg_2].map((arg, arg_2) => {
        let local = 0;
        for (let local = arg_2 - local; local <= arg_2 + local; local++) {
          local += arg[local][arg_2];
        }
        return local / (2 * local + 1);
      });
    }))(local_f06debfc_22);
  const local_5 = [...local_4[0].keys()];
  const local_6 = local_4.map((arg, arg_2) => {
    const local = arg_2 === 0 || arg_2 === local - 1 ? 0 : local_f06debfc_21;
    for (let local = true; local;) {
      local = false;
      for (let local = 0; local + 1 < local_5.length; local++) {
        const local = local_5[local];
        const local_2 = local_5[local + 1];
        if (arg[local_2] > arg[local] + local) {
          local_5[local] = local_2;
          local_5[local + 1] = local;
          local = true;
        }
      }
    }
    const local_2 = Array(local_2);
    local_5.forEach((arg, arg_2) => (local_2[arg] = arg_2));
    return local_2;
  });
  return (arg) => {
    const local = Math.min(1, Math.max(0, arg / local_f06debfc_19));
    const local_2 =
      -local_f06debfc_20 +
      (local - 1 + 2 * local_f06debfc_20) *
        (0.8 * local + 0.2 * local * local * (3 - 2 * local));
    const local_3 = local_3(local_2);
    const local_4 = Math.floor(local_3);
    const local_5 = local_3(local_4 + 1);
    const local_6 = local_4[local_4].map(
      (arg, arg_2) =>
        arg + (local_4[local_5][arg_2] - arg) * (local_3 - local_4),
    );
    const local_7 = local_6.map((arg, arg_2) => {
      let local = 0;
      let local_2 = 0;
      for (
        let local = Math.ceil(local_2 - local_f06debfc_20);
        local <= local_2 + local_f06debfc_20;
        local++
      ) {
        const local = 1 - Math.abs(local - local_2) / local_f06debfc_20;
        const local_2 = local * local * (3 - 2 * local);
        local += local_2 * local_6[local_3(local)][arg_2];
        local_2 += local_2;
      }
      return local / local_2;
    });
    return {
      day: Math.round(local_3),
      values: local_6,
      positions: local_7,
    };
  };
}
const local_615b6f25 = "../assets/nowkie-scale-cq4-q3s-sy.png";
const local_d4ddbd35 = {
  vectorEffect: "non-scaling-stroke",
  fill: "none",
  strokeWidth: 0.7,
};
function fn_352912a1({ id: arg, stops: arg_2 }) {
  return imported_8("linearGradient", {
    id: arg,
    children: arg_2.map((arg, arg_2) =>
      imported_8(
        "stop",
        {
          offset: arg_2 / (arg_2.length - 1),
          stopColor: arg,
        },
        arg + arg_2,
      ),
    ),
  });
}
const local_6f086971 = (arg, arg_2, arg_3, arg_4, arg_5) =>
  Array.from(
    {
      length: arg_3 + 1,
    },
    (arg, arg_2) => {
      const local = arg + ((arg_2 - arg) * arg_2) / arg_3;
      return `${(arg_2 ? "L" : "M") + (arg_2 % 2 ? arg_5(local) : arg_4(local))} ${local}`;
    },
  ).join("");
const local_bf6a5597 = [1, -1]
  .map(
    (arg) =>
      local_6f086971(
        0,
        -57,
        4,
        (arg) => arg * (62.5 + arg * 0.46),
        (arg) => arg * (48 + arg * 0.3),
      ) +
      local_6f086971(
        0,
        -57,
        4,
        (arg) => arg * (48 + arg * 0.3),
        (arg) => arg * (62.5 + arg * 0.46),
      ),
  )
  .join("");
const local_39286ed7 =
  local_bf6a5597 +
  local_6f086971(
    -62,
    -115,
    5,
    (arg) => -34 - (arg + 62) * 0.245,
    (arg) => 34 + (arg + 62) * 0.245,
  ) +
  local_6f086971(
    -120,
    -276,
    13,
    (arg) => -19 - (arg + 120) * 0.09,
    (arg) => 19 + (arg + 120) * 0.09,
  ) +
  local_6f086971(
    -120,
    -276,
    13,
    (arg) => 19 + (arg + 120) * 0.09,
    (arg) => -19 - (arg + 120) * 0.09,
  );
function fn_36ffc085() {
  return imported_8("g", {
    children: [
      imported_8("path", {
        d: "M-62.5 0Q-45-28-36-57H-40V-62H-34Q-24-92-21-115H-24V-120H-19Q-9-200-5-276H-7V-281H-4V-292H-2V-300H-.7V-330H.7V-300H2V-292H4V-281H7V-276H5Q9-200 19-120H24V-115H21Q24-92 34-62H40V-57H36Q45-28 62.5 0H37C35-22 18-38 0-39C-18-38-35-22-37 0ZM-22-62Q-10-88-4-115H4Q10-88 22-62Z",
        fill: "url(#bronze)",
        fillRule: "evenodd",
      }),
      imported_8("path", {
        d: local_39286ed7,
        stroke: "#6d4a22",
        opacity: ".7",
        ...local_d4ddbd35,
      }),
      imported_8("path", {
        d: "M-40-62h80v5h-80zM-24-120h48v5h-48zM-7-281h14v5h-14z",
        fill: "#6d4a22",
      }),
    ],
  });
}
const local_4f812946 = Array.from(
  {
    length: 20,
  },
  (arg, arg_2) =>
    `M-30 ${-15 - 15 * arg_2}H12${arg_2 < 14 ? `M14 ${-15 - 15 * arg_2}H54` : ""}`,
).join("");
function fn_8a1cb413() {
  return imported_8("g", {
    children: [
      imported_8("path", {
        d: "M14 0V-215Q20-236 30-243H33Q46-232 54-212V0Z",
        fill: "url(#deepglass)",
      }),
      imported_8("path", {
        d: "M-30 0V-330Q-29-360-22-374H-19Q0-352 12-310V0Z",
        fill: "url(#deepglass)",
      }),
      imported_8("path", {
        d: local_4f812946,
        stroke: "#0d2550",
        opacity: ".55",
        ...local_d4ddbd35,
      }),
      imported_8("path", {
        d: "M-19-374Q0-352 12-310M30-243Q46-232 54-212",
        stroke: "#bfe0ff",
        ...local_d4ddbd35,
      }),
      imported_8("path", {
        d: "M-40 0V-20H62V0Z",
        fill: "#1c3566",
      }),
    ],
  });
}
function fn_2260fef8() {
  return imported_8("g", {
    children: [
      imported_8("path", {
        d: "M-64 0V-25H-48V-88H-38V-268H-31V-300H-24V-322H-16V-345H-11V-362Q-8-376-4-381H-1V-440L0-443H0L1-440V-381H4Q8-376 11-362V-345H16V-322H24V-300H31V-268H38V-88H48V-25H64V0Z",
        fill: "url(#stone)",
      }),
      imported_8("path", {
        d: Array.from(
          {
            length: 11,
          },
          (arg, arg_2) => `M${-34 + 6.8 * arg_2} -90V-266`,
        ).join(""),
        stroke: "#ffffff",
        opacity: ".35",
        ...local_d4ddbd35,
      }),
      imported_8("path", {
        d: "M-24-300H24V-322H16V-345H11V-362Q8-376 4-381H-4Q-8-376-11-362V-345H-16V-322H-24Z",
        fill: "#ffd27a",
        opacity: ".82",
      }),
      imported_8("path", {
        d: "M-11-362H11M-16-345H16M-24-322H24",
        stroke: "#7a5a26",
        ...local_d4ddbd35,
      }),
    ],
  });
}
function fn_907f9a47() {
  return imported_8("g", {
    children: [
      imported_8("path", {
        d: "M-30 0C-32-110-24-250-6-400L0-462L6-400C24-250 32-110 30 0Z",
        fill: "url(#iceglass)",
      }),
      [-22, -11, 0, 11, 22].map((arg) =>
        imported_8(
          "path",
          {
            d: `M${arg} 0C${arg + 20} -140 ${arg * 0.3 - 10} -300 0 -455`,
            stroke: "#e4f4ff",
            opacity: ".45",
            ...local_d4ddbd35,
          },
          arg,
        ),
      ),
    ],
  });
}
function fn_5b587a66() {
  const local = (arg) =>
    `M${arg - 3.5} 0L${arg - 2} -24Q${arg} -29 ${arg + 2} -24L${arg + 3.5} 0Z`;
  return imported_8("g", {
    children: [
      imported_8("path", {
        d: `M-30 0L-9-63H9L30 0Z${[-15, -5, 5, 15].map(local).join("")}`,
        fill: "url(#concrete)",
        fillRule: "evenodd",
      }),
      imported_8("path", {
        d: "M-9-63L-4.6-385H4.6L9-63Z",
        fill: "url(#concrete)",
      }),
      imported_8("path", {
        d: "M-3-385L-.8-540H.8L3-385Z",
        fill: "#f2f5fb",
      }),
      Array.from(
        {
          length: 7,
        },
        (arg, arg_2) => {
          const local = -398 - arg_2 * 20;
          const local_2 = 3 - (2.2 * (-local - 385)) / 155;
          return imported_8(
            "path",
            {
              d: `M${-local_2} ${local}h${2 * local_2}v-10h${-2 * local_2}Z`,
              fill: "#ff6464",
            },
            arg_2,
          );
        },
      ),
      imported_8("rect", {
        x: "-7.5",
        y: "-269",
        width: "15",
        height: "4",
        rx: "1.5",
        fill: "#dfe8f7",
      }),
      imported_8("rect", {
        x: "-10",
        y: "-335",
        width: "20",
        height: "9",
        rx: "2",
        fill: "#f1f5fc",
      }),
      imported_8("rect", {
        x: "-9",
        y: "-342",
        width: "18",
        height: "6",
        rx: "2",
        fill: "#c9d5ea",
      }),
      imported_8("rect", {
        x: "-7",
        y: "-347",
        width: "14",
        height: "5",
        rx: "2",
        fill: "#f1f5fc",
      }),
      imported_8("path", {
        d: "M-9-331H9",
        stroke: "#ffd27a",
        ...local_d4ddbd35,
      }),
    ],
  });
}
const local_8e2d88cc = [
  [-58, 54, -140],
  [-52, 54, -205],
  [-52, 46, -270],
  [-44, 46, -335],
  [-44, 38, -395],
  [-36, 38, -450],
  [-36, 30, -500],
  [-28, 30, -545],
  [-28, 22, -585],
  [-20, 22, -615],
  [-14, 16, -640],
];
function fn_7c76bf6d() {
  return imported_8("g", {
    children: [
      local_8e2d88cc.map(([arg, arg_2, arg_3]) =>
        imported_8(
          "path",
          {
            d: `M${arg} 0V${arg_3}H${arg_2}V0Z`,
            fill: "url(#silver)",
          },
          arg_3,
        ),
      ),
      imported_8("path", {
        d: "M-11-640L-8-700L-4-760L-1.2-828H1.2L4-760L8-700L11-640Z",
        fill: "url(#silver)",
      }),
      imported_8("path", {
        d: "M-5 0V-640H5V0Z",
        fill: "#ffffff",
        opacity: ".22",
      }),
      local_8e2d88cc.map(([arg, arg_2, arg_3]) =>
        imported_8(
          "path",
          {
            d: `M${arg} ${arg_3}H${arg_2}`,
            stroke: "#ffffff",
            opacity: ".5",
            ...local_d4ddbd35,
          },
          arg_3,
        ),
      ),
    ],
  });
}
const local_edc0448f = {
  eiffel: fn_36ffc085,
  federation: fn_8a1cb413,
  empire: fn_2260fef8,
  lakhta: fn_907f9a47,
  ostankino: fn_5b587a66,
  burj: fn_7c76bf6d,
};
function fn_5d5cfaf6() {
  return imported_8("defs", {
    children: [
      imported_8(fn_352912a1, {
        id: "bronze",
        stops: ["#a8773c", "#f4c27a", "#9a6c35"],
      }),
      imported_8(fn_352912a1, {
        id: "deepglass",
        stops: ["#22477f", "#79b0f0", "#1f4278"],
      }),
      imported_8(fn_352912a1, {
        id: "stone",
        stops: ["#4c5d8c", "#aebde2", "#45568a"],
      }),
      imported_8(fn_352912a1, {
        id: "iceglass",
        stops: ["#3a73bf", "#b4ddff", "#3263aa"],
      }),
      imported_8(fn_352912a1, {
        id: "concrete",
        stops: ["#8d9ebd", "#eef3fc", "#8193b4"],
      }),
      imported_8(fn_352912a1, {
        id: "silver",
        stops: ["#7189b6", "#e6efff", "#667fae"],
      }),
      imported_8("linearGradient", {
        id: "mountain",
        x2: "0",
        y2: "1",
        children: [
          imported_8("stop", {
            stopColor: "#41598f",
          }),
          imported_8("stop", {
            offset: "1",
            stopColor: "#1b2b58",
          }),
        ],
      }),
      imported_8("linearGradient", {
        id: "stream",
        children: [
          imported_8("stop", {
            stopColor: "#0a7cf0",
          }),
          imported_8("stop", {
            offset: ".5",
            stopColor: "#8fcbff",
          }),
          imported_8("stop", {
            offset: "1",
            stopColor: "#0a7cf0",
          }),
        ],
      }),
      imported_8("radialGradient", {
        id: "earth",
        cx: ".42",
        cy: ".58",
        r: ".62",
        children: [
          imported_8("stop", {
            stopColor: "#2f74cf",
          }),
          imported_8("stop", {
            offset: ".7",
            stopColor: "#14438a",
          }),
          imported_8("stop", {
            offset: "1",
            stopColor: "#0a2250",
          }),
        ],
      }),
      imported_8("pattern", {
        id: "swipes",
        patternUnits: "userSpaceOnUse",
        x: "-.035",
        width: ".07",
        height: ".14",
        children: [
          imported_8("rect", {
            x: ".004",
            y: ".004",
            width: ".062",
            height: ".132",
            rx: ".009",
            fill: "#f4f8ff",
          }),
          imported_8("rect", {
            x: ".011",
            y: ".018",
            width: ".048",
            height: ".044",
            rx: ".004",
            fill: "#0a7cf0",
          }),
          imported_8("path", {
            d: "M.011 .074h.048v.008h-.048zM.011 .09h.034v.008h-.034zM.011 .106h.042v.008h-.042z",
            fill: "#9db3d6",
          }),
        ],
      }),
    ],
  });
}
function fn_c1206aaa({ towers: arg }) {
  return imported_8(imported_7, {
    children: [
      imported_8("path", {
        "data-mountain": true,
        d: "M-9000 0L-6200-1900L-3900-4300L-2700-3900L-900-6600L700-7900L1500-7700L2600-8849L3500-8100L4300-8516L5600-7400L7600-6000L10200-3400L14000 0Z",
        fill: "url(#mountain)",
      }),
      imported_8("path", {
        "data-mountain": true,
        d: "M-900-6600L700-7900L1500-7700L2600-8849L3500-8100L4300-8516L5600-7400L4800-7000L3600-7500L2600-7300L1300-7000L0-6900Z",
        fill: "#e9f1ff",
        opacity: ".85",
      }),
      arg.map(({ key: arg, x: arg_2 }) => {
        const local = local_edc0448f[arg];
        return imported_8(
          "g",
          {
            transform: `translate(${arg_2} 0)`,
            children: imported_8(local, {}),
          },
          arg,
        );
      }),
      imported_8("image", {
        "data-person": true,
        href: local_615b6f25,
        x: "-1.55",
        y: "-1.91",
        width: "1.46",
        height: "1.95",
      }),
    ],
  });
}
const local_27ac6f36 = "yr26_lIbgw6gS";
const local_03554af4 = "yr26_s7AcoiBr";
const local_2fe7eee3 = "yr26_YNaX8L1Y";
const local_e10897eb = "yr26_EFwdsF3c";
const local_fd7e7ae7 = "yr26_ha-sDQi8";
const local_f20a9f39 = {
  race: local_27ac6f36,
  timeline: local_03554af4,
  beats: local_2fe7eee3,
  sky: local_e10897eb,
  readout: local_fd7e7ae7,
};
const local_c9609ed4_2 = [
  "#ffce60",
  "#64dbc5",
  "#79caff",
  "#ff9162",
  "#ff9bc2",
  "#b4acff",
  "#b0e688",
  "#ffa6ee",
];
const local_a988a5ac = new Intl.DateTimeFormat("ru", {
  timeZone: "Europe/Moscow",
  month: "long",
  year: "numeric",
});
const local_1c5fde7c = new Intl.DateTimeFormat("ru", {
  timeZone: "Europe/Moscow",
  day: "numeric",
  month: "long",
  year: "numeric",
});
const local_2351e5a1 = (arg) => `${arg.toFixed(1).replace(".", ",")}%`;
const local_0894793a = [
  {
    opacity: 0,
    transform: "translateY(4px)",
  },
  {
    opacity: 1,
    transform: "none",
  },
];
function fn_3a571088({ d: arg, reduced: arg_2, paused: arg_3 }) {
  const local = arg.race;
  const local_2 = imported_2(null);
  const local_3 = imported_14(() => fn_999a25d6(local), [local]);
  const local_4 = imported_14(
    () =>
      local.shares.map((arg, arg_2) => {
        const local =
          Date.parse(`${local.start}T12:00:00+03:00`) + arg_2 * 86400000;
        return (
          arg_2 === local.shares.length - 1 ? local_1c5fde7c : local_a988a5ac
        )
          .format(local)
          .replace(/\s*г\.$/, "");
      }),
    [local],
  );
  const local_5 = 1700;
  fn_73065a77(
    local_5 + local_f06debfc_19,
    arg_3,
    arg_2,
    (arg) => {
      const local = Math.max(0, arg - local_5);
      const local_2 = local_2.current;
      if (!local_2) {
        return;
      }
      const {
        day: local_3,
        values: local_4,
        positions: local_5,
      } = local_3(local);
      const local_6 = local_2.querySelector("time");
      if (local_6.textContent !== local_4[local_3]) {
        local_6.textContent = local_4[local_3];
        if (!arg_2) {
          local_6.animate(local_0894793a, {
            duration: 260,
            easing: "cubic-bezier(.2,0,0,1)",
          });
        }
      }
      local_2.querySelector("[data-progress]").style.transform =
        `scaleX(${local / local_f06debfc_19})`;
      const local_7 = Math.max(...local_4, 0.1);
      const local_8 = local_2.querySelectorAll("li");
      local_4.forEach((arg, arg_2) => {
        const local = local_8[arg_2];
        const local_2 = local_5[arg_2];
        local.style.transform = `translateY(${100 * local_2}%)`;
        local.style.zIndex = String(Math.round(100 - 10 * local_2));
        const local_3 = local_2 < 0.5;
        if (local.hasAttribute("data-lead") !== local_3) {
          local.toggleAttribute("data-lead", local_3);
        }
        const local_4 =
          1 -
          (1 - local_54007633(arg, 850 + arg_2 * 70, local_5 + arg_2 * 70)) **
            3;
        local.firstElementChild.style.transform = `translateX(max(${((80 * arg) / local_7) * local_4 - 100}%, -100% + 2.4em))`;
        const local_5 = local.querySelector("b");
        const local_6 = local_2351e5a1(arg * local_4);
        if (local_5.textContent !== local_6) {
          local_5.textContent = local_6;
        }
      });
    },
    0,
    0,
  );
  return imported_8(fn_05ef3709, {
    title: "Гонка кланов",
    sub: "Доля постов каждого клана за последние семь дней",
    children: [
      imported_8("div", {
        ref: local_2,
        className: local_f20a9f39.race,
        children: [
          imported_8("time", {
            children: local_4[0],
          }),
          imported_8("ol", {
            style: {
              "--rows": local.labels.length,
            },
            children: local.labels.map((arg, arg_2) =>
              imported_8(
                "li",
                {
                  style: {
                    "--clan": local_c9609ed4_2[arg_2 % local_c9609ed4_2.length],
                    transform: `translateY(${100 * arg_2}%)`,
                  },
                  "aria-label": `Клан ${arg}`,
                  children: imported_8("div", {
                    children: [
                      imported_8("span", {
                        children: arg,
                      }),
                      imported_8("b", {}),
                    ],
                  }),
                },
                arg,
              ),
            ),
          }),
          imported_8("div", {
            className: local_f20a9f39.timeline,
            children: [
              imported_8("i", {
                "data-progress": true,
              }),
              imported_8("small", {
                children: local_4[0],
              }),
              imported_8("small", {
                children: local_a988a5ac
                  .format(
                    Date.parse(`${local.start}T12:00:00+03:00`) +
                      (local.shares.length - 1) * 86400000,
                  )
                  .replace(/\s*г\.$/, ""),
              }),
            ],
          }),
        ],
      }),
      imported_8("small", {
        children: "Клан определили по эмодзи в конце года",
      }),
    ],
  });
}
const local_7c678be8 = [
  {
    key: "eiffel",
    height: 330,
    x: -390,
    caption: "Выше Эйфелевой башни",
  },
  {
    key: "federation",
    height: 374,
    x: 225,
    caption: 'Выше башни "Федерация"',
  },
  {
    key: "empire",
    height: 443,
    x: -215,
    caption: "Выше Эмпайр-стейт-билдинг",
  },
  {
    key: "lakhta",
    height: 462,
    x: 95,
    caption: "Выше Лахта-центра",
  },
  {
    key: "ostankino",
    height: 540,
    x: -95,
    caption: "Выше Останкинской башни",
  },
  {
    key: "burj",
    height: 828,
    x: 420,
    caption: "Выше Бурдж-Халифы",
  },
];
const local_f06debfc_23 = 160;
const local_f06debfc_24 = 6371000;
const local_f06debfc_25 = 100000;
const local_f06debfc_26 = 420000;
const local_92465979 = [
  [0, "Илья Новки", "С него начнём"],
  ...local_7c678be8.map((arg) => [arg.height, arg.caption, `${arg.height} м`]),
  [8849, "Выше Эвереста", "8 849 м"],
  [local_f06debfc_25, "Здесь начинается космос", "100 км"],
  [local_f06debfc_26, "Выше МКС", "420 км"],
];
const local_f06debfc_27 = 12800;
function fn_629f5233(arg) {
  const local = [
    [600, 0],
    [2000, 40],
    [3600, 300],
    [7600, 880],
    [9300, 12000],
    [10900, 500000],
  ].filter(([, arg]) => arg < arg * 0.8);
  const local_2 = [...local.map((arg) => arg[0]), local_f06debfc_27];
  const local_3 = [...local.map((arg) => Math.log1p(arg[1])), Math.log1p(arg)];
  const local_4 = local_2
    .slice(1)
    .map(
      (arg, arg_2) =>
        (local_3[arg_2 + 1] - local_3[arg_2]) / (arg - local_2[arg_2]),
    );
  const local_5 = local_2.map((arg, arg_2) => {
    if (
      arg_2 === 0 ||
      arg_2 === local_2.length - 1 ||
      local_4[arg_2 - 1] * local_4[arg_2] <= 0
    ) {
      return 0;
    }
    return (local_4[arg_2 - 1] + local_4[arg_2]) / 2;
  });
  local_4.forEach((arg, arg_2) => {
    const local = local_5[arg_2] / arg;
    const local_2 = local_5[arg_2 + 1] / arg;
    const local_3 = Math.hypot(local, local_2);
    if (local_3 > 3) {
      local_5[arg_2] = (3 * local * arg) / local_3;
      local_5[arg_2 + 1] = (3 * local_2 * arg) / local_3;
    }
  });
  return (arg) => {
    if (arg <= local_2[0]) {
      return 0;
    }
    if (arg >= local_f06debfc_27) {
      return arg;
    }
    const local = local_2.findIndex((arg, arg_2) => arg < local_2[arg_2 + 1]);
    const local_2 = local_2[local + 1] - local_2[local];
    const local_3 = (arg - local_2[local]) / local_2;
    const local_4 =
      (2 * local_3 ** 3 - 3 * local_3 ** 2 + 1) * local_3[local] +
      (local_3 ** 3 - 2 * local_3 ** 2 + local_3) * local_2 * local_5[local] +
      (-2 * local_3 ** 3 + 3 * local_3 ** 2) * local_3[local + 1] +
      (local_3 ** 3 - local_3 ** 2) * local_2 * local_5[local + 1];
    return Math.expm1(local_4);
  };
}
function fn_834fc514(arg) {
  if (arg < 1000) {
    return `${arg.toLocaleString("ru", {
      maximumFractionDigits: arg < 10 ? 1 : 0,
    })} м`;
  }
  return `${(arg / 1000).toLocaleString("ru", {
    maximumFractionDigits: arg < 100000 ? 1 : 0,
  })} км`;
}
const local_f06debfc_28 = 0.14;
const local_f06debfc_29 = 384400000;
function fn_67f0682a({ d: arg, reduced: arg_2, paused: arg_3 }) {
  const local = local_6fd692fd(arg.activeMinutes) ? arg.activeMinutes : 0;
  const local_2 = local_6fd692fd(arg.swipes);
  const [local_3, local_4] = imported_9(local_2 ? 0 : 1);
  const [local_5, local_6] = imported_9(!local_2);
  const [local_7, local_8] = imported_9(false);
  const local_9 = imported_2(null);
  const local_10 = local_3
    ? "Столько времени ты провёл в ленте"
    : `За год в ИТД ${local_2293605f(arg.swipes)} свайпов. Сложим их в стопку, каждый по 14 см`;
  function fn(arg) {
    if (arg !== local_3) {
      arg_2 ||
        local_9.current?.parentElement
          ?.querySelector("[data-story-heading] p")
          ?.animate(local_0894793a, {
            duration: 300,
            easing: "cubic-bezier(.2,0,0,1)",
          });
      local_6(true);
      local_4(arg);
    }
  }
  return imported_8(fn_05ef3709, {
    title: local ? "Год в ленте" : "До неба рукой подать",
    sub: local_10,
    children: [
      imported_8("div", {
        ref: local_9,
        className: local_f20a9f39.beats,
        "data-beat": local_3,
        children: [
          local_2 &&
            imported_8(fn_57e65831, {
              turns: arg.swipes,
              reduced: arg_2,
              paused: arg_3,
              done: () => {
                if (local && !local_7 && !arg_2) {
                  fn(1);
                }
              },
            }),
          local > 0 &&
            local_5 &&
            imported_8(fn_3c4a0bb5, {
              minutes: local,
              still: arg_2,
            }),
        ],
      }),
      local > 0 &&
        local_2 &&
        imported_8(fn_7f453fc8, {
          values: ["Свайпы", "Твоё время"],
          value: local_3,
          select: (arg) => {
            local_8(true);
            fn(arg);
          },
        }),
    ],
  });
}
const local_f06debfc_30 = 3500;
function fn_57e65831({
  turns: arg,
  reduced: arg_2,
  paused: arg_3,
  done: arg_4,
}) {
  const local = imported_2(null);
  const local_2 = arg * local_f06debfc_28;
  const local_3 = imported_14(() => fn_629f5233(local_2), [local_2]);
  const local_4 = [
    `До Луны ${fn_834fc514(local_f06debfc_29)}`,
    `Таких стопок нужно ${local_2293605f(Math.round(local_f06debfc_29 / local_2))}`,
  ];
  fn_73065a77(
    local_f06debfc_27 + local_f06debfc_30,
    arg_3,
    arg_2,
    (arg) => {
      const local = local.current;
      if (!local) {
        return;
      }
      if (arg >= local_f06debfc_27 + local_f06debfc_30) {
        arg_4();
      }
      const local_2 = local_3(arg);
      const local_3 =
        400 -
        70 *
          fn_dfc3d5d9(
            local_54007633(
              Math.log1p(local_2),
              Math.log(120000),
              Math.log(6000000),
            ),
          );
      const local_4 = 2.6 + (local_2 * local_3) / (local_3 - local_f06debfc_23);
      const local_5 = local_3 / local_4;
      const local_6 = (arg) => local.querySelector(arg);
      local_6("[data-world]").setAttribute(
        "transform",
        `translate(180 ${local_3}) scale(${local_5})`,
      );
      const local_7 = local_f06debfc_28 * local_5 >= 4;
      const local_8 = local_6("[data-stack]");
      const local_9 = local_7 ? 0.07 : Math.max(0.07, 3 / local_5);
      local_8.setAttribute("x", String(-local_9 / 2));
      local_8.setAttribute("width", String(local_9));
      local_8.setAttribute("y", String(-local_2));
      local_8.setAttribute("height", String(local_2));
      local_8.setAttribute("fill", local_7 ? "url(#swipes)" : "url(#stream)");
      local_6("[data-tip]").setAttribute(
        "transform",
        `translate(180 ${local_3 - local_2 * local_5 - 8})`,
      );
      const local_10 = local_f06debfc_24 * local_5;
      const local_11 = local_10 < 20000;
      const local_12 = Math.min(local_f06debfc_25 * local_5, 2000);
      const local_13 = local_6("[data-earth]");
      const local_14 = local_6("[data-land]");
      const local_15 = local_6("[data-air]");
      const local_16 = local_6("#air");
      local_13.setAttribute("display", local_11 ? "inline" : "none");
      local_14.setAttribute("display", local_11 ? "none" : "inline");
      if (local_11) {
        local_13.setAttribute("cy", String(local_3 + local_10));
        local_13.setAttribute("r", String(local_10));
      } else {
        local_14.setAttribute("transform", `translate(0 ${local_3})`);
      }
      const local_17 =
        0.35 *
        local_54007633(Math.log(local_4), Math.log(40000), Math.log(300000));
      local_15.setAttribute(
        "display",
        local_17 && local_11 ? "inline" : "none",
      );
      local_15.setAttribute("cy", String(local_3 + local_10));
      local_15.setAttribute("r", String(local_10 + local_12));
      local_16.setAttribute("cy", String(local_3 + local_10));
      local_16.setAttribute("r", String(local_10 + local_12));
      local_16.firstElementChild.setAttribute(
        "offset",
        String(local_10 / (local_10 + local_12)),
      );
      local_16.firstElementChild.setAttribute("stop-opacity", String(local_17));
      local_6("[data-station]").setAttribute(
        "transform",
        `translate(206 ${local_3 - local_f06debfc_26 * local_5})`,
      );
      local_6("[data-station]").setAttribute(
        "opacity",
        String(
          local_54007633(local_f06debfc_26 * local_5, 8, 30) *
            local_54007633(
              local_3 - local_f06debfc_26 * local_5,
              local_f06debfc_23,
              local_f06debfc_23 + 30,
            ),
        ),
      );
      local
        .querySelectorAll("[data-mountain]")
        .forEach((arg) =>
          arg.setAttribute(
            "opacity",
            String(local_54007633(local_4, 10000, 13500)),
          ),
        );
      local_6("[data-person]").setAttribute(
        "opacity",
        String(1 - local_54007633(local_4, 60, 160)),
      );
      local_6("[data-moon]").setAttribute(
        "opacity",
        String(
          local_54007633(arg, local_f06debfc_27 - 400, local_f06debfc_27 + 250),
        ),
      );
      local_6("[data-height]").textContent = fn_834fc514(
        arg >= local_f06debfc_27 ? local_2 : local_2,
      );
      const [, local_18, local_19] =
        arg >= local_f06debfc_27
          ? [0, ...local_4]
          : local_92465979.filter(([arg]) => local_2 >= arg).at(-1);
      const local_20 = local_6("[data-caption]");
      if (local_20.firstChild?.textContent !== local_18) {
        local_20.firstChild.textContent = local_18;
        local_20.lastChild.textContent = local_19;
        if (!arg_2) {
          local_20.animate(local_0894793a, {
            duration: 300,
            easing: "cubic-bezier(.2,0,0,1)",
          });
        }
      }
    },
    0,
    0,
  );
  return imported_8("div", {
    className: local_f20a9f39.sky,
    ref: local,
    role: "img",
    "aria-label": `${local_4[0]}: ${fn_834fc514(local_2)}. ${local_4[1]}`,
    children: [
      imported_8("svg", {
        viewBox: "0 0 360 460",
        preserveAspectRatio: "xMidYMin slice",
        children: [
          imported_8(fn_5d5cfaf6, {}),
          imported_8("radialGradient", {
            id: "air",
            gradientUnits: "userSpaceOnUse",
            cx: "180",
            children: [
              imported_8("stop", {
                stopColor: "#6fb6ff",
              }),
              imported_8("stop", {
                offset: "1",
                stopColor: "#6fb6ff",
                stopOpacity: "0",
              }),
            ],
          }),
          imported_8("circle", {
            "data-air": true,
            cx: "180",
            fill: "url(#air)",
          }),
          imported_8("circle", {
            "data-earth": true,
            cx: "180",
            fill: "url(#earth)",
            stroke: "#8fd3ff",
            strokeOpacity: ".7",
            strokeWidth: "1.5",
          }),
          imported_8("path", {
            "data-land": true,
            d: "M-40 0H400V200H-40Z",
            fill: "#0a2250",
            stroke: "#8fd3ff",
            strokeOpacity: ".7",
            strokeWidth: "1.5",
          }),
          imported_8("g", {
            "data-world": true,
            children: [
              imported_8(fn_c1206aaa, {
                towers: local_7c678be8,
              }),
              imported_8("rect", {
                "data-stack": true,
              }),
            ],
          }),
          imported_8("g", {
            "data-moon": true,
            opacity: "0",
            transform: "translate(278 152)",
            children: [
              imported_8("circle", {
                r: "29",
                fill: "#fff1ce",
              }),
              imported_8("path", {
                d: "M-8-28A29 29 0 1 1-18 23A27 27 0 0 0-8-28",
                fill: "#cfb7a2",
              }),
              imported_8("path", {
                fill: "#e1cca9",
                d: "M-16-14a6 6 0 1 0 12 0a6 6 0 1 0-12 0M-7 9a8 7 0 1 0 16 0a8 7 0 1 0-16 0",
              }),
            ],
          }),
          imported_8("path", {
            "data-tip": true,
            d: "M-6 3L0-3L6 3",
            fill: "none",
            stroke: "#fff",
            strokeWidth: "2.4",
            strokeLinecap: "round",
            strokeLinejoin: "round",
          }),
          imported_8("g", {
            "data-station": true,
            opacity: "0",
            fill: "#dfe9ff",
            children: [
              imported_8("rect", {
                x: "-9",
                y: "-1",
                width: "18",
                height: "2",
              }),
              imported_8("rect", {
                x: "-8",
                y: "-5",
                width: "5",
                height: "10",
                fill: "#4f8be0",
              }),
              imported_8("rect", {
                x: "3",
                y: "-5",
                width: "5",
                height: "10",
                fill: "#4f8be0",
              }),
              imported_8("rect", {
                x: "-2",
                y: "-2.5",
                width: "4",
                height: "5",
                rx: "1",
              }),
            ],
          }),
        ],
      }),
      imported_8("div", {
        className: local_f20a9f39.readout,
        children: [
          imported_8("strong", {
            "data-height": true,
            children: "0 м",
          }),
          imported_8("p", {
            "data-caption": true,
            children: [
              imported_8("b", {
                children: local_92465979[0][1],
              }),
              imported_8("small", {
                children: local_92465979[0][2],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
const local_66575b91 = "../assets/merch-b0f-qqqi-b.webp";
const local_054f04a1 = "yr26_H0uYKNzD";
const local_5755d41b = "yr26_6noBnpiL";
const local_b5aa7c50 = "yr26_DdRzdvCz";
const local_dd304a99 = "yr26_uvhKQB5r";
const local_dd05bbfc = "yr26_AAe67xSe";
const local_9c28a4ff = "yr26_cGHTiQuE";
const local_fbdd2fb9 = "yr26_zwpXpQpE";
const local_abb3a42c = {
  card: local_054f04a1,
  photo: local_5755d41b,
  picture: local_b5aa7c50,
  info: local_dd304a99,
  foil: local_dd05bbfc,
  hint: local_9c28a4ff,
  action: local_fbdd2fb9,
};
const local_f06debfc_31 = 52;
function fn_a6de3e8f(arg) {
  const local = Math.min(2, devicePixelRatio || 1);
  const local_2 = (arg.width = Math.round(arg.clientWidth * local));
  const local_3 = (arg.height = Math.round(arg.clientHeight * local));
  const local_4 = arg.getContext("2d", {
    willReadFrequently: true,
  });
  const local_5 = local_4.createLinearGradient(0, 0, local_2, local_3);
  ["#9da8bb", "#e8ecf3", "#b0bacb", "#dfe4ec", "#a6b0c2"].forEach(
    (arg, arg_2) => local_5.addColorStop(arg_2 / 4, arg),
  );
  local_4.fillStyle = local_5;
  local_4.fillRect(0, 0, local_2, local_3);
  const local_6 = Math.round((local_2 * local_3) / 90);
  for (let local = 0; local < local_6; local++) {
    local_4.fillStyle = local % 2 ? "#ffffff4d" : "#1a243a18";
    local_4.fillRect(
      (local * 547) % local_2,
      (local * 73 + Math.floor(local / 31) * 13) % local_3,
      local * 1.5,
      local * 1.5,
    );
  }
  const local_7 = Math.min(local_2, local_3) * 0.42;
  local_4.textAlign = "center";
  local_4.textBaseline = "middle";
  local_4.font = `800 ${local_7}px sans-serif`;
  local_4.fillStyle = "#f6f8fb";
  local_4.fillText(
    "?",
    local_2 / 2 + local * 1.5,
    local_3 * 0.44 + local * 1.5,
  );
  local_4.fillStyle = "#8a96ab";
  local_4.fillText("?", local_2 / 2, local_3 * 0.44);
  local_4.globalCompositeOperation = "destination-out";
  local_4.lineCap = "round";
  local_4.lineJoin = "round";
}
function fn_da617a49(arg) {
  const local = arg
    .getContext("2d")
    .getImageData(0, 0, arg.width, arg.height).data;
  const local_2 = 92;
  let local_3 = 0;
  let local_4 = 0;
  for (let local = 3; local < local.length; local += local_2, local_4++) {
    local[local] < 96 && local_3++;
  }
  return local_3 / local_4;
}
function fn_85b6fdd1({ drafts: arg, reduced: arg_2 }) {
  const local = imported_2(null);
  const local_2 = imported_2(null);
  const [local_3, local_4] = imported_9(arg.scratched ? "open" : "foil");
  const [local_5, local_6] = imported_9(0);
  const [local_7, local_8] = imported_9("");
  const [local_9, local_10] = imported_9(false);
  const [local_11, local_12] = imported_9(false);
  const [local_13, local_14] = imported_9(false);
  const local_15 = local_3 === "melting" || local_3 === "open";
  const local_16 = () => {
    arg.scratched = true;
    local_4("melting");
  };
  imported_4(() => {
    if (local.current) {
      fn_a6de3e8f(local.current);
    }
  }, []);
  imported_10(() => {
    if (local_3 !== "melting") {
      return;
    }
    const local = setTimeout(() => local_4("open"), arg_2 ? 0 : 620);
    return () => clearTimeout(local);
  }, [local_3, arg_2]);
  imported_10(() => {
    if (!local_15) {
      return;
    }
    const local = new AbortController();
    local_10(false);
    imported_20
      .post(
        "/year-recap/gift",
        {},
        {
          signal: local.signal,
          skipErrorToast: true,
        },
      )
      .then((arg) => {
        local.signal.aborted ||
          (arg?.data?.code ? local_8(arg.data.code) : local_10(true));
      })
      .catch(() => {
        if (!local.signal.aborted) {
          local_10(true);
        }
      });
    return () => local.abort();
  }, [local_15, local_5]);
  function fn(arg) {
    const local = local.current;
    if (!local || !local.hasPointerCapture(arg.pointerId)) {
      return;
    }
    const local_2 = local.getBoundingClientRect();
    if (!local_2.width || !local_2.height) {
      return;
    }
    const local_3 =
      ((arg.clientX - local_2.left) * local.width) / local_2.width;
    const local_4 =
      ((arg.clientY - local_2.top) * local.height) / local_2.height;
    const [local_5, local_6] = local_2.current ?? [local_3 - 1, local_4];
    const local_7 = local.getContext("2d");
    local_7.lineWidth = (local_f06debfc_31 * local.width) / local_2.width;
    local_7.beginPath();
    local_7.moveTo(local_5, local_6);
    local_7.lineTo(local_3, local_4);
    local_7.stroke();
    local_2.current = [local_3, local_4];
  }
  function fn_2() {
    local_2.current = null;
    if (
      local_3 !== "melting" &&
      local.current &&
      fn_da617a49(local.current) > 0.5
    ) {
      local_16();
    }
  }
  const local_17 = !local_9 && !!local_7;
  return imported_8(fn_05ef3709, {
    title: "Тебе подарок!",
    sub:
      local_3 === "open" && local_17
        ? "Промокод твой. Скопируй, чтобы не потерять"
        : "Под серебряным слоем кое-что для тебя",
    children: [
      imported_8("div", {
        className: local_abb3a42c.card,
        "data-stage": local_3,
        "data-interactive": true,
        children: [
          imported_8("div", {
            className: local_abb3a42c.photo,
            children: imported_8("img", {
              className: local_abb3a42c.picture,
              src: local_66575b91,
              alt: 'Футболка "Чечик итд"',
              draggable: false,
            }),
          }),
          imported_8("div", {
            className: local_abb3a42c.info,
            children: [
              imported_8("b", {
                children: "Промокод на мерч ИТД",
              }),
              imported_8(
                "strong",
                {
                  role: "status",
                  tabIndex: local_3 === "open" ? 0 : -1,
                  "data-code": local_17 || undefined,
                  children: local_9
                    ? "Не удалось получить код"
                    : local_7 || "Открываем…",
                },
                local_7 + local_9,
              ),
            ],
          }),
          local_3 !== "open" &&
            imported_8(imported_7, {
              children: [
                imported_8("canvas", {
                  ref: local,
                  className: local_abb3a42c.foil,
                  "aria-label": "Защитный слой, сотри его",
                  onPointerDown: (arg) => {
                    arg.preventDefault();
                    if (arg.isPrimary && local_3 !== "melting") {
                      arg.currentTarget.setPointerCapture(arg.pointerId);
                      if (local_3 === "foil") {
                        local_4("scratching");
                      }
                      fn(arg);
                    }
                  },
                  onPointerMove: fn,
                  onPointerUp: fn_2,
                  onPointerCancel: fn_2,
                }),
                imported_8("span", {
                  className: local_abb3a42c.hint,
                  "aria-hidden": "true",
                  children: "Сотри, чтобы узнать",
                }),
              ],
            }),
        ],
      }),
      local_3 !== "open"
        ? imported_8("button", {
            className: `${local_754eb128.link} ${local_abb3a42c.action}`,
            disabled: local_3 === "melting",
            onClick: local_16,
            children: "Открыть без стирания",
          })
        : local_9
          ? imported_8("button", {
              className: local_754eb128.cta,
              onClick: () => local_6((arg) => arg + 1),
              children: "Попробовать снова",
            })
          : imported_8("button", {
              className: local_754eb128.cta,
              disabled: !local_7,
              onClick: async () => {
                try {
                  await navigator.clipboard.writeText(local_7);
                  local_12(true);
                } catch {
                  local_14(true);
                }
              },
              children: local_11
                ? "Скопировано"
                : local_13
                  ? "Выдели код и скопируй"
                  : "Скопировать код",
            }),
    ],
  });
}
const local_22c92943 = "yr26_Ssu7cP1G";
const local_2961f124 = "yr26_mNum-QVV";
const local_074dd890 = "yr26_AS3kqpVy";
const local_6195dd2a = "yr26_W8RV8YZz";
const local_d9ac5b72 = "yr26_s8VcvYlB";
const local_13c25b03 = "yr26_IYXjxqs4";
const local_8130317b = "yr26_MoZlA0qv";
const local_7c2d1245 = "yr26_g9pCVPvD";
const local_0cbdc221 = "yr26_CGXeh8FK";
const local_af724e04 = "yr26_5Idr2SVd";
const local_5b89c1d0 = "yr26_doA-xrZw";
const local_c52d08e9 = "yr26_pmBU8QO-";
const local_70fc4932 = {
  fortune: local_22c92943,
  cookie: local_2961f124,
  right: local_074dd890,
  left: local_6195dd2a,
  prediction: local_d9ac5b72,
  wishes: local_13c25b03,
  options: local_8130317b,
  goalField: local_7c2d1245,
  target: local_0cbdc221,
  message: local_af724e04,
  letter: local_5b89c1d0,
  envelope: local_c52d08e9,
};
function fn_d51c25e4({
  r: arg,
  d: arg_2,
  drafts: arg_3,
  seed: arg_4,
  reduced: arg_5,
}) {
  const [local, local_2] = imported_9(arg_3.opened ? {} : null);
  const local_3 = !!local;
  const local_4 = imported_2(null);
  const local_5 = () =>
    local_4.current?.parentElement
      ?.querySelector("[data-story-heading]")
      ?.getBoundingClientRect().top;
  imported_4(() => {
    const local = local_5();
    const local_2 =
      local?.from === undefined || local === undefined ? 0 : local.from - local;
    local_2 &&
      !arg_5 &&
      local_4.current?.parentElement?.animate(
        [
          {
            transform: `translateY(${local_2}px)`,
          },
          {
            transform: "none",
          },
        ],
        {
          duration: 560,
          easing: "cubic-bezier(.2,0,0,1)",
        },
      );
  }, [local, arg_5]);
  const local_6 = !!(arg_2.goals || arg_2.mail);
  return imported_8(fn_05ef3709, {
    title: "Что там в 2027?",
    sub: local_3
      ? local_6
        ? "Вот твоё предсказание. А теперь загадай своё"
        : "Тебе досталось такое предсказание"
      : "Разломи печенье и загляни внутрь",
    children: [
      imported_8("div", {
        ref: local_4,
        className: local_70fc4932.fortune,
        "data-open": local_3,
        "data-wishes": (local_3 && local_6) || undefined,
        children: [
          imported_8("button", {
            className: local_70fc4932.cookie,
            "aria-label": "Разломить печенье",
            "aria-expanded": local_3,
            onClick: () => {
              if (!local_3) {
                arg_3.opened = true;
                local_2({
                  from: local_5(),
                });
              }
            },
            children: imported_8("svg", {
              viewBox: "0 0 320 210",
              "aria-hidden": "true",
              children: [
                imported_8("defs", {
                  children: imported_8("linearGradient", {
                    id: "gold-crust",
                    x2: ".3",
                    y2: "1",
                    children: [
                      imported_8("stop", {
                        stopColor: "#fff2ae",
                      }),
                      imported_8("stop", {
                        offset: ".5",
                        stopColor: "#ffbb50",
                      }),
                      imported_8("stop", {
                        offset: "1",
                        stopColor: "#da6120",
                      }),
                    ],
                  }),
                }),
                imported_8(fn_1b334e98, {
                  x: 32,
                  y: 64,
                  r: 9,
                }),
                imported_8(fn_1b334e98, {
                  x: 280,
                  y: 40,
                  r: 12,
                }),
                imported_8(fn_1b334e98, {
                  x: 76,
                  y: 19,
                  r: 6,
                }),
                imported_8("ellipse", {
                  cx: "158",
                  cy: "181",
                  rx: "109",
                  ry: "15",
                  opacity: ".24",
                  fill: "#341104",
                }),
                [0, 1].map((arg) =>
                  imported_8(
                    "g",
                    {
                      className: arg
                        ? local_70fc4932.right
                        : local_70fc4932.left,
                      children: imported_8("g", {
                        transform: arg ? "translate(320 0) scale(-1 1)" : "",
                        children: [
                          imported_8("path", {
                            fill: "#a03f16",
                            d: "M158 112C129 137 79 206 53 169Q44 141 78 106Z",
                          }),
                          imported_8("path", {
                            fill: "url(#gold-crust)",
                            stroke: "#ffc965",
                            strokeWidth: "2",
                            d: `M160 30Q59 39 49 144Q44 181 70 177C62 133 124 113 160 118${arg ? "L168 95 151 80 166 61Z" : "L152 95 169 80 154 61Z"}`,
                          }),
                          imported_8("path", {
                            stroke: "#fff5bf",
                            strokeWidth: "6",
                            strokeLinecap: "round",
                            fill: "none",
                            d: "M82 84Q99 53 139 46",
                          }),
                          imported_8("path", {
                            fill: "#f39734",
                            d: "M70 177Q72 138 121 126Q95 157 70 177",
                          }),
                          imported_8("path", {
                            fill: "#b25722",
                            opacity: ".47",
                            d: "M103 96h6v3h-6zM127 64h4v5h-4zM74 114h4v3h-4z",
                          }),
                        ],
                      }),
                    },
                    arg,
                  ),
                ),
              ],
            }),
          }),
          local_3 &&
            imported_8("p", {
              role: "status",
              className: local_70fc4932.prediction,
              children: local_f090a36f(arg, arg_4),
            }),
        ],
      }),
      local_3
        ? local_6 &&
          imported_8(fn_e0227e87, {
            d: arg_2,
            drafts: arg_3,
          })
        : imported_8("small", {
            children: "Нажми на печенье",
          }),
    ],
  });
}
const local_75f95a33 = {
  followers: "Подписчики",
  likes: "Лайки на одном посте",
  nowkie: "На меня подпишется Новки",
  verified: "У меня появится галочка",
};
function fn_81ca0510({ stored: arg, save: arg_2, busy: arg_3 }) {
  const [local, local_2] = imported_9(!arg);
  const [local_3, local_4] = imported_9(arg?.kind ?? "followers");
  const [local_5, local_6] = imported_9(String(arg?.target ?? 500));
  const local_7 = local_3 === "followers" || local_3 === "likes";
  const local_8 = local_7 ? Number(local_5) : 1;
  const local_9 =
    Number.isSafeInteger(local_8) && local_8 >= 1 && local_8 <= 9999999;
  if (arg && !local) {
    return imported_8(imported_7, {
      children: [
        imported_8("div", {
          className: local_70fc4932.message,
          children: [
            imported_8("b", {
              children: "Открыть в 2027 году",
            }),
            imported_8("span", {
              children: local_75f95a33[arg.kind],
            }),
            (arg.kind === "likes" || arg.kind === "followers") &&
              imported_8("strong", {
                children: local_2293605f(arg.target),
              }),
          ],
        }),
        imported_8("button", {
          className: local_754eb128.link,
          onClick: () => local_2(true),
          children: "Изменить цель",
        }),
      ],
    });
  }
  return imported_8(imported_7, {
    children: [
      imported_8("div", {
        className: local_70fc4932.options,
        children: Object.entries(local_75f95a33).map(([arg, arg_2]) =>
          imported_8(
            "button",
            {
              disabled: arg_3,
              "aria-pressed": arg === local_3,
              onClick: () => local_4(arg),
              children: arg_2,
            },
            arg,
          ),
        ),
      }),
      imported_8("div", {
        className: local_70fc4932.goalField,
        children: local_7
          ? imported_8("input", {
              inputMode: "numeric",
              "aria-label": "Число для цели",
              className: local_70fc4932.target,
              value: local_5,
              maxLength: 7,
              onInput: (arg) =>
                local_6(arg.currentTarget.value.replace(/\D/g, "")),
              disabled: arg_3,
            })
          : imported_8("span", {
              "aria-hidden": "true",
              children: "✦",
            }),
      }),
      imported_8("button", {
        className: local_754eb128.cta,
        disabled: !local_9 || arg_3,
        onClick: async () => {
          if (
            await arg_2({
              kind: local_3,
              target: local_8,
            })
          ) {
            local_2(false);
          }
        },
        children: "Запечатать",
      }),
    ],
  });
}
function fn_e0227e87({ d: arg, drafts: arg_2 }) {
  const [local, local_2] = imported_9();
  const [local_3, local_4] = imported_9(arg.goals ? 0 : 1);
  const [local_5, local_6] = imported_9(arg_2.letter ?? "");
  const [local_7, local_8] = imported_9(0);
  const [local_9, local_10] = imported_9("");
  const [local_11, local_12] = imported_9(false);
  const local_13 = imported_2(null);
  const local_14 = imported_16((arg) => arg.profile?.id);
  imported_10(() => {
    const local = (local_13.current = new AbortController());
    local_10("");
    imported_20
      .get("/year-recap/new-year", {
        signal: local.signal,
        skipErrorToast: true,
      })
      .then((arg) => {
        if (!local.signal.aborted) {
          local_2(arg.data);
        }
      })
      .catch(() => {
        if (!local.signal.aborted) {
          local_10("Не удалось загрузить почту");
        }
      });
    return () => local.abort();
  }, [local_7, local_14]);
  async function fn(arg) {
    const local = "message" in arg;
    const local_2 = local_13.current?.signal;
    if (!(
      local_11 ||
      local_2?.aborted ||
      !local_14 ||
      imported_16.getState().profile?.id !== local_14
    )) {
      local_12(true);
      local_10("");
      try {
        const local = await imported_20.post(
          local ? "/year-recap/letter" : "/year-recap/goal",
          arg,
          {
            signal: local_2,
            skipErrorToast: true,
          },
        );
        if (!local_2?.aborted) {
          local_2(local.data);
          if (local) {
            arg_2.letter = "";
            local_6("");
          }
        }
        return true;
      } catch {
        if (!local_2?.aborted) {
          local_10(
            local
              ? "Не получилось отправить. Текст остался в конверте"
              : "Не получилось сохранить цель",
          );
        }
        return false;
      } finally {
        if (!local_2?.aborted) {
          local_12(false);
        }
      }
    }
  }
  return imported_8("div", {
    className: local_70fc4932.wishes,
    children: [
      arg.goals &&
        arg.mail &&
        imported_8(fn_7f453fc8, {
          values: ["Цель на год", "Письмо в ИТД"],
          value: local_3,
          select: local_4,
        }),
      local
        ? local_3
          ? local.sent
            ? imported_8(imported_7, {
                children: [
                  imported_8("div", {
                    className: local_70fc4932.envelope,
                    "aria-hidden": "true",
                    children: imported_8("span", {
                      children: "ИТД",
                    }),
                  }),
                  imported_8("p", {
                    role: "status",
                    className: local_754eb128.huge,
                    children: "Письмо в почте!",
                  }),
                  imported_8("p", {
                    children: "Спасибо, что написал нам",
                  }),
                ],
              })
            : imported_8(imported_7, {
                children: [
                  imported_8("div", {
                    className: local_70fc4932.letter,
                    children: [
                      imported_8("b", {
                        children: "Привет, ИТД!",
                      }),
                      imported_8("textarea", {
                        maxLength: 1000,
                        "aria-label": "Новогоднее письмо",
                        placeholder:
                          "Что запомнилось в этом году? Что нам придумать в следующем?",
                        value: local_5,
                        disabled: local_11,
                        onInput: (arg) => {
                          arg_2.letter = arg.currentTarget.value;
                          local_6(arg.currentTarget.value);
                        },
                      }),
                      imported_8("small", {
                        children: [local_5.length, " / 1000"],
                      }),
                    ],
                  }),
                  imported_8("small", {
                    children:
                      "Письмо увидят администраторы ИТД, в ленту оно не попадёт",
                  }),
                  imported_8("button", {
                    className: local_754eb128.cta,
                    onClick: () =>
                      fn({
                        message: local_5.trim(),
                      }),
                    disabled: !local_5.trim() || local_11,
                    children: local_11 ? "Отправляем…" : "Отправить письмо",
                  }),
                ],
              })
          : imported_8(fn_81ca0510, {
              stored: local.goal,
              busy: local_11,
              save: fn,
            })
        : local_9
          ? imported_8("button", {
              className: local_754eb128.cta,
              onClick: () => local_8((arg) => arg + 1),
              children: "Попробовать снова",
            })
          : imported_8("p", {
              children: "Ищем конверт…",
            }),
      local_9 &&
        imported_8("p", {
          role: "alert",
          children: local_9,
        }),
    ],
  });
}
const local_999c7af2 = {
  apps: fn_31e8e0c2,
  race: fn_3a571088,
  crowd: fn_e096b771,
  museum: fn_1f81e937,
  ascent: fn_67f0682a,
  words: fn_a6584fa1,
  gift: fn_85b6fdd1,
  cookie: fn_d51c25e4,
};
function fn_fcf82dcd(arg) {
  const local = local_999c7af2[arg.id];
  return imported_8("div", {
    "data-stop": arg.paused || undefined,
    "data-chapter": arg.id,
    children: imported_8(local, {
      ...arg,
    }),
  });
}
const local_231bf340 = "yr26_nKmyDz9f";
const local_69c6dbf6 = "yr26_bZQvBgkE";
const local_4ae1eafe_3 = {
  figures: local_231bf340,
  rest: local_69c6dbf6,
};
function fn_76725d8b({
  figure: arg,
  index: arg_2,
  animate: arg_3,
  open: arg_4,
  hero: arg_5,
}) {
  const { count: local, label: local_2 } = arg;
  const local_3 = fn_3f5c7448(
    local,
    arg_3,
    arg_5 ? 1400 : 900,
    arg_5 ? 700 : 1000 + 90 * arg_2,
  );
  return imported_8("button", {
    type: "button",
    onClick: arg_4,
    "data-hero": arg_5 || undefined,
    style: {
      "--order": arg_2,
      "--digits": Math.max(3, String(local).length),
    },
    "aria-label": `${local_2}, ${local_fde36742.format(local)}`,
    children: [
      imported_8("span", {
        children: local_2,
      }),
      imported_8("b", {
        ref: local_3,
      }),
    ],
  });
}
function fn_069d9d28({ figures: arg, animate: arg_2, open: arg_3 }) {
  const [local, ...local_2] = arg.slice(0, 8);
  return imported_8(imported_7, {
    children: [
      imported_8(fn_8f2d48fb, {
        title: "Твой год в цифрах",
        children: "Нажми на число, чтобы вернуться к этой главе",
      }),
      imported_8("div", {
        className: local_4ae1eafe_3.figures,
        "data-interactive": true,
        children: [
          imported_8(fn_76725d8b, {
            hero: true,
            figure: local,
            index: 0,
            animate: arg_2,
            open: () => arg_3(local.kind),
          }),
          imported_8("div", {
            className: local_4ae1eafe_3.rest,
            children: local_2.map((arg, arg_2) =>
              imported_8(
                fn_76725d8b,
                {
                  figure: arg,
                  index: arg_2 + 1,
                  animate: arg_2,
                  open: () => arg_3(arg.kind),
                },
                arg.label,
              ),
            ),
          }),
        ],
      }),
    ],
  });
}
function fn_f3b73baf(arg) {
  const local = [];
  if (arg.posts) {
    local.push({
      kind: "writing",
      label: "Посты",
      count: arg.posts,
    });
  }
  if (arg.comments) {
    local.push({
      kind: "writing",
      label: "Комментарии",
      count: arg.comments,
    });
  }
  if (arg.likesGiven) {
    local.push({
      kind: "writing",
      label: "Лайки от тебя",
      count: arg.likesGiven,
    });
  }
  if (arg.likesReceived) {
    local.push({
      kind: "writing",
      label: "Лайки на постах",
      count: arg.likesReceived,
    });
  }
  if (arg.reposts) {
    local.push({
      kind: "writing",
      label: "Репосты от тебя",
      count: arg.reposts,
    });
  }
  if (arg.postViews != null) {
    local.push({
      kind: "reach",
      label: "Просмотры",
      count: arg.postViews,
    });
  }
  if (arg.newFollowers != null) {
    local.push({
      kind: "reach",
      label: "Новые подписчики",
      count: arg.newFollowers,
    });
  }
  if (arg.streak && arg.streak.days >= 2) {
    local.push({
      kind: "rhythm",
      label: "Дней подряд",
      count: arg.streak.days,
    });
  }
  if (arg.topPost) {
    local.push({
      kind: arg.firstPost?.id === arg.topPost.id ? "first" : "favorite",
      label: "Рекорд по лайкам",
      count: arg.topPost.likes,
    });
  }
  return local;
}
const local_ed5c22c6_2 = "../assets/story-chechik-b-sv-uc1.png";
const local_f06debfc_32 = 1080;
const local_f06debfc_33 = 1920;
const local_f06debfc_34 = 80;
const local_e84670ff = local_f06debfc_32 - 2 * local_f06debfc_34;
const local_926e826b = "#fff";
const local_1278e7ce = "#ffffffcc";
const local_ce93754f = {
  "Прописка в ИТД": "amber",
  "Без выходных": "amber",
  "Всегда на связи": "amber",
  "Местная знаменитость": "plum",
  "Один пост, и тот хит": "plum",
  "Вот это залетело": "plum",
  "Любимчик ленты": "plum",
  "Автор года": "plum",
  "Я только в комменты": "teal",
  "Есть что добавить": "teal",
  "Генератор обсуждений": "teal",
  "Главный собеседник": "teal",
  "Душа сообщества": "teal",
  "Охотник за мемами": "wine",
  "Смотри, что нашёл": "wine",
  "Сердечек не жалко": "wine",
  "Щедрый на лайки": "wine",
  "Находка для ленты": "wine",
  "Молча лайкнул": "wine",
  "Тихий наблюдатель": "night",
};
async function fn_d08e8553(arg) {
  const local = new Image();
  local.crossOrigin = "anonymous";
  local.src = arg;
  await local.decode();
  return local;
}
function fn_cb0d87c0(arg, arg_2, arg_3) {
  arg.fillStyle = arg_2[0];
  arg.fillRect(0, 0, local_f06debfc_32, local_f06debfc_33);
  for (const [local, local_2, local_3, local_4] of [
    [945, 80, 1330, arg_2[2]],
    [40, 990, 1080, arg_2[1]],
    [978, 1910, 920, arg_2[2]],
  ]) {
    const local = arg.createRadialGradient(
      local,
      local_2,
      0,
      local,
      local_2,
      local_3,
    );
    local.addColorStop(0, local_4);
    local.addColorStop(1, `${local_4}00`);
    arg.fillStyle = local;
    arg.fillRect(0, 0, local_f06debfc_32, local_f06debfc_33);
  }
  arg.lineWidth = 3;
  arg.strokeStyle = "#ffffff26";
  for (let local = 0; local < 6; local++) {
    arg.beginPath();
    arg.ellipse(
      1020,
      80,
      235 + local * 48,
      360 + local * 42,
      0.75,
      0,
      2 * Math.PI,
    );
    arg.stroke();
  }
  for (let local = 0; local < 96; local++) {
    const local = (local * 307) % local_f06debfc_32;
    const local_2 = 1570 + ((local * 139) % 360);
    if (!(local > 704 && local_2 > 1730 && local_2 < 1850)) {
      arg.save();
      arg.translate(local, local_2);
      arg.rotate(local);
      arg.fillStyle = [arg_3, arg_2[2], "#ffffffaa", "#ffffff"][local % 4];
      arg.fillRect(0, 0, 9, 16);
      arg.restore();
    }
  }
  const local = arg.getImageData(0, 0, local_f06debfc_32, local_f06debfc_33);
  for (let local = 0; local < local.data.length; local += 4) {
    const local = (Math.random() - 0.5) * 9;
    for (let local = 0; local < 3; local++) {
      local.data[local + local] += local;
    }
  }
  arg.putImageData(local, 0, 0);
}
async function fn_db84cb78(arg, arg_2) {
  const local = document.createElement("canvas");
  local.width = local_f06debfc_32;
  local.height = local_f06debfc_33;
  const local_2 = local.getContext("2d");
  if (!local_2) {
    throw new Error("Canvas unavailable");
  }
  const local_3 = getComputedStyle(document.body).fontFamily;
  const local_4 = arg_2.avatar || arg_2.baseAvatar;
  const local_5 = !!local_4 && /^(https?:|\/)/.test(local_4);
  const [local_6, local_7] = await Promise.all([
    fn_d08e8553(local_ed5c22c6_2),
    local_5 ? fn_d08e8553(local_4).catch(() => null) : null,
    ...[500, 650, 800].map((arg) =>
      document.fonts.load(`${arg} 64px ${local_3}`, "ИТД 1 год 019"),
    ),
  ]);
  await document.fonts.ready;
  const local_8 = (arg, arg_2) => {
    local_2.font = `${arg_2} ${arg}px ${local_3}`;
  };
  const local_9 = (
    arg,
    arg_2,
    arg_3,
    arg_4,
    arg_5,
    arg_6 = local_926e826b,
    arg_7 = 650,
  ) => {
    local_8(arg_4, arg_7);
    const local = local_2.measureText(arg).width;
    if (local > arg_5) {
      local_8(Math.max(28, Math.floor((arg_4 * arg_5) / local)), arg_7);
    }
    local_2.fillStyle = arg_6;
    local_2.fillText(arg, arg_2, arg_3, arg_5);
  };
  const local_10 = (arg, arg_2, arg_3, arg_4, arg_5, arg_6) => {
    const local = arg.trim().split(/\s+/u);
    let local_2 = 0;
    let local_3 = Infinity;
    local_8(arg_4, 800);
    if (local_2.measureText(arg).width > arg_5) {
      for (let local = 1; local < local.length; local++) {
        const local = Math.max(
          local_2.measureText(local.slice(0, local).join("./recap-story.js"))
            .width,
          local_2.measureText(local.slice(local).join("./recap-story.js"))
            .width,
        );
        if (local < local_3) {
          local_3 = local;
          local_2 = local;
        }
      }
    }
    const local_4 = local_2
      ? [
          local.slice(0, local_2).join("./recap-story.js"),
          local.slice(local_2).join("./recap-story.js"),
        ]
      : [arg];
    const local_5 = local_2
      ? Math.max(28, Math.min(arg_4, Math.floor((arg_4 * arg_5) / local_3)))
      : arg_4;
    local_4.forEach((arg, arg_2) =>
      local_9(
        arg,
        arg_2,
        arg_3 + (arg_2 - (local_4.length - 1) / 2) * local_5,
        local_5,
        arg_5,
        arg_6,
        800,
      ),
    );
  };
  const local_11 = fn_071a1242(arg);
  const { tones: local_12, accent: local_13 } = local_a4fe452a(
    local_ce93754f[local_11.name] ?? "blue",
  );
  fn_cb0d87c0(local_2, local_12, local_13);
  local_2.save();
  local_2.translate(local_f06debfc_34, 82);
  local_2.scale(6, 6);
  local_2.fillStyle = local_926e826b;
  imported_21.forEach((arg) => local_2.fill(new Path2D(arg)));
  local_2.restore();
  local_9("1 год", 336, 167, 74, 320);
  local_2.save();
  local_2.beginPath();
  local_2.arc(151, 351, 71, 0, Math.PI * 2);
  local_2.clip();
  local_2.fillStyle = local_12[1];
  local_2.fill();
  if (local_7) {
    local_2.drawImage(local_7, 80, 280, 142, 142);
  } else {
    local_2.textAlign = "center";
    local_9(
      local_4 && !local_5 ? local_4 : arg_2.username.slice(0, 1),
      151,
      381,
      84,
      118,
    );
  }
  local_2.restore();
  local_10(
    arg_2.displayName || arg_2.username,
    254,
    335,
    59,
    741,
    local_926e826b,
  );
  local_9(`@${arg_2.username}`, 254, 415, 42, 741, local_1278e7ce);
  local_9(
    `В ИТД с ${fn_669f53ac(arg.joinedOn)}`,
    local_f06debfc_34,
    509,
    39,
    local_e84670ff,
    local_1278e7ce,
    500,
  );
  const local_14 = fn_f3b73baf(arg);
  const local_15 = local_14.filter(
    (arg) => arg.label !== "Лайки от тебя" && arg.label !== "Репосты от тебя",
  );
  for (const local of local_14) {
    if (!local_15.includes(local)) {
      local_15.push(local);
    }
  }
  const local_16 = local_15.slice(0, 6);
  const local_17 = local_16.length ? 770 : 930;
  local_9(
    "Твоё звание года",
    local_f06debfc_34,
    local_17 - 160,
    40,
    local_e84670ff,
    local_1278e7ce,
  );
  local_10(
    local_11.name,
    local_f06debfc_34,
    local_17 + 36,
    133,
    local_e84670ff,
    local_13,
  );
  if (!local_16.length) {
    local_10(
      local_11.detail,
      local_f06debfc_34,
      1190,
      52,
      local_e84670ff,
      local_926e826b,
    );
  }
  const local_18 = Math.ceil(local_16.length / 2);
  local_16.forEach(({ label: arg, count: arg_2 }, arg_3) => {
    const local = local_f06debfc_34 + (arg_3 % 2) * 482;
    const local_2 = 580 / local_18;
    const local_3 = 975 + (Math.floor(arg_3 / 2) + 0.5) * local_2;
    const local_4 =
      arg_3 % 2 === 0 && arg_3 === local_16.length - 1 ? local_e84670ff : 438;
    local_9(
      local_fde36742.format(arg_2),
      local,
      local_3,
      local_18 === 3 ? 95 : 119,
      local_4,
      local_926e826b,
      800,
    );
    local_9(arg, local, local_3 + 55, 39, local_4, local_1278e7ce, 500);
  });
  local_2.imageSmoothingEnabled = false;
  local_2.drawImage(local_6, 144, 810, 36, 30, 40, 1520, 396, 330);
  local_9("итд.com", 744, 1810, 58, 260, local_926e826b, 800);
  const local_19 = await new Promise((arg, arg_2) =>
    local.toBlob((arg) => {
      if (arg) {
        return arg(arg);
      }
      return arg_2(new Error("PNG encoding failed"));
    }, "image/png"),
  );
  return new File([local_19], "itd-1-god.png", {
    type: "image/png",
  });
}
function fn_35b51d47(arg, arg_2, arg_3) {
  const [local, local_2] = imported_9(null);
  const [local_3, local_4] = imported_9(false);
  const [local_5, local_6] = imported_22((arg) => arg + 1, 0);
  imported_10(() => {
    if (!arg || !arg_2) {
      return;
    }
    let local = true;
    let local_2;
    local_4(false);
    fn_db84cb78(arg_2, arg_3)
      .then((arg) => {
        if (local) {
          local_2 = URL.createObjectURL(arg);
          local_2({
            url: local_2,
            file: arg,
          });
        }
      })
      .catch(() => {
        if (local) {
          local_4(true);
        }
      });
    return () => {
      local = false;
      if (local_2) {
        URL.revokeObjectURL(local_2);
      }
      local_2(null);
    };
  }, [arg, arg_2, arg_3, local_5]);
  return {
    poster: local,
    error: local_3,
    retry: () => local_6(undefined),
  };
}
const local_7ac4287d = "yr26_IqG116mj";
const local_1173f1ad = "yr26_7LbDZYOi";
const local_68826a05 = "yr26_bDOKYcGR";
const local_2a306175 = "yr26_QBTYOHD-";
const local_432824b8 = "yr26_4AJ-z393";
const local_57b889f4 = "yr26_wTniobrS";
const local_96302599 = "yr26_LCMcbsci";
const local_89cb9596 = "yr26_4QgSXsFR";
const local_dae0ab2a = "yr26_Af8ga5GI";
const local_130a4e85 = "yr26_g6vB7Uit";
const local_9689526d = "yr26_eYY9qS7D";
const local_c428bfb2 = "yr26_m-0N-anR";
const local_80d478cd = "yr26_l9alA-UP";
const local_a43c5943 = "yr26_e0VPYKw6";
const local_fa3c54f3 = "yr26_BJkVeh7U";
const local_c53b335a = "yr26_6tBSGL34";
const local_e8f83047 = "yr26_CTZNBjFI";
const local_bafd339e = "yr26_llUDHP6Y";
const local_eaf4d247 = {
  story: local_7ac4287d,
  progress: local_1173f1ad,
  pause: local_68826a05,
  backdrop: local_2a306175,
  stage: local_432824b8,
  scroller: local_57b889f4,
  scene: local_96302599,
  actions: local_89cb9596,
  floor: local_dae0ab2a,
  chechik: local_130a4e85,
  back: local_9689526d,
  forward: local_c428bfb2,
  blind: local_80d478cd,
  fabric: local_a43c5943,
  rail: local_fa3c54f3,
  pull: local_c53b335a,
  body: local_e8f83047,
  waiting: local_bafd339e,
};
const local_0a19fc85 = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "short",
  timeZone: "Europe/Moscow",
});
const local_9995fe4c = [
  "launch",
  "growth-posts",
  "first-itd",
  "first-meme",
  "drawing",
  "followers",
  "clans",
  "android",
  "ios",
  "million",
  "pixels",
  "exam",
  "alice",
  "halloween",
  "chats",
  "growth-people",
  "about",
  "profile",
  "first",
  "favorite",
  "writing",
  "month",
  "streak",
  "community",
  "title",
  "final",
  "comments",
  "likes",
  "reposts",
  "",
  "reach",
  "emoji",
  "rhythm",
  "summary",
];
const local_70813c92 = {
  apps: "android",
  race: "clans",
  museum: "favorite",
  crowd: "community",
  ascent: "growth-posts",
  words: "comments",
  cookie: "title",
  gift: "final",
  scale: "launch",
};
const local_b5a66c7f = {
  race: 12000,
  crowd: 22000,
  ascent: 32000,
  apps: 18000,
  "growth-people": 16500,
  profile: 12500,
  writing: 16000,
  rhythm: 15000,
  museum: 32000,
  exam: 45000,
  pixels: 40000,
  words: 50000,
  cookie: 45000,
  gift: 35000,
  final: 25000,
  summary: 20000,
  alice: 40000,
  halloween: 30000,
};
const local_c48597c2 = (arg) => local_b5a66c7f[arg] ?? 11500;
const local_9c8bb940 =
  'a,button,input,textarea,select,canvas,img,[data-interactive],[role="button"]';
const local_d35b9e17 =
  'input,textarea,select,canvas,a,[contenteditable]:not([contenteditable="false"]),[data-interactive],[role="slider"],[role="textbox"],[role="listbox"],[role="tablist"],button:not([data-recap-nav])';
function symbol_001({
  identity: arg,
  recap: arg_2,
  onShare: arg_3,
  initialIndex: arg_4,
  book: arg_5,
  onTour: arg_6,
}) {
  const local = arg_2.personalAvailable === false ? null : arg_2;
  const local_2 =
    arg_2.personalAvailable === false ? arg_2.joinedOn : undefined;
  const local_3 = fn_95f1a416(arg_2.overview);
  const local_4 = imported_14(() => {
    if (local) {
      return fn_b566c86f(local);
    }
    return [];
  }, [local]);
  const local_5 = imported_14(() => {
    if (local) {
      return fn_f3b73baf(local);
    }
    return [];
  }, [local]);
  const local_6 = imported_14(() => {
    const local = arg_2.edition;
    const local_2 = local?.candies;
    return {
      ...local,
      swipes: local_f06debfc_3,
      race: local_84b00f5b,
      candies: local_2 && {
        ...local_2,
        all: 113212,
      },
    };
  }, [arg_2.edition]);
  const local_7 = imported_14(() => (arg_5.drafts ??= {}), [arg_5]);
  const [local_8, local_9] = imported_9();
  imported_10(() => {
    if (!local_6?.firstOpen) {
      return;
    }
    const local = new AbortController();
    imported_20
      .post(
        "/year-recap/open",
        {},
        {
          signal: local.signal,
          skipErrorToast: true,
        },
      )
      .then((arg) => {
        if (!local.signal.aborted) {
          local_9(arg.data.order);
        }
      })
      .catch(() => {});
    return () => local.abort();
  }, [local_6?.firstOpen, arg.accountId]);
  const local_10 = imported_14(
    () => [
      {
        kind: "launch",
        label: "День рождения",
        stamp: "16 декабря 2025",
      },
      ...local_551d7dd7.flatMap((arg) => {
        const local = {
          kind: arg.kind,
          label: arg.kind === "alice" ? arg.title : arg.short,
          stamp:
            imported_23.find((arg) => arg.kind === arg.kind)?.date ??
            local_0a19fc85.format(new Date(arg.date)),
        };
        switch (String(arg.kind)) {
          case "android":
            return local_1a60bae1("apps", true);
          case "ios":
          case "chats":
          case "followers":
          case "clans":
          case "drawing":
          case "first-meme":
            return [];
          default:
            return [local];
        }
      }),
      ...(local_3
        ? [
            {
              kind: local_9b5a0ac7[1].kind,
              label: local_9b5a0ac7[1].short,
              stamp: "За первый год",
            },
          ]
        : []),
      ...local_1a60bae1("race", true),
      ...local_1a60bae1("ascent", !local),
      ...(local_2
        ? [
            {
              kind: "profile",
              label: "Твой первый день в ИТД",
              stamp: "Твой профиль",
            },
          ]
        : []),
      ...(local
        ? [
            {
              kind: "profile",
              label: "А теперь о тебе",
              stamp: "Твой год",
            },
            ...local_4.map((arg) => ({
              kind: arg.kind,
              label: arg.title,
              stamp: "Твой год",
            })),
            ...(local_6 ? fn_361733bf(local, local_6) : []),
            ...(local_5.length >= 3
              ? [
                  {
                    kind: "summary",
                    label: "Твой год в цифрах",
                    stamp: "Твой год",
                  },
                ]
              : []),
            {
              kind: "final",
              label: "Итоговая карточка",
              stamp: "Твой год",
            },
          ]
        : []),
      ...local_1a60bae1("gift", local_6?.promo),
      ...(local_3
        ? [
            {
              kind: "scale",
              label: "Весь ИТД",
              stamp: "За первый год",
            },
          ]
        : []),
    ],
    [local_4, local, local_5, local_3, local_2, local_6],
  );
  const local_11 = local_10.length - 1;
  const local_12 = imported_14(
    () => matchMedia("(prefers-reduced-motion: reduce)"),
    [],
  );
  const [local_13, local_14] = imported_9(local_12.matches);
  const local_15 = `itd:anniversary:2026:extended:${arg.accountId}${local ? "" : local_2 ? ":welcome" : ":history"}`;
  const [local_16] = imported_9(() => fn_ab1a9ef8(local_15, arg_5.bookmark));
  const local_17 =
    local_16.furthest === "final"
      ? local_11
      : fn_abcc91af(local_10, local_16.furthest);
  const local_18 = local_17 === local_11;
  const local_19 = fn_abcc91af(local_10, local_16.current);
  const local_20 = Math.min(local_11, arg_4 ?? Math.max(0, local_19));
  const [local_21, local_22] = imported_22(fn_1df020b2, {
    index: local_20,
    target: local_20,
    phase:
      arg_4 !== undefined ||
      local_12.matches ||
      arg_5.bookmark ||
      fn_207b5ebf(local_15)
        ? "read"
        : "cover",
  });
  const { index: local_23, phase: local_24 } = local_21;
  const local_25 = local_10[local_23].kind;
  const local_26 = Object.hasOwn(local_f204ae99, local_25);
  const local_27 = local_551d7dd7.find((arg) => arg.kind === local_25);
  const local_28 = imported_23.find((arg) => arg.kind === local_25);
  const local_29 = local_4.find((arg) => arg.kind === local_25);
  const local_30 = local_9b5a0ac7.find((arg) => arg.kind === local_25);
  const local_31 = local_24 === "read";
  const local_32 = local_24 === "leave" || local_24 === "message";
  const [local_33, local_34] = imported_9(Math.max(local_20, local_17));
  imported_4(() => {
    if (local_32) {
      return;
    }
    const local = fn_931aac79(local_15, local_10, local_23, arg_5.bookmark);
    imported_24(arg_5, local);
    local_34(
      local.furthest === "final"
        ? local_10.length - 1
        : fn_abcc91af(local_10, local.furthest),
    );
  }, [local_23, local_32, local_15, local_10, arg_5]);
  const {
    poster: local_35,
    error: local_36,
    retry: local_37,
  } = fn_35b51d47(
    local_10[local_23].kind === "final" ||
      local_10[local_21.target].kind === "final",
    local,
    arg,
  );
  const [local_38, local_39] = imported_9(false);
  const local_40 = imported_2(null);
  const local_41 = imported_2(null);
  imported_4(() => {
    if (local_41.current) {
      local_41.current.scrollTop = 0;
    }
  }, [local_23]);
  const local_42 = imported_2(null);
  const local_43 = imported_2(null);
  const [local_44, local_45] = imported_9({
    count: 0,
    at: -1,
  });
  const local_46 = imported_2(null);
  const [local_47, local_48] = imported_9(local_12.matches);
  const [local_49, local_50] = imported_9(false);
  const [local_51, local_52] = imported_9(false);
  const [local_53, local_54] = imported_9(document.hidden);
  const local_55 = local_47 || local_51 || local_38 || local_53 || local_49;
  const local_56 = imported_25(
    (arg) => {
      if (
        local_24 === "cover" ||
        local_24 === "reveal" ||
        arg === local_21.target ||
        arg < 0 ||
        arg > local_11 ||
        (arg > local_33 && Math.abs(arg - local_21.target) !== 1 && !local_18)
      ) {
        return;
      }
      if (
        document.activeElement instanceof HTMLElement &&
        local_40.current?.contains(document.activeElement)
      ) {
        local_40.current.focus({
          preventScroll: true,
        });
      }
      local_50(false);
      local_48(local_12.matches);
      local_52(false);
      if (local_46.current) {
        clearTimeout(local_46.current.timer);
      }
      local_46.current = null;
      const local = local_10[arg].kind;
      const local_2 =
        !local_12.matches && arg === local_23 + 1 && local_ec1f0e48[local]
          ? local
          : undefined;
      local_22({
        type: "move",
        target: arg,
        message: local_2,
      });
    },
    [
      local_24,
      local_21.target,
      local_23,
      local_10,
      local_11,
      local_18,
      local_33,
      local_12,
    ],
  );
  const local_57 = imported_25(
    (arg) => local_56(local_21.target + arg),
    [local_56, local_21.target],
  );
  imported_10(() => {
    const local = () => local_54(document.hidden);
    document.addEventListener("visibilitychange", local);
    return () => document.removeEventListener("visibilitychange", local);
  }, []);
  const [local_58, local_59] = imported_9(false);
  imported_10(() => {
    if (local_24 !== "reveal") {
      return;
    }
    const local = window.setTimeout(
      () => local_59(true),
      local_f06debfc_12 / 2,
    );
    return () => clearTimeout(local);
  }, [local_24]);
  const [local_60, local_61] = imported_9(false);
  imported_10(() => {
    imported_26().then(() => local_61(true));
  }, []);
  const local_62 = imported_2({
    phase: local_24,
    elapsed: 0,
  });
  const local_63 = local_55 && !local_13 && (local_31 || local_32);
  imported_4(() => {
    if (local_24 !== local_62.current.phase) {
      local_62.current = {
        phase: local_24,
        elapsed: 0,
      };
    }
    if (local_31 || local_63 || (local_24 === "cover" && !local_60)) {
      return;
    }
    const local = {
      cover: local_f06debfc_11,
      reveal: local_f06debfc_12,
      leave: local_13 ? 120 : local_f06debfc_13,
      message: local_f06debfc_14,
    }[local_24];
    const local_2 = local_62.current;
    const local_3 = performance.now();
    const local_4 = window.setTimeout(
      () =>
        local_22({
          type: "tick",
          from: local_24,
        }),
      local - local_2.elapsed,
    );
    return () => {
      clearTimeout(local_4);
      local_2.elapsed += performance.now() - local_3;
    };
  }, [local_24, local_31, local_13, local_63, local_60]);
  imported_4(() => {
    if (!local_63) {
      return;
    }
    const local =
      local_40.current
        ?.getAnimations({
          subtree: true,
        })
        .filter((arg) => "transitionProperty" in arg) ?? [];
    local.forEach((arg) => arg.pause());
    return () =>
      local.forEach((arg) => {
        if (arg.playState === "paused") {
          arg.play();
        }
      });
  }, [local_63]);
  imported_10(() => {
    const local = () => {
      local_14(local_12.matches);
      if (local_12.matches) {
        local_22({
          type: "settle",
        });
      }
    };
    local_12.addEventListener("change", local);
    return () => local_12.removeEventListener("change", local);
  }, [local_12]);
  const local_64 = fn_0b6178e6(local_10[local_21.target].kind);
  imported_10(() => {
    const local = local_42.current;
    const local_2 =
      local &&
      (!navigator.hardwareConcurrency || navigator.hardwareConcurrency > 4) &&
      !local_13
        ? fn_e6bfabcb(local, local_64, local_13)
        : null;
    local_43.current = local_2;
    return () => local_2?.dispose();
  }, [local_13]);
  imported_10(
    () => local_43.current?.setRunning(local_13 || !local_55),
    [local_55, local_13],
  );
  imported_10(() => local_43.current?.setLook(local_64), [local_64]);
  imported_4(() => {
    const local = local_40.current?.closest('[aria-modal="true"]');
    const local_2 = (arg) => {
      if (
        arg.defaultPrevented ||
        arg.altKey ||
        arg.ctrlKey ||
        arg.metaKey ||
        arg.shiftKey ||
        arg.repeat ||
        !["ArrowRight", "ArrowLeft", "./recap-story.js"].includes(arg.key)
      ) {
        return;
      }
      const local = [...document.querySelectorAll('[aria-modal="true"]')]
        .filter((arg) => arg.getClientRects().length > 0)
        .at(-1);
      const local_2 = arg.target instanceof Element ? arg.target : null;
      if (!(
        !local ||
        local !== local ||
        !local_2 ||
        !local.contains(local_2) ||
        local_2.closest(local_d35b9e17)
      )) {
        for (
          let local = local_2;
          local && local !== local;
          local = local.parentElement
        ) {
          if (
            /(auto|scroll)/.test(getComputedStyle(local).overflowX) &&
            local.scrollWidth > local.clientWidth
          ) {
            return;
          }
        }
        arg.preventDefault();
        if (arg.key === "./recap-story.js") {
          local_48((arg) => !arg);
        } else {
          local_57(arg.key === "ArrowRight" ? 1 : -1);
        }
      }
    };
    local?.addEventListener("keydown", local_2);
    return () => local?.removeEventListener("keydown", local_2);
  }, [local_57]);
  const local_65 = () => {
    if (!local_35) {
      return;
    }
    const local = document.createElement("a");
    local.href = local_35.url;
    local.download = local_35.file.name;
    document.body.append(local);
    local.click();
    local.remove();
  };
  const local_66 = (arg) => {
    if (!(
      !(arg.target instanceof Element) ||
      arg.target.closest(local_9c8bb940) ||
      arg.button !== 0
    )) {
      local_46.current = {
        x: arg.clientX,
        y: arg.clientY,
        at: arg.timeStamp,
        timer: window.setTimeout(() => local_52(true), 220),
      };
    }
  };
  const local_67 = (arg) => {
    const local = local_46.current;
    local_46.current = null;
    if (
      !local ||
      (clearTimeout(local.timer),
      local_52(false),
      arg.type !== "pointerup" || getSelection()?.toString())
    ) {
      return;
    }
    const [local_2, local_3] = [arg.clientX - local.x, arg.clientY - local.y];
    if (Math.abs(local_2) > 36 && Math.abs(local_2) > Math.abs(local_3)) {
      local_57(local_2 < 0 ? 1 : -1);
      return;
    }
    if (
      arg.timeStamp - local.at > 320 ||
      Math.abs(local_2) > 10 ||
      Math.abs(local_3) > 10 ||
      !(arg.currentTarget instanceof Element)
    ) {
      return;
    }
    const local_4 = arg.currentTarget.getBoundingClientRect();
    local_57(arg.clientX - local_4.left < local_4.width * 0.3 ? -1 : 1);
  };
  const local_68 = local_31 && local_23 < local_11;
  const local_69 = imported_2({
    kind: "",
    ms: 0,
  });
  imported_10(() => {
    if (local_69.current.kind !== local_25) {
      local_69.current = {
        kind: local_25,
        ms: 0,
      };
    }
    if (!local_68 || local_55) {
      return;
    }
    const local = local_69.current;
    const local_2 = performance.now();
    const local_3 = setTimeout(
      () => local_57(1),
      Math.max(0, local_c48597c2(local_25) - local.ms),
    );
    return () => {
      clearTimeout(local_3);
      local.ms += performance.now() - local_2;
    };
  }, [local_68, local_55, local_13, local_25, local_57]);
  const local_70 = (arg) => {
    if (!(arg.currentTarget instanceof Element)) {
      return;
    }
    const local = arg.currentTarget.getBoundingClientRect();
    const [local_2, local_3] = [
      (arg.clientX - local.left) / local.width,
      (arg.clientY - local.top) / local.height,
    ];
    local_40.current?.style.setProperty("--px", (local_2 * 2 - 1).toFixed(3));
    local_40.current?.style.setProperty("--py", (local_3 * 2 - 1).toFixed(3));
  };
  const local_71 = local_9995fe4c.indexOf(local_70813c92[local_25] ?? local_25);
  const local_72 = () =>
    local_45({
      count: local_44.count + 1,
      at: local_23,
    });
  return imported_8(local_ba8e7133.Provider, {
    value: local_39,
    children: imported_8("section", {
      ref: local_40,
      tabIndex: -1,
      className: local_eaf4d247.story,
      "data-phase": local_24,
      "data-kind": local_25,
      "data-changing": local_32 || undefined,
      "data-frozen": local_63 || undefined,
      onFocusIn: (arg) => {
        if (
          arg.target instanceof Element &&
          arg.target.matches("textarea,input")
        ) {
          local_50(true);
        }
      },
      onFocusOut: (arg) => {
        if (
          arg.target instanceof Element &&
          arg.target.matches("textarea,input")
        ) {
          local_50(false);
        }
      },
      "data-theme": "dark",
      style: {
        "--chechik-sprite": `url(${imported_27})`,
        "--scene-accent": fn_0b6178e6(local_25).accent,
        "--scene-bg": local_64.glow,
      },
      children: [
        imported_8(
          "canvas",
          {
            "data-portal-static": "",
            className: local_eaf4d247.backdrop,
            ref: local_42,
            "aria-hidden": "true",
          },
          local_13 ? "still" : "live",
        ),
        imported_8(fn_a8acddbc, {
          scene: local_21,
          kind: local_25,
        }),
        imported_8("div", {
          "data-portal-content": "",
          className: local_eaf4d247.stage,
          onPointerDown: local_66,
          onPointerMove: local_70,
          onPointerUp: local_67,
          onPointerCancel: local_67,
          onPointerLeave: local_67,
          children: imported_8("div", {
            ref: local_41,
            className: local_eaf4d247.scroller,
            inert: !local_31,
            children: imported_8(local_0cd6f1d4.Provider, {
              value: local_55 || !local_31,
              children: imported_8(
                "article",
                {
                  className: local_eaf4d247.scene,
                  "data-fill":
                    !!local_30 ||
                    local_25 === "pixels" ||
                    local_25 === "final" ||
                    local_25 === "scale" ||
                    undefined,
                  "aria-label": local_10[local_23].label,
                  children:
                    local_25 === "growth-people" && local_3
                      ? imported_8(fn_221d2942, {
                          data: local_3,
                          still: local_13,
                          paused: local_55,
                        })
                      : local_25 === "scale" && local_3
                        ? imported_8(fn_d365c6bf, {
                            recap: local,
                            extra: local_6,
                            still: local_13,
                            paused: local_55,
                          })
                        : imported_8("div", {
                            className: local_eaf4d247.body,
                            children:
                              local_25 === "final"
                                ? imported_8(imported_7, {
                                    children: [
                                      local_35
                                        ? imported_8(fn_19c038a6, {
                                            className: symbol_003.poster,
                                            src: local_35.url,
                                            showZoomHint: true,
                                            alt: `Итоговая картинка за год для @${arg.username}`,
                                          })
                                        : imported_8("div", {
                                            role: "status",
                                            className: local_eaf4d247.waiting,
                                            children: local_36
                                              ? imported_8(imported_7, {
                                                  children: [
                                                    imported_8("p", {
                                                      children:
                                                        "Не удалось собрать картинку",
                                                    }),
                                                    imported_8(imported_28, {
                                                      variant: "secondary",
                                                      onClick: local_37,
                                                      children:
                                                        "Попробовать снова",
                                                    }),
                                                  ],
                                                })
                                              : "Готовим картинку…",
                                          }),
                                      imported_8("div", {
                                        className: local_eaf4d247.actions,
                                        children: [
                                          imported_8(imported_28, {
                                            variant: "secondary",
                                            disabled: !local_31 || !local_35,
                                            onClick: local_65,
                                            children: "Скачать PNG",
                                          }),
                                          imported_8(imported_28, {
                                            disabled: !local_31 || !local_35,
                                            onClick: () => {
                                              if (local_31 && local_35) {
                                                local_48(true);
                                                arg_3(local_35.file);
                                              }
                                            },
                                            children: "Рассказать всем!",
                                          }),
                                        ],
                                      }),
                                    ],
                                  })
                                : local_25 === "apps"
                                  ? imported_8(fn_31e8e0c2, {})
                                  : local_26
                                    ? imported_8(fn_fcf82dcd, {
                                        id: local_25,
                                        seed: fn_5a30e11d(arg.accountId),
                                        d: local_6,
                                        r: local,
                                        name: arg.displayName,
                                        drafts: local_7,
                                        share: (arg) => {
                                          local_48(true);
                                          arg_3(arg);
                                        },
                                        reduced: local_13,
                                        paused: local_55 || !local_31,
                                        order: local_8,
                                      })
                                    : local_25 === "summary"
                                      ? imported_8(fn_069d9d28, {
                                          figures: local_5,
                                          animate: !local_13,
                                          open: (arg) =>
                                            local_56(
                                              fn_abcc91af(local_10, arg),
                                            ),
                                        })
                                      : local_25 === "launch"
                                        ? (local_31 || local_32 || local_58) &&
                                          imported_8(fn_38845588, {})
                                        : local_25 === "profile" && local_2
                                          ? imported_8(fn_a87cabd1, {
                                              identity: arg,
                                              joinedOn: local_2,
                                            })
                                          : local_28 && local_27
                                            ? imported_8(
                                                fn_5dd7282e,
                                                {
                                                  animate: !local_13,
                                                  chapter: local_28,
                                                  item: local_27,
                                                  book: arg_5,
                                                  onTour: (arg) =>
                                                    arg_6(arg, local_23, arg_2),
                                                  follow: {
                                                    d: local_6,
                                                    drafts: local_7,
                                                    seed: fn_5a30e11d(
                                                      arg.accountId,
                                                    ),
                                                    name: arg.displayName,
                                                    paused:
                                                      local_55 || !local_31,
                                                    reduced: local_13,
                                                  },
                                                },
                                                local_28.kind,
                                              )
                                            : local_27
                                              ? imported_8(fn_6b5ee748, {
                                                  item: local_27,
                                                  animate: !local_13,
                                                })
                                              : local &&
                                                imported_8(fn_372ef1d4, {
                                                  moment: local_29,
                                                  recap: local,
                                                  identity: arg,
                                                  animate: !local_13,
                                                  queued: !!local_6?.firstOpen,
                                                  order: local_8,
                                                }),
                          }),
                },
                local_23,
              ),
            }),
          }),
        }),
        imported_8("nav", {
          inert: location.pathname === "/recap" ? true : undefined,
          className: local_eaf4d247.progress,
          "aria-label": "Главы итогов",
          children: local_10.map((arg, arg_2) => {
            const local = arg_2 === local_23 && local_68;
            return imported_8(
              "button",
              {
                type: "button",
                "data-recap-nav": true,
                disabled: arg_2 > local_33 && !local_18,
                "aria-current": arg_2 === local_21.target ? "step" : undefined,
                "aria-label": `${arg.label}, ${arg.stamp}`,
                onClick: () => local_56(arg_2),
                children: imported_8("i", {
                  "data-fill": local
                    ? "run"
                    : arg_2 < local_21.target ||
                        (arg_2 === local_23 && local_31)
                      ? "full"
                      : undefined,
                  style: local
                    ? {
                        "--time": `${local_c48597c2(local_25)}ms`,
                        "--state": local_55 ? "paused" : "running",
                      }
                    : undefined,
                }),
              },
              arg.kind,
            );
          }),
        }),
        (local_31 || local_32) &&
          imported_8("button", {
            type: "button",
            className: local_eaf4d247.pause,
            "data-recap-nav": true,
            "aria-pressed": local_47,
            "aria-label": local_47 ? "Продолжить" : "Пауза",
            onClick: () => local_48(!local_47),
            children: imported_8("svg", {
              viewBox: "0 0 16 16",
              "aria-hidden": "true",
              children: local_47
                ? imported_8("path", {
                    d: "M4 2.5v11l9-5.5z",
                  })
                : imported_8("path", {
                    d: "M3.5 2.5h3v11h-3zm6 0h3v11h-3z",
                  }),
            }),
          }),
        (local_24 === "cover" || local_24 === "reveal") &&
          imported_8("div", {
            className: local_eaf4d247.blind,
            "aria-hidden": "true",
            onClick: () =>
              local_22({
                type: "settle",
              }),
            children: [
              imported_8("div", {
                "data-portal-logo": "",
                className: local_eaf4d247.fabric,
                children: [
                  imported_8(imported_17, {}),
                  imported_8("strong", {
                    children: "1 год",
                  }),
                  imported_8("small", {
                    children: "Первый год в ИТД",
                  }),
                ],
              }),
              imported_8("i", {
                className: local_eaf4d247.rail,
              }),
              imported_8("i", {
                className: local_eaf4d247.pull,
              }),
            ],
          }),
        imported_8("footer", {
          className: local_eaf4d247.floor,
          children: [
            imported_8(imported_28, {
              variant: "ghost",
              iconOnly: true,
              className: local_eaf4d247.back,
              "data-recap-nav": true,
              "aria-label": "Назад",
              disabled: local_21.target === 0,
              onClick: () => local_57(-1),
              children: imported_8(imported_15, {
                size: 20,
              }),
            }),
            imported_8(
              "button",
              {
                type: "button",
                className: local_eaf4d247.chechik,
                "data-recap-nav": true,
                "data-action": local_25,
                "data-poked": local_44.at === local_23 || undefined,
                "data-hop": local_23 !== local_20 || undefined,
                "aria-label": "Чечик",
                onClick: local_72,
                style: {
                  "--row": local_71 >= 0 ? local_71 + 2 : 0,
                },
              },
              `${local_23}:${local_44.count}`,
            ),
            imported_8(imported_28, {
              variant: "ghost",
              iconOnly: true,
              className: local_eaf4d247.forward,
              "data-recap-nav": true,
              "aria-label": "Дальше",
              disabled: local_21.target >= local_11,
              onClick: () => local_57(1),
              children: imported_8(imported_15, {
                size: 20,
              }),
            }),
          ],
        }),
        imported_8("span", {
          className: symbol_003.srOnly,
          role: "status",
          "aria-live": "polite",
          children: local_31 ? local_10[local_23].label : "",
        }),
      ],
    }),
  });
}
const symbol_002 = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      RecapStory: symbol_001,
    },
    Symbol.toStringTag,
    {
      value: "Module",
    },
  ),
);
export { symbol_001, symbol_002, symbol_003 };
