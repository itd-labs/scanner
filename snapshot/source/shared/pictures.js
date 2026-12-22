import {
  l as imported,
  t as imported_2,
  f as imported_3,
  b as imported_4,
  symbol_001 as imported_5,
  a as imported_6,
  c as imported_7,
  e as imported_8,
} from "./canvas.js";
import {
  symbol_001 as imported_9,
  l as imported_10,
} from "./yatz-white-nov22.js";
import { b as imported_11 } from "./blackletter.js";
const local_eb2b8d72 = "../assets/story-bg-1-c7f5nql-g.webp";
const local_6571dc8f = "../assets/story-bg-3-dz-o0-hl-sw.webp";
const local_4ee65cb0 = "../assets/story-badge-d-2-abv2m.webp";
const local_5f888230 = "../assets/qr-frame-dey-whys-v.webp";
function fn_92cbbf99(arg) {
  if (
    arg &&
    arg.__esModule &&
    Object.prototype.hasOwnProperty.call(arg, "default")
  ) {
    return arg.default;
  }
  return arg;
}
const local_e3981bba = {
  exports: {},
};
let local_657db3b7;
function fn_50b7326e() {
  if (!local_657db3b7) {
    local_657db3b7 = 1;
    (function (arg, arg_2) {
      const local = (function () {
        const local = function (arg, arg_2) {
          const local = 236;
          const local_2 = 17;
          let local_3 = arg;
          const local_4 = local_3[arg_2];
          let local_5 = null;
          let local_6 = 0;
          let local_7 = null;
          const local_8 = [];
          const local_9 = {};
          const local_10 = function (arg, arg_2) {
            local_6 = local_3 * 4 + 17;
            local_5 = (function (arg) {
              const local = new Array(arg);
              for (let local = 0; local < arg; local += 1) {
                local[local] = new Array(arg);
                for (let local = 0; local < arg; local += 1) {
                  local[local][local] = null;
                }
              }
              return local;
            })(local_6);
            local_11(0, 0);
            local_11(local_6 - 7, 0);
            local_11(0, local_6 - 7);
            local_14();
            local_13();
            local_16(arg, arg_2);
            if (local_3 >= 7) {
              local_15(arg);
            }
            if (local_7 == null) {
              local_7 = local_19(local_3, local_4, local_8);
            }
            local_17(local_7, arg_2);
          };
          var local_11 = function (arg, arg_2) {
            for (let local = -1; local <= 7; local += 1) {
              if (!(arg + local <= -1 || local_6 <= arg + local)) {
                for (let local = -1; local <= 7; local += 1) {
                  arg_2 + local <= -1 ||
                    local_6 <= arg_2 + local ||
                    ((local >= 0 && local <= 6 && (local == 0 || local == 6)) ||
                    (local >= 0 && local <= 6 && (local == 0 || local == 6)) ||
                    (local >= 2 && local <= 4 && local >= 2 && local <= 4)
                      ? (local_5[arg + local][arg_2 + local] = true)
                      : (local_5[arg + local][arg_2 + local] = false));
                }
              }
            }
          };
          const local_12 = function () {
            let local = 0;
            let local_2 = 0;
            for (let local = 0; local < 8; local += 1) {
              local_10(true, local);
              const local = local_5.getLostPoint(local_9);
              if (local == 0 || local > local) {
                local = local;
                local_2 = local;
              }
            }
            return local_2;
          };
          var local_13 = function () {
            for (let local = 8; local < local_6 - 8; local += 1) {
              if (local_5[local][6] == null) {
                local_5[local][6] = local % 2 == 0;
              }
            }
            for (let local = 8; local < local_6 - 8; local += 1) {
              if (local_5[6][local] == null) {
                local_5[6][local] = local % 2 == 0;
              }
            }
          };
          var local_14 = function () {
            for (
              let local = local_5.getPatternPosition(local_3), local_2 = 0;
              local_2 < local.length;
              local_2 += 1
            ) {
              for (let local = 0; local < local.length; local += 1) {
                const local = local[local_2];
                const local_2 = local[local];
                if (local_5[local][local_2] == null) {
                  for (let local = -2; local <= 2; local += 1) {
                    for (let local = -2; local <= 2; local += 1) {
                      if (
                        local == -2 ||
                        local == 2 ||
                        local == -2 ||
                        local == 2 ||
                        (local == 0 && local == 0)
                      ) {
                        local_5[local + local][local_2 + local] = true;
                      } else {
                        local_5[local + local][local_2 + local] = false;
                      }
                    }
                  }
                }
              }
            }
          };
          var local_15 = function (arg) {
            const local = local_5.getBCHTypeNumber(local_3);
            for (var local_2 = 0; local_2 < 18; local_2 += 1) {
              var local_3 = !arg && ((local >> local_2) & 1) == 1;
              local_5[Math.floor(local_2 / 3)][
                (local_2 % 3) + local_6 - 8 - 3
              ] = local_3;
            }
            for (var local_2 = 0; local_2 < 18; local_2 += 1) {
              var local_3 = !arg && ((local >> local_2) & 1) == 1;
              local_5[(local_2 % 3) + local_6 - 8 - 3][
                Math.floor(local_2 / 3)
              ] = local_3;
            }
          };
          var local_16 = function (arg, arg_2) {
            const local = (local_4 << 3) | arg_2;
            const local_2 = local_5.getBCHTypeInfo(local);
            for (var local_3 = 0; local_3 < 15; local_3 += 1) {
              var local_4 = !arg && ((local_2 >> local_3) & 1) == 1;
              if (local_3 < 6) {
                local_5[local_3][8] = local_4;
              } else if (local_3 < 8) {
                local_5[local_3 + 1][8] = local_4;
              } else {
                local_5[local_6 - 15 + local_3][8] = local_4;
              }
            }
            for (var local_3 = 0; local_3 < 15; local_3 += 1) {
              var local_4 = !arg && ((local_2 >> local_3) & 1) == 1;
              if (local_3 < 8) {
                local_5[8][local_6 - local_3 - 1] = local_4;
              } else if (local_3 < 9) {
                local_5[8][15 - local_3 - 1 + 1] = local_4;
              } else {
                local_5[8][15 - local_3 - 1] = local_4;
              }
            }
            local_5[local_6 - 8][8] = !arg;
          };
          var local_17 = function (arg, arg_2) {
            let local = -1;
            let local_2 = local_6 - 1;
            let local_3 = 7;
            let local_4 = 0;
            const local_5 = local_5.getMaskFunction(arg_2);
            for (let local = local_6 - 1; local > 0; local -= 2) {
              for (local == 6 && (local -= 1); ;) {
                for (let local = 0; local < 2; local += 1) {
                  if (local_5[local_2][local - local] == null) {
                    let local = false;
                    if (local_4 < arg.length) {
                      local = ((arg[local_4] >>> local_3) & 1) == 1;
                    }
                    const local_2 = local_5(local_2, local - local);
                    if (local_2) {
                      local = !local;
                    }
                    local_5[local_2][local - local] = local;
                    local_3 -= 1;
                    if (local_3 == -1) {
                      local_4 += 1;
                      local_3 = 7;
                    }
                  }
                }
                local_2 += local;
                if (local_2 < 0 || local_6 <= local_2) {
                  local_2 -= local;
                  local = -local;
                  break;
                }
              }
            }
          };
          const local_18 = function (arg, arg_2) {
            let local = 0;
            let local_2 = 0;
            let local_3 = 0;
            const local_4 = new Array(arg_2.length);
            const local_5 = new Array(arg_2.length);
            for (var local_6 = 0; local_6 < arg_2.length; local_6 += 1) {
              const local = arg_2[local_6].dataCount;
              const local_2 = arg_2[local_6].totalCount - local;
              local_2 = Math.max(local_2, local);
              local_3 = Math.max(local_3, local_2);
              local_4[local_6] = new Array(local);
              for (
                var local_7 = 0;
                local_7 < local_4[local_6].length;
                local_7 += 1
              ) {
                local_4[local_6][local_7] =
                  255 & arg.getBuffer()[local_7 + local];
              }
              local += local;
              const local_3 = local_5.getErrorCorrectPolynomial(local_2);
              const local_4 = fn(local_4[local_6], local_3.getLength() - 1);
              const local_5 = local_4.mod(local_3);
              local_5[local_6] = new Array(local_3.getLength() - 1);
              for (
                var local_7 = 0;
                local_7 < local_5[local_6].length;
                local_7 += 1
              ) {
                const local =
                  local_7 + local_5.getLength() - local_5[local_6].length;
                local_5[local_6][local_7] =
                  local >= 0 ? local_5.getAt(local) : 0;
              }
            }
            let local_8 = 0;
            for (var local_7 = 0; local_7 < arg_2.length; local_7 += 1) {
              local_8 += arg_2[local_7].totalCount;
            }
            const local_9 = new Array(local_8);
            let local_10 = 0;
            for (var local_7 = 0; local_7 < local_2; local_7 += 1) {
              for (var local_6 = 0; local_6 < arg_2.length; local_6 += 1) {
                if (local_7 < local_4[local_6].length) {
                  local_9[local_10] = local_4[local_6][local_7];
                  local_10 += 1;
                }
              }
            }
            for (var local_7 = 0; local_7 < local_3; local_7 += 1) {
              for (var local_6 = 0; local_6 < arg_2.length; local_6 += 1) {
                if (local_7 < local_5[local_6].length) {
                  local_9[local_10] = local_5[local_6][local_7];
                  local_10 += 1;
                }
              }
            }
            return local_9;
          };
          var local_19 = function (arg, arg_2, arg_3) {
            const local = local_7.getRSBlocks(arg, arg_2);
            const local_2 = local_8();
            for (var local_3 = 0; local_3 < arg_3.length; local_3 += 1) {
              const local = arg_3[local_3];
              local_2.put(local.getMode(), 4);
              local_2.put(
                local.getLength(),
                local_5.getLengthInBits(local.getMode(), arg),
              );
              local.write(local_2);
            }
            let local_4 = 0;
            for (var local_3 = 0; local_3 < local.length; local_3 += 1) {
              local_4 += local[local_3].dataCount;
            }
            if (local_2.getLengthInBits() > local_4 * 8) {
              throw `code length overflow. (${local_2.getLengthInBits()}>${local_4 * 8})`;
            }
            for (
              local_2.getLengthInBits() + 4 <= local_4 * 8 && local_2.put(0, 4);
              local_2.getLengthInBits() % 8 != 0;
            ) {
              local_2.putBit(false);
            }
            while (!(
              local_2.getLengthInBits() >= local_4 * 8 ||
              (local_2.put(local, 8), local_2.getLengthInBits() >= local_4 * 8)
            )) {
              local_2.put(local_2, 8);
            }
            return local_18(local_2, local);
          };
          local_9.addData = function (arg, arg_2) {
            arg_2 = arg_2 || "Byte";
            let local = null;
            switch (arg_2) {
              case "Numeric":
                local = local_9(arg);
                break;
              case "Alphanumeric":
                local = local_10(arg);
                break;
              case "Byte":
                local = local_11(arg);
                break;
              case "Kanji":
                local = local_12(arg);
                break;
              default:
                throw `mode:${arg_2}`;
            }
            local_8.push(local);
            local_7 = null;
          };
          local_9.isDark = function (arg, arg_2) {
            if (arg < 0 || local_6 <= arg || arg_2 < 0 || local_6 <= arg_2) {
              throw `${arg},${arg_2}`;
            }
            return local_5[arg][arg_2];
          };
          local_9.getModuleCount = function () {
            return local_6;
          };
          local_9.make = function () {
            if (local_3 < 1) {
              for (var local = 1; local < 40; local++) {
                const local = local_7.getRSBlocks(local, local_4);
                const local_2 = local_8();
                for (var local_2 = 0; local_2 < local_8.length; local_2++) {
                  const local = local_8[local_2];
                  local_2.put(local.getMode(), 4);
                  local_2.put(
                    local.getLength(),
                    local_5.getLengthInBits(local.getMode(), local),
                  );
                  local.write(local_2);
                }
                let local_3 = 0;
                for (var local_2 = 0; local_2 < local.length; local_2++) {
                  local_3 += local[local_2].dataCount;
                }
                if (local_2.getLengthInBits() <= local_3 * 8) {
                  break;
                }
              }
              local_3 = local;
            }
            local_10(false, local_12());
          };
          local_9.createTableTag = function (arg, arg_2) {
            arg = arg || 2;
            arg_2 = typeof arg_2 === "undefined" ? arg * 4 : arg_2;
            let local = "";
            local += '<table style="';
            local += " border-width: 0px; border-style: none;";
            local += " border-collapse: collapse;";
            local += ` padding: 0px; margin: ${arg_2}px;`;
            local += '">';
            local += "<tbody>";
            for (let local = 0; local < local_9.getModuleCount(); local += 1) {
              local += "<tr>";
              for (
                let local = 0;
                local < local_9.getModuleCount();
                local += 1
              ) {
                local += '<td style="';
                local += " border-width: 0px; border-style: none;";
                local += " border-collapse: collapse;";
                local += " padding: 0px; margin: 0px;";
                local += ` width: ${arg}px;`;
                local += ` height: ${arg}px;`;
                local += " background-color: ";
                local += local_9.isDark(local, local) ? "#000000" : "#ffffff";
                local += ";";
                local += '"/>';
              }
              local += "</tr>";
            }
            local += "</tbody>";
            local += "</table>";
            return local;
          };
          local_9.createSvgTag = function (arg, arg_2, arg_3, arg_4) {
            let local = {};
            if (typeof arguments[0] === "object") {
              local = arguments[0];
              arg = local.cellSize;
              arg_2 = local.margin;
              arg_3 = local.alt;
              arg_4 = local.title;
            }
            arg = arg || 2;
            arg_2 = typeof arg_2 === "undefined" ? arg * 4 : arg_2;
            arg_3 =
              typeof arg_3 === "string"
                ? {
                    text: arg_3,
                  }
                : arg_3 || {};
            arg_3.text = arg_3.text || null;
            arg_3.id = arg_3.text ? arg_3.id || "qrcode-description" : null;
            arg_4 =
              typeof arg_4 === "string"
                ? {
                    text: arg_4,
                  }
                : arg_4 || {};
            arg_4.text = arg_4.text || null;
            arg_4.id = arg_4.text ? arg_4.id || "qrcode-title" : null;
            const local_2 = local_9.getModuleCount() * arg + arg_2 * 2;
            let local_3;
            let local_4;
            let local_5;
            let local_6;
            let local_7 = "";
            let local_8;
            local_8 = `l${arg},0 0,${arg} -${arg},0 0,-${arg}z `;
            local_7 += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
            local_7 += local.scalable
              ? ""
              : ` width="${local_2}px" height="${local_2}px"`;
            local_7 += ` viewBox="0 0 ${local_2} ${local_2}" `;
            local_7 += ' preserveAspectRatio="xMinYMin meet"';
            local_7 +=
              arg_4.text || arg_3.text
                ? ` role="img" aria-labelledby="${local_20([arg_4.id, arg_3.id].join("./pictures.js").trim())}"`
                : "";
            local_7 += ">";
            local_7 += arg_4.text
              ? `<title id="${local_20(arg_4.id)}">${local_20(arg_4.text)}</title>`
              : "";
            local_7 += arg_3.text
              ? `<description id="${local_20(arg_3.id)}">${local_20(arg_3.text)}</description>`
              : "";
            local_7 +=
              '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
            local_7 += '<path d="';
            for (
              local_5 = 0;
              local_5 < local_9.getModuleCount();
              local_5 += 1
            ) {
              local_6 = local_5 * arg + arg_2;
              for (
                local_3 = 0;
                local_3 < local_9.getModuleCount();
                local_3 += 1
              ) {
                if (local_9.isDark(local_5, local_3)) {
                  local_4 = local_3 * arg + arg_2;
                  local_7 += `M${local_4},${local_6}${local_8}`;
                }
              }
            }
            local_7 += '" stroke="transparent" fill="black"/>';
            local_7 += "</svg>";
            return local_7;
          };
          local_9.createDataURL = function (arg, arg_2) {
            arg = arg || 2;
            arg_2 = typeof arg_2 === "undefined" ? arg * 4 : arg_2;
            const local = local_9.getModuleCount() * arg + arg_2 * 2;
            const local_2 = arg_2;
            const local_3 = local - arg_2;
            return local_17(local, local, function (arg, arg_2) {
              if (
                local_2 <= arg &&
                arg < local_3 &&
                local_2 <= arg_2 &&
                arg_2 < local_3
              ) {
                const local = Math.floor((arg - local_2) / arg);
                const local_2 = Math.floor((arg_2 - local_2) / arg);
                if (local_9.isDark(local_2, local)) {
                  return 0;
                }
                return 1;
              } else {
                return 1;
              }
            });
          };
          local_9.createImgTag = function (arg, arg_2, arg_3) {
            arg = arg || 2;
            arg_2 = typeof arg_2 === "undefined" ? arg * 4 : arg_2;
            const local = local_9.getModuleCount() * arg + arg_2 * 2;
            let local_2 = "";
            local_2 += "<img";
            local_2 += ' src="';
            local_2 += local_9.createDataURL(arg, arg_2);
            local_2 += '"';
            local_2 += ' width="';
            local_2 += local;
            local_2 += '"';
            local_2 += ' height="';
            local_2 += local;
            local_2 += '"';
            if (arg_3) {
              local_2 += ' alt="';
              local_2 += local_20(arg_3);
              local_2 += '"';
            }
            local_2 += "/>";
            return local_2;
          };
          const local_20 = function (arg) {
            let local = "";
            for (let local = 0; local < arg.length; local += 1) {
              const local = arg.charAt(local);
              switch (local) {
                case "<":
                  local += "&lt;";
                  break;
                case ">":
                  local += "&gt;";
                  break;
                case "&":
                  local += "&amp;";
                  break;
                case '"':
                  local += "&quot;";
                  break;
                default:
                  local += local;
                  break;
              }
            }
            return local;
          };
          const local_21 = function (arg) {
            const local = 1;
            arg = typeof arg === "undefined" ? local * 2 : arg;
            const local_2 = local_9.getModuleCount() * local + arg * 2;
            const local_3 = arg;
            const local_4 = local_2 - arg;
            let local_5;
            let local_6;
            let local_7;
            let local_8;
            let local_9;
            const local_10 = {
              "██": "█",
              "█ ": "▀",
              " █": "▄",
              "./pictures.js": "./pictures.js",
            };
            const local_11 = {
              "██": "▀",
              "█ ": "▀",
              " █": "./pictures.js",
              "./pictures.js": "./pictures.js",
            };
            let local_12 = "";
            for (local_5 = 0; local_5 < local_2; local_5 += 2) {
              local_7 = Math.floor((local_5 - local_3) / local);
              local_8 = Math.floor((local_5 + 1 - local_3) / local);
              for (local_6 = 0; local_6 < local_2; local_6 += 1) {
                local_9 = "█";
                if (
                  local_3 <= local_6 &&
                  local_6 < local_4 &&
                  local_3 <= local_5 &&
                  local_5 < local_4 &&
                  local_9.isDark(
                    local_7,
                    Math.floor((local_6 - local_3) / local),
                  )
                ) {
                  local_9 = "./pictures.js";
                }
                if (
                  local_3 <= local_6 &&
                  local_6 < local_4 &&
                  local_3 <= local_5 + 1 &&
                  local_5 + 1 < local_4 &&
                  local_9.isDark(
                    local_8,
                    Math.floor((local_6 - local_3) / local),
                  )
                ) {
                  local_9 += "./pictures.js";
                } else {
                  local_9 += "█";
                }
                local_12 +=
                  arg < 1 && local_5 + 1 >= local_4
                    ? local_11[local_9]
                    : local_10[local_9];
              }
              local_12 += `
`;
            }
            if (local_2 % 2 && arg > 0) {
              return (
                local_12.substring(0, local_12.length - local_2 - 1) +
                Array(local_2 + 1).join("▀")
              );
            }
            return local_12.substring(0, local_12.length - 1);
          };
          local_9.createASCII = function (arg, arg_2) {
            arg = arg || 1;
            if (arg < 2) {
              return local_21(arg_2);
            }
            arg -= 1;
            arg_2 = typeof arg_2 === "undefined" ? arg * 2 : arg_2;
            const local = local_9.getModuleCount() * arg + arg_2 * 2;
            const local_2 = arg_2;
            const local_3 = local - arg_2;
            let local_4;
            let local_5;
            let local_6;
            let local_7;
            const local_8 = Array(arg + 1).join("██");
            const local_9 = Array(arg + 1).join("./pictures.js");
            let local_10 = "";
            let local_11 = "";
            for (local_4 = 0; local_4 < local; local_4 += 1) {
              local_6 = Math.floor((local_4 - local_2) / arg);
              local_11 = "";
              for (local_5 = 0; local_5 < local; local_5 += 1) {
                local_7 = 1;
                if (
                  local_2 <= local_5 &&
                  local_5 < local_3 &&
                  local_2 <= local_4 &&
                  local_4 < local_3 &&
                  local_9.isDark(local_6, Math.floor((local_5 - local_2) / arg))
                ) {
                  local_7 = 0;
                }
                local_11 += local_7 ? local_8 : local_9;
              }
              for (local_6 = 0; local_6 < arg; local_6 += 1) {
                local_10 +=
                  local_11 +
                  `
`;
              }
            }
            return local_10.substring(0, local_10.length - 1);
          };
          local_9.renderTo2dContext = function (arg, arg_2) {
            arg_2 = arg_2 || 2;
            for (
              let local = local_9.getModuleCount(), local_2 = 0;
              local_2 < local;
              local_2++
            ) {
              for (let local = 0; local < local; local++) {
                arg.fillStyle = local_9.isDark(local_2, local)
                  ? "black"
                  : "white";
                arg.fillRect(local_2 * arg_2, local * arg_2, arg_2, arg_2);
              }
            }
          };
          return local_9;
        };
        local.stringToBytesFuncs = {
          default(arg) {
            const local = [];
            for (let local = 0; local < arg.length; local += 1) {
              const local = arg.charCodeAt(local);
              local.push(local & 255);
            }
            return local;
          },
        };
        local.stringToBytes = local.stringToBytesFuncs.default;
        local.createStringToBytes = function (arg, arg_2) {
          const local = (function () {
            const local = local_15(arg);
            const local_2 = function () {
              const local = local.read();
              if (local == -1) {
                throw "eof";
              }
              return local;
            };
            let local_3 = 0;
            const local_4 = {};
            while (true) {
              const local = local.read();
              if (local == -1) {
                break;
              }
              const local_2 = local_2();
              const local_3 = local_2();
              const local_4 = local_2();
              const local_5 = String.fromCharCode((local << 8) | local_2);
              const local_6 = (local_3 << 8) | local_4;
              local_4[local_5] = local_6;
              local_3 += 1;
            }
            if (local_3 != arg_2) {
              throw `${local_3} != ${arg_2}`;
            }
            return local_4;
          })();
          const local_2 = 63;
          return function (arg) {
            const local = [];
            for (let local = 0; local < arg.length; local += 1) {
              const local = arg.charCodeAt(local);
              if (local < 128) {
                local.push(local);
              } else {
                const local = local[arg.charAt(local)];
                if (typeof local === "number") {
                  if ((local & 255) == local) {
                    local.push(local);
                  } else {
                    local.push(local >>> 8);
                    local.push(local & 255);
                  }
                } else {
                  local.push(local_2);
                }
              }
            }
            return local;
          };
        };
        const local_2 = {
          MODE_NUMBER: 1,
          MODE_ALPHA_NUM: 2,
          MODE_8BIT_BYTE: 4,
          MODE_KANJI: 8,
        };
        var local_3 = {
          L: 1,
          M: 0,
          Q: 3,
          H: 2,
        };
        const local_4 = {
          PATTERN000: 0,
          PATTERN001: 1,
          PATTERN010: 2,
          PATTERN011: 3,
          PATTERN100: 4,
          PATTERN101: 5,
          PATTERN110: 6,
          PATTERN111: 7,
        };
        const local_5 = (function () {
          const local = [
            [],
            [6, 18],
            [6, 22],
            [6, 26],
            [6, 30],
            [6, 34],
            [6, 22, 38],
            [6, 24, 42],
            [6, 26, 46],
            [6, 28, 50],
            [6, 30, 54],
            [6, 32, 58],
            [6, 34, 62],
            [6, 26, 46, 66],
            [6, 26, 48, 70],
            [6, 26, 50, 74],
            [6, 30, 54, 78],
            [6, 30, 56, 82],
            [6, 30, 58, 86],
            [6, 34, 62, 90],
            [6, 28, 50, 72, 94],
            [6, 26, 50, 74, 98],
            [6, 30, 54, 78, 102],
            [6, 28, 54, 80, 106],
            [6, 32, 58, 84, 110],
            [6, 30, 58, 86, 114],
            [6, 34, 62, 90, 118],
            [6, 26, 50, 74, 98, 122],
            [6, 30, 54, 78, 102, 126],
            [6, 26, 52, 78, 104, 130],
            [6, 30, 56, 82, 108, 134],
            [6, 34, 60, 86, 112, 138],
            [6, 30, 58, 86, 114, 142],
            [6, 34, 62, 90, 118, 146],
            [6, 30, 54, 78, 102, 126, 150],
            [6, 24, 50, 76, 102, 128, 154],
            [6, 28, 54, 80, 106, 132, 158],
            [6, 32, 58, 84, 110, 136, 162],
            [6, 26, 54, 82, 110, 138, 166],
            [6, 30, 58, 86, 114, 142, 170],
          ];
          const local_2 = 1335;
          const local_3 = 7973;
          const local_4 = 21522;
          const local_5 = {};
          const local_6 = function (arg) {
            let local = 0;
            while (arg != 0) {
              local += 1;
              arg >>>= 1;
            }
            return local;
          };
          local_5.getBCHTypeInfo = function (arg) {
            for (
              var local = arg << 10;
              local_6(local) - local_6(local_2) >= 0;
            ) {
              local ^= local_2 << (local_6(local) - local_6(local_2));
            }
            return ((arg << 10) | local) ^ local_4;
          };
          local_5.getBCHTypeNumber = function (arg) {
            for (
              var local = arg << 12;
              local_6(local) - local_6(local_3) >= 0;
            ) {
              local ^= local_3 << (local_6(local) - local_6(local_3));
            }
            return (arg << 12) | local;
          };
          local_5.getPatternPosition = function (arg) {
            return local[arg - 1];
          };
          local_5.getMaskFunction = function (arg) {
            switch (arg) {
              case local_4.PATTERN000:
                return function (arg, arg_2) {
                  return (arg + arg_2) % 2 == 0;
                };
              case local_4.PATTERN001:
                return function (arg, arg_2) {
                  return arg % 2 == 0;
                };
              case local_4.PATTERN010:
                return function (arg, arg_2) {
                  return arg_2 % 3 == 0;
                };
              case local_4.PATTERN011:
                return function (arg, arg_2) {
                  return (arg + arg_2) % 3 == 0;
                };
              case local_4.PATTERN100:
                return function (arg, arg_2) {
                  return (Math.floor(arg / 2) + Math.floor(arg_2 / 3)) % 2 == 0;
                };
              case local_4.PATTERN101:
                return function (arg, arg_2) {
                  return ((arg * arg_2) % 2) + ((arg * arg_2) % 3) == 0;
                };
              case local_4.PATTERN110:
                return function (arg, arg_2) {
                  return (((arg * arg_2) % 2) + ((arg * arg_2) % 3)) % 2 == 0;
                };
              case local_4.PATTERN111:
                return function (arg, arg_2) {
                  return (((arg * arg_2) % 3) + ((arg + arg_2) % 2)) % 2 == 0;
                };
              default:
                throw `bad maskPattern:${arg}`;
            }
          };
          local_5.getErrorCorrectPolynomial = function (arg) {
            let local = fn([1], 0);
            for (let local = 0; local < arg; local += 1) {
              local = local.multiply(fn([1, local_6.gexp(local)], 0));
            }
            return local;
          };
          local_5.getLengthInBits = function (arg, arg_2) {
            if (arg_2 >= 1 && arg_2 < 10) {
              switch (arg) {
                case local_2.MODE_NUMBER:
                  return 10;
                case local_2.MODE_ALPHA_NUM:
                  return 9;
                case local_2.MODE_8BIT_BYTE:
                  return 8;
                case local_2.MODE_KANJI:
                  return 8;
                default:
                  throw `mode:${arg}`;
              }
            } else if (arg_2 < 27) {
              switch (arg) {
                case local_2.MODE_NUMBER:
                  return 12;
                case local_2.MODE_ALPHA_NUM:
                  return 11;
                case local_2.MODE_8BIT_BYTE:
                  return 16;
                case local_2.MODE_KANJI:
                  return 10;
                default:
                  throw `mode:${arg}`;
              }
            } else if (arg_2 < 41) {
              switch (arg) {
                case local_2.MODE_NUMBER:
                  return 14;
                case local_2.MODE_ALPHA_NUM:
                  return 13;
                case local_2.MODE_8BIT_BYTE:
                  return 16;
                case local_2.MODE_KANJI:
                  return 12;
                default:
                  throw `mode:${arg}`;
              }
            } else {
              throw `type:${arg_2}`;
            }
          };
          local_5.getLostPoint = function (arg) {
            let local = 0;
            for (
              var local_2 = arg.getModuleCount(), local_3 = 0;
              local_3 < local_2;
              local_3 += 1
            ) {
              for (var local_4 = 0; local_4 < local_2; local_4 += 1) {
                let local = 0;
                const local_2 = arg.isDark(local_3, local_4);
                for (let local = -1; local <= 1; local += 1) {
                  if (!(local_3 + local < 0 || local_2 <= local_3 + local)) {
                    for (let local = -1; local <= 1; local += 1) {
                      local_4 + local < 0 ||
                        local_2 <= local_4 + local ||
                        (local == 0 && local == 0) ||
                        (local_2 ==
                          arg.isDark(local_3 + local, local_4 + local) &&
                          (local += 1));
                    }
                  }
                }
                if (local > 5) {
                  local += 3 + local - 5;
                }
              }
            }
            for (var local_3 = 0; local_3 < local_2 - 1; local_3 += 1) {
              for (var local_4 = 0; local_4 < local_2 - 1; local_4 += 1) {
                let local = 0;
                if (arg.isDark(local_3, local_4)) {
                  local += 1;
                }
                if (arg.isDark(local_3 + 1, local_4)) {
                  local += 1;
                }
                if (arg.isDark(local_3, local_4 + 1)) {
                  local += 1;
                }
                if (arg.isDark(local_3 + 1, local_4 + 1)) {
                  local += 1;
                }
                if (local == 0 || local == 4) {
                  local += 3;
                }
              }
            }
            for (var local_3 = 0; local_3 < local_2; local_3 += 1) {
              for (var local_4 = 0; local_4 < local_2 - 6; local_4 += 1) {
                if (
                  arg.isDark(local_3, local_4) &&
                  !arg.isDark(local_3, local_4 + 1) &&
                  arg.isDark(local_3, local_4 + 2) &&
                  arg.isDark(local_3, local_4 + 3) &&
                  arg.isDark(local_3, local_4 + 4) &&
                  !arg.isDark(local_3, local_4 + 5) &&
                  arg.isDark(local_3, local_4 + 6)
                ) {
                  local += 40;
                }
              }
            }
            for (var local_4 = 0; local_4 < local_2; local_4 += 1) {
              for (var local_3 = 0; local_3 < local_2 - 6; local_3 += 1) {
                if (
                  arg.isDark(local_3, local_4) &&
                  !arg.isDark(local_3 + 1, local_4) &&
                  arg.isDark(local_3 + 2, local_4) &&
                  arg.isDark(local_3 + 3, local_4) &&
                  arg.isDark(local_3 + 4, local_4) &&
                  !arg.isDark(local_3 + 5, local_4) &&
                  arg.isDark(local_3 + 6, local_4)
                ) {
                  local += 40;
                }
              }
            }
            let local_5 = 0;
            for (var local_4 = 0; local_4 < local_2; local_4 += 1) {
              for (var local_3 = 0; local_3 < local_2; local_3 += 1) {
                if (arg.isDark(local_3, local_4)) {
                  local_5 += 1;
                }
              }
            }
            const local_6 =
              Math.abs((100 * local_5) / local_2 / local_2 - 50) / 5;
            local += local_6 * 10;
            return local;
          };
          return local_5;
        })();
        const local_6 = (function () {
          const local = new Array(256);
          const local_2 = new Array(256);
          for (var local_3 = 0; local_3 < 8; local_3 += 1) {
            local[local_3] = 1 << local_3;
          }
          for (var local_3 = 8; local_3 < 256; local_3 += 1) {
            local[local_3] =
              local[local_3 - 4] ^
              local[local_3 - 5] ^
              local[local_3 - 6] ^
              local[local_3 - 8];
          }
          for (var local_3 = 0; local_3 < 255; local_3 += 1) {
            local_2[local[local_3]] = local_3;
          }
          const local_4 = {};
          local_4.glog = function (arg) {
            if (arg < 1) {
              throw `glog(${arg})`;
            }
            return local_2[arg];
          };
          local_4.gexp = function (arg) {
            while (arg < 0) {
              arg += 255;
            }
            while (arg >= 256) {
              arg -= 255;
            }
            return local[arg];
          };
          return local_4;
        })();
        function fn(arg, arg_2) {
          if (typeof arg.length === "undefined") {
            throw `${arg.length}/${arg_2}`;
          }
          const local = (function () {
            for (var local = 0; local < arg.length && arg[local] == 0;) {
              local += 1;
            }
            const local_2 = new Array(arg.length - local + arg_2);
            for (let local = 0; local < arg.length - local; local += 1) {
              local_2[local] = arg[local + local];
            }
            return local_2;
          })();
          const local_2 = {};
          local_2.getAt = function (arg) {
            return local[arg];
          };
          local_2.getLength = function () {
            return local.length;
          };
          local_2.multiply = function (arg) {
            const local = new Array(local_2.getLength() + arg.getLength() - 1);
            for (let local = 0; local < local_2.getLength(); local += 1) {
              for (let local = 0; local < arg.getLength(); local += 1) {
                local[local + local] ^= local_6.gexp(
                  local_6.glog(local_2.getAt(local)) +
                    local_6.glog(arg.getAt(local)),
                );
              }
            }
            return fn(local, 0);
          };
          local_2.mod = function (arg) {
            if (local_2.getLength() - arg.getLength() < 0) {
              return local_2;
            }
            const local =
              local_6.glog(local_2.getAt(0)) - local_6.glog(arg.getAt(0));
            const local_2 = new Array(local_2.getLength());
            for (var local_3 = 0; local_3 < local_2.getLength(); local_3 += 1) {
              local_2[local_3] = local_2.getAt(local_3);
            }
            for (var local_3 = 0; local_3 < arg.getLength(); local_3 += 1) {
              local_2[local_3] ^= local_6.gexp(
                local_6.glog(arg.getAt(local_3)) + local,
              );
            }
            return fn(local_2, 0).mod(arg);
          };
          return local_2;
        }
        const local_7 = (function () {
          const local = [
            [1, 26, 19],
            [1, 26, 16],
            [1, 26, 13],
            [1, 26, 9],
            [1, 44, 34],
            [1, 44, 28],
            [1, 44, 22],
            [1, 44, 16],
            [1, 70, 55],
            [1, 70, 44],
            [2, 35, 17],
            [2, 35, 13],
            [1, 100, 80],
            [2, 50, 32],
            [2, 50, 24],
            [4, 25, 9],
            [1, 134, 108],
            [2, 67, 43],
            [2, 33, 15, 2, 34, 16],
            [2, 33, 11, 2, 34, 12],
            [2, 86, 68],
            [4, 43, 27],
            [4, 43, 19],
            [4, 43, 15],
            [2, 98, 78],
            [4, 49, 31],
            [2, 32, 14, 4, 33, 15],
            [4, 39, 13, 1, 40, 14],
            [2, 121, 97],
            [2, 60, 38, 2, 61, 39],
            [4, 40, 18, 2, 41, 19],
            [4, 40, 14, 2, 41, 15],
            [2, 146, 116],
            [3, 58, 36, 2, 59, 37],
            [4, 36, 16, 4, 37, 17],
            [4, 36, 12, 4, 37, 13],
            [2, 86, 68, 2, 87, 69],
            [4, 69, 43, 1, 70, 44],
            [6, 43, 19, 2, 44, 20],
            [6, 43, 15, 2, 44, 16],
            [4, 101, 81],
            [1, 80, 50, 4, 81, 51],
            [4, 50, 22, 4, 51, 23],
            [3, 36, 12, 8, 37, 13],
            [2, 116, 92, 2, 117, 93],
            [6, 58, 36, 2, 59, 37],
            [4, 46, 20, 6, 47, 21],
            [7, 42, 14, 4, 43, 15],
            [4, 133, 107],
            [8, 59, 37, 1, 60, 38],
            [8, 44, 20, 4, 45, 21],
            [12, 33, 11, 4, 34, 12],
            [3, 145, 115, 1, 146, 116],
            [4, 64, 40, 5, 65, 41],
            [11, 36, 16, 5, 37, 17],
            [11, 36, 12, 5, 37, 13],
            [5, 109, 87, 1, 110, 88],
            [5, 65, 41, 5, 66, 42],
            [5, 54, 24, 7, 55, 25],
            [11, 36, 12, 7, 37, 13],
            [5, 122, 98, 1, 123, 99],
            [7, 73, 45, 3, 74, 46],
            [15, 43, 19, 2, 44, 20],
            [3, 45, 15, 13, 46, 16],
            [1, 135, 107, 5, 136, 108],
            [10, 74, 46, 1, 75, 47],
            [1, 50, 22, 15, 51, 23],
            [2, 42, 14, 17, 43, 15],
            [5, 150, 120, 1, 151, 121],
            [9, 69, 43, 4, 70, 44],
            [17, 50, 22, 1, 51, 23],
            [2, 42, 14, 19, 43, 15],
            [3, 141, 113, 4, 142, 114],
            [3, 70, 44, 11, 71, 45],
            [17, 47, 21, 4, 48, 22],
            [9, 39, 13, 16, 40, 14],
            [3, 135, 107, 5, 136, 108],
            [3, 67, 41, 13, 68, 42],
            [15, 54, 24, 5, 55, 25],
            [15, 43, 15, 10, 44, 16],
            [4, 144, 116, 4, 145, 117],
            [17, 68, 42],
            [17, 50, 22, 6, 51, 23],
            [19, 46, 16, 6, 47, 17],
            [2, 139, 111, 7, 140, 112],
            [17, 74, 46],
            [7, 54, 24, 16, 55, 25],
            [34, 37, 13],
            [4, 151, 121, 5, 152, 122],
            [4, 75, 47, 14, 76, 48],
            [11, 54, 24, 14, 55, 25],
            [16, 45, 15, 14, 46, 16],
            [6, 147, 117, 4, 148, 118],
            [6, 73, 45, 14, 74, 46],
            [11, 54, 24, 16, 55, 25],
            [30, 46, 16, 2, 47, 17],
            [8, 132, 106, 4, 133, 107],
            [8, 75, 47, 13, 76, 48],
            [7, 54, 24, 22, 55, 25],
            [22, 45, 15, 13, 46, 16],
            [10, 142, 114, 2, 143, 115],
            [19, 74, 46, 4, 75, 47],
            [28, 50, 22, 6, 51, 23],
            [33, 46, 16, 4, 47, 17],
            [8, 152, 122, 4, 153, 123],
            [22, 73, 45, 3, 74, 46],
            [8, 53, 23, 26, 54, 24],
            [12, 45, 15, 28, 46, 16],
            [3, 147, 117, 10, 148, 118],
            [3, 73, 45, 23, 74, 46],
            [4, 54, 24, 31, 55, 25],
            [11, 45, 15, 31, 46, 16],
            [7, 146, 116, 7, 147, 117],
            [21, 73, 45, 7, 74, 46],
            [1, 53, 23, 37, 54, 24],
            [19, 45, 15, 26, 46, 16],
            [5, 145, 115, 10, 146, 116],
            [19, 75, 47, 10, 76, 48],
            [15, 54, 24, 25, 55, 25],
            [23, 45, 15, 25, 46, 16],
            [13, 145, 115, 3, 146, 116],
            [2, 74, 46, 29, 75, 47],
            [42, 54, 24, 1, 55, 25],
            [23, 45, 15, 28, 46, 16],
            [17, 145, 115],
            [10, 74, 46, 23, 75, 47],
            [10, 54, 24, 35, 55, 25],
            [19, 45, 15, 35, 46, 16],
            [17, 145, 115, 1, 146, 116],
            [14, 74, 46, 21, 75, 47],
            [29, 54, 24, 19, 55, 25],
            [11, 45, 15, 46, 46, 16],
            [13, 145, 115, 6, 146, 116],
            [14, 74, 46, 23, 75, 47],
            [44, 54, 24, 7, 55, 25],
            [59, 46, 16, 1, 47, 17],
            [12, 151, 121, 7, 152, 122],
            [12, 75, 47, 26, 76, 48],
            [39, 54, 24, 14, 55, 25],
            [22, 45, 15, 41, 46, 16],
            [6, 151, 121, 14, 152, 122],
            [6, 75, 47, 34, 76, 48],
            [46, 54, 24, 10, 55, 25],
            [2, 45, 15, 64, 46, 16],
            [17, 152, 122, 4, 153, 123],
            [29, 74, 46, 14, 75, 47],
            [49, 54, 24, 10, 55, 25],
            [24, 45, 15, 46, 46, 16],
            [4, 152, 122, 18, 153, 123],
            [13, 74, 46, 32, 75, 47],
            [48, 54, 24, 14, 55, 25],
            [42, 45, 15, 32, 46, 16],
            [20, 147, 117, 4, 148, 118],
            [40, 75, 47, 7, 76, 48],
            [43, 54, 24, 22, 55, 25],
            [10, 45, 15, 67, 46, 16],
            [19, 148, 118, 6, 149, 119],
            [18, 75, 47, 31, 76, 48],
            [34, 54, 24, 34, 55, 25],
            [20, 45, 15, 61, 46, 16],
          ];
          const local_2 = function (arg, arg_2) {
            const local = {};
            local.totalCount = arg;
            local.dataCount = arg_2;
            return local;
          };
          const local_3 = {};
          const local_4 = function (arg, arg_2) {
            switch (arg_2) {
              case local_3.L:
                return local[(arg - 1) * 4 + 0];
              case local_3.M:
                return local[(arg - 1) * 4 + 1];
              case local_3.Q:
                return local[(arg - 1) * 4 + 2];
              case local_3.H:
                return local[(arg - 1) * 4 + 3];
              default:
                return;
            }
          };
          local_3.getRSBlocks = function (arg, arg_2) {
            const local = local_4(arg, arg_2);
            if (typeof local === "undefined") {
              throw `bad rs block @ typeNumber:${arg}/errorCorrectionLevel:${arg_2}`;
            }
            const local_2 = [];
            for (
              let local = local.length / 3, local_2 = 0;
              local_2 < local;
              local_2 += 1
            ) {
              const local = local[local_2 * 3 + 1];
              const local_2 = local[local_2 * 3 + 2];
              for (
                let local = local[local_2 * 3 + 0], local_2 = 0;
                local_2 < local;
                local_2 += 1
              ) {
                local_2.push(local_2(local, local_2));
              }
            }
            return local_2;
          };
          return local_3;
        })();
        const local_8 = function () {
          const local = [];
          let local_2 = 0;
          const local_3 = {};
          local_3.getBuffer = function () {
            return local;
          };
          local_3.getAt = function (arg) {
            const local = Math.floor(arg / 8);
            return ((local[local] >>> (7 - (arg % 8))) & 1) == 1;
          };
          local_3.put = function (arg, arg_2) {
            for (let local = 0; local < arg_2; local += 1) {
              local_3.putBit(((arg >>> (arg_2 - local - 1)) & 1) == 1);
            }
          };
          local_3.getLengthInBits = function () {
            return local_2;
          };
          local_3.putBit = function (arg) {
            const local = Math.floor(local_2 / 8);
            if (local.length <= local) {
              local.push(0);
            }
            if (arg) {
              local[local] |= 128 >>> (local_2 % 8);
            }
            local_2 += 1;
          };
          return local_3;
        };
        const local_9 = function (arg) {
          const local = local_2.MODE_NUMBER;
          const local_2 = arg;
          const local_3 = {};
          local_3.getMode = function () {
            return local;
          };
          local_3.getLength = function (arg) {
            return local_2.length;
          };
          local_3.write = function (arg) {
            for (
              var local = local_2, local_2 = 0;
              local_2 + 2 < local.length;
            ) {
              arg.put(local_4(local.substring(local_2, local_2 + 3)), 10);
              local_2 += 3;
            }
            local_2 < local.length &&
              (local.length - local_2 == 1
                ? arg.put(local_4(local.substring(local_2, local_2 + 1)), 4)
                : local.length - local_2 == 2 &&
                  arg.put(local_4(local.substring(local_2, local_2 + 2)), 7));
          };
          const local_4 = function (arg) {
            let local = 0;
            for (let local = 0; local < arg.length; local += 1) {
              local = local * 10 + local_5(arg.charAt(local));
            }
            return local;
          };
          var local_5 = function (arg) {
            if (arg >= "0" && arg <= "9") {
              return arg.charCodeAt(0) - 48;
            }
            throw `illegal char :${arg}`;
          };
          return local_3;
        };
        const local_10 = function (arg) {
          const local = local_2.MODE_ALPHA_NUM;
          const local_2 = arg;
          const local_3 = {};
          local_3.getMode = function () {
            return local;
          };
          local_3.getLength = function (arg) {
            return local_2.length;
          };
          local_3.write = function (arg) {
            for (
              var local = local_2, local_2 = 0;
              local_2 + 1 < local.length;
            ) {
              arg.put(
                local_4(local.charAt(local_2)) * 45 +
                  local_4(local.charAt(local_2 + 1)),
                11,
              );
              local_2 += 2;
            }
            if (local_2 < local.length) {
              arg.put(local_4(local.charAt(local_2)), 6);
            }
          };
          const local_4 = function (arg) {
            if (arg >= "0" && arg <= "9") {
              return arg.charCodeAt(0) - 48;
            }
            if (arg >= "A" && arg <= "Z") {
              return arg.charCodeAt(0) - 65 + 10;
            }
            switch (arg) {
              case "./pictures.js":
                return 36;
              case "$":
                return 37;
              case "%":
                return 38;
              case "*":
                return 39;
              case "+":
                return 40;
              case "-":
                return 41;
              case ".":
                return 42;
              case "../site/index.html":
                return 43;
              case ":":
                return 44;
              default:
                throw `illegal char :${arg}`;
            }
          };
          return local_3;
        };
        const local_11 = function (arg) {
          const local = local_2.MODE_8BIT_BYTE;
          const local_2 = local.stringToBytes(arg);
          const local_3 = {};
          local_3.getMode = function () {
            return local;
          };
          local_3.getLength = function (arg) {
            return local_2.length;
          };
          local_3.write = function (arg) {
            for (let local = 0; local < local_2.length; local += 1) {
              arg.put(local_2[local], 8);
            }
          };
          return local_3;
        };
        const local_12 = function (arg) {
          const local = local_2.MODE_KANJI;
          const local_2 = local.stringToBytesFuncs.SJIS;
          if (!local_2) {
            throw "sjis not supported.";
          }
          (function (arg, arg_2) {
            const local = local_2(arg);
            if (local.length != 2 || ((local[0] << 8) | local[1]) != arg_2) {
              throw "sjis not supported.";
            }
          })("友", 38726);
          const local_3 = local_2(arg);
          const local_4 = {};
          local_4.getMode = function () {
            return local;
          };
          local_4.getLength = function (arg) {
            return ~~(local_3.length / 2);
          };
          local_4.write = function (arg) {
            for (
              var local = local_3, local_2 = 0;
              local_2 + 1 < local.length;
            ) {
              let local =
                ((255 & local[local_2]) << 8) | (255 & local[local_2 + 1]);
              if (local >= 33088 && local <= 40956) {
                local -= 33088;
              } else if (local >= 57408 && local <= 60351) {
                local -= 49472;
              } else {
                throw `illegal char at ${local_2 + 1}/${local}`;
              }
              local = ((local >>> 8) & 255) * 192 + (local & 255);
              arg.put(local, 13);
              local_2 += 2;
            }
            if (local_2 < local.length) {
              throw `illegal char at ${local_2 + 1}`;
            }
          };
          return local_4;
        };
        const local_13 = function () {
          const local = [];
          const local_2 = {};
          local_2.writeByte = function (arg) {
            local.push(arg & 255);
          };
          local_2.writeShort = function (arg) {
            local_2.writeByte(arg);
            local_2.writeByte(arg >>> 8);
          };
          local_2.writeBytes = function (arg, arg_2, arg_3) {
            arg_2 = arg_2 || 0;
            arg_3 = arg_3 || arg.length;
            for (let local = 0; local < arg_3; local += 1) {
              local_2.writeByte(arg[local + arg_2]);
            }
          };
          local_2.writeString = function (arg) {
            for (let local = 0; local < arg.length; local += 1) {
              local_2.writeByte(arg.charCodeAt(local));
            }
          };
          local_2.toByteArray = function () {
            return local;
          };
          local_2.toString = function () {
            let local = "";
            local += "[";
            for (let local = 0; local < local.length; local += 1) {
              if (local > 0) {
                local += ",";
              }
              local += local[local];
            }
            local += "]";
            return local;
          };
          return local_2;
        };
        const local_14 = function () {
          let local = 0;
          let local_2 = 0;
          let local_3 = 0;
          let local_4 = "";
          const local_5 = {};
          const local_6 = function (arg) {
            local_4 += String.fromCharCode(local_7(arg & 63));
          };
          var local_7 = function (arg) {
            if (!(arg < 0)) {
              if (arg < 26) {
                return 65 + arg;
              }
              if (arg < 52) {
                return 97 + (arg - 26);
              }
              if (arg < 62) {
                return 48 + (arg - 52);
              }
              if (arg == 62) {
                return 43;
              }
              if (arg == 63) {
                return 47;
              }
            }
            throw `n:${arg}`;
          };
          local_5.writeByte = function (arg) {
            local = (local << 8) | (arg & 255);
            local_2 += 8;
            for (local_3 += 1; local_2 >= 6;) {
              local_6(local >>> (local_2 - 6));
              local_2 -= 6;
            }
          };
          local_5.flush = function () {
            if (local_2 > 0) {
              local_6(local << (6 - local_2));
              local = 0;
              local_2 = 0;
            }
            if (local_3 % 3 != 0) {
              for (
                let local = 3 - (local_3 % 3), local_2 = 0;
                local_2 < local;
                local_2 += 1
              ) {
                local_4 += "=";
              }
            }
          };
          local_5.toString = function () {
            return local_4;
          };
          return local_5;
        };
        const local_15 = function (arg) {
          const local = arg;
          let local_2 = 0;
          let local_3 = 0;
          let local_4 = 0;
          const local_5 = {};
          local_5.read = function () {
            while (local_4 < 8) {
              if (local_2 >= local.length) {
                if (local_4 == 0) {
                  return -1;
                }
                throw `unexpected end of file./${local_4}`;
              }
              const local = local.charAt(local_2);
              local_2 += 1;
              if (local == "=") {
                local_4 = 0;
                return -1;
              }
              if (local.match(/^\s$/)) {
                continue;
              }
              local_3 = (local_3 << 6) | local_6(local.charCodeAt(0));
              local_4 += 6;
            }
            const local = (local_3 >>> (local_4 - 8)) & 255;
            local_4 -= 8;
            return local;
          };
          const local_6 = function (arg) {
            if (arg >= 65 && arg <= 90) {
              return arg - 65;
            }
            if (arg >= 97 && arg <= 122) {
              return arg - 97 + 26;
            }
            if (arg >= 48 && arg <= 57) {
              return arg - 48 + 52;
            }
            if (arg == 43) {
              return 62;
            }
            if (arg == 47) {
              return 63;
            }
            throw `c:${arg}`;
          };
          return local_5;
        };
        const local_16 = function (arg, arg_2) {
          const local = arg;
          const local_2 = arg_2;
          const local_3 = new Array(arg * arg_2);
          const local_4 = {};
          local_4.setPixel = function (arg, arg_2, arg_3) {
            local_3[arg_2 * local + arg] = arg_3;
          };
          local_4.write = function (arg) {
            arg.writeString("GIF87a");
            arg.writeShort(local);
            arg.writeShort(local_2);
            arg.writeByte(128);
            arg.writeByte(0);
            arg.writeByte(0);
            arg.writeByte(0);
            arg.writeByte(0);
            arg.writeByte(0);
            arg.writeByte(255);
            arg.writeByte(255);
            arg.writeByte(255);
            arg.writeString(",");
            arg.writeShort(0);
            arg.writeShort(0);
            arg.writeShort(local);
            arg.writeShort(local_2);
            arg.writeByte(0);
            const local = 2;
            const local_2 = local_6(local);
            arg.writeByte(local);
            for (var local_3 = 0; local_2.length - local_3 > 255;) {
              arg.writeByte(255);
              arg.writeBytes(local_2, local_3, 255);
              local_3 += 255;
            }
            arg.writeByte(local_2.length - local_3);
            arg.writeBytes(local_2, local_3, local_2.length - local_3);
            arg.writeByte(0);
            arg.writeString(";");
          };
          const local_5 = function (arg) {
            const local = arg;
            let local_2 = 0;
            let local_3 = 0;
            const local_4 = {};
            local_4.write = function (arg, arg_2) {
              if (arg >>> arg_2) {
                throw "length over";
              }
              while (local_2 + arg_2 >= 8) {
                local.writeByte(255 & ((arg << local_2) | local_3));
                arg_2 -= 8 - local_2;
                arg >>>= 8 - local_2;
                local_3 = 0;
                local_2 = 0;
              }
              local_3 = (arg << local_2) | local_3;
              local_2 = local_2 + arg_2;
            };
            local_4.flush = function () {
              if (local_2 > 0) {
                local.writeByte(local_3);
              }
            };
            return local_4;
          };
          const local_6 = function (arg) {
            const local = (1 << arg) + 1;
            let local_2 = arg + 1;
            const local_3 = local_7();
            for (
              var local_4 = 1 << arg, local_5 = 0;
              local_5 < local_4;
              local_5 += 1
            ) {
              local_3.add(String.fromCharCode(local_5));
            }
            local_3.add(String.fromCharCode(local_4));
            local_3.add(String.fromCharCode(local));
            const local_6 = local_13();
            const local_7 = local_5(local_6);
            local_7.write(local_4, local_2);
            let local_8 = 0;
            let local_9 = String.fromCharCode(local_3[local_8]);
            for (local_8 += 1; local_8 < local_3.length;) {
              const local = String.fromCharCode(local_3[local_8]);
              local_8 += 1;
              if (local_3.contains(local_9 + local)) {
                local_9 = local_9 + local;
              } else {
                local_7.write(local_3.indexOf(local_9), local_2);
                if (local_3.size() < 4095) {
                  if (local_3.size() == 1 << local_2) {
                    local_2 += 1;
                  }
                  local_3.add(local_9 + local);
                }
                local_9 = local;
              }
            }
            local_7.write(local_3.indexOf(local_9), local_2);
            local_7.write(local, local_2);
            local_7.flush();
            return local_6.toByteArray();
          };
          var local_7 = function () {
            const local = {};
            let local_2 = 0;
            const local_3 = {};
            local_3.add = function (arg) {
              if (local_3.contains(arg)) {
                throw `dup key:${arg}`;
              }
              local[arg] = local_2;
              local_2 += 1;
            };
            local_3.size = function () {
              return local_2;
            };
            local_3.indexOf = function (arg) {
              return local[arg];
            };
            local_3.contains = function (arg) {
              return typeof local[arg] !== "undefined";
            };
            return local_3;
          };
          return local_4;
        };
        const local_17 = function (arg, arg_2, arg_3) {
          const local = local_16(arg, arg_2);
          for (let local = 0; local < arg_2; local += 1) {
            for (let local = 0; local < arg; local += 1) {
              local.setPixel(local, local, arg_3(local, local));
            }
          }
          const local_2 = local_13();
          local.write(local_2);
          const local_3 = local_14();
          for (
            let local = local_2.toByteArray(), local_2 = 0;
            local_2 < local.length;
            local_2 += 1
          ) {
            local_3.writeByte(local[local_2]);
          }
          local_3.flush();
          return `data:image/gif;base64,${local_3}`;
        };
        return local;
      })();
      (function () {
        local.stringToBytesFuncs["UTF-8"] = function (arg) {
          function fn(arg) {
            const local = [];
            for (let local = 0; local < arg.length; local++) {
              let local = arg.charCodeAt(local);
              if (local < 128) {
                local.push(local);
              } else if (local < 2048) {
                local.push(192 | (local >> 6), 128 | (local & 63));
              } else if (local < 55296 || local >= 57344) {
                local.push(
                  224 | (local >> 12),
                  128 | ((local >> 6) & 63),
                  128 | (local & 63),
                );
              } else {
                local++;
                local =
                  65536 +
                  (((local & 1023) << 10) | (arg.charCodeAt(local) & 1023));
                local.push(
                  240 | (local >> 18),
                  128 | ((local >> 12) & 63),
                  128 | ((local >> 6) & 63),
                  128 | (local & 63),
                );
              }
            }
            return local;
          }
          return fn(arg);
        };
      })();
      (function (arg) {
        arg.exports = arg();
      })(function () {
        return local;
      });
    })(local_e3981bba);
  }
  return local_e3981bba.exports;
}
const local_ce9f9c1f = fn_50b7326e();
const local_d95e5548 = fn_92cbbf99(local_ce9f9c1f);
const local_f06debfc = 7;
const local_515ef275 = (arg, arg_2, arg_3) =>
  (arg_2 < local_f06debfc && arg_3 < local_f06debfc) ||
  (arg_2 < local_f06debfc && arg_3 >= arg - local_f06debfc) ||
  (arg_2 >= arg - local_f06debfc && arg_3 < local_f06debfc);
function fn_4859a88f(arg) {
  const local = local_d95e5548(0, "H");
  local.addData(arg);
  local.make();
  const local_2 = local.getModuleCount();
  const local_3 = Math.round(local_2 * 0.24) | 1;
  const local_4 = {
    from: (local_2 - local_3) / 2,
    to: (local_2 + local_3) / 2,
  };
  const local_5 = [];
  for (let local = 0; local < local_2; local++) {
    for (let local = 0; local < local_2; local++) {
      const local =
        local >= local_4.from - 0.5 &&
        local < local_4.to &&
        local >= local_4.from - 0.5 &&
        local < local_4.to;
      if (
        local.isDark(local, local) &&
        !local_515ef275(local_2, local, local) &&
        !local
      ) {
        local_5.push([local, local]);
      }
    }
  }
  return {
    size: local_2,
    finders: [
      [0, 0],
      [0, local_2 - local_f06debfc],
      [local_2 - local_f06debfc, 0],
    ],
    dots: local_5,
    hole: local_4,
  };
}
const local_6524ea34 = {
  width: 36,
  height: 18,
  paths: [
    "M12 3V0h12v3h-4v11h-4V3h-4ZM9 0 3 9V0H0v14h3l6-9v9h3V0H9Z",
    "M34 11h2v7h-3v-4h-9v4h-3v-7c3 0 3-4 3-11h10v11Zm-7-8v8h4V3h-4Z",
  ],
};
function fn_8d094bfa(
  arg,
  arg_2,
  arg_3,
  arg_4,
  arg_5,
  { ink: arg_6, accent: arg_7 },
) {
  const local = arg_5 / arg_2.size;
  arg.fillStyle = arg_6;
  for (const [local, local_2] of arg_2.dots) {
    arg.beginPath();
    arg.arc(
      arg_3 + (local_2 + 0.5) * local,
      arg_4 + (local + 0.5) * local,
      local * 0.42,
      0,
      Math.PI * 2,
    );
    arg.fill();
  }
  for (const [local, local_2] of arg_2.finders) {
    const local = arg_3 + local_2 * local;
    const local_2 = arg_4 + local * local;
    arg.strokeStyle = arg_6;
    arg.lineWidth = local;
    arg.beginPath();
    arg.roundRect(
      local + local / 2,
      local_2 + local / 2,
      local * 6,
      local * 6,
      local * 2,
    );
    arg.stroke();
    arg.fillStyle = arg_7;
    arg.beginPath();
    arg.roundRect(
      local + local * 2,
      local_2 + local * 2,
      local * 3,
      local * 3,
      local,
    );
    arg.fill();
  }
  const local_2 = (arg_2.hole.to - arg_2.hole.from) * local - local * 0.8;
  const local_3 = {
    x: arg_3 + arg_5 / 2,
    y: arg_4 + arg_5 / 2,
  };
  arg.fillStyle = arg_6;
  arg.beginPath();
  arg.roundRect(
    local_3.x - local_2 / 2,
    local_3.y - local_2 / 2,
    local_2,
    local_2,
    local_2 * 0.28,
  );
  arg.fill();
  const local_4 = (local_2 * 0.62) / local_6524ea34.width;
  arg.save();
  arg.translate(
    local_3.x - (local_6524ea34.width * local_4) / 2,
    local_3.y - (local_6524ea34.height * local_4) / 2,
  );
  arg.scale(local_4, local_4);
  arg.fillStyle = "#fff";
  for (const local of local_6524ea34.paths) {
    arg.fill(new Path2D(local), "evenodd");
  }
  arg.restore();
}
const local_16468f59 = {
  width: 1080,
  height: 1920,
};
const local_503491cf = "#140205";
const local_51caf228 = "#b3070c";
const local_0e61e84c = local_16468f59.width / 2;
const local_e1dc09ff = [local_eb2b8d72, imported_4, local_6571dc8f];
const local_d968b24d = {
  x: 65,
  y: 200.16,
  width: 225.26,
  height: 52.84,
};
const local_40cbf36e = {
  x: 330,
  y: 510,
  size: 420,
};
const local_40cbf36e_2 = {
  x: 358,
  y: 1478,
  size: 362,
};
const local_f06debfc_2 = 109;
const local_f06debfc_3 = 31;
const local_d968b24d_2 = {
  size: 100,
  minSize: 64,
  lineHeight: 1.07,
  maxWidth: 900,
};
const local_e3ec6254 = {
  size: 35,
  minSize: 26,
  height: 62,
  padX: 30,
  gap: 22,
  maxRowWidth: 960,
  maxRows: 3,
};
function fn_0afe7f8b(arg, arg_2, arg_3, arg_4, arg_5, arg_6) {
  arg.beginPath();
  arg.roundRect(arg_2, arg_3, arg_4, arg_5, arg_6);
}
function fn_52b6fffd(arg, arg_2, arg_3, arg_4, arg_5, arg_6) {
  if (arg_2) {
    arg.drawImage(arg_2, arg_4, arg_5, arg_6, arg_6);
  }
  const local = arg_6 * 0.075;
  arg.fillStyle = "#fff";
  fn_0afe7f8b(
    arg,
    arg_4 + local,
    arg_5 + local,
    arg_6 - local * 2,
    arg_6 - local * 2,
    arg_6 * 0.04,
  );
  arg.fill();
  const local_2 = arg_6 * 0.13;
  fn_8d094bfa(
    arg,
    fn_4859a88f(arg_3),
    arg_4 + local_2,
    arg_5 + local_2,
    arg_6 - local_2 * 2,
    {
      ink: local_503491cf,
      accent: local_51caf228,
    },
  );
}
function fn_375de0d7(arg, arg_2) {
  arg.fillStyle = local_503491cf;
  arg.fillRect(0, 0, local_16468f59.width, local_16468f59.height);
  if (arg_2) {
    imported_5(arg, arg_2, 0, 0, local_16468f59.width, local_16468f59.height);
  }
}
function fn_b9b69f5f(arg) {
  arg.save();
  arg.fillStyle = "rgb(0 0 0 / 4.5%)";
  arg.fillRect(0, 0, local_16468f59.width, local_16468f59.height);
  arg.globalAlpha = 0.8;
  const local = arg.createLinearGradient(0, 0, 0, 322);
  local.addColorStop(0, "rgb(0 0 0 / 50%)");
  local.addColorStop(1, "rgb(0 0 0 / 0%)");
  arg.fillStyle = local;
  arg.fillRect(0, 0, local_16468f59.width, 322);
  const local_2 = arg.createLinearGradient(0, local_16468f59.height, 0, 1602);
  local_2.addColorStop(0, "rgb(166 30 54)");
  local_2.addColorStop(1, "rgb(166 30 54 / 0%)");
  arg.fillStyle = local_2;
  arg.fillRect(0, 1602, local_16468f59.width, local_16468f59.height - 1602);
  arg.restore();
}
function fn_b06bfb29(arg, arg_2) {
  arg.save();
  if (arg_2) {
    arg.drawImage(
      arg_2,
      local_d968b24d.x,
      local_d968b24d.y,
      local_d968b24d.width,
      local_d968b24d.height,
    );
  }
  arg.fillStyle = "#fff";
  arg.textAlign = "center";
  arg.font = imported_6(400, 70);
  const local = arg.measureText("2026");
  arg.fillText(
    "2026",
    826 + 169 / 2,
    local_d968b24d.y +
      local_d968b24d.height / 2 +
      (local.actualBoundingBoxAscent - local.actualBoundingBoxDescent) / 2,
  );
  arg.font = imported_6(400, 100, "Gaudeamus");
  arg.shadowColor = "rgb(0 0 0 / 45%)";
  arg.shadowBlur = 50;
  imported_7(arg, imported_11("голосуйте за"), local_0e61e84c, 340, 100);
  arg.restore();
}
function fn_f78a87b0(arg, arg_2, arg_3) {
  const { x: local, y: local_2, size: local_3 } = local_40cbf36e;
  arg.save();
  fn_0afe7f8b(arg, local, local_2, local_3, local_3, 42);
  arg.fillStyle = "#310a14";
  arg.fill();
  arg.clip();
  if (arg_2) {
    imported_5(arg, arg_2, local, local_2, local_3, local_3);
  }
  arg.restore();
  if (arg_3) {
    arg.drawImage(arg_3, local + 313.04, local_2 + 23.55, 78.5, 79.5);
  }
}
function fn_1de44ee0(arg, arg_2, arg_3) {
  const local = [];
  for (const local of arg_2.split(/\s+/).filter(Boolean)) {
    const local = `${local.at(-1)} ${local}`;
    if (local.length && arg.measureText(local).width <= arg_3) {
      local[local.length - 1] = local;
    } else {
      local.push(local);
    }
  }
  return local;
}
const local_4b9c7ef0 = (arg, arg_2) => {
  arg.font = imported_6(700, arg_2);
  arg.letterSpacing = `${-arg_2 / 100}px`;
};
function fn_4e0b8982(arg, arg_2) {
  for (
    let local = local_d968b24d_2.size;
    local > local_d968b24d_2.minSize;
    local -= 6
  ) {
    local_4b9c7ef0(arg, local);
    const local = fn_1de44ee0(arg, arg_2, local_d968b24d_2.maxWidth);
    if (
      local.length <= 2 &&
      local.every(
        (arg) => arg.measureText(arg).width <= local_d968b24d_2.maxWidth,
      )
    ) {
      return {
        size: local,
        lines: local,
      };
    }
  }
  local_4b9c7ef0(arg, local_d968b24d_2.minSize);
  const [local = "", ...local_2] = fn_1de44ee0(
    arg,
    arg_2,
    local_d968b24d_2.maxWidth,
  );
  const local_3 = [local, local_2.join("./pictures.js")]
    .filter(Boolean)
    .map((arg) => imported_8(arg, arg, local_d968b24d_2.maxWidth));
  return {
    size: local_d968b24d_2.minSize,
    lines: local_3,
  };
}
function fn_44302f75(arg, arg_2) {
  const local = [];
  let local_2 = 0;
  for (const local of arg_2) {
    const local = imported_8(
      arg,
      local,
      local_e3ec6254.maxRowWidth - local_e3ec6254.padX * 2,
    );
    const local_2 = arg.measureText(local).width + local_e3ec6254.padX * 2;
    if (
      local.length &&
      local_2 + local_e3ec6254.gap + local_2 <= local_e3ec6254.maxRowWidth
    ) {
      local[local.length - 1].push({
        label: local,
        width: local_2,
      });
      local_2 += local_e3ec6254.gap + local_2;
    } else {
      local.push([
        {
          label: local,
          width: local_2,
        },
      ]);
      local_2 = local_2;
    }
  }
  return local;
}
function fn_80125eb4(arg, arg_2) {
  for (
    let local = local_e3ec6254.size;
    local >= local_e3ec6254.minSize;
    local -= 3
  ) {
    arg.font = imported_6(400, local);
    const local = fn_44302f75(arg, arg_2);
    if (local.length <= local_e3ec6254.maxRows) {
      return {
        size: local,
        rows: local,
      };
    }
  }
  const local = [...arg_2];
  const local_2 = () => [...local, `и ещё ${arg_2.length - local.length}`];
  while (
    local.length > 1 &&
    fn_44302f75(arg, local_2()).length > local_e3ec6254.maxRows
  ) {
    local.pop();
  }
  return {
    size: local_e3ec6254.minSize,
    rows: fn_44302f75(arg, local_2()),
  };
}
function fn_c7876be3(arg, { size: arg_2, rows: arg_3 }, arg_4, arg_5) {
  const local = document.createElement("canvas");
  local.width = local_16468f59.width;
  local.height = local_16468f59.height;
  const local_2 = local.getContext("2d");
  local_2.filter = "blur(7.5px)";
  local_2.drawImage(arg.canvas, 0, 0);
  arg.save();
  arg.font = imported_6(400, arg_2);
  arg.textAlign = "center";
  arg.lineWidth = 2;
  arg.strokeStyle = "#d9d9d9";
  arg_3.forEach((arg, arg_2) => {
    const local = arg_4 + arg_2 * (local_e3ec6254.height + arg_5);
    let local_2 =
      local_0e61e84c -
      (arg.reduce((arg, arg_2) => arg + arg_2.width, 0) +
        local_e3ec6254.gap * (arg.length - 1)) /
        2;
    for (const { label: local, width: local_2 } of arg) {
      arg.save();
      fn_0afe7f8b(
        arg,
        local_2,
        local,
        local_2,
        local_e3ec6254.height,
        local_e3ec6254.height / 2,
      );
      arg.clip();
      arg.drawImage(local, 0, 0);
      arg.restore();
      fn_0afe7f8b(
        arg,
        local_2 + 1,
        local + 1,
        local_2 - 2,
        local_e3ec6254.height - 2,
        local_e3ec6254.height / 2,
      );
      arg.stroke();
      arg.fillStyle = "#fff";
      imported_7(
        arg,
        local,
        local_2 + local_2 / 2,
        local,
        local_e3ec6254.height,
      );
      local_2 += local_2 + local_e3ec6254.gap;
    }
  });
  arg.restore();
}
function fn_6a5783e3(arg, { size: arg_2, lines: arg_3 }, arg_4) {
  arg.save();
  local_4b9c7ef0(arg, arg_2);
  arg.fillStyle = "#fff";
  arg.textAlign = "center";
  const local = arg_2 * local_d968b24d_2.lineHeight;
  arg_3.forEach((arg, arg_2) =>
    imported_7(arg, arg, local_0e61e84c, arg_4 + arg_2 * local, local),
  );
  arg.restore();
}
function fn_48fe7967(arg, arg_2, arg_3) {
  arg.save();
  const local = fn_4e0b8982(arg, arg_2);
  arg.restore();
  const local_2 = fn_80125eb4(arg, arg_3);
  const local_3 = local.lines.length * local.size * local_d968b24d_2.lineHeight;
  const local_4 = (arg, arg_2) =>
    local_3 +
    (local_2.rows.length
      ? arg + local_2.rows.length * (local_e3ec6254.height + arg_2) - arg_2
      : 0);
  const local_5 = {
    top: local_40cbf36e.y + local_40cbf36e.size,
    bottom: local_40cbf36e_2.y,
  };
  const local_6 = local_4(63, 38) <= local_5.bottom - local_5.top - 48;
  const [local_7, local_8] = local_6 ? [63, 38] : [40, 22];
  const local_9 = Math.max(
    0,
    local_5.bottom - local_5.top - local_4(local_7, local_8),
  );
  const local_10 =
    local_5.top +
    (local_9 <= local_f06debfc_2
      ? local_9 * (local_f06debfc_3 / local_f06debfc_2)
      : local_f06debfc_3 + (local_9 - local_f06debfc_2) / 2);
  fn_6a5783e3(arg, local, local_10);
  fn_c7876be3(arg, local_2, local_10 + local_3 + local_7, local_8);
}
function fn_e22e11e2(arg, arg_2) {
  const { x: local, y: local_2, size: local_3 } = local_40cbf36e_2;
  arg.save();
  arg.shadowColor = "rgb(255 0 0 / 75%)";
  arg.shadowBlur = 109.7;
  arg.shadowOffsetY = 4.39;
  arg.fillStyle = "#fff";
  fn_0afe7f8b(arg, local, local_2, local_3, local_3, 29.47);
  arg.fill();
  arg.restore();
  const local_4 = 24;
  fn_8d094bfa(
    arg,
    fn_4859a88f(arg_2),
    local + local_4,
    local_2 + local_4,
    local_3 - local_4 * 2,
    {
      ink: local_503491cf,
      accent: local_51caf228,
    },
  );
}
const local_efae1c23 = (arg) => {
  let local = 0;
  for (const local of arg) {
    local = (local * 31 + local.charCodeAt(0)) >>> 0;
  }
  return local_e1dc09ff[local % local_e1dc09ff.length];
};
const local_06bfdb1d = (arg) => {
  const local = imported_9(arg, local_40cbf36e.size * 2);
  if (
    local !== arg ||
    !/^https?:\/\//.test(arg) ||
    new URL(arg).host === location.host
  ) {
    return local;
  }
  return `https://wsrv.nl/?url=${encodeURIComponent(arg.replace(/^https?:\/\//, ""))}&w=${local_40cbf36e.size * 2}&h=${local_40cbf36e.size * 2}&fit=cover&output=webp`;
};
export async function fn_90e7f17c({
  channel: arg,
  nominations: arg_2,
  url: arg_3,
}) {
  const local = document.createElement("canvas");
  local.width = local_16468f59.width;
  local.height = local_16468f59.height;
  const local_2 = local.getContext("2d");
  const [local_3, local_4, local_5, local_6] = await Promise.all([
    imported(local_efae1c23(arg.id)),
    imported(imported_10),
    imported(local_4ee65cb0),
    imported(local_06bfdb1d(arg.avatar)),
    imported_3(),
  ]);
  fn_375de0d7(local_2, local_3);
  fn_b9b69f5f(local_2);
  fn_b06bfb29(local_2, local_4);
  fn_f78a87b0(local_2, local_6, local_5);
  fn_48fe7967(local_2, arg.title, arg_2);
  fn_e22e11e2(local_2, arg_3);
  return imported_2(local);
}
export async function fn_72e3562f(arg) {
  const local = document.createElement("canvas");
  local.width = 1024;
  local.height = 1024;
  const local_2 = local.getContext("2d");
  fn_52b6fffd(local_2, await imported(local_5f888230), arg, 0, 0, 1024);
  return imported_2(local);
}
