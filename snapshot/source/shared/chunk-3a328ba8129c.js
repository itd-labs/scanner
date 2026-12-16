import {
  symbol_031 as imported,
  symbol_002 as imported_2,
  symbol_035 as imported_3,
  q as imported_4,
  b as imported_5,
  symbol_020 as imported_6,
} from "./anniversary-app.js";
const local_7b83b1b1 = "yr26_CoYb0PT9";
const local_a724b7f1 = "yr26_7-V4CDos";
const local_16623a1e = "yr26_CqW0GcBP";
const local_417f0633 = "yr26_n8FHmbv2";
const local_bda41ac5 = "yr26_7kXRaOOF";
const local_7976a28f = "yr26_GJInxxv-";
const local_5f295fc9 = "yr26_H2pbBQ8D";
const local_613d9cd2 = "yr26_QGvh5oHb";
const local_aba126a4 = "yr26_ZL6NN2Jv";
const local_1ddc0bae = "yr26_mqM3H1qr";
const local_d0867ba3 = "yr26_LjtlVkgl";
const local_8841e27e = "yr26_n8PC0Bxf";
const local_0c8c5494 = "yr26_GrME09bl";
const local_e4832c41 = "yr26_ih158KNa";
const local_8f0aac87 = "yr26_ct4Pv7CW";
const local_6a8241d1 = "yr26_A-SRzgFy";
const local_e0d1c5e8 = "yr26_ohVMKnaF";
const local_6db71741 = "yr26_3dv-O7P8";
const local_c82ccfdd = "yr26_AjQE-5-Y";
const local_9dd48863 = "yr26_RtHn-pzj";
const local_51fb090f = "yr26_JmT4WBj2";
const local_46e998d7 = "yr26_ENV50i0I";
const local_1ed2e228 = "yr26_-tjdbLPU";
const local_3d19b381 = "yr26_CPE71dLs";
const local_5d55bc8c = {
  poll: local_7b83b1b1,
  disabled: local_a724b7f1,
  header: local_16623a1e,
  title: local_417f0633,
  meta: local_bda41ac5,
  voteCount: local_7976a28f,
  options: local_5f295fc9,
  option: local_613d9cd2,
  votingOption: local_aba126a4,
  preselected: local_1ddc0bae,
  optionContent: local_d0867ba3,
  voted: local_8841e27e,
  optionProgressWrapper: local_0c8c5494,
  optionProgress: local_e4832c41,
  optionContentInverted: local_8f0aac87,
  optionText: local_6a8241d1,
  optionPercent: local_e0d1c5e8,
  optionProgressSimple: local_6db71741,
  checkmark: local_c82ccfdd,
  checkbox: local_9dd48863,
  checkboxChecked: local_51fb090f,
  submitBtn: local_46e998d7,
  footer: local_1ed2e228,
  revoteBtn: local_3d19b381,
};
export function fn_5fa8e087({
  title: arg,
  options: arg_2,
  totalVotes: arg_3,
  voted: arg_4 = false,
  selectedOptionId: arg_5 = null,
  selectedOptionIds: arg_6 = [],
  multipleChoice: arg_7 = false,
  onVote: arg_8,
  onVoteMultiple: arg_9,
  className: arg_10,
  disabled: arg_11 = false,
}) {
  const [local, local_2] = imported(arg_4);
  const [local_3, local_4] = imported(() => {
    if (arg_6.length > 0) {
      return new Set(arg_6);
    }
    if (arg_5) {
      return new Set([arg_5]);
    }
    return new Set();
  });
  const [local_5, local_6] = imported(arg_3);
  const [local_7, local_8] = imported(arg_2);
  const [local_9, local_10] = imported(arg_4);
  const [local_11, local_12] = imported(false);
  const [local_13, local_14] = imported(new Map());
  const local_15 = imported_2(new Map());
  const local_16 = arg_2.map((arg) => `${arg.id}:${arg.votes}`).join(",");
  imported_3(() => {
    local_8(arg_2);
    local_6(arg_3);
    local_2(arg_4);
    if (arg_6.length > 0) {
      local_4(new Set(arg_6));
    } else {
      local_4(arg_5 ? new Set([arg_5]) : new Set());
    }
    if (arg_4 && !local_11) {
      local_10(true);
    }
  }, [local_16, arg_3, arg_4, arg_5, arg_6.join(",")]);
  imported_3(() => {
    if (arg_4 && local_15.current.size > 0) {
      const local = new Map();
      local_15.current.forEach((arg, arg_2) => {
        local.set(arg_2, arg.offsetWidth);
      });
      local_14(local);
    }
  }, [arg_4]);
  const local_17 = local && !local_11;
  const local_18 = imported_4(
    (arg) => {
      if (arg_11 || local_17) {
        return;
      }
      if (arg_7) {
        local_4((arg) => {
          const local = new Set(arg);
          if (local.has(arg)) {
            local.delete(arg);
          } else {
            local.add(arg);
          }
          return local;
        });
        return;
      }
      const local = local_3.size > 0 ? Array.from(local_3)[0] : null;
      local_8((arg) =>
        arg.map((arg) => {
          if (arg.id === arg) {
            return {
              ...arg,
              votes: arg.votes + 1,
            };
          }
          if (arg.id === local) {
            return {
              ...arg,
              votes: Math.max(0, arg.votes - 1),
            };
          }
          return arg;
        }),
      );
      if (!local) {
        local_6((arg) => arg + 1);
      }
      local_4(new Set([arg]));
      local_2(true);
      local_12(false);
      const local_2 = arg_8?.(arg);
      if (local_2 && typeof local_2.then === "function") {
        local_2.then((arg) => {
          if (arg) {
            local_20(arg);
          }
        });
      }
      local_21();
    },
    [arg_11, local_17, arg_7, local_3, local, arg_8],
  );
  const local_19 = imported_4(() => {
    if (local_3.size === 0) {
      return;
    }
    const local = Array.from(local_3);
    local_8((arg) =>
      arg.map((arg) => {
        if (local.includes(arg.id)) {
          return {
            ...arg,
            votes: arg.votes + 1,
          };
        }
        return arg;
      }),
    );
    if (!local) {
      local_6((arg) => arg + 1);
    }
    local_2(true);
    local_12(false);
    const local_2 = arg_9?.(local);
    if (local_2 && typeof local_2.then === "function") {
      local_2.then((arg) => {
        if (arg) {
          local_20(arg);
        }
      });
    }
    local_21();
  }, [local_3, local, arg_9]);
  const local_20 = (arg) => {
    const local = (arg.options ?? []).map((arg) => ({
      id: arg.id,
      text: arg.text,
      votes: arg.votesCount ?? arg.voteCount ?? arg.votes ?? 0,
    }));
    local_8(local);
    local_6(arg.totalVotes ?? 0);
    if (arg.votedOptionIds && arg.votedOptionIds.length > 0) {
      local_4(new Set(arg.votedOptionIds));
    }
  };
  const local_21 = () => {
    requestAnimationFrame(() => {
      const local = new Map();
      local_15.current.forEach((arg, arg_2) => {
        local.set(arg_2, arg.offsetWidth);
      });
      local_14(local);
      requestAnimationFrame(() => {
        local_10(true);
      });
    });
  };
  const local_22 = () => {
    local_12(true);
    local_10(false);
  };
  const local_23 = () => {
    local_12(false);
    local_10(true);
  };
  const local_24 = (arg) => {
    if (local_5 === 0) {
      return 0;
    }
    return Math.round((arg / local_5) * 100);
  };
  const local_25 = (arg) => {
    if (arg === 1) {
      return "1 голос";
    }
    if (arg >= 2 && arg <= 4) {
      return `${arg} голоса`;
    }
    return `${arg} голосов`;
  };
  const local_26 = (arg) => {
    arg.stopPropagation();
  };
  return imported_5("div", {
    className: `${local_5d55bc8c.poll} ${arg_11 ? local_5d55bc8c.disabled : ""} ${arg_10 || ""}`,
    onClick: local_26,
    children: [
      imported_5("div", {
        className: local_5d55bc8c.header,
        children: [
          imported_5("span", {
            className: local_5d55bc8c.title,
            children: arg,
          }),
          local &&
            imported_5("div", {
              className: local_5d55bc8c.meta,
              children: imported_5("span", {
                className: local_5d55bc8c.voteCount,
                children: local_25(local_5),
              }),
            }),
        ],
      }),
      imported_5("div", {
        className: local_5d55bc8c.options,
        children: local_7.map((arg) => {
          const local = local_24(arg.votes);
          const local_2 = local_3.has(arg.id);
          const local_3 = local_9 ? `${local}%` : "0%";
          const local_4 =
            local_13.get(arg.id) ||
            local_15.current.get(arg.id)?.offsetWidth ||
            0;
          if (local_17) {
            return imported_5(
              "div",
              {
                ref: (arg) => {
                  if (arg) {
                    local_15.current.set(arg.id, arg);
                  }
                },
                className: `${local_5d55bc8c.option} ${local_5d55bc8c.voted} ${local_2 ? local_5d55bc8c.selected : ""}`,
                children: [
                  imported_5("div", {
                    className: local_5d55bc8c.optionContent,
                    children: [
                      imported_5("span", {
                        className: local_5d55bc8c.optionText,
                        children: [
                          local_2 &&
                            imported_5("span", {
                              className: local_5d55bc8c.checkmark,
                              children: "✓ ",
                            }),
                          arg.text,
                        ],
                      }),
                      imported_5("span", {
                        className: local_5d55bc8c.optionPercent,
                        children: [local, "%"],
                      }),
                    ],
                  }),
                  local_2 &&
                    imported_5("div", {
                      className: local_5d55bc8c.optionProgressWrapper,
                      style: {
                        width: local_3,
                      },
                      children: [
                        imported_5("div", {
                          className: local_5d55bc8c.optionProgress,
                        }),
                        imported_5("div", {
                          className: local_5d55bc8c.optionContentInverted,
                          style: {
                            width: `${local_4}px`,
                          },
                          children: [
                            imported_5("span", {
                              className: local_5d55bc8c.optionText,
                              children: [
                                imported_5("span", {
                                  className: local_5d55bc8c.checkmark,
                                  children: "✓ ",
                                }),
                                arg.text,
                              ],
                            }),
                            imported_5("span", {
                              className: local_5d55bc8c.optionPercent,
                              children: [local, "%"],
                            }),
                          ],
                        }),
                      ],
                    }),
                  !local_2 &&
                    imported_5("div", {
                      className: local_5d55bc8c.optionProgressSimple,
                      style: {
                        width: local_3,
                      },
                    }),
                ],
              },
              arg.id,
            );
          }
          return imported_5(
            "div",
            {
              ref: (arg) => {
                if (arg) {
                  local_15.current.set(arg.id, arg);
                }
              },
              className: `${local_5d55bc8c.option} ${local_5d55bc8c.votingOption} ${local_2 ? local_5d55bc8c.preselected : ""}`,
              onClick: () => local_18(arg.id),
              children: imported_5("div", {
                className: local_5d55bc8c.optionContent,
                children: [
                  arg_7 &&
                    imported_5("span", {
                      className: `${local_5d55bc8c.checkbox} ${local_2 ? local_5d55bc8c.checkboxChecked : ""}`,
                      children: local_2 && "✓",
                    }),
                  imported_5("span", {
                    className: local_5d55bc8c.optionText,
                    children: arg.text,
                  }),
                ],
              }),
            },
            arg.id,
          );
        }),
      }),
      arg_7 &&
        !local &&
        local_3.size > 0 &&
        !local_11 &&
        imported_5("button", {
          className: local_5d55bc8c.submitBtn,
          onClick: local_19,
          type: "button",
          children: "Проголосовать",
        }),
      local &&
        imported_5("div", {
          className: local_5d55bc8c.footer,
          children: local_11
            ? imported_5(imported_6, {
                children: [
                  arg_7 &&
                    local_3.size > 0 &&
                    imported_5("button", {
                      className: local_5d55bc8c.submitBtn,
                      onClick: local_19,
                      type: "button",
                      children: "Проголосовать",
                    }),
                  imported_5("button", {
                    className: local_5d55bc8c.revoteBtn,
                    onClick: local_23,
                    type: "button",
                    children: "Отмена",
                  }),
                ],
              })
            : imported_5("button", {
                className: local_5d55bc8c.revoteBtn,
                onClick: local_22,
                type: "button",
                children: "Изменить голос",
              }),
        }),
    ],
  });
}
export { fn_5fa8e087 as default };
