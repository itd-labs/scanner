import {
  b as imported,
  symbol_029 as imported_2,
  symbol_031 as imported_3,
  symbol_036 as imported_4,
} from "./anniversary-app.js";
import {
  symbol_001 as imported_5,
  symbol_004 as imported_6,
} from "./posts-api.js";
import { P as imported_7 } from "./chunk-af1bc92cbcdd.js";
import { symbol_002 as imported_8 } from "./contracts.js";
const local_6b455d5b = ({ size: arg = 48 }) =>
  imported("svg", {
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    children: [
      imported("path", {
        d: "M22 11.08V12a10 10 0 1 1-5.93-9.14",
      }),
      imported("polyline", {
        points: "22 4 12 14.01 9 11.01",
      }),
    ],
  });
const local_d1ae2605 = {
  TARGET_NOT_FOUND: "REPORT_TARGET_NOT_FOUND",
  CANNOT_REPORT_OWN_CONTENT: "REPORT_CANNOT_REPORT_OWN_CONTENT",
  ALREADY_REPORTED: "REPORT_ALREADY_REPORTED",
  DESCRIPTION_TOO_LONG: "REPORT_DESCRIPTION_TOO_LONG",
};
const local_085f83db = {
  async createReport(arg) {
    const local = await imported_2.post(imported_8.reports.create, arg);
    return local?.data ?? local;
  },
};
const local_5e32da84 = "yr26_YfE4vOzS";
const local_d743977a = "yr26_g-4G9Zfk";
const local_1da07e5a = "yr26_3xJ-na1f";
const local_da0b777f = "yr26_lr1S1rHX";
const local_f9aca2d0 = "yr26_Jplzq3Tx";
const local_7749111a = "yr26_LJayDxpB";
const local_45926ade = "yr26_34vXl1bo";
const local_c0d64687 = "yr26_v0u3RMMS";
const local_9da21fcf = "yr26_iN-V8-UM";
const local_ff88990e = "yr26_CnF4LleO";
const local_0fe77bae = "yr26_bCAVtqv1";
const local_44ec91a7 = "yr26_d9wbzL-w";
const local_3d8c92ff = "yr26_K-adjpOc";
const local_425c756f = "yr26_eiroaaRC";
const local_d71cd58f = {
  modalReport: local_5e32da84,
  content: local_d743977a,
  successIcon: local_1da07e5a,
  title: local_da0b777f,
  subtitle: local_f9aca2d0,
  options: local_7749111a,
  chip: local_45926ade,
  radio: local_c0d64687,
  chipActive: local_9da21fcf,
  radioDot: local_ff88990e,
  detailsSection: local_0fe77bae,
  textarea: local_44ec91a7,
  error: local_3d8c92ff,
  actions: local_425c756f,
};
const local_4e80675c = {
  spam: "spam",
  violence: "violence",
  hate: "harassment",
  adult: "nudity",
  misinfo: "misinformation",
  other: "other",
};
const local_ecb71779 = [
  {
    id: "spam",
    label: "Спам или нежелательный контент",
  },
  {
    id: "violence",
    label: "Насилие или опасные действия",
  },
  {
    id: "hate",
    label: "Ненависть или травля",
  },
  {
    id: "adult",
    label: "Контент для взрослых (18+)",
  },
  {
    id: "misinfo",
    label: "Дезинформация или обман",
  },
  {
    id: "other",
    label: "Другое",
  },
];
export function fn_361270a4({
  targetType: arg,
  targetId: arg_2,
  onClose: arg_3,
  onSubmit: arg_4,
}) {
  const [local, local_2] = imported_3(null);
  const [local_3, local_4] = imported_3("");
  const [local_5, local_6] = imported_3(false);
  const [local_7, local_8] = imported_3(null);
  const [local_9, local_10] = imported_3(false);
  const local_11 = async () => {
    if (local) {
      local_6(true);
      local_8(null);
      try {
        if (arg_4) {
          await arg_4(local, local_3);
        } else {
          await local_085f83db.createReport({
            targetType: arg,
            targetId: arg_2,
            reason: local_4e80675c[local],
            description: local_3 || undefined,
          });
        }
        local_10(true);
      } catch (error) {
        console.error("Failed to submit report:", error);
        if (imported_4(error)) {
          switch (error.code) {
            case local_d1ae2605.CANNOT_REPORT_OWN_CONTENT:
              local_8("Вы не можете пожаловаться на свой контент");
              break;
            case local_d1ae2605.ALREADY_REPORTED:
              local_8("Вы уже отправляли жалобу на этот контент");
              break;
            case local_d1ae2605.TARGET_NOT_FOUND:
              local_8("Контент не найден");
              break;
            case local_d1ae2605.DESCRIPTION_TOO_LONG:
              local_8("Описание слишком длинное (макс. 1000 символов)");
              break;
            default:
              local_8("Произошла ошибка при отправке жалобы");
          }
        } else {
          local_8("Произошла ошибка при отправке жалобы");
        }
      } finally {
        local_6(false);
      }
    }
  };
  if (local_9) {
    return imported(imported_6, {
      onClose: arg_3,
      showHeader: false,
      frameless: false,
      className: local_d71cd58f.modalReport,
      children: imported("div", {
        className: local_d71cd58f.content,
        children: [
          imported("div", {
            className: local_d71cd58f.successIcon,
            children: imported(local_6b455d5b, {
              size: 48,
            }),
          }),
          imported("h2", {
            className: local_d71cd58f.title,
            children: "Спасибо за жалобу!",
          }),
          imported("p", {
            className: local_d71cd58f.subtitle,
            children:
              "Мы рассмотрим вашу жалобу и примем необходимые меры. Вы помогаете сделать сообщество лучше.",
          }),
          imported("div", {
            className: local_d71cd58f.actions,
            children: imported(imported_5, {
              variant: "primary",
              onClick: (arg) => {
                arg.stopPropagation();
                arg_3();
              },
              children: "Понятно",
            }),
          }),
        ],
      }),
    });
  }
  return imported(imported_6, {
    onClose: arg_3,
    showHeader: false,
    frameless: false,
    className: local_d71cd58f.modalReport,
    children: imported("div", {
      className: local_d71cd58f.content,
      children: [
        imported("h2", {
          className: local_d71cd58f.title,
          children: "Пожаловаться",
        }),
        imported("p", {
          className: local_d71cd58f.subtitle,
          children: "Выберите причину жалобы",
        }),
        imported("div", {
          className: local_d71cd58f.options,
          children: local_ecb71779.map((arg) =>
            imported(
              "button",
              {
                type: "button",
                className: `${local_d71cd58f.chip} ${local === arg.id ? local_d71cd58f.chipActive : ""}`,
                onClick: () => local_2(arg.id),
                children: [
                  imported("span", {
                    className: local_d71cd58f.radio,
                    children:
                      local === arg.id &&
                      imported("span", {
                        className: local_d71cd58f.radioDot,
                      }),
                  }),
                  arg.label,
                ],
              },
              arg.id,
            ),
          ),
        }),
        imported("div", {
          className: local_d71cd58f.detailsSection,
          children: imported("textarea", {
            className: local_d71cd58f.textarea,
            placeholder: "Опишите подробнее (необязательно)...",
            value: local_3,
            onInput: (arg) => local_4(arg.target.value),
            rows: 3,
            maxLength: 1000,
          }),
        }),
        imported(imported_7, {}),
        local_7 &&
          imported("div", {
            className: local_d71cd58f.error,
            children: local_7,
          }),
        imported("div", {
          className: local_d71cd58f.actions,
          children: [
            imported(imported_5, {
              variant: "secondary",
              onClick: (arg) => {
                arg.stopPropagation();
                arg_3();
              },
              disabled: local_5,
              children: "Отмена",
            }),
            imported(imported_5, {
              variant: "primary",
              onClick: (arg) => {
                arg.stopPropagation();
                local_11();
              },
              disabled: !local || local_5,
              children: local_5 ? "Отправка..." : "Отправить",
            }),
          ],
        }),
      ],
    }),
  });
}
export { fn_361270a4 as default };
