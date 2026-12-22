import {
  l as imported,
  b as imported_2,
  f as imported_3,
  symbol_001 as imported_4,
  a as imported_5,
  c as imported_6,
  t as imported_7,
} from "./canvas.js";
import { l as imported_8 } from "./yatz-white-nov22.js";
import { b as imported_9 } from "./blackletter.js";
import {
  symbol_001 as imported_10,
  symbol_003 as imported_11,
  a as imported_12,
} from "../routes/meme-calendar.js";
import "./button.js";
import "./curtain-end.js";
import "./telemetry.js";
const local_acfee07d = "../assets/calendar-paper-abq-wyspk.webp";
const local_16468f59 = {
  width: 1080,
  height: 1920,
};
const local_f06debfc = 60;
const local_d968b24d = {
  top: 400,
  bottom: 1770,
  padding: 40,
  gap: 36,
};
const local_c8b6d4e0 = "#1f0a0c";
const local_542ff275 = "#a10d1f";
const local_259d58a5 = " · ";
const local_58bcf8ef = {
  top: 380,
  bottom: 1770,
  gap: 6,
  radius: 6,
  head: 54,
  between: 20,
};
export async function fn_3a6c2bff(arg) {
  const local = document.createElement("canvas");
  local.width = local_16468f59.width;
  local.height = local_16468f59.height;
  const local_2 = local.getContext("2d");
  const [local_3, local_4, local_5, local_6] = await Promise.all([
    imported(imported_2),
    imported(imported_8),
    arg === "text" ? imported(local_acfee07d) : null,
    arg === "collage"
      ? Promise.all(
          imported_10.flatMap((arg) =>
            arg.memes.map((arg) => imported(imported_11(arg.pics[0]))),
          ),
        )
      : [],
    imported_3(),
  ]);
  local_2.fillStyle = "#140205";
  local_2.fillRect(0, 0, local_16468f59.width, local_16468f59.height);
  if (local_3) {
    imported_4(
      local_2,
      local_3,
      0,
      0,
      local_16468f59.width,
      local_16468f59.height,
    );
  }
  local_2.fillStyle = "rgb(10 0 2 / 55%)";
  local_2.fillRect(0, 0, local_16468f59.width, local_16468f59.height);
  if (local_4) {
    local_2.drawImage(local_4, local_f06debfc, 110, 225, 53);
  }
  local_2.fillStyle = "#fff";
  local_2.font = imported_5(400, 60);
  local_2.textAlign = "right";
  imported_6(
    local_2,
    String(imported_12),
    local_16468f59.width - local_f06debfc,
    106,
    60,
  );
  local_2.textAlign = "center";
  local_2.font = imported_5(400, 96, "Gaudeamus");
  imported_6(
    local_2,
    imported_9("Календарь мемов"),
    local_16468f59.width / 2,
    196,
    110,
  );
  local_2.fillStyle = "rgb(255 255 255 / 70%)";
  local_2.font = imported_5(400, 30);
  imported_6(
    local_2,
    "Главные мемы каждого месяца",
    local_16468f59.width / 2,
    312,
    40,
  );
  if (arg === "text") {
    fn_bc42d214(local_2, local_5);
  } else {
    fn_017be294(local_2, local_6);
  }
  local_2.textAlign = "center";
  local_2.fillStyle = "rgb(255 255 255 / 80%)";
  local_2.font = imported_5(700, 30);
  imported_6(local_2, "yatz.ru", local_16468f59.width / 2, 1808, 50);
  return imported_7(local);
}
function fn_017be294(arg, arg_2) {
  const local = local_16468f59.width - local_f06debfc * 2;
  fn_a7c42ef1(
    arg,
    local_f06debfc,
    local_58bcf8ef.top,
    local,
    local_58bcf8ef.bottom - local_58bcf8ef.top,
  );
  const local_2 = (local - local_d968b24d.gap) / 2;
  const local_3 = local_58bcf8ef.top;
  const local_4 = local_58bcf8ef.bottom - local_3;
  const local_5 = imported_10.map((arg) => arg.memes.length);
  for (let local = 3; local <= 10; local++) {
    const local = (local_2 - (local - 1) * local_58bcf8ef.gap) / local;
    const local_2 = (arg) => Math.ceil(arg / local);
    const local_3 = fn_522cfb06(
      ((arg) =>
        local_5.map(
          (arg) =>
            local_58bcf8ef.head +
            local_2(arg) * (arg + local_58bcf8ef.gap) -
            local_58bcf8ef.gap,
        ))(local),
      local_58bcf8ef.between,
    );
    const local_4 = [local_5.slice(0, local_3), local_5.slice(local_3)];
    const local_5 = Math.min(
      ...local_4.map((arg) => {
        const local = arg.reduce((arg, arg_2) => arg + local_2(arg_2), 0);
        const local_2 =
          arg.length * (local_58bcf8ef.head - local_58bcf8ef.gap) +
          (arg.length - 1) * local_58bcf8ef.between;
        return (local_4 - local_2) / local - local_58bcf8ef.gap;
      }),
    );
    if (local_5 < local && local < 10) {
      continue;
    }
    const local_6 = Math.min(local * 1.25, local_5);
    let local_7 = 0;
    local_4.forEach((arg, arg_2) => {
      const local = local_f06debfc + arg_2 * (local_2 + local_d968b24d.gap);
      let local_2 = local_3;
      arg.forEach((arg, arg_2) => {
        fn_d7b3d267(
          arg,
          imported_10[(arg_2 === 0 ? 0 : local_3) + arg_2].month,
          local,
          local_2,
        );
        local_2 += local_58bcf8ef.head;
        for (let local = 0; local < arg; local++) {
          const local = local + (local % local) * (local + local_58bcf8ef.gap);
          const local_2 =
            local_2 +
            Math.floor(local / local) * (local_6 + local_58bcf8ef.gap);
          arg.save();
          arg.beginPath();
          arg.roundRect(local, local_2, local, local_6, local_58bcf8ef.radius);
          arg.fillStyle = "#160307";
          arg.fill();
          arg.clip();
          const local_3 = arg_2[local_7++];
          if (local_3) {
            imported_4(arg, local_3, local, local_2, local, local_6);
          }
          arg.strokeStyle = "rgb(243 215 174 / 28%)";
          arg.lineWidth = 2;
          arg.stroke();
          arg.restore();
        }
        local_2 +=
          local_2(arg) * (local_6 + local_58bcf8ef.gap) -
          local_58bcf8ef.gap +
          local_58bcf8ef.between;
      });
    });
    return;
  }
}
function fn_a7c42ef1(arg, arg_2, arg_3, arg_4, arg_5) {
  const local = arg_2 + arg_4 / 2;
  const local_2 = arg_3 + arg_5 / 2;
  const local_3 = arg.createRadialGradient(
    local,
    local_2,
    0,
    local,
    local_2,
    Math.max(arg_4, arg_5) * 0.62,
  );
  local_3.addColorStop(0, "rgb(8 0 2 / 55%)");
  local_3.addColorStop(0.6, "rgb(8 0 2 / 40%)");
  local_3.addColorStop(1, "rgb(8 0 2 / 0%)");
  arg.fillStyle = local_3;
  arg.fillRect(0, 0, local_16468f59.width, local_16468f59.height);
}
function fn_d7b3d267(arg, arg_2, arg_3, arg_4) {
  arg.textAlign = "left";
  arg.fillStyle = "#fff";
  arg.font = imported_5(400, 38, "Gaudeamus");
  imported_6(arg, imported_9(arg_2), arg_3, arg_4, local_58bcf8ef.head - 12);
}
function fn_bc42d214(arg, arg_2) {
  const local = local_f06debfc;
  const local_2 = local_16468f59.width - local_f06debfc * 2;
  const local_3 = local_d968b24d.bottom - local_d968b24d.top;
  arg.save();
  arg.beginPath();
  arg.roundRect(local, local_d968b24d.top, local_2, local_3, 8);
  arg.fillStyle = "#efe0c4";
  arg.fill();
  arg.clip();
  if (arg_2) {
    arg.drawImage(arg_2, local, local_d968b24d.top, local_2, local_3);
  }
  arg.restore();
  arg.fillStyle = "rgb(31 10 12 / 35%)";
  for (let local = local + 18; local < local + local_2 - 12; local += 12) {
    arg.beginPath();
    arg.arc(local, local_d968b24d.top + 16, 2, 0, Math.PI * 2);
    arg.fill();
  }
  const local_4 =
    (local_2 - local_d968b24d.padding * 2 - local_d968b24d.gap) / 2;
  const local_5 = local_d968b24d.top + local_d968b24d.padding;
  const local_6 = local_d968b24d.bottom - local_d968b24d.padding - local_5;
  for (let local = 26; local >= 14; local -= 0.5) {
    const local = local_2b8e5a7a(local);
    const local_2 = imported_10.map((arg, arg_2) => ({
      month: arg,
      number: arg_2 + 1,
      lines: fn_fc4f716d(
        arg,
        arg.memes.map((arg) => arg.title),
        local_4,
        local,
      ),
    }));
    const local_3 = local_2.map(
      (arg) => local.head + arg.lines.length * local.line,
    );
    const local_4 = fn_522cfb06(local_3, local.between);
    const local_5 = [local_2.slice(0, local_4), local_2.slice(local_4)];
    if (
      Math.max(...local_5.map((arg) => local_65ac239a(arg, local))) <=
        local_6 ||
      local === 14
    ) {
      local_5.forEach((arg, arg_2) =>
        fn_93f936ab(
          arg,
          arg,
          local +
            local_d968b24d.padding +
            arg_2 * (local_4 + local_d968b24d.gap),
          local_5,
          local_4,
          local,
          local,
        ),
      );
      return;
    }
  }
}
const local_2b8e5a7a = (arg) => ({
  line: Math.round(arg * 1.32),
  head: Math.round(arg * 2.1),
  between: Math.round(arg * 0.9),
});
const local_65ac239a = (arg, arg_2) =>
  arg.reduce(
    (arg, arg_2) => arg + arg_2.head + arg_2.lines.length * arg_2.line,
    0,
  ) +
  Math.max(0, arg.length - 1) * arg_2.between;
function fn_522cfb06(arg, arg_2) {
  let local = 1;
  let local_2 = Infinity;
  for (let local = 1; local < arg.length; local++) {
    const local =
      arg.slice(0, local).reduce((arg, arg_2) => arg + arg_2, 0) +
      (local - 1) * arg_2;
    const local_2 =
      arg.slice(local).reduce((arg, arg_2) => arg + arg_2, 0) +
      (arg.length - local - 1) * arg_2;
    const local_3 = Math.max(local, local_2);
    if (local_3 < local_2) {
      local_2 = local_3;
      local = local;
    }
  }
  return local;
}
function fn_93f936ab(arg, arg_2, arg_3, arg_4, arg_5, arg_6, arg_7) {
  let local = arg_4;
  for (const local of arg_2) {
    arg.fillStyle = local_542ff275;
    arg.textAlign = "left";
    arg.font = imported_5(400, Math.round(arg_6 * 1.55), "Gaudeamus");
    imported_6(arg, imported_9(local.month.month), arg_3, local, arg_7.head);
    arg.textAlign = "right";
    arg.font = imported_5(400, Math.round(arg_6 * 1.3), "Gaudeamus");
    imported_6(
      arg,
      String(local.number).padStart(2, "0"),
      arg_3 + arg_5,
      local,
      arg_7.head,
    );
    local += arg_7.head;
    arg.textAlign = "left";
    for (const local of local.lines) {
      let local = arg_3;
      for (const local of local) {
        arg.font = imported_5(local.isBold ? 700 : 400, arg_6);
        arg.fillStyle = local.isMark ? local_542ff275 : local_c8b6d4e0;
        imported_6(arg, local.text, local, local, arg_7.line);
        local += arg.measureText(local.text).width;
      }
      local += arg_7.line;
    }
    local += arg_7.between;
  }
}
function fn_fc4f716d(arg, arg_2, arg_3, arg_4) {
  const local = [];
  arg_2.forEach((arg, arg_2) => {
    arg.split("./picture.js").forEach((arg, arg_2) => {
      const local = {
        text: arg,
        isBold: arg_2 === 0,
        isMark: false,
      };
      if (
        arg_2 === arg.split("./picture.js").length - 1 &&
        arg_2 < arg_2.length - 1
      ) {
        local.push([
          local,
          {
            text: local_259d58a5,
            isBold: false,
            isMark: true,
          },
        ]);
      } else {
        local.push([local]);
      }
    });
  });
  const local_2 = (arg) =>
    arg.reduce((arg, arg_2) => {
      arg.font = imported_5(arg_2.isBold ? 700 : 400, arg_4);
      return arg + arg.measureText(arg_2.text).width;
    }, 0);
  const local_3 = {
    text: "./picture.js",
    isBold: false,
    isMark: false,
  };
  const local_4 = [];
  let local_5 = [];
  for (const local of local) {
    const local =
      local_5.length && !local_5[local_5.length - 1].isMark
        ? [local_3, ...local]
        : local;
    if (local_5.length && local_2([...local_5, ...local]) > arg_3) {
      local_4.push(local_eeaa7abd(local_5));
      local_5 = [...local];
    } else {
      local_5.push(...local);
    }
  }
  if (local_5.length) {
    local_4.push(local_eeaa7abd(local_5));
  }
  return local_4;
}
const local_eeaa7abd = (arg) => {
  const local = arg[arg.length - 1];
  if (local.isMark) {
    return [
      ...arg.slice(0, -1),
      {
        ...local,
        text: local.text.trimEnd(),
      },
    ];
  }
  return arg;
};
