import {
  itdChatRuntime as imported,
  symbol_293 as imported_2,
  symbol_220 as imported_3,
  symbol_002 as imported_4,
  symbol_036 as imported_5,
  symbol_109 as imported_6,
  symbol_280 as imported_7,
  symbol_101 as imported_8,
  symbol_103 as imported_9,
  symbol_100 as imported_10,
  symbol_041 as imported_11,
  symbol_211 as imported_12,
  symbol_113 as imported_13,
  symbol_289 as imported_14,
  symbol_212 as imported_15,
  symbol_213 as imported_16,
  symbol_088 as imported_17,
  symbol_085 as imported_18,
  symbol_214 as imported_19,
  symbol_073 as imported_20,
  symbol_215 as imported_21,
  symbol_020 as imported_22,
  symbol_216 as imported_23,
  symbol_001 as imported_24,
  symbol_217 as imported_25,
  symbol_045 as imported_26,
  symbol_218 as imported_27,
  symbol_219 as imported_28,
  symbol_167 as imported_29,
  symbol_168 as imported_30,
  symbol_209 as imported_31,
  symbol_169 as imported_32,
  symbol_170 as imported_33,
  symbol_171 as imported_34,
  symbol_172 as imported_35,
  symbol_173 as imported_36,
  symbol_174 as imported_37,
  symbol_084 as imported_38,
  symbol_175 as imported_39,
  symbol_061 as imported_40,
  symbol_104 as imported_41,
  symbol_090 as imported_42,
  symbol_003 as imported_43,
  symbol_095 as imported_44,
  symbol_176 as imported_45,
  symbol_177 as imported_46,
  symbol_178 as imported_47,
  symbol_179 as imported_48,
  symbol_071 as imported_49,
  symbol_180 as imported_50,
  symbol_181 as imported_51,
  symbol_092 as imported_52,
  symbol_182 as imported_53,
  symbol_183 as imported_54,
  symbol_012 as imported_55,
  symbol_184 as imported_56,
  symbol_185 as imported_57,
  symbol_186 as imported_58,
  symbol_187 as imported_59,
  symbol_188 as imported_60,
  symbol_189 as imported_61,
  symbol_190 as imported_62,
  symbol_191 as imported_63,
  symbol_098 as imported_64,
  symbol_192 as imported_65,
  symbol_193 as imported_66,
  symbol_131 as imported_67,
  symbol_156 as imported_68,
  symbol_047 as imported_69,
  symbol_221 as imported_70,
  symbol_222 as imported_71,
  symbol_223 as imported_72,
  symbol_224 as imported_73,
  symbol_225 as imported_74,
  symbol_096 as imported_75,
  symbol_040 as imported_76,
  symbol_226 as imported_77,
  symbol_227 as imported_78,
  symbol_228 as imported_79,
  symbol_158 as imported_80,
  symbol_229 as imported_81,
  symbol_230 as imported_82,
  symbol_253 as imported_83,
  symbol_134 as imported_84,
  symbol_133 as imported_85,
  symbol_136 as imported_86,
  symbol_254 as imported_87,
  symbol_255 as imported_88,
  symbol_256 as imported_89,
  symbol_257 as imported_90,
  symbol_258 as imported_91,
  symbol_259 as imported_92,
  symbol_260 as imported_93,
  symbol_261 as imported_94,
  symbol_262 as imported_95,
  symbol_263 as imported_96,
  symbol_264 as imported_97,
  symbol_265 as imported_98,
  symbol_112 as imported_99,
  symbol_266 as imported_100,
  symbol_051 as imported_101,
  symbol_267 as imported_102,
  symbol_268 as imported_103,
  symbol_269 as imported_104,
  symbol_270 as imported_105,
  dt as imported_106,
  symbol_271 as imported_107,
  symbol_272 as imported_108,
  symbol_273 as imported_109,
  symbol_274 as imported_110,
  symbol_102 as imported_111,
  symbol_275 as imported_112,
  symbol_276 as imported_113,
  symbol_231 as imported_114,
  symbol_232 as imported_115,
  symbol_233 as imported_116,
  symbol_234 as imported_117,
  symbol_064 as imported_118,
  symbol_083 as imported_119,
  symbol_235 as imported_120,
  b7 as imported_121,
  symbol_236 as imported_122,
  symbol_237 as imported_123,
  symbol_238 as imported_124,
  symbol_118 as imported_125,
  symbol_239 as imported_126,
  symbol_116 as imported_127,
  symbol_240 as imported_128,
  symbol_241 as imported_129,
  symbol_242 as imported_130,
  symbol_243 as imported_131,
  symbol_244 as imported_132,
  symbol_245 as imported_133,
  symbol_091 as imported_134,
  symbol_022 as imported_135,
  symbol_145 as imported_136,
  symbol_246 as imported_137,
  symbol_247 as imported_138,
  symbol_248 as imported_139,
  symbol_249 as imported_140,
  symbol_250 as imported_141,
  symbol_251 as imported_142,
  symbol_194 as imported_143,
} from "./acd6c615252e26f5ceb.js";
const local_631681fc = ((arg) => {
  var local = (() => {
    var local = Object.defineProperty;
    var local_2 = Object.getOwnPropertyDescriptor;
    var local_3 = Object.getOwnPropertyNames;
    var local_4 = Object.prototype.hasOwnProperty;
    var local_5 = (arg, arg_2) => {
      for (var local in arg_2) {
        local(arg, local, {
          get: arg_2[local],
          enumerable: true,
        });
      }
    };
    var local_6 = (arg, arg_2, arg_3, arg_4) => {
      if ((arg_2 && typeof arg_2 === "object") || typeof arg_2 === "function") {
        for (let local of local_3(arg_2)) {
          if (!local_4.call(arg, local) && local !== arg_3) {
            local(arg, local, {
              get: () => arg_2[local],
              enumerable: !(arg_4 = local_2(arg_2, local)) || arg_4.enumerable,
            });
          }
        }
      }
      return arg;
    };
    var local_7 = (arg) =>
      local_6(
        local({}, "__esModule", {
          value: true,
        }),
        arg,
      );
    var local_8 = {};
    local_5(local_8, {
      MessageSticker: () => fn_20,
      StickerPackHost: () => fn_18,
      StickerPicker: () => fn_17,
      getSticker: () => local_26,
      hideStickers: () => fn_11,
      refreshStickerStatus: () => fn_12,
      rememberCatalogStickers: () => fn_4,
      stickerCountLabel: () => fn_3,
      stickerFallbackText: () => local_29,
      stickerFromEntities: () => fn_6,
      stickerMessage: () => fn_5,
      stickerUrl: () => local_27,
      useCanOpenStickerPack: () => fn_19,
      useStickerAvailability: () => fn_13,
      useStickersEnabled: () => local_36,
    });
    var local_9 = arg.useId;
    var local_10 = arg.useContext;
    var local_11 = arg.useState;
    var local_12 = arg.useRef;
    var local_13 = arg.useEffect;
    var local_14 = arg.useLayoutEffect;
    var local_15 = arg.jsx;
    var local_16 = arg.jsxs;
    var local_17 = arg.Fragment;
    var local_18 = ({ size: arg = 24 }) =>
      local_16("svg", {
        width: arg,
        height: arg,
        viewBox: "0 0 24 24",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        children: [
          local_15("path", {
            d: "M18 6L6 18",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round",
          }),
          local_15("path", {
            d: "M6 6L18 18",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round",
          }),
        ],
      });
    var local_19 = ({ size: arg = 24 }) =>
      local_15("svg", {
        width: arg,
        height: arg,
        viewBox: "0 0 24 24",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        children: local_15("path", {
          d: "M15 18L9 12L15 6",
          stroke: "currentColor",
          strokeWidth: "2",
          strokeLinecap: "round",
          strokeLinejoin: "round",
        }),
      });
    var local_20 = ({ size: arg = 24 }) =>
      local_15("svg", {
        width: arg,
        height: arg,
        viewBox: "0 0 24 24",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        children: local_15("path", {
          d: "M9 18L15 12L9 6",
          stroke: "currentColor",
          strokeWidth: "2",
          strokeLinecap: "round",
          strokeLinejoin: "round",
        }),
      });
    var local_21 = arg.Button;
    var local_22 = {
      panel: "itdPack_panel",
      toolbar: "itdPack_toolbar",
      lane: "itdPack_lane",
      rail: "itdPack_rail",
      packTab: "itdPack_packTab",
      tool: "itdPack_tool",
      arrow: "itdPack_arrow",
      packLink: "itdPack_packLink",
      stickerList: "itdPack_stickerList",
      grid: "itdPack_grid",
      cover: "itdPack_cover",
      icon: "itdPack_icon",
      gridSticker: "itdPack_gridSticker",
      message: "itdPack_message",
      fallback: "itdPack_fallback",
      messageSticker: "itdPack_messageSticker",
      packDetails: "itdPack_packDetails",
      packHeading: "itdPack_packHeading",
      close: "itdPack_close",
      packGrid: "itdPack_packGrid",
      packNotice: "itdPack_packNotice",
      packFooter: "itdPack_packFooter",
      dialog: "itdPack_dialog",
      library: "itdPack_library",
      libraryHeader: "itdPack_libraryHeader",
      catalog: "itdPack_catalog",
      catalogRow: "itdPack_catalogRow",
      packDescription: "itdPack_packDescription",
      previewSlot: "itdPack_previewSlot",
      previewClip: "itdPack_previewClip",
      preview: "itdPack_preview",
      action: "itdPack_action",
      status: "itdPack_status",
    };
    function fn(arg, arg_2, arg_3 = true) {
      local_14(() => {
        let local = arg.current;
        if (!arg_3 || !local) {
          return;
        }
        let local_2 = arg_2 === "horizontal";
        let local_3 = local_2 ? "clientX" : "clientY";
        let local_4 = local_2 ? "scrollLeft" : "scrollTop";
        let local_5;
        let local_6 = false;
        function fn(arg) {
          if (!local || arg.pointerType !== "mouse" || arg.button !== 0) {
            return;
          }
          local_6 = false;
          let local = local.getBoundingClientRect();
          if (!(
            arg.clientX >= local.left + local.clientWidth ||
            arg.clientY >= local.top + local.clientHeight ||
            (local_2
              ? local.scrollWidth <= local.clientWidth
              : local.scrollHeight <= local.clientHeight)
          )) {
            local_5 = {
              pointerId: arg.pointerId,
              coordinate: arg[local_3],
              offset: local[local_4],
            };
          }
        }
        function fn_2(arg) {
          if (!local || !local_5 || arg.pointerId !== local_5.pointerId) {
            return;
          }
          if (!(arg.buttons & 1)) {
            fn_3();
            return;
          }
          let local = local_5.coordinate - arg[local_3];
          if (!local_6) {
            if (Math.abs(local) < 5) {
              return;
            }
            local_6 = true;
            local.setPointerCapture(arg.pointerId);
            local.setAttribute("data-dragging", "");
          }
          local[local_4] = local_5.offset + local;
        }
        function fn_3() {
          local_5 = undefined;
          local?.removeAttribute("data-dragging");
        }
        function fn_4() {
          if (!local_6) {
            local_5 = undefined;
          }
        }
        function fn_5(arg) {
          if (!(!local_6 || arg.detail === 0)) {
            arg.stopPropagation();
            local_6 = false;
          }
        }
        local.addEventListener("pointerdown", fn);
        local.addEventListener("pointermove", fn_2);
        local.addEventListener("pointerup", fn_3);
        local.addEventListener("pointercancel", fn_3);
        local.addEventListener("pointerleave", fn_4);
        local.addEventListener("lostpointercapture", fn_3);
        local.addEventListener("click", fn_5, true);
        return () => {
          local.removeEventListener("pointerdown", fn);
          local.removeEventListener("pointermove", fn_2);
          local.removeEventListener("pointerup", fn_3);
          local.removeEventListener("pointercancel", fn_3);
          local.removeEventListener("pointerleave", fn_4);
          local.removeEventListener("lostpointercapture", fn_3);
          local.removeEventListener("click", fn_5, true);
          fn_3();
        };
      }, [arg_2, arg_3, arg]);
    }
    function fn_2({ children: arg, count: arg_2, activeId: arg_3 }) {
      let local = local_12(null);
      let local_2 = local_12(null);
      fn(local_2, "horizontal");
      local_14(() => {
        let local = local.current;
        let local_2 = local_2.current;
        if (!local || !local_2) {
          return;
        }
        function fn() {
          if (!local || !local_2) {
            return;
          }
          let local = local_2.scrollWidth - local_2.clientWidth;
          local.toggleAttribute(
            "data-overflow",
            local_2.scrollWidth > local.clientWidth + 1,
          );
          local.toggleAttribute("data-before", local_2.scrollLeft > 1);
          local.toggleAttribute("data-after", local_2.scrollLeft < local - 1);
        }
        fn();
        let local_3 = new ResizeObserver(fn);
        local_3.observe(local_2);
        local_3.observe(local);
        local_2.addEventListener("scroll", fn, {
          passive: true,
        });
        return () => {
          local_3.disconnect();
          local_2.removeEventListener("scroll", fn);
        };
      }, [arg_2]);
      local_14(() => {
        let local = local_2.current;
        if (!local) {
          return;
        }
        function fn(arg) {
          if (
            !local ||
            arg.ctrlKey ||
            arg.metaKey ||
            !arg.cancelable ||
            Math.abs(arg.deltaX) >= Math.abs(arg.deltaY)
          ) {
            return;
          }
          let local =
            arg.deltaMode === 1
              ? 16
              : arg.deltaMode === 2
                ? local.clientWidth
                : 1;
          let local_2 = local.scrollLeft;
          local.scrollLeft += arg.deltaY * local;
          if (local.scrollLeft !== local_2) {
            arg.preventDefault();
          }
        }
        local.addEventListener("wheel", fn, {
          passive: false,
        });
        return () => local.removeEventListener("wheel", fn);
      }, []);
      local_14(() => {
        let local = local_2.current;
        let local_2 = local?.querySelector('[aria-pressed="true"]');
        if (!local || !local_2) {
          return;
        }
        let local_3 = local.getBoundingClientRect();
        let local_4 = local_2.getBoundingClientRect();
        let local_5 = local.scrollLeft > 1 ? 24 : 0;
        if (local_4.left < local_3.left + local_5) {
          local.scrollLeft += local_4.left - local_3.left - local_5;
        } else if (local_4.right > local_3.right - 12) {
          local.scrollLeft += local_4.right - local_3.right + 12;
        }
      }, [arg_3, arg_2]);
      function fn(arg) {
        let local = local_2.current;
        if (!local) {
          return;
        }
        let local_2 = local_a3c1aa31.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        local.scrollBy({
          left: arg * local.clientWidth * 0.8,
          behavior: local_2 ? "auto" : "smooth",
        });
      }
      return local_16("div", {
        ref: local,
        className: local_22.lane,
        children: [
          local_15("button", {
            type: "button",
            className: local_22.arrow,
            "aria-label":
              "\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043D\u0430\u0431\u043E\u0440\u044B",
            onClick: () => fn(-1),
            children: local_15(local_19, {
              size: 16,
            }),
          }),
          local_15("div", {
            ref: local_2,
            className: local_22.rail,
            "aria-label":
              "\u041C\u043E\u0438 \u043D\u0430\u0431\u043E\u0440\u044B \u0441\u0442\u0438\u043A\u0435\u0440\u043E\u0432",
            role: "group",
            children: arg,
          }),
          local_15("button", {
            type: "button",
            className: local_22.arrow,
            "aria-label":
              "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0435 \u043D\u0430\u0431\u043E\u0440\u044B",
            onClick: () => fn(1),
            children: local_15(local_20, {
              size: 16,
            }),
          }),
        ],
      });
    }
    var local_23 = {
      stickers: [
        {
          id: "chechik/01",
          emoji: "\u{1F635}\u200D\u{1F4AB}",
          name: "\u0413\u043E\u043B\u043E\u0432\u0430 \u043A\u0440\u0443\u0433\u043E\u043C",
          imageUrl:
            "../assets/f00b72e64f3a343ed1f3d213afae0f9b2752eaaa9878d67b90a061e9febe5e71.webp",
          previewUrl:
            "../assets/b5dd0e6702945f5add12901974f29a734a3c007a6efb62fbf437a7ab6bb39bc8.webp",
        },
        {
          id: "chechik/02",
          emoji: "\u{1F380}",
          name: "\u0411\u0430\u043D\u0442\u0438\u043A",
          imageUrl:
            "../assets/57d9ebfe3d5b0a06a28c913c325745c0c4b86e80429434a2c7f7c692944301be.webp",
          previewUrl:
            "../assets/9d07cfa56434217f2d8486e75ff64c6468446b615a5ab3d0762856c72e32e0be.webp",
        },
        {
          id: "chechik/03",
          emoji: "\u{1F979}",
          name: "\u041D\u0443 \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430",
          imageUrl:
            "../assets/bfa690260d20a7de000fa840551955431be1d696e7758572aef88136fea3eeaf.webp",
          previewUrl:
            "../assets/4f4379ddef972c8e8e45938e7ba5a1e1d25b989796fa0cd2b3f5f24b12df8157.webp",
        },
        {
          id: "chechik/04",
          emoji: "\u{1F924}",
          name: "\u0421\u043B\u044E\u043D\u043A\u0438 \u0442\u0435\u043A\u0443\u0442",
          imageUrl:
            "../assets/f302f3806efdc6980175ff20ce240a342b991ee7fc7a97fc768a0f137e159775.webp",
          previewUrl:
            "../assets/40567e7a28d1ca5e190df3012648b75cd992b4539808b00dbac3ef16f53a6d68.webp",
        },
        {
          id: "chechik/05",
          emoji: "\u2764\uFE0F",
          name: "\u0421\u0435\u0440\u0434\u0446\u0435",
          imageUrl:
            "../assets/d1627f1397b9b45200e96a2ef72dddb845bc0a95a3cf6ebe74fc59f60af66388.webp",
          previewUrl:
            "../assets/64ef3910f14ef5f62332552439a5d77c90335335568151c8f1f5ad34cd08a4a2.webp",
        },
        {
          id: "chechik/06",
          emoji: "\u{1F497}",
          name: "\u0421 \u043B\u044E\u0431\u043E\u0432\u044C\u044E",
          imageUrl:
            "../assets/eb88e1877be1c289dd893d7724dab0f362ef3ccf755f49f60b2fd5b6430781f9.webp",
          previewUrl:
            "../assets/e6a732c0abaf8efeffa26a4096582f346c7260a7140e1a993812a4c081d139a9.webp",
        },
        {
          id: "chechik/07",
          emoji: "\u{1F44D}",
          name: "\u041E\u0434\u043E\u0431\u0440\u044F\u044E",
          imageUrl:
            "../assets/f1c46003b61b1e887d388c0161554decf6160d55bb3378aeb0578a643e50a63b.webp",
          previewUrl:
            "../assets/c583bdb72a2bad5bdcf4079551b7507101e7b05ed1718fb47d942f03a42a5275.webp",
        },
        {
          id: "chechik/08",
          emoji: "\u{1F44E}",
          name: "\u041D\u0435 \u043E\u0434\u043E\u0431\u0440\u044F\u044E",
          imageUrl:
            "../assets/46e5d98c7b1b1605f0fd036f643df8d6cc79dd0243c4cb389841b25a523edb2e.webp",
          previewUrl:
            "../assets/bfc173cf5e497a4e1bac0aec5ef5b0a5363cc91ec4518f8c7f89e3c0fc85b608.webp",
        },
        {
          id: "chechik/09",
          emoji: "\u{1F621}",
          name: "\u042F \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0430\u043B",
          imageUrl:
            "../assets/5c7671e7ac77ad73a79c816d1c58635df3fff852b0453252c3807426bd02f598.webp",
          previewUrl:
            "../assets/73fd986b03c6e85fd737cc22612d5db45add4214502fd8ee5e4a8532dfa481c0.webp",
        },
        {
          id: "chechik/10",
          emoji: "\u{1F611}",
          name: "\u0411\u0435\u0437 \u043A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0435\u0432",
          imageUrl:
            "../assets/37ab035684f676e6daf1ae05d67da6a2d70a26555b1a60cd4c86fc57d634280d.webp",
          previewUrl:
            "../assets/a6f0b08330ea688fe60eb6c3755d54d6d6d733652c8bbe9820319e99e75736f5.webp",
        },
        {
          id: "chechik/11",
          emoji: "\u{1F62B}",
          name: "\u041D\u0443 \u043F\u043E\u0447\u0435\u043C\u0443",
          imageUrl:
            "../assets/00265c8354239625037f785a17f1ccee210289b87046e74ec4b7148f77f1d2d3.webp",
          previewUrl:
            "../assets/4f8d10b4a56e9b701523045ce8f091af81ea0dd58291bb1b7ff626e15a25a638.webp",
        },
        {
          id: "chechik/12",
          emoji: "\u{1F633}",
          name: "\u0412 \u0441\u0442\u0443\u043F\u043E\u0440\u0435",
          imageUrl:
            "../assets/62f0559e2811b4c1bfee99924542929d336e8ee615ea6a145847d4552f6ebe68.webp",
          previewUrl:
            "../assets/0a6c004e98e3a7602f433ce957812f9060d5531c980aec1a3ac9ca68e12448f5.webp",
        },
        {
          id: "chechik/13",
          emoji: "\u{1F97A}",
          name: "\u0411\u043E\u043B\u044C\u0448\u0438\u0435 \u0433\u043B\u0430\u0437\u0430",
          imageUrl:
            "../assets/a2f36c40e5f8f41f9079230b62e53760fd7347e5f493871c0c891d8a778b4217.webp",
          previewUrl:
            "../assets/0b71d95cfae9dff9f630e602632166561888ddc73c97b140b4fd53a79590f490.webp",
        },
        {
          id: "chechik/14",
          emoji: "\u{1F3AD}",
          name: "\u0423\u043B\u044B\u0431\u0430\u044E\u0441\u044C, \u0430 \u0432\u043D\u0443\u0442\u0440\u0438 \u043F\u043B\u0430\u0447\u0443",
          imageUrl:
            "../assets/a0766ee35f9d90aabae12fb46abbbf48ac9146e33d518dadc30ae83817a394e6.webp",
          previewUrl:
            "../assets/9600bd7ad3c0407ddbcff324b3e640699c821ef2b0c4839721637daff8b72d74.webp",
        },
        {
          id: "chechik/15",
          emoji: "\u{1F618}",
          name: "\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u044B\u0439 \u043F\u043E\u0446\u0435\u043B\u0443\u0439",
          imageUrl:
            "../assets/ae7d99a2f4f2cd5e2fd2b0e5cb8051e12135d28e80d454d0ef9835a62fcf6dca.webp",
          previewUrl:
            "../assets/f945787e82e9953f5e9ec87492aa2da6a8a16d098fe88dfacba8e2b36aba9606.webp",
        },
        {
          id: "chechik/16",
          emoji: "\u{1F630}",
          name: "\u041D\u0435 \u043F\u043E \u0441\u0435\u0431\u0435",
          imageUrl:
            "../assets/86d4c982a25fab63aa2922da91707a8586e3761d540a9bd3efdfff5470226feb.webp",
          previewUrl:
            "../assets/8e762de8f2c7bbb0756349bd00bc021ca04db62be17818ac90405f63a511c9ed.webp",
        },
        {
          id: "chechik/17",
          emoji: "\u{1F937}",
          name: "\u041A\u0442\u043E \u0436 \u0437\u043D\u0430\u0435\u0442",
          imageUrl:
            "../assets/f0771220bef55bf3a0a3608aa7f749748b53ed226eb5b161a5b0ec5dce64b303.webp",
          previewUrl:
            "../assets/ae3a7f343f2370e377babb0a1c7a955cbb9ae3a6c0971e02c41db661759057d7.webp",
        },
        {
          id: "chechik/18",
          emoji: "\u{1F921}",
          name: "\u041A\u043B\u043E\u0443\u043D",
          imageUrl:
            "../assets/611cd2ea2bcddc55f538ec39c964481267d94e983c0ecc7725d51aa987295f91.webp",
          previewUrl:
            "../assets/22bdc90d55abbf838df4e592c8ef439b30c1d4c28a59e8a05ae74c83b06b4dae.webp",
        },
        {
          id: "chechik/19",
          emoji: "\u{1F605}",
          name: "\u041D\u0435\u0440\u0432\u043D\u0430\u044F \u0443\u043B\u044B\u0431\u043A\u0430",
          imageUrl:
            "../assets/f698fb087f079141cb580a9914f42349f14a07d4817b0fba17ab6f3f34147691.webp",
          previewUrl:
            "../assets/b5645365597d3b013fa6754ba84ebac311fb12ae0f992881a99512e8008a6bf9.webp",
        },
        {
          id: "chechik/20",
          emoji: "\u{1F4AA}",
          name: "\u0421\u0438\u043B\u0430\u0447",
          imageUrl:
            "../assets/d00a101c9de93663b2987be9e935d48c4161a63f882aec4b0b6d291684a5b1fe.webp",
          previewUrl:
            "../assets/6d4ddc220b64ae86fb46feb5bfea4bf4e93806e11b8e9200d711f4245ba142c5.webp",
        },
        {
          id: "chechik/21",
          emoji: "\u{1F62C}",
          name: "\u0417\u0443\u0431\u044B \u0441\u0432\u0435\u043B\u043E",
          imageUrl:
            "../assets/7fefa0d480e805542808d5b30efef6a5362392a576a9ac01bb4f9f3173998293.webp",
          previewUrl:
            "../assets/7c64b483773749738fb67a60059f9820e220d768866472ec1441d3fc469a9dcb.webp",
        },
        {
          id: "chechik/22",
          emoji: "\u{1F928}",
          name: "\u041F\u043E\u0434\u043E\u0437\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u043E",
          imageUrl:
            "../assets/4a2118a3685f3b4d80c0adce5161ff7dd893d90e6c6d4f9a653a4893c0962b01.webp",
          previewUrl:
            "../assets/aef9503956633c30eae273064b584dc757a2d80656388126874f5554a7c9f9a6.webp",
        },
        {
          id: "chechik/23",
          emoji: "\u{1F382}",
          name: "\u0421 \u0434\u043D\u0451\u043C \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F",
          imageUrl:
            "../assets/f3d8385ce1867fc45d1cfb771199045fb229851439581ebc573d0e398e9fa2dd.webp",
          previewUrl:
            "../assets/4743bbdfe9af50a24823e4f0df43870b564d3abe51a5a223cd05b757b8ad09e7.webp",
        },
        {
          id: "chechik/24",
          emoji: "\u{1FAE0}",
          name: "\u041F\u0440\u0438\u043B\u0451\u0433",
          imageUrl:
            "../assets/ce82efa205c8a49476d2726466ba1af2ad15b9c475d50099bfc83bb2884c030a.webp",
          previewUrl:
            "../assets/ec2b671fe274f60842448b0c66af2494c4908f75823e08f3095b3005b85f5983.webp",
        },
        {
          id: "chechik/25",
          emoji: "\u{1F3A7}",
          name: "\u041C\u0443\u0437\u044B\u043A\u0430 \u0432 \u043D\u0430\u0443\u0448\u043D\u0438\u043A\u0430\u0445",
          imageUrl:
            "../assets/37ac318de9a87361e8dbdad2bcc70d67ccca4d9302751859022b0d55716016e5.webp",
          previewUrl:
            "../assets/af37bf61bb2e41dcd6e61436327b90de345ad9f10286b0776c25f1a2c2f28afd.webp",
        },
        {
          id: "chechik/26",
          emoji: "\u{1F60E}",
          name: "\u041A\u0440\u0443\u0442\u044B\u0435 \u043E\u0447\u043A\u0438",
          imageUrl:
            "../assets/108b9edbf5b74bc865c91722e0a4c1e8b44d32144cccff7c84f20c6360642ce6.webp",
          previewUrl:
            "../assets/fb57f91ce3e5c82b1346c3e14caf3433a39f5a27181a053df70c7960752e94a9.webp",
        },
        {
          id: "chechik/27",
          emoji: "\u{1F62D}",
          name: "\u041B\u0443\u0436\u0430 \u0441\u043B\u0451\u0437",
          imageUrl:
            "../assets/bcd3f8cf9710e3ee0608f77ec1c7724c969fb0c9a4adbf861eedde7575a8db47.webp",
          previewUrl:
            "../assets/639c3c36c804120d0a7cc5ef44919611a16fb739700e67ec936d219c74644424.webp",
        },
        {
          id: "chechik/28",
          emoji: "\u{1F480}",
          name: "\u0412\u0441\u0451, \u043C\u0435\u043D\u044F \u043D\u0435\u0442",
          imageUrl:
            "../assets/756b737d1f2461ecab591c57b36f9764978ca96fe260d7d6b4b3572c5b6da922.webp",
          previewUrl:
            "../assets/4d0ec85e733fcaa7971c2df425d8064f64882786b86c2a74c851d64a17919b88.webp",
        },
        {
          id: "chechik/29",
          emoji: "\u{1F6AC}",
          name: "\u041F\u0435\u0440\u0435\u043A\u0443\u0440",
          imageUrl:
            "../assets/42055eabcbfe6afa501d2b9ca94a66986064a1d2eb960e799acdae229bf76de3.webp",
          previewUrl:
            "../assets/419e76676ccbf43c881ba366bc8f8acb3655d8c8713a2ed5cdfcaf55d3a55bfc.webp",
        },
        {
          id: "chechik/30",
          emoji: "\u{1F4F1}",
          name: "\u0427\u0442\u043E \u0442\u0430\u043C \u0432 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435",
          imageUrl:
            "../assets/81da811aaac883acbcc051c23dca9196ab65988d53a8e2206bdcfd996c475272.webp",
          previewUrl:
            "../assets/d8e54d5b4c4ad0a1eec485376cf6b8fb94cb132984732dde97e3ef700993ee4f.webp",
        },
        {
          id: "chechik/31",
          emoji: "\u{1F60A}",
          name: "\u0421\u043C\u0443\u0449\u0451\u043D\u043D\u0430\u044F \u0443\u043B\u044B\u0431\u043A\u0430",
          imageUrl:
            "../assets/850029b00da6664c26539a30671bed70fe8c216539e16d935e4942077b82f80f.webp",
          previewUrl:
            "../assets/e96843a0d6938da7687f88a7c2fc73a618d2e84e7b6a261dc4fbdd8ad75a36ae.webp",
        },
        {
          id: "chechik/32",
          emoji: "\u{1F628}",
          name: "\u0423\u0436\u0430\u0441",
          imageUrl:
            "../assets/c0342b0cb06ac907fb6fb1d49ef51c2cf74fa249cdce10bdb41998cb888fdb3f.webp",
          previewUrl:
            "../assets/9eff179d7d823f26a65f08e31e24f42dbe3a45b712de7002a080a04266023482.webp",
        },
        {
          id: "chechik/33",
          emoji: "\u{1F631}",
          name: "\u041A\u0440\u0438\u043A",
          imageUrl:
            "../assets/c8b6ab7aec940c848ac62308a5eeeb2cc360ab8c6de342d57a5ce0381c9e6c6e.webp",
          previewUrl:
            "../assets/1b21e9cdf7334c426a700d5454eea275d98dc96d54224a622b308112ed87d5dc.webp",
        },
        {
          id: "chechik/34",
          emoji: "\u{1F60F}",
          name: "\u041A\u043E\u0432\u0430\u0440\u043D\u044B\u0439 \u043F\u043B\u0430\u043D",
          imageUrl:
            "../assets/841e0a3ff407aa9b5bcc7a799a78728ec7b6a5c7b38d6809bac0d4095039d7f6.webp",
          previewUrl:
            "../assets/4e910719fd9b45983fedc011a88c85340a5b1d64c7114b048a3fb9e2850e5a43.webp",
        },
        {
          id: "chechik/35",
          emoji: "\u{1F913}",
          name: "\u0412\u043E\u043E\u0431\u0449\u0435-\u0442\u043E",
          imageUrl:
            "../assets/783ee9f668227400cac5a0629347e43f914b9a321d9e99badb0b5e7bdf01805b.webp",
          previewUrl:
            "../assets/7a9c48539d5f0a6b41f962093a22c39d5a9b71ac516b30c0ae7a2b8f8dbbfd64.webp",
        },
        {
          id: "chechik/36",
          emoji: "\u{1F48E}",
          name: "\u0412\u043E\u0442 \u044D\u0442\u043E \u0430\u043B\u043C\u0430\u0437",
          imageUrl:
            "../assets/7362ac76188fa545ea8d06057812f84728d637a5da422a30517e8652746053cc.webp",
          previewUrl:
            "../assets/443b6112b36852963c73517d19f6a120a3a625492547dd1e11b04724691059f0.webp",
        },
        {
          id: "chechik/37",
          emoji: "\u2753",
          name: "\u0427\u0435\u0433\u043E",
          imageUrl:
            "../assets/cd693c57bf82a02aea43e9fecf16c887758f4eb5953466fc6752bdf10b73ec50.webp",
          previewUrl:
            "../assets/cd2409d69fd49455f8308f5fa5f296152c12604ea05bf2f4fb84faab1beed652.webp",
        },
        {
          id: "chechik/38",
          emoji: "\u{1F92D}",
          name: "\u0425\u0438\u0445\u0438\u043A\u0430\u044E",
          imageUrl:
            "../assets/6720cdff0849e92976a2b73b9ecdc6e767a533f8f8dd5a84630da66e5c4b1025.webp",
          previewUrl:
            "../assets/fd643c78bcecfd8b294090a3b3c134ce4f6886bd535ff0d46c214c0237c1a643.webp",
        },
        {
          id: "chechik/39",
          emoji: "\u{1F602}",
          name: "\u0414\u043E \u0441\u043B\u0451\u0437",
          imageUrl:
            "../assets/6f19029ef6f45b3990a7bbb9f0fd606dd0b4bce6400c75d9a2daaba139171cf1.webp",
          previewUrl:
            "../assets/217a9d89aaa523187440fcd4842b0fcb599b5638837b1ed9fe8d6496b0e50241.webp",
        },
        {
          id: "chechik/40",
          emoji: "\u{1F923}",
          name: "\u041D\u0435 \u043C\u043E\u0433\u0443 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C\u0441\u044F",
          imageUrl:
            "../assets/2f884132a34a92f1ca983cb8259739e140307a0f5ac96d74a56608741a075bba.webp",
          previewUrl:
            "../assets/8d027fcac3eefe6630445f3a217e2e5f83102b825426bcd7fc53bc1a3087d368.webp",
        },
        {
          id: "chechik/41",
          emoji: "\u{1F606}",
          name: "\u0425\u043E\u0445\u043E\u0447\u0443",
          imageUrl:
            "../assets/df836ab0b2f723eac4d4ab1a44c0043f29785639ca51d0eee8f0f06b2de7f908.webp",
          previewUrl:
            "../assets/f1591ff592858747369551476ae8bbd9b32f046c42eba7cea317fa5d9c683c5d.webp",
        },
        {
          id: "chechik/42",
          emoji: "\u{1F44B}",
          name: "\u041F\u0440\u0438\u0432\u0435\u0442",
          imageUrl:
            "../assets/c667854ac56336adf73cbb69332ad9b62236239b4ba2e3f9108f1270e75466f7.webp",
          previewUrl:
            "../assets/5c16dfbafcb2f6e028ef31c12f597e60cd852e7484d508f9de2ccf5edabf7c4f.webp",
        },
        {
          id: "chechik/43",
          emoji: "\u{1F6CC}",
          name: "\u0421\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u0439 \u043D\u043E\u0447\u0438",
          imageUrl:
            "../assets/e242908dd6acb7db14b007cd624a913409f72cad45f61eeec1c2bd3099cee8f7.webp",
          previewUrl:
            "../assets/94ac5b5cc5c9636607e4a558287490e3df175f57c7cc691fd915def63d2f0d49.webp",
        },
        {
          id: "chechik/44",
          emoji: "\u{1F634}",
          name: "\u0415\u0449\u0451 \u043F\u044F\u0442\u044C \u043C\u0438\u043D\u0443\u0442",
          imageUrl:
            "../assets/ad9672eb0fff01cfd0ce1a78483dda67e266de0d8393e9adb1c531d8501dce0c.webp",
          previewUrl:
            "../assets/9a0fce9a76b80e4ef2299f4ad776dd5cf1e9cee3ad403383d0d9e5a4f5514e09.webp",
        },
        {
          id: "chechik/45",
          emoji: "\u{1F622}",
          name: "\u0417\u0430\u0433\u0440\u0443\u0441\u0442\u0438\u043B",
          imageUrl:
            "../assets/4b1980b3637c8b1978ae5f105840f9cfc87ea2384c11f59c05ecd7759c619847.webp",
          previewUrl:
            "../assets/a885fdbb2463b5a77d656f6066d7dd4ce6e5fbfe6a4d1e2ab9502d4349ac38a9.webp",
        },
        {
          id: "chechik/46",
          emoji: "\u{1F62D}",
          name: "\u0423\u043C\u043E\u043B\u044F\u044E",
          imageUrl:
            "../assets/d1fafc26209ea750b6c180e7a4a191758ca10bffbffa547f2e7aec606f2a3c55.webp",
          previewUrl:
            "../assets/db82f7d7bef641f6f31ac54c522d990d06ba55485c51d12e5244b846d3050843.webp",
        },
        {
          id: "chechik/47",
          emoji: "\u{1F92C}",
          name: "\u041A\u0438\u043F\u043B\u044E",
          imageUrl:
            "../assets/57010df49d3ed0106f0b4435c7ce5f01ae3ab64f5a1e2983b8d0e864e1cd9411.webp",
          previewUrl:
            "../assets/1454c96cf5c87f88ca4730e39a59300dc799538d510c16fd87e32ba6623c106b.webp",
        },
        {
          id: "chechik/48",
          emoji: "\u{1F914}",
          name: "\u0417\u0430\u0434\u0443\u043C\u0430\u043B\u0441\u044F",
          imageUrl:
            "../assets/7e6dd71c38a7baf39738815c27f607fc001037213f3adc429eae572da46d602b.webp",
          previewUrl:
            "../assets/aa68f736d9793dd6fced0298fc24ca453bd09cb810143affa655c73b0aa7119f.webp",
        },
        {
          id: "chechik/49",
          emoji: "\u{1F3A7}",
          name: "\u041D\u0430 \u0441\u0432\u043E\u0435\u0439 \u0432\u043E\u043B\u043D\u0435",
          imageUrl:
            "../assets/3eb1234969c81d7cc2542c9599f4ce5bccfbcae3c707ce9f278360a1bab06c93.webp",
          previewUrl:
            "../assets/9f2ad6ce6e4476ca634ab37229fbbac2f24081910f7a0fabe99bd43971f31b0a.webp",
        },
        {
          id: "chechik/50",
          emoji: "\u{1FAE8}",
          name: "\u0422\u0440\u044F\u0441\u0451\u0442",
          imageUrl:
            "../assets/df823e9456423189c6ed804e5694cb276c2f373d4e6fe943a18c12dbbf9684b9.webp",
          previewUrl:
            "../assets/5d42ff8992a3751c04186837c52d0e4ecb302151fe3db482883e4182b58df821.webp",
        },
        {
          id: "chechik/51",
          emoji: "\u{1F48B}",
          name: "\u0426\u0435\u043B\u0443\u044E",
          imageUrl:
            "../assets/6c09aea12ed594d60411aa8e87f4c6f82cec6b9aa7df7930dfd62157c6909516.webp",
          previewUrl:
            "../assets/32c08dbf73bdfbecab4dc49ebe897bea20e347370cb52c3afb36f6b59ad745ec.webp",
        },
        {
          id: "chechik/52",
          emoji: "\u{1F6BD}",
          name: "\u0417\u0430\u043D\u044F\u0442",
          imageUrl:
            "../assets/32928c5c9a2be0f788651cecdb671e736a23c78fc00e66cd9cc77820f99e3743.webp",
          previewUrl:
            "../assets/b57ff44c97f63a1a35c5400c7a024125124a904588cd77102f819e0ee767d4d5.webp",
        },
        {
          id: "chechik/53",
          emoji: "\u{1F4B8}",
          name: "\u041F\u0440\u0438 \u0434\u0435\u043D\u044C\u0433\u0430\u0445",
          imageUrl:
            "../assets/9339eac63aade3ab7016f9b18777c26b43f54468055dde0e251feeb3716eb5a2.webp",
          previewUrl:
            "../assets/3145e963b4722682c2b014f46b497852563f57f74a798d9c3bb77866470ccda4.webp",
        },
        {
          id: "chechik/54",
          emoji: "\u{1F48E}",
          name: "\u041C\u043E\u044F \u043F\u0440\u0435\u043B\u0435\u0441\u0442\u044C",
          imageUrl:
            "../assets/f44ec48b00271e1493e6b95ff13e8ebaee8e08d89d5cee2f1ba57349eb9b92f9.webp",
          previewUrl:
            "../assets/d250191b55fba48afe9fa771714c29e31081a49d40490cb64017857f13a16c97.webp",
        },
        {
          id: "chechik/55",
          emoji: "\u{1F37D}\uFE0F",
          name: "\u0412\u0441\u0451 \u0441\u044A\u0435\u043B",
          imageUrl:
            "../assets/45c7bc2d27b1ab71c4dd9f948e621b0ae750911fb56748d1cb764b5cc029a288.webp",
          previewUrl:
            "../assets/1fa869e96a1f0f5ef15680b37b5f1ed47be3dff174110adb8ab18136971c63f4.webp",
        },
        {
          id: "chechik/56",
          emoji: "\u{1F60B}",
          name: "\u041E\u0431\u044A\u0435\u043B\u0441\u044F",
          imageUrl:
            "../assets/7d79048bf42d2eff7cee765b30420ca33bf2595c469a81a36fdd99885eb40f0b.webp",
          previewUrl:
            "../assets/83d7a8db35a6d4048cf565911c01bfc3855379496264e71ca61912c24b8ceda0.webp",
        },
        {
          id: "chechik/57",
          emoji: "\u{1F490}",
          name: "\u0411\u0443\u043A\u0435\u0442 \u0434\u043B\u044F \u0442\u0435\u0431\u044F",
          imageUrl:
            "../assets/a5963b2f7208ee47e86c6e69525af62fc64e8daee2c2b282e8aaf60126dab214.webp",
          previewUrl:
            "../assets/aa4b97f114f40f72cb4ffa808ea3f301028eeb4df0f937953f131963b1f0594a.webp",
        },
        {
          id: "chechik/58",
          emoji: "\u{1F339}",
          name: "\u0420\u043E\u0437\u0430",
          imageUrl:
            "../assets/6b923012992b9d9fa5c6979858dc4bc4e7270236ce9512458b056a0eeacbef71.webp",
          previewUrl:
            "../assets/d36c9a8f9863a7a4387876fab9b68bef365caf531f37c9d8665834e67b8a23bd.webp",
        },
        {
          id: "chechik/59",
          emoji: "\u{1F62E}",
          name: "\u0412\u043E\u0442 \u044D\u0442\u043E \u0434\u0430",
          imageUrl:
            "../assets/018e2f204f4cebc591f8cb5bc228d1d2760597ee9d672556be8fe59562d56262.webp",
          previewUrl:
            "../assets/581b976444db4c6a4c71d939e715f4326e04ea50fffac83406080b8d771c4dc5.webp",
        },
        {
          id: "chechik/60",
          emoji: "\u{1FAC2}",
          name: "\u0412\u043C\u0435\u0441\u0442\u0435",
          imageUrl:
            "../assets/8a04d388ac6660bb5af797d58ebfde41202ffaf08f6af7b3d2aa16072fb5fae9.webp",
          previewUrl:
            "../assets/a7c10a89768a9d7c488cca34765700ce4cdd710d7957e9958fdea1205b962d2a.webp",
        },
        {
          id: "chechik/61",
          emoji: "\u{1F48E}",
          name: "\u041A\u0443\u043F\u0438 \u041D\u0443\u043A\u0441\u0442\u0443",
          imageUrl:
            "../assets/153bf2f5dcbab6964156e45cb4cf87bef6cf397cffe78daa96bc521d5f3b76c3.webp",
          previewUrl:
            "../assets/d2dc2b866692e4b4cceff7465fa71dfa023722b74a33c3444d88c692d679b668.webp",
        },
      ],
      packs: [
        {
          id: "chechik",
          name: "\u0427\u0435\u0447\u0438\u043A",
          stickerIds: [
            "chechik/01",
            "chechik/02",
            "chechik/03",
            "chechik/04",
            "chechik/05",
            "chechik/06",
            "chechik/07",
            "chechik/08",
            "chechik/09",
            "chechik/10",
            "chechik/11",
            "chechik/12",
            "chechik/13",
            "chechik/14",
            "chechik/15",
            "chechik/16",
            "chechik/17",
            "chechik/18",
            "chechik/19",
            "chechik/20",
            "chechik/21",
            "chechik/22",
            "chechik/23",
            "chechik/24",
            "chechik/25",
            "chechik/26",
            "chechik/27",
            "chechik/28",
            "chechik/29",
            "chechik/30",
            "chechik/31",
            "chechik/32",
            "chechik/33",
            "chechik/34",
            "chechik/35",
            "chechik/36",
            "chechik/37",
            "chechik/38",
            "chechik/39",
            "chechik/40",
            "chechik/41",
            "chechik/42",
            "chechik/43",
            "chechik/44",
            "chechik/45",
            "chechik/46",
            "chechik/47",
            "chechik/48",
            "chechik/49",
            "chechik/50",
            "chechik/51",
            "chechik/52",
            "chechik/53",
            "chechik/54",
            "chechik/55",
            "chechik/56",
            "chechik/57",
            "chechik/58",
            "chechik/59",
            "chechik/60",
            "chechik/61",
          ],
          defaultInstalled: true,
        },
      ],
    };
    var local_24 = new Map(local_23.stickers.map((arg) => [arg.id, arg]));
    var local_25 = /^\/assets\/stickers\/[0-9a-f]{64}\.webp$/;
    var local_26 = (arg) => local_24.get(arg);
    var local_27 = (arg, arg_2 = false) => {
      if (arg_2 && arg.previewUrl && local_25.test(arg.previewUrl)) {
        return arg.previewUrl;
      }
      return arg.imageUrl;
    };
    var local_28 = new Intl.PluralRules("ru");
    function fn_3(arg) {
      switch (local_28.select(arg)) {
        case "one":
          return `${arg} стикер`;
        case "few":
          return `${arg} стикера`;
        default:
          return `${arg} стикеров`;
      }
    }
    function fn_4(arg) {
      for (let local of arg) {
        if (local_25.test(local.imageUrl)) {
          local_24.set(local.id, local);
        }
      }
    }
    var local_29 = (arg) => `${arg.emoji} Стикер`;
    function fn_5(arg) {
      return [
        local_29(arg),
        [],
        [
          {
            type: "sticker",
            sticker_id: arg.id,
          },
        ],
      ];
    }
    function fn_6(arg = []) {
      let local = arg.find((arg) => arg.type === "sticker");
      if (local) {
        return local_26(local.sticker_id);
      }
    }
    function fn_7({ sticker: arg, size: arg_2 = "message" }) {
      let [local, local_2] = local_11(false);
      let local_3 = `Стикер: ${arg.name}`;
      let local_4 = arg_2 === "grid" ? local_22.gridSticker : local_22[arg_2];
      if (local) {
        return local_15("span", {
          className: `${local_4} ${local_22.fallback}`,
          role: "img",
          "aria-label": local_3,
          children: arg.emoji,
        });
      }
      return local_15("img", {
        className: local_4,
        src: local_27(arg, arg_2 !== "message"),
        alt: local_3,
        draggable: false,
        loading: "lazy",
        decoding: "async",
        onError: () => local_2(true),
      });
    }
    var local_30 = arg.messengerHttpClient;
    var local_31 = "/stickers/packs";
    async function fn_8(arg) {
      return (
        (
          await local_30.get("/stickers/status", {
            signal: arg,
            skipErrorToast: true,
          })
        )?.enabled === true
      );
    }
    function fn_9(arg) {
      return local_30.get(local_31, {
        signal: arg,
        skipErrorToast: true,
      });
    }
    async function fn_10(arg, arg_2) {
      let local = `${local_31}/${encodeURIComponent(arg)}`;
      let local_2 = {
        skipErrorToast: true,
      };
      if (arg_2) {
        await local_30.put(local, undefined, local_2);
      } else {
        await local_30.delete(local, local_2);
      }
    }
    var local_32 = arg.captureMessengerSession;
    var local_33 = arg.isMessengerSessionCurrent;
    var local_34 = arg.registerMessengerAuthCleanup;
    var local_35 = arg.create;
    var local_36 = local_35(() => false);
    var local_37;
    function fn_11() {
      local_37?.abort();
      local_37 = undefined;
      local_36.setState(false);
    }
    local_34(fn_11);
    async function fn_12() {
      if (local_37) {
        return;
      }
      let local = local_32();
      let local_2 = new AbortController();
      local_37 = local_2;
      try {
        let local = await fn_8(local_2.signal).catch(() => false);
        if (!local_2.signal.aborted && local_33(local)) {
          local_36.setState(local);
        }
      } finally {
        if (local_37 === local_2) {
          local_37 = undefined;
        }
      }
    }
    function fn_13(arg) {
      local_13(() => {
        if (!arg) {
          return;
        }
        let local = local_32();
        let local_2 = () => {
          if (!document.hidden && local_33(local)) {
            fn_12();
          }
        };
        local_2();
        let local_3 = local_a3c1aa31.setInterval(local_2, 60000);
        document.addEventListener("visibilitychange", local_2);
        return () => {
          local_a3c1aa31.clearInterval(local_3);
          document.removeEventListener("visibilitychange", local_2);
          fn_11();
        };
      }, [arg]);
    }
    function fn_14() {
      let [local] = local_11(local_32);
      let [local_2, local_3] = local_11({
        enabled: false,
        packs: [],
        installedPackIds: [],
      });
      let [local_4, local_5] = local_11(0);
      let [local_6, local_7] = local_11(true);
      let [local_8, local_9] = local_11(false);
      let [local_10, local_11] = local_11(false);
      let [local_12, local_13] = local_11("");
      let local_14 = local_12(false);
      local_13(() => {
        let local = new AbortController();
        if (!local_33(local)) {
          return;
        }
        let local_2 = () => !local.signal.aborted && local_33(local);
        local_7(true);
        local_9(false);
        fn_9(local.signal)
          .then((arg) => {
            if (local_2()) {
              if (arg?.enabled !== true) {
                return fn_11();
              }
              if (arg.stickers) {
                fn_4(arg.stickers);
              }
              local_3(arg);
            }
          })
          .catch(() => {
            if (local_2()) {
              local_9(true);
            }
          })
          .finally(() => {
            if (local_2()) {
              local_7(false);
            }
          });
        return () => local.abort();
      }, [local_4, local]);
      function fn() {
        local_9(false);
        local_7(true);
        local_5((arg) => arg + 1);
      }
      async function fn_2(arg, arg_2) {
        if (local_14.current || local_6 || local_8 || !local_33(local)) {
          return false;
        }
        local_14.current = true;
        local_13(arg.id);
        local_11(false);
        try {
          await fn_10(arg.id, arg_2);
          if (local_33(local)) {
            return (
              local_3((arg) => ({
                ...arg,
                installedPackIds: arg_2
                  ? Array.from(new Set([...arg.installedPackIds, arg.id]))
                  : arg.installedPackIds.filter((arg) => arg !== arg.id),
              })),
              true
            );
          }
          return false;
        } catch {
          if (local_33(local)) {
            local_11(true);
            fn_12();
          }
          return false;
        } finally {
          local_14.current = false;
          if (local_33(local)) {
            local_13("");
          }
        }
      }
      return {
        catalog: local_2,
        loading: local_6,
        loadError: local_8,
        retry: fn,
        pending: local_12,
        writeError: local_10,
        setWriteError: local_11,
        update: fn_2,
        session: local,
      };
    }
    function fn_15({ pack: arg }) {
      let local = local_26(arg.stickerIds[0] ?? "");
      return local_15("span", {
        className: local_22.cover,
        "aria-hidden": "true",
        children: local
          ? local_15(
              fn_7,
              {
                sticker: local,
                size: "icon",
              },
              local.id,
            )
          : arg.name.slice(0, 1),
      });
    }
    function fn_16() {
      return local_16("svg", {
        width: "20",
        height: "20",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.7",
        "aria-hidden": "true",
        children: [
          local_15("path", {
            d: "M9.5 3h5l.7 2.7 2.3 1.3 2.7-.8 2.3 4-2 2v2.6l2 2-2.3 4-2.7-.8-2.3 1.3-.7 2.7h-5l-.7-2.7-2.3-1.3-2.7.8-2.3-4 2-2v-2.6l-2-2 2.3-4 2.7.8 2.3-1.3z",
            transform: "translate(1 0) scale(.91)",
            "stroke-linejoin": "round",
          }),
          local_15("circle", {
            cx: "12",
            cy: "12",
            r: "3",
          }),
        ],
      });
    }
    function fn_17({ height: arg, onSelect: arg_2 }) {
      let {
        catalog: local,
        loading: local_2,
        loadError: local_3,
        retry: local_4,
        pending: local_5,
        writeError: local_6,
        setWriteError: local_7,
        update: local_8,
      } = fn_14();
      let [local_9, local_10] = local_11("");
      let [local_11, local_12] = local_11(false);
      let [local_13, local_14] = local_11({
        activeId: "",
        viewed: new Set(),
      });
      let local_15 = local_12(null);
      let local_16 = local_12(null);
      let local_17 = local_12(null);
      let local_18 = local_12(null);
      let local_19 = local_9();
      let local_20 = local.packs.filter((arg) =>
        local.installedPackIds.includes(arg.id),
      );
      let local_21 = local_20.find((arg) => arg.id === local_9) ?? local_20[0];
      fn(local_18, "vertical", local_11 && !local_2 && !local_3);
      local_14(() => {
        local_11 && local_17.current?.showModal();
      }, [local_11]);
      local_13(() => {
        if (local_15.current) {
          local_15.current.scrollTop = 0;
        }
      }, [local_21?.id]);
      function fn() {
        local_17.current?.close();
        local_12(false);
        local_16.current?.focus();
      }
      async function fn_2(arg, arg_2) {
        if ((await local_8(arg, arg_2)) && arg_2) {
          local_10(arg.id);
        }
      }
      return local_16("section", {
        className: local_22.panel,
        style: {
          height: arg,
        },
        "aria-label": "\u0421\u0442\u0438\u043A\u0435\u0440\u044B",
        children: [
          local_16("div", {
            className: local_22.toolbar,
            children: [
              local_15("button", {
                ref: local_16,
                type: "button",
                className: local_22.tool,
                "aria-label":
                  "\u041D\u0430\u0431\u043E\u0440\u044B \u0441\u0442\u0438\u043A\u0435\u0440\u043E\u0432",
                "aria-haspopup": "dialog",
                onClick: () => {
                  local_7(false);
                  local_12(true);
                },
                children: local_15(fn_16, {}),
              }),
              local_15(fn_2, {
                activeId: local_21?.id,
                count: local_20.length,
                children: local_20.map((arg) =>
                  local_15(
                    "button",
                    {
                      type: "button",
                      className: local_22.packTab,
                      "aria-pressed": local_21?.id === arg.id,
                      "aria-label": arg.name,
                      title: arg.name,
                      onClick: () => local_10(arg.id),
                      children: local_15(fn_15, {
                        pack: arg,
                      }),
                    },
                    arg.id,
                  ),
                ),
              }),
            ],
          }),
          local_15("div", {
            ref: local_15,
            className: local_22.stickerList,
            children: local_2
              ? local_15("p", {
                  className: local_22.status,
                  role: "status",
                  children:
                    "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u0441\u0442\u0438\u043A\u0435\u0440\u044B\u2026",
                })
              : local_3
                ? local_16("div", {
                    className: local_22.status,
                    children: [
                      local_15("p", {
                        role: "alert",
                        children:
                          "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0438\u043A\u0435\u0440\u044B.",
                      }),
                      local_15(local_21, {
                        variant: "secondary",
                        size: "sm",
                        onClick: local_4,
                        children:
                          "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C",
                      }),
                    ],
                  })
                : local_21
                  ? local_16(local_17, {
                      children: [
                        local_15("h3", {
                          children: local_21.name,
                        }),
                        local_15("div", {
                          className: local_22.grid,
                          children: local_21.stickerIds.map((arg) => {
                            let local = local_26(arg);
                            return (
                              local &&
                              local_15(
                                "button",
                                {
                                  type: "button",
                                  "aria-label": `Отправить стикер: ${local.name}`,
                                  title: local.name,
                                  onClick: () => arg_2(local),
                                  children: local_15(fn_7, {
                                    sticker: local,
                                    size: "grid",
                                  }),
                                },
                                arg,
                              )
                            );
                          }),
                        }),
                      ],
                    })
                  : local_15("p", {
                      className: local_22.status,
                      children:
                        "\u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u043D\u0430\u0431\u043E\u0440 \u0447\u0435\u0440\u0435\u0437 \u043A\u043D\u043E\u043F\u043A\u0443 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A.",
                    }),
          }),
          local_11 &&
            local_15("dialog", {
              ref: local_17,
              className: local_22.dialog,
              "aria-labelledby": local_19,
              onCancel: (arg) => {
                arg.preventDefault();
                fn();
              },
              onKeyDown: (arg) => {
                if (arg.key === "Escape") {
                  arg.stopPropagation();
                }
              },
              onClick: (arg) => {
                if (arg.target === arg.currentTarget) {
                  fn();
                }
              },
              children: local_16("div", {
                className: local_22.library,
                children: [
                  local_16("header", {
                    className: local_22.libraryHeader,
                    children: [
                      local_15("h2", {
                        id: local_19,
                        tabIndex: -1,
                        autoFocus: true,
                        children:
                          "\u041D\u0430\u0431\u043E\u0440\u044B \u0441\u0442\u0438\u043A\u0435\u0440\u043E\u0432",
                      }),
                      local_15(local_21, {
                        variant: "secondary",
                        size: "sm",
                        iconOnly: true,
                        className: local_22.close,
                        "aria-label":
                          "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
                        onClick: fn,
                        children: local_15(local_18, {
                          size: 18,
                        }),
                      }),
                    ],
                  }),
                  local_2 &&
                    local_15("p", {
                      className: local_22.status,
                      role: "status",
                      children:
                        "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u043D\u0430\u0431\u043E\u0440\u044B\u2026",
                    }),
                  local_3 &&
                    local_16("div", {
                      className: local_22.status,
                      children: [
                        local_15("p", {
                          role: "alert",
                          children:
                            "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043D\u0430\u0431\u043E\u0440\u044B.",
                        }),
                        local_15(local_21, {
                          variant: "secondary",
                          size: "sm",
                          onClick: local_4,
                          children:
                            "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C",
                        }),
                      ],
                    }),
                  local_6 &&
                    local_15("p", {
                      className: local_22.status,
                      role: "alert",
                      children:
                        "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043D\u0430\u0431\u043E\u0440. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437.",
                    }),
                  !local_2 &&
                    !local_3 &&
                    local_15("ul", {
                      ref: local_18,
                      className: local_22.catalog,
                      children: local.packs.map((arg) => {
                        let local = local.installedPackIds.includes(arg.id);
                        let local_2 = local
                          ? "\u0423\u0431\u0440\u0430\u0442\u044C"
                          : "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C";
                        let local_3 = local_13.activeId === arg.id;
                        let local_4 = `${local_19}-preview-${arg.id}`;
                        return local_16(
                          "li",
                          {
                            className: local_22.catalogRow,
                            children: [
                              local_16("button", {
                                type: "button",
                                className: local_22.packLink,
                                "aria-expanded": local_3,
                                "aria-controls": local_4,
                                onClick: () =>
                                  local_14((arg) => ({
                                    activeId:
                                      arg.activeId === arg.id ? "" : arg.id,
                                    viewed: arg.viewed.has(arg.id)
                                      ? arg.viewed
                                      : new Set([...arg.viewed, arg.id]),
                                  })),
                                children: [
                                  local_15(fn_15, {
                                    pack: arg,
                                  }),
                                  local_16("span", {
                                    className: local_22.packDescription,
                                    children: [
                                      local_15("strong", {
                                        children: arg.name,
                                      }),
                                      local_15("small", {
                                        children: fn_3(arg.stickerIds.length),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              local_15(local_21, {
                                size: "sm",
                                variant: local ? "secondary" : "primary",
                                className: local_22.action,
                                "aria-disabled": !!local_5,
                                "aria-label": `${local_2} набор «${arg.name}»`,
                                onClick: () => {
                                  fn_2(arg, !local);
                                },
                                children:
                                  local_5 === arg.id
                                    ? "\u0421\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u043C\u2026"
                                    : local_2,
                              }),
                              local_15("div", {
                                id: local_4,
                                className: local_22.previewSlot,
                                "data-expanded": local_3 || undefined,
                                "aria-hidden": !local_3,
                                children: local_15("div", {
                                  className: local_22.previewClip,
                                  children:
                                    local_13.viewed.has(arg.id) &&
                                    local_15("div", {
                                      className: local_22.preview,
                                      children: arg.stickerIds.map((arg) => {
                                        let local = local_26(arg);
                                        return (
                                          local &&
                                          local_15(
                                            fn_7,
                                            {
                                              sticker: local,
                                              size: "grid",
                                            },
                                            arg,
                                          )
                                        );
                                      }),
                                    }),
                                }),
                              }),
                            ],
                          },
                          arg.id,
                        );
                      }),
                    }),
                ],
              }),
            }),
        ],
      });
    }
    var local_38 = arg.createContext;
    var local_39 = arg.createPortal;
    var local_40 = arg.useMessagesStore;
    var local_41 = local_38(null);
    function fn_18({ children: arg, chatId: arg_2, onSend: arg_3 }) {
      let local = local_36();
      let [local_2, local_3] = local_11(null);
      local_13(() => {
        if (!local) {
          local_3(null);
        }
      }, [local]);
      return local_16(local_41.Provider, {
        value: local ? local_3 : null,
        children: [
          arg,
          local &&
            local_2 &&
            local_39(
              local_15(fn_21, {
                sticker: local_2.sticker,
                chatId: arg_2,
                onSend: local_2.chatId === arg_2 ? arg_3 : undefined,
                onClose: () => local_3(null),
              }),
              document.body,
            ),
        ],
      });
    }
    function fn_19() {
      return local_10(local_41) !== null;
    }
    function fn_20({ sticker: arg, blocked: arg_2, chatId: arg_3 }) {
      let local = local_10(local_41);
      return local_15("button", {
        type: "button",
        className: local_22.messageSticker,
        "aria-haspopup": "dialog",
        "aria-label": `Открыть набор стикера «${arg.name}»`,
        onClick: (arg) => {
          arg.stopPropagation();
          arg_2 ||
            local?.({
              sticker: arg,
              chatId: arg_3,
            });
        },
        children: local_15(fn_7, {
          sticker: arg,
        }),
      });
    }
    function fn_21({
      sticker: arg,
      chatId: arg_2,
      onSend: arg_3,
      onClose: arg_4,
    }) {
      let {
        catalog: local,
        loading: local_2,
        loadError: local_3,
        retry: local_4,
        pending: local_5,
        writeError: local_6,
        update: local_7,
        session: local_8,
      } = fn_14();
      let local_9 = local_12(null);
      let local_10 = local_12(null);
      let local_11 = local_12();
      let local_12 = local_9();
      let local_13 = local.packs.find((arg) => arg.stickerIds.includes(arg.id));
      let local_14 = local_13 && local.installedPackIds.includes(local_13.id);
      let local_15 = local_14 && arg_3 && local_33(local_8);
      fn(local_10, "vertical", !local_2 && !local_3 && !!local_13);
      local_14(() => {
        let local = local_9.current;
        local?.showModal();
        return () => {
          local_a3c1aa31.clearTimeout(local_11.current);
          local?.close();
        };
      }, []);
      function fn() {
        local_9.current?.close();
        arg_4();
      }
      function fn_2(arg) {
        !local_15 ||
          local_5 ||
          local_11.current ||
          !local_9.current?.open ||
          !local_33(local_8) ||
          (local_40.getState().activeChatId === arg_2 &&
            (local_9.current.setAttribute("data-sent", ""),
            (local_11.current = local_a3c1aa31.setTimeout(fn, 300)),
            arg_3(arg)));
      }
      return local_15("dialog", {
        ref: local_9,
        className: local_22.dialog,
        "aria-labelledby": local_12,
        onCancel: (arg) => {
          arg.preventDefault();
          fn();
        },
        onKeyDown: (arg) => arg.stopPropagation(),
        onClick: (arg) => {
          if (arg.target === arg.currentTarget && !local_11.current) {
            fn();
          }
        },
        children: local_16("div", {
          className: local_22.packDetails,
          children: [
            local_16("header", {
              className: local_22.packHeading,
              children: [
                local_16("div", {
                  children: [
                    local_15("h2", {
                      id: local_12,
                      children:
                        local_13?.name ??
                        "\u041D\u0430\u0431\u043E\u0440 \u0441\u0442\u0438\u043A\u0435\u0440\u043E\u0432",
                    }),
                    local_13 &&
                      local_15("span", {
                        children: fn_3(local_13.stickerIds.length),
                      }),
                  ],
                }),
                local_15(local_21, {
                  variant: "ghost",
                  size: "sm",
                  iconOnly: true,
                  className: local_22.close,
                  "aria-label": "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
                  autoFocus: true,
                  onClick: fn,
                  children: local_15(local_18, {
                    size: 18,
                  }),
                }),
              ],
            }),
            local_2
              ? local_15("p", {
                  className: local_22.packNotice,
                  role: "status",
                  children:
                    "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u0441\u0442\u0438\u043A\u0435\u0440\u044B\u2026",
                })
              : local_3
                ? local_16("div", {
                    className: local_22.packNotice,
                    children: [
                      local_15("p", {
                        role: "alert",
                        children:
                          "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043D\u0430\u0431\u043E\u0440.",
                      }),
                      local_15(local_21, {
                        variant: "secondary",
                        size: "sm",
                        onClick: local_4,
                        children:
                          "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C",
                      }),
                    ],
                  })
                : local_13
                  ? local_16(local_17, {
                      children: [
                        local_15("div", {
                          className: local_22.packGrid,
                          ref: local_10,
                          role: "region",
                          "aria-label":
                            "\u0421\u0442\u0438\u043A\u0435\u0440\u044B \u043D\u0430\u0431\u043E\u0440\u0430",
                          tabIndex: 0,
                          children: local_13.stickerIds.map((arg) => {
                            let local = local_26(arg);
                            if (local) {
                              if (local_15) {
                                return local_15(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !!local_5,
                                    "aria-label": `Отправить стикер: ${local.name}`,
                                    title: `Отправить: ${local.name}`,
                                    onClick: () => fn_2(local),
                                    children: local_15(fn_7, {
                                      sticker: local,
                                      size: "grid",
                                    }),
                                  },
                                  arg,
                                );
                              }
                              return local_15(
                                fn_7,
                                {
                                  sticker: local,
                                  size: "grid",
                                },
                                arg,
                              );
                            }
                            return null;
                          }),
                        }),
                        local_16("footer", {
                          className: local_22.packFooter,
                          children: [
                            local_6 &&
                              local_15("p", {
                                role: "alert",
                                children:
                                  "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.",
                              }),
                            local_15(local_21, {
                              fullWidth: true,
                              size: "lg",
                              variant: local_14 ? "secondary" : "primary",
                              "aria-disabled": !!local_5,
                              "aria-busy": !!local_5,
                              onClick: () => {
                                local_7(local_13, !local_14);
                              },
                              children: local_5
                                ? "\u0421\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u043C\u2026"
                                : local_14
                                  ? "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0441\u0442\u0438\u043A\u0435\u0440\u044B"
                                  : "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0441\u0442\u0438\u043A\u0435\u0440\u044B",
                            }),
                          ],
                        }),
                      ],
                    })
                  : local_16("div", {
                      className: local_22.packNotice,
                      children: [
                        local_15(fn_7, {
                          sticker: arg,
                          size: "grid",
                        }),
                        local_15("p", {
                          children:
                            "\u042D\u0442\u043E\u0442 \u043D\u0430\u0431\u043E\u0440 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D.",
                        }),
                      ],
                    }),
          ],
        }),
      });
    }
    return local_7(local_8);
  })();
  return local;
})(imported());
const local_a5e7a5af = (
  arg,
  arg_2 = local_a5e7a5af,
  arg_3 = arg_2.f ||
    (arg_2.f = [
      "./a34aa7243444c6f349b.js",
      "./acd6c615252e26f5ceb.js",
      "./acd6c615252e26f5ceb.css",
      "./a34aa7243444c6f349b.css",
      "./adc79afafc13dac21fc.js",
      "./adc79afafc13dac21fc.css",
      "./a80e192bc1d4f534241.js",
      "./a75571c636e6ae7ce02.js",
      "./a80e192bc1d4f534241.css",
    ]),
) => arg.map((arg) => arg_3[arg]);
import {
  symbol_001 as imported_144,
  a as imported_145,
  subscribePeerProfilePoll as imported_146,
} from "./ac507e9b46e111b73e6.js";
import { I as imported_147 } from "./aa18469a7ad27fdbc86.js";
import { s as imported_148 } from "./afd33ff534685c695eb.js";
import { I as imported_149 } from "./a8862de16b7cb72d51b.js";
import { I as imported_150 } from "./a57dc2094d407277f2f.js";
import { I as imported_151 } from "./a8db40fada1b1f3de12.js";
import { I as imported_152 } from "./a75571c636e6ae7ce02.js";
import { I as imported_153 } from "./ad32c02eee70d6f730f.js";
import { I as imported_154 } from "./a1a8df741606982c1c7.js";
import { MAX_FILE_SIZE as imported_155 } from "./afde089694c4666e273.js";
const local_9e4f7a09 = ({ size: arg = 20 }) =>
  imported_2("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    fill: "none",
    viewBox: "0 0 24 24",
    children: [
      imported_2("path", {
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        strokeWidth: "2",
        d: "M16 9a5 5 0 0 1 .95 2.293M19.364 5.636a9 9 0 0 1 1.889 9.96M2 2l20 20",
      }),
      imported_2("path", {
        fill: "currentColor",
        d: "m7 7-.587.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298V11",
      }),
      imported_2("path", {
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        strokeWidth: "2",
        d: "m7 7-.587.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298V11M9.828 4.172A.686.686 0 0 1 11 4.657v.686",
      }),
    ],
  });
const local_8a4bf222 = ({ size: arg = 20 }) =>
  imported_2("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    fill: "none",
    viewBox: "0 0 24 24",
    children: [
      imported_2("path", {
        fill: "currentColor",
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        strokeWidth: "2",
        d: "M11 4.702a.706.706 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      }),
      imported_2("path", {
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        strokeWidth: "2",
        d: "M16 9a5 5 0 0 1 0 6M19.364 18.364a9 9 0 0 0 0-12.728",
      }),
    ],
  });
const local_427172f9 = ({ size: arg = 10, flipped: arg_2 = false }) => {
  const local = (arg * 8) / 10;
  return imported_2("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: local,
    height: arg,
    viewBox: "0 0 8 10",
    fill: "none",
    style: arg_2
      ? {
          transform: "scaleX(-1)",
        }
      : undefined,
    children: imported_2("path", {
      fill: "currentColor",
      d: "M0 10h8V0c-.083 6.101-3 8-8 10",
    }),
  });
};
const local_161eb131 = "c_wrap";
const local_83fe7087 = "c_img";
const local_99862b31 = "c_imgLoaded";
const local_672a1b2c = "c_overlay";
const local_ec362e2b = "c_btn";
const local_c6284533 = "c_progress";
const local_5edface8 = "c_ring";
const local_5463dd23 = "c_ringSpin";
const local_e391c35a = "c_cross";
const local_fd02a3a6 = {
  wrap: local_161eb131,
  img: local_83fe7087,
  imgLoaded: local_99862b31,
  overlay: local_672a1b2c,
  btn: local_ec362e2b,
  progress: local_c6284533,
  ring: local_5edface8,
  ringSpin: local_5463dd23,
  cross: local_e391c35a,
};
function fn_f24b0700({
  src: arg,
  thumbhash: arg_2,
  alt: arg_3 = "",
  className: arg_4,
  uploadProgress: arg_5,
  onCancel: arg_6,
  onClick: arg_7,
  refreshSrc: arg_8,
  pending: arg_9,
}) {
  const [local, local_2] = imported_3(false);
  const [local_3, local_4] = imported_3(false);
  const [local_5, local_6] = imported_3(null);
  const [local_7, local_8] = imported_3(false);
  const local_9 = imported_4(false);
  const local_10 = imported_5(() => imported_6(arg_2), [arg_2]);
  const local_11 = imported_4(null);
  const local_12 = imported_4(arg);
  imported_7(() => {
    if (local_12.current !== arg) {
      local_2(false);
      local_4(false);
      local_6(null);
      local_8(false);
      local_9.current = false;
      local_12.current = arg;
    }
  }, [arg]);
  const local_13 = local_5 ?? arg;
  imported_7(() => {
    const local = local_11.current;
    !local ||
      !local_13 ||
      (local.complete && local.naturalWidth > 0 && local_2(true));
  }, [local_13]);
  const local_14 = !!local_10 && !local;
  const local_15 = typeof arg_5 === "number";
  const local_16 =
    !local_15 && !local && !local_3 && !local_7 && (!!local_13 || !!arg_9);
  const local_17 = !local_15 && (local_3 || local_7) && !local;
  const local_18 = () => {
    local_4(true);
    arg_6?.();
  };
  const local_19 = () => {
    local_4(false);
    local_2(false);
    local_8(false);
    local_9.current = false;
    local_6(null);
  };
  const local_20 = () => {
    if (arg_8 && !local_9.current) {
      local_9.current = true;
      arg_8().then(
        (arg) => {
          if (arg && arg !== local_13) {
            local_6(arg);
          } else {
            local_8(true);
          }
        },
        () => local_8(true),
      );
      return;
    }
    local_8(true);
  };
  const local_21 = () => {
    if (local_17) {
      local_19();
    } else {
      arg_7?.();
    }
  };
  return imported_2("div", {
    className: `${local_fd02a3a6.wrap} ${arg_4 ?? ""}`,
    onClick: local_21,
    style: local_14
      ? {
          backgroundImage: `url(${local_10})`,
        }
      : undefined,
    children: [
      local_13 &&
        !local_3 &&
        !local_7 &&
        imported_2("img", {
          ref: local_11,
          src: local_13,
          alt: arg_3,
          loading: "lazy",
          draggable: false,
          className: `${local_fd02a3a6.img} ${local ? local_fd02a3a6.imgLoaded : ""}`,
          onLoad: () => local_2(true),
          onError: local_20,
        }),
      local_15 &&
        imported_2(fn_db5f53e6, {
          progress: arg_5,
          onCancel: local_18,
        }),
      local_16 &&
        imported_2(fn_db5f53e6, {
          progress: undefined,
          onCancel: local_18,
        }),
      local_17 &&
        imported_2(fn_7f9d2c89, {
          onRetry: local_19,
        }),
    ],
  });
}
const local_f06debfc = 40;
const local_f06debfc_2 = 16;
const local_f06debfc_3 = 4;
const local_7ea58f15 = 2 * Math.PI * local_f06debfc_2;
const local_bef81bd5 = local_f06debfc / 2;
function fn_7f9d2c89({ onRetry: arg }) {
  return imported_2("div", {
    className: local_fd02a3a6.overlay,
    children: imported_2("button", {
      type: "button",
      className: local_fd02a3a6.btn,
      onClick: (arg) => {
        arg.stopPropagation();
        arg();
      },
      "aria-label": "Скачать",
      children: imported_2("span", {
        className: local_fd02a3a6.cross,
        children: imported_2(fn_d4edad75, {}),
      }),
    }),
  });
}
function fn_d4edad75() {
  return imported_2("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": "true",
    children: imported_2("path", {
      d: "M12 4v12m0 0l-5-5m5 5l5-5M5 20h14",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    }),
  });
}
function fn_db5f53e6({ progress: arg, onCancel: arg_2 }) {
  const local = typeof arg === "number";
  const local_2 = local ? Math.max(0, Math.min(1, arg)) : 0;
  const local_3 = local_7ea58f15 * (1 - local_2);
  return imported_2("div", {
    className: local_fd02a3a6.overlay,
    children: [
      imported_2("button", {
        type: "button",
        className: local_fd02a3a6.btn,
        onClick: (arg) => {
          arg.stopPropagation();
          arg_2?.();
        },
        "aria-label": "Отменить",
        children: [
          imported_2("svg", {
            className: `${local_fd02a3a6.ring} ${local ? "" : local_fd02a3a6.ringSpin}`,
            width: local_f06debfc,
            height: local_f06debfc,
            viewBox: `0 0 ${local_f06debfc} ${local_f06debfc}`,
            "aria-hidden": "true",
            children: [
              imported_2("circle", {
                cx: local_bef81bd5,
                cy: local_bef81bd5,
                r: local_f06debfc_2,
                fill: "none",
                stroke: "rgba(255,255,255,0.25)",
                strokeWidth: local_f06debfc_3,
              }),
              imported_2("circle", {
                cx: local_bef81bd5,
                cy: local_bef81bd5,
                r: local_f06debfc_2,
                fill: "none",
                stroke: "#fff",
                strokeWidth: local_f06debfc_3,
                strokeLinecap: "round",
                strokeDasharray: local
                  ? local_7ea58f15
                  : `${local_7ea58f15 * 0.25} ${local_7ea58f15}`,
                strokeDashoffset: local ? local_3 : 0,
                transform: `rotate(-90 ${local_bef81bd5} ${local_bef81bd5})`,
              }),
            ],
          }),
          imported_2("span", {
            className: local_fd02a3a6.cross,
            children: imported_2(imported_8, {
              size: 12,
            }),
          }),
        ],
      }),
      local &&
        imported_2("span", {
          className: local_fd02a3a6.progress,
          role: "progressbar",
          "aria-label": "Загрузка изображения",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Math.round(local_2 * 100),
          children: [Math.round(local_2 * 100), "%"],
        }),
    ],
  });
}
const local_161eb131_2 = "c_wrap";
const local_97326966 = "c_dots";
const local_0a50781b = "c_dot";
const local_fe9ec23f = "c_label";
const local_760f4793 = {
  wrap: local_161eb131_2,
  dots: local_97326966,
  dot: local_0a50781b,
  label: local_fe9ec23f,
};
const local_b593d6aa = {
  typing: "печатает",
  record_voice: "записывает голосовое",
  record_video: "записывает видео",
  upload_photo: "отправляет фото",
  upload_video: "отправляет видео",
  upload_voice: "отправляет голосовое",
  upload_document: "отправляет файл",
};
const local_9b50572e = ({ chatId: arg, label: arg_2, dotsOnly: arg_3 }) => {
  const local = imported_9((arg) => arg.typingByChat[arg]);
  const local_2 = local?.expiresAt ?? 0;
  const [, local_3] = imported_3(0);
  imported_7(() => {
    const local = local_2 - Date.now();
    if (local <= 0) {
      return;
    }
    const local_2 = local_a3c1aa31.setTimeout(
      () => local_3((arg) => arg + 1),
      local + 50,
    );
    return () => local_a3c1aa31.clearTimeout(local_2);
  }, [local_2]);
  if (Date.now() >= local_2) {
    return null;
  }
  const local_4 = local?.action ?? "typing";
  const local_5 =
    local?.progress !== undefined && local_4.startsWith("upload_")
      ? ` (${Math.round(local.progress * 100)}%)`
      : "";
  const local_6 = (arg_2 ?? local_b593d6aa[local_4] ?? "печатает") + local_5;
  return imported_2("span", {
    className: local_760f4793.wrap,
    children: [
      imported_2("span", {
        className: local_760f4793.dots,
        "aria-hidden": true,
        children: [
          imported_2("span", {
            className: local_760f4793.dot,
          }),
          imported_2("span", {
            className: local_760f4793.dot,
          }),
          imported_2("span", {
            className: local_760f4793.dot,
          }),
        ],
      }),
      !arg_3 &&
        imported_2("span", {
          className: local_760f4793.label,
          children: local_6,
        }),
    ],
  });
};
function fn_24788646({
  src: arg,
  emoji: arg_2,
  name: arg_3,
  fallbackClass: arg_4,
}) {
  const [local, local_2] = imported_3(null);
  imported_7(() => local_2(null), [arg]);
  if (arg && arg !== local) {
    return imported_2("img", {
      src: arg,
      alt: "",
      onError: () => local_2(arg),
    });
  }
  return imported_2("span", {
    className: arg_4,
    children: arg_2 || arg_3.slice(0, 1).toUpperCase(),
  });
}
const local_ab7982d5 = "c_row";
const local_b26b5247 = "c_incoming";
const local_1370eb60 = "c_outgoing";
const local_9139eb1f = "c_menuOpen";
const local_cadb272e = "c_bubble";
const local_4811d0dc = "c_selected";
const local_a2d07167 = "c_selectMark";
const local_7ac5fcd0 = "c_meta";
const local_bf1ec6ae = "c_replyPreviewText";
const local_d33cfe9d = "c_searchHit";
const local_cb2c56fb = "c_replyIndicator";
const local_9954a627 = "c_selectMarkVisible";
const local_2f9f43c2 = "c_selecting";
const local_deab8c21 = "c_bubbleWrap";
const local_a439a4f5 = "c_bubbleFrameless";
const local_1d2f8d3d = "c_image";
const local_3bb83f26 = "c_bubbleSharedPost";
const local_95ed4c70 = "c_text";
const local_025b2576 = "c_bubbleIn";
const local_26f56522 = "c_bubbleCaption";
const local_b0dd9569 = "c_group_middle";
const local_036068c1 = "c_group_last";
const local_a7aa8d92 = "c_bubbleOut";
const local_0485895f = "c_group_solo";
const local_a2c4b113 = "c_group_first";
const local_3e8218a9 = "c_tail";
const local_c6bf619d = "c_messageLink";
const local_51ddd678 = "c_replyBlock";
const local_4c29661e = "c_forwardedHeader";
const local_98e4570b = "c_metaOverlay";
const local_15aa885a = "c_time";
const local_852526af = "c_edited";
const local_7130cad8 = "c_readStatus";
const local_9a293f69 = "c_readStatusRead";
const local_cebbdaa2 = "c_sendingStatus";
const local_720f0b27 = "c_sendingSpin";
const local_79eb19a5 = "c_failedStatus";
const local_2847465b = "c_sendFailure";
const local_44ac62a9 = "c_video";
const local_0b360b36 = "c_videoPreview";
const local_b308beca = "c_videoOpen";
const local_c1e123d3 = "c_spoiler";
const local_3b219dfa = "c_inlineCode";
const local_f82881db = "c_videoDuration";
const local_ab70c9b4 = "c_videoDownload";
const local_de86dcf0 = "c_videoPreviewFlush";
const local_e1eeb7cc = "c_videoFlushWrap";
const local_68bf22e7 = "c_videoPlayOverlay";
const local_24b9c46e = "c_audio";
const local_12a39283 = "c_audioMeta";
const local_e9471666 = "c_audioName";
const local_92eaeb68 = "c_audioSize";
const local_6442ad75 = "c_audioPlayer";
const local_3991c35f = "c_voice";
const local_1fbda046 = "c_voicePlay";
const local_8c16a15e = "c_voiceMeta";
const local_65189773 = "c_voiceWaveform";
const local_833c60f5 = "c_voiceBars";
const local_76ca6780 = "c_voiceBarsFill";
const local_a8c18d21 = "c_voiceBar";
const local_1e9dd61b = "c_voiceBarActive";
const local_54e3b6c4 = "c_voiceCaption";
const local_1c6684e9 = "c_file";
const local_8d9eea88 = "c_fileCircle";
const local_947365d4 = "c_fileCancelIcon";
const local_577ac1f8 = "c_fileBody";
const local_7075bc64 = "c_fileName";
const local_d568afac = "c_fileStem";
const local_d53d0d12 = "c_fileExtension";
const local_9ca9185c = "c_fileSize";
const local_ad01612d = "c_forwardedLabel";
const local_8b82c1f7 = "c_replyAccentBar";
const local_1b2f355a = "c_replyContent";
const local_5775474f = "c_replyAuthorName";
const local_9569cc81 = "c_replyBlockOut";
const local_86ef8673 = "c_replyBlockIn";
const local_47e750ae = "c_menuLayer";
const local_65b163ed = "c_menuPopIn";
const local_379b1bde = "c_menuPopOut";
const local_9c4ac826 = "c_reactionFooterMotion";
const local_bb678009 = "c_reactionFooterEntering";
const local_2aab111e = "c_reactionFooterClip";
const local_d4c2285a = "c_reactionFooterLeaving";
const local_91f88452 = "c_reactionFooter";
const local_88c6570b = "c_bubbleWithReactions";
const local_af03eca7 = "c_emojiText";
const local_ff187c21 = "c_bubbleEmoji";
const local_479a2f9d = "c_uploadOverlay";
const local_cdfd0d30 = "c_uploadCancel";
const local_d3345cf6 = "c_unavailableText";
const local_20966851 = "c_purchaseAction";
const local_a3ed720d = "c_giftNoticePin";
const local_53900a37 = {
  row: local_ab7982d5,
  incoming: local_b26b5247,
  outgoing: local_1370eb60,
  menuOpen: local_9139eb1f,
  bubble: local_cadb272e,
  selected: local_4811d0dc,
  selectMark: local_a2d07167,
  meta: local_7ac5fcd0,
  replyPreviewText: local_bf1ec6ae,
  searchHit: local_d33cfe9d,
  replyIndicator: local_cb2c56fb,
  selectMarkVisible: local_9954a627,
  selecting: local_2f9f43c2,
  bubbleWrap: local_deab8c21,
  bubbleFrameless: local_a439a4f5,
  image: local_1d2f8d3d,
  bubbleSharedPost: local_3bb83f26,
  text: local_95ed4c70,
  bubbleIn: local_025b2576,
  bubbleCaption: local_26f56522,
  group_middle: local_b0dd9569,
  group_last: local_036068c1,
  bubbleOut: local_a7aa8d92,
  group_solo: local_0485895f,
  group_first: local_a2c4b113,
  tail: local_3e8218a9,
  messageLink: local_c6bf619d,
  replyBlock: local_51ddd678,
  forwardedHeader: local_4c29661e,
  metaOverlay: local_98e4570b,
  time: local_15aa885a,
  edited: local_852526af,
  readStatus: local_7130cad8,
  readStatusRead: local_9a293f69,
  sendingStatus: local_cebbdaa2,
  sendingSpin: local_720f0b27,
  failedStatus: local_79eb19a5,
  sendFailure: local_2847465b,
  video: local_44ac62a9,
  videoPreview: local_0b360b36,
  videoOpen: local_b308beca,
  spoiler: local_c1e123d3,
  inlineCode: local_3b219dfa,
  videoDuration: local_f82881db,
  videoDownload: local_ab70c9b4,
  videoPreviewFlush: local_de86dcf0,
  videoFlushWrap: local_e1eeb7cc,
  videoPlayOverlay: local_68bf22e7,
  audio: local_24b9c46e,
  audioMeta: local_12a39283,
  audioName: local_e9471666,
  audioSize: local_92eaeb68,
  audioPlayer: local_6442ad75,
  voice: local_3991c35f,
  voicePlay: local_1fbda046,
  voiceMeta: local_8c16a15e,
  voiceWaveform: local_65189773,
  voiceBars: local_833c60f5,
  voiceBarsFill: local_76ca6780,
  voiceBar: local_a8c18d21,
  voiceBarActive: local_1e9dd61b,
  voiceCaption: local_54e3b6c4,
  file: local_1c6684e9,
  fileCircle: local_8d9eea88,
  fileCancelIcon: local_947365d4,
  fileBody: local_577ac1f8,
  fileName: local_7075bc64,
  fileStem: local_d568afac,
  fileExtension: local_d53d0d12,
  fileSize: local_9ca9185c,
  forwardedLabel: local_ad01612d,
  replyAccentBar: local_8b82c1f7,
  replyContent: local_1b2f355a,
  replyAuthorName: local_5775474f,
  replyBlockOut: local_9569cc81,
  replyBlockIn: local_86ef8673,
  menuLayer: local_47e750ae,
  menuPopIn: local_65b163ed,
  menuPopOut: local_379b1bde,
  reactionFooterMotion: local_9c4ac826,
  reactionFooterEntering: local_bb678009,
  reactionFooterClip: local_2aab111e,
  reactionFooterLeaving: local_d4c2285a,
  reactionFooter: local_91f88452,
  bubbleWithReactions: local_88c6570b,
  emojiText: local_af03eca7,
  bubbleEmoji: local_ff187c21,
  uploadOverlay: local_479a2f9d,
  uploadCancel: local_cdfd0d30,
  unavailableText: local_d3345cf6,
  purchaseAction: local_20966851,
  giftNoticePin: local_a3ed720d,
};
const local_8086138a = ({ read: arg, decorative: arg_2 = false }) =>
  imported_2("span", {
    role: arg_2 ? undefined : "img",
    "aria-hidden": arg_2 || undefined,
    "aria-label": arg_2 ? undefined : arg ? "Прочитано" : "Отправлено",
    className: `${local_53900a37.readStatus} ${arg ? local_53900a37.readStatusRead : ""}`,
    children: arg
      ? imported_2("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "16",
          height: "9",
          fill: "none",
          children: imported_2("path", {
            stroke: "currentColor",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeWidth: "2",
            d: "M10 1 4 8 1 5M15 1 9 8l-.5-.5",
          }),
        })
      : imported_2("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "11",
          height: "9",
          fill: "none",
          children: imported_2("path", {
            stroke: "currentColor",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeWidth: "2",
            d: "M10 1 4 8 1 5",
          }),
        }),
  });
function fn_11f9c045(arg, arg_2, arg_3, arg_4, arg_5) {
  const local = Math.max(0, arg_3.bottom - 8 - arg.bottom - 10);
  const local_2 = Math.max(0, arg.top - 10 - arg_3.top - 8);
  const local_3 = Math.max(0, arg_3.bottom - arg_3.top - 16);
  const local_4 = local >= arg_2.height;
  const local_5 = local_4 || local_2 >= arg_2.height;
  const local_6 = local_5 ? (local_4 ? local : local_2) : local_3;
  const local_7 = Math.min(arg_2.height, local_6);
  const local_8 = local_5
    ? local_4
      ? arg.bottom + 10
      : arg.top - 10 - local_7
    : (arg_5?.y ?? arg.top) + 10;
  const local_9 = Math.max(
    arg_3.top + 8,
    Math.min(local_8, arg_3.bottom - 8 - local_7),
  );
  const local_10 = arg_4 === "end" ? arg.right - arg_2.width : arg.left;
  const local_11 = Math.max(
    arg_3.left + 8,
    Math.min(local_10, arg_3.right - arg_2.width - 8),
  );
  return {
    top: local_9,
    left: local_11,
    maxHeight: local_6,
    origin: `${arg_4 === "end" ? "right" : "left"} ${local_5 && !local_4 ? "bottom" : "top"}`,
    visible: true,
  };
}
const local_f06debfc_4 = 8;
function fn_c96beb9e({
  open: arg,
  interactive: arg_2 = true,
  point: arg_3,
  menuRef: arg_4,
  anchorRef: arg_5,
  align: arg_6 = "start",
  onClose: arg_7,
}) {
  const [local, local_2] = imported_3(null);
  imported_10(() => {
    if (!arg || !arg_3) {
      local_2(null);
      return;
    }
    local_2({
      top: arg_3.y,
      left: arg_3.x,
      visible: false,
    });
  }, [arg, arg_3]);
  imported_10(() => {
    if (!local || local.visible || !arg_3) {
      return;
    }
    const local = arg_4.current;
    if (!local) {
      return;
    }
    if (arg_5?.current) {
      local_2(fn_97208bb6(arg_5.current, local, arg_6, arg_3));
      return;
    }
    const local_2 = local.offsetWidth;
    const local_3 = local.offsetHeight;
    const local_4 = local_a3c1aa31.innerWidth;
    const local_5 =
      local_a3c1aa31.visualViewport?.height ?? local_a3c1aa31.innerHeight;
    const local_6 = arg_3.x + local_2 > local_4 - local_f06debfc_4;
    const local_7 = arg_3.y + local_3 > local_5 - local_f06debfc_4;
    let local_8 = local_6 ? arg_3.x - local_2 : arg_3.x;
    let local_9 = local_7 ? arg_3.y - local_3 : arg_3.y;
    if (local_8 < local_f06debfc_4) {
      local_8 = local_f06debfc_4;
    }
    if (local_9 < local_f06debfc_4) {
      local_9 = local_f06debfc_4;
    }
    local_2({
      top: local_9,
      left: local_8,
      origin: `${local_6 ? "right" : "left"} ${local_7 ? "bottom" : "top"}`,
      visible: true,
      maxHeight: local_5 - local_f06debfc_4 * 2,
    });
  }, [local, arg_3, arg_4, arg_5, arg_6]);
  imported_7(() => {
    if (!arg) {
      return;
    }
    const local = (arg) => {
      if (!(
        arg.target instanceof Node && arg_4.current?.contains(arg.target)
      )) {
        arg_7();
      }
    };
    const local_2 = (arg) => {
      if (arg.target instanceof Node && arg_4.current?.contains(arg.target)) {
        return;
      }
      const local = arg_5?.current;
      const local_2 = arg_4.current;
      if (!local || !local.isConnected || !local_2 || !arg_3) {
        arg_7();
        return;
      }
      local_2(fn_97208bb6(local, local_2, arg_6, arg_3));
    };
    local_a3c1aa31.addEventListener("scroll", local_2, true);
    local_a3c1aa31.addEventListener("resize", local_2);
    local_a3c1aa31.addEventListener("wheel", local, {
      capture: true,
      passive: true,
    });
    local_a3c1aa31.addEventListener("touchmove", local, {
      capture: true,
      passive: true,
    });
    return () => {
      local_a3c1aa31.removeEventListener("scroll", local_2, true);
      local_a3c1aa31.removeEventListener("resize", local_2);
      local_a3c1aa31.removeEventListener("wheel", local, true);
      local_a3c1aa31.removeEventListener("touchmove", local, true);
    };
  }, [arg, arg_7, arg_4, arg_5, arg_6, arg_3]);
  imported_10(() => {
    if (!arg || !arg_2) {
      return;
    }
    const local = (arg) => {
      const local = arg.target;
      local &&
        ((arg_4.current && arg_4.current.contains(local)) ||
          (arg.preventDefault(),
          arg.stopPropagation(),
          arg.stopImmediatePropagation(),
          arg_7()));
    };
    document.addEventListener("click", local, true);
    return () => {
      document.removeEventListener("click", local, true);
    };
  }, [arg, arg_2, arg_7, arg_4]);
  imported_10(() => {
    if (!arg || !arg_2) {
      return;
    }
    const local = (arg) => {
      if (arg.key === "Escape") {
        arg.preventDefault();
        arg_7();
      }
    };
    document.addEventListener("keydown", local);
    return () => document.removeEventListener("keydown", local);
  }, [arg, arg_2, arg_7]);
  imported_10(() => {
    if (!arg || !arg_4.current || !arg_3) {
      return;
    }
    const local = () => {
      const local = arg_4.current;
      if (!local) {
        return;
      }
      if (arg_5?.current) {
        local_2(fn_97208bb6(arg_5.current, local, arg_6, arg_3));
        return;
      }
      const local_2 =
        local_a3c1aa31.visualViewport?.height ?? local_a3c1aa31.innerHeight;
      local_2((arg) => ({
        ...arg,
        visible: true,
        maxHeight: local_2 - local_f06debfc_4 * 2,
        left: Math.max(
          local_f06debfc_4,
          Math.min(
            arg_3.x,
            local_a3c1aa31.innerWidth - local.offsetWidth - local_f06debfc_4,
          ),
        ),
        top: Math.max(
          local_f06debfc_4,
          Math.min(arg_3.y, local_2 - local.offsetHeight - local_f06debfc_4),
        ),
      }));
    };
    const local_2 = new ResizeObserver(local);
    local_2.observe(arg_4.current);
    if (arg_5?.current) {
      local_2.observe(arg_5.current);
    }
    local_a3c1aa31.visualViewport?.addEventListener("resize", local);
    return () => {
      local_2.disconnect();
      local_a3c1aa31.visualViewport?.removeEventListener("resize", local);
    };
  }, [arg, arg_4, arg_3, local?.visible, arg_5, arg_6]);
  return local;
}
function fn_97208bb6(arg, arg_2, arg_3, arg_4) {
  const local = local_a3c1aa31.visualViewport;
  const local_2 = local?.offsetLeft ?? 0;
  const local_3 = local?.offsetTop ?? 0;
  const local_4 = {
    left: local_2,
    top: local_3,
    right: local_2 + (local?.width ?? local_a3c1aa31.innerWidth),
    bottom: local_3 + (local?.height ?? local_a3c1aa31.innerHeight),
  };
  const local_5 = arg.closest("[data-message-list]");
  if (local_5) {
    const local = local_5.getBoundingClientRect();
    local_4.left = Math.max(local_4.left, local.left);
    local_4.right = Math.min(local_4.right, local.right);
    local_4.top = Math.max(
      local_4.top,
      local.top + (parseFloat(getComputedStyle(local_5).paddingTop) || 0),
    );
    local_4.bottom = Math.min(local_4.bottom, local.bottom);
    const local_2 = local_5.parentElement?.querySelector(
      "[data-chat-composer]",
    );
    if (local_2) {
      local_4.bottom = Math.min(
        local_4.bottom,
        local_2.getBoundingClientRect().top,
      );
    }
    local_4.top = Math.min(
      local_4.top,
      local_4.bottom - local_f06debfc_4 * 2 - 1,
    );
  }
  return fn_11f9c045(
    arg.getBoundingClientRect(),
    {
      width: arg_2.offsetWidth,
      height: Math.max(arg_2.offsetHeight, arg_2.scrollHeight),
    },
    local_4,
    arg_3,
    arg_4,
  );
}
const local_19c27dce = "c_menu";
const local_dbbe84df = "c_menuIn";
const local_8c89be30 = "c_menuOut";
const local_4474a6b6 = "c_item";
const local_51502ddc = "c_itemDanger";
const local_2d84c379 = {
  menu: local_19c27dce,
  menuIn: local_dbbe84df,
  menuOut: local_8c89be30,
  item: local_4474a6b6,
  itemDanger: local_51502ddc,
};
const local_685c5f57 = ({ size: arg = 18 }) =>
  imported_2("svg", {
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    children: [
      imported_2("path", {
        d: "M14 4l6 6-9 9H5v-6l9-9z",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinejoin: "round",
      }),
      imported_2("path", {
        d: "M11 7l6 6",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
      }),
    ],
  });
const local_65ea0e17 = ({
  x: arg,
  y: arg_2,
  closing: arg_3,
  isPinned: arg_4,
  isMuted: arg_5,
  isUnread: arg_6 = false,
  isGroup: arg_7,
  readOnly: arg_8 = false,
  onAction: arg_9,
  onClose: arg_10,
}) => {
  imported_7(() => {
    const local = (arg) => {
      if (arg.key === "Escape") {
        arg_10();
      }
    };
    local_a3c1aa31.addEventListener("keydown", local);
    return () => {
      local_a3c1aa31.removeEventListener("keydown", local);
    };
  }, [arg_10]);
  const local = imported_4(null);
  const local_2 = imported_5(
    () => ({
      x: arg,
      y: arg_2,
    }),
    [arg, arg_2],
  );
  const local_3 = fn_c96beb9e({
    open: true,
    interactive: !arg_3,
    point: local_2,
    menuRef: local,
    onClose: arg_10,
  });
  imported_7(() => {
    local_3?.visible &&
      !arg_3 &&
      local.current?.querySelector("button:not(:disabled)")?.focus({
        preventScroll: true,
      });
  }, [local_3?.visible, arg_3]);
  return imported_11(
    imported_2("div", {
      ref: local,
      "data-chat-menu": true,
      role: "menu",
      "aria-label": "Действия с чатом",
      inert: !!arg_3 || !local_3?.visible,
      "aria-hidden": !!arg_3 || !local_3?.visible,
      onKeyDown: (arg) => {
        if (arg.key === "Escape") {
          arg.preventDefault();
          arg.stopPropagation();
          arg_10();
          return;
        }
        if (!["Tab", "ArrowDown", "ArrowUp", "Home", "End"].includes(arg.key)) {
          return;
        }
        const local = [
          ...arg.currentTarget.querySelectorAll("button:not(:disabled)"),
        ];
        if (!local.length) {
          return;
        }
        const local_2 = local.indexOf(document.activeElement);
        const local_3 =
          arg.key === "ArrowUp" || (arg.key === "Tab" && arg.shiftKey);
        const local_4 =
          arg.key === "Home"
            ? 0
            : arg.key === "End"
              ? local.length - 1
              : (local_2 + (local_3 ? -1 : 1) + local.length) % local.length;
        arg.preventDefault();
        arg.stopPropagation();
        local[local_4].focus({
          preventScroll: true,
        });
        local[local_4].scrollIntoView({
          block: "nearest",
        });
      },
      className: `${local_2d84c379.menu} ${arg_3 ? local_2d84c379.menuOut : local_3?.visible ? local_2d84c379.menuIn : ""} ym-hide-content`,
      style: {
        position: "fixed",
        top: local_3?.top ?? "auto",
        left: local_3?.left ?? "auto",
        visibility: local_3?.visible ? "visible" : "hidden",
        transformOrigin: local_3?.origin ?? "left top",
        zIndex: 1000,
        margin: 0,
      },
      children: [
        !arg_6 &&
          imported_2("button", {
            role: "menuitem",
            type: "button",
            className: local_2d84c379.item,
            onClick: () => arg_9("markUnread"),
            children: [
              imported_2(imported_147, {
                size: 18,
              }),
              imported_2("span", {
                children: "Пометить непрочитанным",
              }),
            ],
          }),
        arg_6 &&
          imported_2("button", {
            role: "menuitem",
            type: "button",
            className: local_2d84c379.item,
            onClick: () => arg_9("markRead"),
            children: [
              imported_2(imported_147, {
                size: 18,
              }),
              imported_2("span", {
                children: "Пометить прочитанным",
              }),
            ],
          }),
        imported_2("button", {
          role: "menuitem",
          type: "button",
          className: local_2d84c379.item,
          onClick: () => arg_9("togglePin"),
          children: [
            imported_2(imported_12, {
              size: 18,
            }),
            imported_2("span", {
              children: arg_4 ? "Открепить" : "Закрепить",
            }),
          ],
        }),
        imported_2("button", {
          role: "menuitem",
          type: "button",
          className: local_2d84c379.item,
          onClick: () => arg_9("toggleMute"),
          children: [
            arg_5
              ? imported_2(local_8a4bf222, {
                  size: 18,
                })
              : imported_2(local_9e4f7a09, {
                  size: 18,
                }),
            imported_2("span", {
              children: arg_5
                ? "Включить уведомления"
                : "Выключить уведомления",
            }),
          ],
        }),
        imported_2("button", {
          role: "menuitem",
          type: "button",
          className: local_2d84c379.item,
          onClick: () => arg_9("clearHistory"),
          children: [
            imported_2(local_685c5f57, {
              size: 18,
            }),
            imported_2("span", {
              children: "Очистить историю",
            }),
          ],
        }),
        imported_2("button", {
          role: "menuitem",
          type: "button",
          className: `${local_2d84c379.item} ${local_2d84c379.itemDanger}`,
          onClick: () => arg_9("deleteSelf"),
          children: [
            imported_2(imported_13, {
              size: 18,
            }),
            imported_2("span", {
              children: "Удалить у себя",
            }),
          ],
        }),
        !arg_7 &&
          !arg_8 &&
          imported_2("button", {
            role: "menuitem",
            type: "button",
            className: `${local_2d84c379.item} ${local_2d84c379.itemDanger}`,
            onClick: () => arg_9("deleteAll"),
            children: [
              imported_2(imported_13, {
                size: 18,
              }),
              imported_2("span", {
                children: "Удалить у всех",
              }),
            ],
          }),
      ],
    }),
    document.body,
  );
};
const local_f06debfc_5 = 130;
function fn_b6b32acb({ open: arg, onClosed: arg_2 }) {
  const [local, local_2] = imported_3(false);
  const local_3 = imported_4(null);
  const local_4 = imported_14(() => {
    if (local_3.current == null) {
      local_2(true);
      local_3.current = local_a3c1aa31.setTimeout(() => {
        local_3.current = null;
        arg_2();
      }, local_f06debfc_5);
    }
  }, [arg_2]);
  const local_5 = imported_14(() => {
    if (local_3.current != null) {
      clearTimeout(local_3.current);
      local_3.current = null;
    }
    local_2(false);
  }, []);
  imported_7(() => {
    if (!arg) {
      if (local_3.current != null) {
        clearTimeout(local_3.current);
        local_3.current = null;
      }
      local_2(false);
    }
  }, [arg]);
  return {
    closing: local,
    requestClose: local_4,
    cancelClose: local_5,
  };
}
const local_e9ccbd22 = "c_list";
const local_bae3fad6 = "c_collapsedOnMobile";
const local_c5963fb9 = "c_filters";
const local_f1c23efb = "c_header";
const local_85b1b822 = "c_backButton";
const local_9d9cf508 = "c_title";
const local_98b78012 = "c_newMessage";
const local_0d460c35 = "c_searchField";
const local_89923dfc = "c_searchIcon";
const local_7fe71380 = "c_searchInput";
const local_119f77f9 = "c_empty";
const local_0cde6967 = "c_items";
const local_4474a6b6_2 = "c_item";
const local_804c02e7 = "c_itemActive";
const local_fd16fb27 = "c_avatarWrap";
const local_5d627137 = "c_avatar";
const local_3bd34cdd = "c_avatarFallback";
const local_0186644c = "c_onlineDot";
const local_4d84dbb6 = "c_content";
const local_40d259bf = "c_topRow";
const local_8d0c49b2 = "c_name";
const local_72bca2d2 = "c_nameText";
const local_a15c6618 = "c_identityName";
const local_15aa885a_2 = "c_time";
const local_f825f509 = "c_bottomRow";
const local_9c18575c = "c_preview";
const local_134f481a = "c_lastMessageStatus";
const local_2847465b_2 = "c_sendFailure";
const local_111bfc92 = "c_badge";
const local_a8cde288 = "c_mutedIcon";
const local_51574283 = "c_pinIcon";
const local_2ebffe32 = "c_stateBox";
const local_ee7a6f6b = "c_spinner";
const local_bd25de1e = "c_stateTitle";
const local_fb012f4e = "c_stateHint";
const local_5e8e6f73 = "c_retryButton";
const local_288346ca = "c_sectionTitle";
const local_63ffbff0 = "c_clearSearch";
const local_1cafb835 = "c_resultHint";
const local_16f723a5 = "c_draftLabel";
const local_515efb89 = "c_messageResults";
const local_b0c2d2a9 = "c_messageResult";
const local_d0db9240 = "c_notificationButton";
const local_ed4eb119 = {
  list: local_e9ccbd22,
  collapsedOnMobile: local_bae3fad6,
  filters: local_c5963fb9,
  header: local_f1c23efb,
  backButton: local_85b1b822,
  title: local_9d9cf508,
  newMessage: local_98b78012,
  searchField: local_0d460c35,
  searchIcon: local_89923dfc,
  searchInput: local_7fe71380,
  empty: local_119f77f9,
  items: local_0cde6967,
  item: local_4474a6b6_2,
  itemActive: local_804c02e7,
  avatarWrap: local_fd16fb27,
  avatar: local_5d627137,
  avatarFallback: local_3bd34cdd,
  onlineDot: local_0186644c,
  content: local_4d84dbb6,
  topRow: local_40d259bf,
  name: local_8d0c49b2,
  nameText: local_72bca2d2,
  identityName: local_a15c6618,
  time: local_15aa885a_2,
  bottomRow: local_f825f509,
  preview: local_9c18575c,
  lastMessageStatus: local_134f481a,
  sendFailure: local_2847465b_2,
  badge: local_111bfc92,
  mutedIcon: local_a8cde288,
  pinIcon: local_51574283,
  stateBox: local_2ebffe32,
  spinner: local_ee7a6f6b,
  stateTitle: local_bd25de1e,
  stateHint: local_fb012f4e,
  retryButton: local_5e8e6f73,
  sectionTitle: local_288346ca,
  clearSearch: local_63ffbff0,
  resultHint: local_1cafb835,
  draftLabel: local_16f723a5,
  messageResults: local_515efb89,
  messageResult: local_b0c2d2a9,
  notificationButton: local_d0db9240,
};
const local_a1e12a9e = new Set();
class clazz_cb0f2903 extends Map {
  set(arg, arg_2) {
    if (this.get(arg) === arg_2) {
      return this;
    }
    super.set(arg, arg_2);
    for (const local of local_a1e12a9e) {
      local();
    }
    return this;
  }
  delete(arg) {
    const local = super.delete(arg);
    if (local) {
      for (const local of local_a1e12a9e) {
        local();
      }
    }
    return local;
  }
  clear() {
    super.clear();
    for (const local of local_a1e12a9e) {
      local();
    }
  }
}
const local_a1e12a9e_2 = new clazz_cb0f2903();
function fn_98d4f11f(arg) {
  const [, local] = imported_3(0);
  const local_2 = local_a1e12a9e_2.get(arg) ?? "";
  imported_7(() => {
    let local = local_2;
    const local_2 = () => {
      const local = local_a1e12a9e_2.get(arg) ?? "";
      if (local !== local) {
        local = local;
        local((arg) => arg + 1);
      }
    };
    local_a1e12a9e.add(local_2);
    local_2();
    return () => local_a1e12a9e.delete(local_2);
  }, [arg]);
  return local_2;
}
function fn_13c0682d() {
  const local = imported_4(null);
  const [local_2, local_3] = imported_3(false);
  imported_7(() => {
    if (!local.current || typeof IntersectionObserver === "undefined") {
      local_3(true);
      return;
    }
    const local = new IntersectionObserver(
      ([arg]) => local_3(arg.isIntersecting),
      {
        rootMargin: "160px 0px",
      },
    );
    local.observe(local.current);
    return () => local.disconnect();
  }, []);
  return {
    ref: local,
    visible: local_2,
  };
}
const local_f06debfc_6 = 500;
const local_caf32007 = ({ chat: arg, active: arg_2, onClick: arg_3 }) => {
  const {
    user: local,
    lastMessage: local_2,
    unreadCount: local_3,
    isPinned: local_4,
    isMuted: local_5,
  } = arg;
  const local_6 = imported_15(arg);
  const local_7 = fn_98d4f11f(arg.id);
  const { ref: local_8, visible: local_9 } = fn_13c0682d();
  const local_10 = imported_144(
    arg.isGroup || local.deleted ? null : local.id,
    local_9,
    false,
  );
  imported_7(() => {
    if (!local_9 || local_a1e12a9e_2.has(arg.id)) {
      return;
    }
    const local = imported_18();
    let local_2 = false;
    imported_16.loadDraft(arg.id).then((arg) => {
      if (!local_2 && imported_17(local) && !local_a1e12a9e_2.has(arg.id)) {
        local_a1e12a9e_2.set(arg.id, arg ?? "");
      }
    });
    return () => {
      local_2 = true;
    };
  }, [arg.id, local_9]);
  const local_11 = imported_9(
    (arg) =>
      arg.messagesByChat?.[arg.id]?.some(
        (arg) => arg._sendStatus === "failed",
      ) ?? false,
  );
  const local_12 = imported_9(
    (arg) => arg.isAtLiveBottomByChat?.[arg.id] ?? false,
  );
  const [local_13, local_14] = imported_3(
    () =>
      typeof document !== "undefined" &&
      !document.hidden &&
      document.hasFocus(),
  );
  imported_7(() => {
    if (!arg_2) {
      return;
    }
    const local = () => local_14(!document.hidden && document.hasFocus());
    local();
    local_a3c1aa31.addEventListener("focus", local);
    local_a3c1aa31.addEventListener("blur", local);
    document.addEventListener("visibilitychange", local);
    return () => {
      local_a3c1aa31.removeEventListener("focus", local);
      local_a3c1aa31.removeEventListener("blur", local);
      document.removeEventListener("visibilitychange", local);
    };
  }, [arg_2]);
  const local_15 = arg_2 && local_12 && local_13 ? 0 : local_3;
  const local_16 = imported_9(
    (arg) => arg.typingByChat[arg.id]?.expiresAt ?? 0,
  );
  const [local_17, local_18] = imported_3(false);
  imported_7(() => {
    const local = local_16 - Date.now();
    local_18(local > 0);
    if (local <= 0) {
      return;
    }
    const local_2 = local_a3c1aa31.setTimeout(
      () => local_18(false),
      local + 50,
    );
    return () => local_a3c1aa31.clearTimeout(local_2);
  }, [local_16]);
  const local_19 = imported_9((arg) => arg.togglePinned);
  const local_20 = imported_9((arg) => arg.toggleMuted);
  const local_21 = imported_9((arg) => arg.clearChatHistory);
  const local_22 = imported_9((arg) => arg.deleteChat);
  const [local_23, local_24] = imported_3(null);
  const {
    closing: local_25,
    requestClose: local_26,
    cancelClose: local_27,
  } = fn_b6b32acb({
    open: local_23 !== null,
    onClosed: () => local_24(null),
  });
  const local_28 = imported_4(false);
  imported_7(() => {
    local_28.current &&
      !local_23 &&
      (document.activeElement === document.body ||
        document.activeElement?.closest("[data-chat-menu]")) &&
      local_8.current?.focus({
        preventScroll: true,
      });
    local_28.current = !!local_23;
  }, [local_23]);
  const local_29 = imported_4(null);
  const local_30 = imported_4(false);
  const local_31 = imported_4(false);
  const local_32 = (arg, arg_2) => {
    local_27();
    local_24({
      x: arg,
      y: arg_2,
    });
  };
  const local_33 = (arg) => {
    arg.preventDefault();
    local_32(arg.clientX, arg.clientY);
  };
  const local_34 = (arg) => {
    if (arg.pointerType !== "touch") {
      return;
    }
    local_30.current = false;
    const local = arg.clientX;
    const local_2 = arg.clientY;
    local_29.current = local_a3c1aa31.setTimeout(() => {
      local_30.current = true;
      local_32(local, local_2);
    }, local_f06debfc_6);
  };
  const local_35 = () => {
    if (local_29.current !== null) {
      local_a3c1aa31.clearTimeout(local_29.current);
      local_29.current = null;
    }
  };
  const local_36 = (arg) => {
    if (!(
      arg.button !== 0 ||
      arg.ctrlKey ||
      arg.metaKey ||
      arg.shiftKey ||
      arg.altKey
    )) {
      arg.preventDefault();
      if (local_30.current) {
        local_30.current = false;
        return;
      }
      arg_3();
    }
  };
  const local_37 = async (arg) => {
    local_26();
    if (arg === "markUnread") {
      if (local_31.current) {
        return;
      }
      const local = imported_18();
      local_31.current = true;
      try {
        if (arg_2) {
          await imported_9.getState().setActiveChat(null);
          imported_24("/chats");
        }
        await imported_25.markUnread(arg.id);
        if (imported_17(local)) {
          await imported_9.getState().loadChats();
        }
      } catch {
        if (imported_17(local)) {
          imported_26.error("Не удалось отметить чат непрочитанным");
        }
      } finally {
        local_31.current = false;
      }
    } else if (arg === "markRead") {
      if (local_31.current) {
        return;
      }
      const local = imported_18();
      local_31.current = true;
      try {
        if (arg.isRequest) {
          await imported_25.acceptRequest(arg.id);
          await imported_9.getState().loadChats();
        }
        const local = await imported_25.getMessages(arg.id, {
          limit: 1,
          skipErrorToast: true,
        });
        if (!imported_17(local)) {
          return;
        }
        const local_2 = local.messages[0]?.message_id;
        if (local_2) {
          await imported_9.getState().markRead(arg.id, local_2);
        } else {
          await imported_9.getState().loadChats();
        }
      } catch {
        if (imported_17(local)) {
          imported_26.error("Не удалось отметить чат прочитанным");
        }
      } finally {
        local_31.current = false;
      }
    } else {
      switch (arg) {
        case "togglePin":
          local_19(arg.id);
          break;
        case "toggleMute":
          local_20(arg.id);
          break;
        case "clearHistory":
          if (
            local_a3c1aa31.confirm(
              "Очистить историю чата? Сообщения у вас будут удалены.",
            )
          ) {
            local_21(arg.id, false);
          }
          break;
        case "deleteSelf":
          if (
            local_a3c1aa31.confirm("Удалить чат? Он исчезнет только у вас.")
          ) {
            local_22(arg.id, false);
          }
          break;
        default:
          if (
            arg === "deleteAll" &&
            local_a3c1aa31.confirm(
              `Удалить чат у обоих? Он исчезнет и у ${local.name}.`,
            )
          ) {
            local_22(arg.id, true);
          }
      }
    }
  };
  return imported_2(imported_22, {
    children: [
      imported_2("a", {
        ref: local_8,
        "data-chat-id": arg.id,
        href: `/chats/${encodeURIComponent(arg.id)}`,
        "aria-current": arg_2 ? "page" : undefined,
        "aria-haspopup": "menu",
        "aria-expanded": !!local_23,
        onKeyDown: (arg) => {
          if (
            arg.key !== "ContextMenu" &&
            !(arg.shiftKey && arg.key === "F10")
          ) {
            return;
          }
          arg.preventDefault();
          const local = arg.currentTarget.getBoundingClientRect();
          local_32(local.right - 12, local.top + 12);
        },
        className: `${local_ed4eb119.item} ${arg_2 ? local_ed4eb119.itemActive : ""}`,
        onClick: local_36,
        onContextMenu: local_33,
        onPointerDown: local_34,
        onPointerUp: local_35,
        onPointerCancel: local_35,
        onPointerLeave: local_35,
        children: [
          imported_2("div", {
            className: local_ed4eb119.avatarWrap,
            children: [
              imported_2("div", {
                className: local_ed4eb119.avatar,
                "aria-hidden": true,
                children: imported_2(fn_24788646, {
                  src: local_6 ? imported_19 : local.avatar,
                  emoji: local_6 ? undefined : local.avatarEmoji,
                  name: local_6 ? "ИТД" : local.name,
                  fallbackClass: local_ed4eb119.avatarFallback,
                }),
              }),
              !local_6 &&
                local.online &&
                imported_2("span", {
                  className: local_ed4eb119.onlineDot,
                  role: "img",
                  "aria-label": "В сети",
                }),
            ],
          }),
          imported_2("div", {
            className: local_ed4eb119.content,
            children: [
              imported_2("div", {
                className: local_ed4eb119.topRow,
                children: [
                  imported_2("span", {
                    className: local_ed4eb119.name,
                    children: [
                      imported_2(imported_20, {
                        userId:
                          arg.isGroup || local.deleted ? undefined : local.id,
                        name: local_6 ? "ИТД" : local.name,
                        size: "sm",
                        className: `${local_ed4eb119.nameText} ${local_ed4eb119.identityName}`,
                        verified:
                          local_6 ||
                          (!local.deleted &&
                            (local_10?.verified ??
                              local_10?.isVerified ??
                              local.verified)),
                        pin: local.deleted ? null : local_10?.pin,
                        hasNuksta: local_10?.hasNuksta,
                      }),
                      local_5 &&
                        imported_2("span", {
                          className: local_ed4eb119.mutedIcon,
                          "aria-label": "Уведомления выключены",
                          children: imported_2(local_9e4f7a09, {
                            size: 14,
                          }),
                        }),
                    ],
                  }),
                  local_2 &&
                    imported_2("span", {
                      className: local_ed4eb119.time,
                      children: imported_21(local_2.createdAt),
                    }),
                ],
              }),
              imported_2("div", {
                className: local_ed4eb119.bottomRow,
                children: [
                  imported_2("span", {
                    className: local_ed4eb119.preview,
                    children: local_7.trim()
                      ? imported_2(imported_22, {
                          children: [
                            imported_2("span", {
                              className: local_ed4eb119.draftLabel,
                              children: "Черновик: ",
                            }),
                            local_7
                              .replace(/\s+/g, "./a7e1ade143c9874179b.js")
                              .trim(),
                          ],
                        })
                      : local_17 && !local_6
                        ? imported_2(local_9b50572e, {
                            chatId: arg.id,
                          })
                        : `${local_2?.isOutgoing ? "Вы: " : ""}${local_2?.text || (local_2 ? "📎 Вложение" : "Нет сообщений")}`,
                  }),
                  local_15 && local_15 > 0
                    ? imported_2("span", {
                        className: local_ed4eb119.badge,
                        role: "img",
                        "aria-label": `Непрочитанных сообщений: ${local_15}`,
                        children: local_15 > 99 ? "99+" : local_15,
                      })
                    : local_4
                      ? imported_2("span", {
                          className: local_ed4eb119.pinIcon,
                          "aria-label": "Закреплён",
                          children: imported_2(imported_12, {
                            size: 14,
                          }),
                        })
                      : null,
                  local_11 &&
                    imported_2("span", {
                      className: local_ed4eb119.sendFailure,
                      role: "img",
                      "aria-label": "Есть неотправленные сообщения",
                      title: "Есть неотправленные сообщения",
                      children: imported_2(imported_23, {
                        size: 18,
                      }),
                    }),
                  !local_11 &&
                    !local_17 &&
                    local_2?.isOutgoing &&
                    !local_2.isPending &&
                    imported_2("span", {
                      className: local_ed4eb119.lastMessageStatus,
                      role: "img",
                      "aria-label": local_2.isRead ? "Прочитано" : "Отправлено",
                      children: imported_2(local_8086138a, {
                        read: !!local_2.isRead,
                        decorative: true,
                      }),
                    }),
                ],
              }),
            ],
          }),
        ],
      }),
      local_23 &&
        imported_2(local_65ea0e17, {
          x: local_23.x,
          y: local_23.y,
          closing: local_25,
          isPinned: !!local_4,
          isMuted: !!local_5,
          isUnread: (local_3 ?? 0) > 0,
          isGroup: !!arg.isGroup,
          readOnly: local_6,
          onAction: local_37,
          onClose: local_26,
        }),
    ],
  });
};
function fn_6c00c2aa() {
  const [local, local_2] = imported_3(imported_28);
  const [local_3, local_4] = imported_3(false);
  const local_5 = imported_4(false);
  imported_7(() => {
    const local = () => {
      const local = imported_28();
      local_2(local);
      if (!local) {
        imported_29();
      }
    };
    const local_2 = (arg) => {
      if (arg.key === imported_30 || arg.key === null) {
        local();
      }
    };
    local_a3c1aa31.addEventListener("focus", local);
    local_a3c1aa31.addEventListener("storage", local_2);
    local_a3c1aa31.addEventListener(imported_27, local);
    document.addEventListener("visibilitychange", local);
    let local_3 = false;
    let local_4;
    if (navigator.permissions?.query) {
      navigator.permissions
        .query({
          name: "notifications",
        })
        .then((arg) => {
          if (!local_3) {
            local_4 = arg;
            local_4.addEventListener("change", local);
            local();
          }
        })
        .catch(() => {});
    }
    return () => {
      local_3 = true;
      local_4?.removeEventListener("change", local);
      local_a3c1aa31.removeEventListener("focus", local);
      local_a3c1aa31.removeEventListener("storage", local_2);
      local_a3c1aa31.removeEventListener(imported_27, local);
      document.removeEventListener("visibilitychange", local);
    };
  }, []);
  if (typeof Notification === "undefined") {
    return null;
  }
  const local_6 = async () => {
    if (!local_5.current) {
      if (imported_28()) {
        imported_32(false);
        local_2(false);
        imported_26.success("Уведомления браузера выключены");
        return;
      }
      local_5.current = true;
      local_4(true);
      try {
        const local =
          Notification.permission === "granted"
            ? "granted"
            : await Notification.requestPermission();
        if (local === "granted") {
          imported_32(true);
          local_2(true);
          imported_26.success("Уведомления браузера включены");
        } else {
          local_2(false);
          if (local === "denied") {
            imported_26.error("Разрешите уведомления в настройках браузера");
          }
        }
      } catch {
        local_2(false);
        imported_26.error("Браузер не разрешил включить уведомления");
      } finally {
        local_5.current = false;
        local_4(false);
      }
    }
  };
  return imported_2("button", {
    type: "button",
    className: local_ed4eb119.notificationButton,
    "aria-label": "Уведомления браузера",
    "aria-pressed": local,
    disabled: local_3,
    title: local
      ? "Выключить уведомления браузера"
      : "Включить уведомления браузера",
    onClick: () => {
      local_6();
    },
    children: imported_2(imported_31, {
      size: 18,
    }),
  });
}
const local_0a00651f = () => ({
  index: 0,
  before: {},
  done: [],
});
async function fn_f52021c2(arg, arg_2, arg_3, arg_4, arg_5, arg_6 = 5) {
  const local = {
    index: arg_3.index,
    before: {
      ...arg_3.before,
    },
    done: [...arg_3.done],
  };
  const local_2 = new Set(local.done);
  const local_3 = [];
  let local_4 = 0;
  if (imported_33(arg.trim()).length < 2) {
    return {
      hits: local_3,
      next: local,
      scanned: local_4,
      cancelled: !arg_5(),
      complete: true,
    };
  }
  for (
    let local = 0;
    local < arg_6 && arg_2.some((arg) => !local_2.has(arg));
    local++
  ) {
    if (!arg_5()) {
      return {
        hits: [],
        next: arg_3,
        scanned: local_4,
        cancelled: true,
        complete: false,
      };
    }
    while (local_2.has(arg_2[local.index % arg_2.length])) {
      local.index++;
    }
    const local = arg_2[local.index++ % arg_2.length];
    const local_2 = local.before[local];
    const local_3 = await arg_4(local, local_2);
    if (!arg_5()) {
      return {
        hits: [],
        next: arg_3,
        scanned: local_4,
        cancelled: true,
        complete: false,
      };
    }
    local_4 += local_3.scanned;
    for (const local of local_3.results) {
      local_3.push({
        chatId: local,
        message: {
          message_id: local.message_id,
          created_at: local.created_at,
          sender_id: local.sender_id,
          text: local.snippet,
        },
      });
    }
    if (!local_3.next_before) {
      local_2.add(local);
      local.done.push(local);
    } else if (local_3.next_before === local_2) {
      throw Error("История не продвигается. Повторите поиск");
    } else {
      local.before[local] = local_3.next_before;
    }
  }
  return {
    hits: local_3,
    next: local,
    scanned: local_4,
    cancelled: false,
    complete: arg_2.every((arg) => local_2.has(arg)),
  };
}
function fn_5e7bd930({ query: arg, chats: arg_2 }) {
  const [local, local_2] = imported_3([]);
  const [local_3, local_4] = imported_3(false);
  const [local_5, local_6] = imported_3(false);
  const [local_7, local_8] = imported_3("");
  const [local_9, local_10] = imported_3(0);
  const local_11 = imported_4(local_0a00651f());
  const local_12 = imported_4();
  const local_13 = imported_4(0);
  const local_14 = imported_4(false);
  const local_15 = arg_2.map((arg) => arg.id);
  const local_16 = local_15.join(",");
  const local_17 = async () => {
    if (local_14.current) {
      return;
    }
    local_14.current = true;
    local_4(true);
    local_8("");
    const local = local_13.current;
    const local_2 = imported_18();
    const local_3 = new AbortController();
    local_12.current = local_3;
    const local_4 = () =>
      local === local_13.current &&
      imported_17(local_2) &&
      !local_3.signal.aborted;
    try {
      const local = await fn_f52021c2(
        arg,
        local_15,
        local_11.current,
        (arg, arg_2) =>
          imported_25.searchMessages(
            arg,
            arg.trim(),
            {
              before: arg_2,
              limit: 50,
            },
            local_3.signal,
          ),
        local_4,
      );
      if (!local_4() || local.cancelled) {
        return;
      }
      local_11.current = local.next;
      local_6(local.complete);
      local_2((arg) => {
        const local = new Map(
          arg.map((arg) => [`${arg.chatId}:${arg.message.message_id}`, arg]),
        );
        for (const local of local.hits) {
          local.set(`${local.chatId}:${local.message.message_id}`, local);
        }
        return [...local.values()].slice(0, 500);
      });
    } catch {
      if (local_4()) {
        local_8("Не удалось продолжить поиск");
      }
    } finally {
      if (local_4()) {
        local_14.current = false;
        local_4(false);
      }
    }
  };
  imported_7(() => {
    local_13.current++;
    local_12.current?.abort();
    local_14.current = false;
    local_11.current = local_0a00651f();
    local_2([]);
    local_6(false);
    local_8("");
    local_4(true);
    const local = setTimeout(() => {
      local_17();
    }, 300);
    return () => {
      clearTimeout(local);
      local_13.current++;
      local_12.current?.abort();
      local_14.current = false;
    };
  }, [arg, local_16, local_9]);
  imported_7(
    () =>
      imported_35((arg) => {
        if (!(
          !arg.chat_id ||
          !local_15.includes(arg.chat_id) ||
          arg.type === "message_reactions"
        )) {
          local_13.current++;
          local_12.current?.abort();
          local_14.current = false;
          local_4(false);
          local_2((arg) => arg.filter((arg) => arg.chatId !== arg.chat_id));
          local_8("Переписка изменилась. Обновите поиск");
        }
      }),
    [local_16],
  );
  return imported_2("section", {
    "aria-label": "Поиск по сообщениям",
    className: local_ed4eb119.messageResults,
    children: [
      imported_2("p", {
        className: local_ed4eb119.resultHint,
        children: "Поиск по истории всех ваших чатов",
      }),
      local.map((arg) =>
        imported_2(
          "button",
          {
            type: "button",
            className: local_ed4eb119.messageResult,
            onClick: () =>
              imported_24(
                `/chats/${arg.chatId}?message=${arg.message.message_id}`,
                true,
              ),
            children: [
              imported_2("strong", {
                children:
                  arg_2.find((arg) => arg.id === arg.chatId)?.user.name ??
                  "Чат",
              }),
              imported_2("span", {
                children: arg.message.text,
              }),
              imported_2("time", {
                dateTime: arg.message.created_at,
                children: [
                  imported_36(arg.message.created_at),
                  "./a7e1ade143c9874179b.js",
                  imported_37(arg.message.created_at),
                ],
              }),
            ],
          },
          `${arg.chatId}:${arg.message.message_id}`,
        ),
      ),
      !local.length &&
        !local_3 &&
        !local_7 &&
        imported_2("p", {
          className: local_ed4eb119.empty,
          children: "Ничего не найдено",
        }),
      local_3 &&
        imported_2("p", {
          role: "status",
          className: local_ed4eb119.resultHint,
          children: "Ищем сообщения...",
        }),
      local_7
        ? imported_2("p", {
            role: "status",
            className: local_ed4eb119.resultHint,
            children: [
              local_7,
              "./a7e1ade143c9874179b.js",
              imported_2("button", {
                type: "button",
                className: local_ed4eb119.retryButton,
                onClick: () => local_10((arg) => arg + 1),
                children: "Обновить",
              }),
            ],
          })
        : !local_5 && !local_3 && local.length < 500
          ? imported_2("button", {
              type: "button",
              className: local_ed4eb119.retryButton,
              onClick: () => {
                local_17();
              },
              children: "Искать дальше",
            })
          : null,
      local.length >= 500 &&
        imported_2("p", {
          role: "status",
          className: local_ed4eb119.resultHint,
          children: "Показаны первые 500 сообщений. Уточните запрос",
        }),
    ],
  });
}
const local_5d9cc14a = ({
  chats: arg,
  activeChatId: arg_2,
  onSelect: arg_3,
}) => {
  const local = imported_38();
  const local_2 = local?.id;
  const local_3 = imported_9((arg) => arg.draftUser);
  const local_4 = imported_9((arg) => arg.chatsStatus);
  const local_5 = imported_9((arg) => arg.loadChats);
  const [local_6, local_7] = imported_3("");
  const [local_8, local_9] = imported_3("people");
  const [local_10, local_11] = imported_3(false);
  const [local_12, local_13] = imported_3("all");
  const local_14 = local_6.trim().replace(/^@/, "");
  const [local_15, local_16] = imported_3(0);
  const [local_17, local_18] = imported_3(null);
  const [local_19, local_20] = imported_3(null);
  const [local_21, local_22] = imported_3(null);
  const local_23 = imported_4("");
  const local_24 = imported_4(null);
  const local_25 = () => {
    local_7("");
    local_9("people");
    local_13("all");
    local_11(true);
    local_24.current?.focus({
      preventScroll: true,
    });
  };
  const local_26 = !!local_14;
  imported_7(() => {
    if (!local_26 || !local_2 || local_23.current === local_2) {
      return;
    }
    let local = true;
    const local_2 = imported_18();
    local_20(null);
    local_5()
      .then((arg) => {
        if (!(!local || !imported_17(local_2))) {
          if (arg) {
            local_23.current = local_2;
          }
          local_20({
            owner: local_2,
            complete: arg,
          });
        }
      })
      .catch(() => {
        if (local && imported_17(local_2)) {
          local_20({
            owner: local_2,
            complete: false,
          });
        }
      });
    return () => {
      local = false;
    };
  }, [local_26, local_2, local_5, local_15]);
  imported_7(() => {
    if (!local_14 || !local_2 || local_8 === "messages") {
      local_18(null);
      return;
    }
    let local = false;
    const local_2 = imported_18();
    local_18({
      owner: local_2,
      query: local_14,
      users: [],
      status: "loading",
    });
    const local_3 = local_a3c1aa31.setTimeout(async () => {
      try {
        const local = await imported_148.globalSearch(
          local_14.slice(0, 100),
          20,
          1,
        );
        if (local || !imported_17(local_2)) {
          return;
        }
        const local_2 = new Set();
        const local_3 = local.users.filter((arg) => {
          const local = arg.userId ?? arg.id;
          if (!local || local === local_2 || local_2.has(local)) {
            return false;
          }
          return (local_2.add(local), true);
        });
        local_18({
          owner: local_2,
          query: local_14,
          users: local_3,
          status: "ready",
        });
      } catch {
        if (!local && imported_17(local_2)) {
          local_18({
            owner: local_2,
            query: local_14,
            users: [],
            status: "error",
          });
        }
      }
    }, 300);
    return () => {
      local = true;
      local_a3c1aa31.clearTimeout(local_3);
    };
  }, [local_14, local_2, local_5, local_15, local_8]);
  const local_27 =
    local_17 && local_17.owner === local_2 && local_17.query === local_14
      ? local_17
      : null;
  const local_28 = async (arg) => {
    const local = arg.userId ?? arg.id;
    if (!local || local_21) {
      return;
    }
    const local_2 = imported_18();
    const local_3 = local_a3c1aa31.location.pathname;
    const local_4 = () =>
      imported_17(local_2) && local_a3c1aa31.location.pathname === local_3;
    local_22(local);
    try {
      const local = imported_9.getState;
      let local_2 = local().chats.find(
        (arg) => arg.chat_type === 0 && arg.other_user_id === local,
      );
      if (!local_2) {
        const local = await local().loadChats();
        if (!local_4()) {
          return;
        }
        local_2 = local().chats.find(
          (arg) => arg.chat_type === 0 && arg.other_user_id === local,
        );
        if (!local_2 && !local) {
          imported_26.error("Не удалось проверить диалог. Попробуйте ещё раз.");
          return;
        }
      }
      if (local_2) {
        local_7("");
        local_11(false);
        arg_3(local_2.chat_id);
        return;
      }
      const local_3 = await imported_42.getProfileByUsername(local, {
        force: true,
      });
      if (!local_4()) {
        return;
      }
      local().startDraft({
        id: local,
        name: local_3.displayName || arg.displayName,
        username: local_3.username || local,
        ...imported_41(local_3.avatar),
        verified: local_3.isVerified || local_3.verified,
      });
      local_7("");
      local_11(false);
      imported_24(`/chats/new/${local}`);
    } catch {
      if (local_4()) {
        imported_26.error("Не удалось открыть диалог. Попробуйте ещё раз.");
      }
    } finally {
      local_22(null);
    }
  };
  const local_29 = new Set(
    imported_39(arg, local_12 === "requests" ? "all" : local_12, local_6).map(
      (arg) => arg.id,
    ),
  );
  const local_30 = new Set(
    local_27?.users.map((arg) => arg.userId ?? arg.id) ?? [],
  );
  const local_31 = arg.filter((arg) => arg.isRequest);
  const local_32 = arg.filter(
    (arg) =>
      (local_12 === "requests"
        ? arg.isRequest
        : !arg.isRequest &&
          (local_12 === "all" || (arg.unreadCount ?? 0) > 0)) &&
      (local_29.has(arg.id) || (!arg.isGroup && local_30.has(arg.user.id))),
  );
  return imported_2("div", {
    className: `${local_ed4eb119.list} ${arg_2 || local_3 ? local_ed4eb119.collapsedOnMobile : ""}`,
    children: [
      imported_2("div", {
        className: local_ed4eb119.header,
        children: [
          imported_2("button", {
            type: "button",
            className: local_ed4eb119.backButton,
            onClick: () => imported_24("../site/index.html"),
            "aria-label": "Назад",
            children: imported_2(imported_149, {
              size: 20,
            }),
          }),
          imported_2("h1", {
            className: local_ed4eb119.title,
            children: "Чаты",
          }),
          imported_2(fn_6c00c2aa, {}),
          imported_2("button", {
            type: "button",
            className: local_ed4eb119.newMessage,
            onClick: local_25,
            "aria-label": "Новое сообщение",
            title: "Новое сообщение",
            children: imported_2(imported_40, {
              size: 20,
            }),
          }),
        ],
      }),
      imported_2("div", {
        className: local_ed4eb119.searchField,
        children: [
          imported_2("svg", {
            className: local_ed4eb119.searchIcon,
            width: "16",
            height: "16",
            viewBox: "0 0 16 16",
            fill: "none",
            "aria-hidden": "true",
            children: imported_2("g", {
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "2",
              children: imported_2("path", {
                d: "M7.6 13.2a6 6 0 1 0 0-12 6 6 0 0 0 0 12M12 12l2.3 2.3",
              }),
            }),
          }),
          imported_2("input", {
            ref: local_24,
            type: "text",
            role: "searchbox",
            enterKeyHint: "search",
            "aria-label": "Поиск чатов и пользователей",
            maxLength: 100,
            className: `${local_ed4eb119.searchInput} ym-disable-keys`,
            placeholder: local_10 ? "Имя или @никнейм" : "Поиск",
            value: local_6,
            onInput: (arg) => local_7(arg.currentTarget.value),
            onKeyDown: (arg) => {
              if (arg.key === "Escape") {
                arg.preventDefault();
                arg.stopPropagation();
                local_7("");
                local_11(false);
              }
            },
          }),
          local_6 &&
            imported_2("button", {
              type: "button",
              className: local_ed4eb119.clearSearch,
              "aria-label": "Очистить поиск чатов",
              onClick: () => {
                local_7("");
                local_24.current?.focus();
              },
              children: "×",
            }),
        ],
      }),
      imported_2("div", {
        className: local_ed4eb119.filters,
        role: "group",
        "aria-label": "Фильтр чатов",
        children: [
          imported_2("button", {
            type: "button",
            "aria-pressed": local_12 === "all",
            onClick: () => local_13("all"),
            children: "Все",
          }),
          local_31.length > 0 &&
            imported_2("button", {
              type: "button",
              "aria-pressed": local_12 === "requests",
              onClick: () => local_13("requests"),
              children: ["Запросы ", local_31.length],
            }),
          imported_2("button", {
            type: "button",
            "aria-pressed": local_12 === "unread",
            onClick: () => local_13("unread"),
            children: "Непрочитанные",
          }),
        ],
      }),
      local_14.length >= 2 &&
        imported_2("div", {
          className: local_ed4eb119.filters,
          role: "group",
          "aria-label": "Область поиска",
          children: [
            imported_2("button", {
              type: "button",
              "aria-pressed": local_8 === "people",
              onClick: () => local_9("people"),
              children: "Чаты и люди",
            }),
            imported_2("button", {
              type: "button",
              "aria-pressed": local_8 === "messages",
              onClick: () => local_9("messages"),
              children: "Сообщения",
            }),
          ],
        }),
      imported_2("div", {
        className: local_ed4eb119.items,
        children:
          local_14.length >= 2 && local_8 === "messages"
            ? local_23.current === local_2
              ? imported_2(fn_5e7bd930, {
                  query: local_6,
                  chats: arg,
                })
              : imported_2("p", {
                  role: "status",
                  className: local_ed4eb119.resultHint,
                  children: [
                    local_19?.owner === local_2
                      ? "Не удалось загрузить все чаты"
                      : "Загружаем список чатов...",
                    local_19?.owner === local_2 &&
                      imported_2("button", {
                        type: "button",
                        className: local_ed4eb119.retryButton,
                        onClick: () => local_16((arg) => arg + 1),
                        children: "Повторить",
                      }),
                  ],
                })
            : imported_2(imported_22, {
                children: [
                  local_14 &&
                    imported_2("h2", {
                      className: local_ed4eb119.sectionTitle,
                      children: "Чаты",
                    }),
                  local_14 &&
                    local_19 &&
                    local_19.owner === local_2 &&
                    !local_19.complete &&
                    imported_2("div", {
                      className: local_ed4eb119.empty,
                      role: "status",
                      children: [
                        "Не все чаты загружены ",
                        imported_2("button", {
                          type: "button",
                          className: local_ed4eb119.retryButton,
                          onClick: () => local_16((arg) => arg + 1),
                          children: "Повторить загрузку чатов",
                        }),
                      ],
                    }),
                  !local_14 &&
                  arg.length === 0 &&
                  (local_4 === "loading" || local_4 === "idle")
                    ? imported_2("div", {
                        className: local_ed4eb119.stateBox,
                        role: "status",
                        children: [
                          imported_2("span", {
                            className: local_ed4eb119.spinner,
                            "aria-label": "Загрузка",
                          }),
                          imported_2("span", {
                            className: local_ed4eb119.stateHint,
                            children: "Загрузка чатов…",
                          }),
                        ],
                      })
                    : !local_14 && arg.length === 0 && local_4 === "error"
                      ? imported_2("div", {
                          className: local_ed4eb119.stateBox,
                          children: [
                            imported_2("p", {
                              className: local_ed4eb119.stateTitle,
                              children: "Ошибка загрузки чатов",
                            }),
                            imported_2("button", {
                              type: "button",
                              className: local_ed4eb119.retryButton,
                              onClick: () => local_5(),
                              children: "Повторить",
                            }),
                          ],
                        })
                      : !local_14 && arg.length === 0 && local_4 === "ready"
                        ? imported_2("div", {
                            className: local_ed4eb119.stateBox,
                            children: [
                              imported_2("p", {
                                className: local_ed4eb119.stateTitle,
                                children: "Нет сообщений",
                              }),
                              local?.subscription?.isActive !== false &&
                                imported_2("p", {
                                  className: local_ed4eb119.stateHint,
                                  children: "Начните переписку первым",
                                }),
                              imported_2("button", {
                                type: "button",
                                className: local_ed4eb119.retryButton,
                                onClick: local_25,
                                children: "Новое сообщение",
                              }),
                            ],
                          })
                        : local_32.length === 0
                          ? imported_2("div", {
                              className: local_ed4eb119.empty,
                              children: local_14
                                ? local_4 === "loading"
                                  ? "Поиск по чатам…"
                                  : local_19 &&
                                      local_19.owner === local_2 &&
                                      !local_19.complete
                                    ? "В загруженных чатах не найдено"
                                    : "Ничего не найдено"
                                : "Всё прочитано",
                            })
                          : local_32.map((arg) =>
                              imported_2(
                                local_caf32007,
                                {
                                  chat: arg,
                                  active: arg.id === arg_2,
                                  onClick: () => {
                                    local_7("");
                                    local_11(false);
                                    arg_3(arg.id);
                                  },
                                },
                                arg.id,
                              ),
                            ),
                  local_14 &&
                    imported_2("section", {
                      "aria-label": "Пользователи ИТД",
                      children: [
                        imported_2("h2", {
                          className: local_ed4eb119.sectionTitle,
                          children: "Пользователи",
                        }),
                        !local_27 || local_27.status === "loading"
                          ? imported_2("div", {
                              className: local_ed4eb119.empty,
                              role: "status",
                              children: "Поиск пользователей…",
                            })
                          : local_27.status === "error"
                            ? imported_2("div", {
                                className: local_ed4eb119.empty,
                                role: "status",
                                children: [
                                  "Не удалось найти пользователей ",
                                  imported_2("button", {
                                    type: "button",
                                    className: local_ed4eb119.retryButton,
                                    onClick: () => local_16((arg) => arg + 1),
                                    children: "Повторить поиск",
                                  }),
                                ],
                              })
                            : local_27.users.length === 0
                              ? imported_2("div", {
                                  className: local_ed4eb119.empty,
                                  role: "status",
                                  children: "Пользователи не найдены",
                                })
                              : imported_2(imported_22, {
                                  children: [
                                    local_27.users.map((arg) => {
                                      const local = arg.userId ?? arg.id;
                                      const local_2 = imported_41(arg.avatar);
                                      return imported_2(
                                        "button",
                                        {
                                          type: "button",
                                          className: local_ed4eb119.item,
                                          disabled: !!local_21,
                                          onClick: () => {
                                            local_28(arg);
                                          },
                                          "aria-label": `Написать ${arg.displayName}`,
                                          children: [
                                            imported_2("span", {
                                              className: local_ed4eb119.avatar,
                                              children: imported_2(
                                                fn_24788646,
                                                {
                                                  src: local_2.avatar,
                                                  emoji: local_2.avatarEmoji,
                                                  name: arg.displayName,
                                                  fallbackClass:
                                                    local_ed4eb119.avatarFallback,
                                                },
                                              ),
                                            }),
                                            imported_2("span", {
                                              className: local_ed4eb119.content,
                                              children: [
                                                imported_2("span", {
                                                  className:
                                                    local_ed4eb119.name,
                                                  children: arg.displayName,
                                                }),
                                                imported_2("span", {
                                                  className:
                                                    local_ed4eb119.preview,
                                                  children: arg.username
                                                    ? `@${arg.username}`
                                                    : "Пользователь ИТД",
                                                }),
                                              ],
                                            }),
                                          ],
                                        },
                                        local,
                                      );
                                    }),
                                    imported_2("p", {
                                      className: local_ed4eb119.resultHint,
                                      children:
                                        local_27.users.length >= 20
                                          ? "Первые 20 результатов. Уточните запрос."
                                          : "",
                                    }),
                                  ],
                                }),
                      ],
                    }),
                ],
              }),
      }),
    ],
  });
};
const local_a3c1aa31 = "c_window";
const local_86b25f2c = "c_hiddenOnMobile";
const local_3ec4fe1e = "c_composer";
const local_fd2b2a82 = "c_systemNotice";
const local_1472e621 = "c_historyError";
const local_119f77f9_2 = "c_empty";
const local_e1769c36 = "c_emptyTitle";
const local_d034c202 = "c_emptyText";
const local_8eca4cd9 = "c_emptyActions";
const local_956694ad = "c_selectionBar";
const local_9fdfde75 = "c_selectionAction";
const local_a1b370be = "c_selectionLimit";
const local_6d243eb1 = "c_selectionCancel";
const local_da18ce55 = "c_selectionActionDanger";
const local_c91fafc7 = "c_blockNotice";
const local_cef4e20c = "c_dropOverlay";
const local_f70f9a58 = "c_dropOverlayBox";
const local_10928b1e = "c_olderHistoryError";
const local_f2527411 = "c_requestNotice";
const local_3638f891 = "c_emptyArtwork";
const local_cfafd583 = {
  window: local_a3c1aa31,
  hiddenOnMobile: local_86b25f2c,
  composer: local_3ec4fe1e,
  systemNotice: local_fd2b2a82,
  historyError: local_1472e621,
  empty: local_119f77f9_2,
  emptyTitle: local_e1769c36,
  emptyText: local_d034c202,
  emptyActions: local_8eca4cd9,
  selectionBar: local_956694ad,
  selectionAction: local_9fdfde75,
  selectionLimit: local_a1b370be,
  selectionCancel: local_6d243eb1,
  selectionActionDanger: local_da18ce55,
  blockNotice: local_c91fafc7,
  dropOverlay: local_cef4e20c,
  dropOverlayBox: local_f70f9a58,
  olderHistoryError: local_10928b1e,
  requestNotice: local_f2527411,
  emptyArtwork: local_3638f891,
};
function fn_6ccaae68({ chatId: arg, peer: arg_2, onBlocked: arg_3 }) {
  const [local, local_2] = imported_3(false);
  async function fn(arg) {
    if (local) {
      return;
    }
    const local = imported_18();
    local_2(true);
    try {
      if (arg) {
        await imported_44.blockUser(arg_2);
      } else {
        await imported_25.acceptRequest(arg);
      }
      if (!imported_17(local)) {
        return;
      }
      if (arg) {
        arg_3();
      }
      await imported_9.getState().loadChats();
    } catch {
      if (imported_17(local)) {
        imported_26.error(
          arg
            ? "Не удалось заблокировать пользователя"
            : "Не удалось принять запрос",
        );
      }
    } finally {
      if (imported_17(local)) {
        local_2(false);
      }
    }
  }
  return imported_2("div", {
    className: local_cfafd583.requestNotice,
    role: "region",
    "aria-label": "Запрос на переписку",
    children: [
      imported_2("strong", {
        children: "Запрос на переписку",
      }),
      imported_2("p", {
        children:
          "Вы не подписаны на этого человека. Примите запрос, чтобы ответить.",
      }),
      imported_2("div", {
        children: [
          imported_2(imported_43, {
            size: "sm",
            loading: local,
            onClick: () => {
              fn(false);
            },
            children: "Принять",
          }),
          imported_2(imported_43, {
            size: "sm",
            variant: "ghost",
            disabled: local,
            onClick: () => {
              fn(true);
            },
            children: "Заблокировать",
          }),
        ],
      }),
    ],
  });
}
const local_f1c23efb_2 = "c_header";
const local_85b1b822_2 = "c_backButton";
const local_fe2974f2 = "c_searchActive";
const local_2ada599d = "c_connectionNotice";
const local_bade553a = "c_historySearchButton";
const local_8a33b15a = "c_miniPlayer";
const local_fd16fb27_2 = "c_avatarWrap";
const local_5d627137_2 = "c_avatar";
const local_0186644c_2 = "c_onlineDot";
const local_3bd34cdd_2 = "c_avatarFallback";
const local_4d1d1199 = "c_info";
const local_9eea4edf = "c_nameRow";
const local_a15c6618_2 = "c_identityName";
const local_8d0c49b2_2 = "c_name";
const local_08951a22 = "c_status";
const local_afb57a0d = "c_statusText";
const local_bbd0b7a8 = "c_statusOnline";
const local_8172399f = {
  header: local_f1c23efb_2,
  backButton: local_85b1b822_2,
  searchActive: local_fe2974f2,
  connectionNotice: local_2ada599d,
  historySearchButton: local_bade553a,
  miniPlayer: local_8a33b15a,
  avatarWrap: local_fd16fb27_2,
  avatar: local_5d627137_2,
  onlineDot: local_0186644c_2,
  avatarFallback: local_3bd34cdd_2,
  info: local_4d1d1199,
  nameRow: local_9eea4edf,
  identityName: local_a15c6618_2,
  name: local_8d0c49b2_2,
  status: local_08951a22,
  statusText: local_afb57a0d,
  statusOnline: local_bbd0b7a8,
};
class clazz_8257f58f {
  pages = new Map();
  bytes = 0;
  revision = 0;
  maxPages;
  maxBytes;
  constructor(arg = 20, arg_2 = 8 * 1024 * 1024) {
    this.maxPages = arg;
    this.maxBytes = arg_2;
  }
  clear() {
    this.pages.clear();
    this.bytes = 0;
    this.revision++;
  }
  async read(arg, arg_2, arg_3) {
    const local = arg ?? "";
    const local_2 = this.pages.get(local);
    if (local_2) {
      return local_2;
    }
    const local_3 = this.revision;
    const local_4 = await arg_2();
    if (!arg_3() || this.revision !== local_3) {
      return local_4;
    }
    const local_5 = new TextEncoder().encode(
      JSON.stringify(local_4),
    ).byteLength;
    if (
      this.pages.size < this.maxPages &&
      this.bytes + local_5 <= this.maxBytes
    ) {
      this.pages.set(local, local_4);
      this.bytes += local_5;
    }
    return local_4;
  }
}
const local_f7bfcf88 = "c_panel";
const local_e31f1c74 = "c_toolbar";
const local_0d460c35_2 = "c_searchField";
const local_6be799a9 = "c_cancel";
const local_301b9a53 = "c_input";
const local_16a498e9 = "c_clearButton";
const local_3a9e515e = "c_iconButton";
const local_1b46ce22 = "c_more";
const local_abaccb0a = "c_navigation";
const local_08951a22_2 = "c_status";
const local_b3a4e735 = "c_arrows";
const local_559db6df = "c_resultMeta";
const local_9dd8a6dd = "c_resultAuthor";
const local_a0654ce0 = "c_jumpError";
const local_2dd95584 = "c_up";
const local_847c4bd6 = "c_down";
const local_71b7eab8 = {
  panel: local_f7bfcf88,
  toolbar: local_e31f1c74,
  searchField: local_0d460c35_2,
  cancel: local_6be799a9,
  input: local_301b9a53,
  clearButton: local_16a498e9,
  iconButton: local_3a9e515e,
  more: local_1b46ce22,
  navigation: local_abaccb0a,
  status: local_08951a22_2,
  arrows: local_b3a4e735,
  resultMeta: local_559db6df,
  resultAuthor: local_9dd8a6dd,
  jumpError: local_a0654ce0,
  up: local_2dd95584,
  down: local_847c4bd6,
};
function fn_791ae2f5({ chatId: arg, onClose: arg_2, onQueryChange: arg_3 }) {
  const local = imported_38();
  const local_2 = imported_9((arg) =>
    arg.chats.find((arg) => arg.chat_id === arg),
  );
  const local_3 = imported_45(
    local_2 ?? null,
    local?.id ?? null,
    local?.displayName ?? null,
  );
  const [local_4, local_5] = imported_3("");
  const [local_6, local_7] = imported_3([]);
  const [local_8, local_9] = imported_3(0);
  const local_10 = imported_4(0);
  const local_11 = (arg) => {
    local_10.current = arg;
    local_9(arg);
  };
  const [local_12, local_13] = imported_3(0);
  const local_14 = imported_4(0);
  const local_15 = imported_4([]);
  const local_16 = imported_4(new clazz_8257f58f()).current;
  const [local_17, local_18] = imported_3(0);
  const local_19 = imported_4(0);
  const local_20 = `${arg}:${local?.id ?? ""}`;
  const local_21 = imported_4(local_20);
  local_21.current = local_20;
  const [local_22, local_23] = imported_3(null);
  const [local_24, local_25] = imported_3(false);
  const [local_26, local_27] = imported_3(false);
  const [local_28, local_29] = imported_3(false);
  const local_30 = imported_4(null);
  const local_31 = imported_4(0);
  const [local_32, local_33] = imported_3(false);
  const [local_34, local_35] = imported_3("");
  const local_36 = imported_4(0);
  const local_37 = imported_4(false);
  const local_38 = imported_4(null);
  const local_39 = imported_4(null);
  const local_40 = () => {
    local_36.current++;
    local_31.current++;
    local_27(false);
    local_29(false);
    local_38.current?.abort();
    local_37.current = false;
  };
  const local_41 = async (arg, arg_2 = local_36.current) => {
    const local = ++local_31.current;
    local_27(true);
    local_29(false);
    while (local_30.current) {
      await local_30.current;
    }
    if (
      local !== local_31.current ||
      arg_2 !== local_36.current ||
      local_21.current !== local_20
    ) {
      return;
    }
    const local_2 = imported_18();
    let local_3 = false;
    const local_4 = imported_9.subscribe((arg, arg_2) => {
      const local = arg.scrollIntent;
      if (
        local &&
        local !== arg_2.scrollIntent &&
        local.kind === "message" &&
        local.chatId === arg &&
        local.messageId === arg
      ) {
        local_3 = true;
      }
    });
    const local_5 = imported_9
      .getState()
      .jumpToMessage(arg, arg)
      .catch(() => {
        local_3 = false;
      })
      .finally(local_4);
    local_30.current = local_5;
    await local_5;
    if (local_30.current === local_5) {
      local_30.current = null;
    }
    if (
      local === local_31.current &&
      arg_2 === local_36.current &&
      local_21.current === local_20 &&
      imported_17(local_2)
    ) {
      local_27(false);
      local_29(!local_3);
    }
  };
  const local_42 = () => {
    local_40();
    arg_2();
  };
  const local_43 = (arg) => {
    local_14.current = 0;
    local_40();
    local_15.current = [];
    local_7([]);
    local_11(0);
    local_23(null);
    local_33(false);
    local_35("");
    local_25(false);
    local_5(arg);
    arg_3?.(arg.trim().length >= 2 ? arg.trim() : "");
    local_19.current = 0;
    local_18(0);
  };
  const local_44 = imported_14(
    async (arg, arg_2, arg_3) => {
      if (local_37.current || arg_2 !== local_36.current) {
        return;
      }
      local_37.current = true;
      const local = new AbortController();
      local_38.current = local;
      const local_2 = imported_18();
      const local_3 = () =>
        !local.signal.aborted &&
        local_36.current === arg_2 &&
        local_21.current === local_20 &&
        imported_17(local_2);
      local_25(true);
      local_35("");
      try {
        const local = new Map(
          (arg ? local_15.current : []).map((arg) => [arg.message_id, arg]),
        );
        let local_2 = arg;
        let local_3 = arg ? local_19.current : 0;
        let local_4 = local.size > 0;
        let local_5 = 0;
        do {
          const local = await imported_25.searchMessages(
            arg,
            arg_3,
            {
              before: local_2,
              limit: 50,
            },
            local.signal,
          );
          if (!local_3()) {
            return;
          }
          local_5++;
          const local_2 = {
            hits: local.results,
            next: local.next_before,
            scanned: local.scanned,
          };
          local_3 += local_2.scanned;
          local_19.current = local_3;
          local_18(local_3);
          for (const local of local_2.hits) {
            local.set(local.message_id, {
              message_id: local.message_id,
              sender_id: local.sender_id,
              created_at: local.created_at,
            });
          }
          const local_3 = [...local.values()];
          local_15.current = local_3;
          local_7(local_3);
          if (!local_4 && local_3.length) {
            local_4 = true;
            local_11(0);
            local_41(local_3[0].message_id, arg_2);
          }
          local_23(local_2.next);
          local_2 = local_2.next ?? undefined;
        } while (local_2 && local_5 < 5 && local_3());
        if (local_3()) {
          local_33(true);
        }
      } catch {
        if (local_3()) {
          local_35("Не удалось выполнить поиск. Попробуйте ещё раз.");
        }
      } finally {
        if (local_36.current === arg_2) {
          local_37.current = false;
          local_25(false);
        }
      }
    },
    [arg, local_20, local_16],
  );
  imported_7(() => {
    local_39.current?.focus();
    return () => {
      local_36.current++;
      local_31.current++;
      local_38.current?.abort();
      local_16.clear();
    };
  }, []);
  imported_7(() => {
    const local = () => {
      local_16.clear();
      local_40();
      local_15.current = [];
      local_7([]);
      local_11(0);
      local_23(null);
      local_33(false);
      local_25(false);
      (local_39.current?.value.trim().length ?? 0) >= 2 &&
        (local_14.current++ < 2
          ? (local_35(""), local_13((arg) => arg + 1))
          : local_35("Переписка изменилась. Повторите поиск."));
    };
    const local_2 = imported_47(arg, local);
    const local_3 = imported_48.addEventListener((arg) => {
      if (
        "chat_id" in arg &&
        arg.chat_id === arg &&
        [
          "new_message",
          "new_messages",
          "own_messages",
          "chat_created",
        ].includes(arg.type)
      ) {
        local_16.clear();
      }
    });
    const local_4 = imported_9.subscribe((arg, arg_2) => {
      if (
        arg_2.chats.some((arg) => arg.chat_id === arg) &&
        !arg.chats.some((arg) => arg.chat_id === arg)
      ) {
        local();
      }
    });
    return () => {
      local_2();
      local_4();
      local_3();
    };
  }, [arg]);
  imported_7(() => {
    const local = ++local_36.current;
    local_38.current?.abort();
    local_37.current = false;
    local_15.current = [];
    local_7([]);
    local_11(0);
    local_23(null);
    local_35("");
    local_33(false);
    local_25(false);
    local_19.current = 0;
    local_18(0);
    const local_2 = local_4.trim();
    if (local_2.length < 2) {
      return;
    }
    local_25(true);
    const local_3 = local_a3c1aa31.setTimeout(() => {
      local_44(undefined, local, local_2);
    }, 400);
    return () => {
      clearTimeout(local_3);
      local_38.current?.abort();
    };
  }, [local_4, arg, local_44, arg_3, local_12]);
  const local_45 = (arg) => {
    if (!local_6.length || local_24 || local_34) {
      return;
    }
    const local = (local_10.current + arg + local_6.length) % local_6.length;
    local_11(local);
    local_41(local_6[local].message_id);
  };
  const local_46 = local_6[local_8];
  const local_47 = local_24
    ? local_17
      ? `Просмотрено: ${local_17} · найдено: ${local_6.length}`
      : "Поиск…"
    : local_34 ||
      (local_32
        ? local_6.length
          ? `${local_8 + 1} из ${local_6.length}${local_22 ? "+ · поиск не завершён" : ""}`
          : local_22
            ? "Поиск не завершён · совпадений пока нет"
            : "Ничего не найдено"
        : local_4.trim().length >= 2
          ? "Поиск…"
          : "Введите хотя бы два символа");
  return imported_2("div", {
    className: `${local_71b7eab8.panel} ym-hide-content`,
    role: "search",
    "aria-label": "Поиск по переписке",
    onKeyDown: (arg) => {
      if (arg.key === "Escape") {
        arg.preventDefault();
        arg.stopPropagation();
        local_42();
      }
    },
    children: [
      imported_2("div", {
        className: local_71b7eab8.toolbar,
        children: [
          imported_2("div", {
            className: local_71b7eab8.searchField,
            children: [
              imported_2(imported_49, {
                size: 18,
              }),
              imported_2("input", {
                ref: local_39,
                type: "text",
                role: "searchbox",
                enterKeyHint: "search",
                className: `${local_71b7eab8.input} ym-disable-keys`,
                value: local_4,
                maxLength: 200,
                placeholder: "Поиск по сообщениям",
                "aria-label": "Поиск по сообщениям",
                onInput: (arg) => local_43(arg.currentTarget.value),
                onKeyDown: (arg) => {
                  if (arg.key === "Enter" && !arg.isComposing) {
                    arg.preventDefault();
                    local_45(arg.shiftKey ? -1 : 1);
                  }
                  if (arg.key === "Escape") {
                    arg.preventDefault();
                    arg.stopPropagation();
                    local_42();
                  }
                },
              }),
              imported_2("button", {
                type: "button",
                className: local_71b7eab8.clearButton,
                "aria-label": "Очистить поиск",
                disabled: !local_4,
                tabIndex: local_4 ? 0 : -1,
                style: {
                  visibility: local_4 ? "visible" : "hidden",
                },
                onClick: () => {
                  local_43("");
                  local_39.current?.focus();
                },
                children: imported_2(imported_8, {
                  size: 16,
                }),
              }),
            ],
          }),
          imported_2("div", {
            className: local_71b7eab8.navigation,
            children: [
              imported_2("p", {
                className: local_71b7eab8.status,
                role: "status",
                "aria-live": "polite",
                children: local_47,
              }),
              !local_24 &&
                (local_22 || local_34) &&
                imported_2("button", {
                  type: "button",
                  className: local_71b7eab8.more,
                  onClick: () => {
                    local_44(
                      local_22 ?? undefined,
                      local_36.current,
                      local_4.trim(),
                    );
                  },
                  children: local_34 ? "Повторить" : "Искать дальше",
                }),
              imported_2("div", {
                className: local_71b7eab8.arrows,
                "aria-busy": local_26,
                children: [
                  imported_2("button", {
                    type: "button",
                    className: local_71b7eab8.iconButton,
                    "aria-label": "Предыдущее совпадение",
                    disabled: !local_6.length || local_24 || !!local_34,
                    onClick: () => local_45(1),
                    children: imported_2("span", {
                      className: local_71b7eab8.up,
                      children: imported_2(imported_150, {
                        size: 20,
                      }),
                    }),
                  }),
                  imported_2("button", {
                    type: "button",
                    className: local_71b7eab8.iconButton,
                    "aria-label": "Следующее совпадение",
                    disabled: !local_6.length || local_24 || !!local_34,
                    onClick: () => local_45(-1),
                    children: imported_2("span", {
                      className: local_71b7eab8.down,
                      children: imported_2(imported_150, {
                        size: 20,
                      }),
                    }),
                  }),
                ],
              }),
            ],
          }),
          imported_2("button", {
            type: "button",
            className: local_71b7eab8.cancel,
            onClick: local_42,
            children: "Отмена",
          }),
        ],
      }),
      imported_2("div", {
        className: local_71b7eab8.resultMeta,
        children:
          local_46 &&
          !local_34 &&
          imported_2(imported_22, {
            children: [
              imported_2("span", {
                className: local_71b7eab8.resultAuthor,
                children: imported_50(
                  local_46.sender_id,
                  local?.id ?? null,
                  local_3,
                ),
              }),
              imported_2("time", {
                dateTime: local_46.created_at,
                children: [
                  imported_36(local_46.created_at),
                  ", ",
                  imported_37(local_46.created_at),
                ],
              }),
            ],
          }),
      }),
      local_28 &&
        local_46 &&
        !local_34 &&
        imported_2("div", {
          className: local_71b7eab8.jumpError,
          role: "alert",
          children: [
            imported_2("span", {
              children: "Не удалось открыть сообщение.",
            }),
            imported_2("button", {
              type: "button",
              className: local_71b7eab8.more,
              "aria-label": "Повторить переход к сообщению",
              disabled: local_26,
              onClick: () => {
                local_41(local_46.message_id);
              },
              children: "Повторить",
            }),
          ],
        }),
    ],
  });
}
const local_a856113d = ({
  user: arg,
  chatId: arg_2,
  isGroup: arg_3,
  onBack: arg_4,
  onSearchQuery: arg_5,
}) => {
  const local = imported_15({
    user: arg,
    isGroup: arg_3,
  });
  const local_2 = imported_38()?.id;
  const local_3 = !arg_3 && arg.id === local_2;
  const local_4 = imported_144(
    arg_3 || local_3 || arg.deleted ? null : arg.id,
    true,
    !local,
  );
  const local_5 = arg.deleted || local_4?.isDeleted === true;
  const local_6 = local
    ? {
        avatar: imported_19,
        avatarEmoji: undefined,
      }
    : local_5
      ? {
          avatar: undefined,
          avatarEmoji: "👤",
        }
      : imported_51(local_4?.avatar, arg.avatar ?? arg.avatarEmoji);
  const local_7 = local
    ? "ИТД"
    : local_5
      ? "Удалённый аккаунт"
      : local_3
        ? "Сохранённые сообщения"
        : local_4?.displayName || arg.name;
  const local_8 = !local && !local_3 && !local_5 && imported_52() && arg.online;
  const local_9 = imported_145(local_4?.lastSeen, local_4?.gender);
  const local_10 = imported_18();
  const local_11 = `${arg_2}:${local_2 ?? ""}`;
  const [local_12, local_13] = imported_3("");
  const local_14 = !!arg_2 && local_12 === local_11;
  imported_7(() => () => arg_5?.(""), [local_11, arg_5]);
  const local_15 = imported_4(null);
  imported_7(() => local_13(""), [local_11]);
  const local_16 = () => {
    arg_5?.("");
    local_13("");
    requestAnimationFrame(() =>
      local_15.current?.focus({
        preventScroll: true,
      }),
    );
  };
  const local_17 = imported_9((arg) => arg.typingByChat[arg_2]?.expiresAt ?? 0);
  const [local_18, local_19] = imported_3(false);
  imported_7(() => {
    const local = local_17 - Date.now();
    local_19(local > 0);
    if (local <= 0) {
      return;
    }
    const local_2 = local_a3c1aa31.setTimeout(
      () => local_19(false),
      local + 50,
    );
    return () => local_a3c1aa31.clearTimeout(local_2);
  }, [local_17]);
  const local_20 = imported_9((arg) => arg.toggleInfoPanel);
  const local_21 = () => {
    !local_2 ||
      imported_55.getState().profile?.id !== local_2 ||
      !imported_17(local_10) ||
      (local
        ? imported_24(`/@${imported_53}`)
        : (arg_2 || (!arg_3 && arg.id)) && local_20());
  };
  const local_22 = imported_9((arg) => arg.wsConnected);
  const [local_23, local_24] = imported_3(
    () => typeof navigator !== "undefined" && navigator.onLine === false,
  );
  imported_7(() => {
    const local = () => local_24(navigator.onLine === false);
    local_a3c1aa31.addEventListener("offline", local);
    local_a3c1aa31.addEventListener("online", local);
    return () => {
      local_a3c1aa31.removeEventListener("offline", local);
      local_a3c1aa31.removeEventListener("online", local);
    };
  }, []);
  return imported_2("div", {
    className: `${local_8172399f.header} ${local_14 ? local_8172399f.searchActive : ""}`,
    "data-chat-topbar": true,
    children: [
      local_14
        ? imported_2(
            fn_791ae2f5,
            {
              chatId: arg_2,
              onClose: local_16,
              onQueryChange: arg_5,
            },
            local_11,
          )
        : imported_2(imported_22, {
            children: [
              arg_4 &&
                imported_2("button", {
                  type: "button",
                  className: local_8172399f.backButton,
                  onClick: arg_4,
                  "aria-label": "Назад",
                  children: imported_2(imported_149, {
                    size: 20,
                  }),
                }),
              imported_2("div", {
                className: local_8172399f.avatarWrap,
                children: [
                  imported_2("div", {
                    className: local_8172399f.avatar,
                    children: imported_2(fn_24788646, {
                      src: local_6.avatar,
                      emoji: local_6.avatarEmoji,
                      name: local_7,
                      fallbackClass: local_8172399f.avatarFallback,
                    }),
                  }),
                  local_22 &&
                    local_8 &&
                    imported_2("span", {
                      className: local_8172399f.onlineDot,
                    }),
                ],
              }),
              imported_2("button", {
                type: "button",
                className: local_8172399f.info,
                onClick: local_21,
                disabled: !local && !arg_2 && !arg.id,
                title: local ? `Открыть профиль @${imported_53}` : undefined,
                children: [
                  imported_2("div", {
                    className: local_8172399f.nameRow,
                    children: imported_2(imported_20, {
                      userId: arg_3 || local_5 || local_3 ? undefined : arg.id,
                      name: local_7,
                      size: "sm",
                      className: `${local_8172399f.name} ${local_8172399f.identityName}`,
                      verified:
                        !local_5 &&
                        !local_3 &&
                        (local_4?.verified ??
                          local_4?.isVerified ??
                          arg.verified),
                      pin: local_5 || local_3 ? null : local_4?.pin,
                      hasNuksta: !local_3 && local_4?.hasNuksta,
                    }),
                  }),
                  imported_2("div", {
                    className: local_8172399f.status,
                    children: local
                      ? imported_2("span", {
                          className: local_8172399f.statusText,
                          children: "Системные уведомления",
                        })
                      : local_5
                        ? imported_2("span", {
                            className: local_8172399f.statusText,
                            children: "Аккаунт удалён",
                          })
                        : local_3
                          ? imported_2("span", {
                              className: local_8172399f.statusText,
                              children: "Ваши заметки и файлы",
                            })
                          : local_22
                            ? local_18
                              ? imported_2(local_9b50572e, {
                                  chatId: arg_2,
                                })
                              : arg_3
                                ? imported_2("span", {
                                    className: local_8172399f.statusText,
                                    children: "Группа",
                                  })
                                : local_8
                                  ? imported_2("span", {
                                      className: local_8172399f.statusOnline,
                                      children: "в сети",
                                    })
                                  : imported_2("span", {
                                      className: local_8172399f.statusText,
                                      children: local_9,
                                    })
                            : imported_2("span", {
                                className: local_8172399f.statusText,
                                children: "Соединение…",
                              }),
                  }),
                ],
              }),
              arg_2 &&
                imported_2("button", {
                  ref: local_15,
                  type: "button",
                  className: local_8172399f.historySearchButton,
                  "aria-label": "Поиск по истории сообщений",
                  onClick: () => local_13(local_11),
                  children: imported_2(imported_49, {
                    size: 20,
                  }),
                }),
            ],
          }),
      imported_2("div", {
        className: local_8172399f.miniPlayer,
        "data-chat-miniplayer": true,
        children: imported_2(imported_54, {}),
      }),
      !local_22 &&
        imported_2("div", {
          className: local_8172399f.connectionNotice,
          role: "status",
          children: local_23
            ? "Нет сети. Проверьте подключение"
            : "Восстанавливаем связь. Сообщения могут приходить с задержкой",
        }),
    ],
  });
};
const local_f06debfc_7 = 50;
const local_f06debfc_8 = 500;
function fn_630e94fa({
  rowRef: arg,
  message: arg_2,
  onReply: arg_3,
  onOpenMenu: arg_4,
  isSelecting: arg_5,
  replyDisabled: arg_6 = false,
}) {
  const [local, local_2] = imported_3(0);
  const [local_3, local_4] = imported_3(false);
  const local_5 = imported_4(arg_2);
  const local_6 = imported_4(arg_3);
  const local_7 = imported_4(arg_4);
  const local_8 = imported_4(arg_5);
  local_5.current = arg_2;
  local_6.current = arg_3;
  local_7.current = arg_4;
  local_8.current = arg_5;
  imported_7(() => {
    const local = arg.current;
    if (!local) {
      return;
    }
    let local_2 = 0;
    let local_3 = 0;
    let local_4 = false;
    let local_5 = false;
    let local_6 = 0;
    let local_7 = null;
    let local_8 = false;
    let local_9 = -Infinity;
    let local_10 = false;
    let local_11 = false;
    let local_12 = 0;
    let local_13 = 0;
    let local_14 = 0;
    let local_15 = 0;
    let local_16 = "";
    const local_17 = () => {
      if (local_7) {
        clearTimeout(local_7);
        local_7 = null;
      }
    };
    const local_18 = () => {
      local_4 = false;
      local_17();
      local_6 = 0;
      local_4(false);
      local_2(0);
    };
    const local_19 = (arg) => {
      local_9 = performance.now();
      local_18();
      arg.touches.length === 1 &&
        (local_8.current ||
          ((local_2 = arg.touches[0].clientX),
          (local_3 = arg.touches[0].clientY),
          (local_4 = true),
          (local_5 = false),
          (local_6 = 0),
          (local_8 = false),
          local_7.current &&
            (local_7 = setTimeout(() => {
              local_7 = null;
              local_8 = true;
              if (navigator.vibrate) {
                navigator.vibrate(10);
              }
              local_7.current?.(local_5.current.id);
            }, local_f06debfc_8))));
    };
    const local_20 = (arg) => {
      if (!local_4) {
        return;
      }
      if (arg.touches.length !== 1) {
        local_18();
        return;
      }
      const local = arg.touches[0].clientX - local_2;
      const local_2 = arg.touches[0].clientY - local_3;
      if (Math.abs(local) > 15 || Math.abs(local_2) > 15) {
        local_17();
      }
      if (!arg_6) {
        if (!local_5) {
          if (Math.abs(local) < 8 && Math.abs(local_2) < 8) {
            return;
          }
          if (Math.abs(local_2) > Math.abs(local)) {
            local_4 = false;
            local_17();
            return;
          }
          local_5 = true;
          local_4(true);
        }
        if (local < 0) {
          arg.preventDefault();
          local_6 = Math.max(local, -80);
          local_2(local_6);
        } else {
          local_6 = 0;
          local_2(0);
        }
      }
    };
    const local_21 = (arg) => {
      if (
        local_4 &&
        local_8 &&
        arg.cancelable &&
        local_5.current.entities?.some((arg) => arg.type === "sticker")
      ) {
        arg.preventDefault();
      }
      if (local_4) {
        local_4 = false;
        local_17();
        local_4(false);
        if (
          !local_8 &&
          Math.abs(local_6) >= local_f06debfc_7 &&
          local_6.current
        ) {
          local_6.current(local_5.current);
        }
        local_2(0);
      }
    };
    const local_22 = (arg = false) => {
      if (!local_10) {
        return;
      }
      const local =
        arg &&
        local_10 &&
        local_11 &&
        !local_8.current &&
        local_14 <= -local_f06debfc_7;
      if (local_11) {
        local_15 = performance.now() + 250;
      }
      local_10 = false;
      local_11 = false;
      local_14 = 0;
      local.style.userSelect = local_16;
      local_4(false);
      local_2(0);
      local_a3c1aa31.removeEventListener("mousemove", local_23);
      local_a3c1aa31.removeEventListener("mouseup", local_24);
      local_a3c1aa31.removeEventListener("blur", local_25);
      local && local_6.current?.(local_5.current);
    };
    const local_23 = (arg) => {
      if (!local_10) {
        return;
      }
      if (!(arg.buttons & 1) || local_8.current) {
        local_22();
        return;
      }
      const local = arg.clientX - local_12;
      const local_2 = arg.clientY - local_13;
      if (!local_11) {
        if (Math.max(Math.abs(local), Math.abs(local_2)) < 8) {
          return;
        }
        if (local >= 0 || Math.abs(local_2) > Math.abs(local)) {
          local_22();
          return;
        }
        local_11 = true;
        local.style.userSelect = "none";
        local_4(true);
      }
      arg.preventDefault();
      document.getSelection()?.removeAllRanges();
      local_14 = Math.max(-80, Math.min(0, local));
      local_2(local_14);
    };
    const local_24 = () => local_22(true);
    const local_25 = () => local_22();
    const local_26 = (arg) => {
      if (
        arg.button !== 0 ||
        arg.ctrlKey ||
        arg.metaKey ||
        arg.altKey ||
        arg.shiftKey ||
        local_8.current ||
        arg_6 ||
        !local_6.current ||
        performance.now() - local_9 < 800
      ) {
        return;
      }
      const local = arg.target instanceof Element ? arg.target : null;
      if (!(
        !local?.closest("[data-message-bubble]") ||
        local.closest(
          '[data-message-text],button,a,input,textarea,[role="button"],[role="slider"],img,video,audio',
        )
      )) {
        local_16 = local.style.userSelect;
        local_10 = true;
        local_11 = false;
        local_14 = 0;
        local_12 = arg.clientX;
        local_13 = arg.clientY;
        local_a3c1aa31.addEventListener("mousemove", local_23);
        local_a3c1aa31.addEventListener("mouseup", local_24);
        local_a3c1aa31.addEventListener("blur", local_25);
      }
    };
    const local_27 = (arg) => {
      if (performance.now() < local_15) {
        arg.preventDefault();
        arg.stopPropagation();
      }
    };
    local.addEventListener("touchstart", local_19, {
      passive: true,
    });
    local.addEventListener("touchmove", local_20, {
      passive: false,
    });
    local.addEventListener("touchend", local_21);
    local.addEventListener("touchcancel", local_18);
    local.addEventListener("mousedown", local_26);
    local.addEventListener("click", local_27, true);
    return () => {
      local_17();
      local.removeEventListener("touchstart", local_19);
      local.removeEventListener("touchmove", local_20);
      local.removeEventListener("touchend", local_21);
      local.removeEventListener("touchcancel", local_18);
      local_22();
      local.removeEventListener("mousedown", local_26);
      local.removeEventListener("click", local_27, true);
    };
  }, [arg, arg_6]);
  const local_9 = Math.min(Math.abs(local) / local_f06debfc_7, 1);
  return {
    dragX: local,
    isDragging: local_3,
    replyOpacity: local_9,
    replyScale: 0.6 + 0.4 * local_9,
  };
}
const local_f06debfc_9 = 240;
function fn_6159a4eb(arg, arg_2) {
  const local = new Map(arg_2.map((arg) => [imported_56(arg.reaction), arg]));
  const local_2 = [
    ...arg.flatMap((arg) => {
      const local = imported_56(arg.view.reaction);
      const local_2 = local.get(local);
      if (local_2) {
        return (local.delete(local), [local_2]);
      }
      return [];
    }),
    ...local.values(),
  ].map((arg) => {
    const local = arg.find(
      (arg) => imported_56(arg.view.reaction) === imported_56(arg.reaction),
    );
    return {
      view: arg,
      leaving: false,
      ...(local?.animate === false
        ? {
            animate: false,
          }
        : {}),
    };
  });
  const local_3 = new Set(arg_2.map((arg) => imported_56(arg.reaction)));
  arg.forEach((arg, arg_2) => {
    if (!local_3.has(imported_56(arg.view.reaction))) {
      local_2.splice(Math.min(arg_2, local_2.length), 0, {
        ...arg,
        leaving: true,
      });
    }
  });
  return local_2;
}
function fn_357a425b(arg) {
  const local = (arg ?? []).filter(
    (arg) => arg.reaction.type === "emoji" && arg.count > 0,
  );
  const local_2 = JSON.stringify(
    local.map((arg) => [imported_56(arg.reaction), arg.count, arg.chosen]),
  );
  const [local_3, local_4] = imported_3(() => ({
    signature: local_2,
    entries: fn_6159a4eb([], local).map((arg) => ({
      ...arg,
      animate: false,
    })),
  }));
  let local_5 = local_3;
  if (local_3.signature !== local_2) {
    local_5 = {
      signature: local_2,
      entries: fn_6159a4eb(local_3.entries, local),
    };
    local_4(local_5);
  }
  imported_7(() => {
    if (!local_5.entries.some((arg) => arg.leaving)) {
      return;
    }
    const local = local_a3c1aa31.setTimeout(() => {
      local_4((arg) => ({
        ...arg,
        entries: arg.entries.filter((arg) => !arg.leaving),
      }));
    }, local_f06debfc_9);
    return () => local_a3c1aa31.clearTimeout(local);
  }, [local_5]);
  return local_5.entries;
}
const local_d7e95325 = "c_grid";
const local_e70c8618 = "c_cell";
const local_dc707a91 = "c_single";
const local_9938f8e5 = "c_grid2";
const local_602ba952 = "c_grid3";
const local_41f1434a = "c_grid4";
const local_396628bc = "c_rows";
const local_ab7982d5_2 = "c_row";
const local_b73f1b7e = "c_flush";
const local_571aba40 = "c_flushWrap";
const local_a03a8470 = {
  grid: local_d7e95325,
  cell: local_e70c8618,
  single: local_dc707a91,
  grid2: local_9938f8e5,
  grid3: local_602ba952,
  grid4: local_41f1434a,
  rows: local_396628bc,
  row: local_ab7982d5_2,
  flush: local_b73f1b7e,
  flushWrap: local_571aba40,
};
function fn_9acc0f06(arg, arg_2) {
  const local = Number.isFinite(arg) && arg > 0 ? arg : 320;
  const local_2 = Number.isFinite(arg_2) && arg_2 > 0 ? arg_2 : 240;
  const local_3 = Math.min(1, 420 / local, 400 / local_2);
  return {
    width: Math.round(Math.max(128, local * local_3)),
    height: Math.round(Math.max(96, local_2 * local_3)),
  };
}
function fn_1891477b(arg) {
  if (arg === 5) {
    return [2, 3];
  }
  const local = [];
  let local_2 = arg;
  while (local_2 >= 3) {
    local.push(3);
    local_2 -= 3;
  }
  if (local_2 > 0) {
    local.push(local_2);
  }
  if (
    local.length >= 2 &&
    local[local.length - 1] === 1 &&
    local[local.length - 2] === 3
  ) {
    local[local.length - 2] = 2;
    local[local.length - 1] = 2;
  }
  return local;
}
const local_5d5ef5f1 = ({ img: arg, index: arg_2, onOpen: arg_3 }) => {
  const local = imported_9((arg) => arg.activeChatId);
  const { ref: local_2, visible: local_3 } = fn_13c0682d();
  const { src: local_4, refreshSrc: local_5 } = imported_58(
    local,
    arg.fileId,
    arg.url,
    arg.thumbUrl,
    local_3,
  );
  return imported_2("button", {
    ref: local_2,
    type: "button",
    className: local_a03a8470.cell,
    onClick: (arg) => arg_3(arg_2, arg.currentTarget),
    "aria-label": "Открыть изображение",
    children: imported_2(fn_f24b0700, {
      src: local_4,
      pending: local_3 && !local_4 && !!(arg.thumbUrl || arg.url),
      thumbhash: arg.thumbhash,
      uploadProgress: arg.uploadProgress,
      onCancel: arg.onCancelUpload,
      refreshSrc: arg.fileId ? local_5 : undefined,
    }),
  });
};
function fn_d889ae76({ images: arg, flush: arg_2 }) {
  const local = imported_4(imported_62()).current;
  const local_2 = imported_57((arg) => arg.open);
  const local_3 = imported_4(null);
  if (arg.length === 0) {
    return null;
  }
  const local_4 = (arg, arg_2) => {
    if (!imported_59(local)) {
      return;
    }
    const local = imported_60(arg_2);
    const local_2 = (arg) => {
      if (
        !imported_59(local) ||
        matchMedia("(hover: hover) and (pointer: fine)").matches
      ) {
        return null;
      }
      const local = local_3.current?.querySelectorAll("img")[arg];
      if (local) {
        return imported_60(local);
      }
      return null;
    };
    const local_3 = imported_9.getState().activeChatId;
    local_2(imported_61(local_3, arg), arg, local, local_2, {
      zoomable: true,
    });
  };
  const local_5 = arg.length;
  const local_6 = (arg) => {
    if (!arg_2) {
      return arg;
    }
    const local = imported_6(arg[0]?.thumbhash);
    return imported_2("div", {
      className: local_a03a8470.flushWrap,
      style: local
        ? {
            backgroundImage: `url(${local})`,
          }
        : undefined,
      onClick: (arg) => {
        if (arg.target !== arg.currentTarget) {
          return;
        }
        const local = local_3.current?.querySelector("img");
        if (local) {
          local_4(0, local);
        }
      },
      children: arg,
    });
  };
  if (local_5 <= 4) {
    const local =
      local_5 === 1
        ? local_a03a8470.single
        : local_5 === 2
          ? local_a03a8470.grid2
          : local_5 === 3
            ? local_a03a8470.grid3
            : local_a03a8470.grid4;
    const local_2 = local_5 === 1 ? arg[0] : null;
    const local_3 = local_2 ? fn_9acc0f06(local_2.width, local_2.height) : null;
    const local_4 = local_3
      ? {
          width: `${local_3.width}px`,
          aspectRatio: `${local_3.width} / ${local_3.height}`,
        }
      : undefined;
    return local_6(
      imported_2("div", {
        ref: local_3,
        className: `${local_a03a8470.grid} ${local} ${arg_2 ? local_a03a8470.flush : ""}`,
        style: local_4,
        children: arg.map((arg, arg_2) =>
          imported_2(
            local_5d5ef5f1,
            {
              img: arg,
              index: arg_2,
              onOpen: local_4,
            },
            arg.id ?? arg_2,
          ),
        ),
      }),
    );
  }
  const local_7 = fn_1891477b(local_5);
  let local_8 = 0;
  return local_6(
    imported_2("div", {
      ref: local_3,
      className: `${local_a03a8470.rows} ${arg_2 ? local_a03a8470.flush : ""}`,
      children: local_7.map((arg, arg_2) => {
        const local = arg.slice(local_8, local_8 + arg);
        const local_2 = local_8;
        local_8 += arg;
        return imported_2(
          "div",
          {
            className: local_a03a8470.row,
            children: local.map((arg, arg_2) =>
              imported_2(
                local_5d5ef5f1,
                {
                  img: arg,
                  index: local_2 + arg_2,
                  onOpen: local_4,
                },
                arg.id ?? local_2 + arg_2,
              ),
            ),
          },
          arg_2,
        );
      }),
    }),
  );
}
const local_5edface8_2 = "c_ring";
const local_c2837da0 = {
  ring: local_5edface8_2,
};
function fn_738c0906({ progress: arg, size: arg_2 = 40 }) {
  const local = 2 * Math.PI * 15;
  const local_2 = Math.max(0, Math.min(1, arg));
  const local_3 = local * (1 - local_2);
  const local_4 = arg_2 / 2;
  return imported_2("svg", {
    className: local_c2837da0.ring,
    width: arg_2,
    height: arg_2,
    viewBox: `0 0 ${arg_2} ${arg_2}`,
    "aria-hidden": "true",
    children: [
      imported_2("circle", {
        cx: local_4,
        cy: local_4,
        r: 15,
        fill: "none",
        stroke: "rgba(255, 255, 255, 0.3)",
        strokeWidth: 3,
      }),
      imported_2("circle", {
        cx: local_4,
        cy: local_4,
        r: 15,
        fill: "none",
        stroke: "#fff",
        strokeWidth: 3,
        strokeLinecap: "round",
        strokeDasharray: local,
        strokeDashoffset: local_3,
        transform: `rotate(-90 ${local_4} ${local_4})`,
      }),
    ],
  });
}
const local_9e87ce8c = "c_button";
const local_e3cffaad = {
  button: local_9e87ce8c,
};
function fn_a77ecf80({
  id: arg,
  url: arg_2,
  name: arg_3,
  className: arg_4 = "",
}) {
  const local = imported_4(imported_62()).current;
  const [local_2, local_3] = imported_3(false);
  const local_4 = imported_4(false);
  return imported_2("button", {
    type: "button",
    className: `${local_e3cffaad.button} ${arg_4}`,
    disabled: local_2,
    "aria-label": `Скачать ${arg_3}`,
    onClick: async (arg) => {
      arg.stopPropagation();
      if (!local_4.current) {
        local_4.current = true;
        local_3(true);
        try {
          await imported_63(
            local,
            imported_9.getState().activeChatId,
            arg,
            arg_2,
            arg_3,
          );
        } finally {
          local_4.current = false;
          local_3(false);
        }
      }
    },
    children: imported_2(imported_151, {
      size: 18,
    }),
  });
}
function fn_61570b7c({
  id: arg,
  url: arg_2,
  name: arg_3 = "Видео",
  thumbUrl: arg_4,
  thumbhash: arg_5,
  width: arg_6,
  height: arg_7,
  durationMs: arg_8,
  flush: arg_9,
  uploadProgress: arg_10,
  onCancelUpload: arg_11,
  messageId: arg_12,
}) {
  const local = imported_4(imported_62()).current;
  const { ref: local_2, visible: local_3 } = fn_13c0682d();
  const local_4 = imported_64((arg) => arg.open);
  const local_5 = imported_4(false);
  const [local_6, local_7] = imported_3(false);
  const local_8 = imported_9((arg) => arg.activeChatId);
  const { src: local_9, refreshSrc: local_10 } = imported_65(
    local_8,
    arg_4 ? arg : undefined,
    arg_4 ?? "",
    local_3 && !!arg_4,
  );
  const local_11 = imported_6(arg_5);
  const { width: local_12, height: local_13 } = fn_9acc0f06(arg_6, arg_7);
  const local_14 = typeof arg_10 === "number";
  const local_15 = async () => {
    if (local_14 || local_5.current || !imported_59(local)) {
      return;
    }
    local_5.current = true;
    local_7(true);
    const local = imported_9.getState().activeChatId;
    try {
      const local = await imported_68(local, arg, arg_2);
      if (!imported_59(local) || imported_9.getState().activeChatId !== local) {
        return;
      }
      local_4({
        url: local,
        width: arg_6,
        height: arg_7,
        poster: local_9 ?? local_11,
        source:
          local && arg_12
            ? {
                chatId: local,
                messageId: arg_12,
              }
            : undefined,
        sourceRect: imported_60(local_2.current),
        resolveCloseRect: () => imported_60(local_2.current),
        resolveUrl: async () => {
          if (!imported_59(local)) {
            return null;
          }
          const local = await imported_68(local, arg, local);
          if (imported_59(local)) {
            return local;
          }
          return null;
        },
        onDownload: () => imported_63(local, local, arg, local, arg_3),
      });
    } catch (error) {
      if (
        imported_59(local) &&
        !(error instanceof Error && error.name === "AbortError")
      ) {
        imported_26.error("Не удалось открыть видео. Попробуйте ещё раз");
      }
    } finally {
      local_5.current = false;
      local_7(false);
    }
  };
  return imported_2("div", {
    className: arg_9 ? local_53900a37.videoFlushWrap : undefined,
    children: imported_2("div", {
      ref: local_2,
      className: `${local_53900a37.videoPreview} ${arg_9 ? local_53900a37.videoPreviewFlush : ""}`,
      style: {
        aspectRatio: `${local_12}/${local_13}`,
        width: `${local_12}px`,
        minHeight: "96px",
        ...(local_11
          ? {
              backgroundImage: `url(${local_11})`,
              backgroundSize: "cover",
            }
          : {}),
      },
      children: [
        imported_2("button", {
          type: "button",
          className: local_53900a37.videoOpen,
          "aria-label": "Открыть видео",
          "aria-busy": local_6 || undefined,
          disabled: local_14 || local_6,
          onClick: local_15,
          children: [
            arg_4 &&
              imported_2(fn_f24b0700, {
                src: local_9,
                refreshSrc: local_10,
                thumbhash: arg_5,
                alt: "",
              }),
            imported_2("span", {
              className: local_53900a37.videoPlayOverlay,
              children: local_6 ? "…" : imported_2(imported_66, {}),
            }),
            imported_2("span", {
              className: local_53900a37.videoDuration,
              children: arg_8 ? imported_67(arg_8 / 1000) : "Видео",
            }),
          ],
        }),
        !local_14 &&
          imported_2(fn_a77ecf80, {
            id: arg,
            url: arg_2,
            name: arg_3,
            className: local_53900a37.videoDownload,
          }),
        local_14 &&
          imported_2("div", {
            className: local_53900a37.uploadOverlay,
            children: [
              imported_2("button", {
                type: "button",
                className: local_53900a37.uploadCancel,
                onClick: (arg) => {
                  arg.stopPropagation();
                  arg_11?.();
                },
                "aria-label": "Отменить отправку",
                children: [
                  imported_2(fn_738c0906, {
                    progress: arg_10,
                  }),
                  imported_2(imported_8, {
                    size: 14,
                  }),
                ],
              }),
              imported_2("span", {
                children: [Math.round(arg_10 * 100), "%"],
              }),
            ],
          }),
      ],
    }),
  });
}
const local_24b9c46e_2 = "c_audio";
const local_5e719db6 = "c_playBtn";
const local_0fec11c8 = "c_cancelIcon";
const local_e148243e = "c_body";
const local_8d0c49b2_3 = "c_name";
const local_1d91c105 = "c_metaRow";
const local_edca84d6 = "c_progressRow";
const local_15aa885a_3 = "c_time";
const local_e2c0c459 = {
  audio: local_24b9c46e_2,
  playBtn: local_5e719db6,
  cancelIcon: local_0fec11c8,
  body: local_e148243e,
  name: local_8d0c49b2_3,
  metaRow: local_1d91c105,
  progressRow: local_edca84d6,
  time: local_15aa885a_3,
};
function fn_bd429082({
  id: arg,
  url: arg_2,
  name: arg_3,
  size: arg_4,
  durationMs: arg_5,
  uploadProgress: arg_6,
  messageId: arg_7,
}) {
  const local = imported_4(imported_62()).current;
  const local_2 = imported_69((arg) => arg.track?.id === arg);
  const local_3 = imported_69((arg) => arg.track?.id === arg && arg.isPlaying);
  const local_4 = imported_69((arg) => {
    if (arg.track?.id === arg) {
      return arg.currentTime;
    }
    return 0;
  });
  const local_5 = imported_69((arg) => {
    if (arg.track?.id === arg) {
      return arg.duration;
    }
    return 0;
  });
  const local_6 = typeof arg_6 === "number";
  const [local_7, local_8] = imported_3(null);
  imported_7(() => {
    if (arg_5 || !arg_2) {
      return;
    }
    const local = new Audio();
    local.preload = "metadata";
    const local_2 = () => {
      if (
        imported_59(local) &&
        isFinite(local.duration) &&
        local.duration > 0
      ) {
        local_8(local.duration);
      }
    };
    local.addEventListener("loadedmetadata", local_2);
    local.src = arg_2;
    return () => {
      local.removeEventListener("loadedmetadata", local_2);
      local.removeAttribute("src");
      local.load();
    };
  }, [arg_5, arg_2, local]);
  const local_9 = arg_5 ? arg_5 / 1000 : (local_7 ?? 0);
  const local_10 = local_2 ? local_5 : arg_5 ? arg_5 / 1000 : 0;
  const local_11 = local_2 ? local_4 : 0;
  const local_12 = async () => {
    if (!imported_59(local)) {
      return;
    }
    if (local_2) {
      imported_72({
        id: arg,
        url: arg_2,
        name: arg_3,
        durationMs: arg_5,
      });
      return;
    }
    const local = imported_9.getState().activeChatId;
    try {
      const local = await imported_68(local, arg, arg_2);
      if (!imported_59(local)) {
        return;
      }
      imported_72({
        id: arg,
        url: local,
        name: arg_3,
        durationMs: arg_5,
        source:
          local && arg_7
            ? {
                chatId: local,
                messageId: arg_7,
              }
            : undefined,
        resolveUrl: async () => {
          if (!imported_59(local)) {
            return null;
          }
          const local = await imported_68(local, arg, local);
          if (imported_59(local)) {
            return local;
          }
          return null;
        },
      });
    } catch {}
  };
  const local_13 = imported_9((arg) => arg.cancelUpload);
  const local_14 = (arg) => {
    arg.stopPropagation();
    if (!local_6) {
      local_12();
    }
  };
  const local_15 = (arg) => {
    arg.stopPropagation();
    if (!local_6) {
      local_12();
      return;
    }
    if (arg_7) {
      local_13(arg_7);
    }
  };
  return imported_2("div", {
    className: `${local_e2c0c459.audio} ${local_2 ? local_e2c0c459.active : ""}`,
    onClick: local_14,
    children: [
      imported_2("button", {
        type: "button",
        className: local_e2c0c459.playBtn,
        onClick: local_15,
        "aria-label": local_6
          ? "Отменить отправку"
          : local_3
            ? "Пауза"
            : "Воспроизвести",
        title: local_6 ? "Отменить отправку" : undefined,
        children: local_6
          ? imported_2(imported_22, {
              children: [
                imported_2(fn_738c0906, {
                  progress: arg_6 ?? 0,
                }),
                imported_2("span", {
                  className: local_e2c0c459.cancelIcon,
                  children: imported_2(imported_8, {
                    size: 14,
                  }),
                }),
              ],
            })
          : local_3
            ? imported_2(imported_70, {})
            : imported_2(imported_66, {}),
      }),
      imported_2("div", {
        className: local_e2c0c459.body,
        children: [
          imported_2("div", {
            className: local_e2c0c459.name,
            title: arg_3,
            children: arg_3,
          }),
          local_2
            ? imported_2("div", {
                className: local_e2c0c459.progressRow,
                children: imported_2("div", {
                  className: local_e2c0c459.time,
                  children: [
                    imported_67(local_11),
                    "../site/index.html",
                    imported_67(local_10),
                  ],
                }),
              })
            : imported_2("div", {
                className: local_e2c0c459.metaRow,
                children: [
                  arg_4 !== undefined ? imported_71(arg_4) : null,
                  local_9 > 0 ? imported_67(local_9) : null,
                ]
                  .filter(Boolean)
                  .join(", "),
              }),
        ],
      }),
      !local_6 &&
        imported_2(fn_a77ecf80, {
          id: arg,
          url: arg_2,
          name: arg_3,
        }),
    ],
  });
}
const local_1df75f20 = imported_75(() => ({
  values: {},
}));
const local_a1e12a9e_3 = new Map();
const local_a1e12a9e_4 = new Set();
const local_a1e12a9e_5 = new Set();
const local_a1e12a9e_6 = new Map();
const local_c4cfbc48 = (arg, arg_2) => `${arg}:${arg_2}`;
function fn_bf586058(arg, arg_2, arg_3) {
  local_1df75f20.setState((arg) => ({
    values: {
      ...arg.values,
      [local_c4cfbc48(arg, arg_2)]: arg_3,
    },
  }));
}
async function fn_157d344e(arg, arg_2) {
  const local = local_c4cfbc48(arg, arg_2);
  if (
    local_1df75f20.getState().values[local] ||
    local_a1e12a9e_5.has(local) ||
    (local_a1e12a9e_6.get(local) ?? 0) > Date.now()
  ) {
    return;
  }
  const local_2 = imported_18();
  local_a1e12a9e_5.add(local);
  try {
    await imported_25.markVoiceHeard(arg, arg_2);
    if (imported_17(local_2)) {
      fn_bf586058(arg, arg_2, true);
    }
  } catch {
    if (imported_17(local_2)) {
      local_a1e12a9e_6.set(local, Date.now() + 30000);
    }
  } finally {
    if (imported_17(local_2)) {
      local_a1e12a9e_5.delete(local);
    }
  }
}
function fn_f2f0bc7d(arg, arg_2, arg_3) {
  const local = imported_9.getState();
  if (local.activeChatId !== arg) {
    return;
  }
  const local_2 = [...(local.messagesByChat[arg] ?? [])].sort((arg, arg_2) =>
    imported_74(arg.message_id).localeCompare(imported_74(arg_2.message_id)),
  );
  const local_3 = local_2.findIndex((arg) => arg.message_id === arg_2);
  if (local_3 < 0) {
    return;
  }
  const local_4 = local_2[local_3 + arg_3];
  if (
    local_4 &&
    !local_4.is_deleted &&
    !local_4.unavailable &&
    !local_4._sendStatus &&
    local_4.attachments.some(
      (arg) => arg.waveform && arg.mime?.startsWith("audio/"),
    )
  ) {
    return local_4;
  }
}
function fn_e6aaae97(arg, arg_2, arg_3, arg_4, arg_5) {
  const local = imported_18();
  const local_2 = async (arg) => {
    if (!imported_17(local)) {
      return;
    }
    const local = fn_f2f0bc7d(arg, arg_2, arg);
    const local_2 = local?.attachments.find(
      (arg) => arg.waveform && arg.mime?.startsWith("audio/"),
    );
    if (!(!local || !local_2)) {
      try {
        const local = await imported_68(arg, local_2.fileId, local_2.url);
        if (
          !imported_17(local) ||
          fn_f2f0bc7d(arg, arg_2, arg)?.message_id !== local.message_id
        ) {
          return;
        }
        await imported_73(
          fn_e6aaae97(
            arg,
            local.message_id,
            local_2.fileId,
            local,
            local_2.durationMs ?? 0,
          ),
        );
      } catch {}
    }
  };
  return {
    id: `voice:${arg}:${arg_2}:${arg_3}`,
    url: arg_4,
    name: "Голосовое сообщение",
    durationMs: arg_5,
    source: {
      chatId: arg,
      messageId: arg_2,
    },
    resolveUrl: async () => {
      if (imported_17(local)) {
        return imported_68(arg, arg_3, arg_4);
      }
      return null;
    },
    onProgress: (arg) => {
      if (imported_17(local) && arg >= Math.min(2, (arg_5 / 1000) * 0.8)) {
        fn_157d344e(arg, arg_2);
      }
    },
    onEnded: () => {
      if (imported_17(local)) {
        fn_157d344e(arg, arg_2);
        local_2(1);
      }
    },
    navigate: (arg) => local_2(arg),
    canNavigate: (arg) => !!fn_f2f0bc7d(arg, arg_2, arg),
  };
}
imported_76(() => {
  local_1df75f20.setState({
    values: {},
  });
  local_a1e12a9e_3.clear();
  local_a1e12a9e_4.clear();
  local_a1e12a9e_5.clear();
  local_a1e12a9e_6.clear();
});
function fn_2ffbf007(arg, arg_2, arg_3, arg_4) {
  if (!isFinite(arg) || arg <= 0) {
    return Math.max(1, arg_4);
  }
  return Math.max(1, Math.floor((arg + arg_3) / (arg_2 + arg_3)));
}
function fn_2f750cc9(arg, arg_2) {
  if (arg_2 <= 0 || arg.length === 0) {
    return [];
  }
  if (arg.length === arg_2) {
    return arg;
  }
  const local = new Array(arg_2);
  if (arg.length > arg_2) {
    for (let local = 0; local < arg_2; local++) {
      const local = Math.floor((local * arg.length) / arg_2);
      const local_2 = Math.max(
        local + 1,
        Math.floor(((local + 1) * arg.length) / arg_2),
      );
      let local_3 = 0;
      for (let local = local; local < local_2 && local < arg.length; local++) {
        if (arg[local] > local_3) {
          local_3 = arg[local];
        }
      }
      local[local] = local_3;
    }
  } else {
    for (let local = 0; local < arg_2; local++) {
      const local = Math.min(
        arg.length - 1,
        Math.floor((local * arg.length) / arg_2),
      );
      local[local] = arg[local];
    }
  }
  return local;
}
function fn_59f791ee({ bars: arg, progress: arg_2, classes: arg_3 }) {
  return imported_2(imported_22, {
    children: [
      imported_2("div", {
        className: arg_3.layer,
        children: arg.map((arg, arg_2) =>
          imported_2(
            "span",
            {
              className: arg_3.bar,
              style: {
                height: `${Math.max(8, arg * 100)}%`,
              },
            },
            arg_2,
          ),
        ),
      }),
      imported_2("div", {
        className: `${arg_3.layer} ${arg_3.fill}`,
        style: {
          clipPath: `inset(0 ${(1 - arg_2) * 100}% 0 0)`,
        },
        children: arg.map((arg, arg_2) =>
          imported_2(
            "span",
            {
              className: `${arg_3.bar} ${arg_3.barActive}`,
              style: {
                height: `${Math.max(8, arg * 100)}%`,
              },
            },
            arg_2,
          ),
        ),
      }),
    ],
  });
}
const local_f06debfc_10 = 3;
const local_f06debfc_11 = 2;
const local_f06debfc_12 = 28;
const local_79c1f903 = "Голосовое сообщение";
const local_f48e8bf7 = ({
  id: arg,
  url: arg_2,
  duration: arg_3,
  levels: arg_4,
  messageId: arg_5,
}) => {
  const local = imported_9((arg) => arg.activeChatId);
  const local_2 = local && arg_5 ? `voice:${local}:${arg_5}:${arg}` : arg;
  const local_3 = imported_4(imported_62()).current;
  const local_4 = imported_69((arg) => arg.track?.id === local_2);
  const local_5 = imported_69(
    (arg) => arg.track?.id === local_2 && arg.isPlaying,
  );
  const local_6 = imported_69((arg) => {
    if (arg.track?.id === local_2) {
      return arg.currentTime;
    }
    return 0;
  });
  const local_7 = imported_69((arg) => {
    if (arg.track?.id === local_2 && arg.duration > 0) {
      return arg.duration;
    }
    return arg_3;
  });
  const local_8 = local_7 > 0 ? Math.min(1, local_6 / local_7) : 0;
  const local_9 = async () => {
    if (!imported_59(local_3)) {
      return;
    }
    const local = imported_9.getState().activeChatId;
    try {
      const local = await imported_68(local, arg, arg_2);
      if (!imported_59(local_3)) {
        return;
      }
      imported_72(
        local && arg_5
          ? fn_e6aaae97(local, arg_5, arg, local, arg_3 * 1000)
          : {
              id: arg,
              url: local,
              name: local_79c1f903,
              durationMs: arg_3 * 1000,
              source:
                local && arg_5
                  ? {
                      chatId: local,
                      messageId: arg_5,
                    }
                  : undefined,
              resolveUrl: async () => {
                if (!imported_59(local_3)) {
                  return null;
                }
                const local = await imported_68(local, arg, local);
                if (imported_59(local_3)) {
                  return local;
                }
                return null;
              },
            },
      );
    } catch {}
  };
  const local_10 = (arg) => {
    arg.stopPropagation();
    if (imported_59(local_3)) {
      if (local_4) {
        imported_72({
          id: local_2,
          url: arg_2,
          name: local_79c1f903,
          durationMs: arg_3 * 1000,
        });
        return;
      }
      local_9();
    }
  };
  const local_11 = imported_4(null);
  const [local_12, local_13] = imported_3(false);
  const local_14 = imported_4(null);
  const local_15 = imported_4(false);
  const [local_16, local_17] = imported_3(0);
  imported_7(() => {
    const local = local_11.current;
    if (!local || typeof ResizeObserver === "undefined") {
      return;
    }
    const local_2 = new ResizeObserver((arg) => {
      for (const local of arg) {
        const local = local.contentRect.width;
        local_17((arg) => {
          if (Math.abs(arg - local) >= 1) {
            return local;
          }
          return arg;
        });
      }
    });
    local_2.observe(local);
    return () => local_2.disconnect();
  }, []);
  const local_18 = (arg) => {
    if (!imported_59(local_3)) {
      return;
    }
    const local = local_11.current;
    if (!local) {
      return;
    }
    const local_2 = local.getBoundingClientRect();
    const local_3 = Math.max(
      0,
      Math.min(1, (arg - local_2.left) / local_2.width),
    );
    if (local_7 > 0) {
      imported_77(local_3 * local_7);
    }
  };
  const local_19 = (arg) => {
    if (arg.pointerType === "touch") {
      local_14.current = {
        id: arg.pointerId,
        x: arg.clientX,
        y: arg.clientY,
        dragging: false,
      };
      local_15.current = false;
      return;
    }
    if (local_5) {
      arg.preventDefault();
      arg.stopPropagation();
      local_13(true);
      local_18(arg.clientX);
      local_11.current?.setPointerCapture(arg.pointerId);
    }
  };
  const local_20 = (arg) => {
    arg.stopPropagation();
    if (local_15.current) {
      local_15.current = false;
      return;
    }
    imported_59(local_3) &&
      (local_5 ||
        (local_4
          ? imported_72({
              id: local_2,
              url: arg_2,
              name: local_79c1f903,
              durationMs: arg_3 * 1000,
            })
          : local_9()));
  };
  const local_21 = (arg) => {
    const local = local_14.current;
    if (local?.id === arg.pointerId) {
      const local = arg.clientX - local.x;
      const local_2 = arg.clientY - local.y;
      if (!local.dragging) {
        if (Math.abs(local_2) > 8 && Math.abs(local_2) >= Math.abs(local)) {
          local_14.current = null;
          local_15.current = true;
          return;
        }
        if (
          !local_5 ||
          Math.abs(local) < 8 ||
          Math.abs(local) <= Math.abs(local_2)
        ) {
          return;
        }
        local.dragging = true;
        local_15.current = true;
        local_13(true);
        local_11.current?.setPointerCapture(arg.pointerId);
      }
      arg.stopPropagation();
      local_18(arg.clientX);
      return;
    }
    if (local_12) {
      local_18(arg.clientX);
    }
  };
  const local_22 = (arg) => {
    local_14.current = null;
    local_13(false);
    if (local_11.current?.hasPointerCapture(arg.pointerId)) {
      local_11.current.releasePointerCapture(arg.pointerId);
    }
  };
  const local_23 = imported_5(() => {
    const local = fn_2ffbf007(
      local_16,
      local_f06debfc_10,
      local_f06debfc_11,
      local_f06debfc_12,
    );
    if (arg_4 && arg_4.length > 0) {
      return fn_2f750cc9(arg_4, local);
    }
    return fn_9325e792(arg, local);
  }, [arg_4, local_16, arg]);
  const local_24 = local_4 && local_6 > 0 ? local_6 : arg_3;
  return imported_2("div", {
    className: local_53900a37.voice,
    onClick: local_20,
    children: [
      imported_2("button", {
        type: "button",
        className: local_53900a37.voicePlay,
        onClick: local_10,
        "aria-label": local_5 ? "Пауза" : "Воспроизвести",
        children: local_5
          ? imported_2(imported_70, {})
          : imported_2(imported_66, {}),
      }),
      imported_2("div", {
        className: local_53900a37.voiceMeta,
        children: [
          imported_2("div", {
            ref: local_11,
            className: local_53900a37.voiceWaveform,
            onPointerDown: local_19,
            onPointerMove: local_21,
            onPointerUp: local_22,
            onPointerCancel: local_22,
            role: "slider",
            tabIndex: 0,
            onKeyDown: (arg) => {
              if (!local_4 || !imported_59(local_3)) {
                return;
              }
              const local =
                arg.key === "Home"
                  ? 0
                  : arg.key === "End"
                    ? local_7
                    : arg.key === "ArrowRight"
                      ? Math.min(local_7, local_6 + 5)
                      : arg.key === "ArrowLeft"
                        ? Math.max(0, local_6 - 5)
                        : null;
              if (local !== null) {
                arg.preventDefault();
                arg.stopPropagation();
                imported_77(local);
              }
            },
            "aria-valuemin": 0,
            "aria-valuemax": Math.round(local_7),
            "aria-valuenow": Math.round(local_6),
            "aria-label": "Перемотать",
            children: imported_2(fn_59f791ee, {
              bars: local_23,
              progress: local_8,
              classes: {
                layer: local_53900a37.voiceBars,
                fill: local_53900a37.voiceBarsFill,
                bar: local_53900a37.voiceBar,
                barActive: local_53900a37.voiceBarActive,
              },
            }),
          }),
          imported_2("div", {
            className: local_53900a37.voiceCaption,
            children: imported_78(local_24),
          }),
        ],
      }),
    ],
  });
};
function fn_9325e792(arg, arg_2) {
  let local = 5381;
  for (let local = 0; local < arg.length; local++) {
    local = ((local << 5) + local + arg.charCodeAt(local)) | 0;
  }
  const local_2 = new Array(arg_2);
  for (let local = 0; local < arg_2; local++) {
    local = (Math.imul(local, 1664525) + 1013904223) | 0;
    const local = ((local >>> 0) % 1000) / 1000;
    const local_2 =
      0.35 + 0.65 * Math.sin((local / Math.max(1, arg_2 - 1)) * Math.PI);
    local_2[local] = Math.max(0.12, local * local_2);
  }
  return local_2;
}
const local_0578902d = new Set([
  "exe",
  "msi",
  "msix",
  "bat",
  "cmd",
  "com",
  "scr",
  "pif",
  "cpl",
  "reg",
  "dll",
  "hta",
  "lnk",
  "gadget",
  "js",
  "jse",
  "mjs",
  "vbs",
  "vbe",
  "wsf",
  "wsh",
  "ps1",
  "psm1",
  "dmg",
  "pkg",
  "app",
  "command",
  "sh",
  "bash",
  "zsh",
  "run",
  "appimage",
  "deb",
  "rpm",
  "apk",
  "apks",
  "jar",
]);
function fn_aa080345(arg) {
  const local = arg.lastIndexOf(".");
  return local !== -1 && local_0578902d.has(arg.slice(local + 1).toLowerCase());
}
const local_7f56a702 = ({
  id: arg,
  url: arg_2,
  name: arg_3,
  mime: arg_4,
  size: arg_5,
  messageId: arg_6,
  uploadProgress: arg_7,
}) => {
  const local = imported_4(imported_62()).current;
  const [local_2, local_3] = imported_3(false);
  const [local_4, local_5] = imported_3(false);
  const local_6 = imported_9((arg) => arg.cancelUpload);
  const local_7 = typeof arg_7 === "number";
  const local_8 = imported_79(arg_3);
  const local_9 = async () => {
    if (imported_59(local)) {
      local_5(true);
      try {
        const local = imported_9.getState().activeChatId;
        const local_2 = await imported_68(local, arg, arg_2);
        if (!imported_59(local)) {
          return;
        }
        imported_81(local_2, arg_3);
      } catch (error) {
        if (
          imported_59(local) &&
          !(error instanceof Error && error.name === "AbortError")
        ) {
          imported_26.error("Не удалось начать скачивание. Попробуйте ещё раз");
        }
      } finally {
        if (imported_59(local)) {
          local_5(false);
          local_3(false);
        }
      }
    }
  };
  const local_10 = (arg) => {
    arg.stopPropagation();
    if (!imported_59(local)) {
      return;
    }
    if (local_7) {
      if (arg_6) {
        local_6(arg_6);
      }
      return;
    }
    if (
      (/^(image|video|audio)\//.test(arg_4) || arg_4 === "application/pdf") &&
      !fn_aa080345(local_8.name)
    ) {
      local_9();
    } else {
      local_3(true);
    }
  };
  return imported_2(imported_22, {
    children: [
      imported_2("div", {
        className: local_53900a37.file,
        onClick: local_10,
        title: local_7 ? "Отменить отправку" : `Скачать ${local_8.name}`,
        children: [
          imported_2("button", {
            type: "button",
            className: local_53900a37.fileCircle,
            onClick: local_10,
            "aria-label": local_7 ? "Отменить отправку" : "Скачать",
            children: local_7
              ? imported_2(imported_22, {
                  children: [
                    imported_2(fn_738c0906, {
                      progress: arg_7 ?? 0,
                    }),
                    imported_2("span", {
                      className: local_53900a37.fileCancelIcon,
                      children: imported_2(imported_8, {
                        size: 14,
                      }),
                    }),
                  ],
                })
              : imported_2(imported_151, {
                  size: 20,
                }),
          }),
          imported_2("div", {
            className: local_53900a37.fileBody,
            children: [
              imported_2("span", {
                className: local_53900a37.fileName,
                dir: "ltr",
                children: [
                  imported_2("bdi", {
                    dir: "auto",
                    className: local_53900a37.fileStem,
                    children: local_8.stem,
                  }),
                  imported_2("bdi", {
                    dir: "ltr",
                    className: local_53900a37.fileExtension,
                    children: local_8.extension,
                  }),
                ],
              }),
              local_7
                ? imported_2("span", {
                    className: local_53900a37.fileSize,
                    role: "progressbar",
                    "aria-label": "Загрузка файла",
                    "aria-valuemin": 0,
                    "aria-valuemax": 100,
                    "aria-valuenow": Math.round(
                      Math.max(0, Math.min(1, arg_7)) * 100,
                    ),
                    children: [
                      Math.round(Math.max(0, Math.min(1, arg_7)) * 100),
                      "%",
                      arg_5 !== undefined &&
                        ` · ${imported_71(Math.round(arg_5 * Math.max(0, Math.min(1, arg_7))))} из ${imported_71(arg_5)}`,
                    ],
                  })
                : arg_5 !== undefined &&
                  imported_2("span", {
                    className: local_53900a37.fileSize,
                    children: imported_71(arg_5),
                  }),
            ],
          }),
        ],
      }),
      local_2 &&
        imported_2(imported_80, {
          title: fn_aa080345(local_8.name)
            ? "Вы скачиваете исполняемый файл"
            : "Потенциально опасный файл",
          message:
            "Такие файлы могут содержать вирусы и повредить ваше устройство или украсть данные. Открывайте только то, что пришло от людей, которым вы доверяете.",
          actions: [
            {
              label: "Отмена",
              role: "cancel",
              onClick: () => local_3(false),
            },
            {
              label: "Всё равно скачать",
              role: "destructive",
              loading: local_4,
              onClick: () => {
                local_9();
              },
            },
          ],
          onDismiss: () => local_3(false),
        }),
    ],
  });
};
const local_e989dbac = ({
  attachment: arg,
  allAttachments: arg_2,
  index: arg_3,
}) => {
  const local = imported_4(imported_62()).current;
  const local_2 = imported_57((arg) => arg.open);
  const local_3 = imported_9((arg) => arg.activeChatId);
  const { ref: local_4, visible: local_5 } = fn_13c0682d();
  const { src: local_6, refreshSrc: local_7 } = imported_58(
    local_3,
    arg.id || undefined,
    arg.url,
    arg.thumbUrl,
    local_5,
  );
  const [local_8, local_9] = imported_3(null);
  const local_10 = imported_4(false);
  const local_11 = () => {
    imported_59(local) &&
      (local_10.current ||
        ((local_10.current = true),
        local_7()
          .then((arg) => {
            if (arg && imported_59(local)) {
              local_9(arg);
            }
          })
          .catch(() => {})));
  };
  const local_12 = (arg) => {
    if (!imported_59(local)) {
      return;
    }
    const local = arg_2
      .map((arg, arg_2) => {
        if (arg.type === "image") {
          return {
            att: arg,
            i: arg_2,
          };
        }
        return null;
      })
      .filter((arg) => arg != null);
    const local_2 = local.findIndex((arg) => arg.i === arg_3);
    const local_3 = imported_60(arg.currentTarget);
    const local_4 = arg.currentTarget;
    const local_5 = Math.max(0, local_2);
    const local_6 = (arg) => {
      if (
        !imported_59(local) ||
        matchMedia("(hover: hover) and (pointer: fine)").matches ||
        arg !== local_5 ||
        !local_4.isConnected
      ) {
        return null;
      }
      return imported_60(local_4);
    };
    local_2(
      imported_61(
        local_3,
        local.map((arg, arg_2) => ({
          id: `${arg_3}_${arg_2}`,
          name: arg.att.name,
          fileId: arg.att.id || undefined,
          url: arg.att.url,
          thumbUrl: arg.att.thumbUrl,
          thumbhash: arg.att.thumbhash,
          width: arg.att.width,
          height: arg.att.height,
        })),
      ),
      local_5,
      local_3,
      local_6,
      {
        zoomable: true,
      },
    );
  };
  return imported_2("button", {
    ref: local_4,
    type: "button",
    className: local_53900a37.image,
    onClick: local_12,
    "aria-label": "Открыть изображение",
    children:
      (local_8 ?? local_6) &&
      imported_2("img", {
        src: local_8 ?? local_6,
        alt: "",
        draggable: false,
        onError: local_11,
      }),
  });
};
const local_59ab267f = ({
  attachment: arg,
  allAttachments: arg_2,
  index: arg_3,
  messageId: arg_4,
}) => {
  switch (arg.type) {
    case "image":
      return imported_2(local_e989dbac, {
        attachment: arg,
        allAttachments: arg_2,
        index: arg_3,
      });
    case "video":
      return imported_2(fn_61570b7c, {
        messageId: arg_4,
        id: arg.id,
        uploadProgress: arg.uploadProgress,
        onCancelUpload: () => imported_9.getState().cancelUpload(arg_4),
        url: arg.url,
        name: arg.name,
        thumbUrl: arg.thumbUrl,
        thumbhash: arg.thumbhash,
        durationMs: arg.durationMs,
        width: arg.width,
        height: arg.height,
      });
    case "audio":
      return imported_2(fn_bd429082, {
        id: arg.id,
        url: arg.url,
        name: arg.name,
        size: arg.size,
        durationMs: arg.durationMs,
        uploadProgress: arg.uploadProgress,
        messageId: arg_4,
      });
    case "voice":
      return imported_2(local_f48e8bf7, {
        messageId: arg_4,
        id: arg.id,
        url: arg.url,
        duration: arg.duration,
        size: arg.size,
        levels: arg.levels,
      });
    case "file":
      return imported_2(local_7f56a702, {
        id: arg.id,
        url: arg.url,
        name: arg.name,
        mime: arg.mime,
        size: arg.size,
        messageId: arg_4,
        uploadProgress: arg.uploadProgress,
      });
  }
};
const local_ac890063 = ({
  message: arg,
  frameless: arg_2,
  flushMedia: arg_3,
}) => {
  const local = arg.canCancelSend
    ? () => imported_9.getState().cancelUpload(arg.id)
    : undefined;
  const local_2 = arg.attachments;
  if (!local_2 || local_2.length === 0) {
    return null;
  }
  if ((arg_2 || arg_3) && local_2.length === 1 && local_2[0].type === "video") {
    const local = local_2[0];
    return imported_2(fn_61570b7c, {
      messageId: arg.id,
      id: local.id,
      uploadProgress: local.uploadProgress,
      onCancelUpload: local,
      url: local.url,
      name: local.name,
      thumbUrl: local.thumbUrl,
      durationMs: local.durationMs,
      width: local.width,
      height: local.height,
      thumbhash: local.thumbhash,
      flush: !arg_2 && arg_3,
    });
  }
  const local_3 = local_2.filter((arg) => arg.type === "image");
  const local_4 = local_2.filter((arg) => arg.type !== "image");
  return imported_2(imported_22, {
    children: [
      local_3.length > 0 &&
        imported_2(fn_d889ae76, {
          flush: arg_3,
          images: local_3.map((arg, arg_2) => ({
            sourceMessageId: arg.id,
            id: arg_2,
            name: arg.name,
            fileId: arg.id || undefined,
            url: arg.url,
            thumbUrl: arg.thumbUrl,
            thumbhash: arg.thumbhash,
            width: arg.width,
            height: arg.height,
            uploadProgress: arg.uploadProgress,
            onCancelUpload: local,
          })),
        }),
      local_4.map((arg, arg_2) =>
        imported_2(
          local_59ab267f,
          {
            attachment: arg,
            allAttachments: local_2,
            index: local_2.indexOf(arg),
            messageId: arg.id,
          },
          `rest_${arg_2}`,
        ),
      ),
    ],
  });
};
const local_08951a22_3 = "c_status";
const local_c2837da0_2 = {
  status: local_08951a22_3,
};
const local_ebbc91ae = imported_84(() =>
  imported_86(
    () => import("./a34aa7243444c6f349b.js"),
    local_a5e7a5af([0, 1, 2, 3]),
  ).then((arg) => ({
    default: arg.MessengerPost,
  })),
);
function fn_2f7450d9({ postId: arg }) {
  const [local, local_2] = imported_3(() => imported_82(arg) ?? null);
  const [local_3, local_4] = imported_3(false);
  const [local_5, local_6] = imported_3(0);
  imported_7(() => {
    const local = imported_82(arg);
    local_2(local ?? null);
    local_4(false);
    if (local) {
      return;
    }
    let local_2 = true;
    imported_83(arg, local_5 > 0).then((arg) => {
      local_2 && (arg ? local_2(arg) : local_4(true));
    });
    return () => {
      local_2 = false;
    };
  }, [arg, local_5]);
  if (local) {
    return imported_2(imported_85, {
      fallback: imported_2("div", {
        className: local_c2837da0_2.status,
        children: "Загрузка поста…",
      }),
      children: imported_2(local_ebbc91ae, {
        post: local,
      }),
    });
  }
  return imported_2("div", {
    className: local_c2837da0_2.status,
    children: [
      local_3 ? "Не удалось загрузить пост" : "Загрузка поста…",
      local_3 &&
        imported_2(imported_43, {
          variant: "ghost",
          size: "sm",
          onClick: () => local_6((arg) => arg + 1),
          children: "Повторить",
        }),
    ],
  });
}
const local_aac5dc79 = () =>
  imported_2("span", {
    role: "img",
    className: `${local_53900a37.readStatus} ${local_53900a37.sendingStatus}`,
    "aria-label": "Отправляется",
    children: imported_2("svg", {
      width: "12",
      height: "12",
      viewBox: "0 0 12 12",
      fill: "none",
      children: [
        imported_2("circle", {
          cx: "6",
          cy: "6",
          r: "5",
          stroke: "currentColor",
          strokeWidth: "1.2",
        }),
        imported_2("path", {
          d: "M6 3v3l2 1.5",
          stroke: "currentColor",
          strokeWidth: "1.2",
          strokeLinecap: "round",
        }),
      ],
    }),
  });
const local_0b0a5e0e = () =>
  imported_2("span", {
    role: "img",
    className: `${local_53900a37.readStatus} ${local_53900a37.failedStatus}`,
    "aria-label": "Не отправлено",
    children: imported_2("svg", {
      width: "12",
      height: "12",
      viewBox: "0 0 12 12",
      fill: "none",
      children: [
        imported_2("circle", {
          cx: "6",
          cy: "6",
          r: "5",
          fill: "currentColor",
        }),
        imported_2("path", {
          d: "M6 3v3.5",
          stroke: "white",
          strokeWidth: "1.4",
          strokeLinecap: "round",
        }),
        imported_2("circle", {
          cx: "6",
          cy: "8.5",
          r: "0.8",
          fill: "white",
        }),
      ],
    }),
  });
const local_302c3917 = ({
  createdAt: arg,
  isEdited: arg_2,
  isOutgoing: arg_3,
  isRead: arg_4,
  overlay: arg_5,
  sendStatus: arg_6,
}) =>
  imported_2("div", {
    dir: "ltr",
    className: `${local_53900a37.meta} ${arg_5 ? local_53900a37.metaOverlay : ""}`,
    children: [
      arg_2 &&
        imported_2("span", {
          className: local_53900a37.edited,
          children: "изменено",
        }),
      imported_2("time", {
        className: local_53900a37.time,
        dateTime: arg,
        "aria-label": new Date(arg).toLocaleString("ru-RU", {
          dateStyle: "long",
          timeStyle: "short",
        }),
        title: new Date(arg).toLocaleString("ru-RU", {
          dateStyle: "long",
          timeStyle: "medium",
        }),
        children: imported_37(arg),
      }),
      arg_3 &&
        (arg_6 === "sending"
          ? imported_2(local_aac5dc79, {})
          : arg_6 === "failed"
            ? imported_2(local_0b0a5e0e, {})
            : imported_2(local_8086138a, {
                read: !!arg_4,
              })),
    ],
  });
function fn_08f3ddb8(arg, arg_2, arg_3) {
  return `${arg}/${arg_2}/${imported_56(arg_3)}`;
}
async function fn_8e08d519(arg, arg_2, arg_3, arg_4) {
  const local = imported_18();
  await imported_87();
  if (!imported_17(local)) {
    return;
  }
  const local_2 = () =>
    imported_9
      .getState()
      .messagesByChat[arg]?.find((arg) => arg.message_id === arg_2)
      ?.reactions?.some(
        (arg) => arg.chosen && imported_56(arg.reaction) === imported_56(arg_3),
      ) ?? false;
  const local_3 = local_2();
  const local_4 = imported_88(arg, arg_2, arg_3);
  const local_5 = local_2();
  const local_6 = fn_08f3ddb8(arg, arg_2, arg_3);
  if (!local_3 && local_5 && arg_3.type === "emoji") {
    imported_89(local_6, arg_3.emoji, arg_4);
  } else if (local_3 && !local_5) {
    imported_90(local_6);
  }
  await local_4;
  if (imported_17(local) && !local_2()) {
    imported_90(local_6);
  }
}
const local_3711b9f2 = [
  {
    x: -54,
    y: -31,
    turn: -48,
    size: 31,
    delay: 80,
  },
  {
    x: -28,
    y: -57,
    turn: -24,
    size: 28,
    delay: 105,
  },
  {
    x: 14,
    y: -61,
    turn: 24,
    size: 32,
    delay: 70,
  },
  {
    x: 49,
    y: -36,
    turn: 52,
    size: 30,
    delay: 95,
  },
  {
    x: 58,
    y: 2,
    turn: 28,
    size: 27,
    delay: 120,
  },
  {
    x: 38,
    y: 42,
    turn: -18,
    size: 29,
    delay: 90,
  },
  {
    x: 5,
    y: 66,
    turn: 26,
    size: 28,
    delay: 110,
  },
  {
    x: -29,
    y: 58,
    turn: -32,
    size: 25,
    delay: 135,
  },
  {
    x: -55,
    y: 18,
    turn: -58,
    size: 30,
    delay: 85,
  },
];
const local_f06debfc_13 = 150;
function fn_761199bd(arg, arg_2) {
  if (arg.picker) {
    return {
      x: arg.x - arg_2.x,
      y: arg.y - arg_2.y,
      duration: local_f06debfc_13,
    };
  }
  return {
    x: 0,
    y: 0,
    duration: 0,
  };
}
function fn_ad854f25(
  arg,
  arg_2,
  arg_3,
  arg_4 = {
    request: (arg) => local_a3c1aa31.requestAnimationFrame(arg),
    cancel: (arg) => local_a3c1aa31.cancelAnimationFrame(arg),
  },
  arg_5 = () => ({
    width: local_a3c1aa31.innerWidth,
    height: local_a3c1aa31.innerHeight,
  }),
) {
  let local = false;
  let local_2 = 0;
  let local_3 = NaN;
  let local_4 = NaN;
  const local_5 = () => {
    if (local) {
      return;
    }
    if (!arg.isConnected) {
      arg_2.style.visibility = "hidden";
      return;
    }
    const local = arg.getBoundingClientRect();
    const local_2 = arg_5();
    const local_3 =
      local.width > 0 &&
      local.height > 0 &&
      local.bottom >= 0 &&
      local.top <= local_2.height &&
      local.right >= 0 &&
      local.left <= local_2.width;
    const local_4 = local_3 ? "visible" : "hidden";
    if (arg_2.style.visibility !== local_4) {
      arg_2.style.visibility = local_4;
    }
    if (local_3) {
      const local = local.left + local.width / 2;
      const local_2 = local.top + local.height / 2;
      if (local !== local_3 || local_2 !== local_4) {
        const local = fn_761199bd(arg_3, {
          x: local,
          y: local_2,
        });
        arg_2.style.setProperty("--burst-x", `${local}px`);
        arg_2.style.setProperty("--burst-y", `${local_2}px`);
        arg_2.style.setProperty("--flight-x", `${local.x}px`);
        arg_2.style.setProperty("--flight-y", `${local.y}px`);
        local_3 = local;
        local_4 = local_2;
      }
    }
    local_2 = arg_4.request(local_5);
  };
  arg_2.style.setProperty(
    "--arrival-time",
    `${
      fn_761199bd(arg_3, {
        x: 0,
        y: 0,
      }).duration
    }ms`,
  );
  local_5();
  return () => {
    local = true;
    arg_4.cancel(local_2);
  };
}
const local_161eb131_3 = "c_wrap";
const local_67517c05 = "c_chips";
const local_efb2d66a = "c_chipSlot";
const local_923e8ccd = "c_chipEntering";
const local_06982448 = "c_chip";
const local_a8e3ae11 = "c_count";
const local_c32dd293 = "c_chipClip";
const local_2e37ff48 = "c_chipLeaving";
const local_b2917347 = "c_emojiAnchor";
const local_0e81c732 = "c_emoji";
const local_c4d0739b = "c_emojiPulse";
const local_43f2ccc9 = "c_burstLayer";
const local_ca88cb76 = "c_burstTravel";
const local_3b24037b = "c_burstParticle";
const local_5bfbc56b = "c_burstHero";
const local_2b79335c = "c_picker";
const local_6f2a8426 = "c_quick";
const local_d7e95325_2 = "c_grid";
const local_1b46ce22_2 = "c_more";
const local_a0cefcb4 = "c_footer";
const local_ca66b2a4 = "c_hint";
const local_9a83d4cb = {
  wrap: local_161eb131_3,
  chips: local_67517c05,
  chipSlot: local_efb2d66a,
  chipEntering: local_923e8ccd,
  chip: local_06982448,
  count: local_a8e3ae11,
  chipClip: local_c32dd293,
  chipLeaving: local_2e37ff48,
  emojiAnchor: local_b2917347,
  emoji: local_0e81c732,
  emojiPulse: local_c4d0739b,
  burstLayer: local_43f2ccc9,
  burstTravel: local_ca88cb76,
  burstParticle: local_3b24037b,
  burstHero: local_5bfbc56b,
  picker: local_2b79335c,
  quick: local_6f2a8426,
  grid: local_d7e95325_2,
  more: local_1b46ce22_2,
  footer: local_a0cefcb4,
  hint: local_ca66b2a4,
};
const local_050e035f = [
  {
    emoji: "🙂",
    title: "Улыбка",
    image: 1,
  },
  {
    emoji: "😭",
    title: "Рыдаю",
    image: 2,
  },
  {
    emoji: "😂",
    title: "Смеюсь до слёз",
    image: 3,
  },
  {
    emoji: "😁",
    title: "Смешно",
    image: 4,
  },
  {
    emoji: "😊",
    title: "Радуюсь",
    image: 5,
  },
  {
    emoji: "🥹",
    title: "Тронут",
    image: 6,
  },
  {
    emoji: "🥺",
    title: "Пожалуйста",
    image: 7,
  },
  {
    emoji: "😔",
    title: "Печально",
    image: 8,
  },
  {
    emoji: "😢",
    title: "Грустно",
    image: 9,
  },
  {
    emoji: "🤔",
    title: "Думаю",
    image: 10,
  },
  {
    emoji: "😐",
    title: "Без эмоций",
    image: 11,
  },
  {
    emoji: "🫤",
    title: "Сомневаюсь",
    image: 12,
  },
  {
    emoji: "😎",
    title: "Крутой",
    image: 13,
  },
  {
    emoji: "😏",
    title: "Ухмыляюсь",
    image: 14,
  },
  {
    emoji: "🤓",
    title: "Умник",
    image: 15,
  },
  {
    emoji: "😇",
    title: "Невиновен",
    image: 16,
  },
  {
    emoji: "😋",
    title: "Вкусно",
    image: 17,
  },
  {
    emoji: "🙄",
    title: "Закатываю глаза",
    image: 18,
  },
  {
    emoji: "😶‍🌫️",
    title: "В облаках",
    image: 19,
  },
  {
    emoji: "🫣",
    title: "Подглядываю",
    image: 20,
  },
  {
    emoji: "🤪",
    title: "Дурачусь",
    image: 21,
  },
  {
    emoji: "😍",
    title: "Обожаю",
    image: 22,
  },
  {
    emoji: "🥰",
    title: "Влюблён",
    image: 23,
  },
  {
    emoji: "😘",
    title: "Целую",
    image: 24,
  },
  {
    emoji: "🥳",
    title: "Веселюсь",
    image: 25,
  },
  {
    emoji: "🤮",
    title: "Тошнит",
    image: 26,
  },
  {
    emoji: "😱",
    title: "В ужасе",
    image: 27,
  },
  {
    emoji: "🤩",
    title: "Восторг",
    image: 28,
  },
  {
    emoji: "🤡",
    title: "Клоун",
    image: 29,
  },
  {
    emoji: "😡",
    title: "Злюсь",
    image: 30,
  },
  {
    emoji: "😈",
    title: "Дьявол",
    image: 31,
  },
  {
    emoji: "🫡",
    title: "Честь",
    image: 32,
  },
  {
    emoji: "🤯",
    title: "Взрыв мозга",
    image: 33,
  },
  {
    emoji: "❤️",
    title: "Сердце",
    image: 34,
  },
  {
    emoji: "💔",
    title: "Разбитое сердце",
    image: 35,
  },
  {
    emoji: "❤️‍🔥",
    title: "Пылающее сердце",
    image: 36,
  },
  {
    emoji: "🔥",
    title: "Огонь",
    image: 37,
  },
  {
    emoji: "💀",
    title: "Череп",
    image: 38,
  },
  {
    emoji: "👀",
    title: "Смотрю",
    image: 39,
  },
  {
    emoji: "💩",
    title: "Какашка",
    image: 40,
  },
  {
    emoji: "🤷",
    title: "Не знаю",
    image: 41,
  },
  {
    emoji: "👍",
    title: "Нравится",
    image: 42,
  },
  {
    emoji: "👎",
    title: "Не нравится",
    image: 43,
  },
  {
    emoji: "👌",
    title: "Окей",
    image: 44,
  },
  {
    emoji: "🤝",
    title: "Согласен",
    image: 45,
  },
  {
    emoji: "🖕",
    title: "Средний палец",
    image: 46,
  },
  {
    emoji: "🙏",
    title: "Спасибо",
    image: 47,
  },
  {
    emoji: "👋",
    title: "Привет",
    image: 48,
  },
  {
    emoji: "⚡",
    title: "Молния",
    image: 49,
  },
  {
    emoji: "💥",
    title: "Взрыв",
    image: 50,
  },
  {
    emoji: "💯",
    title: "Сто из ста",
    image: 51,
  },
  {
    emoji: "💋",
    title: "Поцелуй",
    image: 52,
  },
  {
    emoji: "🎉",
    title: "Праздник",
    image: 53,
  },
  {
    emoji: "🏆",
    title: "Кубок",
    image: 54,
  },
  {
    emoji: "📝",
    title: "Пишу",
    image: 55,
  },
];
function fn_8fb514d9(arg) {
  const local = local_050e035f.find(
    (arg) =>
      arg.emoji.normalize("NFC").replace(/\uFE0F/g, "") ===
      arg.normalize("NFC").replace(/\uFE0F/g, ""),
  );
  if (local) {
    return `/assets/messenger/artwork/reaction-${local.image}.webp`;
  }
  return null;
}
function fn_58e95f22({ emoji: arg }) {
  const local = fn_8fb514d9(arg);
  if (local) {
    return imported_2("img", {
      src: local,
      alt: "",
      draggable: false,
      decoding: "async",
      width: 192,
      height: 192,
      style: {
        display: "block",
        width: "100%",
        height: "100%",
        objectFit: "contain",
      },
    });
  }
  return imported_2(imported_22, {
    children: arg,
  });
}
function fn_3723d5ce({ effect: arg, targetRef: arg_2 }) {
  const local = imported_4(null);
  imported_10(() => {
    const local = arg_2.current;
    const local_2 = local.current;
    if (!(
      !local ||
      !local_2 ||
      local_a3c1aa31.matchMedia("(prefers-reduced-motion: reduce)").matches
    )) {
      return fn_ad854f25(local, local_2, arg.source);
    }
  }, [arg, arg_2]);
  return imported_11(
    imported_2("div", {
      ref: local,
      className: local_9a83d4cb.burstLayer,
      style: {
        visibility: "hidden",
      },
      "aria-hidden": "true",
      "data-reaction-burst": true,
      children: [
        imported_2("span", {
          className: local_9a83d4cb.burstTravel,
          children: imported_2("span", {
            className: local_9a83d4cb.burstHero,
            children: imported_2(fn_58e95f22, {
              emoji: arg.emoji,
            }),
          }),
        }),
        local_3711b9f2.map((arg, arg_2) =>
          imported_2(
            "span",
            {
              className: local_9a83d4cb.burstParticle,
              style: {
                "--particle-x": `${arg.x}px`,
                "--particle-y": `${arg.y}px`,
                "--particle-rotation": `${arg.turn}deg`,
                "--particle-size": `${arg.size}px`,
                "--particle-delay": `${arg.delay}ms`,
              },
              children: imported_2(fn_58e95f22, {
                emoji: arg.emoji,
              }),
            },
            arg_2,
          ),
        ),
      ],
    }),
    document.body,
  );
}
function fn_40a2de67({
  message: arg,
  entry: { view: arg_2, leaving: arg_3, animate: arg_4 },
  disabled: arg_5,
}) {
  const local = imported_4(null);
  const local_2 = fn_08f3ddb8(arg.chatId, arg.id, arg_2.reaction);
  const local_3 = imported_91((arg) => {
    if (arg.current?.key === local_2) {
      return arg.current;
    }
    return null;
  });
  const local_4 = arg_2.reaction.type === "emoji" ? arg_2.reaction.emoji : "";
  return imported_2("span", {
    className: `${local_9a83d4cb.chipSlot} ${arg_4 !== false ? local_9a83d4cb.chipEntering : ""} ${arg_3 ? local_9a83d4cb.chipLeaving : ""}`,
    "aria-hidden": arg_3 || undefined,
    "data-reaction-leaving": arg_3 || undefined,
    children: [
      imported_2("span", {
        className: local_9a83d4cb.chipClip,
        children: imported_2("button", {
          type: "button",
          className: local_9a83d4cb.chip,
          "aria-label": `${local_4}, ${arg_2.count}`,
          "aria-pressed": arg_2.chosen,
          disabled: arg_5 || arg_3,
          tabIndex: arg_3 ? -1 : undefined,
          onTouchStart: (arg) => arg.stopPropagation(),
          onPointerDown: (arg) => arg.stopPropagation(),
          onClick: (arg) => {
            arg.stopPropagation();
            const local = arg.currentTarget.getBoundingClientRect();
            fn_8e08d519(arg.chatId, arg.id, arg_2.reaction, {
              x: local.left + local.width / 2,
              y: local.top + local.height / 2,
            });
          },
          children: [
            imported_2("span", {
              ref: local,
              className: local_9a83d4cb.emojiAnchor,
              "data-reaction-anchor": true,
              children: imported_2("span", {
                className: `${local_9a83d4cb.emoji} ${local_3 ? local_9a83d4cb.emojiPulse : ""}`,
                children: imported_2(fn_58e95f22, {
                  emoji: local_4,
                }),
              }),
            }),
            arg_2.count > 1 &&
              imported_2(
                "span",
                {
                  className: local_9a83d4cb.count,
                  children: arg_2.count,
                },
                arg_2.count,
              ),
          ],
        }),
      }),
      local_3 &&
        !arg_3 &&
        imported_2(
          fn_3723d5ce,
          {
            effect: local_3,
            targetRef: local,
          },
          local_3.id,
        ),
    ],
  });
}
function fn_48740ee8({
  message: arg,
  entries: arg_2,
  disabled: arg_3 = false,
}) {
  if (arg_2.length) {
    return imported_2("div", {
      className: local_9a83d4cb.wrap,
      "data-message-reactions": true,
      children:
        !!arg_2.length &&
        imported_2("div", {
          className: local_9a83d4cb.chips,
          "aria-label": "Реакции на сообщение",
          children: arg_2.map((arg) =>
            imported_2(
              fn_40a2de67,
              {
                message: arg,
                entry: arg,
                disabled: arg_3,
              },
              imported_56(arg.view.reaction),
            ),
          ),
        }),
    });
  }
  return null;
}
function fn_6b9e6272({ message: arg, onChosen: arg_2 }) {
  const { catalog: local, error: local_2 } = imported_92();
  const [local_3, local_4] = imported_3(false);
  imported_7(() => {
    imported_87();
  }, []);
  const local_5 = local_050e035f.flatMap((arg) => {
    const local = local?.reactions.find(
      (arg) =>
        arg.type === "emoji" &&
        imported_56(arg) ===
          imported_56({
            type: "emoji",
            emoji: arg.emoji,
          }),
    );
    if (local) {
      return [local];
    }
    return [];
  });
  const local_6 = new Set(
    (arg.reactions ?? [])
      .filter((arg) => arg.chosen)
      .map((arg) => imported_56(arg.reaction)),
  );
  return imported_2("div", {
    className: local_9a83d4cb.picker,
    "aria-label": "Выбрать реакцию",
    children: [
      imported_2("div", {
        className: local_3 ? local_9a83d4cb.grid : local_9a83d4cb.quick,
        children: [
          (local_3 ? local_5 : local_5.slice(0, 6)).map((arg) =>
            imported_2(
              "button",
              {
                type: "button",
                title: arg.title,
                "aria-label": arg.title,
                "aria-pressed": local_6.has(imported_56(arg)),
                onClick: (arg) => {
                  const local = arg.currentTarget.getBoundingClientRect();
                  fn_8e08d519(arg.chatId, arg.id, arg, {
                    x: local.left + local.width / 2,
                    y: local.top + local.height / 2,
                    picker: true,
                  });
                  arg_2();
                },
                children: imported_2("span", {
                  children: imported_2(fn_58e95f22, {
                    emoji: arg.type === "emoji" ? arg.emoji : "",
                  }),
                }),
              },
              imported_56(arg),
            ),
          ),
          !local_3 &&
            local_5.length > 6 &&
            imported_2("button", {
              type: "button",
              "aria-label": "Все реакции",
              onClick: () => local_4(true),
              className: local_9a83d4cb.more,
              children: "＋",
            }),
        ],
      }),
      !local &&
        imported_2("span", {
          className: local_9a83d4cb.hint,
          children: local_2 ?? "Загружаем реакции…",
        }),
      local_3 &&
        imported_2("div", {
          className: local_9a83d4cb.footer,
          children: imported_2("button", {
            type: "button",
            onClick: () => local_4(false),
            children: "Свернуть",
          }),
        }),
    ],
  });
}
const local_4cc8ec46 = 2880 * 60 * 1000;
function fn_8ce8ab8c(arg, arg_2 = imported_93.now()) {
  const local = Date.parse(arg.createdAt);
  return (
    !arg.unavailable &&
    arg.isOutgoing &&
    !arg.forwardedFrom &&
    !arg.entities?.some((arg) => arg.type === "sticker") &&
    arg.sendStatus !== "sending" &&
    arg.sendStatus !== "failed" &&
    Number.isFinite(local) &&
    arg_2 - local < local_4cc8ec46
  );
}
const local_1096e281 = ({ size: arg = 18 }) =>
  imported_2("svg", {
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    children: [
      imported_2("path", {
        d: "M9 14L4 9L9 4",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
      imported_2("path", {
        d: "M4 9H15C17.76 9 20 11.24 20 14V20",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
    ],
  });
const local_25f97cfa = ({ size: arg = 18 }) =>
  imported_2("svg", {
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    children: [
      imported_2("path", {
        d: "M15 14L20 9L15 4",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
      imported_2("path", {
        d: "M20 9H9C6.24 9 4 11.24 4 14V20",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
    ],
  });
const local_3a1803c4 = ({ size: arg = 18 }) =>
  imported_2("svg", {
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    children: [
      imported_2("rect", {
        x: "8",
        y: "8",
        width: "11",
        height: "11",
        rx: "2",
        stroke: "currentColor",
        strokeWidth: "2",
      }),
      imported_2("path", {
        d: "M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
      }),
    ],
  });
const local_5e36bbf2 = ({ size: arg = 18 }) =>
  imported_2("svg", {
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    children: [
      imported_2("path", {
        d: "M20 11a8 8 0 1 0-2.34 5.66",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
      }),
      imported_2("path", {
        d: "M20 5v6h-6",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
    ],
  });
const local_ebe822f6 = ({
  isOutgoing: arg,
  hasText: arg_2 = false,
  copyLabel: arg_3,
  isFailed: arg_4 = false,
  canRestartSend: arg_5 = false,
  isSending: arg_6 = false,
  canCancelSend: arg_7 = false,
  isForwarded: arg_8 = false,
  canEdit: arg_9 = true,
  canDeleteForAllOthers: arg_10 = true,
  readOnly: arg_11 = false,
  unavailable: arg_12 = false,
  onAction: arg_13,
}) => {
  const [local, local_2] = imported_3(false);
  if (arg_12) {
    return imported_2("div", {
      className: local_2d84c379.menu,
      role: "menu",
      "aria-label": "Действия с сообщением",
      children: imported_2("button", {
        role: "menuitem",
        type: "button",
        className: `${local_2d84c379.item} ${local_2d84c379.itemDanger}`,
        onClick: () => arg_13("delete-me"),
        children: [
          imported_2(imported_13, {
            size: 18,
          }),
          imported_2("span", {
            children: "Удалить у себя",
          }),
        ],
      }),
    });
  }
  const local_3 = !arg_11 && (arg || arg_10);
  if (arg_4 || arg_6) {
    return imported_2("div", {
      className: local_2d84c379.menu,
      role: "menu",
      "aria-label": "Действия с сообщением",
      children: [
        arg_4 &&
          !arg_11 &&
          imported_2("button", {
            role: "menuitem",
            type: "button",
            className: local_2d84c379.item,
            onClick: () => arg_13("retry"),
            children: [
              imported_2(local_5e36bbf2, {
                size: 18,
              }),
              imported_2("span", {
                children: arg_5 ? "Отправить заново" : "Повторить отправку",
              }),
            ],
          }),
        (arg_4 || arg_7) &&
          imported_2("button", {
            role: "menuitem",
            type: "button",
            className: `${local_2d84c379.item} ${local_2d84c379.itemDanger}`,
            onClick: () => arg_13("cancel"),
            children: [
              imported_2(imported_13, {
                size: 18,
              }),
              imported_2("span", {
                children: arg_4 ? "Удалить" : "Отменить отправку",
              }),
            ],
          }),
        arg_6 &&
          !arg_7 &&
          imported_2("button", {
            role: "menuitem",
            type: "button",
            className: local_2d84c379.item,
            disabled: true,
            children: "Отправляется...",
          }),
        arg_2 &&
          imported_2("button", {
            role: "menuitem",
            type: "button",
            className: local_2d84c379.item,
            onClick: () => arg_13("copy"),
            children: [
              imported_2(local_3a1803c4, {
                size: 18,
              }),
              imported_2("span", {
                children: arg_3 ?? "Скопировать текст",
              }),
            ],
          }),
      ],
    });
  }
  if (local) {
    return imported_2("div", {
      className: local_2d84c379.menu,
      role: "menu",
      "aria-label": "Действия с сообщением",
      children: [
        imported_2("button", {
          role: "menuitem",
          type: "button",
          className: local_2d84c379.item,
          onClick: () => local_2(false),
          children: [
            imported_2(imported_149, {
              size: 16,
            }),
            imported_2("span", {
              children: "Назад",
            }),
          ],
        }),
        local_3 &&
          imported_2("button", {
            role: "menuitem",
            type: "button",
            className: `${local_2d84c379.item} ${local_2d84c379.itemDanger}`,
            onClick: () => arg_13("delete-all"),
            children: [
              imported_2(imported_13, {
                size: 18,
              }),
              imported_2("span", {
                children: "Удалить у всех",
              }),
            ],
          }),
        imported_2("button", {
          role: "menuitem",
          type: "button",
          className: `${local_2d84c379.item} ${local_2d84c379.itemDanger}`,
          onClick: () => arg_13("delete-me"),
          children: [
            imported_2(imported_13, {
              size: 18,
            }),
            imported_2("span", {
              children: "Удалить у себя",
            }),
          ],
        }),
      ],
    });
  }
  return imported_2("div", {
    className: local_2d84c379.menu,
    role: "menu",
    "aria-label": "Действия с сообщением",
    children: [
      !arg_11 &&
        imported_2("button", {
          role: "menuitem",
          type: "button",
          className: local_2d84c379.item,
          onClick: () => arg_13("reply"),
          children: [
            imported_2(local_1096e281, {
              size: 18,
            }),
            imported_2("span", {
              children: "Ответить",
            }),
          ],
        }),
      arg_2 &&
        imported_2("button", {
          role: "menuitem",
          type: "button",
          className: local_2d84c379.item,
          onClick: () => arg_13("copy"),
          children: [
            imported_2(local_3a1803c4, {
              size: 18,
            }),
            imported_2("span", {
              children: arg_3 ?? "Скопировать текст",
            }),
          ],
        }),
      arg &&
        !arg_11 &&
        !arg_8 &&
        arg_9 &&
        imported_2("button", {
          role: "menuitem",
          type: "button",
          className: local_2d84c379.item,
          onClick: () => arg_13("edit"),
          children: [
            imported_2(imported_40, {
              size: 18,
            }),
            imported_2("span", {
              children: "Редактировать",
            }),
          ],
        }),
      imported_2("button", {
        role: "menuitem",
        type: "button",
        className: local_2d84c379.item,
        onClick: () => arg_13("forward"),
        children: [
          imported_2(local_25f97cfa, {
            size: 18,
          }),
          imported_2("span", {
            children: "Переслать",
          }),
        ],
      }),
      imported_2("button", {
        role: "menuitem",
        type: "button",
        className: `${local_2d84c379.item} ${local_2d84c379.itemDanger}`,
        onClick: () => {
          if (local_3) {
            local_2(true);
          } else {
            arg_13("delete-me");
          }
        },
        children: [
          imported_2(imported_13, {
            size: 18,
          }),
          imported_2("span", {
            children: "Удалить",
          }),
        ],
      }),
      imported_2("button", {
        role: "menuitem",
        type: "button",
        className: local_2d84c379.item,
        onClick: () => arg_13("select"),
        children: [
          imported_2(imported_152, {
            size: 18,
          }),
          imported_2("span", {
            children: "Выбрать",
          }),
        ],
      }),
    ],
  });
};
const local_031b8f0b = ({
  menuRef: arg,
  pos: arg_2,
  closing: arg_3,
  message: arg_4,
  onClose: arg_5,
  onReply: arg_6,
  onStartSelection: arg_7,
  onAction: arg_8,
  canDeleteForAllOthers: arg_9,
  readOnly: arg_10 = false,
}) => {
  imported_7(() => {
    if (
      arg_3 ||
      !arg_2.visible ||
      !arg ||
      typeof arg !== "object" ||
      !arg.current
    ) {
      return;
    }
    const local = arg.current;
    local.querySelector("button:not([disabled])")?.focus({
      preventScroll: true,
    });
    const local_2 = new MutationObserver(() => {
      if (!local.contains(document.activeElement)) {
        const local =
          local.querySelector('[role="menu"] button:not([disabled])') ??
          local.querySelector("button:not([disabled])");
        local?.focus({
          preventScroll: true,
        });
        local?.scrollIntoView({
          block: "nearest",
          inline: "nearest",
        });
      }
    });
    local_2.observe(local, {
      childList: true,
      subtree: true,
    });
    return () => local_2.disconnect();
  }, [arg_2.visible, arg_3, arg]);
  return imported_11(
    imported_2("div", {
      ref: arg,
      "data-message-menu": true,
      inert: !!arg_3 || !arg_2.visible,
      "aria-hidden": !!arg_3 || !arg_2.visible,
      className: `${local_53900a37.menuLayer} ${arg_3 ? local_53900a37.menuPopOut : arg_2.visible ? local_53900a37.menuPopIn : ""} ym-hide-content`,
      style: {
        position: "fixed",
        maxHeight: arg_2.maxHeight,
        top: arg_2.top ?? "auto",
        bottom: arg_2.bottom ?? "auto",
        left: arg_2.left ?? "auto",
        right: arg_2.right ?? "auto",
        margin: 0,
        visibility: arg_2.visible ? "visible" : "hidden",
        transformOrigin: arg_2.origin ?? "left top",
        zIndex: 1000,
        alignItems: arg_4.isOutgoing ? "flex-end" : "flex-start",
      },
      onClick: (arg) => arg.stopPropagation(),
      onContextMenu: (arg) => arg.preventDefault(),
      onKeyDown: (arg) => {
        if (!["Tab", "ArrowDown", "ArrowUp", "Home", "End"].includes(arg.key)) {
          return;
        }
        const local = [
          ...arg.currentTarget.querySelectorAll("button:not([disabled])"),
        ];
        if (!local.length) {
          return;
        }
        const local_2 = local.indexOf(document.activeElement);
        let local_3 = local_2;
        if (arg.key === "Home") {
          local_3 = 0;
        } else if (arg.key === "End") {
          local_3 = local.length - 1;
        } else if (arg.key === "ArrowDown") {
          local_3 = (local_2 + 1) % local.length;
        } else if (arg.key === "ArrowUp") {
          local_3 = (local_2 - 1 + local.length) % local.length;
        } else if (arg.shiftKey && local_2 <= 0) {
          local_3 = local.length - 1;
        } else if (!arg.shiftKey && local_2 === local.length - 1) {
          local_3 = 0;
        } else {
          return;
        }
        arg.preventDefault();
        arg.stopPropagation();
        local[local_3]?.focus({
          preventScroll: true,
        });
      },
      children: [
        !arg_10 &&
          arg_4.sendStatus !== "sending" &&
          arg_4.sendStatus !== "failed" &&
          imported_2(fn_6b9e6272, {
            message: arg_4,
            onChosen: arg_5,
          }),
        imported_2(local_ebe822f6, {
          unavailable: arg_4.unavailable,
          isOutgoing: arg_4.isOutgoing,
          hasText: !!arg_4.text,
          copyLabel: arg_4.selectedText ? "Скопировать выделенное" : undefined,
          isFailed: arg_4.sendStatus === "failed",
          canRestartSend: arg_4.canRestartSend,
          isSending: arg_4.sendStatus === "sending",
          canCancelSend: arg_4.canCancelSend,
          isForwarded: !!arg_4.forwardedFrom,
          canEdit: fn_8ce8ab8c(arg_4),
          canDeleteForAllOthers: arg_9,
          readOnly: arg_10,
          onAction: (arg) => {
            if (arg_4.unavailable && arg !== "delete-me") {
              arg_5();
              return;
            }
            if (
              arg_10 &&
              ["reply", "edit", "retry", "delete-all"].includes(arg)
            ) {
              arg_5();
              return;
            }
            if (arg === "reply" && arg_6) {
              arg_6(arg_4);
            } else if (arg === "select" && arg_7) {
              arg_7(arg_4.id);
            } else if (arg_8) {
              arg_8(arg, arg_4);
            }
            arg_5();
          },
        }),
      ],
    }),
    document.body,
  );
};
const local_b7444a41 = new Set([".", ",", "!", "?", ";", ":"]);
const local_3038f78d = {
  ")": "(",
  "]": "[",
  "}": "{",
};
function fn_b0c6fc8e(arg) {
  const local = {
    ")": 0,
    "]": 0,
    "}": 0,
  };
  for (const local of arg) {
    for (const [local, local_2] of Object.entries(local_3038f78d)) {
      local === local ? local[local]++ : local === local_2 && local[local]--;
    }
  }
  let local_2 = arg.length;
  while (local_2 > 0) {
    const local = arg[local_2 - 1];
    if (local_b7444a41.has(local)) {
      local_2--;
      continue;
    }
    if (Object.hasOwn(local_3038f78d, local) && local[local] > 0) {
      local[local]--;
      local_2--;
      continue;
    }
    break;
  }
  return {
    urlText: arg.slice(0, local_2),
    trailing: arg.slice(local_2),
  };
}
const local_a287fe6e = "itd:notice-purchase";
function fn_c74683f9(arg) {
  try {
    const local = new URL(arg);
    if (
      !["../site/index.html", "https://stage.xn--d1ah4a.com"].includes(
        local.origin,
      ) ||
      local.username ||
      local.password ||
      local.hash ||
      local.pathname !== "/chats" ||
      [...local.searchParams].length !== 1
    ) {
      return null;
    }
    if (local.searchParams.get("subscription") === "self") {
      return {
        href: "/chats?subscription=self",
        label: "Продлить подписку",
      };
    }
    const local_2 = local.searchParams.get("gift");
    if (
      local_2 &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        local_2,
      )
    ) {
      return {
        href: `/chats?gift=${local_2.toLowerCase()}`,
        label: "Продлить подарок",
      };
    }
  } catch {}
  return null;
}
const local_fdbdc465 =
  /(?:https?:\/\/|www\.)(?:(?![,;](?:https?:\/\/|www\.))[^\s<>"'«»“”])+/giu;
const local_14ab973f = /(?:https?:\/\/|www\.)[^\s<>"']+|@[A-Za-z0-9_]{1,32}/giu;
function fn_053b4d21(arg) {
  const local = arg.toLowerCase().startsWith("www.") ? `https://${arg}` : arg;
  try {
    const local = new URL(local);
    if (
      local.protocol !== "http:" &&
      local.protocol !== "./a7e1ade143c9874179b.js"
    ) {
      return null;
    }
    const local_2 = new TextEncoder().encode(local.href);
    const local_3 = String.fromCharCode(...local_2);
    return `/external?url=${encodeURIComponent(btoa(local_3))}`;
  } catch {
    return null;
  }
}
function fn_8a3c0b45(arg, arg_2 = false) {
  const local = [];
  let local_2 = 0;
  for (const local of arg.matchAll(arg_2 ? local_14ab973f : local_fdbdc465)) {
    const local = local.index ?? 0;
    if (local > local_2) {
      local.push(arg.slice(local_2, local));
    }
    const local_2 = local[0];
    if (!arg_2 && /[\p{L}\p{N}_@]/u.test(arg[local - 1] ?? "")) {
      local.push(local_2);
      local_2 = local + local_2.length;
      continue;
    }
    if (local_2.startsWith("@")) {
      if (
        [arg[local - 1] ?? "", arg[local + local_2.length] ?? ""].some((arg) =>
          /[\p{L}\p{N}_@]/u.test(arg),
        )
      ) {
        local.push(local_2);
      } else {
        const local = `/@${encodeURIComponent(local_2.slice(1))}`;
        local.push(
          imported_2(
            "a",
            {
              href: local,
              className: local_53900a37.messageLink,
              onClick: (arg) => {
                arg.stopPropagation();
                if (
                  !arg.ctrlKey &&
                  !arg.metaKey &&
                  !arg.shiftKey &&
                  !arg.altKey &&
                  arg.button === 0
                ) {
                  arg.preventDefault();
                  imported_24(local);
                }
              },
              children: local_2,
            },
            `${local}:${local_2}`,
          ),
        );
      }
      local_2 = local + local_2.length;
      continue;
    }
    const { urlText: local_3, trailing: local_4 } = fn_b0c6fc8e(local_2);
    const local_5 = arg_2 ? fn_c74683f9(local_3) : null;
    if (local_5) {
      const local =
        arg.startsWith("Йоу! Подарочный месяц НУКСТЫ,") &&
        local_5.href === "/chats?subscription=self";
      local.push(
        imported_2(
          "a",
          {
            href: local_5.href,
            className: local
              ? local_53900a37.purchaseAction
              : local_53900a37.messageLink,
            onClick: (arg) => {
              arg.stopPropagation();
              if (
                !arg.ctrlKey &&
                !arg.metaKey &&
                !arg.shiftKey &&
                !arg.altKey &&
                arg.button === 0
              ) {
                arg.preventDefault();
                local_a3c1aa31.dispatchEvent(
                  new CustomEvent(local_a287fe6e, {
                    detail: local_3,
                  }),
                );
              }
            },
            children: local ? "Оплатить подписку" : local_5.label,
          },
          `${local}:${local_3}`,
        ),
      );
      if (local_4) {
        local.push(local_4);
      }
      local_2 = local + local_2.length;
      continue;
    }
    const local_6 = fn_053b4d21(local_3);
    if (local_6 && local_3) {
      local.push(
        imported_2(
          "a",
          {
            href: local_6,
            target: "_blank",
            rel: "noopener noreferrer",
            className: local_53900a37.messageLink,
            onClick: (arg) => arg.stopPropagation(),
            children: local_3,
          },
          `${local}:${local_3}`,
        ),
      );
      if (local_4) {
        local.push(local_4);
      }
    } else {
      local.push(local_2);
    }
    local_2 = local + local_2.length;
  }
  if (local_2 < arg.length) {
    local.push(arg.slice(local_2));
  }
  return local;
}
function fn_a92e0d60({ source: arg, children: arg_2 }) {
  const [local, local_2] = imported_3(null);
  const local_3 = imported_4(null);
  const local_4 = local === arg;
  imported_10(() => {
    local_4 &&
      local_3.current?.focus({
        preventScroll: true,
      });
  }, [local_4]);
  if (local_4) {
    return imported_2("span", {
      ref: local_3,
      tabIndex: -1,
      children: arg_2,
    });
  }
  return imported_2("button", {
    type: "button",
    className: local_53900a37.spoiler,
    "aria-label": "Показать скрытый текст",
    onClick: (arg) => {
      arg.stopPropagation();
      local_2(arg);
    },
    children: "••••",
  });
}
const local_a854b204 = [
  {
    text: `Спасибо тебе, ведь ты сделал счастливее еще одного пользователя ИТД!!
В твоем профиле появился новый пин, беги смотреть`,
    emoji: "🎁",
    pin: "/pins/nuksta-gift-giver.gif",
    label: "Пин за подаренную НУКСТУ",
  },
  {
    text: "Вам подарили НУКСТУ",
    emoji: "💎",
    pin: "https://cdn.xn--d1ah4a.com/public/pins/nuksta.gif",
    label: "Пин НУКСТЫ",
  },
];
function fn_d584b557(arg) {
  const local = local_a854b204.find((arg) =>
    arg.startsWith(`${arg.text} ${arg.emoji}
`),
  );
  if (!local) {
    return null;
  }
  const local_2 = local.text.length + 1 + local.emoji.length;
  return imported_2(imported_22, {
    children: [
      local.text,
      "./a7e1ade143c9874179b.js",
      imported_2("img", {
        className: local_53900a37.giftNoticePin,
        src: local.pin,
        alt: local.label,
        width: 18,
        height: 18,
      }),
      fn_8a3c0b45(imported_95(arg.slice(local_2), 8), true),
    ],
  });
}
function fn_dcafc890(arg, arg_2 = [], arg_3 = false) {
  const local = imported_94(arg, arg_2);
  if (!local.length) {
    return (
      (arg_3 && fn_d584b557(arg)) || fn_8a3c0b45(imported_95(arg, 8), arg_3)
    );
  }
  const local_2 = [];
  for (const local of arg.matchAll(local_fdbdc465)) {
    const local = local.index ?? 0;
    if (/[\p{L}\p{N}_@]/u.test(arg[local - 1] ?? "")) {
      continue;
    }
    const { urlText: local_2 } = fn_b0c6fc8e(local[0]);
    if (
      !local.some(
        (arg) =>
          arg.type === "text_link" &&
          arg.offset < local + local_2.length &&
          arg.offset + arg.length > local,
      )
    ) {
      local_2.push({
        offset: local,
        length: local_2.length,
        url: local_2,
      });
    }
  }
  const local_3 = [
    ...new Set([
      0,
      arg.length,
      ...local.flatMap((arg) => [arg.offset, arg.offset + arg.length]),
      ...local_2.flatMap((arg) => [arg.offset, arg.offset + arg.length]),
    ]),
  ].sort((arg, arg_2) => arg - arg_2);
  const local_4 = (arg, arg_2) =>
    local_3
      .filter((arg) => arg >= arg && arg < arg_2)
      .map((arg) => {
        const local = Math.min(
          arg_2,
          local_3[local_3.indexOf(arg) + 1] ?? arg_2,
        );
        const local_2 = local.filter(
          (arg) => arg.offset <= arg && arg.offset + arg.length >= local,
        );
        const local_3 = local_2.some((arg) => arg.type === "code");
        let local_4 = imported_95(arg.slice(arg, local), 8);
        const local_5 =
          local_2.find((arg) => arg.type === "text_link") ??
          local_2.find(
            (arg) => arg.offset <= arg && arg.offset + arg.length >= local,
          );
        const local_6 =
          !local_3 && local_5?.url ? fn_053b4d21(local_5.url) : null;
        if (local_6) {
          local_4 = imported_2("a", {
            href: local_6,
            target: "_blank",
            rel: "noopener noreferrer",
            className: local_53900a37.messageLink,
            title: local_5.url,
            onClick: (arg) => arg.stopPropagation(),
            children: local_4,
          });
        }
        if (local_3) {
          local_4 = imported_2("code", {
            className: local_53900a37.inlineCode,
            children: local_4,
          });
        }
        if (local_2.some((arg) => arg.type === "bold")) {
          local_4 = imported_2("strong", {
            children: local_4,
          });
        }
        if (local_2.some((arg) => arg.type === "italic")) {
          local_4 = imported_2("em", {
            children: local_4,
          });
        }
        if (local_2.some((arg) => arg.type === "underline")) {
          local_4 = imported_2("u", {
            children: local_4,
          });
        }
        if (local_2.some((arg) => arg.type === "strike")) {
          local_4 = imported_2("s", {
            children: local_4,
          });
        }
        return imported_2(
          imported_22,
          {
            children: local_4,
          },
          arg,
        );
      });
  const local_5 = [];
  let local_6 = 0;
  for (const [local, local_2] of imported_96(arg, arg_2)) {
    if (local > local_6) {
      local_5.push(local_4(local_6, local));
    }
    local_5.push(
      imported_2(
        fn_a92e0d60,
        {
          source: arg,
          children: local_4(local, local_2),
        },
        `spoiler:${local}:${local_2}`,
      ),
    );
    local_6 = local_2;
  }
  if (local_6 < arg.length) {
    local_5.push(local_4(local_6, arg.length));
  }
  return local_5;
}
function fn_8da7b981(arg, arg_2) {
  const local = arg_2.trim().normalize("NFC");
  if (local.length < 2) {
    return arg;
  }
  const local_2 = local
    .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    .replace(/[её]/gi, "[её]")
    .replace(/[ \u00a0\u202f]/g, "[   ]");
  let local_3 = 0;
  const local_4 = (arg) => {
    if (Array.isArray(arg)) {
      return arg.map(local_4);
    }
    if (typeof arg === "string") {
      const local = arg.normalize("NFC");
      const local_2 = [...local.matchAll(new RegExp(local_2, "giu"))];
      if (!local_2.length) {
        return arg;
      }
      const local_3 = [];
      let local_4 = 0;
      for (const local of local_2) {
        const local = local.index;
        local_3.push(
          local.slice(local_4, local),
          imported_2(
            "mark",
            {
              className: local_53900a37.searchHit,
              children: local[0],
            },
            `hit-${local_3++}`,
          ),
        );
        local_4 = local + local[0].length;
      }
      local_3.push(local.slice(local_4));
      return local_3;
    }
    if (imported_97(arg)) {
      const local = arg;
      return imported_98(local, {}, local_4(local.props.children));
    }
    return arg;
  };
  return local_4(arg);
}
function fn_4fda931b(arg) {
  if ((arg.text && arg.text.length > 0) || arg.replyTo) {
    return false;
  }
  const local = arg.attachments;
  if (!local || local.length === 0) {
    return false;
  }
  if (local.length === 1 && local[0].type === "video") {
    return true;
  }
  return local.every((arg) => arg.type === "image");
}
const local_f61f5fa7 = new RegExp(
  "^(?:\\u{1F3F4}[\\u{E0061}-\\u{E007A}]{2,8}\\u{E007F}|\\p{Regional_Indicator}{2}|[0-9#*]\\uFE0F?\\u20E3|\\p{Extended_Pictographic}\\uFE0F?\\p{Emoji_Modifier}?(?:\\u200D\\p{Extended_Pictographic}\\uFE0F?\\p{Emoji_Modifier}?)*)$",
  "u",
);
const local_7b492b16 = (arg) =>
  local_f61f5fa7.test(arg) && !/^[©®™]$/u.test(arg);
const local_e07f4505 =
  typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter(undefined, {
        granularity: "grapheme",
      })
    : null;
function fn_1296553e(arg) {
  if (!local_e07f4505) {
    const local = arg.trim();
    const local_2 = new RegExp(local_f61f5fa7.source.slice(1, -1), "gu");
    let local_3 = 0;
    let local_4 = 0;
    for (const local of local.matchAll(local_2)) {
      if (
        !/^\s*$/u.test(local.slice(local_4, local.index)) ||
        !local_7b492b16(local[0]) ||
        ++local_3 > 6
      ) {
        return 0;
      }
      local_4 = local.index + local[0].length;
    }
    if (/^\s*$/u.test(local.slice(local_4))) {
      return local_3;
    }
    return 0;
  }
  const local = [...local_e07f4505.segment(arg.trim())]
    .map((arg) => arg.segment)
    .filter((arg) => !/^\s+$/u.test(arg));
  if (local.length > 0 && local.length <= 6 && local.every(local_7b492b16)) {
    return local.length;
  }
  return 0;
}
function fn_ce1dce3c(arg) {
  const local = imported_4(arg);
  local.current = arg;
  const local_2 = imported_4(0);
  const local_3 = imported_4(false);
  imported_10(
    () => () => {
      local_2.current++;
    },
    [],
  );
  return async () => {
    if (!arg || local_3.current) {
      return;
    }
    const local = local_2.current;
    const local_2 = imported_18();
    const local_3 = imported_55.getState().profile?.id;
    const local_4 = local_a3c1aa31.location.pathname;
    const local_5 = () =>
      local === local_2.current &&
      local.current === arg &&
      imported_17(local_2) &&
      imported_55.getState().profile?.id === local_3 &&
      local_a3c1aa31.location.pathname === local_4;
    local_3.current = true;
    try {
      const local = await imported_42.getProfileByUsername(arg, {
        silent: true,
      });
      if (!local_5()) {
        return;
      }
      if (local.id === arg && local.username && !local.isDeleted) {
        imported_24(`/@${encodeURIComponent(local.username)}`);
      } else {
        imported_26.error("Профиль пользователя недоступен");
      }
    } catch {
      if (local_5()) {
        imported_26.error("Не удалось открыть профиль");
      }
    } finally {
      local_3.current = false;
    }
  };
}
function fn_82efdb03(arg) {
  const local = document.getSelection();
  if (!arg || !local || local.isCollapsed || !local.rangeCount) {
    return;
  }
  const local_2 = local.getRangeAt(0);
  if (
    !arg.contains(local_2.startContainer) ||
    !arg.contains(local_2.endContainer)
  ) {
    return;
  }
  const local_3 = local.toString();
  if (local_3.trim()) {
    return local_3;
  }
}
const local_4504cbb4 = "c_thumbnail";
const local_e3cffaad_2 = {
  thumbnail: local_4504cbb4,
};
function fn_e7ec653c({ chatId: arg, attachment: arg_2 }) {
  const { ref: local, visible: local_2 } = fn_13c0682d();
  const local_3 = arg_2?.type === "image" ? arg_2 : null;
  const { src: local_4, refreshSrc: local_5 } = imported_65(
    arg,
    local_3?.id,
    local_3?.thumbUrl || local_3?.url || "",
    local_2 && !!local_3,
  );
  if (local_3) {
    return imported_2("span", {
      ref: local,
      className: local_e3cffaad_2.thumbnail,
      "aria-hidden": "true",
      children: imported_2(fn_f24b0700, {
        src: local_4,
        refreshSrc: local_5,
        thumbhash: local_3.thumbhash,
        alt: "",
      }),
    });
  }
  return null;
}
const local_f4370f03 = ({
  onToggleSelection: arg,
  authorName: arg_2,
  message: arg_3,
  searchQuery: arg_4 = "",
  menuOpen: arg_5,
  menuPoint: arg_6 = null,
  onOpenMenu: arg_7,
  onCloseMenu: arg_8,
  onReply: arg_9,
  isSelecting: arg_10,
  isSelected: arg_11,
  onStartSelection: arg_12,
  onAction: arg_13,
  canDeleteForAllOthers: arg_14,
  readOnly: arg_15 = false,
  onReplyClick: arg_16,
  groupPosition: arg_17 = "solo",
}) => {
  const {
    isOutgoing: local,
    isRead: local_2,
    isEdited: local_3,
    createdAt: local_4,
    forwardedFrom: local_5,
    replyTo: local_6,
    sendStatus: local_7,
  } = arg_3;
  const local_8 = local_631681fc.useCanOpenStickerPack();
  const local_9 =
    local_8 && !arg_3.unavailable
      ? local_631681fc.stickerFromEntities(arg_3.entities)
      : undefined;
  const local_10 =
    arg_3.text ||
    (!local_9 && arg_3.entities?.some((arg) => arg.type === "sticker")
      ? "Стикер"
      : arg_3.text);
  const local_11 =
    !!local_9 &&
    !!local_10 &&
    local_10 !== local_631681fc.stickerFallbackText(local_9);
  const local_12 = arg_15 || !!arg_3.unavailable;
  const local_13 =
    !arg_3.attachments?.length && !arg_3.sharedPostId
      ? fn_1296553e(local_10 ?? "")
      : 0;
  const local_14 = imported_4(null);
  const local_15 = imported_4(null);
  const local_16 = imported_4(null);
  const local_17 = imported_4(false);
  const [local_18, local_19] = imported_3();
  const local_20 = fn_ce1dce3c(local_5?.senderId);
  imported_7(() => {
    local_17.current &&
      !arg_5 &&
      (!document.activeElement ||
        document.activeElement === document.body ||
        document.activeElement.closest("[data-message-menu]")) &&
      local_14.current?.focus({
        preventScroll: true,
      });
    local_17.current = arg_5;
  }, [arg_5]);
  const local_21 = (arg) => {
    local_28();
    local_19(
      fn_82efdb03(
        local_15.current?.querySelector("[data-message-text]") ?? null,
      ),
    );
    const local = local_15.current?.getBoundingClientRect();
    arg_7(
      arg,
      local
        ? {
            x: local ? local.right : local.left,
            y: local.bottom,
          }
        : null,
    );
  };
  const {
    dragX: local_22,
    isDragging: local_23,
    replyOpacity: local_24,
    replyScale: local_25,
  } = fn_630e94fa({
    rowRef: local_14,
    message: arg_3,
    onReply: local_12 ? undefined : arg_9,
    replyDisabled: local_12,
    onOpenMenu: local_21,
    isSelecting: arg_10,
  });
  const {
    closing: local_26,
    requestClose: local_27,
    cancelClose: local_28,
  } = fn_b6b32acb({
    open: arg_5,
    onClosed: arg_8,
  });
  const local_29 = fn_c96beb9e({
    open: arg_5,
    interactive: !local_26,
    point: arg_6,
    menuRef: local_16,
    anchorRef: local_15,
    align: local ? "end" : "start",
    onClose: local_27,
  });
  const local_30 = local_13 > 0 && !local_6 && !local_5;
  const local_31 =
    fn_4fda931b(arg_3) ||
    (!!arg_3.sharedPostId && !local_10) ||
    (!!local_9 && !local_6 && !local_11) ||
    local_30;
  const local_32 = !local_31 && (arg_17 === "solo" || arg_17 === "last");
  const local_33 = fn_357a425b(arg_3.reactions);
  const local_34 = local_33.length > 0;
  const local_35 = local_34 && local_33.every((arg) => arg.leaving);
  const local_36 = arg_3.attachments ?? [];
  const local_37 =
    !!local_10 &&
    local_36.length > 0 &&
    (local_36.every((arg) => arg.type === "image") ||
      (local_36.length === 1 && local_36[0].type === "video")) &&
    !local_6 &&
    !local_5;
  return imported_2("div", {
    ref: local_14,
    role: arg_10 && !arg_3.unavailable ? "checkbox" : "group",
    "aria-checked": arg_10 && !arg_3.unavailable ? arg_11 : undefined,
    "aria-label": local ? "Вы" : arg_2 || "Собеседник",
    tabIndex: 0,
    onContextMenu: (arg) => {
      arg.preventDefault();
      arg.stopPropagation();
      local_28();
      local_21(arg_3.id);
    },
    onKeyDown: (arg) => {
      if (arg.target === local_14.current) {
        if (arg_10) {
          if (
            (arg.key === "./a7e1ade143c9874179b.js" || arg.key === "Enter") &&
            !arg_3.unavailable
          ) {
            arg.preventDefault();
            arg?.(arg_3.id);
          }
          return;
        }
        if (
          arg.key === "ContextMenu" ||
          (arg.shiftKey && arg.key === "F10") ||
          arg.key === "Enter"
        ) {
          arg.preventDefault();
          local_21(arg_3.id);
        }
      }
    },
    className: `${local_53900a37.row} ${local ? local_53900a37.outgoing : local_53900a37.incoming} ${arg_5 ? local_53900a37.menuOpen : ""} ${arg_10 ? local_53900a37.selecting : ""} ${arg_11 ? local_53900a37.selected : ""}`,
    children: [
      imported_2("div", {
        className: local_53900a37.replyIndicator,
        style: {
          opacity: local_24,
          transform: `scale(${local_25})`,
        },
        "aria-hidden": "true",
        children: imported_2("svg", {
          width: "18",
          height: "18",
          viewBox: "0 0 24 24",
          fill: "none",
          children: imported_2("path", {
            d: "M10 9V5l-7 7 7 7v-4c5 0 8.5 1.5 11 5-1-5-4-10-11-11z",
            fill: "currentColor",
          }),
        }),
      }),
      imported_2("div", {
        className: `${local_53900a37.selectMark} ${arg_10 ? local_53900a37.selectMarkVisible : ""}`,
        "aria-hidden": "true",
        children: arg_11
          ? imported_2("svg", {
              width: "14",
              height: "14",
              viewBox: "0 0 16 16",
              fill: "none",
              children: imported_2("path", {
                d: "M3 8.5L6.5 12L13 5",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
              }),
            })
          : null,
      }),
      imported_2("div", {
        "data-bubble": true,
        inert: arg_10 || undefined,
        className: local_53900a37.bubbleWrap,
        style: {
          transform: `translateX(${local_22}px)`,
          transition: local_23
            ? "none"
            : "transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)",
        },
        onContextMenu: (arg) => {
          arg.preventDefault();
          arg.stopPropagation();
          local_28();
          local_21(arg_3.id);
        },
        children: [
          imported_2("div", {
            ref: local_15,
            "data-message-bubble": true,
            className: [
              local_53900a37.bubble,
              local_34 ? local_53900a37.bubbleWithReactions : "",
              local ? local_53900a37.bubbleOut : local_53900a37.bubbleIn,
              local_53900a37[`group_${arg_17}`],
              local_31 ? local_53900a37.bubbleFrameless : "",
              local_30 ? local_53900a37.bubbleEmoji : "",
              local_37 ? local_53900a37.bubbleCaption : "",
              arg_3.sharedPostId ? local_53900a37.bubbleSharedPost : "",
            ]
              .filter(Boolean)
              .join("./a7e1ade143c9874179b.js"),
            children: [
              local_32 &&
                imported_2("span", {
                  className: local_53900a37.tail,
                  "aria-hidden": "true",
                  children: imported_2(local_427172f9, {
                    size: 10,
                    flipped: local,
                  }),
                }),
              local_5 &&
                imported_2("div", {
                  className: local_53900a37.forwardedHeader,
                  children: imported_2("button", {
                    type: "button",
                    className: local_53900a37.forwardedLabel,
                    disabled: !local_5.senderId,
                    onClick: (arg) => {
                      arg.stopPropagation();
                      local_20();
                    },
                    children: imported_100(local_5),
                  }),
                }),
              local_6 &&
                imported_2("div", {
                  className: `${local_53900a37.replyBlock} ${local ? local_53900a37.replyBlockOut : local_53900a37.replyBlockIn}`,
                  role: "button",
                  tabIndex: local_6.unavailable ? -1 : 0,
                  "aria-disabled": local_6.unavailable || undefined,
                  onClick: (arg) => {
                    if (!(arg_10 || local_6.unavailable)) {
                      arg.stopPropagation();
                      arg_16?.(local_6.id);
                    }
                  },
                  onKeyDown: (arg) => {
                    if (!(
                      !["Enter", "./a7e1ade143c9874179b.js"].includes(
                        arg.key,
                      ) ||
                      arg_10 ||
                      local_6.unavailable
                    )) {
                      arg.preventDefault();
                      arg.stopPropagation();
                      arg_16?.(local_6.id);
                    }
                  },
                  children: [
                    imported_2("div", {
                      className: local_53900a37.replyAccentBar,
                    }),
                    imported_2(
                      fn_e7ec653c,
                      {
                        chatId: arg_3.chatId,
                        attachment: local_6.attachment,
                      },
                      local_6.id,
                    ),
                    imported_2("div", {
                      className: local_53900a37.replyContent,
                      children: [
                        imported_2("span", {
                          className: local_53900a37.replyAuthorName,
                          children: local_6.authorName,
                        }),
                        imported_2("span", {
                          className: local_53900a37.replyPreviewText,
                          children: local_6.preview || "Вложение",
                        }),
                      ],
                    }),
                  ],
                }),
              arg_3.sharedPostId &&
                imported_2(fn_2f7450d9, {
                  postId: arg_3.sharedPostId,
                }),
              local_9 &&
                imported_2(
                  local_631681fc.MessageSticker,
                  {
                    sticker: local_9,
                    chatId: local_12 ? undefined : arg_3.chatId,
                    blocked: !!arg_10 || local_23 || arg_5 || local_26,
                  },
                  local_9.id,
                ),
              imported_2(local_ac890063, {
                message: arg_3,
                frameless: local_31,
                flushMedia: local_37,
              }),
              (() => {
                const local = imported_2(local_302c3917, {
                  createdAt: local_4,
                  isEdited: local_3,
                  isOutgoing: local,
                  isRead: local_2,
                  overlay:
                    local_31 && !local_30 && !arg_3.sharedPostId && !local_34,
                  sendStatus: local_7,
                });
                const local_2 =
                  local_10 && (!local_9 || local_11)
                    ? imported_2("div", {
                        dir: "auto",
                        className: `${local_53900a37.text} ${arg_3.unavailable ? local_53900a37.unavailableText : ""} ${local_13 ? local_53900a37.emojiText : ""}`,
                        "data-emoji-count": local_13 || undefined,
                        children: [
                          imported_2("span", {
                            "data-message-text": true,
                            children: arg_3.unavailable
                              ? "Не удалось прочитать сообщение"
                              : fn_8da7b981(
                                  fn_dcafc890(
                                    local_10,
                                    arg_3.entities,
                                    arg_3.authorId === imported_101,
                                  ),
                                  arg_4,
                                ),
                          }),
                          !local_34 && local,
                        ],
                      })
                    : !local_34 && local;
                return imported_2(imported_22, {
                  children: [
                    local_2,
                    local_34
                      ? imported_2("div", {
                          className: `${local_53900a37.reactionFooterMotion} ${local_33.every((arg) => arg.animate !== false) ? local_53900a37.reactionFooterEntering : ""} ${local_35 ? local_53900a37.reactionFooterLeaving : ""}`,
                          "data-reaction-footer-motion": true,
                          children: imported_2("div", {
                            className: local_53900a37.reactionFooterClip,
                            children: imported_2("div", {
                              className: local_53900a37.reactionFooter,
                              "data-reaction-footer": true,
                              children: [
                                imported_2(fn_48740ee8, {
                                  message: arg_3,
                                  entries: local_33,
                                  disabled: local_12 || arg_10,
                                }),
                                local,
                              ],
                            }),
                          }),
                        })
                      : imported_2(fn_48740ee8, {
                          message: arg_3,
                          entries: local_33,
                          disabled: local_12 || arg_10,
                        }),
                  ],
                });
              })(),
            ],
          }),
          local &&
            local_7 === "failed" &&
            !local_12 &&
            imported_2("button", {
              type: "button",
              className: local_53900a37.sendFailure,
              "aria-label": arg_3.canRestartSend
                ? "Отправить заново"
                : "Повторить отправку",
              onClick: (arg) => {
                arg.stopPropagation();
                arg_13?.("retry", arg_3);
              },
              children: [
                "Не отправлено. ",
                imported_2("span", {
                  children: arg_3.canRestartSend
                    ? "Отправить заново"
                    : "Повторить",
                }),
              ],
            }),
        ],
      }),
      arg_5 &&
        local_29 &&
        imported_2(local_031b8f0b, {
          readOnly: local_12,
          menuRef: local_16,
          pos: local_29,
          closing: local_26,
          message: local_18
            ? {
                ...arg_3,
                selectedText: local_18,
              }
            : arg_3,
          onClose: local_27,
          onReply: arg_9,
          onStartSelection: arg_12,
          onAction: arg_13,
          canDeleteForAllOthers: arg_14,
        }),
    ],
  });
};
const local_d95e5548 = imported_99(local_f4370f03);
const local_aad0de78 = 3600 * 1000;
function fn_69b6d4a5(arg) {
  const local = [];
  arg.forEach((arg, arg_2) => {
    const local = arg[arg_2 - 1];
    const local_2 = new Date(arg.createdAt);
    const local_3 = arg.clientKey ?? arg.id;
    if (!local || !imported_102(local.createdAt, arg.createdAt)) {
      local.push({
        kind: "day",
        key: `day-${local_2.getFullYear()}-${local_2.getMonth()}-${local_2.getDate()}`,
        date: arg.createdAt,
      });
    } else if (
      local_2.getTime() - Date.parse(local.createdAt) >=
      local_aad0de78
    ) {
      local.push({
        kind: "pause",
        key: `pause-${local_3}`,
        date: arg.createdAt,
      });
    }
    local.push({
      kind: "msg",
      key: local_3,
      index: arg_2,
    });
  });
  return local;
}
function fn_afc50815({
  messagesRef: arg,
  selectedIds: arg_2,
  setSelectedIds: arg_3,
}) {
  const local = imported_4(arg_2);
  local.current = arg_2;
  const local_2 = imported_4(false);
  return {
    handleItemMouseDown: imported_14(
      (arg, arg_2) => {
        if (arg_2.button !== 0 || arg_2.target?.closest("[data-bubble]")) {
          return;
        }
        const local = arg_2.clientX;
        const local_2 = arg_2.clientY;
        const local_3 = new Set(local.current);
        let local_4 = false;
        let local_5 = arg;
        const local_6 = (arg) => {
          const local = arg.current;
          const local_2 = Math.min(arg, arg);
          const local_3 = Math.max(arg, arg);
          const local_4 = new Set(local_3);
          for (let local = local_2; local <= local_3; local++) {
            if (local[local] && !local[local].unavailable) {
              local_4.add(local[local].id);
            }
          }
          arg_3(local_4);
        };
        const local_7 = (arg) => {
          if (!local_4) {
            const local = arg.clientX - local;
            const local_2 = arg.clientY - local_2;
            if (Math.abs(local) < 5 && Math.abs(local_2) < 5) {
              return;
            }
            if (Math.abs(local) > Math.abs(local_2)) {
              local_a3c1aa31.removeEventListener("mousemove", local_7);
              local_a3c1aa31.removeEventListener("mouseup", local_8);
              return;
            }
            local_4 = true;
            document.getSelection()?.removeAllRanges();
            document.body.style.userSelect = "none";
            local_6(arg);
          }
          const local = document
            .elementFromPoint(arg.clientX, arg.clientY)
            ?.closest("[data-message-index]");
          if (!local) {
            return;
          }
          const local_2 = Number(local.dataset.messageIndex);
          if (!(isNaN(local_2) || local_2 === local_5)) {
            local_5 = local_2;
            local_6(local_2);
          }
        };
        const local_8 = () => {
          if (local_4) {
            local_6(local_5);
            document.body.style.userSelect = "";
            document.getSelection()?.removeAllRanges();
            local_2.current = true;
            setTimeout(() => {
              local_2.current = false;
            }, 80);
          }
          local_a3c1aa31.removeEventListener("mousemove", local_7);
          local_a3c1aa31.removeEventListener("mouseup", local_8);
        };
        local_a3c1aa31.addEventListener("mousemove", local_7);
        local_a3c1aa31.addEventListener("mouseup", local_8);
      },
      [arg_3],
    ),
    dragJustFinishedRef: local_2,
  };
}
const local_b4e4fcec = "c_unreadDivider";
const local_e9ccbd22_2 = "c_list";
const local_6221e320 = "c_emptyState";
const local_c70862e1 = "c_loadingStatus";
const local_76955cb6 = "c_virtualContent";
const local_db38bffd = "c_virtualItem";
const local_9c83c745 = "c_enterUp";
const local_3ab843d7 = "c_enterDown";
const local_3f64450d = "c_daySeparator";
const local_84935916 = "c_jumpFlash";
const local_75fbb4c9 = "c_floatingDate";
const local_a2deba98 = "c_announcement";
const local_2251cd90 = {
  unreadDivider: local_b4e4fcec,
  list: local_e9ccbd22_2,
  emptyState: local_6221e320,
  loadingStatus: local_c70862e1,
  virtualContent: local_76955cb6,
  virtualItem: local_db38bffd,
  enterUp: local_9c83c745,
  enterDown: local_3ab843d7,
  daySeparator: local_3f64450d,
  jumpFlash: local_84935916,
  floatingDate: local_75fbb4c9,
  announcement: local_a2deba98,
};
function fn_fa6d6d90({
  scrollEl: arg,
  messagesRef: arg_2,
  rowsRef: arg_3,
  observedElsRef: arg_4,
}) {
  const [local, local_2] = imported_3(() => new Map());
  const local_3 = imported_4(null);
  const [local_4, local_5] = imported_3(false);
  const local_6 = imported_4(false);
  local_6.current = local_4;
  const [local_7, local_8] = imported_3(null);
  const local_9 = imported_4(undefined);
  const local_10 = imported_4(null);
  const local_11 = imported_14((arg) => {
    const local = arg_2.current.find((arg) => arg.id === arg)?.clientKey ?? arg;
    local_10.current = local;
    local_2((arg) => {
      if (arg.get(local) === "shown") {
        return arg;
      }
      const local = new Map(arg);
      local.set(local, "shown");
      return local;
    });
    local_8(arg);
    clearTimeout(local_9.current);
    local_9.current = local_a3c1aa31.setTimeout(() => {
      local_9.current = undefined;
      local_10.current = null;
      local_8(null);
    }, 1700);
  }, []);
  imported_7(
    () => () => {
      clearTimeout(local_9.current);
    },
    [],
  );
  const local_12 = imported_14(() => {
    local_2(() => {
      const local = new Map();
      for (const local of arg_3.current) {
        local.set(local.key, "shown");
      }
      return local;
    });
  }, []);
  imported_7(() => {
    if (!arg || local_4) {
      return;
    }
    const local = () => local_5(true);
    arg.addEventListener("wheel", local, {
      passive: true,
    });
    arg.addEventListener("touchmove", local, {
      passive: true,
    });
    arg.addEventListener("keydown", local);
    return () => {
      arg.removeEventListener("wheel", local);
      arg.removeEventListener("touchmove", local);
      arg.removeEventListener("keydown", local);
    };
  }, [arg, local_4]);
  imported_7(() => {
    const local = arg;
    if (!local) {
      return;
    }
    const local_2 = new Map();
    const local_3 = new Set();
    let local_4 = 0;
    const local_5 = () => {
      local_4 = 0;
      if (!(local_2.size === 0 && local_3.size === 0)) {
        local_2((arg) => {
          let local = false;
          const local_2 = new Map(arg);
          for (const local of local_3) {
            if (local_2.delete(local)) {
              local = true;
            }
          }
          for (const [local, local_2] of local_2) {
            if (!local_2.has(local)) {
              local_2.set(
                local,
                local === local_10.current ? "shown" : local_2,
              );
              local = true;
            }
          }
          if (local) {
            return local_2;
          }
          return arg;
        });
        local_2.clear();
        local_3.clear();
      }
    };
    const local_6 = new IntersectionObserver(
      (arg) => {
        for (const local of arg) {
          const local = local.target.dataset.animKey;
          if (local) {
            if (local.isIntersecting) {
              if (!local_6.current) {
                local_2.set(local, "shown");
              } else {
                const local = local.rootBounds;
                const local_2 = local.boundingClientRect;
                let local_3 = "up";
                if (local) {
                  const local = local.top + local.height / 2;
                  local_3 =
                    local_2.top + local_2.height / 2 >= local ? "up" : "down";
                }
                local_2.set(local, local_3);
              }
              local_3.delete(local);
            } else {
              local_3.add(local);
              local_2.delete(local);
            }
          }
        }
        if ((local_2.size > 0 || local_3.size > 0) && local_4 === 0) {
          local_4 = requestAnimationFrame(local_5);
        }
      },
      {
        root: local,
        threshold: 0.01,
      },
    );
    local_3.current = local_6;
    for (const local of arg_4.current.values()) {
      local_6.observe(local);
    }
    return () => {
      local_6.disconnect();
      local_3.current = null;
      if (local_4) {
        cancelAnimationFrame(local_4);
      }
    };
  }, [arg]);
  return {
    flash: local_11,
    flashId: local_7,
    enterObserverRef: local_3,
    enterClassFor: (arg) => {
      switch (local.get(arg)) {
        case "down":
          return local_2251cd90.enterDown;
        case "up":
          return local_2251cd90.enterUp;
        case "shown":
          return;
        default:
          return;
      }
    },
    seedAllShown: local_12,
  };
}
const local_f06debfc_14 = 320;
function fn_4fd775b8({ scrollRef: arg, messagesRef: arg_2 }) {
  const local = imported_4(null);
  const local_2 = imported_4(null);
  const local_3 = imported_4(null);
  const local_4 = imported_14(() => {
    if (local_3.current) {
      clearTimeout(local_3.current);
      local_3.current = null;
    }
    local.current?.remove();
    local.current = null;
    local_2.current = null;
    const local = arg.current?.firstElementChild;
    if (local) {
      local.style.transition = "";
      local.style.transform = "";
      local.style.willChange = "";
    }
  }, []);
  const local_5 = imported_14(
    (arg) => {
      const local = arg.current;
      if (
        !local ||
        !local.parentElement ||
        local_a3c1aa31.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }
      local_4();
      const local_2 = local.cloneNode(true);
      local_2.style.position = "absolute";
      local_2.style.inset = "0";
      local_2.style.overflow = "hidden";
      local_2.style.zIndex = "3";
      local_2.style.pointerEvents = "none";
      const local_3 = getComputedStyle(local.parentElement).backgroundColor;
      local_2.style.background =
        local_3 && local_3 !== "rgba(0, 0, 0, 0)"
          ? local_3
          : "var(--chatWindow)";
      local_2.setAttribute("aria-hidden", "true");
      local.parentElement.appendChild(local_2);
      local_2.scrollTop = local.scrollTop;
      local.current = local_2;
      local_2.current = arg;
    },
    [local_4],
  );
  imported_7(() => {
    imported_103((arg, arg_2) => {
      const local = arg_2.current[0];
      if (!(!local || local.chatId !== arg)) {
        local_5(arg_2);
      }
    });
    return () => {
      imported_103(null);
      local_4();
    };
  }, [local_5, local_4]);
  const local_6 = imported_14(() => {
    const local = arg.current;
    const local_2 = local.current;
    const local_3 = local_2.current;
    const local_4 = local?.firstElementChild;
    if (!local || !local_2 || !local_3 || !local_4) {
      local_4();
      return;
    }
    const local_5 = local.clientHeight;
    local_4.style.transition = "none";
    local_4.style.willChange = "transform";
    local_4.style.transform = `translateY(${local_3 === "older" ? -local_5 : local_5}px)`;
    requestAnimationFrame(() => {
      local_4.style.transition = `transform ${local_f06debfc_14}ms ease-in-out`;
      local_4.style.transform = "translateY(0px)";
      local_2.style.transition = `transform ${local_f06debfc_14}ms ease-in-out`;
      local_2.style.transform = `translateY(${local_3 === "older" ? local_5 : -local_5}px)`;
      local_3.current = local_a3c1aa31.setTimeout(
        () => local_4(),
        local_f06debfc_14 + 40,
      );
    });
  }, [local_4]);
  const local_7 = imported_14((arg, arg_2) => {
    let local = arg.scrollTop;
    let local_2 = 0;
    let local_3 = 0;
    const local_4 = () => {
      if (!arg.isConnected) {
        return;
      }
      local_3++;
      const local = arg.scrollTop;
      if (local === local) {
        local_2++;
      } else {
        local_2 = 0;
        local = local;
      }
      if ((local_3 > 6 && local_2 >= 3) || local_3 > 600) {
        arg_2();
        return;
      }
      requestAnimationFrame(local_4);
    };
    requestAnimationFrame(local_4);
  }, []);
  return {
    runSlide: local_6,
    cleanupSlide: local_4,
    awaitScrollEnd: local_7,
  };
}
function fn_fbbdeb5e({
  scrollIntent: arg,
  scrollRef: arg_2,
  messagesRef: arg_3,
  rowsRef: arg_4,
  pinToBottomRef: arg_5,
  getMeasuredHeights: arg_6,
  estimatedRowHeight: arg_7,
  slide: arg_8,
  flash: arg_9,
  seedAllShown: arg_10,
}) {
  const {
    runSlide: local,
    cleanupSlide: local_2,
    awaitScrollEnd: local_3,
  } = arg_8;
  const local_4 = imported_9((arg) => arg.consumeScrollIntent);
  const local_5 = imported_4(null);
  const local_6 = imported_4(0);
  const local_7 = imported_4(0);
  const local_8 = imported_14(
    (arg, arg_2, arg_3 = "auto") => {
      const local = arg_4.current.findIndex(
        (arg) => arg.kind === "msg" && arg_3.current[arg.index]?.id === arg_2,
      );
      if (local < 0) {
        return;
      }
      const local_2 = arg_6();
      let local_3 = parseFloat(getComputedStyle(arg).paddingTop) || 0;
      for (let local = 0; local < local; local++) {
        local_3 += local_2.get(arg_4.current[local].key) ?? arg_7;
      }
      const local_4 = local_2.get(arg_4.current[local].key) ?? arg_7;
      const local_5 = arg.scrollHeight - arg.clientHeight;
      arg.scrollTo({
        top: Math.max(
          0,
          Math.min(local_3 - (arg.clientHeight - local_4) / 2, local_5),
        ),
        behavior: arg_3,
      });
    },
    [arg_6],
  );
  const local_9 = imported_14(
    (arg, arg_2, arg_3 = "auto", arg_4, arg_5 = 0) => {
      const local = arg.querySelector(
        `[data-message-id="${CSS.escape(arg_2)}"]`,
      );
      if (!local) {
        return false;
      }
      if (arg_4 === "start") {
        const local = parseFloat(getComputedStyle(arg).paddingTop) || 0;
        const local_2 =
          (arg.parentElement &&
            parseFloat(
              getComputedStyle(arg.parentElement).getPropertyValue(
                "--chat-composer-height",
              ),
            )) ||
          80;
        const local_3 = local.getBoundingClientRect();
        const local_4 = Math.max(1, arg.clientHeight - local - local_2);
        const local_5 = Math.min(0, 1 - local_3.height);
        const local_6 = Math.max(local_5, Math.min(arg_5, local_4 - 1));
        arg.scrollTo({
          top:
            arg.scrollTop +
            local_3.top -
            arg.getBoundingClientRect().top -
            local -
            local_6,
          behavior: arg_3,
        });
      } else {
        local.scrollIntoView({
          block: "center",
          behavior: arg_3,
        });
      }
      return true;
    },
    [],
  );
  const local_10 = imported_14(
    (arg) => {
      const local = arg_2.current;
      if (!local) {
        return;
      }
      const local_2 = local_a3c1aa31.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const local_3 = () => {
        if (local_5.current?.token === arg.token) {
          local_5.current = null;
        }
        local_4(arg.token);
      };
      if (arg.kind === "bottom") {
        if (arg.windowReplaced || local_2) {
          local.scrollTop = local.scrollHeight;
          requestAnimationFrame(() => {
            local.scrollTop = local.scrollHeight;
            requestAnimationFrame(() => {
              local.scrollTop = local.scrollHeight;
              local();
              local_3();
            });
          });
        } else {
          local.scrollTo({
            top: local.scrollHeight,
            behavior: "smooth",
          });
          local_3();
        }
        return;
      }
      const local_4 = arg.messageId;
      if (!local_4 || !arg_3.current.some((arg) => arg.id === local_4)) {
        local_2();
        local.scrollTop = local.scrollHeight;
        local_3();
        return;
      }
      if (!arg.windowReplaced && !local_2) {
        if (arg.highlight) {
          arg_9(local_4);
        }
        if (!local_9(local, local_4, "smooth")) {
          local_8(local, local_4, "smooth");
        }
        local_3(local, () => {
          if (local_5.current?.token !== arg.token) {
            return;
          }
          let local = 0;
          let local_2 = 0;
          const local_3 = () => {
            if (!(local_5.current?.token !== arg.token || !local.isConnected)) {
              if (local_9(local, local_4)) {
                local_2++;
              } else {
                local_8(local, local_4);
              }
              if (local_2 >= 2 || ++local >= 10) {
                local_3();
                return;
              }
              requestAnimationFrame(local_3);
            }
          };
          local_3();
        });
        return;
      }
      local_8(local, local_4);
      let local_5 = 0;
      let local_6 = 0;
      const local_7 = () => {
        if (local_5.current?.token !== arg.token || !local.isConnected) {
          return;
        }
        local_5++;
        const local = local.scrollTop;
        if (local_9(local, local_4, "auto", arg.align, arg.viewportOffset)) {
          local_6 =
            arg.viewportOffset === undefined ||
            Math.abs(local.scrollTop - local) < 0.5
              ? local_6 + 1
              : 0;
        } else {
          local_6 = 0;
          local_8(local, local_4);
        }
        const local_2 = arg.viewportOffset !== undefined;
        if (
          (local_6 >= (local_2 ? 4 : 2) && (!local_2 || local_5 >= 6)) ||
          local_5 >= (local_2 ? 30 : 10)
        ) {
          local();
          if (arg.highlight) {
            arg_9(local_4);
          }
          local_3();
          return;
        }
        requestAnimationFrame(local_7);
      };
      requestAnimationFrame(local_7);
    },
    [local_4, local_8, local_9, local_3, arg_9, local, local_2],
  );
  imported_10(() => {
    if (!(!arg || arg.token === local_6.current)) {
      local_6.current = arg.token;
      local_5.current = arg;
      arg_5.current = arg.kind === "bottom";
      local_7.current =
        Date.now() +
        (arg.kind === "message" && !arg.windowReplaced ? 1500 : 700);
      if (arg.windowReplaced) {
        arg_10();
      }
      local_10(arg);
    }
  }, [arg]);
  imported_7(() => {
    const local = arg_2.current;
    if (!local) {
      return;
    }
    const local_2 = () => {
      const local = local_5.current;
      if (local) {
        local_5.current = null;
        arg_5.current = false;
        local_7.current = 0;
        local.scrollTo({
          top: local.scrollTop,
          behavior: "instant",
        });
        local_2();
        local_4(local.token);
      }
    };
    const local_3 = (arg) => {
      if (
        [
          "ArrowUp",
          "ArrowDown",
          "PageUp",
          "PageDown",
          "Home",
          "End",
          "./a7e1ade143c9874179b.js",
        ].includes(arg.key)
      ) {
        local_2();
      }
    };
    const local_4 = (arg) => {
      if (arg.target === local) {
        local_2();
      }
    };
    local.addEventListener("wheel", local_2, {
      passive: true,
    });
    local.addEventListener("touchstart", local_2, {
      passive: true,
    });
    local.addEventListener("keydown", local_3);
    local.addEventListener("pointerdown", local_4);
    return () => {
      local.removeEventListener("wheel", local_2);
      local.removeEventListener("touchstart", local_2);
      local.removeEventListener("keydown", local_3);
      local.removeEventListener("pointerdown", local_4);
      local_5.current = null;
    };
  }, [arg_2, local_2, local_4]);
  return {
    pendingIntentRef: local_5,
    suppressPaginateUntilRef: local_7,
  };
}
const local_f06debfc_15 = 200;
const local_f06debfc_16 = 40;
function fn_1a253825({
  scrollEl: arg,
  onMessageVisible: arg_2,
  observedElsRef: arg_3,
  enabled: arg_4 = true,
  bottomInset: arg_5 = 0,
  canRead: arg_6,
}) {
  const local = imported_4(null);
  const local_2 = imported_4(new Set());
  const local_3 = imported_4(null);
  const local_4 = imported_4(arg_2);
  local_4.current = arg_2;
  const local_5 = imported_14(() => {
    local_3.current = null;
    const local = Array.from(local_2.current);
    local_2.current.clear();
    if (
      document.hidden ||
      !document.hasFocus() ||
      arg_6?.() === false ||
      local.length === 0
    ) {
      return;
    }
    let local_2 = local[0];
    for (const local of local) {
      if (imported_104(local, local_2)) {
        local_2 = local;
      }
    }
    local_4.current?.(local_2);
  }, [arg_6]);
  const local_6 = typeof arg_2 === "function";
  imported_7(() => {
    const local = arg;
    if (!local || !arg_4 || !local_6) {
      return;
    }
    const local_2 = new IntersectionObserver(
      (arg) => {
        if (!(document.hidden || !document.hasFocus() || arg_6?.() === false)) {
          for (const local of arg) {
            if (!local.isIntersecting) {
              continue;
            }
            const local = Math.min(
              local_f06debfc_16,
              Math.max(1, local.boundingClientRect.height * 0.5),
            );
            if (local.intersectionRect.height < local) {
              continue;
            }
            const local_2 = local.target;
            if (local_2.dataset.messageOwn === "true") {
              continue;
            }
            const local_3 = local_2.dataset.messageId;
            if (local_3) {
              local_2.current.add(local_3);
            }
          }
          if (local_2.current.size > 0 && !local_3.current) {
            local_3.current = local_a3c1aa31.setTimeout(
              local_5,
              local_f06debfc_15,
            );
          }
        }
      },
      {
        root: local,
        rootMargin: `-${parseFloat(getComputedStyle(local).paddingTop) || 0}px 0px -${arg_5}px 0px`,
        threshold: [0, 0.01, 0.05, 0.1, 0.25, 0.5, 1],
      },
    );
    local.current = local_2;
    for (const local of arg_3.current.values()) {
      local_2.observe(local);
    }
    const local_3 = () => {
      if (local_3.current) {
        local_a3c1aa31.clearTimeout(local_3.current);
      }
      local_3.current = null;
      local_2.current.clear();
      if (!document.hidden && document.hasFocus()) {
        local_2.disconnect();
        for (const local of arg_3.current.values()) {
          local_2.observe(local);
        }
      }
    };
    local_a3c1aa31.addEventListener("focus", local_3);
    local_a3c1aa31.addEventListener("blur", local_3);
    document.addEventListener("visibilitychange", local_3);
    return () => {
      local_a3c1aa31.removeEventListener("focus", local_3);
      local_a3c1aa31.removeEventListener("blur", local_3);
      document.removeEventListener("visibilitychange", local_3);
      local_2.disconnect();
      local.current = null;
      if (local_3.current) {
        clearTimeout(local_3.current);
        local_3.current = null;
      }
      local_5();
    };
  }, [arg, local_5, arg_4, arg_5, local_6]);
  return {
    observerRef: local,
  };
}
const local_f06debfc_17 = 62;
const local_f06debfc_18 = 0;
const local_f06debfc_19 = 200;
const local_f06debfc_20 = 300;
const local_aad0de78_2 = 180 * 1000;
function fn_0bab6a1d(arg, arg_2) {
  const local = arg[arg_2];
  const local_2 = arg[arg_2 - 1];
  const local_3 = arg[arg_2 + 1];
  const local_4 = new Date(local.createdAt).getTime();
  const local_5 =
    !!local_2 &&
    local_2.authorId === local.authorId &&
    imported_102(local_2.createdAt, local.createdAt) &&
    local_4 - new Date(local_2.createdAt).getTime() <= local_aad0de78_2;
  const local_6 =
    !!local_3 &&
    local_3.authorId === local.authorId &&
    imported_102(local_3.createdAt, local.createdAt) &&
    new Date(local_3.createdAt).getTime() - local_4 <= local_aad0de78_2;
  if (!local_5 && !local_6) {
    return "solo";
  }
  if (local_5 && local_6) {
    return "middle";
  }
  if (local_5) {
    return "last";
  }
  return "first";
}
const local_d2372c24 = ({
  authorName: arg,
  messages: arg_2,
  onReply: arg_3,
  onAction: arg_4,
  canDeleteForAllOthers: arg_5,
  readOnly: arg_6 = false,
  hasMore: arg_7,
  isLoadingMore: arg_8,
  onLoadMore: arg_9,
  selectedIds: arg_10,
  setSelectedIds: arg_11,
  onMessageVisible: arg_12,
  scrollIntent: arg_13,
  hasNewer: arg_14,
  isLoadingNewer: arg_15,
  onLoadNewer: arg_16,
  onDistanceFromBottomChange: arg_17,
  onReplyClick: arg_18,
  messagesReady: arg_19 = true,
  loadError: arg_20 = false,
  bottomSpacer: arg_21 = 80,
  firstUnreadId: arg_22,
  searchQuery: arg_23,
  emptyMessage: arg_24,
}) => {
  const local = imported_4(imported_18());
  const local_2 = imported_4(!!(arg_2[0] && imported_105(arg_2[0].chatId)));
  if (arg_13 || (arg_19 && !imported_105(arg_2[0]?.chatId ?? ""))) {
    local_2.current = false;
  }
  const local_3 = imported_4(arg_19);
  local_3.current = arg_19 && !arg_13 && !local_2.current;
  const local_4 = !arg_19 || !!arg_13?.windowReplaced || local_2.current;
  const [local_5, local_6] = imported_3(null);
  const local_7 = imported_4(null);
  const local_8 = imported_4();
  imported_7(() => {
    const local = arg_2.at(-1);
    const local_2 = local_7.current;
    local_7.current = local
      ? {
          chat: local.chatId,
          id: local.id,
        }
      : null;
    if (!local || !local_2 || local_2.chat !== local.chatId) {
      local_6(null);
      return;
    }
    if (
      local_2.id === local.id ||
      !arg_19 ||
      arg_14 ||
      arg_13 ||
      document.hidden ||
      !document.hasFocus()
    ) {
      return;
    }
    const local_3 = arg_2.findIndex((arg) => arg.id === local_2.id);
    if (local_3 < 0) {
      return;
    }
    const local_4 = arg_2
      .slice(local_3 + 1)
      .filter((arg) => !arg.isOutgoing && !arg.unavailable).length;
    if (!local_4) {
      return;
    }
    const local_5 =
      local_4 === 1
        ? `${arg || "Собеседник"}: новое сообщение`
        : `Новых сообщений: ${local_4}`;
    clearTimeout(local_8.current);
    local_6({
      id: local.id,
      text: local_5,
    });
    local_8.current = setTimeout(
      () =>
        local_6((arg) => {
          if (arg?.id === local.id) {
            return null;
          }
          return arg;
        }),
      3000,
    );
  }, [arg_2, arg_19, arg_14, arg_13, arg]);
  imported_7(() => () => clearTimeout(local_8.current), []);
  const local_9 = imported_4(null);
  const local_10 = imported_4(0);
  const local_11 = imported_4(null);
  const local_12 = imported_4(0);
  const local_13 = imported_4(!local_2.current);
  const local_14 = imported_4(0);
  const local_15 = imported_4(false);
  const local_16 = imported_4(false);
  const [local_17, local_18] = imported_3(null);
  const local_19 = local_17?.id ?? null;
  const [local_20, local_21] = imported_3(null);
  const local_22 = imported_14((arg) => {
    local_9.current = arg;
    local_21(arg);
  }, []);
  const local_23 = imported_14((arg, arg_2) => {
    local_18({
      id: arg,
      point: arg_2 ?? null,
    });
  }, []);
  const local_24 = imported_14(() => {
    local_18(null);
  }, []);
  const local_25 = imported_14(
    (arg) => {
      arg_11((arg) => {
        if (arg.has(arg)) {
          return arg;
        }
        const local = new Set(arg);
        local.add(arg);
        return local;
      });
    },
    [arg_11],
  );
  const local_26 = imported_14(
    (arg) => {
      arg_11((arg) => {
        const local = new Set(arg);
        if (local.has(arg)) {
          local.delete(arg);
        } else {
          local.add(arg);
        }
        return local;
      });
    },
    [arg_11],
  );
  const local_27 = arg_10.size > 0;
  const local_28 = imported_4(arg_2);
  local_28.current = arg_2;
  const { handleItemMouseDown: local_29, dragJustFinishedRef: local_30 } =
    fn_afc50815({
      messagesRef: local_28,
      selectedIds: arg_10,
      setSelectedIds: arg_11,
    });
  const local_31 = imported_5(() => fn_69b6d4a5(arg_2), [arg_2]);
  const local_32 = imported_4(local_31);
  local_32.current = local_31;
  const local_33 = imported_14((arg) => local_31[arg]?.key ?? arg, [local_31]);
  const {
    virtualItems: local_34,
    totalSize: local_35,
    measureElement: local_36,
    getMeasuredHeights: local_37,
  } = imported_106({
    itemCount: local_31.length,
    estimatedItemHeight: local_f06debfc_17,
    overscan: 8,
    gap: local_f06debfc_18,
    getItemKey: local_33,
    scrollElement: local_20,
    deferResizeUpdates: true,
  });
  const local_38 = imported_4(new Map());
  const local_39 = imported_4(null);
  imported_10(() => {
    const local = local_39.current;
    if (!local || !local_27) {
      local_39.current = null;
      return;
    }
    const local_2 = [...(local_20?.querySelectorAll("[data-message-id]") ?? [])]
      .find((arg) => arg.dataset.messageId === local)
      ?.querySelector('[role="checkbox"]');
    if (local_2) {
      local_39.current = null;
      local_2.focus({
        preventScroll: true,
      });
      local_2.scrollIntoView({
        block: "nearest",
      });
    }
  }, [local_34, local_27, local_20]);
  const local_40 = (arg) => {
    if (arg.defaultPrevented) {
      return;
    }
    if (
      !local_27 &&
      local_20 &&
      arg.target instanceof HTMLElement &&
      (arg.target === local_20 ||
        arg.target.getAttribute("role") === "group") &&
      ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(
        arg.key,
      )
    ) {
      arg.preventDefault();
      local_20.focus({
        preventScroll: true,
      });
      if (arg.key === "Home") {
        local_20.scrollTop = 0;
      } else if (arg.key === "End") {
        local_20.scrollTop = local_20.scrollHeight;
      } else {
        local_20.scrollTop +=
          arg.key === "ArrowUp"
            ? -40
            : arg.key === "ArrowDown"
              ? 40
              : (arg.key === "PageUp" ? -1 : 1) * local_20.clientHeight * 0.8;
      }
      return;
    }
    if (
      !local_27 ||
      !(arg.target instanceof HTMLElement) ||
      arg.target.getAttribute("role") !== "checkbox"
    ) {
      return;
    }
    if (arg.key === "Escape") {
      arg.preventDefault();
      arg_11(new Set());
      return;
    }
    if (!["ArrowUp", "ArrowDown", "Home", "End"].includes(arg.key)) {
      return;
    }
    arg.preventDefault();
    const local = arg_2.filter((arg) => !arg.unavailable);
    const local_2 = arg.target.closest("[data-message-id]")?.dataset.messageId;
    const local_3 = local.findIndex((arg) => arg.id === local_2);
    const local_4 =
      arg.key === "Home"
        ? local[0]
        : arg.key === "End"
          ? local.at(-1)
          : local[local_3 + (arg.key === "ArrowUp" ? -1 : 1)];
    if (!local_4 || !local_20) {
      return;
    }
    local_39.current = local_4.id;
    const local_5 = [...local_20.querySelectorAll("[data-message-id]")]
      .find((arg) => arg.dataset.messageId === local_4.id)
      ?.querySelector('[role="checkbox"]');
    if (local_5) {
      local_39.current = null;
      local_5.focus({
        preventScroll: true,
      });
      local_5.scrollIntoView({
        block: "nearest",
      });
      return;
    }
    const local_6 = local_37();
    let local_7 = 0;
    for (const local of local_31) {
      if (local.kind === "msg" && arg_2[local.index]?.id === local_4.id) {
        break;
      }
      local_7 += local_6.get(local.key) ?? local_f06debfc_17;
    }
    local_20.scrollTop = local_7;
  };
  const local_41 = imported_4(null);
  const local_42 = imported_4({
    height: 0,
    viewport: 0,
  });
  const local_43 = imported_14(() => {
    const local = local_9.current;
    const local_2 = local_28.current[0]?.chatId;
    if (
      !local?.isConnected ||
      local.clientHeight === 0 ||
      (local_2 && imported_9.getState().activeChatId !== local_2)
    ) {
      return;
    }
    if (!local || local_13.current) {
      local_41.current = null;
      if (local_2 && local_3.current) {
        imported_107(local_2, null, local.current);
      }
      return;
    }
    const local_3 = local.firstElementChild;
    if (!local_3) {
      return;
    }
    const local_4 = local.getBoundingClientRect().top;
    const local_5 = local_3.getBoundingClientRect().top;
    const local_6 = parseFloat(getComputedStyle(local).paddingTop) || 0;
    const local_7 = local_4 + local_6;
    const local_8 =
      (local.parentElement &&
        parseFloat(
          getComputedStyle(local.parentElement).getPropertyValue(
            "--chat-composer-height",
          ),
        )) ||
      80;
    const local_9 = local_4 + local.clientHeight - local_8;
    const local_10 = [...local_38.current.values()]
      .map((arg) => {
        const local = arg;
        const local_2 = local.getBoundingClientRect();
        const local_3 =
          local_4 + local_6 + local_2.top - local_5 - local.scrollTop;
        return {
          item: local,
          top: local_3,
          bottom: local_3 + local_2.height,
        };
      })
      .filter(
        (arg) =>
          arg.item.dataset.messageId &&
          arg.bottom > local_7 &&
          arg.top < local_9,
      )
      .sort((arg, arg_2) => arg.top - arg_2.top);
    const local_11 = local_10.find((arg) => arg.top >= local_7) ?? local_10[0];
    if (local_11?.item.dataset.messageId) {
      local_41.current = {
        messageId: local_11.item.dataset.messageId,
        viewportOffset: local_11.top - local_7,
      };
      if (local_2 && local_3.current) {
        imported_107(
          local_2,
          {
            messageId: local_11.item.dataset.messageId,
            offset: local_11.top - local_7,
          },
          local.current,
        );
      }
    }
  }, []);
  const local_44 = imported_4(null);
  imported_7(() => {
    const local = () => {
      if (document.hidden || !document.hasFocus()) {
        if (local_44.current) {
          return;
        }
        local_44.current = {
          wasAtLatest: local_13.current,
        };
        local_13.current = false;
        local_43();
        return;
      }
      const local = local_44.current;
      local_44.current = null;
      const local_2 = local_9.current;
      if (
        local?.wasAtLatest &&
        local_2 &&
        !arg_14 &&
        local_2.scrollHeight - local_2.clientHeight - local_2.scrollTop < 5
      ) {
        local_13.current = true;
        local_43();
      }
    };
    local_a3c1aa31.addEventListener("blur", local);
    local_a3c1aa31.addEventListener("focus", local);
    document.addEventListener("visibilitychange", local);
    local();
    return () => {
      local_a3c1aa31.removeEventListener("blur", local);
      local_a3c1aa31.removeEventListener("focus", local);
      document.removeEventListener("visibilitychange", local);
    };
  }, [local_43, arg_14]);
  const local_45 = imported_14(() => {
    const local = local_9.current;
    const local_2 = local_13.current ? null : local_41.current;
    const local_3 = local?.firstElementChild;
    if (!local || !local_3 || !local_2) {
      return false;
    }
    let local_4;
    for (const local of local_38.current.values()) {
      const local = local;
      if (local.dataset.messageId === local_2.messageId) {
        local_4 =
          local.getBoundingClientRect().top -
          local_3.getBoundingClientRect().top;
        break;
      }
    }
    if (local_4 === undefined) {
      const local = local_37();
      let local_2 = 0;
      for (const local of local_32.current) {
        if (
          local.kind === "msg" &&
          local_28.current[local.index]?.id === local_2.messageId
        ) {
          local_4 = local_2;
          break;
        }
        local_2 += local.get(local.key) ?? local_f06debfc_17;
      }
    }
    if (local_4 === undefined) {
      return false;
    }
    const local_5 = local_4 - local.scrollTop - local_2.viewportOffset;
    if (Math.abs(local_5) > 0.5) {
      local.scrollTop += local_5;
    }
    local_14.current = local.scrollTop;
    return true;
  }, [local_37]);
  const {
    flash: local_46,
    flashId: local_47,
    enterObserverRef: local_48,
    enterClassFor: local_49,
    seedAllShown: local_50,
  } = fn_fa6d6d90({
    scrollEl: local_20,
    messagesRef: local_28,
    rowsRef: local_32,
    observedElsRef: local_38,
  });
  const local_51 = fn_4fd775b8({
    scrollRef: local_9,
    messagesRef: local_28,
  });
  const { pendingIntentRef: local_52, suppressPaginateUntilRef: local_53 } =
    fn_fbbdeb5e({
      scrollIntent: arg_13,
      scrollRef: local_9,
      messagesRef: local_28,
      rowsRef: local_32,
      pinToBottomRef: local_13,
      getMeasuredHeights: local_37,
      estimatedRowHeight: local_f06debfc_17,
      slide: local_51,
      flash: local_46,
      seedAllShown: local_50,
    });
  imported_10(() => {
    const local = local_9.current;
    if (!local) {
      return;
    }
    if (local_52.current) {
      local_41.current = null;
      local_10.current = arg_2.length;
      local_11.current = arg_2[0]?.id ?? null;
      local_12.current = local.scrollHeight;
      local_14.current = local.scrollTop;
      arg_17?.(local.scrollHeight - local.scrollTop - local.clientHeight);
      return;
    }
    const local_2 = arg_2[0]?.id ?? null;
    const local_3 = arg_2.length > local_10.current;
    const local_4 = local_11.current !== null && local_2 !== local_11.current;
    if (local_3 && local_4) {
      if (!local_45()) {
        const local = local.scrollHeight - local_12.current;
        local.scrollTop = local.scrollTop + local;
      }
    } else {
      if (!local_13.current && local_41.current) {
        local_45();
      } else {
        local_13.current &&
          (local_10.current === 0 || !local_3
            ? (local.scrollTop = local.scrollHeight)
            : local.scrollTo({
                top: local.scrollHeight,
                behavior: "smooth",
              }));
      }
    }
    local_43();
    local_10.current = arg_2.length;
    local_11.current = local_2;
    local_12.current = local.scrollHeight;
    local_14.current = local.scrollTop;
    local_42.current = {
      height: local.scrollHeight,
      viewport: local.clientHeight,
    };
    arg_17?.(local.scrollHeight - local.scrollTop - local.clientHeight);
  }, [arg_2.length, local_35, arg_21, local_45, local_43]);
  imported_10(() => {
    if (!local_52.current) {
      local_43();
    }
  }, [local_34, local_43]);
  imported_7(() => {
    if (!local_20) {
      return;
    }
    const local = new ResizeObserver(() => {
      if (!local_52.current) {
        if (local_13.current) {
          local_20.scrollTop = local_20.scrollHeight;
        } else {
          local_45();
        }
        local_43();
        local_14.current = local_20.scrollTop;
        local_42.current = {
          height: local_20.scrollHeight,
          viewport: local_20.clientHeight,
        };
      }
    });
    local.observe(local_20);
    return () => {
      local.disconnect();
    };
  }, [local_20, local_45, local_43, local_52]);
  imported_7(() => {
    const local = local_20;
    if (!local) {
      return;
    }
    let local_2;
    let local_3;
    const local_4 = () => {
      const local = local.scrollTop;
      const local_2 = local_42.current;
      if (!local_52.current && Math.abs(local - local_14.current) > 1) {
        local_41.current = null;
      }
      if (
        !local_52.current &&
        local < local_14.current - 1 &&
        local_2.height === local.scrollHeight &&
        local_2.viewport === local.clientHeight
      ) {
        local_13.current = false;
      }
      local_14.current = local;
      local_42.current = {
        height: local.scrollHeight,
        viewport: local.clientHeight,
      };
      const local_3 = local.scrollHeight - local - local.clientHeight;
      arg_17?.(local_3);
      if (local_3 < 5 && !arg_14) {
        local_13.current = true;
      }
      if (!local_52.current) {
        local_43();
      }
      const local_4 = Date.now() < local_53.current;
      if (
        !local_4 &&
        arg_9 &&
        local < local_f06debfc_19 &&
        arg_7 &&
        !arg_8 &&
        !local_15.current
      ) {
        local_15.current = true;
        local_2 = requestAnimationFrame(() => {
          local_3 = requestAnimationFrame(() => {
            local_2 = undefined;
            local_3 = undefined;
            if (
              !local.isConnected ||
              local.scrollTop >= local_f06debfc_19 ||
              local_52.current
            ) {
              local_15.current = false;
              return;
            }
            local_43();
            arg_9();
          });
        });
      }
      if (local > local_f06debfc_19 + 100) {
        local_15.current = false;
      }
      if (
        !local_4 &&
        arg_16 &&
        arg_14 &&
        local_3 < local_f06debfc_20 &&
        !arg_15 &&
        !local_16.current
      ) {
        local_16.current = true;
        arg_16();
      }
      if (local_3 > local_f06debfc_20 + 100) {
        local_16.current = false;
      }
    };
    const local_5 = () => {
      local_13.current = false;
    };
    const local_6 = (arg) => {
      if (arg.deltaY < 0) {
        local_5();
      }
    };
    const local_7 = (arg) => {
      if (["ArrowUp", "PageUp", "Home"].includes(arg.key)) {
        local_5();
      }
    };
    const local_8 = (arg) => {
      if (arg.target === local) {
        local_5();
      }
    };
    local.addEventListener("scroll", local_4, {
      passive: true,
    });
    local.addEventListener("wheel", local_6, {
      passive: true,
    });
    local.addEventListener("touchmove", local_5, {
      passive: true,
    });
    local.addEventListener("keydown", local_7);
    local.addEventListener("pointerdown", local_8);
    return () => {
      if (local_2 !== undefined) {
        cancelAnimationFrame(local_2);
      }
      if (local_3 !== undefined) {
        cancelAnimationFrame(local_3);
      }
      local.removeEventListener("scroll", local_4);
      local.removeEventListener("wheel", local_6);
      local.removeEventListener("touchmove", local_5);
      local.removeEventListener("keydown", local_7);
      local.removeEventListener("pointerdown", local_8);
    };
  }, [
    local_20,
    arg_7,
    arg_8,
    arg_9,
    arg_14,
    arg_15,
    arg_16,
    arg_17,
    local_53,
    local_43,
  ]);
  imported_7(() => {
    if (!arg_8) {
      local_15.current = false;
    }
  }, [arg_8]);
  imported_7(() => {
    if (!arg_15) {
      local_16.current = false;
    }
  }, [arg_15]);
  const { observerRef: local_54 } = fn_1a253825({
    scrollEl: local_20,
    onMessageVisible: arg_12,
    observedElsRef: local_38,
    enabled: arg_19 && !arg_13,
    bottomInset: arg_21,
  });
  const local_55 = imported_14(
    (arg, arg_2) => {
      const local = local_38.current;
      const local_2 = local.get(arg_2);
      if (local_2 === arg) {
        local_36(arg, arg_2);
        return;
      }
      local_36(arg, arg_2);
      if (local_2) {
        local_54.current?.unobserve(local_2);
        local_48.current?.unobserve(local_2);
        local.delete(arg_2);
      }
      if (arg) {
        local.set(arg_2, arg);
        local_54.current?.observe(arg);
        local_48.current?.observe(arg);
      }
    },
    [local_36, local_54, local_48],
  );
  const local_56 = imported_4(new Map());
  const local_57 = imported_14(
    (arg) => {
      let local = local_56.current.get(arg);
      if (!local) {
        local = (arg) => local_55(arg, arg);
        local_56.current.set(arg, local);
      }
      return local;
    },
    [local_55],
  );
  const local_58 = local_20?.scrollTop ?? 0;
  const local_59 = local_37();
  const local_60 = local_34.find(
    (arg) =>
      arg.start + (local_59.get(arg.key) ?? local_f06debfc_17) > local_58,
  );
  const local_61 = local_60 ? local_31[local_60.index] : undefined;
  const local_62 = local_61
    ? local_61.kind === "msg"
      ? arg_2[local_61.index]?.createdAt
      : local_61.date
    : undefined;
  return imported_2("div", {
    ref: local_22,
    "data-message-list": true,
    className: local_2251cd90.list,
    tabIndex: 0,
    "aria-label": "Сообщения",
    "aria-busy": local_4 && !arg_20,
    onClick: () => local_18(null),
    onKeyDown: local_40,
    children: [
      local_20?.parentElement &&
        local_4 &&
        !arg_20 &&
        imported_11(
          imported_2("div", {
            className: local_2251cd90.loadingStatus,
            role: "status",
            children: "Загрузка сообщений…",
          }),
          local_20.parentElement,
        ),
      local_20?.parentElement &&
        imported_11(
          imported_2("div", {
            className: local_2251cd90.announcement,
            role: "status",
            "aria-live": "polite",
            "aria-atomic": "true",
            children:
              local_5 &&
              imported_2(
                "span",
                {
                  children: local_5.text,
                },
                local_5.id,
              ),
          }),
          local_20.parentElement,
        ),
      local_58 > 40 &&
        local_62 &&
        !!local_20 &&
        local_20.scrollHeight - local_58 - local_20.clientHeight > 80 &&
        local_20.parentElement &&
        imported_11(
          imported_2("div", {
            className: local_2251cd90.floatingDate,
            "aria-hidden": "true",
            "data-floating-date": true,
            children: imported_2("span", {
              children: imported_36(local_62),
            }),
          }),
          local_20.parentElement,
        ),
      arg_2.length === 0
        ? arg_19
          ? imported_2("div", {
              className: local_2251cd90.emptyState,
              children: imported_2("p", {
                children:
                  arg_24 ??
                  (arg_6
                    ? "Здесь появятся уведомления ИТД"
                    : "Напишите первое сообщение"),
              }),
            })
          : null
        : imported_2("div", {
            className: local_2251cd90.virtualContent,
            inert: local_4 || undefined,
            "aria-hidden": local_4 || undefined,
            style: {
              visibility: local_4 ? "hidden" : undefined,
              height: `calc(${local_35}px + var(--chat-composer-height, ${Math.max(0, arg_21 - 8)}px) + 8px)`,
            },
            children: local_34.map((arg) => {
              const local = local_31[arg.index];
              if (!local) {
                return null;
              }
              if (local.kind !== "msg") {
                return imported_2(
                  "div",
                  {
                    ref: local_57(arg.index),
                    className: local_2251cd90.virtualItem,
                    style: {
                      transform: `translateY(${arg.start}px)`,
                    },
                    "data-anim-key": local.key,
                    "data-message-own": "false",
                    children: imported_2("div", {
                      className: local_49(local.key),
                      children: imported_2("div", {
                        className: local_2251cd90.daySeparator,
                        children: imported_2("span", {
                          children:
                            local.kind === "day"
                              ? imported_36(local.date)
                              : imported_37(local.date),
                        }),
                      }),
                    }),
                  },
                  arg.key,
                );
              }
              const local_2 = arg_2[local.index];
              if (!local_2) {
                return null;
              }
              const local_3 = fn_0bab6a1d(arg_2, local.index);
              const local_4 = local_3 === "first" || local_3 === "middle";
              return imported_2(
                "div",
                {
                  ref: local_57(arg.index),
                  className: local_2251cd90.virtualItem,
                  style: {
                    transform: `translateY(${arg.start}px)`,
                  },
                  "data-message-index": local.index,
                  "data-message-id": local_2.id,
                  "data-anim-key": local_2.clientKey ?? local_2.id,
                  "data-message-own": local_2.isOutgoing ? "true" : "false",
                  onMouseDown: (arg) => local_29(local.index, arg),
                  onClick: () => {
                    local_30.current ||
                      (document.getSelection()?.toString().length ?? 0) > 0 ||
                      (local_27 &&
                        !local_2.unavailable &&
                        local_26(local_2.id));
                  },
                  children: imported_2("div", {
                    className: [
                      local_49(local_2.clientKey ?? local_2.id),
                      local_47 === local_2.id ? local_2251cd90.jumpFlash : "",
                    ]
                      .filter(Boolean)
                      .join("./a7e1ade143c9874179b.js"),
                    style: {
                      paddingBottom: local_4 ? "2px" : "6px",
                    },
                    children: [
                      local_2.id === arg_22 &&
                        imported_2("div", {
                          className: local_2251cd90.unreadDivider,
                          children: "Непрочитанные сообщения",
                        }),
                      imported_2(local_d95e5548, {
                        authorName: arg,
                        searchQuery: arg_23,
                        readOnly: arg_6,
                        message: local_2,
                        menuOpen: local_19 === local_2.id,
                        menuPoint:
                          local_19 === local_2.id ? local_17?.point : null,
                        onOpenMenu: local_23,
                        onCloseMenu: local_24,
                        onReply: arg_3,
                        onAction: arg_4,
                        onReplyClick: arg_18,
                        canDeleteForAllOthers: arg_5,
                        isSelecting: local_27,
                        isSelected: arg_10.has(local_2.id),
                        onStartSelection: local_25,
                        onToggleSelection: local_26,
                        groupPosition: local_3,
                      }),
                    ],
                  }),
                },
                arg.key,
              );
            }),
          }),
    ],
  });
};
function fn_895fabb0(arg) {
  if (/^(image|video|audio)\//.test(arg.type)) {
    return new File([arg], arg.name, {
      type: "application/octet-stream",
      lastModified: arg.lastModified,
    });
  }
  return arg;
}
function fn_0465be09(arg, arg_2) {
  return (
    arg.key === "Enter" &&
    !arg.shiftKey &&
    !arg.isComposing &&
    arg.keyCode !== 229 &&
    (arg_2 || arg.ctrlKey || arg.metaKey)
  );
}
class clazz_bf5b6122 {
  pressed;
  suppressUntil = 0;
  actions;
  now;
  constructor(arg, arg_2 = () => performance.now()) {
    this.actions = arg;
    this.now = arg_2;
  }
  press(arg) {
    if (this.pressed) {
      return;
    }
    this.suppressUntil = 0;
    const local = {
      id: arg,
      started: false,
      timer: setTimeout(() => {
        if (this.pressed === local) {
          local.started = true;
          this.suppressUntil = this.now() + 1000;
          this.actions.onStart();
        }
      }, 220),
    };
    this.pressed = local;
  }
  release(arg, arg_2 = false) {
    const local = this.pressed;
    if (!(!local || local.id !== arg)) {
      clearTimeout(local.timer);
      this.pressed = undefined;
      if (local.started) {
        this.suppressUntil = this.now() + 1000;
        (arg_2 ? this.actions.onCancel : this.actions.onRelease)();
      }
    }
  }
  cancel() {
    if (this.pressed) {
      this.release(this.pressed.id, true);
    }
  }
  ignoreClick(arg) {
    return arg > 0 && this.now() < this.suppressUntil;
  }
}
function fn_4204a31f(arg, arg_2) {
  const local = imported_4(arg_2);
  local.current = arg_2;
  const local_2 = imported_4();
  if (!local_2.current) {
    local_2.current = new clazz_bf5b6122({
      onStart: () => local.current.onStart(),
      onRelease: () => local.current.onRelease(),
      onCancel: () => local.current.onCancel(),
    });
  }
  imported_7(() => {
    const local = local_2.current;
    const local_2 = (arg) =>
      local.release(arg.pointerId, arg.type === "pointercancel");
    const local_3 = () => local.cancel();
    const local_4 = () => {
      if (document.hidden) {
        local_3();
      }
    };
    document.addEventListener("pointerup", local_2, true);
    document.addEventListener("pointercancel", local_2, true);
    local_a3c1aa31.addEventListener("blur", local_3);
    document.addEventListener("visibilitychange", local_4);
    return () => {
      document.removeEventListener("pointerup", local_2, true);
      document.removeEventListener("pointercancel", local_2, true);
      local_a3c1aa31.removeEventListener("blur", local_3);
      document.removeEventListener("visibilitychange", local_4);
      local.cancel();
    };
  }, [arg]);
  return local_2.current;
}
class clazz_26acc93e {
  urls = new Map();
  create;
  revoke;
  constructor(
    arg = (arg) => URL.createObjectURL(arg),
    arg_2 = (arg) => URL.revokeObjectURL(arg),
  ) {
    this.create = arg;
    this.revoke = arg_2;
  }
  update(arg) {
    const local = new Set(arg);
    for (const [local, local_2] of this.urls) {
      if (!local.has(local)) {
        this.revoke(local_2);
        this.urls.delete(local);
      }
    }
    for (const local of arg) {
      if (local.type.startsWith("image/") && !this.urls.has(local)) {
        this.urls.set(local, this.create(local));
      }
    }
    return new Map(this.urls);
  }
  clear() {
    this.update([]);
  }
}
function fn_85a1402a(arg) {
  const local = imported_4(null);
  if (!local.current) {
    local.current = new clazz_26acc93e();
  }
  const [local_2, local_3] = imported_3(new Map());
  imported_10(() => {
    local_3(local.current.update(arg));
  }, [arg]);
  imported_10(() => () => local.current.clear(), []);
  return local_2;
}
function fn_42a99b1c(arg) {
  return /[^\p{White_Space}\p{Default_Ignorable_Code_Point}\u2800\u3164\uFFA0]/u.test(
    arg,
  );
}
const local_66506ec7 = [
  {
    id: "none",
    label: "Нет",
    icon: "none",
    color: "#8e8e93",
  },
  {
    id: "chipmunk",
    label: "Бурундук",
    icon: "rabbit",
    color: "#ff9500",
  },
  {
    id: "robot",
    label: "Робот",
    icon: "robot",
    color: "#8e8e93",
  },
  {
    id: "stadium",
    label: "Стадион",
    icon: "speaker",
    color: "#30b0c7",
  },
  {
    id: "demon",
    label: "Демон",
    icon: "flame",
    color: "#ff3b30",
  },
  {
    id: "autotune",
    label: "Автотюн",
    icon: "wave",
    color: "#af52de",
  },
  {
    id: "intercom",
    label: "Домофон",
    icon: "antenna",
    color: "#a2845e",
  },
  {
    id: "karaoke",
    label: "Караоке",
    icon: "mic",
    color: "#ff2d55",
  },
];
const local_d0796724 = {
  none: [
    "M12,2C6.47,2 2,6.47 2,12s4.47,10 10,10 10,-4.47 10,-10S17.53,2 12,2zM4,12c0,-4.42 3.58,-8 8,-8 1.85,0 3.55,0.63 4.9,1.69L5.69,16.9C4.63,15.55 4,13.85 4,12zM12,20c-1.85,0 -3.55,-0.63 -4.9,-1.69L18.31,7.1C19.37,8.45 20,10.15 20,12c0,4.42 -3.58,8 -8,8z",
  ],
  rabbit: [
    "M4.5,9.5m-2.5,0a2.5,2.5 0,1 1,5 0a2.5,2.5 0,1 1,-5 0",
    "M9,5.5m-2.5,0a2.5,2.5 0,1 1,5 0a2.5,2.5 0,1 1,-5 0",
    "M15,5.5m-2.5,0a2.5,2.5 0,1 1,5 0a2.5,2.5 0,1 1,-5 0",
    "M19.5,9.5m-2.5,0a2.5,2.5 0,1 1,5 0a2.5,2.5 0,1 1,-5 0",
    "M17.34,14.86c-0.87,-1.02 -1.6,-1.89 -2.48,-2.91 -0.46,-0.54 -1.05,-1.08 -1.75,-1.32 -0.11,-0.04 -0.22,-0.07 -0.33,-0.09 -0.25,-0.04 -0.52,-0.04 -0.78,-0.04s-0.53,0 -0.79,0.05c-0.11,0.02 -0.22,0.05 -0.33,0.09 -0.7,0.24 -1.28,0.78 -1.75,1.32 -0.87,1.02 -1.6,1.89 -2.48,2.91 -1.31,1.31 -2.92,2.76 -2.62,4.79 0.29,1.02 1.02,2.03 2.33,2.32 0.73,0.15 3.06,-0.44 5.54,-0.44h0.18c2.48,0 4.81,0.58 5.54,0.44 1.31,-0.29 2.04,-1.31 2.33,-2.32 0.31,-2.04 -1.3,-3.49 -2.61,-4.8z",
  ],
  robot: [
    "M19.43,12.98c0.04,-0.32 0.07,-0.64 0.07,-0.98c0,-0.34 -0.03,-0.66 -0.07,-0.98l2.11,-1.65c0.19,-0.15 0.24,-0.42 0.12,-0.64l-2,-3.46c-0.09,-0.16 -0.26,-0.25 -0.44,-0.25c-0.06,0 -0.12,0.01 -0.17,0.03l-2.49,1c-0.52,-0.4 -1.08,-0.73 -1.69,-0.98l-0.38,-2.65C14.46,2.18 14.25,2 14,2h-4c-0.25,0 -0.46,0.18 -0.49,0.42l-0.38,2.65c-0.61,0.25 -1.17,0.59 -1.69,0.98l-2.49,-1c-0.06,-0.02 -0.12,-0.03 -0.18,-0.03c-0.17,0 -0.34,0.09 -0.43,0.25l-2,3.46c-0.13,0.22 -0.07,0.49 0.12,0.64l2.11,1.65c-0.04,0.32 -0.07,0.65 -0.07,0.98c0,0.33 0.03,0.66 0.07,0.98l-2.11,1.65c-0.19,0.15 -0.24,0.42 -0.12,0.64l2,3.46c0.09,0.16 0.26,0.25 0.44,0.25c0.06,0 0.12,-0.01 0.17,-0.03l2.49,-1c0.52,0.4 1.08,0.73 1.69,0.98l0.38,2.65c0.03,0.24 0.24,0.42 0.49,0.42h4c0.25,0 0.46,-0.18 0.49,-0.42l0.38,-2.65c0.61,-0.25 1.17,-0.59 1.69,-0.98l2.49,1c0.06,0.02 0.12,0.03 0.18,0.03c0.17,0 0.34,-0.09 0.43,-0.25l2,-3.46c0.12,-0.22 0.07,-0.49 -0.12,-0.64L19.43,12.98zM12,15.5c-1.93,0 -3.5,-1.57 -3.5,-3.5s1.57,-3.5 3.5,-3.5s3.5,1.57 3.5,3.5S13.93,15.5 12,15.5z",
  ],
  speaker: [
    "M3,9v6h4l5,5L12,4L7,9L3,9zM16.5,12c0,-1.77 -1.02,-3.29 -2.5,-4.03v8.05c1.48,-0.73 2.5,-2.25 2.5,-4.02zM14,3.23v2.06c2.89,0.86 5,3.54 5,6.71s-2.11,5.85 -5,6.71v2.06c4.01,-0.91 7,-4.49 7,-8.77S18.01,4.14 14,3.23z",
  ],
  flame: [
    "M13.5,0.67s0.74,2.65 0.74,4.8c0,2.06 -1.35,3.73 -3.41,3.73 -2.07,0 -3.63,-1.67 -3.63,-3.73l0.03,-0.36C5.21,7.51 4,10.62 4,14c0,4.42 3.58,8 8,8s8,-3.58 8,-8C20,8.61 17.41,3.8 13.5,0.67zM11.71,19c-1.78,0 -3.22,-1.4 -3.22,-3.14 0,-1.62 1.05,-2.76 2.81,-3.12 1.77,-0.36 3.6,-1.21 4.62,-2.58 0.39,1.29 0.59,2.65 0.59,4.04 0,2.65 -2.15,4.8 -4.8,4.8z",
  ],
  wave: [
    "M7,18h2L9,6L7,6v12zM11,22h2L13,2h-2v20zM3,14h2v-4L3,10v4zM15,18h2L17,6h-2v12zM19,10v4h2v-4h-2z",
  ],
  antenna: [
    "M19.23,15.26l-2.54,-0.29c-0.59,-0.07 -1.18,0.14 -1.6,0.55l-1.81,1.81c-2.84,-1.45 -5.18,-3.79 -6.63,-6.62l1.82,-1.82c0.41,-0.41 0.62,-1 0.55,-1.59l-0.29,-2.52c-0.12,-0.97 -0.94,-1.7 -1.92,-1.7H5.03c-1.09,0 -2,0.91 -1.92,2 0.63,8.24 7.18,14.78 15.41,15.41 1.09,0.08 2,-0.83 2,-1.92v-1.74c0.01,-0.97 -0.72,-1.79 -1.69,-1.91z",
  ],
  mic: [
    "M12,14c1.66,0 2.99,-1.34 2.99,-3L15,5c0,-1.66 -1.34,-3 -3,-3S9,3.34 9,5v6c0,1.66 1.34,3 3,3zM17.3,11c0,3 -2.54,5.1 -5.3,5.1S6.7,14 6.7,11L5,11c0,3.41 2.72,6.23 6,6.72L11,21h2v-3.28c3.28,-0.48 6,-3.3 6,-6.72h-1.7z",
  ],
};
const local_adfca682 = "c_slot";
const local_ff1bceb0 = "c_trigger";
const local_5518bb08 = "c_reveal";
const local_d442578c = "c_expanded";
const local_984065e7 = "c_clip";
const local_2528f463 = "c_current";
const local_f7bfcf88_2 = "c_panel";
const local_82984f3d = "c_heading";
const local_cef2dff0 = "c_close";
const local_d7e95325_3 = "c_grid";
const local_f2ac596c = "c_option";
const local_3abd7bdb = "c_icon";
const local_ee7a6f6b_2 = "c_spinner";
const local_89171263 = {
  slot: local_adfca682,
  trigger: local_ff1bceb0,
  reveal: local_5518bb08,
  expanded: local_d442578c,
  clip: local_984065e7,
  current: local_2528f463,
  panel: local_f7bfcf88_2,
  heading: local_82984f3d,
  close: local_cef2dff0,
  grid: local_d7e95325_3,
  option: local_f2ac596c,
  icon: local_3abd7bdb,
  spinner: local_ee7a6f6b_2,
};
const local_a1e12a9e_7 = new Set();
imported_76(() => {
  for (const local of [...local_a1e12a9e_7]) {
    local();
  }
});
function fn_f647dbde({ icon: arg }) {
  const local = local_d0796724[arg] ?? local_d0796724.none;
  return imported_2("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
    children: local.map((arg, arg_2) =>
      imported_2(
        "path",
        {
          d: arg,
        },
        arg_2,
      ),
    ),
  });
}
function fn_cad957f7({ selected: arg, processing: arg_2, onSelect: arg_3 }) {
  const [local, local_2] = imported_3("closed");
  const local_3 = imported_4("closed");
  const local_4 = imported_4(null);
  const local_5 = imported_4(null);
  const local_6 = local === "opening" || local === "open";
  const local_7 = local === "closing";
  const local_8 = imported_108();
  const local_9 = imported_4(null);
  const local_10 =
    local_66506ec7.find((arg) => arg.id === arg) ?? local_66506ec7[0];
  const local_11 = (arg) => {
    local_3.current = arg;
    local_2(arg);
  };
  const local_12 = () => {
    if (local_4.current !== null) {
      cancelAnimationFrame(local_4.current);
    }
    if (local_5.current !== null) {
      local_a3c1aa31.clearTimeout(local_5.current);
    }
    local_4.current = null;
    local_5.current = null;
  };
  const local_13 = () =>
    local_a3c1aa31.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const local_14 = () => {
    local_12();
    if (local_13() || local_3.current === "closing") {
      local_11("open");
      return;
    }
    local_11("opening");
    local_4.current = requestAnimationFrame(() => {
      local_4.current = requestAnimationFrame(() => {
        local_4.current = null;
        if (local_3.current === "opening") {
          local_11("open");
        }
      });
    });
  };
  const local_15 = () => {
    local_12();
    local_9.current?.focus();
    if (local_13()) {
      local_11("closed");
      return;
    }
    local_11("closing");
    local_5.current = local_a3c1aa31.setTimeout(() => {
      local_5.current = null;
      if (local_3.current === "closing") {
        local_11("closed");
      }
    }, 180);
  };
  imported_7(() => {
    const local = () => {
      local_12();
      local_11("closed");
    };
    const local_2 = local_a3c1aa31.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const local_3 = () => {
      if (local_2.matches) {
        local_12();
        local_11(
          local_3.current === "opening" || local_3.current === "open"
            ? "open"
            : "closed",
        );
      }
    };
    local_a1e12a9e_7.add(local);
    local_2.addEventListener("change", local_3);
    return () => {
      local_a1e12a9e_7.delete(local);
      local_2.removeEventListener("change", local_3);
      local_12();
    };
  }, []);
  return imported_2("div", {
    className: local_89171263.slot,
    onKeyDown: (arg) => {
      if (local_6 && arg.key === "Escape") {
        arg.preventDefault();
        arg.stopPropagation();
        local_15();
      }
    },
    children: [
      imported_2("button", {
        ref: local_9,
        type: "button",
        className: local_89171263.trigger,
        "aria-label": "Изменить голос",
        "aria-describedby": `${local_8}-current`,
        "aria-expanded": local_6,
        "aria-controls": local_8,
        onClick: () => {
          if (local_3.current === "opening" || local_3.current === "open") {
            return local_15();
          }
          return local_14();
        },
        children: [
          imported_2("span", {
            children: "Изменить голос",
          }),
          imported_2("span", {
            id: `${local_8}-current`,
            className: local_89171263.current,
            children: arg === "none" ? "Без эффекта" : local_10.label,
          }),
          imported_2("span", {
            className: local_89171263.icon,
            "aria-hidden": "true",
            children: arg_2
              ? imported_2("span", {
                  className: local_89171263.spinner,
                })
              : imported_2(imported_153, {
                  size: 16,
                }),
          }),
        ],
      }),
      local !== "closed" &&
        imported_2("div", {
          className: `${local_89171263.reveal} ${local === "open" ? local_89171263.expanded : ""}`,
          "data-effect-panel-state": local,
          inert: local_7,
          "aria-hidden": local_7 || undefined,
          children: imported_2("div", {
            className: local_89171263.clip,
            children: imported_2("div", {
              id: local_8,
              className: local_89171263.panel,
              role: "group",
              "aria-label": "Эффекты голоса",
              children: [
                imported_2("div", {
                  className: local_89171263.heading,
                  children: [
                    imported_2("span", {
                      children: "Эффекты голоса",
                    }),
                    imported_2("button", {
                      type: "button",
                      className: local_89171263.close,
                      "aria-label": "Закрыть эффекты голоса",
                      disabled: local_7,
                      onClick: local_15,
                      children: imported_2(imported_8, {
                        size: 16,
                      }),
                    }),
                  ],
                }),
                imported_2("div", {
                  className: local_89171263.grid,
                  children: local_66506ec7.map((arg) =>
                    imported_2(
                      "button",
                      {
                        type: "button",
                        className: local_89171263.option,
                        "aria-label": arg.label,
                        "aria-pressed": arg === arg.id,
                        "aria-busy": arg === arg.id && arg_2,
                        disabled: local_7,
                        onClick: () => {
                          if (!(
                            local_3.current === "closing" ||
                            local_3.current === "closed"
                          )) {
                            local_15();
                            arg_3(arg.id);
                          }
                        },
                        children: [
                          imported_2("span", {
                            className: local_89171263.icon,
                            "aria-hidden": "true",
                            children:
                              arg === arg.id && arg_2
                                ? imported_2("span", {
                                    className: local_89171263.spinner,
                                  })
                                : imported_2(fn_f647dbde, {
                                    icon: arg.icon,
                                  }),
                          }),
                          imported_2("span", {
                            children: arg.label,
                          }),
                        ],
                      },
                      arg.id,
                    ),
                  ),
                }),
              ],
            }),
          }),
        }),
    ],
  });
}
class clazz_01c6805f {
  generation = 0;
  disposed = false;
  consumed = false;
  state;
  original;
  options;
  constructor(arg, arg_2) {
    this.original = arg;
    this.options = arg_2;
    this.state = this.originalState();
  }
  originalState(arg = null) {
    return {
      selected: "none",
      processing: false,
      result: {
        ...this.original,
        previewBlob: this.original.blob,
      },
      error: arg,
    };
  }
  getState() {
    return this.state;
  }
  current() {
    return !this.disposed && !this.consumed && this.options.isCurrent();
  }
  publish(arg) {
    if (this.current()) {
      this.state = arg;
      this.options.onChange(arg);
    }
  }
  async select(arg) {
    if (!this.current()) {
      return false;
    }
    if (this.state.selected === arg && !this.state.error) {
      return true;
    }
    const local = ++this.generation;
    this.options.processor.cancel();
    if (arg === "none") {
      this.publish(this.originalState());
      return true;
    }
    this.publish({
      selected: arg,
      processing: true,
      result: null,
      error: null,
    });
    try {
      const local = await this.options.processor.process(this.original, arg);
      if (!this.current() || local !== this.generation) {
        return false;
      }
      return (
        this.publish({
          selected: arg,
          processing: false,
          result: local,
          error: null,
        }),
        true
      );
    } catch (error) {
      if (!(!this.current() || local !== this.generation)) {
        this.publish(
          this.originalState(
            error instanceof Error
              ? error.message
              : "Не удалось обработать запись",
          ),
        );
      }
      return false;
    }
  }
  consumeForSend() {
    if (!this.current() || this.state.processing || !this.state.result) {
      return null;
    }
    return ((this.consumed = true), this.state.result);
  }
  dispose() {
    if (!this.disposed) {
      this.disposed = true;
      this.generation++;
      this.options.processor.dispose();
    }
  }
}
const local_4cc8ec46_2 = 512 * 1024 * 1024;
const local_4cc8ec46_3 = 64 * 1024 * 1024;
function fn_4fe8c208(arg) {
  return (
    Number.isSafeInteger(arg) &&
    arg > 0 &&
    local_4cc8ec46_3 + arg * 32 <= local_4cc8ec46_2
  );
}
function fn_407ac026(arg) {
  return (
    Number.isSafeInteger(arg) &&
    arg > 0 &&
    arg <= Math.floor((local_4cc8ec46_2 - local_4cc8ec46_3) / 32) + 48000 * 3
  );
}
const local_bffae05c = () => new DOMException("Запись закрыта", "AbortError");
const local_fd16e4a6 = () =>
  new Error(
    "Эффекты недоступны для такой длинной записи; исходная запись сохранена",
  );
const local_f06debfc_21 = 180000;
class clazz_9e1f87db {
  generation = 0;
  disposed = false;
  worker = null;
  deadline = null;
  rejectDeadline = null;
  rejectJob = null;
  context = null;
  decoded = null;
  decoding = null;
  async decode(arg) {
    const local = this.generation;
    if (this.decoded?.source === arg.blob) {
      return this.decoded;
    }
    if (this.decoding) {
      await this.decoding.catch(() => {});
      if (this.disposed || local !== this.generation) {
        throw local_bffae05c();
      }
      return this.decode(arg);
    }
    const local_2 = (async () => {
      const local = await arg.blob.arrayBuffer();
      if (this.disposed || local !== this.generation) {
        throw local_bffae05c();
      }
      const local_2 =
        local_a3c1aa31.AudioContext ?? local_a3c1aa31.webkitAudioContext;
      if (!local_2) {
        throw new Error("Браузер не поддерживает обработку записи");
      }
      const local_3 = new local_2({
        sampleRate: 48000,
      });
      this.context = local_3;
      try {
        const local = await local_3.decodeAudioData(local);
        if (this.disposed || local !== this.generation) {
          throw local_bffae05c();
        }
        if (
          local.sampleRate !== 48000 ||
          local.numberOfChannels > 2 ||
          local.numberOfChannels < 1
        ) {
          throw new Error("Неподдерживаемый формат записи");
        }
        if (!fn_4fe8c208(local.length)) {
          throw local_fd16e4a6();
        }
        const local_2 = Array.from(
          {
            length: local.numberOfChannels,
          },
          (arg, arg_2) => local.getChannelData(arg_2),
        );
        const local_3 = {
          source: arg.blob,
          channels: local_2,
          sampleRate: local.sampleRate,
        };
        this.decoded = local_3;
        return local_3;
      } finally {
        if (this.context === local_3) {
          this.context = null;
        }
        if (local_3.state !== "closed") {
          await local_3.close().catch(() => {});
        }
      }
    })().finally(() => {
      if (this.decoding === local_2) {
        this.decoding = null;
      }
    });
    this.decoding = local_2;
    return local_2;
  }
  async process(arg, arg_2) {
    const local = this.generation;
    const local_2 = new Promise((arg, arg_2) => {
      this.rejectDeadline = arg_2;
      this.deadline = setTimeout(() => {
        if (local === this.generation) {
          this.cancel(
            new Error(
              "Обработка заняла слишком много времени; исходная запись сохранена",
            ),
          );
        }
      }, local_f06debfc_21);
    });
    try {
      return await Promise.race([this.perform(arg, arg_2, local), local_2]);
    } finally {
      if (local === this.generation) {
        if (this.deadline !== null) {
          clearTimeout(this.deadline);
        }
        this.deadline = null;
        this.rejectDeadline = null;
      }
    }
  }
  async perform(arg, arg_2, arg_3) {
    if (this.disposed) {
      throw local_bffae05c();
    }
    if (!fn_4fe8c208(Math.ceil(arg.durationSec * 48000))) {
      throw local_fd16e4a6();
    }
    if (!new Audio().canPlayType("audio/ogg;codecs=opus")) {
      throw new Error(
        "Этот браузер не поддерживает эффекты голоса. Можно отправить без эффекта.",
      );
    }
    if (typeof Worker === "undefined") {
      throw new Error("Браузер не поддерживает обработку записи");
    }
    const local = await this.decode(arg);
    if (this.disposed || arg_3 !== this.generation) {
      throw local_bffae05c();
    }
    const local_2 = local.channels.map((arg) => arg.slice().buffer);
    const local_3 = new Worker(new URL("./worker.js", import.meta.url), {
      type: "module",
      name: "voice-effects",
    });
    this.worker = local_3;
    try {
      return await new Promise((arg, arg_2) => {
        this.rejectJob = arg_2;
        local_3.onmessage = (arg) => {
          if (this.disposed || arg_3 !== this.generation) {
            arg_2(local_bffae05c());
            return;
          }
          const local = arg.data;
          if (local.id !== arg_3) {
            return;
          }
          if ("error" in local) {
            arg_2(new Error(local.error));
            return;
          }
          if (
            !(local.ogg instanceof ArrayBuffer) ||
            !(local.wav instanceof ArrayBuffer) ||
            !(local.waveform instanceof ArrayBuffer) ||
            local.waveform.byteLength !== 100 ||
            !fn_407ac026(local.sampleCount)
          ) {
            arg_2(new Error("Не удалось подготовить запись"));
            return;
          }
          const local_2 = new Uint8Array(local.waveform);
          arg({
            blob: new Blob([local.ogg], {
              type: "audio/ogg",
            }),
            previewBlob: new Blob([local.wav], {
              type: "audio/wav",
            }),
            mime: "audio/ogg",
            durationSec: local.sampleCount / 48000,
            waveformSamples: local_2,
            waveformLevels: imported_109(local_2),
          });
        };
        local_3.onerror = () =>
          arg_2(
            new Error(
              "Не удалось обработать запись. Попробуйте другой эффект.",
            ),
          );
        local_3.onmessageerror = () =>
          arg_2(new Error("Не удалось подготовить запись"));
        const local = {
          id: arg_3,
          effect: arg_2,
          channels: local_2,
          sampleRate: local.sampleRate,
        };
        local_3.postMessage(local, local_2);
      });
    } finally {
      local_3.terminate();
      if (this.worker === local_3) {
        this.worker = null;
        this.rejectJob = null;
      }
    }
  }
  cancel(arg = local_bffae05c()) {
    this.generation++;
    if (this.deadline !== null) {
      clearTimeout(this.deadline);
    }
    this.deadline = null;
    this.rejectDeadline?.(arg);
    this.rejectDeadline = null;
    if (this.context && this.context.state !== "closed") {
      this.context.close().catch(() => {});
    }
    this.worker?.terminate();
    this.worker = null;
    this.rejectJob?.(arg);
    this.rejectJob = null;
  }
  dispose() {
    if (!this.disposed) {
      this.disposed = true;
      this.cancel();
      this.decoded = null;
      this.context?.close().catch(() => {});
      this.context = null;
    }
  }
}
function fn_b4c7df35(arg) {
  const local = arg?.name ?? "";
  const local_2 = arg?.message ?? "";
  if (
    local === "NotAllowedError" ||
    local === "SecurityError" ||
    /permission|denied/i.test(local_2)
  ) {
    return "Доступ к микрофону запрещён. Разрешите его в настройках браузера";
  }
  if (
    local === "NotFoundError" ||
    local === "DevicesNotFoundError" ||
    /device.*not found/i.test(local_2)
  ) {
    return "Микрофон не найден. Подключите его и попробуйте снова";
  }
  if (
    local === "NotReadableError" ||
    local === "TrackStartError" ||
    /could not start audio source/i.test(local_2)
  ) {
    return "Не удалось включить микрофон. Проверьте, не занят ли он другой программой";
  }
  if (local === "NotSupportedError" || /not supported/i.test(local_2)) {
    return "Этот браузер не поддерживает запись голоса";
  }
  return "Не удалось записать голосовое сообщение. Проверьте микрофон и попробуйте снова";
}
const local_d8ef57a0 = "c_inputBar";
const local_350264f7 = "c_textInputBar";
const local_3a9e515e_2 = "c_iconButton";
const local_939a3c3f = "c_voiceInputBar";
const local_6c5e7666 = "c_textareaWrap";
const local_b99c3005 = "c_attachPreviewRow";
const local_7f3c5af2 = "c_lengthHint";
const local_603234cf = "c_replyHeader";
const local_216e997b = "c_textareaShell";
const local_6b477643 = "c_subscriptionGate";
const local_bea21b7d = "c_replyClosing";
const local_6af83f51 = "c_voiceReply";
const local_24e918e6 = "c_replyAccent";
const local_825a7418 = "c_replyText";
const local_6baaba0c = "c_replyAuthor";
const local_8ebdb79e = "c_replyPreview";
const local_1c223043 = "c_replyClose";
const local_ea607732 = "c_textarea";
const local_7a94d806 = "c_textareaWithEmoji";
const local_8e8bd2b9 = "c_textareaWithCounter";
const local_bca53467 = "c_emojiControl";
const local_93b33afa = "c_emojiButton";
const local_318b13f5 = "c_characterCount";
const local_c320caba = "c_characterCountWarning";
const local_a430f3b3 = "c_sendButton";
const local_2aae7ddd = "c_sendAsFiles";
const local_8685aaf7 = "c_attachChip";
const local_ef0498c4 = "c_attachThumb";
const local_f047524f = "c_attachFile";
const local_21cbd64f = "c_attachDocument";
const local_111c633c = "c_attachFileBody";
const local_0ee20671 = "c_attachFileIcon";
const local_f94c8315 = "c_attachFileSize";
const local_8dc22d71 = "c_attachFileStem";
const local_6d67a94b = "c_attachFileName";
const local_17162824 = "c_recordingArea";
const local_4f845dc7 = "c_recordingDot";
const local_b800b340 = "c_recordingTimer";
const local_a660a84e = "c_liveWaveform";
const local_7aac6ab4 = "c_liveBar";
const local_14f90355 = "c_recordStopButton";
const local_8d43a32d = "c_recordedPreview";
const local_b15a1120 = "c_previewPlayBtn";
const local_b53d2c44 = "c_previewWaveform";
const local_890d4105 = "c_previewBars";
const local_56d1f730 = "c_previewBarsFill";
const local_c826df1e = "c_previewBar";
const local_a1d9f1ff = "c_previewBarActive";
const local_ebff9a51 = "c_previewDuration";
const local_9395844f = "c_attachRemove";
const local_cf7a44e0 = "c_voiceWorkspace";
const local_4194a4e5 = "c_effectStatus";
const local_a88796a3 = {
  inputBar: local_d8ef57a0,
  textInputBar: local_350264f7,
  iconButton: local_3a9e515e_2,
  voiceInputBar: local_939a3c3f,
  textareaWrap: local_6c5e7666,
  attachPreviewRow: local_b99c3005,
  lengthHint: local_7f3c5af2,
  replyHeader: local_603234cf,
  textareaShell: local_216e997b,
  subscriptionGate: local_6b477643,
  replyClosing: local_bea21b7d,
  voiceReply: local_6af83f51,
  replyAccent: local_24e918e6,
  replyText: local_825a7418,
  replyAuthor: local_6baaba0c,
  replyPreview: local_8ebdb79e,
  replyClose: local_1c223043,
  textarea: local_ea607732,
  textareaWithEmoji: local_7a94d806,
  textareaWithCounter: local_8e8bd2b9,
  emojiControl: local_bca53467,
  emojiButton: local_93b33afa,
  characterCount: local_318b13f5,
  characterCountWarning: local_c320caba,
  sendButton: local_a430f3b3,
  sendAsFiles: local_2aae7ddd,
  attachChip: local_8685aaf7,
  attachThumb: local_ef0498c4,
  attachFile: local_f047524f,
  attachDocument: local_21cbd64f,
  attachFileBody: local_111c633c,
  attachFileIcon: local_0ee20671,
  attachFileSize: local_f94c8315,
  attachFileStem: local_8dc22d71,
  attachFileName: local_6d67a94b,
  recordingArea: local_17162824,
  recordingDot: local_4f845dc7,
  recordingTimer: local_b800b340,
  liveWaveform: local_a660a84e,
  liveBar: local_7aac6ab4,
  recordStopButton: local_14f90355,
  recordedPreview: local_8d43a32d,
  previewPlayBtn: local_b15a1120,
  previewWaveform: local_b53d2c44,
  previewBars: local_890d4105,
  previewBarsFill: local_56d1f730,
  previewBar: local_c826df1e,
  previewBarActive: local_a1d9f1ff,
  previewDuration: local_ebff9a51,
  attachRemove: local_9395844f,
  voiceWorkspace: local_cf7a44e0,
  effectStatus: local_4194a4e5,
};
const local_a1e12a9e_8 = new Set();
imported_76(() => {
  for (const local of [...local_a1e12a9e_8]) {
    local();
  }
});
const local_f06debfc_22 = 1;
const local_f06debfc_23 = 3;
const local_f06debfc_24 = 3;
const local_a67967d6 = ({ size: arg = 20 }) =>
  imported_2("svg", {
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    children: imported_2("path", {
      d: "M3 20L21 12L3 4V10L15 12L3 14V20Z",
      fill: "currentColor",
    }),
  });
const local_0be33e42 = ({
  stopRequested: arg = false,
  onSendVoice: arg_2,
  onTyping: arg_3,
  onActive: arg_4,
  onExit: arg_5,
}) => {
  const [local] = imported_3(imported_18);
  const local_2 = imported_4(true);
  const local_3 = imported_4(null);
  const local_4 = imported_4(null);
  const [local_5, local_6] = imported_3(0);
  const local_7 = imported_4(null);
  const [local_8, local_9] = imported_3(null);
  const [local_10, local_11] = imported_3("starting");
  const [local_12, local_13] = imported_3([]);
  const [local_14, local_15] = imported_3(0);
  const [local_16, local_17] = imported_3(null);
  const [local_18, local_19] = imported_3(null);
  const [local_20, local_21] = imported_3(false);
  const [local_22, local_23] = imported_3(0);
  const local_24 = imported_4(null);
  const local_25 = imported_4(false);
  const local_26 = imported_4(null);
  const local_27 = () => local_2.current && imported_17(local);
  const local_28 = (arg) => {
    local_26.current?.pause();
    local_21(false);
    local_23(0);
    if (local_4.current) {
      URL.revokeObjectURL(local_4.current);
    }
    const local = arg ? URL.createObjectURL(arg) : null;
    local_4.current = local;
    local_19(local);
  };
  imported_7(() => {
    if (!imported_17(local)) {
      local_2.current = false;
      return;
    }
    local_2.current = true;
    const local = new imported_110();
    local_24.current = local;
    local.setListener({
      onState: (arg, arg_2) => {
        if (!local_27()) {
          if (arg === "recording" || arg === "requesting") {
            local.cancel();
          }
          return;
        }
        if (arg === "recording") {
          local_11("recording");
          arg_4();
        }
        if (arg === "error") {
          imported_26.error(fn_b4c7df35(arg_2));
          arg_5();
        }
      },
      onLevels: local_13,
      onTime: local_15,
    });
    const local_2 = () => {
      if (local_2.current) {
        local_2.current = false;
        local.cancel();
        local_3.current?.dispose();
        local_3.current = null;
        if (local_7.current !== null) {
          local_a3c1aa31.clearInterval(local_7.current);
        }
        local_7.current = null;
        local_26.current?.pause();
        local_26.current?.removeAttribute("src");
        local_26.current?.load();
        local_26.current = null;
        if (local_4.current) {
          URL.revokeObjectURL(local_4.current);
        }
        local_4.current = null;
        local_24.current = null;
      }
    };
    local_a1e12a9e_8.add(local_2);
    imported_111();
    local.start();
    return () => {
      local_a1e12a9e_8.delete(local_2);
      local_2();
    };
  }, []);
  imported_7(() => {
    if (!local_8?.processing) {
      return;
    }
    local_6(0);
    const local = Date.now();
    const local_2 = local_a3c1aa31.setInterval(() => {
      if (local_27()) {
        local_6(Math.floor((Date.now() - local) / 1000));
      }
    }, 1000);
    local_7.current = local_2;
    return () => {
      local_a3c1aa31.clearInterval(local_2);
      if (local_7.current === local_2) {
        local_7.current = null;
      }
    };
  }, [local_8?.processing, local_8?.selected]);
  imported_7(() => {
    if (local_10 !== "recording" || !local_2.current || !imported_17(local)) {
      return;
    }
    arg_3?.("record_voice");
    const local = local_a3c1aa31.setInterval(() => {
      local_2.current && imported_17(local) && arg_3?.("record_voice");
    }, 4100);
    return () => local_a3c1aa31.clearInterval(local);
  }, [local_10, arg_3, local]);
  const local_29 = imported_4(null);
  const [local_30, local_31] = imported_3(40);
  imported_7(() => {
    if (local_10 !== "recording") {
      return;
    }
    const local = local_29.current;
    if (!local) {
      return;
    }
    const local_2 = () => {
      const local = local.clientWidth;
      if (local > 0) {
        local_31(fn_2ffbf007(local, local_f06debfc_23, local_f06debfc_24, 40));
      }
    };
    local_2();
    const local_3 = new ResizeObserver(local_2);
    local_3.observe(local);
    return () => local_3.disconnect();
  }, [local_10]);
  const local_32 = imported_4(null);
  const [local_33, local_34] = imported_3(40);
  imported_7(() => {
    if (local_10 !== "recorded") {
      return;
    }
    const local = local_32.current;
    if (!local) {
      return;
    }
    const local_2 = () => {
      const local = local.clientWidth;
      if (local > 0) {
        local_34(fn_2ffbf007(local, local_f06debfc_23, local_f06debfc_24, 40));
      }
    };
    local_2();
    const local_3 = new ResizeObserver(local_2);
    local_3.observe(local);
    return () => local_3.disconnect();
  }, [local_10]);
  imported_7(() => {
    const local = local_26.current;
    if (!local || !local_18) {
      return;
    }
    const local_2 = () => {
      imported_111();
      local_21(true);
    };
    const local_3 = () => local_21(false);
    const local_4 = () => {
      local_21(false);
      local_23(0);
    };
    const local_5 = () => {
      const local = local.duration;
      if (isFinite(local) && local > 0) {
        local_23(local.currentTime / local);
      }
    };
    local.addEventListener("play", local_2);
    local.addEventListener("pause", local_3);
    local.addEventListener("ended", local_4);
    local.addEventListener("timeupdate", local_5);
    return () => {
      local.removeEventListener("play", local_2);
      local.removeEventListener("pause", local_3);
      local.removeEventListener("ended", local_4);
      local.removeEventListener("timeupdate", local_5);
    };
  }, [local_18]);
  const local_35 = async () => {
    if (!local_27() || local_25.current) {
      return;
    }
    local_25.current = true;
    const local = await local_24.current?.stop();
    if (!local_27()) {
      return;
    }
    if (!local) {
      arg_5();
      return;
    }
    if (local.durationSec < local_f06debfc_22) {
      imported_26.error(
        "Запись слишком короткая. Запишите хотя бы одну секунду",
      );
      arg_5();
      return;
    }
    const local_2 = new clazz_01c6805f(local, {
      processor: new clazz_9e1f87db(),
      isCurrent: local_27,
      onChange: (arg) => {
        local_9(arg);
        local_28(arg.result?.previewBlob ?? null);
      },
    });
    local_3.current = local_2;
    local_9(local_2.getState());
    local_28(local.blob);
    local_17(local);
    local_11("recorded");
  };
  const local_36 = () => {
    local_3.current?.dispose();
    local_24.current?.cancel();
    arg_5();
  };
  imported_7(() => {
    arg &&
      (local_10 === "starting"
        ? (local_24.current?.cancel(), arg_5())
        : local_10 === "recording" && local_35());
  }, [arg, local_10]);
  const local_37 = () => {
    local_3.current?.dispose();
    local_28(null);
    arg_5();
  };
  const local_38 = () => {
    if (!local_27()) {
      return;
    }
    if (!local_16 || !arg_2) {
      local_37();
      return;
    }
    const local = local_3.current?.consumeForSend();
    if (!local) {
      return;
    }
    const local_2 = imported_112(local.waveformSamples);
    arg_2(local.blob, local.durationSec, local_2);
    local_37();
  };
  const local_39 = () => {
    if (!local_27() || local_8?.processing) {
      return;
    }
    const local = local_26.current;
    local && (local.paused ? local.play().catch(() => {}) : local.pause());
  };
  const local_40 = (arg) => {
    local_27() && local_3.current?.select(arg);
  };
  const local_41 = local_8?.result ?? local_16;
  const local_42 = (arg) => {
    if (!local_27() || local_8?.processing || !local_41) {
      return;
    }
    const local = local_26.current;
    if (!local) {
      return;
    }
    const local_2 = Math.max(0, Math.min(1, arg));
    try {
      local.currentTime = local_2 * local_41.durationSec;
      local_23(local_2);
    } catch {}
  };
  if (local_10 === "recording") {
    const local = local_12.slice(-local_30);
    const local_2 =
      local.length < local_30
        ? [...new Array(local_30 - local.length).fill(0), ...local]
        : local;
    return imported_2("div", {
      className: `${local_a88796a3.inputBar} ${local_a88796a3.voiceInputBar}`,
      children: [
        imported_2("button", {
          type: "button",
          className: local_a88796a3.iconButton,
          onClick: local_36,
          "aria-label": "Отменить запись",
          children: imported_2(imported_8, {
            size: 20,
          }),
        }),
        imported_2("div", {
          className: local_a88796a3.recordingArea,
          children: [
            imported_2("span", {
              className: local_a88796a3.recordingDot,
              "aria-hidden": "true",
            }),
            imported_2("span", {
              className: local_a88796a3.recordingTimer,
              children: imported_78(local_14),
            }),
            imported_2("div", {
              ref: local_29,
              className: local_a88796a3.liveWaveform,
              "aria-hidden": "true",
              children: local_2.map((arg, arg_2) =>
                imported_2(
                  "span",
                  {
                    className: local_a88796a3.liveBar,
                    style: {
                      height: `${Math.max(8, arg * 100)}%`,
                    },
                  },
                  arg_2,
                ),
              ),
            }),
          ],
        }),
        imported_2("button", {
          type: "button",
          className: `${local_a88796a3.iconButton} ${local_a88796a3.recordStopButton}`,
          onClick: local_35,
          "aria-label": "Остановить запись",
          children: imported_2(imported_154, {
            size: 20,
          }),
        }),
      ],
    });
  }
  if (local_10 === "recorded" && local_41) {
    const local = fn_2f750cc9(local_41.waveformLevels, local_33);
    return imported_2("div", {
      className: local_a88796a3.voiceWorkspace,
      "data-voice-preview": true,
      children: [
        imported_2(fn_cad957f7, {
          selected: local_8?.selected ?? "none",
          processing: local_8?.processing ?? false,
          onSelect: local_40,
        }),
        local_8?.processing
          ? imported_2("p", {
              className: local_a88796a3.effectStatus,
              role: "status",
              children: [
                "Подготовка записи… ",
                imported_2("span", {
                  "aria-live": "off",
                  children: [local_5, " с"],
                }),
              ],
            })
          : local_8?.error
            ? imported_2("p", {
                className: local_a88796a3.effectStatus,
                role: "status",
                children:
                  local_8.error.includes("исходная запись сохранена") ||
                  local_8.error.includes("не поддерживает")
                    ? local_8.error
                    : "Не удалось применить эффект. Выбран режим «Нет».",
              })
            : null,
        imported_2("div", {
          className: `${local_a88796a3.inputBar} ${local_a88796a3.voiceInputBar}`,
          children: [
            imported_2("button", {
              type: "button",
              className: local_a88796a3.iconButton,
              onClick: local_37,
              "aria-label": "Удалить запись",
              children: imported_2(imported_13, {
                size: 20,
              }),
            }),
            imported_2("div", {
              className: local_a88796a3.recordedPreview,
              children: [
                imported_2("button", {
                  type: "button",
                  className: local_a88796a3.previewPlayBtn,
                  onClick: local_39,
                  disabled: local_8?.processing,
                  "aria-label": local_20 ? "Пауза" : "Воспроизвести",
                  children: local_20
                    ? imported_2(imported_70, {})
                    : imported_2(imported_66, {}),
                }),
                imported_2("div", {
                  ref: local_32,
                  className: local_a88796a3.previewWaveform,
                  role: "slider",
                  tabIndex: local_8?.processing ? -1 : 0,
                  "aria-label": "Перемотать запись",
                  "aria-valuemin": 0,
                  "aria-valuemax": 100,
                  "aria-valuenow": Math.round(local_22 * 100),
                  "aria-disabled": local_8?.processing || undefined,
                  onPointerDown: (arg) => {
                    const local = arg.currentTarget.getBoundingClientRect();
                    local_42((arg.clientX - local.left) / local.width);
                  },
                  onKeyDown: (arg) => {
                    const local =
                      arg.key === "Home"
                        ? 0
                        : arg.key === "End"
                          ? 1
                          : arg.key === "ArrowRight"
                            ? local_22 + 0.05
                            : arg.key === "ArrowLeft"
                              ? local_22 - 0.05
                              : null;
                    if (local !== null) {
                      arg.preventDefault();
                      local_42(local);
                    }
                  },
                  children: imported_2(fn_59f791ee, {
                    bars: local,
                    progress: local_22,
                    classes: {
                      layer: local_a88796a3.previewBars,
                      fill: local_a88796a3.previewBarsFill,
                      bar: local_a88796a3.previewBar,
                      barActive: local_a88796a3.previewBarActive,
                    },
                  }),
                }),
                imported_2("span", {
                  className: local_a88796a3.previewDuration,
                  children: imported_78(
                    local_20 || local_22 > 0
                      ? local_41.durationSec * local_22
                      : local_41.durationSec,
                  ),
                }),
              ],
            }),
            local_18 &&
              imported_2("audio", {
                ref: local_26,
                src: local_18,
                preload: "metadata",
              }),
            imported_2("button", {
              type: "button",
              className: `${local_a88796a3.iconButton} ${local_a88796a3.sendButton}`,
              onClick: local_38,
              disabled: local_8?.processing,
              "aria-busy": local_8?.processing,
              "aria-label": "Отправить",
              children: imported_2(local_a67967d6, {
                size: 20,
              }),
            }),
          ],
        }),
      ],
    });
  }
  return null;
};
const local_f06debfc_25 = 240;
const local_f06debfc_26 = 4096;
const local_f06debfc_27 = 256;
imported_76(() => {
  local_a1e12a9e_2.clear();
});
function fn_c9ed26e7(arg) {
  if (typeof arg.cloneNode !== "function") {
    arg.style.height = `${Math.min(arg.scrollHeight, local_f06debfc_25)}px`;
    return;
  }
  const local = arg.cloneNode(false);
  const local_2 = getComputedStyle(arg);
  local.removeAttribute("id");
  local.removeAttribute("name");
  local.tabIndex = -1;
  local.setAttribute("aria-hidden", "true");
  local.value = arg.value;
  local.style.cssText =
    "position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;height:auto;min-height:0;max-height:none;transition:none;";
  for (const local of [
    "font",
    "line-height",
    "letter-spacing",
    "padding",
    "border",
    "box-sizing",
    "white-space",
    "word-break",
    "overflow-wrap",
    "scrollbar-gutter",
  ]) {
    local.style.setProperty(local, local_2.getPropertyValue(local));
  }
  local.style.width = `${arg.getBoundingClientRect().width}px`;
  (arg.parentElement ?? document.body).append(local);
  try {
    arg.style.height = `${Math.min(local.scrollHeight, local_f06debfc_25)}px`;
  } finally {
    local.remove();
  }
}
function fn_18e40586(arg, arg_2, arg_3) {
  return imported_2("div", {
    className: `${local_a88796a3.replyHeader} ${arg_2 ? local_a88796a3.replyClosing : ""}`,
    inert: arg_2 || undefined,
    children: [
      imported_2("div", {
        className: local_a88796a3.replyAccent,
      }),
      arg.chatId &&
        imported_2(
          fn_e7ec653c,
          {
            chatId: arg.chatId,
            attachment: arg.attachment,
          },
          arg.chatId + arg.text,
        ),
      imported_2("div", {
        className: local_a88796a3.replyText,
        children: [
          imported_2("span", {
            className: local_a88796a3.replyAuthor,
            children: ["В ответ ", arg.author],
          }),
          imported_2("span", {
            className: local_a88796a3.replyPreview,
            children: arg.text,
          }),
        ],
      }),
      imported_2("button", {
        type: "button",
        className: local_a88796a3.replyClose,
        onClick: arg_3,
        "aria-label": "Отменить ответ",
        children: imported_2(imported_8, {
          size: 16,
        }),
      }),
    ],
  });
}
const local_f06debfc_28 = 10;
const local_c7bfd76f = ({
  emojiOwnerId: arg,
  promotedDraftKey: arg_2,
  draftKey: arg_3,
  onSend: arg_4,
  onSendVoice: arg_5,
  onTyping: arg_6,
  reply: arg_7,
  onCancelReply: arg_8,
  editing: arg_9,
  onCancelEdit: arg_10,
  onEditLast: arg_11,
  textareaRef: arg_12,
  addFilesRef: arg_13,
  subscriptionRequired: arg_14 = false,
  onSubscriptionRequired: arg_15,
}) => {
  const local = local_631681fc.useStickersEnabled();
  const [local_2, local_3] = imported_3("");
  const local_4 = imported_4(arg_7);
  const [local_5, local_6] = imported_3(false);
  if (arg_7) {
    local_4.current = arg_7;
  }
  imported_10(() => {
    if (arg_7) {
      local_6(false);
      return;
    }
    if (!local_4.current) {
      return;
    }
    local_6(true);
    const local = setTimeout(() => {
      local_4.current = null;
      local_6(false);
    }, 220);
    return () => clearTimeout(local);
  }, [arg_7]);
  const local_7 = arg_7 ?? (local_5 ? local_4.current : null);
  const local_8 = imported_108();
  const [local_9, local_10] = imported_3([]);
  const [local_11, local_12] = imported_3(false);
  imported_7(() => {
    if (!local_9.length) {
      local_12(false);
    }
  }, [local_9.length]);
  const [local_13, local_14] = imported_3(false);
  const local_15 = imported_4(null);
  imported_10(() => {
    local_15.current = null;
    local_14(false);
  }, [arg_3, arg_9?.id]);
  const local_16 = fn_85a1402a(local_9);
  imported_7(() => {
    for (const local of local_9) {
      imported_113(local);
    }
  }, [local_9]);
  const local_17 = imported_4(null);
  imported_10(() => {
    if (local_17.current) {
      fn_c9ed26e7(local_17.current);
    }
  }, [local_2, arg_9?.id]);
  imported_10(() => {
    const local = local_17.current;
    if (!local || typeof ResizeObserver === "undefined") {
      return;
    }
    let local_2 = local.getBoundingClientRect().width;
    const local_3 = new ResizeObserver(() => {
      const local = local.getBoundingClientRect().width;
      if (!(Math.abs(local - local_2) < 1)) {
        local_2 = local;
        fn_c9ed26e7(local);
      }
    });
    local_3.observe(local);
    return () => local_3.disconnect();
  }, [arg_3]);
  const local_18 = imported_4(null);
  const local_19 = (arg) => {
    local_17.current = arg;
    if (arg_12) {
      arg_12.current = arg;
    }
  };
  const local_20 = !!arg_9;
  const local_21 = arg_14 && !local_20;
  const local_22 = () => {
    if (local_21) {
      return (arg_15?.(), true);
    }
    return false;
  };
  const local_23 = imported_4(local_20);
  imported_10(() => {
    local_23.current = local_20;
  }, [local_20]);
  const [local_24, local_25] = imported_3("idle");
  const [local_26, local_27] = imported_3(false);
  const local_28 = fn_4204a31f(arg_3, {
    onStart: () => {
      local_27(false);
      local_25("starting");
    },
    onRelease: () => local_27(true),
    onCancel: () => local_25("idle"),
  });
  const local_29 = imported_4(arg_3);
  imported_10(() => {
    if (local_29.current !== arg_3) {
      local_29.current = arg_3;
      local_25("idle");
    }
  }, [arg_3]);
  const local_30 = imported_4("");
  const local_31 = imported_4(false);
  const local_32 = imported_4(null);
  const local_33 = imported_4(local_2);
  const local_34 = imported_4("");
  const local_35 = imported_4(imported_18()).current;
  const local_36 = imported_4(false);
  const local_37 = imported_4(arg_3);
  const local_38 = imported_4(new Map());
  const local_39 = imported_4(0);
  const local_40 = imported_4(null);
  imported_10(() => {
    local_33.current = local_2;
  }, [local_2]);
  const local_41 = (arg) => {
    if (local_40.current) {
      clearTimeout(local_40.current);
    }
    if (imported_17(local_35)) {
      imported_16.saveDraft(arg_3, arg);
    }
  };
  imported_7(() => {
    const local = () => {
      if (!imported_17(local_35)) {
        return;
      }
      const local = local_38.current.get(arg_3) ?? arg_3;
      imported_16.saveDraft(
        local,
        local_a1e12a9e_2.get(local) ?? local_34.current,
      );
    };
    local_a3c1aa31.addEventListener("pagehide", local);
    document.addEventListener("visibilitychange", local);
    return () => {
      local_a3c1aa31.removeEventListener("pagehide", local);
      document.removeEventListener("visibilitychange", local);
    };
  }, [arg_3]);
  imported_10(() => {
    if (!imported_17(local_35)) {
      return;
    }
    const local = local_37.current;
    if (local !== arg_3 && local === arg_2) {
      const local = local_a1e12a9e_2.get(local) ?? local_34.current;
      local_38.current.set(local, arg_3);
      local_37.current = arg_3;
      local_39.current++;
      local_36.current = true;
      local_a1e12a9e_2.delete(local);
      local_a1e12a9e_2.set(arg_3, local);
      local_34.current = local;
      imported_16.moveDraft(local, arg_3, local);
      return;
    }
    if (local !== arg_3) {
      if (local_40.current) {
        clearTimeout(local_40.current);
        local_40.current = null;
      }
      imported_16.saveDraft(
        local,
        local_a1e12a9e_2.get(local) ?? local_34.current,
      );
    }
    local_37.current = arg_3;
    const local_2 = ++local_39.current;
    local_36.current = false;
    const local_3 = local_a1e12a9e_2.get(arg_3);
    local_34.current = local_3 ?? "";
    local_33.current = "";
    local_3("");
    if (local_3 !== undefined) {
      if (local_23.current) {
        local_30.current = local_3;
      } else {
        local_3(local_3);
        requestAnimationFrame(() => {
          if (local_17.current) {
            fn_c9ed26e7(local_17.current);
          }
        });
      }
      return;
    }
    imported_16.loadDraft(arg_3).then((arg) => {
      if (
        !imported_17(local_35) ||
        local_2 !== local_39.current ||
        local_37.current !== arg_3 ||
        local_36.current
      ) {
        return;
      }
      const local = arg ?? "";
      if (!local_a1e12a9e_2.has(arg_3)) {
        local_a1e12a9e_2.set(arg_3, local);
        local_34.current = local;
        if (local_23.current) {
          local_30.current = local;
        } else {
          local_3(local);
          requestAnimationFrame(() => {
            if (local_17.current) {
              fn_c9ed26e7(local_17.current);
            }
          });
        }
      }
    });
  }, [arg_3]);
  imported_7(
    () => () => {
      local_39.current += 1;
      if (local_40.current) {
        clearTimeout(local_40.current);
        local_40.current = null;
      }
      if (!imported_17(local_35)) {
        return;
      }
      const local = local_38.current.get(arg_3) ?? arg_3;
      imported_16.saveDraft(
        local,
        local_a1e12a9e_2.get(local) ?? local_34.current,
      );
    },
    [arg_3],
  );
  imported_10(() => {
    const local = arg_9 ? `${arg_3}:${arg_9.id}` : null;
    if (local_32.current !== local) {
      local_32.current = local;
      if (arg_9) {
        if (!local_31.current) {
          local_30.current = local_a1e12a9e_2.get(arg_3) ?? local_34.current;
        }
        local_31.current = true;
        local_3(arg_9.text);
        const local = local_17.current;
        if (local) {
          local.focus();
          local.setSelectionRange(arg_9.text.length, arg_9.text.length);
          fn_c9ed26e7(local);
        }
        return;
      }
      if (local_31.current) {
        local_31.current = false;
        local_3(local_30.current);
        local_30.current = "";
        requestAnimationFrame(() => {
          if (local_17.current) {
            fn_c9ed26e7(local_17.current);
          }
        });
      }
    }
  }, [arg_9, arg_3]);
  imported_10(() => {
    if (!arg_9?.removed) {
      return;
    }
    const local = local_33.current;
    const local_2 = local_30.current;
    const local_3 =
      local_2 && local_2 !== local
        ? `${local}

${local_2}`
        : local;
    local_30.current = local_3;
    local_34.current = local_3;
    local_a1e12a9e_2.set(arg_3, local_3);
    imported_16.saveDraft(arg_3, local_3);
    imported_26.success("Сообщение удалено. Ваш текст остался в поле ввода");
    arg_10?.();
  }, [arg_9?.removed, arg_3]);
  const local_42 = (arg) => {
    const local = Array.from(arg);
    const local_2 = [];
    for (const local of local) {
      if (local_9.length + local_2.length >= local_f06debfc_28) {
        imported_26.error(`Максимум ${local_f06debfc_28} файлов`);
        break;
      }
      if (local.size > imported_155) {
        imported_26.error(`Файл слишком большой: ${local.name}`);
        continue;
      }
      if (local.size === 0) {
        imported_26.error(`Файл пустой: ${local.name}`);
        continue;
      }
      local_2.push(local);
    }
    if (local_2.length !== 0) {
      local_10((arg) => [...arg, ...local_2]);
    }
  };
  const local_43 = (arg) => {
    local_10((arg) => arg.filter((arg, arg_2) => arg_2 !== arg));
  };
  imported_10(() => {
    const local = (arg) => {
      if (!(
        arg.key !== "Escape" ||
        arg.defaultPrevented ||
        arg.isComposing ||
        local_24 !== "idle" ||
        [
          ...document.querySelectorAll(
            '[data-message-menu], [role="dialog"], aside[aria-label="Информация о чате"][aria-hidden="false"]',
          ),
        ].some(
          (arg) =>
            !arg.hasAttribute("inert") &&
            arg.getAttribute("aria-hidden") !== "true" &&
            arg.getClientRects().length > 0 &&
            getComputedStyle(arg).visibility !== "hidden",
        )
      )) {
        if (local_20) {
          arg_10?.();
        } else if (arg_7) {
          arg_8?.();
        } else if (local_9.length) {
          local_10([]);
        } else {
          return;
        }
        arg.preventDefault();
      }
    };
    local_a3c1aa31.addEventListener("keydown", local);
    return () => local_a3c1aa31.removeEventListener("keydown", local);
  }, [local_20, arg_7, local_9.length, local_24, arg_10, arg_8]);
  const local_44 = () => {
    if (local_15.current || local_22()) {
      return;
    }
    if (local_2.length > local_f06debfc_26) {
      imported_26.error(`Максимум ${local_f06debfc_26} символов`);
      return;
    }
    const local = fn_42a99b1c(local_2) ? local_2.trim() : "";
    if (local_20) {
      if (!local && !arg_9?.hasAttachments) {
        imported_26.error(
          "Сообщение не может быть пустым. Удалите его через меню или отмените редактирование",
        );
        return;
      }
    } else if (!local && local_9.length === 0) {
      return;
    }
    local_17.current?.focus({
      preventScroll: true,
    });
    if (local_20) {
      if (local === arg_9?.text.trim()) {
        arg_10?.();
        return;
      }
      const local = {};
      local_15.current = local;
      local_14(true);
      (async () => {
        try {
          (await arg_4(local, [])) !== false &&
            imported_17(local_35) &&
            local_15.current === local &&
            arg_10?.();
        } catch {
          if (imported_17(local_35) && local_15.current === local) {
            imported_26.error(
              "Не удалось сохранить сообщение. Попробуйте снова",
            );
          }
        } finally {
          if (imported_17(local_35) && local_15.current === local) {
            local_15.current = null;
            local_14(false);
          }
        }
      })();
      return;
    }
    arg_4(local, local_11 ? local_9.map(fn_895fabb0) : local_9);
    if (!local_20) {
      if (!imported_17(local_35)) {
        return;
      }
      local_a1e12a9e_2.set(arg_3, "");
      local_34.current = "";
      local_36.current = true;
      if (local_40.current) {
        clearTimeout(local_40.current);
        local_40.current = null;
      }
      imported_16.deleteDraft(arg_3);
    }
    local_3("");
    local_10([]);
    if (local_17.current) {
      local_17.current.style.height = "";
    }
  };
  imported_7(() => {
    if (arg_13) {
      arg_13.current = (arg) => {
        if (!(local_20 || local_24 === "active" || local_21)) {
          local_42(arg);
        }
      };
    }
  });
  const local_45 = (arg) => {
    if (local_21) {
      arg.preventDefault();
      local_22();
      return;
    }
    const local = arg.clipboardData?.files;
    if (
      !(arg.clipboardData?.getData("text/plain") ?? "") &&
      !local_20 &&
      local &&
      local.length > 0
    ) {
      arg.preventDefault();
      local_42(local);
      return;
    }
  };
  const local_46 = () => {
    local_22() || local_18.current?.click();
  };
  const local_47 = (arg = 0) => {
    if (!(local_28.ignoreClick(arg) || local_22())) {
      local_27(false);
      local_25("starting");
    }
  };
  const local_48 = (arg) => {
    if (!imported_17(local_35) || local_22()) {
      return;
    }
    const local = local_17.current;
    const local_2 = local?.value ?? local_33.current;
    const local_3 = local?.selectionStart ?? local_2.length;
    const local_4 = local?.selectionEnd ?? local_3;
    const local_5 = `${local_2.slice(0, local_3)}${arg.emoji}${local_2.slice(local_4)}`;
    if (local_5.length > local_f06debfc_26) {
      imported_26.error(`Максимум ${local_f06debfc_26} символов`);
      return;
    }
    if (local && typeof document.execCommand === "function") {
      local.focus({
        preventScroll: true,
      });
      local.setSelectionRange(local_3, local_4);
      try {
        if (
          document.execCommand("insertText", false, arg.emoji) &&
          local.value === local_5
        ) {
          local_33.current = local_5;
          local_51({
            currentTarget: local,
          });
          return;
        }
      } catch {}
    }
    local_33.current = local_5;
    local_3(local_5);
    if (!local_20) {
      local_36.current = true;
      if (!imported_17(local_35)) {
        return;
      }
      local_34.current = local_5;
      local_a1e12a9e_2.set(arg_3, local_5);
      local_41(local_5);
    }
    arg_6?.();
    requestAnimationFrame(() => {
      if (!local) {
        return;
      }
      const local = local_3 + arg.emoji.length;
      local.focus();
      local.setSelectionRange(local, local);
      fn_c9ed26e7(local);
    });
  };
  const local_49 = (arg) => {
    const local = arg.currentTarget.files;
    if (local && local.length > 0) {
      local_42(local);
    }
    if (local_18.current) {
      local_18.current.value = "";
    }
  };
  const local_50 = (arg) => {
    const local = local_a3c1aa31.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    if (fn_0465be09(arg, local)) {
      arg.preventDefault();
      local_44();
      return;
    }
    if (arg.key === "Escape" && local_20) {
      arg.preventDefault();
      arg.stopPropagation();
      arg_10?.();
      return;
    }
    if (
      arg.key === "ArrowUp" &&
      !local_20 &&
      arg_11 &&
      local_2.length === 0 &&
      local_9.length === 0
    ) {
      arg.preventDefault();
      arg_11();
    }
  };
  const local_51 = (arg) => {
    if (local_21) {
      return;
    }
    const local = arg.currentTarget;
    const local_2 = local.value;
    local_3(local_2);
    if (!local_20) {
      local_36.current = true;
      if (!imported_17(local_35)) {
        return;
      }
      local_34.current = local_2;
      local_a1e12a9e_2.set(arg_3, local_2);
      local_41(local_2);
    }
    fn_c9ed26e7(local);
    local.value.length > 0 && arg_6?.();
  };
  const local_52 = fn_42a99b1c(local_2);
  const local_53 = local_9.length > 0;
  const local_54 = local_f06debfc_26 - local_2.length;
  const local_55 = local_54 <= local_f06debfc_27;
  const local_56 = local_54 < 0;
  const local_57 = local_20
    ? local_52 || (arg_9?.hasAttachments ?? false)
    : local_52 || local_53;
  return imported_2(imported_22, {
    children: [
      local_24 === "active" &&
        local_7 &&
        !local_20 &&
        imported_2("div", {
          className: local_a88796a3.voiceReply,
          children: fn_18e40586(local_7, local_5, arg_8),
        }),
      local_24 !== "idle" &&
        imported_2(local_0be33e42, {
          stopRequested: local_26,
          onSendVoice: arg_5,
          onTyping: arg_6,
          onActive: () => local_25("active"),
          onExit: () => local_25("idle"),
        }),
      local_24 !== "active" &&
        imported_2("div", {
          className: `${local_a88796a3.inputBar} ${local_a88796a3.textInputBar}`,
          children: [
            imported_2("input", {
              ref: local_18,
              type: "file",
              multiple: true,
              hidden: true,
              onChange: local_49,
            }),
            local_20
              ? imported_2("span", {
                  className: local_a88796a3.iconButton,
                  style: {
                    visibility: "hidden",
                  },
                  "aria-hidden": "true",
                })
              : imported_2("button", {
                  type: "button",
                  className: local_a88796a3.iconButton,
                  onClick: local_46,
                  "aria-label": "Прикрепить",
                  children: imported_2(imported_114, {
                    size: 20,
                  }),
                }),
            imported_2("div", {
              className: local_a88796a3.textareaWrap,
              children: [
                !local_20 &&
                  local_53 &&
                  imported_2(imported_22, {
                    children: [
                      imported_2("div", {
                        className: local_a88796a3.attachPreviewRow,
                        children: local_9.map((arg, arg_2) => {
                          const local = local_16.get(arg);
                          const local_2 = !local || local_11;
                          const local_3 = imported_79(arg.name);
                          return imported_2(
                            "div",
                            {
                              className: `${local_a88796a3.attachChip} ${local_2 ? local_a88796a3.attachDocument : ""}`,
                              children: [
                                local && !local_11
                                  ? imported_2("img", {
                                      src: local,
                                      alt: "",
                                      className: local_a88796a3.attachThumb,
                                    })
                                  : imported_2("div", {
                                      className: local_a88796a3.attachFile,
                                      children: [
                                        imported_2("span", {
                                          className:
                                            local_a88796a3.attachFileIcon,
                                          "aria-hidden": "true",
                                          children: imported_2(imported_114, {
                                            size: 20,
                                          }),
                                        }),
                                        imported_2("div", {
                                          className:
                                            local_a88796a3.attachFileBody,
                                          children: [
                                            imported_2("span", {
                                              className:
                                                local_a88796a3.attachFileName,
                                              title: local_3.name,
                                              children: [
                                                imported_2("bdi", {
                                                  className:
                                                    local_a88796a3.attachFileStem,
                                                  children: local_3.stem,
                                                }),
                                                imported_2("bdi", {
                                                  dir: "ltr",
                                                  children: local_3.extension,
                                                }),
                                              ],
                                            }),
                                            imported_2("span", {
                                              className:
                                                local_a88796a3.attachFileSize,
                                              children: imported_71(arg.size),
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                imported_2("button", {
                                  type: "button",
                                  className: local_a88796a3.attachRemove,
                                  onClick: () => local_43(arg_2),
                                  "aria-label": "Удалить вложение",
                                  children: imported_2(imported_8, {
                                    size: 12,
                                  }),
                                }),
                              ],
                            },
                            `${fn_3446e468(arg)}_${arg_2}`,
                          );
                        }),
                      }),
                      local_9.some((arg) =>
                        /^(image|video|audio)\//.test(arg.type),
                      ) &&
                        imported_2("label", {
                          className: local_a88796a3.sendAsFiles,
                          children: [
                            imported_2("input", {
                              type: "checkbox",
                              checked: local_11,
                              onChange: (arg) =>
                                local_12(arg.currentTarget.checked),
                            }),
                            imported_2("span", {
                              children: [
                                "Отправить как файлы",
                                local_11 &&
                                  imported_2("small", {
                                    children:
                                      "Без сжатия. Метаданные файлов сохраняются",
                                  }),
                              ],
                            }),
                          ],
                        }),
                    ],
                  }),
                local_20 && arg_9
                  ? imported_2("div", {
                      className: local_a88796a3.replyHeader,
                      children: [
                        imported_2("div", {
                          className: local_a88796a3.replyAccent,
                        }),
                        imported_2("div", {
                          className: local_a88796a3.replyText,
                          children: [
                            imported_2("span", {
                              className: local_a88796a3.replyAuthor,
                              children: "Редактирование",
                            }),
                            imported_2("span", {
                              className: local_a88796a3.replyPreview,
                              children: arg_9.text || "Пустое сообщение",
                            }),
                          ],
                        }),
                        imported_2("button", {
                          type: "button",
                          className: local_a88796a3.replyClose,
                          onClick: arg_10,
                          "aria-label": "Отменить редактирование",
                          children: imported_2(imported_8, {
                            size: 16,
                          }),
                        }),
                      ],
                    })
                  : local_7
                    ? fn_18e40586(local_7, local_5, arg_8)
                    : null,
                imported_2("div", {
                  className: local_a88796a3.textareaShell,
                  children: [
                    local_21 &&
                      imported_2("button", {
                        type: "button",
                        className: local_a88796a3.subscriptionGate,
                        onClick: local_22,
                        "aria-label": "Узнать об отправке сообщений",
                      }),
                    imported_2("textarea", {
                      dir: "auto",
                      spellcheck: false,
                      "aria-label": local_20
                        ? "Редактировать сообщение"
                        : "Сообщение",
                      ref: local_19,
                      className: `${local_a88796a3.textarea} ${local_a88796a3.textareaWithEmoji} ${local_55 ? local_a88796a3.textareaWithCounter : ""} ym-disable-keys`,
                      placeholder: local_20
                        ? "Редактировать сообщение..."
                        : "Напишите сообщение...",
                      value: local_2,
                      rows: 1,
                      "aria-invalid": local_56 || undefined,
                      "aria-describedby": local_56 ? local_8 : undefined,
                      readOnly: local_21 || local_13,
                      "aria-busy": local_13,
                      inputMode: local_21 ? "none" : undefined,
                      onClick: local_22,
                      onFocus: (arg) => {
                        if (local_21) {
                          arg.currentTarget.blur();
                          local_22();
                        }
                      },
                      onInput: local_51,
                      onKeyDown: local_50,
                      onPaste: local_45,
                    }),
                    imported_2("div", {
                      className: local_a88796a3.emojiControl,
                      children: imported_2(imported_115, {
                        containInChat: true,
                        native: true,
                        recentScope: `messenger:${arg ?? "anonymous"}`,
                        onEmojiSelect: local_48,
                        buttonClassName: local_a88796a3.emojiButton,
                        size: 20,
                        interaction: "click",
                        canOpen: () => {
                          if (local_22()) {
                            return false;
                          }
                          if (!arg_9) {
                            void local_631681fc.refreshStickerStatus();
                          }
                          return true;
                        },
                        secondaryPanel:
                          arg_9 || !local
                            ? undefined
                            : {
                                label: "Стикеры",
                                render: (arg, arg_2) =>
                                  imported_2(local_631681fc.StickerPicker, {
                                    height: arg,
                                    onSelect: (arg) => {
                                      if (local_22()) {
                                        return;
                                      }
                                      void arg_4(
                                        ...local_631681fc.stickerMessage(arg),
                                      );
                                      arg_2();
                                    },
                                  }),
                              },
                        mobileAlignToViewportEnd: true,
                      }),
                    }),
                    local_55 &&
                      imported_2("span", {
                        className: `${local_a88796a3.characterCount} ${local_54 <= 50 ? local_a88796a3.characterCountWarning : ""}`,
                        title: `Осталось символов: ${local_54}`,
                        children: local_54,
                      }),
                  ],
                }),
                local_56 &&
                  imported_2("p", {
                    id: local_8,
                    className: local_a88796a3.lengthHint,
                    role: "status",
                    children:
                      "Лимит сообщения: 4096 символов. Сократите текст или отправьте его частями.",
                  }),
                local_20 &&
                  !local_57 &&
                  imported_2("p", {
                    className: local_a88796a3.lengthHint,
                    role: "status",
                    children:
                      "Сообщение не может быть пустым. Удалите его через меню или отмените редактирование",
                  }),
              ],
            }),
            local_20
              ? imported_2("button", {
                  type: "button",
                  className: `${local_a88796a3.iconButton} ${local_a88796a3.sendButton}`,
                  onClick: local_44,
                  disabled: !local_57 || local_13 || local_56,
                  "aria-label": "Сохранить",
                  children: imported_2(local_a67967d6, {
                    size: 20,
                  }),
                })
              : local_57
                ? imported_2("button", {
                    type: "button",
                    className: `${local_a88796a3.iconButton} ${local_a88796a3.sendButton}`,
                    onClick: local_44,
                    "aria-label": "Отправить",
                    disabled: local_56,
                    onPointerDown: (arg) => {
                      if (document.activeElement === local_17.current) {
                        arg.preventDefault();
                      }
                    },
                    children: imported_2(local_a67967d6, {
                      size: 20,
                    }),
                  })
                : imported_2("button", {
                    type: "button",
                    className: local_a88796a3.iconButton,
                    onClick: (arg) => local_47(arg.detail),
                    onPointerDown: (arg) => {
                      if (!(
                        arg.button !== 0 ||
                        arg.isPrimary === false ||
                        local_22()
                      )) {
                        local_28.press(arg.pointerId);
                      }
                    },
                    style: {
                      touchAction: "none",
                      userSelect: "none",
                    },
                    "aria-label": "Голосовое сообщение",
                    title:
                      "Нажмите для записи или удерживайте и отпустите для прослушивания",
                    children: imported_2(imported_116, {
                      size: 20,
                    }),
                  }),
          ],
        }),
    ],
  });
};
function fn_3446e468(arg) {
  return `${arg.name}_${arg.size}_${arg.lastModified}`;
}
const local_e3fa110b = "c_sheet";
const local_f1c23efb_3 = "c_header";
const local_df39e8f2 = "c_closeButton";
const local_9d9cf508_2 = "c_title";
const local_1ae99e64 = "c_search";
const local_e9ccbd22_3 = "c_list";
const local_119f77f9_3 = "c_empty";
const local_ab7982d5_3 = "c_row";
const local_b5d4ea03 = "c_rowSelected";
const local_5d627137_3 = "c_avatar";
const local_8d0c49b2_4 = "c_name";
const local_f3718aa0 = "c_checkbox";
const local_55cc264a = "c_checkboxOn";
const local_c37c5d54 = "c_confirm";
const local_ca66b2a4_2 = "c_hint";
const local_0ce417f1 = {
  sheet: local_e3fa110b,
  header: local_f1c23efb_3,
  closeButton: local_df39e8f2,
  title: local_9d9cf508_2,
  search: local_1ae99e64,
  list: local_e9ccbd22_3,
  empty: local_119f77f9_3,
  row: local_ab7982d5_3,
  rowSelected: local_b5d4ea03,
  avatar: local_5d627137_3,
  name: local_8d0c49b2_4,
  checkbox: local_f3718aa0,
  checkboxOn: local_55cc264a,
  confirm: local_c37c5d54,
  hint: local_ca66b2a4_2,
};
const local_41a2c2aa = ({
  chats: arg,
  excludeChatId: arg_2,
  count: arg_3,
  onConfirm: arg_4,
  onCancel: arg_5,
}) => {
  const [local, local_2] = imported_3("");
  const [local_3, local_4] = imported_3(new Set());
  const [local_5, local_6] = imported_3(false);
  const [local_7, local_8] = imported_3(false);
  const [local_9, local_10] = imported_3([]);
  const [local_11, local_12] = imported_3([]);
  const [local_13, local_14] = imported_3(false);
  const [local_15, local_16] = imported_3(false);
  const [local_17, local_18] = imported_3(0);
  const local_19 = imported_38()?.id;
  const local_20 = imported_4(true);
  imported_7(
    () => () => {
      local_20.current = false;
    },
    [],
  );
  const local_21 = local.trim();
  imported_7(() => {
    if (local_21.length < 2 || !local_19) {
      local_10([]);
      local_14(false);
      local_16(false);
      return;
    }
    let local = true;
    const local_2 = imported_18();
    local_10([]);
    local_14(false);
    local_16(true);
    const local_3 = setTimeout(() => {
      imported_148
        .globalSearch(local_21.slice(0, 100), 20, 1)
        .then((arg) => {
          if (!local || !imported_17(local_2)) {
            return;
          }
          const local = new Set();
          const local_2 = [];
          for (const local of arg.users) {
            const local = local.userId ?? local.id;
            if (!(
              !local ||
              local === local_19 ||
              local === imported_101 ||
              local.has(local)
            )) {
              local.add(local);
              if (
                !arg.some((arg) => arg.id === arg_2 && arg.user.id === local)
              ) {
                local_2.push({
                  id: `user:${local}`,
                  user: {
                    id: local,
                    name: local.displayName,
                    username: local.username ?? "",
                    ...imported_41(local.avatar),
                  },
                });
              }
            }
          }
          local_10(local_2);
        })
        .catch(() => {
          if (local && imported_17(local_2)) {
            local_14(true);
          }
        })
        .finally(() => {
          if (local && imported_17(local_2)) {
            local_16(false);
          }
        });
    }, 300);
    return () => {
      local = false;
      clearTimeout(local_3);
    };
  }, [local_21, local_19, arg_2, local_17]);
  const local_22 = imported_5(() => {
    const local = new Map();
    for (const local of [...arg, ...local_11]) {
      if (local.id !== arg_2 && !local.user.deleted && !imported_15(local)) {
        local.set(local.id, local);
      }
    }
    for (const local of local_9) {
      if (![...local.values()].some((arg) => arg.user.id === local.user.id)) {
        local.set(local.id, local);
      }
    }
    const local_2 = new Set(local_9.map((arg) => arg.user.id));
    return [...local.values()].filter(
      (arg) =>
        !local_21 || imported_117(arg, local_21) || local_2.has(arg.user.id),
    );
  }, [arg, local_11, local_9, local_21, arg_2]);
  const local_23 = (arg) => {
    if (!local_3.has(arg) && local_3.size >= 20) {
      imported_26.error("Можно выбрать до 20 получателей");
      return;
    }
    if (local_3.has(arg)) {
      local_12((arg) => arg.filter((arg) => arg.id !== arg));
    }
    const local = local_9.find((arg) => arg.id === arg);
    if (local && !local_3.has(arg)) {
      local_12((arg) => [...arg.filter((arg) => local_3.has(arg.id)), local]);
    }
    local_4((arg) => {
      const local = new Set(arg);
      if (local.has(arg)) {
        local.delete(arg);
      } else {
        local.add(arg);
      }
      return local;
    });
  };
  const local_24 = async () => {
    if (local_5 || local_3.size === 0) {
      return;
    }
    const local = imported_18();
    const local_2 = () => local_20.current && imported_17(local);
    local_6(true);
    try {
      const local = [];
      const local_2 = [];
      for (const local of local_3) {
        if (!local_2()) {
          return;
        }
        if (!local.startsWith("user:")) {
          local.push(local);
          continue;
        }
        try {
          const local = await imported_25.createDirectChat(local.slice(5));
          if (!local_2()) {
            return;
          }
          local.push(local.chat_id);
          local_12((arg) =>
            arg.map((arg) => {
              if (arg.id === local) {
                return {
                  ...arg,
                  id: local.chat_id,
                };
              }
              return arg;
            }),
          );
        } catch {
          local_2.push(local);
        }
      }
      if (!local_2()) {
        return;
      }
      local_4(new Set([...local, ...local_2]));
      if (local_2.length) {
        local_8(true);
        imported_26.error(
          "Не удалось открыть часть диалогов. Сообщения ещё не отправлены",
        );
        return;
      }
      const local_3 = await arg_4([...new Set(local)]);
      if (!local_2()) {
        return;
      }
      if (typeof local_3 === "object" && local_3) {
        local_4(new Set(local_3.failedTargetIds));
        local_8(true);
      } else if (local_3 === false) {
        local_8(true);
      }
    } catch {
      if (local_2()) {
        local_8(true);
      }
    } finally {
      if (local_2()) {
        local_6(false);
      }
    }
  };
  return imported_11(
    imported_2(imported_119, {
      title: "Переслать сообщения",
      onClose: arg_5,
      showHeader: false,
      frameless: false,
      className: `${local_0ce417f1.sheet} ym-hide-content`,
      children: [
        imported_2("div", {
          className: local_0ce417f1.header,
          children: [
            imported_2("button", {
              type: "button",
              className: local_0ce417f1.closeButton,
              onClick: arg_5,
              "aria-label": "Закрыть",
              children: imported_2(imported_8, {
                size: 18,
              }),
            }),
            imported_2("span", {
              className: local_0ce417f1.title,
              children: [
                "Переслать ",
                arg_3,
                "./a7e1ade143c9874179b.js",
                fn_f38cb18b(arg_3, ["сообщение", "сообщения", "сообщений"]),
              ],
            }),
          ],
        }),
        imported_2("input", {
          type: "text",
          className: `${local_0ce417f1.search} ym-disable-keys`,
          placeholder: "Чат или пользователь",
          maxLength: 100,
          value: local,
          onInput: (arg) => local_2(arg.currentTarget.value),
        }),
        imported_2("div", {
          className: local_0ce417f1.list,
          children: [
            local_15 &&
              imported_2("p", {
                role: "status",
                className: local_0ce417f1.hint,
                children: "Ищем пользователей...",
              }),
            local_13 &&
              imported_2("p", {
                role: "status",
                className: local_0ce417f1.hint,
                children: [
                  "Не удалось найти пользователей ",
                  imported_2("button", {
                    type: "button",
                    onClick: () => local_18((arg) => arg + 1),
                    children: "Повторить",
                  }),
                ],
              }),
            local_7 &&
              imported_2("p", {
                role: "status",
                children:
                  "Не всё отправлено. Выбраны чаты, в которые нужно повторить пересылку",
              }),
            local_22.length === 0
              ? imported_2("div", {
                  className: local_0ce417f1.empty,
                  children: "Ничего не найдено",
                })
              : local_22.map((arg) => {
                  const local = local_3.has(arg.id);
                  return imported_2(
                    "button",
                    {
                      type: "button",
                      "aria-pressed": local,
                      className: `${local_0ce417f1.row} ${local ? local_0ce417f1.rowSelected : ""}`,
                      disabled: local_5,
                      onClick: () => local_23(arg.id),
                      children: [
                        imported_2("div", {
                          className: local_0ce417f1.avatar,
                          "aria-hidden": true,
                          children: imported_2(fn_24788646, {
                            src: arg.user.avatar,
                            emoji: arg.user.avatarEmoji,
                            name: arg.user.name,
                          }),
                        }),
                        imported_2("span", {
                          className: local_0ce417f1.name,
                          children: arg.user.name,
                        }),
                        imported_2("span", {
                          className: `${local_0ce417f1.checkbox} ${local ? local_0ce417f1.checkboxOn : ""}`,
                          children:
                            local &&
                            imported_2(imported_147, {
                              size: 12,
                            }),
                        }),
                      ],
                    },
                    arg.id,
                  );
                }),
          ],
        }),
        imported_2("button", {
          type: "button",
          className: local_0ce417f1.confirm,
          disabled: local_5 || local_3.size === 0,
          onClick: local_24,
          children: [
            imported_2(imported_118, {
              size: 16,
            }),
            imported_2("span", {
              children: [
                "Переслать ",
                local_3.size > 0 ? `(${local_3.size})` : "",
              ],
            }),
          ],
        }),
      ],
    }),
    document.body,
  );
};
function fn_f38cb18b(arg, arg_2) {
  const local = arg % 10;
  const local_2 = arg % 100;
  if (local === 1 && local_2 !== 11) {
    return arg_2[0];
  }
  if (local >= 2 && local <= 4 && (local_2 < 10 || local_2 >= 20)) {
    return arg_2[1];
  }
  return arg_2[2];
}
const local_c1077194 = "c_fab";
const local_b75dbab3 = "c_hidden";
const local_111bfc92_2 = "c_badge";
const local_1019f609 = {
  fab: local_c1077194,
  hidden: local_b75dbab3,
  badge: local_111bfc92_2,
};
const local_fd022e27 = ({ visible: arg, unreadCount: arg_2, onClick: arg_3 }) =>
  imported_2("button", {
    type: "button",
    className: `${local_1019f609.fab} ${arg ? "" : local_1019f609.hidden}`,
    onClick: arg_3,
    "aria-label": "К последним сообщениям",
    "aria-hidden": !arg,
    tabIndex: arg ? 0 : -1,
    children: [
      imported_2("svg", {
        width: "20",
        height: "20",
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": "true",
        children: imported_2("path", {
          d: "M6 9l6 6 6-6",
          stroke: "currentColor",
          strokeWidth: "2",
          strokeLinecap: "round",
          strokeLinejoin: "round",
        }),
      }),
      arg_2 > 0 &&
        imported_2("span", {
          className: local_1019f609.badge,
          children: arg_2 > 99 ? "99+" : arg_2,
        }),
    ],
  });
const local_f06debfc_29 = 100;
function fn_77073a84(arg) {
  if (arg.size <= local_f06debfc_29) {
    return arg;
  }
  return new Set([...arg].slice(0, local_f06debfc_29));
}
const local_ba72dd70 = ({
  count: arg,
  deleting: arg_2,
  confirmOpen: arg_3,
  setConfirmOpen: arg_4,
  showDeleteForAll: arg_5,
  onForward: arg_6,
  onDelete: arg_7,
  onCancel: arg_8,
}) =>
  imported_2("div", {
    className: local_cfafd583.selectionBar,
    "data-chat-topbar": true,
    "aria-busy": arg_2 || undefined,
    children: [
      imported_2("span", {
        className: local_cfafd583.selectionLimit,
        role: "status",
        "aria-label": `Выбрано ${arg}, максимум ${local_f06debfc_29}`,
        children: [arg, "../site/index.html", local_f06debfc_29],
      }),
      arg_3
        ? imported_2(imported_22, {
            children: [
              arg_5 &&
                imported_2("button", {
                  type: "button",
                  disabled: arg_2,
                  "aria-label": `Удалить у всех (${arg})`,
                  className: `${local_cfafd583.selectionAction} ${local_cfafd583.selectionActionDanger}`,
                  onClick: () => arg_7(true),
                  children: [
                    imported_2(imported_13, {
                      size: 18,
                    }),
                    imported_2("span", {
                      children: "У всех",
                    }),
                  ],
                }),
              imported_2("button", {
                type: "button",
                disabled: arg_2,
                "aria-label": `Удалить у себя (${arg})`,
                className: `${local_cfafd583.selectionAction} ${local_cfafd583.selectionActionDanger}`,
                onClick: () => arg_7(false),
                children: [
                  imported_2(imported_13, {
                    size: 18,
                  }),
                  imported_2("span", {
                    children: "У себя",
                  }),
                ],
              }),
              imported_2("button", {
                type: "button",
                disabled: arg_2,
                className: local_cfafd583.selectionCancel,
                onClick: () => arg_4(false),
                "aria-label": "Назад",
                children: [
                  imported_2(imported_8, {
                    size: 20,
                  }),
                  imported_2("span", {
                    children: "Назад",
                  }),
                ],
              }),
            ],
          })
        : imported_2(imported_22, {
            children: [
              imported_2("button", {
                type: "button",
                disabled: arg_2,
                "aria-label": `Переслать (${arg})`,
                className: local_cfafd583.selectionAction,
                onClick: arg_6,
                children: [
                  imported_2(imported_118, {
                    size: 18,
                  }),
                  imported_2("span", {
                    children: "Переслать",
                  }),
                ],
              }),
              imported_2("button", {
                type: "button",
                disabled: arg_2,
                "aria-label": `Удалить (${arg})`,
                className: `${local_cfafd583.selectionAction} ${local_cfafd583.selectionActionDanger}`,
                onClick: () => {
                  if (arg_5) {
                    arg_4(true);
                  } else {
                    arg_7(false);
                  }
                },
                children: [
                  imported_2(imported_13, {
                    size: 18,
                  }),
                  imported_2("span", {
                    children: "Удалить",
                  }),
                ],
              }),
              imported_2("button", {
                type: "button",
                disabled: arg_2,
                className: local_cfafd583.selectionCancel,
                onClick: arg_8,
                "aria-label": "Отмена",
                children: [
                  imported_2(imported_8, {
                    size: 20,
                  }),
                  imported_2("span", {
                    children: "Отмена",
                  }),
                ],
              }),
            ],
          }),
    ],
  });
function fn_ba95c6d6(arg, arg_2) {
  const local = imported_4(null);
  const [local_2, local_3] = imported_3(false);
  const local_4 = imported_4(0);
  const local_5 = (arg) =>
    !!arg.dataTransfer && Array.from(arg.dataTransfer.types).includes("Files");
  const local_6 = (arg) => {
    if (local_5(arg)) {
      arg.preventDefault();
      if (arg) {
        local_4.current += 1;
        local_3(true);
      }
    }
  };
  const local_7 = (arg) => {
    if (local_5(arg)) {
      arg.preventDefault();
    }
  };
  const local_8 = (arg) => {
    if (local_5(arg)) {
      local_4.current = Math.max(0, local_4.current - 1);
      if (local_4.current === 0) {
        local_3(false);
      }
    }
  };
  const local_9 = (arg) => {
    if (
      !local_5(arg) ||
      (arg.preventDefault(), (local_4.current = 0), local_3(false), !arg)
    ) {
      return;
    }
    const local = arg.dataTransfer?.files;
    local && local.length > 0 && local.current?.(local);
  };
  imported_7(() => {
    local_4.current = 0;
    local_3(false);
  }, [arg_2]);
  return {
    addFilesRef: local,
    isDragOver: local_2,
    handleDragEnter: local_6,
    handleDragOver: local_7,
    handleDragLeave: local_8,
    handleDrop: local_9,
  };
}
const local_f06debfc_30 = 12;
function fn_bdeebb04(arg, arg_2) {
  const local = imported_4(null);
  imported_10(() => {
    const local = local.current;
    if (!local) {
      return;
    }
    const local_2 = local.querySelector("[data-chat-topbar]");
    if (!local_2) {
      local.style.removeProperty("--chat-top-inset");
      return;
    }
    const local_3 = () => {
      const local = local_2.offsetHeight + local_f06debfc_30;
      const local_2 = parseFloat(
        local.style.getPropertyValue("--chat-top-inset"),
      );
      const local_3 = `${local}px`;
      if (local.style.getPropertyValue("--chat-top-inset") !== local_3) {
        const local = local.querySelector("[data-message-list]");
        const local_2 = local?.scrollTop ?? 0;
        local.style.setProperty("--chat-top-inset", local_3);
        if (local && local_2 > 0 && Number.isFinite(local_2)) {
          local.scrollTop = local_2 + local - local_2;
        }
      }
    };
    local_3();
    let local_4 = 0;
    const local_5 = new ResizeObserver(() => {
      if (!local_4) {
        local_4 = requestAnimationFrame(() => {
          local_4 = 0;
          local_3();
        });
      }
    });
    local_5.observe(local_2);
    return () => {
      local_5.disconnect();
      cancelAnimationFrame(local_4);
    };
  }, [arg, arg_2]);
  return local;
}
function fn_d2763705(arg, arg_2) {
  const [local, local_2] = imported_3(80);
  imported_10(() => {
    const local = arg.current?.querySelector("[data-chat-composer]");
    if (!local) {
      return;
    }
    let local_2 = 0;
    const local_3 = () => {
      const local = Math.ceil(local.getBoundingClientRect().height);
      if (local > 0) {
        const local = arg.current;
        const local_2 = local?.querySelector("[data-message-list]");
        const local_3 =
          !!local_2 &&
          local_2.scrollHeight - local_2.scrollTop - local_2.clientHeight <= 2;
        local?.style.setProperty("--chat-composer-height", `${local}px`);
        if (local_2 && local_3) {
          local_2.scrollTop = local_2.scrollHeight;
        }
      }
      return local;
    };
    const local_4 = local_3();
    if (local_4 > 0) {
      local_2(local_4);
    }
    const local_5 = new ResizeObserver(() => {
      const local = local_3();
      cancelAnimationFrame(local_2);
      local_2 = requestAnimationFrame(() => {
        if (local > 0) {
          local_2((arg) => {
            if (arg === local) {
              return arg;
            }
            return local;
          });
        }
      });
    });
    local_5.observe(local);
    return () => {
      local_5.disconnect();
      cancelAnimationFrame(local_2);
    };
  }, [arg, arg_2]);
  return local;
}
function fn_290743e3(arg, arg_2, arg_3, arg_4) {
  const [local, local_2] = imported_3(false);
  const local_3 = imported_4(false);
  const local_4 = imported_4(0);
  const local_5 = imported_4(!!arg);
  local_5.current = !!arg;
  const local_6 = imported_14((arg, arg_2) => {
    const local = arg > 40 || arg_2;
    if (local !== local_3.current) {
      local_3.current = local;
      local_2(local);
    }
  }, []);
  const local_7 = imported_14(
    (arg) => {
      local_4.current = arg;
      local_6(arg, local_5.current);
      arg_4?.(arg <= 40 && !local_5.current);
    },
    [local_6, arg_4],
  );
  imported_7(() => {
    local_6(local_4.current, !!arg);
    arg_4?.(local_4.current <= 40 && !arg);
  }, [arg, local_6, arg_4]);
  imported_7(() => {
    local_3.current = false;
    local_2(false);
  }, [arg_2]);
  const local_8 = imported_14(() => {
    local_3.current = false;
    local_2(false);
    arg_3?.();
  }, [arg_3]);
  return {
    fabVisible: local,
    handleDistFromBottom: local_7,
    handleFabClick: local_8,
  };
}
function fn_9a2b630f(arg) {
  const local = document.createElement("textarea");
  local.value = arg;
  local.style.position = "fixed";
  local.style.opacity = "0";
  local.setAttribute("readonly", "");
  document.body.appendChild(local);
  local.select();
  const local_2 = document.execCommand("copy");
  local.remove();
  return local_2;
}
async function fn_77efc4c7(arg) {
  try {
    let local = false;
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(arg);
        local = true;
      } catch {}
    }
    if (!local) {
      local = fn_9a2b630f(arg);
    }
    if (!local) {
      throw new Error("copy command failed");
    }
    imported_26.success("Текст скопирован");
  } catch {
    imported_26.error("Не удалось скопировать текст");
  }
}
function fn_2fe8a0dc({
  chatId: arg,
  messages: arg_2,
  onDeleteMessage: arg_3,
  onDeleteSelected: arg_4,
  onForwardSelected: arg_5,
  onRetryMessage: arg_6,
}) {
  const local = imported_4(new Set());
  local.current = new Set(
    arg_2.filter((arg) => arg.unavailable).map((arg) => arg.id),
  );
  const [local_2, local_3] = imported_3(new Set());
  const local_4 = imported_14((arg) => {
    local_3((arg) => {
      const local = typeof arg === "function" ? arg(arg) : arg;
      const local_2 = [...local].filter((arg) => !local.current.has(arg));
      return fn_77073a84(
        local_2.length === local.size ? local : new Set(local_2),
      );
    });
  }, []);
  const local_5 = imported_4({
    id: arg,
  });
  if (local_5.current.id !== arg) {
    local_5.current = {
      id: arg,
    };
  }
  const local_6 = imported_4(false);
  const [local_7, local_8] = imported_3(false);
  const [local_9, local_10] = imported_3(false);
  const local_11 = imported_4(imported_120());
  const local_12 = imported_4(false);
  const local_13 = imported_14((arg) => {
    if (arg && !local_12.current) {
      local_11.current = imported_120();
    }
    local_12.current = arg;
    local_10(arg);
  }, []);
  const [local_14, local_15] = imported_3(null);
  const [local_16, local_17] = imported_3(null);
  const [local_18, local_19] = imported_3(false);
  const local_20 = local_2.size > 0;
  const local_21 = imported_14(() => local_4(new Set()), []);
  const local_22 = async (arg) => {
    if (local_6.current) {
      return;
    }
    const local = Array.from(local_2);
    if (local.length === 0 || !arg_4) {
      return;
    }
    const local_2 = local_5.current;
    local_6.current = true;
    local_8(true);
    try {
      const local = new Set(await arg_4(local, arg));
      if (local_5.current !== local_2) {
        return;
      }
      local_19(false);
      local_4((arg) => new Set([...arg].filter((arg) => !local.has(arg))));
    } catch {
      if (local_5.current === local_2) {
        imported_26.error("Не удалось удалить сообщения. Попробуйте снова");
      }
    } finally {
      local_6.current = false;
      local_8(false);
    }
  };
  const local_23 = async (arg) => {
    const local = local_14 ?? Array.from(local_2);
    if (local.length === 0 || arg.length === 0) {
      return;
    }
    const local_2 = local_11.current;
    const local_3 = local_5.current;
    const local_4 = await arg_5?.(local, arg, local_2);
    if (
      local_2 !== local_11.current ||
      local_3 !== local_5.current ||
      !local_12.current
    ) {
      return false;
    }
    if (local_4 === false || typeof local_4 === "object") {
      return local_4;
    }
    return (
      local_13(false),
      local_15(null),
      local_14 === null && local_21(),
      true
    );
  };
  const local_24 = () => {
    local_13(false);
    local_15(null);
  };
  const local_25 = imported_14(
    (arg, arg_2) => {
      if (!(arg_2.unavailable && arg !== "delete-me")) {
        if (arg === "cancel") {
          imported_9.getState().cancelUpload(arg_2.id);
          return;
        }
        if (!(
          (arg_2.sendStatus === "sending" || arg_2.sendStatus === "failed") &&
          !["copy", "retry"].includes(arg)
        )) {
          if (arg === "edit") {
            if (!fn_8ce8ab8c(arg_2)) {
              return;
            }
            local_17(arg_2);
          } else {
            if (arg === "forward") {
              local_15([arg_2.id]);
              local_13(true);
            } else if (arg === "delete-me") {
              arg_3?.(arg_2.id, false);
            } else if (arg === "delete-all") {
              arg_3?.(arg_2.id, true);
            } else if (arg === "copy" && arg_2.text) {
              fn_77efc4c7(arg_2.selectedText ?? arg_2.text);
            } else {
              arg === "retry" && arg_6?.(arg_2.id);
            }
          }
        }
      }
    },
    [arg_3, arg_6],
  );
  const local_26 = imported_14(() => local_17(null), []);
  const local_27 = imported_14(() => {
    for (let local = arg_2.length - 1; local >= 0; local--) {
      const local = arg_2[local];
      if (
        local.isOutgoing &&
        fn_8ce8ab8c(local) &&
        !(local.sendStatus === "sending" || local.sendStatus === "failed") &&
        local.text?.trim()
      ) {
        local_17(local);
        return;
      }
    }
  }, [arg_2]);
  imported_7(() => {
    local_4(new Set());
    local_17(null);
    local_15(null);
    local_13(false);
    local_19(false);
  }, [arg]);
  imported_7(() => {
    if (arg) {
      return imported_47(arg, (arg) => {
        if (!arg || arg.type === "message_edited") {
          return;
        }
        const local =
          arg.type === "history_cleared" || arg.type === "chat_deleted";
        const local_2 = new Set(
          arg.message_ids ?? (arg.message_id ? [arg.message_id] : []),
        );
        if (!(!local && !local_2.size)) {
          local_4((arg) => {
            const local = new Set(
              [...arg].filter((arg) => !local && !local_2.has(arg)),
            );
            if (local.size === arg.size) {
              return arg;
            }
            return local;
          });
          local_15(
            (arg) => arg?.filter((arg) => !local && !local_2.has(arg)) ?? null,
          );
          local_17((arg) => {
            if (arg && (local || local_2.has(arg.id))) {
              return {
                ...arg,
                removedDuringEdit: true,
              };
            }
            return arg;
          });
        }
      });
    }
  }, [arg]);
  imported_7(() => {
    if (local_2.size === 0 && local_18) {
      local_19(false);
    }
  }, [local_2.size, local_18]);
  imported_7(() => {
    if (!local_20) {
      return;
    }
    const local = (arg) => {
      if (arg.key === "Escape") {
        local_21();
      }
    };
    local_a3c1aa31.addEventListener("keydown", local);
    return () => local_a3c1aa31.removeEventListener("keydown", local);
  }, [local_20, local_21]);
  return {
    selectedIds: local_2,
    setSelectedIds: local_4,
    isSelecting: local_20,
    clearSelection: local_21,
    forwardPickerOpen: local_9,
    setForwardPickerOpen: local_13,
    forwardOverrideIds: local_14,
    editingMessage: local_16,
    setEditingMessage: local_17,
    bulkDeleteConfirmOpen: local_18,
    deleting: local_7,
    setBulkDeleteConfirmOpen: local_19,
    handleBulkDelete: local_22,
    handleForwardConfirm: local_23,
    closeForwardPicker: local_24,
    handleMessageAction: local_25,
    handleCancelEdit: local_26,
    handleEditLast: local_27,
  };
}
let local_0a9fda83 = null;
imported_76(() => {
  local_0a9fda83 = null;
});
function fn_fa140ee4(arg, arg_2) {
  local_0a9fda83 = null;
  if (!(!arg.ownerId || !arg.peerId || !arg.chatId || !imported_17(arg_2))) {
    local_0a9fda83 = {
      ...arg,
      session: arg_2,
    };
  }
}
function fn_1eb46546(arg) {
  const local = local_0a9fda83;
  local_0a9fda83 = null;
  return (
    !!local &&
    imported_17(local.session) &&
    local.ownerId === arg.ownerId &&
    local.peerId === arg.peerId &&
    local.chatId === arg.chatId
  );
}
function fn_f12343f1(arg, arg_2) {
  if (
    local_0a9fda83 &&
    ((arg && local_0a9fda83.ownerId !== arg) ||
      arg_2 !== `/chats/${local_0a9fda83.chatId}` ||
      !imported_17(local_0a9fda83.session))
  ) {
    local_0a9fda83 = null;
  }
}
const local_d782f97e = "itd-recipient-warning-dismissed";
const local_e55bffb0 = (arg) => /^[0-9a-f-]{36}$/i.test(arg);
function fn_3229da84() {
  try {
    const local = JSON.parse(imported_121.getItem(local_d782f97e) ?? "[]");
    if (Array.isArray(local)) {
      return local
        .filter((arg) => typeof arg === "string" && arg.length === 73)
        .slice(-100);
    }
    return [];
  } catch {
    return [];
  }
}
function fn_2f5d0d59(arg, arg_2) {
  return (
    local_e55bffb0(arg) &&
    local_e55bffb0(arg_2) &&
    fn_3229da84().includes(`${arg.toLowerCase()}:${arg_2.toLowerCase()}`)
  );
}
function fn_08485864(arg, arg_2) {
  if (!local_e55bffb0(arg) || !local_e55bffb0(arg_2)) {
    return;
  }
  const local = `${arg.toLowerCase()}:${arg_2.toLowerCase()}`;
  imported_121.setItem(
    local_d782f97e,
    JSON.stringify(
      [...fn_3229da84().filter((arg) => arg !== local), local].slice(-100),
    ),
  );
}
const local_ae4a02eb = "itd-subscription-notice-shown";
const local_b86dd018 = (arg) =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(arg);
function fn_35c813a5(arg, arg_2) {
  if (!local_b86dd018(arg) || !local_b86dd018(arg_2) || arg === arg_2) {
    return false;
  }
  const local = `${arg.toLowerCase()}:${arg_2.toLowerCase()}`;
  let local_2 = [];
  try {
    const local = JSON.parse(imported_121.getItem(local_ae4a02eb) ?? "[]");
    if (Array.isArray(local)) {
      local_2 = local
        .filter((arg) => typeof arg === "string" && arg.length === 73)
        .slice(-2000);
    }
  } catch {}
  if (local_2.includes(local)) {
    return false;
  }
  return (
    imported_121.setItem(
      local_ae4a02eb,
      JSON.stringify([...local_2, local].slice(-2000)),
    ),
    true
  );
}
function fn_e5016567(arg, arg_2 = 80) {
  if (arg.length > arg_2) {
    return `${arg.slice(0, arg_2 - 1)}…`;
  }
  return arg;
}
const local_684b35cb = ({
  chat: arg,
  messages: arg_2,
  composerKey: arg_3,
  onSend: arg_4,
  onRecipientWarningDismissed: arg_5,
  recipientWarningHandoffChatId: arg_6,
  onSendVoice: arg_7,
  onTyping: arg_8,
  onBack: arg_9,
  replyingTo: arg_10,
  onReply: arg_11,
  onCancelReply: arg_12,
  textareaRef: arg_13,
  hasMore: arg_14,
  isLoadingMore: arg_15,
  olderLoadError: arg_16,
  onLoadMore: arg_17,
  onDeleteMessage: arg_18,
  onDeleteSelected: arg_19,
  onEditMessage: arg_20,
  onForwardSelected: arg_21,
  onRetryMessage: arg_22,
  availableChats: arg_23,
  onMessageVisible: arg_24,
  participants: arg_25,
  scrollIntent: arg_26,
  onReplyClick: arg_27,
  hasNewer: arg_28,
  isLoadingNewer: arg_29,
  onLoadNewer: arg_30,
  onScrollToBottomClick: arg_31,
  onLiveBottomChange: arg_32,
  blockNotice: arg_33,
  onUnblock: arg_34,
  unblocking: arg_35,
  messagesReady: arg_36,
  firstUnreadId: arg_37,
  loadError: arg_38,
  chatRequested: arg_39,
  chatLoading: arg_40,
  onRetryLoad: arg_41,
}) => {
  const local = imported_15(arg);
  const local_2 = imported_38();
  const local_3 = local_631681fc.useStickerAvailability(
    arg && !local ? local_2?.id : undefined,
  );
  const [local_4, local_5] = imported_3({
    chatId: "",
    query: "",
  });
  const local_6 = imported_14(
    (arg) => {
      const local = arg?.id ?? "";
      local_5((arg) => {
        if (arg.chatId === local && arg.query === arg) {
          return arg;
        }
        return {
          chatId: local,
          query: arg,
        };
      });
    },
    [arg?.id],
  );
  const [local_7, local_8] = imported_3(null);
  const [local_9, local_10] = imported_3(null);
  const local_11 = imported_4(null);
  const local_12 = imported_4(undefined);
  const local_13 = imported_4(false);
  const local_14 = arg
    ? `${local_2?.id}:${arg.isGroup ? `group:${arg.id}` : `dm:${arg.user.id}`}`
    : undefined;
  const local_15 = `${local_2?.id}:${local_2?.subscription?.isActive}:${local_14}`;
  const local_16 = imported_4(local_15);
  imported_10(() => {
    local_16.current = local_15;
    return () => {
      local_16.current = "";
    };
  }, [local_15]);
  const local_17 = arg?.isGroup;
  const local_18 = arg?.user.id;
  const {
    selectedIds: local_19,
    setSelectedIds: local_20,
    isSelecting: local_21,
    clearSelection: local_22,
    forwardPickerOpen: local_23,
    setForwardPickerOpen: local_24,
    forwardOverrideIds: local_25,
    editingMessage: local_26,
    bulkDeleteConfirmOpen: local_27,
    deleting: local_28,
    setBulkDeleteConfirmOpen: local_29,
    handleBulkDelete: local_30,
    handleForwardConfirm: local_31,
    closeForwardPicker: local_32,
    handleMessageAction: local_33,
    handleCancelEdit: local_34,
    handleEditLast: local_35,
  } = fn_2fe8a0dc({
    chatId: arg?.id,
    messages: arg_2,
    onDeleteMessage: (arg, arg_2) => {
      (!local || !arg_2) && arg_18?.(arg, arg_2);
    },
    onDeleteSelected: (arg, arg_2) => {
      if ((!local || !arg_2) && arg_19) {
        return arg_19(arg, arg_2);
      }
      return Promise.resolve([]);
    },
    onForwardSelected: arg_21,
    onRetryMessage: local ? undefined : arg_22,
  });
  const local_36 = !local && !arg?.isGroup;
  const local_37 = (arg, arg_2) => {
    if (!(local && ["reply", "edit", "retry", "delete-all"].includes(arg))) {
      local_33(arg, arg_2);
    }
  };
  const local_38 =
    !!arg &&
    !local &&
    !arg.isGroup &&
    arg.user.id !== local_2?.id &&
    local_2?.subscription?.isActive === false;
  const local_39 = () => {
    local_8("access-info");
  };
  imported_7(() => {
    imported_122(({ code: arg }) => {
      if (arg === "nuksta_required") {
        local_8("access-info");
        if (!local_13.current) {
          local_13.current = true;
          imported_55
            .getState()
            .fetchProfile()
            .catch(() => {});
        }
      }
    });
    return () => imported_122(null);
  }, []);
  imported_10(() => {
    if (local_12.current !== local_14) {
      local_12.current = local_14;
      local_11.current = null;
      local_10(null);
      local_8(null);
    }
    if (
      arg?.id &&
      arg.id === arg_6 &&
      !arg.isGroup &&
      local_2?.id &&
      fn_1eb46546({
        ownerId: local_2.id,
        peerId: arg.user.id,
        chatId: arg.id,
      })
    ) {
      local_11.current = local_14 ?? null;
      local_10(local_14 ?? null);
    }
  }, [local_14, arg?.id, arg?.isGroup, arg?.user.id, local_2?.id, arg_6]);
  const local_40 = () => {
    local_11.current = local_14 ?? null;
    local_10(local_14 ?? null);
    if (local_2?.id && arg) {
      fn_08485864(local_2.id, arg.user.id);
      arg_5?.(local_2.id, arg.user.id);
    }
  };
  const local_41 = () => {
    if (
      !arg?.id ||
      arg.isGroup ||
      local ||
      arg.user.deleted ||
      arg.user.id === local_2?.id ||
      local_2?.subscription?.isActive !== true
    ) {
      return;
    }
    const local = local_15;
    const local_2 = arg.user.id;
    imported_42
      .getProfileByUsername(local_2, {
        force: true,
        silent: true,
      })
      .then((arg) => {
        if (!(local_16.current !== local || arg.hasNuksta !== false)) {
          local_8((arg) => arg ?? "recipient-warning");
        }
      })
      .catch(() => {});
  };
  imported_7(() => {
    !local_38 ||
      !local_2?.id ||
      !local_18 ||
      arg?.user.deleted ||
      arg?.isRequest ||
      (local_7 === null &&
        fn_35c813a5(local_2.id, local_18) &&
        local_8("access-info"));
  }, [
    local_38,
    local_2?.id,
    local_18,
    arg?.user.deleted,
    arg?.isRequest,
    local_7,
  ]);
  imported_7(() => {
    if (
      !local_14 ||
      !local_18 ||
      local ||
      arg?.user.deleted ||
      arg?.isRequest ||
      local_17 ||
      local_18 === local_2?.id ||
      local_2?.subscription?.isActive !== true ||
      (local_2.id && fn_2f5d0d59(local_2.id, local_18)) ||
      local_9 === local_14 ||
      local_11.current === local_14
    ) {
      return;
    }
    const local = local_15;
    let local_2 = false;
    imported_42
      .getProfileByUsername(local_18, {
        force: true,
        silent: true,
      })
      .then((arg) => {
        local_2 ||
          (local_16.current === local &&
            local_11.current !== local_14 &&
            arg.hasNuksta === false &&
            local_8((arg) => arg ?? "recipient-warning"));
      })
      .catch(() => {});
    return () => {
      local_2 = true;
    };
  }, [
    local_14,
    local_17,
    local_18,
    local_2?.id,
    local_2?.subscription?.isActive,
    local_9,
    local_15,
    local,
    arg?.user.deleted,
    arg?.isRequest,
  ]);
  const local_42 =
    !!arg &&
    !arg.isRequest &&
    !arg.user.deleted &&
    !local &&
    !(arg_33 && !arg.isGroup) &&
    !local_26 &&
    !local_38;
  const {
    addFilesRef: local_43,
    isDragOver: local_44,
    handleDragEnter: local_45,
    handleDragOver: local_46,
    handleDragLeave: local_47,
    handleDrop: local_48,
  } = fn_ba95c6d6(local_42, arg?.id);
  const {
    fabVisible: local_49,
    handleDistFromBottom: local_50,
    handleFabClick: local_51,
  } = fn_290743e3(arg_28, arg?.id, arg_31, arg_32);
  const local_52 = fn_bdeebb04(local_21, arg?.id);
  const local_53 = fn_d2763705(local_52, arg?.id);
  if (!arg) {
    return imported_2("div", {
      className: `${local_cfafd583.window} ${local_cfafd583.empty} ${arg_39 ? "" : local_cfafd583.hiddenOnMobile}`,
      children: [
        !arg_39 &&
          imported_2("img", {
            className: local_cfafd583.emptyArtwork,
            src: "../assets/choose-chat.webp",
            alt: "",
            width: 640,
            height: 640,
          }),
        imported_2("p", {
          className: local_cfafd583.emptyTitle,
          role: arg_39 ? "status" : undefined,
          children: arg_39
            ? arg_40
              ? "Загрузка чата"
              : "Чат недоступен"
            : "Выберите чат",
        }),
        imported_2("p", {
          className: local_cfafd583.emptyText,
          children: arg_39
            ? arg_40
              ? "Подождите немного"
              : "Вернитесь к списку или откройте другой чат"
            : "Откройте один из диалогов слева, чтобы начать общение.",
        }),
        arg_39 &&
          imported_2("div", {
            className: local_cfafd583.emptyActions,
            children: [
              !arg_40 &&
                arg_38 &&
                arg_41 &&
                imported_2(imported_43, {
                  onClick: arg_41,
                  children: "Повторить",
                }),
              imported_2(imported_43, {
                variant: "secondary",
                onClick: arg_9,
                children: "К списку чатов",
              }),
            ],
          }),
      ],
    });
  }
  const local_54 = arg_10
    ? {
        author: arg_10.isOutgoing
          ? "Вы"
          : (arg_25?.[arg_10.authorId] ?? arg.user.name),
        chatId: arg_10.chatId,
        attachment: arg_10.attachments?.find((arg) => arg.type === "image"),
        text: fn_e5016567(
          imported_123(
            imported_34(arg_10.text, arg_10.entities),
            arg_10.attachments,
          ),
        ),
      }
    : null;
  const local_55 =
    local_19.size > 0 &&
    arg_2.filter((arg) => local_19.has(arg.id)).every((arg) => arg.isOutgoing);
  const local_56 = !local && (local_36 || local_55);
  return imported_2("div", {
    ref: local_52,
    className: `${local_cfafd583.window} ${local_cfafd583.activeOnMobile}`,
    onDragEnter: local_45,
    onDragOver: local_46,
    onDragLeave: local_47,
    onDrop: local_48,
    children: [
      local_21
        ? imported_2(local_ba72dd70, {
            count: local_19.size,
            deleting: local_28,
            confirmOpen: local_27,
            setConfirmOpen: local_29,
            showDeleteForAll: local_56,
            onForward: () => local_24(true),
            onDelete: local_30,
            onCancel: local_22,
          })
        : imported_2(local_a856113d, {
            user: arg.user,
            chatId: arg.id,
            isGroup: arg.isGroup,
            onBack: arg_9,
            onSearchQuery: local_6,
          }),
      imported_2(
        local_631681fc.StickerPackHost,
        {
          chatId: arg.id,
          onSend:
            local_42 && !local_21 && arg.id && local_2?.id
              ? (arg) => {
                  arg_4(...local_631681fc.stickerMessage(arg));
                  local_41();
                }
              : undefined,
          children: imported_2(
            local_d2372c24,
            {
              authorName: arg?.isGroup ? undefined : arg?.user.name,
              searchQuery: local_4.chatId === arg.id ? local_4.query : "",
              messages: arg_2,
              onReply: local ? undefined : arg_11,
              onAction: local_37,
              readOnly: local,
              canDeleteForAllOthers: local_36,
              hasMore: arg_14,
              isLoadingMore: arg_15,
              onLoadMore: arg_17,
              selectedIds: local_19,
              setSelectedIds: local_20,
              onMessageVisible: arg.isRequest ? undefined : arg_24,
              scrollIntent: arg_26,
              hasNewer: arg_28,
              isLoadingNewer: arg_29,
              onLoadNewer: arg_30,
              onDistanceFromBottomChange: local_50,
              onReplyClick: arg_27,
              messagesReady: arg_36,
              loadError: arg_38,
              firstUnreadId: arg_37,
              emptyMessage: local_38 ? "Пока здесь нет сообщений" : undefined,
              bottomSpacer: local_53 + 8,
            },
            arg_3 ?? arg.id,
          ),
        },
        arg_3 ?? arg.id,
      ),
      arg_31 &&
        imported_2(local_fd022e27, {
          visible: local_49,
          unreadCount: arg.unreadCount ?? 0,
          onClick: local_51,
        }),
      arg_38 &&
        imported_2("div", {
          className: local_cfafd583.historyError,
          role: "alert",
          children: [
            imported_2("p", {
              children: "Не удалось загрузить переписку",
            }),
            imported_2("button", {
              type: "button",
              onClick: arg_41,
              children: "Повторить",
            }),
          ],
        }),
      arg_16 &&
        imported_2("div", {
          className: `${local_cfafd583.historyError} ${local_cfafd583.olderHistoryError}`,
          role: "alert",
          children: [
            imported_2("p", {
              children: "Не удалось загрузить старые сообщения",
            }),
            imported_2("button", {
              type: "button",
              disabled: arg_15,
              onClick: arg_17,
              children: "Повторить загрузку истории",
            }),
          ],
        }),
      imported_2("div", {
        "data-chat-composer": true,
        className: local_cfafd583.composer,
        children: local
          ? imported_2("div", {
              className: local_cfafd583.systemNotice,
              children:
                "Системные уведомления ИТД. Ответить в этот чат нельзя.",
            })
          : arg.user.deleted || arg_33 === "deleted"
            ? imported_2("div", {
                className: local_cfafd583.blockNotice,
                role: "status",
                children: "Аккаунт удалён",
              })
            : arg_33 && !arg.isGroup
              ? imported_2("div", {
                  className: local_cfafd583.blockNotice,
                  role: "status",
                  children: [
                    arg_33 === "me"
                      ? "Вы заблокировали этого пользователя"
                      : arg_33 === "privacy"
                        ? "Пользователь ограничил круг тех, кто может ему писать"
                        : "Пользователь ограничил вам отправку сообщений",
                    arg_33 === "me" &&
                      arg_34 &&
                      imported_2(imported_43, {
                        variant: "ghost",
                        size: "sm",
                        loading: arg_35,
                        onClick: arg_34,
                        children: "Разблокировать",
                      }),
                  ],
                })
              : arg.isRequest
                ? imported_2(fn_6ccaae68, {
                    chatId: arg.id,
                    peer: arg.user.id,
                    onBlocked: () =>
                      local_a3c1aa31.dispatchEvent(
                        new CustomEvent("itd:message-access-changed", {
                          detail: arg.user.id,
                        }),
                      ),
                  })
                : local_38 && !local_26
                  ? imported_2("div", {
                      className: local_cfafd583.blockNotice,
                      role: "status",
                      children: [
                        "Отправка сообщений доступна с ИТД НУКСТА",
                        imported_2(imported_43, {
                          variant: "ghost",
                          size: "sm",
                          onClick: local_39,
                          children: "Оформить подписку",
                        }),
                      ],
                    })
                  : imported_2(
                      local_c7bfd76f,
                      {
                        emojiOwnerId: local_2?.id,
                        draftKey: arg.id || arg_3 || "",
                        promotedDraftKey:
                          arg.id && arg_3?.startsWith("draft:")
                            ? arg_3
                            : undefined,
                        onSend: (arg, arg_2, arg_3) => {
                          if (local_26) {
                            const local = arg.trim();
                            const local_2 =
                              (local_26.attachments?.length ?? 0) > 0;
                            if (local.length === 0 && !local_2) {
                              return undefined;
                            }
                            return arg_20?.(local_26.id, local);
                          }
                          arg_4(arg, arg_2, arg_3);
                          local_41();
                        },
                        onSendVoice: arg_7
                          ? (arg, arg_2, arg_3) => {
                              arg_7(arg, arg_2, arg_3);
                              local_41();
                            }
                          : undefined,
                        onTyping: arg_8,
                        reply: local_26 ? null : local_54,
                        onCancelReply: arg_12,
                        editing: local_26
                          ? {
                              id: local_26.id,
                              removed: local_26.removedDuringEdit,
                              text: local_26.text ?? "",
                              hasAttachments:
                                (local_26.attachments?.length ?? 0) > 0,
                            }
                          : null,
                        onCancelEdit: local_34,
                        onEditLast: local_35,
                        textareaRef: arg_13,
                        addFilesRef: local_43,
                        subscriptionRequired: local_38,
                        onSubscriptionRequired: local_39,
                      },
                      `message-input:${arg_3 ?? arg.id}`,
                    ),
      }),
      !local &&
        local_7 === "access-info" &&
        imported_2(imported_124, {
          onDismiss: () => local_8(null),
          onSubscribe: () => local_8("self-purchase"),
        }),
      !local &&
        local_7 === "self-purchase" &&
        imported_2(imported_85, {
          fallback: null,
          children: imported_2(imported_125, {
            isOpen: true,
            onClose: () => local_8(null),
          }),
        }),
      !local &&
        local_7 === "recipient-warning" &&
        imported_2(imported_126, {
          displayName: arg.user.name,
          onDismiss: () => {
            local_40();
            local_8(null);
          },
          onGift: () => {
            local_40();
            local_8("gift-purchase");
          },
        }),
      !local &&
        local_7 === "gift-purchase" &&
        imported_2(imported_85, {
          fallback: null,
          children: imported_2(imported_127, {
            isOpen: true,
            recipient: {
              id: arg.user.id,
              name: arg.user.name,
              username:
                arg.user.username !== arg.user.id
                  ? arg.user.username
                  : undefined,
              avatar: arg.user.avatar ?? null,
            },
            onClose: () => local_8(null),
            onSucceeded: () => {
              local_40();
              local_8(null);
              imported_42.invalidateProfileCache(arg.user.id);
              if (arg.user.username) {
                imported_42.invalidateProfileCache(arg.user.username);
              }
              imported_42
                .getProfileByUsername(arg.user.id, {
                  force: true,
                })
                .catch(() => {});
            },
          }),
        }),
      local_23 &&
        arg_23 &&
        imported_2(local_41a2c2aa, {
          chats: arg_23,
          excludeChatId: arg.id,
          count: local_25?.length ?? local_19.size,
          onConfirm: local_31,
          onCancel: local_32,
        }),
      local_44 &&
        local_42 &&
        imported_2("div", {
          className: local_cfafd583.dropOverlay,
          "aria-hidden": "true",
          children: imported_2("div", {
            className: local_cfafd583.dropOverlayBox,
            children: "Отпустите, чтобы прикрепить файлы",
          }),
        }),
    ],
  });
};
const local_b97a064a = ({ att: arg, dataAttr: arg_2 }) => {
  const local = imported_9((arg) => arg.activeChatId);
  const { src: local_2 } = imported_65(
    local,
    arg.id || undefined,
    arg.thumbUrl ?? arg.url,
  );
  const local_3 = imported_5(() => imported_6(arg.thumbhash), [arg.thumbhash]);
  const [local_4, local_5] = imported_3(false);
  imported_7(() => {
    local_5(false);
  }, [local_2]);
  if (!local_2 || local_4) {
    return imported_2("div", {
      style: {
        width: "100%",
        height: "100%",
        display: "block",
        ...(local_3
          ? {
              backgroundImage: `url(${local_3})`,
              backgroundSize: "100% 100%",
            }
          : {}),
      },
      ...(arg_2
        ? {
            "data-chatinfo-image": true,
          }
        : {}),
    });
  }
  return imported_2("img", {
    src: local_2,
    alt: "",
    loading: "lazy",
    onError: () => local_5(true),
    style: local_3
      ? {
          backgroundImage: `url(${local_3})`,
          backgroundSize: "100% 100%",
        }
      : undefined,
    ...(arg_2
      ? {
          "data-chatinfo-image": true,
        }
      : {}),
  });
};
const local_f7bfcf88_3 = "c_panel";
const local_53939eee = "c_panelOpen";
const local_582c91f4 = "c_inner";
const local_f1c23efb_4 = "c_header";
const local_9d9cf508_3 = "c_title";
const local_cef2dff0_2 = "c_close";
const local_3856b8a2 = "c_profileHeader";
const local_d81dfc8b = "c_profileAvatar";
const local_e0d3c1b6 = "c_profileAvatarFallback";
const local_a61cb35d = "c_profileOnlineDot";
const local_ae76e54e = "c_profileNameRow";
const local_6d5180d2 = "c_profileName";
const local_bc8195f4 = "c_profileUsername";
const local_674c6936 = "c_profileStatus";
const local_a2e82739 = "c_profileStatusOnline";
const local_f78e4c51 = "c_tabs";
const local_6663af16 = "c_tab";
const local_f025fd94 = "c_tabActive";
const local_4d84dbb6_2 = "c_content";
const local_e9ccbd22_4 = "c_list";
const local_2f7b6d32 = "c_mediaGrid";
const local_2b3de73e = "c_mediaCell";
const local_8622247f = "c_playOverlay";
const local_119f77f9_4 = "c_empty";
const local_fae04bcd = "c_mediaCellWrap";
const local_07183dba = "c_showInChat";
const local_3bd8d981 = "c_listRow";
const local_6ce7e725 = "c_showInChatRow";
const local_01b62b99 = "c_listRowBody";
const local_dd77767a = "c_loadMore";
const local_22309f36 = "c_profileLink";
const local_4f4f21e3 = "c_chatActionsTrigger";
const local_f9f89836 = "c_chatActionsMenu";
const local_6cb57cd4 = {
  panel: local_f7bfcf88_3,
  panelOpen: local_53939eee,
  inner: local_582c91f4,
  header: local_f1c23efb_4,
  title: local_9d9cf508_3,
  close: local_cef2dff0_2,
  profileHeader: local_3856b8a2,
  profileAvatar: local_d81dfc8b,
  profileAvatarFallback: local_e0d3c1b6,
  profileOnlineDot: local_a61cb35d,
  profileNameRow: local_ae76e54e,
  profileName: local_6d5180d2,
  profileUsername: local_bc8195f4,
  profileStatus: local_674c6936,
  profileStatusOnline: local_a2e82739,
  tabs: local_f78e4c51,
  tab: local_6663af16,
  tabActive: local_f025fd94,
  content: local_4d84dbb6_2,
  list: local_e9ccbd22_4,
  mediaGrid: local_2f7b6d32,
  mediaCell: local_2b3de73e,
  playOverlay: local_8622247f,
  empty: local_119f77f9_4,
  mediaCellWrap: local_fae04bcd,
  showInChat: local_07183dba,
  listRow: local_3bd8d981,
  showInChatRow: local_6ce7e725,
  listRowBody: local_01b62b99,
  loadMore: local_dd77767a,
  profileLink: local_22309f36,
  chatActionsTrigger: local_4f4f21e3,
  chatActionsMenu: local_f9f89836,
};
const local_77a56be1 = ({ size: arg = 15 }) =>
  imported_2("svg", {
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": "true",
    children: [
      imported_2("path", {
        d: "M21 11.5a8.5 8.5 0 0 1-8.5 8.5 8.4 8.4 0 0 1-3.4-.7L4 21l1.7-4.1a8.5 8.5 0 1 1 15.3-5.4z",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinejoin: "round",
      }),
      imported_2("path", {
        d: "M9 11.5h5.5M12 8.8l2.7 2.7-2.7 2.7",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
    ],
  });
const local_6358d3cb = ({ thumbhash: arg }) => {
  const local = imported_5(() => imported_6(arg), [arg]);
  return imported_2("div", {
    style: {
      width: "100%",
      height: "100%",
      display: "block",
      ...(local
        ? {
            backgroundImage: `url(${local})`,
            backgroundSize: "100% 100%",
          }
        : {}),
    },
  });
};
function fn_7de513f6({ items: arg, onShowInChat: arg_2, scrollRoot: arg_3 }) {
  const local = imported_57((arg) => arg.open);
  const local_2 = imported_64((arg) => arg.open);
  const local_3 = imported_4(imported_62()).current;
  const local_4 = imported_4(null);
  const local_5 = arg.filter((arg) => arg.att.type === "image");
  const local_6 = (arg, arg_2) => {
    if (!imported_59(local_3)) {
      return;
    }
    const local = imported_60(arg_2);
    const local_2 = Math.max(0, local_5.indexOf(arg));
    const local_3 = (arg) => {
      if (
        !imported_59(local_3) ||
        matchMedia("(hover: hover) and (pointer: fine)").matches
      ) {
        return null;
      }
      const local = local_4.current;
      if (!local) {
        return null;
      }
      const local_2 = local.querySelectorAll("[data-chatinfo-image]")[arg];
      if (local_2) {
        return (
          local_2.scrollIntoView({
            behavior: "instant",
            block: "nearest",
          }),
          imported_60(local_2, arg_3.current)
        );
      }
      return null;
    };
    const local_4 = imported_9.getState().activeChatId;
    local(
      imported_61(
        local_4,
        local_5.map((arg) => ({
          id: arg.key,
          sourceMessageId: arg.messageId,
          name: arg.att.name,
          fileId: arg.att.id || undefined,
          url: arg.att.url,
          thumbUrl: arg.att.thumbUrl,
          thumbhash: arg.att.thumbhash,
          width: arg.att.width,
          height: arg.att.height,
        })),
      ),
      local_2,
      local,
      local_3,
      {
        zoomable: true,
      },
    );
  };
  return imported_2("div", {
    className: local_6cb57cd4.mediaGrid,
    ref: local_4,
    children: arg.map((arg) =>
      imported_2(
        "div",
        {
          "data-chatinfo-message": arg.messageId,
          className: local_6cb57cd4.mediaCellWrap,
          children: [
            arg.att.type === "image"
              ? imported_2("button", {
                  type: "button",
                  "aria-label": "Открыть изображение",
                  className: local_6cb57cd4.mediaCell,
                  onClick: (arg) => {
                    if (!imported_59(local_3)) {
                      return;
                    }
                    const local = arg.currentTarget.querySelector("img");
                    local_6(arg, local ?? arg.currentTarget);
                  },
                  children: imported_2(local_b97a064a, {
                    att: arg.att,
                    dataAttr: true,
                  }),
                })
              : imported_2("button", {
                  type: "button",
                  "aria-label": "Открыть видео",
                  className: local_6cb57cd4.mediaCell,
                  onClick: (arg) => {
                    if (!imported_59(local_3)) {
                      return;
                    }
                    const local = arg.att;
                    const local_2 = arg.currentTarget;
                    const local_3 = imported_60(local_2, arg_3.current);
                    const local_4 =
                      imported_128(
                        local.id || undefined,
                        local.thumbUrl ?? "",
                      ) ?? imported_6(local.thumbhash);
                    const local_5 = imported_9.getState().activeChatId;
                    imported_68(local_5, local.id, local.url)
                      .then((arg) => {
                        if (imported_59(local_3)) {
                          local_2({
                            source: local_5
                              ? {
                                  chatId: local_5,
                                  messageId: arg.messageId,
                                }
                              : undefined,
                            url: arg,
                            resolveUrl: async () => {
                              if (imported_59(local_3)) {
                                return imported_68(local_5, local.id, arg);
                              }
                              return null;
                            },
                            width: local.width,
                            height: local.height,
                            poster: local_4,
                            sourceRect: local_3,
                            resolveCloseRect: () => {
                              if (imported_59(local_3)) {
                                return imported_60(local_2, arg_3.current);
                              }
                              return null;
                            },
                          });
                        }
                      })
                      .catch(() => {});
                  },
                  children: [
                    arg.att.thumbUrl
                      ? imported_2(local_b97a064a, {
                          att: arg.att,
                        })
                      : imported_2(local_6358d3cb, {
                          thumbhash: arg.att.thumbhash,
                        }),
                    imported_2("span", {
                      className: local_6cb57cd4.playOverlay,
                      children: imported_2(imported_66, {}),
                    }),
                  ],
                }),
            imported_2("button", {
              type: "button",
              className: local_6cb57cd4.showInChat,
              title: "Показать в чате",
              "aria-label": "Показать в чате",
              onClick: () => arg_2(arg.messageId),
              children: imported_2(local_77a56be1, {
                size: 13,
              }),
            }),
          ],
        },
        arg.key,
      ),
    ),
  });
}
const local_5f914d9c = imported_84(() =>
  imported_86(
    () => import("./adc79afafc13dac21fc.js"),
    local_a5e7a5af([4, 1, 2, 5]),
  ).then((arg) => ({
    default: arg.ConfirmModal,
  })),
);
const local_b3028dd7 = imported_84(() =>
  imported_86(
    () => import("./a80e192bc1d4f534241.js"),
    local_a5e7a5af([6, 1, 2, 7, 8]),
  ).then((arg) => ({
    default: arg.ReportModal,
  })),
);
function fn_00bdb2d2({ chat: arg, profile: arg_2 }) {
  const local = imported_38()?.id;
  const [local_2, local_3] = imported_3(null);
  const [local_4, local_5] = imported_3(false);
  const [local_6, local_7] = imported_3(null);
  const [local_8, local_9] = imported_3(false);
  const [local_10, local_11] = imported_3(null);
  const local_12 = imported_4(null);
  const local_13 = imported_4(null);
  const local_14 = imported_4(true);
  imported_7(
    () => () => {
      local_14.current = false;
    },
    [],
  );
  const local_15 = imported_14(() => {
    local_11(null);
    local_12.current?.focus({
      preventScroll: true,
    });
  }, []);
  const {
    closing: local_16,
    requestClose: local_17,
    cancelClose: local_18,
  } = fn_b6b32acb({
    open: !!local_10,
    onClosed: local_15,
  });
  const local_19 = fn_c96beb9e({
    open: !!local_10,
    interactive: !local_16,
    point: local_10,
    menuRef: local_13,
    onClose: local_17,
  });
  imported_7(() => {
    local_19?.visible &&
      !local_16 &&
      local_13.current?.querySelector("button:not(:disabled)")?.focus({
        preventScroll: true,
      });
  }, [local_19?.visible, local_16]);
  if (!arg) {
    return null;
  }
  const local_20 = arg.other_user_id;
  const local_21 =
    arg.chat_type === 0 &&
    !!local_20 &&
    local_20 !== local &&
    !imported_129(arg) &&
    !arg.other_user_deleted &&
    !arg_2?.isDeleted;
  const local_22 = local_6 ?? arg_2?.interaction?.isBlocking ?? false;
  const local_23 = imported_18();
  const local_24 = () => {
    const local = imported_9.getState();
    return (
      local_14.current &&
      imported_17(local_23) &&
      (arg.chat_id
        ? local.activeChatId === arg.chat_id
        : !local.activeChatId && local.draftUser?.id === local_20)
    );
  };
  const local_25 = () => {
    const local = local_12.current?.getBoundingClientRect();
    if (local) {
      local_18();
      local_11({
        x: local.right,
        y: local.bottom + 6,
      });
      local_9(false);
      if (local_21 && local_20) {
        imported_42
          .getProfileByUsername(local_20, {
            force: true,
            silent: true,
          })
          .then((arg) => {
            if (local_24()) {
              local_9(
                arg.hasNuksta === false &&
                  arg.subscription?.isActive !== true &&
                  !arg.isDeleted,
              );
            }
          })
          .catch(() => {});
      }
    }
  };
  const local_26 = (arg) => {
    local_11(null);
    if (local_24()) {
      arg();
    }
  };
  const local_27 = async () => {
    if (!(local_4 || !local_24())) {
      local_5(true);
      try {
        await imported_9.getState().toggleMuted(arg.chat_id);
      } finally {
        if (local_24()) {
          local_5(false);
        }
      }
    }
  };
  const local_28 = async () => {
    if (!(!local_20 || !local_24())) {
      try {
        if (local_22) {
          await imported_44.unblockUser(local_20);
        } else {
          await imported_44.blockUser(local_20);
        }
        if (local_24()) {
          local_7(!local_22);
          local_a3c1aa31.dispatchEvent(
            new CustomEvent("itd:message-access-changed", {
              detail: local_20,
            }),
          );
        }
      } catch (error) {
        if (local_24()) {
          imported_26.error("Не удалось изменить блокировку");
        }
        throw error;
      }
    }
  };
  const local_29 = (arg, arg_2, arg_3 = false) =>
    imported_2("button", {
      role: "menuitem",
      type: "button",
      className: local_2d84c379.item,
      disabled: arg_3,
      onClick: () => local_26(arg_2),
      children: arg,
    });
  return imported_2(imported_22, {
    children: [
      imported_2("button", {
        ref: local_12,
        type: "button",
        className: local_6cb57cd4.chatActionsTrigger,
        "aria-label": "Действия с чатом",
        "aria-haspopup": "menu",
        "aria-expanded": !!local_10 && !local_16,
        onClick: local_25,
        children: imported_2("svg", {
          width: "20",
          height: "20",
          viewBox: "0 0 24 24",
          fill: "currentColor",
          "aria-hidden": "true",
          children: [
            imported_2("circle", {
              cx: "5",
              cy: "12",
              r: "2",
            }),
            imported_2("circle", {
              cx: "12",
              cy: "12",
              r: "2",
            }),
            imported_2("circle", {
              cx: "19",
              cy: "12",
              r: "2",
            }),
          ],
        }),
      }),
      local_10 &&
        local_19 &&
        imported_11(
          imported_2("div", {
            ref: local_13,
            role: "menu",
            "aria-label": "Действия с чатом",
            "aria-hidden": local_16 || !local_19.visible,
            inert: local_16 || !local_19.visible,
            className: `${local_2d84c379.menu} ${local_16 ? local_2d84c379.menuOut : local_19.visible ? local_2d84c379.menuIn : ""} ${local_6cb57cd4.chatActionsMenu}`,
            style: {
              position: "fixed",
              top: local_19.top,
              left: local_19.left,
              maxHeight: local_19.maxHeight,
              visibility: local_19.visible ? "visible" : "hidden",
              transformOrigin: local_19.origin,
              zIndex: 1000,
            },
            onKeyDown: (arg) => {
              if (
                !["ArrowDown", "ArrowUp", "Home", "End", "Tab"].includes(
                  arg.key,
                )
              ) {
                return;
              }
              const local = [
                ...local_13.current.querySelectorAll("button:not(:disabled)"),
              ];
              if (!local.length) {
                return;
              }
              const local_2 = local.indexOf(document.activeElement);
              const local_3 =
                arg.key === "Home"
                  ? 0
                  : arg.key === "End"
                    ? local.length - 1
                    : (local_2 +
                        (arg.key === "ArrowUp" ||
                        (arg.key === "Tab" && arg.shiftKey)
                          ? -1
                          : 1) +
                        local.length) %
                      local.length;
              arg.preventDefault();
              local[local_3]?.focus({
                preventScroll: true,
              });
            },
            children: [
              arg_2?.username &&
                !arg_2.isDeleted &&
                local_29("Открыть профиль", () =>
                  imported_24(`/@${encodeURIComponent(arg_2.username)}`),
                ),
              arg.chat_id &&
                local_29(
                  arg.is_muted
                    ? "Включить уведомления"
                    : "Выключить уведомления",
                  () => {
                    local_27();
                  },
                  local_4,
                ),
              local_21 &&
                local_29(
                  "Подарить НУКСТУ",
                  () => {
                    if (local_8) {
                      local_a3c1aa31.dispatchEvent(
                        new CustomEvent(local_a287fe6e, {
                          detail: `https://xn--d1ah4a.com/chats?gift=${local_20}`,
                        }),
                      );
                    }
                  },
                  !local_8,
                ),
              local_21 &&
                local_29(local_22 ? "Разблокировать" : "Заблокировать", () =>
                  local_3("block"),
                ),
              local_21 &&
                local_29("Пожаловаться на пользователя", () =>
                  local_3("report"),
                ),
            ],
          }),
          document.body,
        ),
      local_2 &&
        imported_2(imported_85, {
          fallback: null,
          children:
            local_2 === "report" && local_20
              ? imported_2(local_b3028dd7, {
                  targetType: "user",
                  targetId: local_20,
                  onClose: () => local_3(null),
                })
              : imported_2(local_5f914d9c, {
                  title: local_22
                    ? "Разблокировать пользователя?"
                    : "Заблокировать пользователя?",
                  message: local_22
                    ? "Пользователь снова сможет писать вам, если это разрешено настройками приватности."
                    : "Пользователь не сможет писать вам. История переписки сохранится.",
                  confirmText: local_22 ? "Разблокировать" : "Заблокировать",
                  danger: !local_22,
                  onConfirm: local_28,
                  onClose: () => local_3(null),
                }),
        }),
    ],
  });
}
function fn_30cb43ff({ chatDto: arg, profile: arg_2 }) {
  const local = imported_129(arg);
  const local_2 = arg?.other_user_deleted === true || arg_2?.isDeleted === true;
  const local_3 =
    arg && arg.chat_type === 0 ? (arg.other_user_id ?? null) : null;
  const local_4 = imported_9((arg) => {
    if (local_3) {
      return arg.onlineUsers.has(local_3);
    }
    return false;
  });
  const local_5 = imported_9((arg) => arg.wsConnected);
  const local_6 = !!arg && arg.chat_type !== 0;
  const local_7 = local
    ? "ИТД"
    : local_2
      ? "Удалённый аккаунт"
      : arg_2?.displayName || arg?.title || (local_6 ? "Группа" : "Чат");
  const local_8 = local
    ? imported_53
    : local_2
      ? null
      : (arg_2?.username ?? null);
  const local_9 = !local && !local_2 && imported_130(local_5, local_4);
  const { avatar: local_10, avatarEmoji: local_11 } = local
    ? {
        avatar: imported_19,
        avatarEmoji: undefined,
      }
    : local_2
      ? {
          avatar: undefined,
          avatarEmoji: "👤",
        }
      : imported_51(arg_2?.avatar, arg?.avatar);
  const local_12 = local
    ? "Системные уведомления"
    : local_2
      ? "Аккаунт удалён"
      : local_6
        ? "Группа"
        : local_5
          ? local_9
            ? "в сети"
            : imported_145(arg_2?.lastSeen, arg_2?.gender)
          : "Соединение...";
  const local_13 = imported_14(() => {
    if (local_8) {
      imported_24(`/@${local_8}`);
    }
  }, [local_8]);
  return imported_2("div", {
    className: local_6cb57cd4.profileHeader,
    children: [
      imported_2("button", {
        type: "button",
        className: `${local_6cb57cd4.profileAvatar} ${local_6cb57cd4.profileLink}`,
        onClick: local_13,
        disabled: !local_8,
        "aria-label": "Открыть профиль",
        children: [
          imported_2(fn_24788646, {
            src: local_10,
            emoji: local_11,
            name: local_7,
            fallbackClass: local_6cb57cd4.profileAvatarFallback,
          }),
          !local_6 &&
            local_9 &&
            imported_2("span", {
              className: local_6cb57cd4.profileOnlineDot,
            }),
        ],
      }),
      imported_2("div", {
        className: local_6cb57cd4.profileNameRow,
        children: [
          imported_2("button", {
            type: "button",
            className: `${local_6cb57cd4.profileName} ${local_6cb57cd4.profileLink}`,
            onClick: local_13,
            disabled: !local_8,
            children: imported_2(imported_20, {
              userId:
                local || local_2 || local_6
                  ? undefined
                  : (local_3 ?? undefined),
              name: local_7,
              size: "md",
              verified:
                local || (!local_2 && (arg_2?.verified ?? arg_2?.isVerified)),
              pin: local_2 || local ? null : arg_2?.pin,
              hasNuksta: !local && arg_2?.hasNuksta,
            }),
          }),
          imported_2(
            fn_00bdb2d2,
            {
              chat: arg,
              profile: arg_2,
            },
            arg?.chat_id || arg?.other_user_id,
          ),
        ],
      }),
      local_8 &&
        imported_2("button", {
          type: "button",
          className: `${local_6cb57cd4.profileUsername} ${local_6cb57cd4.profileLink}`,
          onClick: local_13,
          children: ["@", local_8],
        }),
      imported_2("span", {
        className: `${local_6cb57cd4.profileStatus} ${!local_6 && local_9 ? local_6cb57cd4.profileStatusOnline : ""}`,
        children: local_12,
      }),
    ],
  });
}
const local_fa7069a7 = [
  {
    key: "media",
    label: "Медиа",
  },
  {
    key: "files",
    label: "Файлы",
  },
  {
    key: "music",
    label: "Музыка",
  },
  {
    key: "voice",
    label: "Голосовые",
  },
];
const local_d968b24d = {
  media: 0,
  files: 1,
  music: 2,
  voice: 3,
};
const local_f06debfc_31 = 40;
const local_3a8c9153 = {
  media: "Нет медиа",
  files: "Нет файлов",
  music: "Нет музыки",
  voice: "Нет голосовых",
};
function fn_d8fe4206() {
  const local = imported_4(null);
  const local_2 = imported_4(true);
  imported_7(
    () => () => {
      local_2.current = false;
    },
    [],
  );
  const local_3 = imported_9((arg) => arg.infoPanelOpen);
  const local_4 = imported_9((arg) => arg.infoPanelTab);
  const local_5 = imported_9((arg) => arg.setInfoPanelTab);
  const local_6 = imported_9((arg) => arg.closeInfoPanel);
  const local_7 = imported_9((arg) => arg.activeChatId);
  const local_8 = imported_4({
    open: local_3,
    chatId: local_7,
    tab: local_4,
  });
  local_8.current = {
    open: local_3,
    chatId: local_7,
    tab: local_4,
  };
  const local_9 = imported_9((arg) => arg.jumpToMessage);
  const local_10 = imported_9((arg) => {
    if (arg.activeChatId) {
      return arg.chats.find((arg) => arg.chat_id === arg.activeChatId) ?? null;
    }
    return null;
  });
  const local_11 = imported_9((arg) => arg.draftUser);
  const local_12 =
    local_10 ??
    (!local_7 && local_11
      ? {
          chat_id: "",
          chat_type: 0,
          other_user_id: local_11.id,
          other_user_deleted: local_11.deleted,
          title: local_11.name,
          avatar: local_11.avatar ?? local_11.avatarEmoji ?? null,
          last_message: null,
          other_read_message_id: null,
          unread_count: 0,
          is_pinned: false,
          is_muted: false,
        }
      : null);
  const local_13 =
    local_12 && local_12.chat_type === 0
      ? (local_12.other_user_id ?? null)
      : null;
  const local_14 = imported_144(
    local_13,
    local_3 && local_12?.other_user_deleted !== true,
  );
  const local_15 = local_3;
  const [local_16, local_17] = imported_3(local_3);
  imported_10(() => {
    if (!local_3) {
      return;
    }
    const local =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const local_2 = location.href;
    const local_3 = crypto.randomUUID();
    history.pushState(
      {
        ...history.state,
        itdChatInfo: local_3,
      },
      "",
      local_2,
    );
    const local_4 = () => {
      if (history.state?.itdChatInfo !== local_3) {
        local_6();
      }
    };
    const local_5 = (arg) => {
      if (!(arg.defaultPrevented || arg.isComposing)) {
        if (arg.key === "Escape") {
          arg.preventDefault();
          arg.stopPropagation();
          local_6();
        } else if (
          arg.key === "Tab" &&
          matchMedia("(max-width: 1173px)").matches
        ) {
          const local = [
            ...(local.current?.querySelectorAll(
              'button:not(:disabled),a[href],[tabindex="0"]',
            ) ?? []),
          ].filter((arg) => arg.getClientRects().length > 0);
          const local_2 = local[0];
          const local_3 = local.at(-1);
          if (
            local_2 &&
            local_3 &&
            (arg.shiftKey
              ? document.activeElement === local_2
              : document.activeElement === local_3)
          ) {
            arg.preventDefault();
            (arg.shiftKey ? local_3 : local_2).focus();
          }
        }
      }
    };
    const local_6 = requestAnimationFrame(() =>
      local.current?.querySelector("button")?.focus({
        preventScroll: true,
      }),
    );
    local_a3c1aa31.addEventListener("popstate", local_4);
    local_a3c1aa31.addEventListener("keydown", local_5);
    return () => {
      cancelAnimationFrame(local_6);
      local_a3c1aa31.removeEventListener("popstate", local_4);
      local_a3c1aa31.removeEventListener("keydown", local_5);
      if (location.href === local_2 && history.state?.itdChatInfo === local_3) {
        history.back();
      }
      if (
        local?.isConnected &&
        (!document.activeElement ||
          document.activeElement === document.body ||
          local.current?.contains(document.activeElement))
      ) {
        local.focus({
          preventScroll: true,
        });
      }
    };
  }, [local_3, local_6]);
  imported_10(() => {
    if (local_3) {
      local_17(true);
      return;
    }
    const local = local_a3c1aa31.setTimeout(() => local_17(false), 340);
    return () => clearTimeout(local);
  }, [local_3]);
  const [local_18, local_19] = imported_3({});
  const local_20 = imported_4(local_18);
  local_20.current = local_18;
  const local_21 = imported_4(new Map());
  const local_22 = imported_14(async (arg, arg_2, arg_3) => {
    const local = imported_18();
    const local_2 = `${arg}:${arg_2}`;
    const local_3 = (local_21.current.get(local_2) ?? 0) + 1;
    local_21.current.set(local_2, local_3);
    const local_4 = () =>
      local_2.current &&
      imported_17(local) &&
      local_21.current.get(local_2) === local_3 &&
      local_8.current.open &&
      local_8.current.chatId === arg &&
      local_8.current.tab === arg_2;
    local_19((arg) => ({
      ...arg,
      [local_2]: {
        items: arg[local_2]?.items ?? [],
        nextBefore: arg[local_2]?.nextBefore ?? null,
        status: "loading",
      },
    }));
    try {
      const local = arg_3
        ? local_f06debfc_31
        : Math.max(
            local_f06debfc_31,
            local_20.current[local_2]?.items.length ?? 0,
          );
      const local_2 = [];
      const local_3 = new Set();
      let local_4 = arg_3 ?? undefined;
      let local_5 = null;
      const local_6 = Math.ceil(local / local_f06debfc_31) + 4;
      for (let local = 0; local < local_6; local++) {
        if (!local_4()) {
          return;
        }
        const local = await imported_25.getChatMedia(
          arg,
          local_d968b24d[arg_2],
          {
            before: local_4,
            limit: local_f06debfc_31,
          },
        );
        if (!local_4()) {
          return;
        }
        for (const local of local.items) {
          imported_131([local.file]);
          local_2.push({
            key: `${local.message_id}:${local.file.fileId}`,
            messageId: local.message_id,
            att: imported_132(local.file),
          });
        }
        local_5 = local.next_before;
        if (arg_3 || local_2.length >= local || !local_5) {
          break;
        }
        if (local_3.has(local_5) || local === local_6 - 1) {
          throw Error("Media pagination did not advance");
        }
        local_3.add(local_5);
        local_4 = local_5;
      }
      local_19((arg) => {
        const local = arg[local_2]?.items ?? [];
        const local_2 = arg_3 ? local : [];
        const local_3 = new Set(local_2.map((arg) => arg.key));
        return {
          ...arg,
          [local_2]: {
            items: [
              ...local_2,
              ...local_2.filter((arg) => {
                if (local_3.has(arg.key)) {
                  return false;
                }
                return (local_3.add(arg.key), true);
              }),
            ],
            nextBefore: local_5,
            status: "ready",
          },
        };
      });
    } catch {
      if (!local_4()) {
        return;
      }
      local_19((arg) => ({
        ...arg,
        [local_2]: {
          items: arg[local_2]?.items ?? [],
          nextBefore: arg[local_2]?.nextBefore ?? null,
          status: "error",
        },
      }));
    }
  }, []);
  imported_7(() => {
    if (!(!local_3 || !local_7)) {
      local_22(local_7, local_4, null);
    }
  }, [local_3, local_7, local_4, local_22]);
  imported_7(() => {
    if (!(!local_3 || !local_7)) {
      return imported_47(local_7, (arg) => {
        if (arg?.type !== "message_edited") {
          if (
            arg?.type === "message_deleted" ||
            arg?.type === "messages_deleted"
          ) {
            const local = new Set(
              arg.message_ids ?? (arg.message_id ? [arg.message_id] : []),
            );
            const local_2 = `${local_7}:${local_4}`;
            local_21.current.set(
              local_2,
              (local_21.current.get(local_2) ?? 0) + 1,
            );
            local_19((arg) => {
              if (arg[local_2]) {
                return {
                  ...arg,
                  [local_2]: {
                    ...arg[local_2],
                    items: arg[local_2].items.filter(
                      (arg) => !local.has(arg.messageId),
                    ),
                    status: "ready",
                  },
                };
              }
              return arg;
            });
            return;
          }
          local_22(local_7, local_4, null);
        }
      });
    }
  }, [local_3, local_7, local_4, local_22]);
  const local_23 = local_7 ? local_18[`${local_7}:${local_4}`] : undefined;
  const local_24 = local_23?.items ?? [];
  const local_25 = local_23?.status === "loading";
  const local_26 = imported_14(
    (arg) => {
      const local = imported_9.getState().activeChatId;
      if (local) {
        local_9(local, arg);
      }
    },
    [local_9],
  );
  const local_27 = () => {
    if (local_7 && local_23?.nextBefore && !local_25) {
      local_22(local_7, local_4, local_23.nextBefore);
    }
  };
  const local_28 = () => {
    if (local_7 && !local_25) {
      local_22(local_7, local_4, null);
    }
  };
  const local_29 = imported_4(null);
  const local_30 = () => {
    const local = local_29.current;
    if (!local) {
      return;
    }
    if (local.scrollHeight - local.scrollTop - local.clientHeight < 200) {
      local_27();
    }
  };
  imported_7(() => {
    const local = local_29.current;
    !local ||
      !local_7 ||
      !local_23 ||
      local_23.status !== "ready" ||
      !local_23.nextBefore ||
      (local.scrollHeight <= local.clientHeight + 40 &&
        local_22(local_7, local_4, local_23.nextBefore));
  }, [local_23, local_7, local_4, local_22]);
  const local_31 = local_24.filter(
    (arg) => arg.att.type === "image" || arg.att.type === "video",
  );
  const local_32 = imported_4(null);
  const local_33 = (arg) => {
    const local = arg.touches[0];
    local_32.current = {
      x: local.clientX,
      y: local.clientY,
    };
  };
  const local_34 = (arg) => {
    const local = local_32.current;
    if (!local) {
      return;
    }
    const local_2 = arg.touches[0];
    const local_3 = local_2.clientX - local.x;
    const local_4 = local_2.clientY - local.y;
    if (local_3 > 60 && Math.abs(local_4) < local_3 * 0.6) {
      local_32.current = null;
      local_6();
    }
  };
  const local_35 = () => {
    local_32.current = null;
  };
  return imported_2("aside", {
    ref: local,
    "aria-label": "Информация о чате",
    "aria-hidden": !local_15,
    inert: !local_15,
    className: `${local_6cb57cd4.panel} ${local_15 ? local_6cb57cd4.panelOpen : ""}`,
    onTouchStart: local_33,
    onTouchMove: local_34,
    onTouchEnd: local_35,
    children:
      local_16 &&
      imported_2("div", {
        className: local_6cb57cd4.inner,
        children: [
          imported_2("div", {
            className: local_6cb57cd4.header,
            children: [
              imported_2("span", {
                className: local_6cb57cd4.title,
                children: "Информация о чате",
              }),
              imported_2("button", {
                type: "button",
                className: local_6cb57cd4.close,
                onClick: local_6,
                "aria-label": "Закрыть",
                children: imported_2(imported_8, {
                  size: 20,
                }),
              }),
            ],
          }),
          imported_2(fn_30cb43ff, {
            chatDto: local_12,
            profile: local_14,
          }),
          imported_2("div", {
            className: local_6cb57cd4.tabs,
            role: "group",
            "aria-label": "Вложения чата",
            children: local_fa7069a7.map((arg) =>
              imported_2(
                "button",
                {
                  type: "button",
                  "aria-pressed": local_4 === arg.key,
                  className: `${local_6cb57cd4.tab} ${local_4 === arg.key ? local_6cb57cd4.tabActive : ""}`,
                  onClick: () => local_5(arg.key),
                  children: arg.label,
                },
                arg.key,
              ),
            ),
          }),
          imported_2("div", {
            className: local_6cb57cd4.content,
            ref: local_29,
            onScroll: local_30,
            children:
              local_24.length === 0
                ? local_25
                  ? null
                  : local_23?.status === "error"
                    ? imported_2("div", {
                        className: local_6cb57cd4.empty,
                        children: [
                          "Не удалось загрузить",
                          imported_2("button", {
                            type: "button",
                            className: local_6cb57cd4.loadMore,
                            onClick: local_28,
                            children: "Повторить",
                          }),
                        ],
                      })
                    : imported_2("div", {
                        className: local_6cb57cd4.empty,
                        children: local_3a8c9153[local_4],
                      })
                : imported_2(imported_22, {
                    children: [
                      local_4 === "media"
                        ? imported_2(fn_7de513f6, {
                            items: local_31,
                            onShowInChat: local_26,
                            scrollRoot: local_29,
                          })
                        : imported_2("div", {
                            className: local_6cb57cd4.list,
                            children: local_24.map((arg) =>
                              imported_2(
                                "div",
                                {
                                  className: local_6cb57cd4.listRow,
                                  children: [
                                    imported_2("div", {
                                      className: local_6cb57cd4.listRowBody,
                                      children: [
                                        arg.att.type === "file" &&
                                          imported_2(local_7f56a702, {
                                            id: arg.att.id,
                                            url: arg.att.url,
                                            name: arg.att.name,
                                            mime: arg.att.mime,
                                            size: arg.att.size,
                                          }),
                                        arg.att.type === "audio" &&
                                          imported_2(fn_bd429082, {
                                            messageId: arg.messageId,
                                            id: arg.att.id,
                                            url: arg.att.url,
                                            name: arg.att.name,
                                            size: arg.att.size,
                                            durationMs: arg.att.durationMs,
                                          }),
                                        arg.att.type === "voice" &&
                                          imported_2(local_f48e8bf7, {
                                            messageId: arg.messageId,
                                            id: arg.att.id,
                                            url: arg.att.url,
                                            duration: arg.att.duration,
                                            size: arg.att.size,
                                            levels: arg.att.levels,
                                          }),
                                      ],
                                    }),
                                    imported_2("button", {
                                      type: "button",
                                      className: local_6cb57cd4.showInChatRow,
                                      title: "Показать в чате",
                                      "aria-label": "Показать в чате",
                                      onClick: () => local_26(arg.messageId),
                                      children: imported_2(local_77a56be1, {}),
                                    }),
                                  ],
                                },
                                arg.key,
                              ),
                            ),
                          }),
                      local_23?.status === "error" &&
                        imported_2("div", {
                          className: local_6cb57cd4.empty,
                          children: [
                            "Не удалось загрузить",
                            imported_2("button", {
                              type: "button",
                              className: local_6cb57cd4.loadMore,
                              onClick: local_28,
                              children: "Повторить",
                            }),
                          ],
                        }),
                    ],
                  }),
          }),
        ],
      }),
  });
}
function fn_3aa03123({ gift: arg, subscription: arg_2 }) {
  const local = imported_38();
  const local_2 = local?.id;
  const [local_3, local_4] = imported_3(null);
  const local_5 = imported_4(0);
  imported_7(() => {
    let local = true;
    local_4(null);
    local_5.current++;
    const local_2 = async (arg) => {
      const local = fn_c74683f9(arg);
      const local_2 = ++local_5.current;
      const local_3 = imported_18();
      if (!local || !local_2) {
        return;
      }
      const local_4 = () =>
        local && local_2 === local_5.current && imported_17(local_3);
      const local_5 = new URL(local.href, location.origin).searchParams.get(
        "gift",
      );
      if (!local_5) {
        if (local_4()) {
          local_4("self");
        }
        return;
      }
      if (!(local_5 === local_2 || local_5 === imported_101)) {
        try {
          const local = await imported_42.getProfileByUsername(local_5, {
            force: true,
          });
          if (!local_4()) {
            return;
          }
          if (local.id !== local_5) {
            throw Error("recipient_mismatch");
          }
          local_4({
            id: local.id,
            name: local.displayName || local.username,
            username: local.username,
            avatar: local.avatar,
          });
        } catch {
          if (local_4()) {
            imported_26.error(
              "Не удалось открыть получателя подарка. Попробуйте ещё раз.",
            );
          }
        }
      }
    };
    const local_3 = (arg) => {
      const local = arg.detail;
      if (typeof local === "string") {
        local_2(local);
      }
    };
    local_a3c1aa31.addEventListener(local_a287fe6e, local_3);
    if (arg && arg_2 === undefined) {
      local_2(`https://xn--d1ah4a.com/chats?gift=${encodeURIComponent(arg)}`);
    } else if (arg_2 === "self" && arg === undefined) {
      local_2("https://xn--d1ah4a.com/chats?subscription=self");
    }
    return () => {
      local = false;
      local_5.current++;
      local_a3c1aa31.removeEventListener(local_a287fe6e, local_3);
    };
  }, [local_2, arg, arg_2]);
  const local_6 = () => {
    local_5.current++;
    local_4(null);
    const local = new URL(location.href);
    local.searchParams.delete("gift");
    local.searchParams.delete("subscription");
    history.replaceState(
      history.state,
      "",
      local.pathname + local.search + local.hash,
    );
  };
  if (local_3) {
    return imported_2(imported_85, {
      fallback: null,
      children:
        local_3 === "self"
          ? imported_2(imported_125, {
              isOpen: true,
              onClose: local_6,
            })
          : imported_2(imported_127, {
              isOpen: true,
              recipient: local_3,
              onClose: local_6,
            }),
    });
  }
  return null;
}
function fn_72c96a38(arg, arg_2, arg_3) {
  return new Promise((arg, arg_2) => {
    let local;
    let local_2;
    let local_3 = false;
    const local_4 = (arg) => {
      if (!local_3) {
        local_3 = true;
        local?.();
        clearTimeout(local_2);
        arg_3.removeEventListener("abort", local_5);
        if (arg) {
          arg_2(arg);
        } else {
          arg();
        }
      }
    };
    const local_5 = () =>
      local_4(new DOMException("Chat navigation cancelled", "AbortError"));
    const local_6 = (arg) => {
      if (arg_3.aborted || arg.activeChatId !== arg_2) {
        local_5();
        return;
      }
      if (!arg.openingChat) {
        local_4();
      }
    };
    arg_3.addEventListener("abort", local_5, {
      once: true,
    });
    local = arg.subscribe(local_6);
    local_2 = setTimeout(
      () => local_4(Error("Initial chat load timed out")),
      20000,
    );
    local_6(arg.getState());
  });
}
function fn_90fca568(arg, arg_2, arg_3) {
  const [local, local_2] = imported_3({
    ownerId: arg,
    peerId: arg_2,
    notice: null,
  });
  const [local_3, local_4] = imported_3(0);
  const [local_5, local_6] = imported_3(false);
  const local_7 = `${arg}:${arg_2}`;
  const local_8 = imported_4(local_7);
  imported_10(() => {
    local_8.current = local_7;
    local_6(false);
  }, [local_7]);
  imported_7(() => {
    if (!arg_2 || !arg) {
      return;
    }
    const local = imported_18();
    let local_2 = false;
    let local_3 = false;
    let local_4 = 0;
    let local_5 = 0;
    const local_6 = (arg) =>
      local_2({
        ownerId: arg,
        peerId: arg_2,
        notice: arg,
      });
    const local_7 = () =>
      !local_2 && local_8.current === local_7 && imported_17(local);
    const local_8 = async (arg = false) => {
      if (
        !local_7() ||
        local_3 ||
        document.visibilityState === "hidden" ||
        (!arg && Date.now() - local_5 < 1000)
      ) {
        return;
      }
      local_3 = true;
      local_5 = Date.now();
      const local = local_4;
      try {
        const local = await imported_42.getProfileByUsername(arg_2, {
          force: true,
          silent: true,
        });
        if (!local_7() || local !== local_4) {
          return;
        }
        const local_2 = local.isDeleted === true;
        imported_134({
          ownerId: arg,
          peerId: arg_2,
          session: local,
          displayName: local.displayName,
          deleted: local_2,
          avatar: local.avatar,
        });
        local_6(
          local_2
            ? "deleted"
            : local.interaction?.isBlocking
              ? "me"
              : local.interaction?.isBlockedBy
                ? "them"
                : local.canMessage === false
                  ? "privacy"
                  : null,
        );
      } catch {
      } finally {
        local_3 = false;
      }
    };
    const local_9 = imported_133((arg) => {
      if (!(!local_7() || arg.chatId !== arg_3)) {
        local_4++;
        local_6(arg.notice);
      }
    });
    const local_10 = () => {
      local_8();
    };
    local_8(true);
    const local_11 = imported_146(arg, arg_2, local_10);
    const local_12 = (arg) => {
      if (arg.detail === arg_2) {
        local_4((arg) => arg + 1);
      }
    };
    local_a3c1aa31.addEventListener("itd:message-access-changed", local_12);
    local_a3c1aa31.addEventListener("focus", local_10);
    document.addEventListener("visibilitychange", local_10);
    return () => {
      local_2 = true;
      local_9();
      local_11();
      local_a3c1aa31.removeEventListener(
        "itd:message-access-changed",
        local_12,
      );
      local_a3c1aa31.removeEventListener("focus", local_10);
      document.removeEventListener("visibilitychange", local_10);
    };
  }, [arg, arg_2, arg_3, local_3, local_7]);
  const local_9 = imported_14(async () => {
    if (!arg_2 || local_5) {
      return;
    }
    const local = imported_18();
    local_6(true);
    try {
      await imported_44.unblockUser(arg_2);
      if (local_8.current === local_7 && imported_17(local)) {
        local_4((arg) => arg + 1);
      }
    } catch {
      if (local_8.current === local_7 && imported_17(local)) {
        imported_26.error(
          "Не удалось разблокировать пользователя. Попробуйте снова",
        );
      }
    } finally {
      if (local_8.current === local_7 && imported_17(local)) {
        local_6(false);
      }
    }
  }, [arg_2, local_5, local_7]);
  return {
    notice:
      local.ownerId === arg && local.peerId === arg_2 ? local.notice : null,
    unblock: local_9,
    unblocking: local_5,
  };
}
const local_f1f0d541 = ({
  chatId: arg,
  draftUserId: arg_2,
  gift: arg_3,
  subscription: arg_4,
  message: arg_5,
}) => {
  const local = imported_38();
  const local_2 = local?.id ?? null;
  imported_7(() => {
    if (!local_2) {
      return;
    }
    const local = imported_18();
    let local_2 = true;
    imported_135
      .post(
        "/messenger/entry",
        {},
        {
          skipErrorToast: true,
        },
      )
      .then(async () => {
        if (local_2 && imported_17(local)) {
          await imported_55.getState().fetchProfile();
        }
      })
      .catch(() => {});
    return () => {
      local_2 = false;
    };
  }, [local_2]);
  const local_3 = local?.displayName ?? null;
  const local_4 = imported_4(true);
  const local_5 = imported_4(null);
  imported_10(() => {
    fn_f12343f1(local_2, local_a3c1aa31.location.pathname);
    local_5.current = null;
  }, [local_2, arg_2, arg]);
  const local_6 = (arg, arg_2) => {
    const local = local_2;
    const local_2 = imported_18();
    const local_3 = local_a3c1aa31.location.pathname;
    if (!(
      !local ||
      !local_4.current ||
      imported_55.getState().profile?.id !== local ||
      local_3 !== `/chats/new/${arg_2}`
    )) {
      arg()
        .then((arg) => {
          if (
            !arg ||
            !local ||
            !local_4.current ||
            !imported_17(local_2) ||
            imported_55.getState().profile?.id !== local ||
            local_a3c1aa31.location.pathname !== local_3
          ) {
            return;
          }
          const local = local_5.current;
          if (local?.ownerId === local && local.peerId === arg_2) {
            fn_fa140ee4(
              {
                ownerId: local,
                peerId: arg_2,
                chatId: arg,
              },
              local_2,
            );
          }
          imported_24(`/chats/${arg}`, true);
          fn_f12343f1(
            imported_55.getState().profile?.id,
            local_a3c1aa31.location.pathname,
          );
        })
        .catch(() => {});
    }
  };
  const local_7 = imported_9((arg) => arg.chats);
  const local_8 = imported_9((arg) => arg.activeChatId);
  const local_9 = imported_9((arg) => arg.messagesByChat);
  const local_10 = imported_9((arg) => arg.readCursors);
  const local_11 = imported_9((arg) => arg.onlineUsers);
  const local_12 = imported_9((arg) => arg.draftUser);
  const local_13 = imported_9((arg) => arg.confirmedDraft);
  const local_14 = imported_9((arg) => arg.setActiveChat);
  const local_15 = imported_9((arg) => arg.clearDraft);
  const local_16 = imported_9((arg) => arg.sendMessage);
  const local_17 = imported_9((arg) => arg.sendVoiceMessage);
  const local_18 = imported_9((arg) => arg.retryMessage);
  const local_19 = imported_9((arg) => arg.sendFirstMessage);
  const local_20 = imported_9((arg) => arg.sendFirstVoice);
  const local_21 = imported_9((arg) => arg.sendTyping);
  const local_22 = imported_9((arg) => arg.editMessage);
  const local_23 = imported_9((arg) => arg.deleteMessage);
  const local_24 = imported_9((arg) => arg.bulkDeleteMessages);
  const local_25 = imported_9((arg) => arg.forwardMessages);
  const local_26 = imported_9((arg) => arg.markRead);
  const local_27 = imported_9((arg) => arg.setChatAtLiveBottom);
  const local_28 = imported_9((arg) => arg.loadMoreMessages);
  const local_29 = imported_9((arg) => arg.hasMoreByChat);
  const local_30 = imported_9((arg) => arg.isLoadingMoreByChat);
  const local_31 = imported_9((arg) => arg.olderLoadErrorByChat);
  const local_32 = imported_9((arg) => arg.jumpToMessage);
  const local_33 = imported_9((arg) => arg.loadNewerMessages);
  const local_34 = imported_9((arg) => arg.exitToLatest);
  const local_35 = imported_9((arg) => arg.requestScrollToBottom);
  const local_36 = imported_9((arg) => arg.scrollIntent);
  const local_37 = imported_9((arg) => arg.hasNewerByChat);
  const local_38 = imported_9((arg) => arg.isLoadingNewerByChat);
  const local_39 = imported_9((arg) => arg.init);
  const local_40 = imported_9((arg) => arg.dispose);
  const local_41 = imported_9((arg) => arg.closeInfoPanel);
  const local_42 = imported_9((arg) => arg.infoPanelOpen);
  const local_43 = imported_136();
  imported_7(() => {
    if (local_43) {
      local_41();
    }
  }, [local_43, local_8, local_41]);
  const [local_44, local_45] = imported_3(null);
  const local_46 = imported_4(0);
  const local_47 = imported_4(null);
  imported_7(
    () =>
      imported_35((arg) => {
        const local = arg ?? local_8;
        if (arg.chat_id === local) {
          local_45((arg) => {
            const local = arg?.id ?? local_47.current;
            if (
              arg.type === "history_cleared" ||
              arg.type === "chat_deleted" ||
              (arg.type === "message_deleted" && arg.message_id === local) ||
              (arg.type === "messages_deleted" &&
                local &&
                arg.message_ids?.includes(local))
            ) {
              return (
                local_46.current++,
                (local_47.current = null),
                local && imported_16.saveReplyDraft(local, null),
                null
              );
            }
            return arg;
          });
        }
      }),
    [local_8, arg],
  );
  const local_48 = imported_4(null);
  const local_49 = imported_14((arg) => {
    local_46.current++;
    local_47.current = arg.id;
    local_45(arg);
    imported_16.saveReplyDraft(arg.chatId, arg.id);
    local_48.current?.focus();
  }, []);
  const local_50 = imported_14(() => {
    local_46.current++;
    local_47.current = null;
    local_45(null);
    const local = imported_9.getState().activeChatId;
    if (local) {
      imported_16.saveReplyDraft(local, null);
    }
  }, []);
  const local_51 = imported_14(() => {
    const local = imported_9.getState().activeChatId;
    if (local) {
      local_28(local);
    }
  }, [local_28]);
  const local_52 = imported_14(() => {
    const local = imported_9.getState().activeChatId;
    if (local) {
      local_33(local);
    }
  }, [local_33]);
  const local_53 = imported_14(
    (arg) => {
      const local = imported_9.getState().activeChatId;
      if (local) {
        local_32(local, arg);
      }
    },
    [local_32],
  );
  const local_54 = imported_14(() => {
    const local = imported_9.getState();
    const local_2 = local.activeChatId;
    local_2 &&
      (local.isJumpedByChat[local_2] ? local_34(local_2) : local_35(local_2));
  }, [local_34, local_35]);
  const local_55 = imported_14(
    (arg) => {
      const local = imported_9.getState().activeChatId;
      if (local) {
        local_27(local, arg);
      }
    },
    [local_27],
  );
  imported_7(() => {
    local_4.current = true;
    local_39().catch(() => {});
    return () => {
      local_4.current = false;
      fn_f12343f1(
        imported_55.getState().profile?.id,
        local_a3c1aa31.location.pathname,
      );
      local_40();
    };
  }, []);
  const local_56 = imported_4(true);
  imported_7(() => {
    const local = local_56.current;
    local_56.current = false;
    const local_2 = arg ?? null;
    let local_3 = false;
    const local_4 = new AbortController();
    const local_5 = imported_18();
    const local_6 =
      arg_5 &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-1[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
        arg_5,
      )
        ? arg_5
        : null;
    (async () => {
      if (local_6) {
        try {
          await local_39();
        } catch {
          return;
        }
        if (local_3 || !imported_17(local_5)) {
          return;
        }
      }
      if (
        (local && local_2) ||
        imported_9.getState().activeChatId !== local_2
      ) {
        await local_14(local_2);
        if (local_3 || !imported_17(local_5)) {
          return;
        }
        local_45(null);
      }
      const local = imported_9.getState();
      if (
        local_2 &&
        local.draftUser &&
        (local.confirmedDraft?.chatId !== local_2 ||
          local.messagesStatus[local_2] === "ready")
      ) {
        local_15();
      }
      if (
        local_2 &&
        local_6 &&
        !local_3 &&
        imported_17(local_5) &&
        imported_9.getState().activeChatId === local_2
      ) {
        await fn_72c96a38(imported_9, local_2, local_4.signal);
        if (!local_3 && imported_17(local_5)) {
          await local_32(local_2, local_6);
        }
      }
    })().catch(() => {
      if (!local_3 && imported_17(local_5)) {
        imported_26.error("Не удалось открыть сообщение. Повторите переход");
      }
    });
    return () => {
      local_3 = true;
      local_4.abort();
    };
  }, [arg, arg_5, local_14, local_15, local_32, local_39]);
  imported_7(() => {
    const local = ++local_46.current;
    local_47.current = null;
    local_45(null);
    if (!local_2 || !arg) {
      return;
    }
    const local_2 = arg;
    const local_3 = imported_18();
    const local_4 = () => local_46.current === local && imported_17(local_3);
    (async () => {
      const local = await imported_16.loadReplyDraft(local_2);
      if (!(!local || !local_4())) {
        local_47.current = local;
        try {
          const local = await imported_137(
            local_2,
            () =>
              imported_25.getMessagesAround(local_2, local, 1, {
                skipErrorToast: true,
              }),
            local_4,
          );
          if (!local_4()) {
            return;
          }
          const local_2 = local.messages.find(
            (arg) =>
              arg.message_id === local && !arg.is_deleted && !arg.unavailable,
          );
          if (!local_2) {
            imported_16.saveReplyDraft(local_2, null);
            return;
          }
          const local_3 = imported_9
            .getState()
            .chats.find((arg) => arg.chat_id === local_2);
          local_45(
            imported_138(local_2, local_2, local_2, {
              participants: imported_45(local_3 ?? null, local_2, local_3),
            }),
          );
        } catch (error) {
          if (local_4() && error?.status === 404) {
            local_47.current = null;
            imported_16.saveReplyDraft(local_2, null);
          }
        }
      }
    })();
    return () => {
      local_46.current === local && local_46.current++;
    };
  }, [arg, local_2]);
  imported_7(() => {
    if (!arg_2 || !local_2 || local_12?.id === arg_2) {
      return;
    }
    const local = imported_18();
    const local_2 = local_2;
    let local_3 = false;
    imported_42
      .getProfileByUsername(arg_2, {
        silent: true,
        force: true,
      })
      .then((arg) => {
        if (!(
          local_3 ||
          !imported_17(local) ||
          imported_55.getState().profile?.id !== local_2
        )) {
          imported_9.getState().startDraft({
            id: arg.id,
            name: arg.displayName,
            username: arg.username,
            ...imported_41(arg.avatar),
            verified: arg.isVerified || arg.verified,
          });
        }
      })
      .catch(() => {
        if (!(
          local_3 ||
          !imported_17(local) ||
          imported_55.getState().profile?.id !== local_2
        )) {
          imported_26.error(
            "Не удалось открыть диалог. Попробуйте найти пользователя ещё раз",
          );
          imported_24("/chats", true);
        }
      });
    return () => {
      local_3 = true;
    };
  }, [arg_2, local_12?.id, local_2]);
  imported_7(() => {
    if (
      arg_2 &&
      local_13?.peerId === arg_2 &&
      local_7.some((arg) => arg.chat_id === local_13.chatId)
    ) {
      local_6(() => Promise.resolve(local_13.chatId), arg_2);
    }
  }, [arg_2, local_13, local_7, local_2]);
  const local_57 = imported_5(() => {
    const local = local_7
      .filter((arg) => arg.chat_type !== 0 || arg.other_user_id !== local_2)
      .map((arg) => {
        const local = imported_139(arg, local_11);
        if (local.user.id === local_2) {
          local.user.online = false;
        }
        if (local.lastMessage && arg.last_message) {
          local.lastMessage.isOutgoing = arg.last_message.sender_id === local_2;
          local.lastMessage.isRead =
            !!arg.other_read_message_id &&
            !!arg.last_message.id &&
            imported_104(arg.other_read_message_id, arg.last_message.id);
        }
        return local;
      });
    const local_2 = local.filter((arg) => arg.isPinned);
    const local_3 = local.filter((arg) => !arg.isPinned);
    return [...local_2, ...local_3];
  }, [local_7, local_11, local_2]);
  const local_58 =
    arg_2 && local_13?.peerId === arg_2 ? local_13.chatId : undefined;
  const local_59 = arg ?? local_58 ?? local_8;
  const local_60 = imported_5(
    () => local_57.find((arg) => arg.id === local_59) ?? null,
    [local_57, local_59],
  );
  const local_61 = !!local_60 || (!!arg_2 && local_12?.id === arg_2);
  const local_62 = imported_5(
    () => local_7.find((arg) => arg.chat_id === local_59) ?? null,
    [local_7, local_59],
  );
  const local_63 = imported_5(
    () => imported_45(local_62, local_2, local_3),
    [local_62, local_2, local_3],
  );
  const local_64 = imported_5(() => {
    if (!local_59) {
      return [];
    }
    const local = local_9[local_59] ?? [];
    const local_2 = local_10[local_59] ?? {};
    let local_3 = null;
    for (const [local, local_2] of Object.entries(local_2)) {
      if (local !== local_2 && (!local_3 || imported_104(local_2, local_3))) {
        local_3 = local_2;
      }
    }
    const local_4 = new Map();
    for (const local of local) {
      local_4.set(local.message_id, local);
    }
    const local_5 = (arg) => local_4.get(arg);
    return local
      .map((arg) => {
        const local = imported_138(arg, local_59, local_2, {
          resolveOriginal: local_5,
          participants: local_63,
        });
        if (local.isOutgoing && local_3) {
          local.isRead = imported_140(arg.message_id, local_3);
        }
        return local;
      })
      .reverse();
  }, [local_59, local_9, local_10, local_2, local_63]);
  const local_65 = !!arg_2;
  const local_66 = imported_5(() => {
    if (local_65 && local_12) {
      return {
        id: "",
        user: local_12,
        isGroup: false,
      };
    }
    return null;
  }, [local_65, local_12]);
  const local_67 = imported_5(() => {
    if (!local_65 || !arg_2) {
      return [];
    }
    return (local_9[`draft:${arg_2}`] ?? [])
      .map((arg) =>
        imported_138(arg, "", local_2, {
          participants: local_63,
        }),
      )
      .reverse();
  }, [local_65, arg_2, local_9, local_2, local_63]);
  const local_68 = local_65 && !local_58 ? local_66 : (local_60 ?? local_66);
  const local_69 = local_65 && !local_58 ? local_67 : local_64;
  const local_70 = imported_9((arg) => arg.messagesStatus);
  const local_71 = imported_9((arg) => arg.openingChat);
  const local_72 = imported_9((arg) => {
    if (local_8) {
      return arg.firstUnreadByChat[local_8];
    }
  });
  const local_73 =
    local_65 ||
    (local_13?.chatId === local_59 && local_69.length > 0) ||
    (!!local_59 && !local_71 && local_70[local_59] === "ready");
  const local_74 =
    local_68 && !local_68.isGroup && local_68.user.id !== local_2
      ? local_68.user.id
      : null;
  const {
    notice: local_75,
    unblock: local_76,
    unblocking: local_77,
  } = fn_90fca568(
    local_2,
    local_74,
    local_65 && arg_2 ? `draft:${arg_2}` : (local_8 ?? ""),
  );
  const local_78 = local_44?.chatId === (arg ?? local_8) ? local_44 : null;
  return imported_2("div", {
    className: `${imported_141.messenger} ym-hide-content`,
    children: [
      imported_2(
        fn_3aa03123,
        {
          gift: arg_3,
          subscription: arg_4,
        },
        local_2,
      ),
      imported_2("div", {
        className: `${imported_141.container} ${local_42 ? imported_141.containerWithPanel : ""}`,
        children: [
          imported_2(
            local_5d9cc14a,
            {
              chats: local_57,
              activeChatId: local_8,
              onSelect: (arg) => {
                local_45(null);
                imported_24(`/chats/${arg}`, true);
              },
            },
            `chat-list:${local_2}`,
          ),
          imported_2(local_684b35cb, {
            chat: local_68,
            messages: local_69,
            composerKey:
              local_65 && arg_2
                ? `draft:${arg_2}`
                : local_68 && !local_68.isGroup
                  ? `draft:${local_68.user.id}`
                  : undefined,
            recipientWarningHandoffChatId: arg,
            messagesReady: local_73,
            firstUnreadId: local_72,
            loadError: !!local_8 && local_70[local_8] === "error",
            chatRequested: !!arg || !!arg_2,
            chatLoading: local_65
              ? local_12?.id !== arg_2
              : !!arg &&
                (local_71 ||
                  !local_70[arg] ||
                  local_70[arg] === "loading" ||
                  local_70[arg] === "idle"),
            onRetryLoad: () => {
              if (local_8) {
                local_14(local_8);
              }
            },
            blockNotice: local_75,
            onUnblock: local_76,
            unblocking: local_77,
            onSend: (arg, arg_2, arg_3) => {
              if (local_65 && arg_2) {
                local_6(() => local_19(arg_2, arg, arg_2, arg_3), arg_2);
                return;
              }
              if (local_8) {
                local_16(local_8, arg, local_78?.id ?? null, arg_2, arg_3);
                local_50();
              }
            },
            onSendVoice: (arg, arg_2, arg_3) => {
              if (local_65 && arg_2) {
                local_6(() => local_20(arg_2, arg, arg_2, arg_3), arg_2);
                return;
              }
              if (local_8) {
                local_17(local_8, arg, arg_2, arg_3, local_78?.id ?? null);
                local_50();
              }
            },
            onRecipientWarningDismissed: (arg, arg_2) => {
              if (arg_2 === arg_2 && local_2 === arg) {
                local_5.current = {
                  ownerId: arg,
                  peerId: arg_2,
                };
              }
            },
            onRetryMessage: (arg) => {
              if (local_65 && arg_2) {
                local_6(() => local_18(arg), arg_2);
              } else {
                local_18(arg);
              }
            },
            onTyping: (arg) => {
              if (!local_65 && local_8) {
                local_21(local_8, arg);
              }
            },
            onBack: () => {
              local_45(null);
              if (local_65) {
                local_15();
              }
              imported_24("/chats", true);
            },
            replyingTo: local_78,
            onReply: local_49,
            onCancelReply: local_50,
            participants: local_63,
            textareaRef: local_48,
            hasMore: local_8 ? (local_29[local_8] ?? false) : false,
            isLoadingMore: local_8 ? (local_30[local_8] ?? false) : false,
            olderLoadError: !!local_8 && !!local_31?.[local_8],
            onLoadMore: local_51,
            hasNewer:
              !local_65 && local_8 ? (local_37[local_8] ?? false) : false,
            isLoadingNewer:
              !local_65 && local_8 ? (local_38[local_8] ?? false) : false,
            onLoadNewer: local_65 ? undefined : local_52,
            scrollIntent:
              !local_65 && local_36 && local_36.chatId === local_8
                ? local_36
                : null,
            onReplyClick: local_65 ? undefined : local_53,
            onScrollToBottomClick: local_65 ? undefined : local_54,
            onLiveBottomChange: !local_65 && local_8 ? local_55 : undefined,
            availableChats: local_57,
            onDeleteMessage: (arg, arg_2) => {
              if (local_8) {
                local_23(local_8, arg, arg_2);
              }
            },
            onDeleteSelected: (arg, arg_2) => {
              if (local_8) {
                return local_24(local_8, arg, arg_2);
              }
              return Promise.resolve([]);
            },
            onEditMessage: (arg, arg_2) => {
              if (local_8) {
                return local_22(local_8, arg, arg_2);
              }
              return Promise.resolve(false);
            },
            onForwardSelected: (arg, arg_2, arg_3) => {
              if (local_8) {
                return local_25(local_8, arg, arg_2, arg_3);
              }
              return false;
            },
            onMessageVisible: (arg) => {
              if (local_8) {
                local_26(local_8, arg).catch(() => {});
              }
            },
          }),
          local_61 && imported_2(fn_d8fe4206, {}, `chat-info:${local_2}`),
        ],
      }),
    ],
  });
};
function fn_1781a49d({ reset: arg }) {
  const [local, local_2] = imported_3(false);
  const local_3 = async () => {
    if (local) {
      return;
    }
    local_2(true);
    const local = imported_18();
    const local_2 = imported_9.getState();
    try {
      const local = await local_2.loadChats();
      if (!imported_17(local)) {
        return;
      }
      const local_2 =
        !local_2.activeChatId ||
        (await local_2.loadMessages(local_2.activeChatId, {
          forceNetwork: true,
        }));
      if (local && local_2 && imported_17(local)) {
        arg();
      }
    } catch {
    } finally {
      local_2(false);
    }
  };
  return imported_2("div", {
    className: imported_141.messenger,
    children: imported_2("div", {
      className: imported_141.container,
      children: imported_2(imported_143, {
        kind: "server",
        title: "Не удалось открыть переписку",
        description:
          "Попробуйте загрузить её ещё раз. Сохранённые черновики останутся на месте.",
        action: imported_2(imported_43, {
          loading: local,
          onClick: () => {
            local_3();
          },
          children: "Попробовать снова",
        }),
      }),
    }),
  });
}
function fn_3708e60e({ children: arg }) {
  return imported_2(imported_142, {
    fallback: ({ resetError: arg }) =>
      imported_2(fn_1781a49d, {
        reset: arg,
      }),
    children: arg,
  });
}
function fn_966e2b61(arg) {
  const local = imported_38()?.id;
  return imported_2(
    fn_3708e60e,
    {
      children: imported_2(local_f1f0d541, {
        ...arg,
      }),
    },
    local ?? "",
  );
}
export { fn_966e2b61 as default };
