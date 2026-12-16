import {
  p as imported,
  c as imported_2,
  u as useSettingsStore,
} from "./comments-store.js";
import {
  symbol_004 as imported_3,
  symbol_006 as imported_4,
  symbol_003 as imported_5,
  symbol_005 as imported_6,
  symbol_002 as imported_7,
  symbol_001 as GiftSubscriptionModal,
} from "./chunk-1d4f571ab6f3.js";
import { symbol_007 as subscriptionApi } from "./subscription-api.js";
import {
  a0 as imported_8,
  b as imported_9,
  symbol_034 as imported_10,
  symbol_031 as imported_11,
  symbol_002 as imported_12,
  symbol_035 as imported_13,
  symbol_020 as imported_14,
  symbol_042 as imported_15,
  q as imported_16,
  symbol_047 as imported_17,
  symbol_033 as imported_18,
  symbol_043 as imported_19,
  symbol_029 as imported_20,
  symbol_036 as imported_21,
  a1 as imported_22,
  a2 as imported_23,
  symbol_050 as imported_24,
  symbol_005 as imported_25,
  symbol_030 as imported_26,
  symbol_037 as imported_27,
  symbol_048 as imported_28,
  symbol_001 as imported_29,
  symbol_044 as imported_30,
  symbol_046 as imported_31,
  symbol_032 as imported_32,
  a3 as imported_33,
  symbol_003 as imported_34,
  symbol_011 as imported_35,
} from "./anniversary-app.js";
import {
  symbol_001 as imported_36,
  symbol_005 as imported_37,
  symbol_004 as imported_38,
  symbol_006 as imported_39,
  symbol_002 as imported_40,
} from "./posts-api.js";
import { R as imported_41, P as imported_42 } from "./chunk-af1bc92cbcdd.js";
import {
  symbol_002 as imported_43,
  symbol_013 as imported_44,
  symbol_001 as imported_45,
  symbol_005 as imported_46,
  symbol_011 as imported_47,
} from "./contracts.js";
import {
  symbol_004 as imported_48,
  symbol_015 as imported_49,
  symbol_007 as imported_50,
} from "./posts-store.js";
import {
  symbol_003 as imported_51,
  symbol_029 as imported_52,
  symbol_030 as imported_53,
  symbol_031 as imported_54,
  symbol_001 as imported_55,
} from "./anniversary-replay.js";
import { symbol_001 as imported_56 } from "./chunk-3d909e8e2e2e.js";
import { symbol_001 as imported_57 } from "./assets.js";
import { symbol_001 as imported_58 } from "./store.js";
import "./werewolf.js";
import "./post-header-module.js";
import "../components/icon-trash.js";
const local_1014925d = {
  skipErrorToast: true,
};
const local_94bca746 = {
  async register(arg) {
    return await imported_8.post(imported_43.auth.signUp, arg, local_1014925d);
  },
  async login(arg) {
    return await imported_8.post(imported_43.auth.signIn, arg, local_1014925d);
  },
  async verifyOtp(arg) {
    return await imported_8.post(
      imported_43.auth.verifyOtp,
      arg,
      local_1014925d,
    );
  },
  async resendOtp(arg) {
    await imported_8.post(imported_43.auth.resendEmailOtp, arg, local_1014925d);
  },
  async refreshSession() {
    return await imported_8.post(imported_43.auth.refresh);
  },
  async logout() {
    await imported_8.post(imported_43.auth.logout);
  },
  async logoutAll() {
    await imported_8.post(`${imported_43.auth.logout}-all`);
  },
  async forgotPassword(arg) {
    return await imported_8.post(
      imported_43.auth.forgotPassword,
      arg,
      local_1014925d,
    );
  },
  async resetPassword(arg) {
    await imported_8.post(imported_43.auth.resetPassword, arg, local_1014925d);
  },
  async changePassword(arg) {
    await imported_8.post(imported_43.auth.changePassword, arg, local_1014925d);
  },
};
const local_a008ba72 = ({ size: arg = 18 }) =>
  imported_9("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    fill: "none",
    viewBox: "0 0 18 18",
    children: [
      imported_9("path", {
        fill: "currentColor",
        d: "M7.17 14.288c.03.12.064.238.102.354.213.661.543 1.251.926 1.772a3.964 3.964 0 0 1-2.036-1.164.573.573 0 0 1-.094-.67.654.654 0 0 1 .626-.328c.16.014.32.025.477.036ZM9.002 1.5c3.602 0 5.222 3.092 5.222 5.286 0 .277-.008.517-.015.74-.006.202-.011.384-.01.56-.253.05-.49.126-.706.213a3.832 3.832 0 0 0-.803-.23v.001a5.083 5.083 0 0 0-2.274.149l-.009.003-.01.003c-2.594.808-3.54 3.168-3.364 5.22-1.696-.11-3.138-.427-3.744-1.285-.346-.489-.38-1.091-.101-1.787.651-1.392.635-1.909.605-2.848a21.233 21.233 0 0 1-.015-.739c0-2.194 1.621-5.286 5.224-5.286Z",
      }),
      imported_9("path", {
        fill: "currentColor",
        fillRule: "evenodd",
        d: "M17.758 11.709a2.743 2.743 0 0 0-1.751-1.575 3.024 3.024 0 0 0-1.38-.095c-.423.069-.806.313-1.128.54-.311-.218-.704-.466-1.129-.535a3.083 3.083 0 0 0-1.378.09c-1.768.55-2.312 2.412-1.818 3.893.77 2.377 4.084 3.888 4.225 3.952a.247.247 0 0 0 .2 0c.139-.063 3.404-1.548 4.22-3.95.261-.783.239-1.607-.061-2.32Z",
        clipRule: "evenodd",
      }),
    ],
  });
const local_a6568a5b = ({ size: arg = 18 }) =>
  imported_9("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    fill: "none",
    viewBox: "0 0 18 18",
    children: [
      imported_9("path", {
        fill: "currentColor",
        d: "M7.048 14.278c.022.184.052.368.09.55v.001a6.5 6.5 0 0 0 .466 1.403 4.044 4.044 0 0 1-1.442-.982.573.573 0 0 1-.094-.67.654.654 0 0 1 .626-.328c.12.01.237.018.354.026Zm3.925 1.383c.052.062.108.12.166.179h-.001a3.253 3.253 0 0 1-.166-.179ZM9 1.5c3.602 0 5.222 3.092 5.222 5.286 0 .088-.005.173-.006.254A6.5 6.5 0 0 0 7 13.443c-1.682-.111-3.11-.43-3.712-1.283-.346-.489-.38-1.091-.101-1.787.651-1.392.635-1.909.605-2.848a21.233 21.233 0 0 1-.015-.739c0-2.194 1.621-5.286 5.224-5.286Zm.32 10.333-.067.177c.02-.06.042-.119.065-.177l.075-.174a4.47 4.47 0 0 0-.074.174Zm4.998-2.759v.002c-.017-.003-.034-.008-.051-.01l.051.008Zm-.344-.05Z",
      }),
      imported_9("path", {
        fill: "currentColor",
        d: "M15.065 11.348c.324 0 .587.263.587.587v1.956a.587.587 0 0 0 1.174 0V13.5a3.327 3.327 0 1 0-1.33 2.66.587.587 0 0 1 .704.94 4.5 4.5 0 1 1 1.8-3.6v.391a1.76 1.76 0 0 1-3.05 1.2 2.152 2.152 0 1 1-.386-3.46.586.586 0 0 1 .501-.283ZM12.522 13.5a.978.978 0 1 0 1.956 0 .978.978 0 0 0-1.956 0Z",
      }),
    ],
  });
const local_8b78497b = ({ size: arg = 18 }) =>
  imported_9("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    fill: "none",
    viewBox: "0 0 18 18",
    children: [
      imported_9("path", {
        fill: "currentColor",
        d: "M6.694 14.252c.453.038.891.066 1.317.084.034.63.168 1.26.406 1.864-.021.07-.043.153-.065.243a3.946 3.946 0 0 1-2.19-1.193.573.573 0 0 1-.094-.67.654.654 0 0 1 .626-.328ZM9.001 1.5c3.602 0 5.222 3.092 5.222 5.286 0 .277-.008.517-.015.74-.005.17-.01.327-.01.477a5.988 5.988 0 0 0-4.44 1.75l-.001.002a6.01 6.01 0 0 0-1.734 3.733c-2.108-.05-4.014-.307-4.735-1.328-.346-.489-.38-1.091-.101-1.787.651-1.392.635-1.909.605-2.848a21.233 21.233 0 0 1-.015-.739c0-2.194 1.621-5.286 5.224-5.286Zm1.963 9.894a3.977 3.977 0 0 0-.004.004l.004-.004Z",
      }),
      imported_9("path", {
        fill: "currentColor",
        fillRule: "evenodd",
        d: "M16.83 11.17a4.008 4.008 0 0 0-5.659 0 4.017 4.017 0 0 0-.805 4.506c.077.192.132.337.132.456 0 .141-.06.316-.117.486-.111.327-.238.698.034.969.27.271.642.143.97.031.167-.057.34-.117.48-.117.122 0 .277.062.455.134a4.019 4.019 0 0 0 4.51-.807 4.007 4.007 0 0 0 0-5.659Z",
        clipRule: "evenodd",
      }),
    ],
  });
const local_eb61682a = ({ size: arg = 18 }) =>
  imported_9("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    fill: "none",
    viewBox: "0 0 18 18",
    children: [
      imported_9("path", {
        fill: "currentColor",
        d: "M6.694 14.252c.479.04.941.069 1.389.087a4.72 4.72 0 0 0 .067 2.063 3.968 3.968 0 0 1-1.988-1.152.573.573 0 0 1-.094-.67.654.654 0 0 1 .626-.328ZM9.001 1.5c3.269 0 4.905 2.546 5.18 4.657-1.042.362-1.842 1.336-1.842 2.559v1.764c-1.79.208-3.352 1.368-4.009 3.012-2.228-.033-4.286-.261-5.042-1.332-.346-.489-.38-1.091-.101-1.787.651-1.392.635-1.909.605-2.848a21.233 21.233 0 0 1-.015-.739c0-2.194 1.621-5.286 5.224-5.286Zm3.919 10.944a2.894 2.894 0 0 1 .191.007l-.191-.007Z",
      }),
      imported_9("path", {
        fill: "currentColor",
        fillRule: "evenodd",
        d: "M15.835 15.172c0-.01.006-.018.006-.028v-4.477a3.56 3.56 0 0 0 1.259.5c.404.077.801-.17.885-.556.083-.387-.18-.764-.586-.842-1.136-.22-1.591-1.27-1.608-1.31a.756.756 0 0 0-.838-.446.725.725 0 0 0-.614.703v4.094a2.99 2.99 0 0 0-1.42-.365c-1.61 0-2.919 1.246-2.919 2.778C10 16.754 11.31 18 12.92 18c1.61 0 2.92-1.245 2.92-2.777 0-.018-.005-.033-.005-.051Z",
        clipRule: "evenodd",
      }),
    ],
  });
const local_c1f17bb2 = ({ size: arg = 18 }) =>
  imported_9("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    fill: "none",
    viewBox: "0 0 18 18",
    children: [
      imported_9("path", {
        fill: "currentColor",
        d: "M6.694 14.252C7.151 14.291 7.593 14.318 8.021 14.336 8.121 15.23 8.613 16.004 9.322 16.484 9.215 16.494 9.106 16.5 8.997 16.5H8.995C7.933 16.5 6.927 16.055 6.162 15.25 6.077 15.163 6.023 15.051 6.006 14.931 5.989 14.81 6.011 14.687 6.068 14.58 6.186 14.36 6.439 14.233 6.694 14.252ZM9.001 1.5C12.603 1.5 14.223 4.592 14.223 6.786 14.223 7.063 14.216 7.303 14.208 7.525 14.203 7.697 14.199 7.855 14.198 8.007 14.133 8.003 14.067 8 14 8 12.343 8 11 9.343 11 11 9.517 11 8.287 12.076 8.045 13.489 5.928 13.44 4.012 13.185 3.288 12.16 2.942 11.671 2.908 11.069 3.187 10.373 3.838 8.981 3.822 8.464 3.792 7.525 3.784 7.303 3.777 7.062 3.777 6.786 3.777 4.592 5.398 1.5 9.001 1.5ZM13 11C13 10.448 13.448 10 14 10 14.552 10 15 10.448 15 11V17C15 17.552 14.552 18 14 18 13.448 18 13 17.552 13 17V11Z",
      }),
      imported_9("path", {
        fill: "currentColor",
        d: "M11 15C10.4477 15 10 14.5523 10 14C10 13.4477 10.4477 13 11 13H17C17.5523 13 18 13.4477 18 14C18 14.5523 17.5523 15 17 15H11Z",
      }),
    ],
  });
const local_645d4878 = ({ size: arg = 24 }) =>
  imported_9("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    children: imported_9("path", {
      fill: "currentColor",
      "fill-rule": "evenodd",
      d: "M8.078 10.367c0-.01.006-.019.006-.029V5.636a3.46 3.46 0 0 0 1.257.526.749.749 0 1 0 .299-1.469c-1.135-.23-1.589-1.333-1.606-1.375a.75.75 0 0 0-1.45.269v4.3a2.873 2.873 0 0 0-1.418-.384 2.92 2.92 0 0 0-2.916 2.918 2.92 2.92 0 0 0 2.916 2.916 2.92 2.92 0 0 0 2.917-2.916c0-.019-.005-.035-.005-.054ZM21.75 6.503a.749.749 0 0 0-1.067-.68c-2.557 1.189-5.245 1.683-7.982 1.469a.752.752 0 0 0-.568.196.752.752 0 0 0-.24.55v7.697a2.866 2.866 0 0 0-1.402-.377 2.907 2.907 0 0 0-2.903 2.904 2.906 2.906 0 0 0 2.903 2.903 2.906 2.906 0 0 0 2.903-2.903v-6.925c.183.007.368.023.552.023 2.151 0 4.26-.427 6.303-1.228V14.2a2.87 2.87 0 0 0-1.403-.377 2.906 2.906 0 0 0-2.903 2.903 2.906 2.906 0 0 0 2.903 2.903 2.906 2.906 0 0 0 2.903-2.903V6.502Z",
      "clip-rule": "evenodd",
    }),
  });
const local_4c6f99c7 = ({ size: arg = 20 }) =>
  imported_9("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    viewBox: "0 0 20 20",
    fill: "none",
    children: imported_9("path", {
      fill: "currentColor",
      d: "M9.905 2.501c2.422 0 4.113 1.669 4.113 4.06v6.88c0 2.39-1.69 4.06-4.113 4.06H4.113c-2.422 0-4.113-1.67-4.113-4.06V6.56c0-2.391 1.691-4.06 4.113-4.06zm8.053 2.379c.439-.223.954-.2 1.373.064.419.263.669.72.669 1.22v7.675a1.43 1.43 0 0 1-1.412 1.436c-.215 0-.43-.05-.631-.153l-1.481-.748a1.62 1.62 0 0 1-.888-1.457V7.085c0-.621.34-1.18.888-1.456z",
    }),
  });
const local_0ead779e = ({ size: arg = 24 }) =>
  imported_9("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    fill: "none",
    viewBox: "0 0 24 24",
    children: [
      imported_9("rect", {
        width: "20",
        height: "14",
        x: "2",
        y: "5",
        rx: "2",
        stroke: "currentColor",
        strokeWidth: "2",
      }),
      imported_9("path", {
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeWidth: "2",
        d: "M2 10h20",
      }),
    ],
  });
const local_6b96bea9 = ({ size: arg = 18 }) =>
  imported_9("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    fill: "none",
    viewBox: "0 0 18 18",
    children: imported_9("path", {
      stroke: "currentColor",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "stroke-width": "2",
      d: "m5 7 4 4 4-4",
    }),
  });
const local_2211700d = ({ size: arg = 24 }) =>
  imported_9("svg", {
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: imported_9("path", {
      d: "M15 18L9 12L15 6",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    }),
  });
const local_fb3663a3 = ({ size: arg = 24 }) =>
  imported_9("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    fill: "none",
    viewBox: "0 0 24 24",
    children: imported_9("path", {
      fill: "currentColor",
      fillRule: "evenodd",
      d: "M18.723 10.043a.918.918 0 0 0-.658-.261c-1.069 0-1.939.832-1.939 1.853 0 .015 0 .049-.004.06l-.008 1.876c0 .22-.18.392-.41.392a.397.397 0 0 1-.41-.392V5.948c0-.366-.153-.722-.42-.98-.548-.52-1.48-.523-2.045.003-.27.27-.42.618-.42.977v5.034a.401.401 0 0 1-.409.391c-.219 0-.41-.182-.41-.391v-6.61a1.342 1.342 0 0 0-.422-.968 1.408 1.408 0 0 0-.471-.3 1.513 1.513 0 0 0-1.098-.001 1.426 1.426 0 0 0-.783.747c-.072.156-.11.342-.11.522v6.61a.401.401 0 0 1-.41.391c-.219 0-.41-.182-.41-.391V7.126c0-.736-.671-1.382-1.438-1.382C5.677 5.744 5 6.385 5 7.116v7.276c.023 1.768.759 3.426 2.074 4.67A7.162 7.162 0 0 0 12 21a7.16 7.16 0 0 0 4.926-1.937c1.315-1.245 2.052-2.907 2.074-4.684v-3.704c0-.241-.097-.461-.277-.632Z",
      clipRule: "evenodd",
    }),
  });
const local_8b33296c = ({ size: arg = 24 }) =>
  imported_9("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    fill: "none",
    viewBox: "0 0 24 24",
    children: [
      imported_9("circle", {
        cx: "12",
        cy: "12",
        r: "10",
        stroke: "currentColor",
        strokeWidth: "2",
      }),
      imported_9("path", {
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeWidth: "2",
        d: "M12 16v-4m0-4h.01",
      }),
    ],
  });
const local_b6621a61 = ({ size: arg = 24 }) =>
  imported_9("svg", {
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: [
      imported_9("path", {
        d: "M9 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H9",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
      imported_9("path", {
        d: "M16 17L21 12L16 7",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
      imported_9("path", {
        d: "M21 12H9",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
    ],
  });
const local_d58fc756 = ({ size: arg = 24 }) =>
  imported_9("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    fill: "none",
    viewBox: "0 0 24 24",
    children: imported_9("path", {
      fill: "currentColor",
      fillRule: "evenodd",
      d: "M19.742 13.807c-.86-1.832-.837-2.52-.798-3.773.01-.296.02-.617.02-.986C18.964 6.122 16.804 2 12 2 7.197 2 5.036 6.122 5.036 9.048c0 .368.01.69.02.986.04 1.252.062 1.941-.807 3.797-.372.928-.327 1.73.135 2.382C5.492 17.783 8.7 18 12 18s6.508-.216 7.616-1.787c.463-.653.508-1.454.125-2.406Zm-4.686 5.198c-1.848.193-3.852.192-6.13-.002a.873.873 0 0 0-.835.437.763.763 0 0 0 .125.893C9.236 21.407 10.578 22 11.994 22h.002c1.42 0 2.765-.592 3.788-1.667a.765.765 0 0 0 .122-.9c-.162-.294-.495-.458-.85-.428Z",
      clipRule: "evenodd",
    }),
  });
const local_6ffff459 = ({ size: arg = 24 }) =>
  imported_9("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    fill: "none",
    viewBox: "0 0 24 24",
    children: imported_9("path", {
      fill: "currentColor",
      fillRule: "evenodd",
      d: "M11.998 11a3.996 3.996 0 0 0 4-4c.084-2.213-1.702-4-4-4A3.995 3.995 0 0 0 8 7c0 2.213 1.787 4 3.998 4Zm6.94 6.878c-.3-1.04-.9-1.986-2.097-2.743C15.843 14.473 14.246 14 12.05 14c-4.292 0-6.39 1.892-6.987 3.878-.2.568.1 1.136.598 1.42C7.458 20.431 9.654 21 12.05 21c2.296 0 4.492-.662 6.288-1.703.5-.284.8-.851.6-1.419Z",
      clipRule: "evenodd",
    }),
  });
const local_840b6115 = ({ size: arg = 24 }) =>
  imported_9("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    children: imported_9("path", {
      fill: "currentColor",
      d: "M16.5 3q5.4.1 5.5 5.4h-4.2c-2 0-3.6 1.6-3.6 3.5s1.6 3.4 3.6 3.4H22v.4q-.1 5.1-5.5 5.3h-9Q2 20.8 2 15.7V8.3Q2.1 3.2 7.5 3zm4.8 6.9q.6 0 .7.7v2.5q0 .7-.7.8h-3.5q-1.6-.1-2-1.6a2 2 0 0 1 .4-1.7 2 2 0 0 1 1.6-.7zm-3 1.1h-.4q-.3 0-.5.3-.2.1-.2.5 0 .6.7.7h.3q.8 0 .8-.7t-.8-.8m-6-4.1H6.8q-.6 0-.7.7t.7.8h5.7q.6-.1.7-.8t-.7-.7",
    }),
  });
const local_8b255c95 = ({ size: arg = 24 }) =>
  imported_9("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    fill: "none",
    viewBox: "0 0 24 24",
    children: imported_9("path", {
      fill: "currentColor",
      fillRule: "evenodd",
      d: "M18.532 5.497C17.905 4.83 12.91 3 12 3c-.91 0-5.906 1.83-6.532 2.498-.497.533-.491.944-.452 3.218.016.923.037 2.18.037 3.919 0 6.07 6.75 8.322 6.818 8.345a.424.424 0 0 0 .258 0c.068-.023 6.818-2.276 6.818-8.345 0-1.735.021-2.99.037-3.912.038-2.28.046-2.691-.453-3.226Z",
      clipRule: "evenodd",
    }),
  });
const local_2db7ffcd = ({ size: arg = 24 }) =>
  imported_9("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    fill: "none",
    viewBox: "0 0 24 24",
    children: [
      imported_9("path", {
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        strokeWidth: "2",
        d: "M21 12V7H5a2 2 0 0 1 0-4h14v4",
      }),
      imported_9("path", {
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        strokeWidth: "2",
        d: "M3 5v14a2 2 0 0 0 2 2h16v-5",
      }),
      imported_9("path", {
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        strokeWidth: "2",
        d: "M18 12a2 2 0 0 0 0 4h4v-4h-4Z",
      }),
    ],
  });
function fn_a75a6d35(arg) {
  if (!arg || typeof arg !== "object") {
    throw new Error("Invalid phone delivery");
  }
  const local = arg;
  const local_2 =
    local.delivery && typeof local.delivery === "object"
      ? local.delivery
      : null;
  const local_3 = local_2?.type ?? local.channel;
  const local_4 = local_3 === "missed_call" ? "flashcall" : local_3;
  const local_5 = local_2?.codeLength ?? local.codeLength;
  if (
    !["flashcall", "voice_call", "sms", "push", "message"].includes(
      String(local_4),
    ) ||
    !Number.isInteger(local_5) ||
    Number(local_5) < 4 ||
    Number(local_5) > 6 ||
    typeof local.retryIn !== "number" ||
    !Number.isFinite(local.retryIn) ||
    local.retryIn < 0
  ) {
    throw new Error("Unsupported phone delivery");
  }
  return {
    channel: local_4,
    codeLength: Number(local_5),
    retryIn: local.retryIn,
    ...(local.reverseOnly === true
      ? {
          reverseOnly: true,
        }
      : {}),
    nextChannel:
      local.next === "missed_call"
        ? "flashcall"
        : (local.next ?? local.nextChannel ?? null),
  };
}
class clazz_5118d3c8 extends Error {
  code;
  retryIn;
  flowExpiresIn;
  constructor(arg, arg_2 = 0, arg_3) {
    super(arg);
    this.code = arg;
    this.retryIn = arg_2;
    this.flowExpiresIn = arg_3;
  }
}
function fn_8b3a31ee(arg) {
  const local = arg.headers.get("X-ITD-Flow-Expires-In");
  if (local !== null && /^\d{1,2}$/.test(local) && Number(local) < 30) {
    return Number(local);
  }
}
const local_0cc008bb = (arg) =>
  arg instanceof clazz_5118d3c8 &&
  ["INVALID_FLOW_TOKEN", "OTP_EXPIRED", "NO_PENDING_OTP"].includes(arg.code);
const local_782a603a =
  "Срок проверки закончился. Начните новую проверку номера.";
const local_9f078139 =
  "Проверка скоро завершится. Полученный код ещё можно ввести. Новая проверка станет доступна после таймера.";
function fn_6c661c13(arg) {
  const local = arg instanceof clazz_5118d3c8 ? arg.code : "";
  return (
    {
      INVALID_PHONE: "Проверьте номер телефона и код страны.",
      COUNTRY_NOT_ALLOWED: "Подтверждение в этой стране пока недоступно.",
      PHONE_TAKEN: "Этот номер уже привязан к другому аккаунту.",
      ALREADY_ATTACHED: "К этому аккаунту уже привязан номер телефона.",
      PHONE_SYNC_UNAVAILABLE:
        "Номер подтверждён. Не удалось обновить профиль — попробуйте завершить ещё раз. Новый звонок не нужен.",
      OTP_INVALID: "Цифры не совпали. Проверьте номер входящего звонка.",
      INVALID_OTP_FORMAT: "Введите все цифры кода.",
      OTP_EXPIRED: "Время подтверждения истекло. Запросите новый звонок.",
      OTP_MAX_ATTEMPTS: "Попытки закончились. Запросите новый звонок позже.",
      INVALID_FLOW_TOKEN: "Время подтверждения истекло. Начните заново.",
      DELIVERY_FAILED: "Не удалось позвонить. Попробуйте ещё раз чуть позже.",
      TURNSTILE_VERIFICATION_FAILED: "Пройдите проверку ещё раз.",
      TURNSTILE_TOKEN_MISSING: "Сначала пройдите проверку.",
      PHONE_NUMBER_LIMIT_REVERSE_AVAILABLE:
        "Подождите перед повторным запросом, либо воспользуйтесь альтернативным методом.",
      TOO_MANY_REQUESTS:
        "Слишком много попыток. Подождите перед повторным запросом.",
      RATE_LIMIT_EXCEEDED:
        "Слишком много попыток. Подождите перед повторным запросом.",
      NO_CHANNEL_AVAILABLE:
        "Повторный звонок пока недоступен. Попробуйте позже.",
      UNAUTHORIZED: "Сессия истекла. Войдите в аккаунт ещё раз.",
    }[local] ||
    "Не удалось выполнить запрос. Проверьте соединение и попробуйте ещё раз."
  );
}
async function fn_d8c5adf8(arg, arg_2, arg_3 = "direct") {
  const local = await imported_10(`/api/v1/auth${arg}`, {
    method: arg_2 ? "POST" : "GET",
    headers: {
      "Content-Type": "application/json",
      "X-Requested-With": "XMLHttpRequest",
      "X-ITD-Phone-Reverse": "1",
      "X-ITD-Flow-Expiry": "1",
      ...(arg_3 === "reverse"
        ? {
            "X-ITD-Phone-Method": "reverse",
          }
        : arg === "/phone/attach"
          ? {
              "X-ITD-Phone-Message": "1",
            }
          : {}),
    },
    ...(arg_2
      ? {
          body: JSON.stringify(arg_2),
        }
      : {}),
    signal: AbortSignal.timeout(20000),
  });
  const local_2 = await local.json();
  if (!local.ok) {
    const local = local_2?.error || local_2;
    const local_2 = Math.max(
      Number(local?.retryIn) || 0,
      Number(local?.retryAfter) || 0,
      Number(local.headers.get("Retry-After")) || 0,
    );
    throw new clazz_5118d3c8(
      local?.code || (local.status === 401 ? "UNAUTHORIZED" : "REQUEST_FAILED"),
      local.status === 429 ? Math.max(local_2, 30) : local_2,
      fn_8b3a31ee(local),
    );
  }
  return local_2;
}
const local_468c1bec = {
  attach: async (arg, arg_2, arg_3 = "direct") => {
    const local = await fn_d8c5adf8(
      "/phone/attach",
      {
        phone: arg,
        captcha: arg_2,
      },
      arg_3,
    );
    if (typeof local.flowToken !== "string" || local.flowToken.length !== 32) {
      throw new Error("Invalid phone flow");
    }
    return {
      ...fn_a75a6d35(local),
      flowToken: local.flowToken,
    };
  },
  resend: async (arg, arg_2) =>
    fn_a75a6d35(
      await fn_d8c5adf8("/resend-otp", {
        phone: arg,
        flowToken: arg_2,
      }),
    ),
  verify: (arg, arg_2, arg_3) =>
    fn_d8c5adf8("/verify-otp", {
      phone: arg,
      otp: arg_2,
      flowToken: arg_3,
    }),
  methods: () => fn_d8c5adf8("/methods"),
  sync: () => fn_d8c5adf8("/phone/sync", {}),
  syncIfAttached: async () => {
    if ((await fn_d8c5adf8("/methods")).phone) {
      await fn_d8c5adf8("/phone/sync", {});
    }
  },
};
const local_39740d38 = (arg) => {
  const local = arg instanceof clazz_5118d3c8 ? arg.code : "";
  return (
    {
      INVALID_CREDENTIALS: "Неверный облачный пароль.",
      INVALID_OLD_PASSWORD: "Неверный текущий пароль.",
      INVALID_PASSWORD: "Нужно от 8 до 100 символов, латинская буква и цифра.",
      SAME_PASSWORD: "Новый пароль должен отличаться от текущего.",
      PASSWORD_ALREADY_SET: "У аккаунта уже есть пароль. Его можно сменить.",
      PASSWORD_NOT_SET: "У аккаунта ещё нет пароля. Создайте его.",
      SAME_EMAIL: "Эта почта уже привязана к вашему аккаунту.",
      EMAIL_TAKEN: "Эта почта уже используется другим аккаунтом.",
      INVALID_EMAIL: "Проверьте адрес электронной почты.",
      EMAIL_DOMAIN_NOT_ALLOWED: "Почта этого домена пока не поддерживается.",
      TOO_MANY_ATTEMPTS: "Слишком много попыток. Попробуйте позже.",
      PHONE_VERIFICATION_PENDING:
        "Проверка этого номера уже начата. Подождите перед новым запросом.",
      PHONE_BUDGET_EXHAUSTED:
        "Отправка кодов временно приостановлена. Попробуйте позже.",
      PHONE_BUDGET_UNAVAILABLE:
        "Отправка кодов временно приостановлена. Попробуйте позже.",
      RETRY_TOO_SOON: "Код уже отправлен. Подождите перед повторным запросом.",
      RESET_VIA_EMAIL: "Восстановите пароль через привязанную почту.",
      EMAIL_SIGNUP_DISABLED:
        "Регистрация по почте больше недоступна. Зарегистрируйтесь по номеру телефона.",
    }[local] || ""
  );
};
const local_c59fe412 = "yr26_2q9NSek-";
const local_1cc6d592 = "yr26_Mj2kWHFT";
const local_fe02636d = "yr26_U-eTJIbk";
const local_bee6e81b = "yr26_tcZAVOZH";
const local_3aa7159f = "yr26_Vz-h0oE5";
const local_4951cc59 = "yr26_om3TJxPp";
const local_ae8deab0 = "yr26_RAgdlXLW";
const local_c69ee7f8 = "yr26_T7DAa-Rj";
const local_76473042 = "yr26_YrQHNJgY";
const local_99b1a0e5 = "yr26_oW959sFV";
const local_af746313 = "yr26_qpGd1c3G";
const local_a5cfb270 = "yr26_W6UUsGi1";
const local_9ae39405 = "yr26_1-Vevrn5";
const local_41176764 = "yr26_HnMD6zGT";
const local_11e1e693 = "yr26_sunwfsVA";
const local_475cfc7f = "yr26_X-pwaNu2";
const local_e5cebc8f = {
  card: local_c59fe412,
  description: local_1cc6d592,
  form: local_fe02636d,
  number: local_bee6e81b,
  field: local_3aa7159f,
  error: local_4951cc59,
  link: local_ae8deab0,
  back: local_c69ee7f8,
  terms: local_76473042,
  rows: local_99b1a0e5,
  row: local_af746313,
  dialog: local_a5cfb270,
  dialogContent: local_9ae39405,
  hint: local_41176764,
  captcha: local_11e1e693,
  reverseEntry: local_475cfc7f,
};
function fn_d612eb8e() {
  return imported_9("p", {
    className: local_e5cebc8f.terms,
    children: [
      "Нажимая кнопку вы соглашаетесь с",
      "./chunk-3f1296ee71cd.js",
      imported_9("a", {
        href: imported_41.TERMS,
        target: "_blank",
        rel: "noopener noreferrer",
        children: "Пользовательским соглашением",
      }),
      " и ознакомлены с ",
      imported_9("a", {
        href: imported_41.PRIVACY,
        target: "_blank",
        rel: "noopener noreferrer",
        children: "Политикой конфиденциальности",
      }),
    ],
  });
}
async function fn_ca1527be(arg, arg_2, arg_3, arg_4, arg_5 = {}) {
  const local = await (arg_4 ? imported_10 : fetch)(
    `/api/v1/auth/phone/reverse/${arg}`,
    {
      method: "POST",
      credentials: "include",
      redirect: "error",
      headers: {
        "Content-Type": "application/json",
        "X-Requested-With": "XMLHttpRequest",
        "X-ITD-Phone-Reverse": "1",
        "X-ITD-Reverse-Attempts": "1",
        "X-ITD-Flow-Expiry": "1",
      },
      body: JSON.stringify({
        phone: arg_2,
        flowToken: arg_3,
        ...arg_5,
      }),
      signal: AbortSignal.timeout(20000),
    },
  );
  const local_2 = await local.json();
  if (!local.ok) {
    throw new clazz_5118d3c8(
      local_2.error?.code || "REVERSE_UNAVAILABLE",
      Math.max(
        Number(local_2.error?.retryIn) || 0,
        Number(local.headers.get("Retry-After")) || 0,
      ),
      fn_8b3a31ee(local),
    );
  }
  return local_2;
}
function fn_0790e6e2(arg) {
  if (
    ![
      "not_started",
      "preparing",
      "waiting",
      "confirmed",
      "expired",
      "failed",
    ].includes(arg.state) ||
    !Number.isFinite(arg.expiresIn) ||
    arg.expiresIn < 0 ||
    (arg.phone !== null && !/^\+[1-9]\d{7,14}$/.test(arg.phone)) ||
    (arg.attemptsLeft !== undefined &&
      (!Number.isInteger(arg.attemptsLeft) ||
        arg.attemptsLeft < 0 ||
        arg.attemptsLeft > 3))
  ) {
    throw new clazz_5118d3c8("REVERSE_UNAVAILABLE");
  }
  return arg;
}
const local_f65bd977 = {
  options: async (arg, arg_2, arg_3 = false) => {
    const local = await fn_ca1527be("options", arg, arg_2, arg_3);
    if (
      typeof local.available !== "boolean" ||
      !Number.isFinite(local.availableIn) ||
      local.availableIn < 0
    ) {
      throw new clazz_5118d3c8("REVERSE_UNAVAILABLE");
    }
    return local;
  },
  start: async (arg, arg_2, arg_3 = false, arg_4) =>
    fn_0790e6e2(
      await fn_ca1527be("start", arg, arg_2, arg_3, {
        previousAttempt: arg_4,
      }),
    ),
  status: async (arg, arg_2, arg_3 = false) =>
    fn_0790e6e2(await fn_ca1527be("status", arg, arg_2, arg_3)),
  complete: (arg, arg_2, arg_3 = false, arg_4) =>
    fn_ca1527be("complete", arg, arg_2, arg_3, {
      acceptance: arg_4,
    }),
};
function fn_79f8e056(arg) {
  const local = arg instanceof clazz_5118d3c8 ? arg.code : "";
  if (["INVALID_FLOW_TOKEN", "OTP_EXPIRED"].includes(local)) {
    return "Время подтверждения истекло. Начните вход заново.";
  }
  if (local === "REVERSE_BUDGET_EXHAUSTED" || local === "REVERSE_UNAVAILABLE") {
    return "Этот способ временно недоступен. Можно вернуться к вводу кода.";
  }
  if (local === "RETRY_TOO_SOON") {
    return "Подождите немного перед запросом номера.";
  }
  if (local === "TOO_MANY_REQUESTS") {
    return "Слишком много запросов. Попробуйте позже.";
  }
  return "Не удалось проверить звонок. Попробуйте ещё раз.";
}
const local_eb44ae6b = "yr26_A9FZjf-4";
const local_ab07b4c6 = "yr26_iGw-3DLG";
const local_ce61e2a4 = "yr26_ZWISIydA";
const local_adb01ad4 = "yr26_4CLWHP7F";
const local_6d57f8db = "yr26_9RFk-SLX";
const local_47913a24 = "yr26_-0KIhxUl";
const local_d1ae101e = "yr26_W-OSkp6C";
const local_251835c7 = "yr26_4tM0z8l7";
const local_97bf795a = "yr26_UHzvclLQ";
const local_0492adc5 = "yr26_PUVUGYTf";
const local_aa6f5c6e = "yr26_uupfCHdO";
const local_c193faa1 = "yr26_2Se8KVUk";
const local_682bf934 = "yr26_svycnKWI";
const local_fb33d239 = "yr26_akgOo53y";
const local_f66933e0 = "yr26_jMr9eoTZ";
const local_903bcb2a = {
  root: local_eb44ae6b,
  helpArea: local_ab07b4c6,
  panelArea: local_ce61e2a4,
  codeArea: local_adb01ad4,
  codeContent: local_6d57f8db,
  link: local_47913a24,
  back: local_d1ae101e,
  panel: local_251835c7,
  icon: local_97bf795a,
  notice: local_0492adc5,
  embedded: local_aa6f5c6e,
  call: local_c193faa1,
  status: local_682bf934,
  error: local_fb33d239,
  otherNumber: local_f66933e0,
};
const local_f8459ac6 =
  "Сейчас не удалось запросить звонок. Попробуйте позже или воспользуйтесь альтернативным способом.";
function fn_ab3508ce({ visible: arg, children: arg_2 }) {
  return imported_9("div", {
    className: local_903bcb2a.codeArea,
    "data-open": arg,
    "aria-hidden": !arg,
    inert: !arg,
    children: imported_9("div", {
      children: imported_9("div", {
        className: local_903bcb2a.codeContent,
        children: arg_2,
      }),
    }),
  });
}
function fn_a22b755c({
  phone: arg,
  flowToken: arg_2,
  authenticated: arg_3 = false,
  disabled: arg_4 = false,
  embedded: arg_5 = false,
  initialFailure: arg_6 = false,
  directEntry: arg_7 = false,
  resumeOpen: arg_8 = false,
  fromMessenger: arg_9 = false,
  offerSelfCall: arg_10 = false,
  onExit: arg_11,
  onRestart: arg_12,
  onUnavailable: arg_13,
  onComplete: arg_14,
  onModeChange: arg_15,
}) {
  const [local, local_2] = imported_11(arg_6 || arg_8);
  const [local_3, local_4] = imported_11(arg_8 || (arg_6 && arg_7));
  const [local_5, local_6] = imported_11(null);
  const [local_7, local_8] = imported_11(false);
  const [local_9, local_10] = imported_11("");
  const [local_11, local_12] = imported_11(null);
  const [local_13, local_14] = imported_11(0);
  const [local_15, local_16] = imported_11(() => Date.now());
  const local_17 =
    local_11 === null
      ? 0
      : Math.max(0, Math.ceil((local_11 - local_15) / 1000));
  const GiftSubscriptionModal = Math.max(
    0,
    Math.ceil((local_13 - local_15) / 1000),
  );
  const local_18 =
    local_5?.retryAt !== undefined &&
    local_15 >= Math.max(local_5.retryAt, local_13);
  const local_19 = imported_12(0);
  const local_20 = (arg) => {
    if (arg.attemptsLeft !== undefined) {
      local_27.current = arg.attemptsLeft;
    }
    const local = Date.now();
    const local_2 =
      (arg.state === "waiting" || arg.state === "failed") &&
      local_27.current !== 0 &&
      typeof arg.attemptId === "string" &&
      /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(arg.attemptId) &&
      typeof arg.retryIn === "number" &&
      Number.isSafeInteger(arg.retryIn) &&
      arg.retryIn >= 0 &&
      arg.retryIn <= 86400;
    local_16(local);
    local_6((arg) => {
      if (!local_2) {
        return arg;
      }
      const local =
        arg?.attemptId === arg.attemptId && arg?.retryAt !== undefined
          ? arg.retryAt
          : local + arg.retryIn * 1000;
      return {
        ...arg,
        retryAt: local,
      };
    });
  };
  const local_21 = local_11 !== null || local_5?.state === "expired";
  const local_22 = (arg) => {
    if (local_0cc008bb(arg)) {
      local_6(null);
      local_28.current = null;
      local_16(Date.now());
      local_12(Date.now() + (arg.flowExpiresIn ?? 0) * 1000);
      local_10("");
    } else {
      local_10(fn_79f8e056(arg));
      if (arg instanceof clazz_5118d3c8 && arg.retryIn > 0) {
        local_16(Date.now());
        local_14(Date.now() + Math.min(86400, arg.retryIn) * 1000);
      }
    }
  };
  const local_23 = imported_12(false);
  const local_24 = imported_12(false);
  const local_25 = imported_12(false);
  const local_26 = imported_12(false);
  const local_27 = imported_12(undefined);
  const local_28 = imported_12(null);
  const local_29 = imported_12(arg_14);
  local_29.current = arg_14;
  const local_30 = (arg) => {
    local_4(arg);
    arg_15?.(arg);
  };
  imported_13(() => {
    const local = Math.max(local_11 ?? 0, local_13, local_5?.retryAt ?? 0);
    if (local <= Date.now()) {
      return;
    }
    const local_2 = setInterval(() => {
      const local = Date.now();
      local_16(local);
      if (local >= local) {
        clearInterval(local_2);
      }
    }, 1000);
    return () => clearInterval(local_2);
  }, [local_11, local_13, local_5?.retryAt]);
  imported_13(() => {
    local_23.current = true;
    let local;
    local_f65bd977
      .options(arg, arg_2, arg_3)
      .then((arg) => {
        if (!(!local_23.current || !arg.available)) {
          local = setTimeout(() => {
            if (local_23.current) {
              local_2(true);
            }
          }, arg.availableIn * 1000);
        }
      })
      .catch(() => {});
    return () => {
      local_23.current = false;
      clearTimeout(local);
    };
  }, [arg, arg_2, arg_3]);
  const local_31 = async (arg) => {
    if (
      !(local_24.current || arg_4 || local_21 || GiftSubscriptionModal) &&
      !(
        arg &&
        (local_5?.attemptId !== arg ||
          !local_5.retryAt ||
          Date.now() < local_5.retryAt)
      )
    ) {
      local_19.current++;
      local_24.current = true;
      local_8(true);
      local_10("");
      try {
        const local = await local_f65bd977.start(arg, arg_2, arg_3, arg);
        if (local_23.current) {
          local_20(local);
        }
      } catch (error) {
        local_23.current &&
          (!arg &&
          arg_6 &&
          arg_7 &&
          error instanceof clazz_5118d3c8 &&
          ["TOO_MANY_REQUESTS", "REVERSE_BUDGET_EXHAUSTED"].includes(
            error.code,
          ) &&
          arg_13
            ? arg_13()
            : local_22(error));
      } finally {
        local_24.current = false;
        if (local_23.current) {
          local_8(false);
        }
      }
    }
  };
  imported_13(() => {
    if (!arg_8 && arg_6 && arg_7 && !arg_4 && !local_26.current) {
      local_26.current = true;
      local_30(true);
      local_31();
    }
  }, [arg_6, arg_7, arg_4, arg_8]);
  imported_13(() => {
    if (!arg_8) {
      return;
    }
    let local = true;
    const local_2 = local_19.current;
    local_f65bd977
      .status(arg, arg_2, arg_3)
      .then((arg) => {
        !local ||
          local_2 !== local_19.current ||
          (arg.state !== "not_started" && local_20(arg));
      })
      .catch((arg) => {
        if (local) {
          local_22(arg);
        }
      });
    return () => {
      local = false;
    };
  }, [arg_8, arg, arg_2, arg_3]);
  const local_32 = async () => {
    if (!(local_24.current || arg_4)) {
      local_24.current = true;
      local_8(true);
      local_10("");
      try {
        const local =
          local_28.current ??
          (await local_f65bd977.complete(arg, arg_2, arg_3));
        local_28.current = local;
        if (local_23.current) {
          await local_29.current(local);
        }
      } catch (error) {
        if (local_23.current) {
          local_22(error);
        }
      } finally {
        local_24.current = false;
        if (local_23.current) {
          local_8(false);
        }
      }
    }
  };
  imported_13(() => {
    if (
      !local_3 ||
      !local_5 ||
      !(
        ["preparing", "waiting"].includes(local_5.state) ||
        (local_5.state === "failed" && local_5.attemptId)
      )
    ) {
      return;
    }
    let local = false;
    const local_2 = Date.now() + local_5.expiresIn * 1000;
    let local_3;
    const local_4 = async () => {
      if (local) {
        return;
      }
      if (Date.now() >= local_2) {
        local_6({
          state: "expired",
          phone: null,
          expiresIn: 0,
        });
        return;
      }
      if (local_24.current || document.visibilityState === "hidden") {
        local_3 = setTimeout(() => {
          local_4();
        }, 3000);
        return;
      }
      const local = local_19.current;
      try {
        const local = await local_f65bd977.status(arg, arg_2, arg_3);
        if (local || !local_23.current) {
          return;
        }
        if (local_24.current || local !== local_19.current) {
          local_3 = setTimeout(() => {
            local_4();
          }, 3000);
          return;
        }
        local_20(local);
        local_10("");
        if (
          ["preparing", "waiting"].includes(local.state) ||
          (local.state === "failed" && local.attemptId)
        ) {
          local_3 = setTimeout(() => {
            local_4();
          }, 3000);
        }
      } catch (error) {
        if (!local && local_23.current) {
          if (local_24.current || local !== local_19.current) {
            local_3 = setTimeout(() => {
              local_4();
            }, 3000);
            return;
          }
          local_22(error);
          if (!local_0cc008bb(error)) {
            local_3 = setTimeout(() => {
              local_4();
            }, 6000);
          }
        }
      }
    };
    local_3 = setTimeout(() => {
      local_4();
    }, 2000);
    return () => {
      local = true;
      clearTimeout(local_3);
    };
  }, [local_3, local_5?.state, local_5?.attemptId, arg, arg_2, arg_3]);
  imported_13(() => {
    if (
      local_3 &&
      local_5?.state === "confirmed" &&
      !arg_4 &&
      !local_25.current
    ) {
      local_25.current = true;
      local_32();
    }
  }, [local_3, local_5?.state, arg_4]);
  imported_13(() => {
    if (local_5?.state !== "failed") {
      return;
    }
    const local = setTimeout(
      () => {
        if (local_23.current) {
          local_6({
            state: "expired",
            phone: null,
            expiresIn: 0,
          });
        }
      },
      Math.min(86400, local_5.expiresIn) * 1000,
    );
    return () => clearTimeout(local);
  }, [local_5?.state, local_5?.expiresIn]);
  if (local) {
    return imported_9("div", {
      className: local_903bcb2a.root,
      children: [
        imported_9("div", {
          className: local_903bcb2a.helpArea,
          "data-open": !local_3,
          "aria-hidden": local_3,
          inert: local_3,
          children: imported_9("div", {
            children: arg_6
              ? imported_9(imported_14, {
                  children: [
                    imported_9("p", {
                      className: local_903bcb2a.error,
                      role: "alert",
                      children: local_f8459ac6,
                    }),
                    imported_9(imported_36, {
                      type: "button",
                      fullWidth: true,
                      size: "lg",
                      disabled: arg_4 || local_7,
                      loading: local_7,
                      onClick: () => {
                        local_30(true);
                        local_31();
                      },
                      children: "Позвонить самому",
                    }),
                  ],
                })
              : imported_9("button", {
                  type: "button",
                  className: local_903bcb2a.link,
                  disabled: arg_4 || local_7,
                  onClick: () => {
                    local_30(true);
                    local_31();
                  },
                  children: arg_10
                    ? "Позвонить самому"
                    : arg_9
                      ? "Не пришёл код? Попробуй другой способ"
                      : "Не позвонили? Попробуйте другой способ",
                }),
          }),
        }),
        imported_9("div", {
          className: local_903bcb2a.panelArea,
          "data-open": local_3,
          "aria-hidden": !local_3,
          inert: !local_3,
          children: imported_9("div", {
            children: imported_9("section", {
              className: `${local_903bcb2a.panel} ${arg_5 ? local_903bcb2a.embedded : ""}`,
              "aria-label": "Подтверждение исходящим звонком",
              children: [
                !arg_5 &&
                  imported_9(imported_14, {
                    children: [
                      imported_9("div", {
                        className: local_903bcb2a.icon,
                        "aria-hidden": "true",
                        children: imported_9("svg", {
                          viewBox: "0 0 24 24",
                          children: [
                            imported_9("rect", {
                              x: "6",
                              y: "2",
                              width: "12",
                              height: "20",
                              rx: "3",
                            }),
                            imported_9("path", {
                              d: "M10 5h4m-3 14h2",
                            }),
                          ],
                        }),
                      }),
                      imported_9("h2", {
                        children: "Позвоните сами",
                      }),
                      imported_9("p", {
                        children: [
                          "Позвоните с номера ",
                          arg,
                          ". Код вводить не придётся.",
                        ],
                      }),
                    ],
                  }),
                imported_9("p", {
                  className: local_903bcb2a.notice,
                  children:
                    "Исходящий звонок оплачивается по тарифу вашего оператора.",
                }),
                !local_5 &&
                  !local_21 &&
                  imported_9(imported_36, {
                    fullWidth: true,
                    size: "lg",
                    loading: local_7,
                    disabled: arg_4 || local_7 || !!GiftSubscriptionModal,
                    onClick: () => {
                      local_31();
                    },
                    children: GiftSubscriptionModal
                      ? `Повторить через ${GiftSubscriptionModal} с`
                      : "Получить номер для звонка",
                  }),
                local_5?.phone &&
                  imported_9("a", {
                    className: local_903bcb2a.call,
                    href: `tel:${local_5.phone}`,
                    "aria-label": `Позвонить на ${local_5.phone}`,
                    children: [
                      imported_9("span", {
                        children: "Позвонить",
                      }),
                      local_5.phone.replace(
                        /^\+7(\d{3})(\d{3})(\d{2})(\d{2})$/,
                        "+7 ($1) $2-$3-$4",
                      ),
                    ],
                  }),
                local_5?.state === "waiting" &&
                  imported_9(imported_14, {
                    children: imported_9("p", {
                      className: local_903bcb2a.status,
                      role: "status",
                      children:
                        "Ждём ваш звонок. После подтверждения продолжим автоматически.",
                    }),
                  }),
                local_5?.state === "preparing" &&
                  imported_9("p", {
                    className: local_903bcb2a.status,
                    role: "status",
                    children: "Готовим номер для звонка…",
                  }),
                local_5?.state === "confirmed" &&
                  imported_9(imported_14, {
                    children: [
                      imported_9("p", {
                        className: local_903bcb2a.status,
                        role: "status",
                        children: "Номер подтверждён",
                      }),
                      imported_9(imported_36, {
                        fullWidth: true,
                        loading: local_7,
                        disabled: arg_4,
                        onClick: () => {
                          local_32();
                        },
                        children: "Продолжить",
                      }),
                    ],
                  }),
                local_21 &&
                  imported_9(imported_14, {
                    children: [
                      imported_9("p", {
                        className: local_903bcb2a.error,
                        role: "alert",
                        children: local_782a603a,
                      }),
                      arg_12 &&
                        imported_9(imported_36, {
                          type: "button",
                          fullWidth: true,
                          size: "lg",
                          disabled: arg_4 || local_7 || local_17 > 0,
                          onClick: arg_12,
                          children: local_17
                            ? `Новая проверка через ${local_17} с`
                            : "Начать новую проверку",
                        }),
                    ],
                  }),
                local_5?.state === "failed" &&
                  imported_9("p", {
                    className: local_903bcb2a.status,
                    children: local_5.retryAt
                      ? "Не удалось подготовить номер для звонка."
                      : "Не удалось подготовить номер. Вернитесь назад или попробуйте позже.",
                  }),
                local_18 &&
                  !local_21 &&
                  imported_9(imported_36, {
                    type: "button",
                    variant: "secondary",
                    size: "md",
                    className: local_903bcb2a.otherNumber,
                    disabled: arg_4 || local_7,
                    loading: local_7,
                    onClick: () => {
                      local_31(local_5.attemptId);
                    },
                    children: "Другой номер",
                  }),
                local_9 &&
                  imported_9("p", {
                    className: local_903bcb2a.error,
                    role: "alert",
                    children: local_9,
                  }),
                (!local_21 || local_17 > 0) &&
                  imported_9("button", {
                    type: "button",
                    className: local_903bcb2a.back,
                    disabled: local_7,
                    onClick: () => {
                      if (arg_6 && arg_11) {
                        arg_11(local_5?.state === "expired", local_27.current);
                      } else {
                        local_30(false);
                      }
                    },
                    children: "Назад",
                  }),
                !arg_5 && imported_9(imported_42, {}),
              ],
            }),
          }),
        }),
      ],
    });
  }
  return null;
}
function fn_46ae795d({ available: arg, disabled: arg_2, onClick: arg_3 }) {
  const [local, local_2] = imported_11(false);
  imported_13(() => {
    const local = requestAnimationFrame(() => local_2(arg));
    return () => cancelAnimationFrame(local);
  }, [arg]);
  return imported_9("div", {
    className: local_e5cebc8f.reverseEntry,
    "data-ready": local && arg,
    "aria-hidden": !arg,
    inert: !arg,
    children: imported_9("div", {
      children: imported_9(imported_36, {
        type: "button",
        fullWidth: true,
        size: "lg",
        disabled: arg_2 || !arg,
        onClick: (arg) => {
          if (arg && !arg_2) {
            arg_3(arg);
          }
        },
        children: "Позвонить самому",
      }),
    }),
  });
}
function fn_386522ec(arg) {
  return imported_8.get(imported_43.auth.captchaPage, {
    signal: arg,
    skipErrorToast: true,
  });
}
const local_f06debfc = 4096;
const local_f06debfc_2 = 12000;
function fn_eb49b083({
  onVerify: arg,
  onExpire: arg_2,
  onError: arg_3,
  theme: arg_4 = "light",
}) {
  const local = imported_12(null);
  const [local_2, local_3] = imported_11(null);
  const [local_4, local_5] = imported_11(80);
  const [local_6, useSettingsStore] = imported_11("loading");
  const [local_7, local_8] = imported_11(0);
  const local_9 = imported_12({
    onVerify: arg,
    onExpire: arg_2,
    onError: arg_3,
  });
  imported_15(() => {
    local_9.current = {
      onVerify: arg,
      onExpire: arg_2,
      onError: arg_3,
    };
  }, [arg, arg_2, arg_3]);
  imported_13(() => {
    const local = new AbortController();
    const local_2 = window.setTimeout(() => {
      local.abort();
      useSettingsStore((arg) => {
        if (arg === "loading") {
          return "failed";
        }
        return arg;
      });
    }, local_f06debfc_2);
    fn_386522ec(local.signal)
      .then((arg) => {
        if (!local.signal.aborted) {
          local_3(arg);
        }
      })
      .catch(() => {
        if (!local.signal.aborted) {
          useSettingsStore("failed");
        }
      });
    return () => {
      local.abort();
      window.clearTimeout(local_2);
    };
  }, [local_7]);
  imported_13(() => {
    local_6 === "failed" && local_9.current.onError?.();
  }, [local_6]);
  imported_13(() => {
    local_2 && (local_2.provider, undefined);
  }, [local_2]);
  imported_15(() => {
    if (!local_2) {
      return;
    }
    const local = new URL(local_2.url, location.href).origin;
    const local_2 = (arg) => {
      if (arg.origin !== local || arg.source !== local.current?.contentWindow) {
        return;
      }
      let local;
      try {
        local = typeof arg.data === "string" ? JSON.parse(arg.data) : arg.data;
      } catch {
        return;
      }
      switch (local?.type) {
        case "token":
          if (
            typeof local.token === "string" &&
            local.token &&
            local.token.length <= local_f06debfc
          ) {
            local_9.current.onVerify({
              provider: local_2.provider,
              token: local.token,
            });
          }
          break;
        case "expired":
          local_9.current.onExpire?.();
          break;
        case "error":
          useSettingsStore("failed");
          break;
        case "size":
          if (
            typeof local.height === "number" &&
            Number.isFinite(local.height)
          ) {
            local_5(Math.max(65, Math.min(320, Math.ceil(local.height))));
          }
          useSettingsStore("ready");
          break;
        case "ready":
          useSettingsStore("ready");
          break;
      }
    };
    window.addEventListener("message", local_2);
    return () => window.removeEventListener("message", local_2);
  }, [local_2]);
  const local_10 = local_2
    ? `${local_2.url}${local_2.url.includes("?") ? "&" : "?"}theme=${arg_4}`
    : null;
  const local_11 = () => {
    local_3(null);
    local_5(80);
    useSettingsStore("loading");
    local_8((arg) => arg + 1);
  };
  const local_12 = local_6 === "ready";
  return imported_9("div", {
    style: {
      position: "relative",
      width: 300,
      minHeight: local_4,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    children: [
      local_6 === "failed"
        ? imported_9("div", {
            style: {
              display: "grid",
              gap: 10,
              textAlign: "center",
              padding: 12,
            },
            children: [
              imported_9("span", {
                role: "status",
                children: "Не удалось загрузить проверку.",
              }),
              imported_9(imported_36, {
                size: "sm",
                variant: "secondary",
                onClick: local_11,
                children: "Повторить",
              }),
            ],
          })
        : !local_12 &&
          imported_9(imported_37, {
            size: "md",
          }),
      local_10 &&
        local_6 !== "failed" &&
        imported_9("iframe", {
          ref: local,
          title: "Проверка",
          src: local_10,
          onError: () => useSettingsStore("failed"),
          style: {
            display: "block",
            width: 300,
            height: local_4,
            border: 0,
            maxWidth: "100%",
            position: local_12 ? "static" : "absolute",
            opacity: local_12 ? 1 : 0,
          },
        }),
    ],
  });
}
const local_3b2673c6 = "yr26_Qkw-UPsK";
const local_2adcc92f = "yr26_muqb9JLc";
const local_bca7f0a5 = "yr26_wRQGTN1p";
const local_335b441e = "yr26_8GAtPgDx";
const local_16c95301 = "yr26_AaLdYkac";
const local_b4ce8e6e = "yr26_vwCe0-JK";
const local_7ed0f072 = "yr26_cCRv7y1o";
const local_cfe30d4a = "yr26_vy9TNTHj";
const local_d5581148 = "yr26_PSAo2Syk";
const local_1b3f2cfc = {
  code: local_3b2673c6,
  slot: local_2adcc92f,
  glyph: local_bca7f0a5,
  settle: local_335b441e,
  focusFrame: local_16c95301,
  cursor: local_b4ce8e6e,
  error: local_7ed0f072,
  reject: local_cfe30d4a,
  success: local_d5581148,
};
function fn_c9012dbe({
  value: arg,
  length: arg_2,
  onChange: arg_3,
  disabled: arg_4 = false,
  status: arg_5 = "idle",
  label: arg_6 = "Код подтверждения",
}) {
  const [local, local_2] = imported_11(-1);
  const local_3 = imported_12([]);
  imported_13(() => {
    local_3.current[0]?.focus();
  }, [arg_2]);
  const local_4 = (arg) =>
    local_3.current[Math.max(0, Math.min(arg_2 - 1, arg))]?.focus();
  const useSettingsStore = (arg, arg_2) => {
    const local = arg.replace(/\D/g, "").slice(0, arg_2);
    if (!local) {
      return;
    }
    const local_2 = local.length === arg_2 ? 0 : arg_2;
    const local_3 = Array.from(
      {
        length: arg_2,
      },
      (arg, arg_2) => arg[arg_2] || "",
    );
    for (
      let local = 0;
      local < local.length && local_2 + local < arg_2;
      local++
    ) {
      local_3[local_2 + local] = local[local];
    }
    arg_3(local_3);
    local_4(local_2 + local.length);
  };
  return imported_9("div", {
    className: `${local_1b3f2cfc.code} ${arg_5 === "idle" ? "" : local_1b3f2cfc[arg_5]}`,
    role: "group",
    "aria-label": arg_6,
    style: {
      "--slots": arg_2,
      "--active": Math.max(local, 0),
    },
    "data-focused": local >= 0 && !arg_4,
    onBlur: (arg) => {
      if (!arg.currentTarget.contains(arg.relatedTarget)) {
        local_2(-1);
      }
    },
    children: [
      imported_9("span", {
        className: local_1b3f2cfc.focusFrame,
        "aria-hidden": "true",
      }),
      Array.from(
        {
          length: arg_2,
        },
        (arg, arg_2) =>
          imported_9(
            "div",
            {
              className: local_1b3f2cfc.slot,
              "data-filled": !!arg[arg_2],
              "data-current": local === arg_2,
              children: [
                imported_9("input", {
                  ref: (arg) => {
                    local_3.current[arg_2] = arg;
                  },
                  type: "text",
                  inputMode: "numeric",
                  pattern: "[0-9]*",
                  autoComplete: arg_2 === 0 ? "one-time-code" : "off",
                  "aria-label": `Цифра ${arg_2 + 1}`,
                  "aria-invalid": arg_5 === "error",
                  disabled: arg_4,
                  value: arg[arg_2] || "",
                  onFocus: (arg) => {
                    local_2(arg_2);
                    arg.currentTarget.select();
                  },
                  onInput: (arg) => {
                    const local = arg.currentTarget.value.replace(/\D/g, "");
                    if (local.length > 1) {
                      useSettingsStore(local, arg_2);
                      return;
                    }
                    const local_2 = Array.from(
                      {
                        length: arg_2,
                      },
                      (arg, arg_2) => arg[arg_2] || "",
                    );
                    local_2[arg_2] = local;
                    arg_3(local_2);
                    if (local) {
                      local_4(arg_2 + 1);
                    }
                  },
                  onPaste: (arg) => {
                    arg.preventDefault();
                    useSettingsStore(
                      arg.clipboardData?.getData("text") || "",
                      arg_2,
                    );
                  },
                  onKeyDown: (arg) => {
                    if (arg.key === "ArrowLeft") {
                      arg.preventDefault();
                      local_4(arg_2 - 1);
                    } else if (arg.key === "ArrowRight") {
                      arg.preventDefault();
                      local_4(arg_2 + 1);
                    } else if (arg.key === "Home") {
                      arg.preventDefault();
                      local_4(0);
                    } else if (arg.key === "End") {
                      arg.preventDefault();
                      local_4(arg_2 - 1);
                    } else if (arg.key === "Backspace" && !arg[arg_2]) {
                      arg.preventDefault();
                      local_4(arg_2 - 1);
                    }
                  },
                }),
                imported_9(
                  "span",
                  {
                    className: local_1b3f2cfc.glyph,
                    "aria-hidden": "true",
                    children: arg[arg_2] || "",
                  },
                  arg[arg_2] || "empty",
                ),
              ],
            },
            arg_2,
          ),
      ),
    ],
  });
}
const local_77df36d4 = {
  prefix: "+247",
  name: "о-в Вознесения",
  minLength: 5,
  length: 6,
  placeholder: "40123",
  nationalPrefix: "",
};
const local_765f32c1 = {
  prefix: "+971",
  name: "ОАЭ",
  minLength: 5,
  length: 12,
  placeholder: "501234567",
  nationalPrefix: "0",
};
const local_33a52c12 = {
  prefix: "+93",
  name: "Афганистан",
  minLength: 9,
  length: 9,
  placeholder: "701234567",
  nationalPrefix: "0",
};
const local_3f0deb8e = {
  prefix: "+1",
  name: "Антигуа и Барбуда",
  minLength: 10,
  length: 10,
  placeholder: "2684641234",
  nationalPrefix: "1",
};
const local_b8299c23 = {
  prefix: "+1",
  name: "Ангилья",
  minLength: 10,
  length: 10,
  placeholder: "2642351234",
  nationalPrefix: "1",
};
const local_abb2106f = {
  prefix: "+244",
  name: "Ангола",
  minLength: 9,
  length: 9,
  placeholder: "923123456",
  nationalPrefix: "",
};
const local_9bdedb9d = {
  prefix: "+54",
  name: "Аргентина",
  minLength: 10,
  length: 11,
  placeholder: "91123456789",
  nationalPrefix: "0",
};
const local_dce1e1d4 = {
  prefix: "+1",
  name: "Американское Самоа",
  minLength: 10,
  length: 10,
  placeholder: "6847331234",
  nationalPrefix: "1",
};
const local_3e08ab7e = {
  prefix: "+61",
  name: "Австралия",
  minLength: 5,
  length: 12,
  placeholder: "412345678",
  nationalPrefix: "0",
};
const local_82f32e24 = {
  prefix: "+297",
  name: "Аруба",
  minLength: 7,
  length: 7,
  placeholder: "5601234",
  nationalPrefix: "",
};
const local_3515a500 = {
  prefix: "+358",
  name: "Аландские о-ва",
  minLength: 5,
  length: 12,
  placeholder: "412345678",
  nationalPrefix: "0",
};
const local_2206ff86 = {
  prefix: "+1",
  name: "Барбадос",
  minLength: 10,
  length: 10,
  placeholder: "2462501234",
  nationalPrefix: "1",
};
const local_6f5f66a0 = {
  prefix: "+880",
  name: "Бангладеш",
  minLength: 6,
  length: 10,
  placeholder: "1812345678",
  nationalPrefix: "0",
};
const local_e8952317 = {
  prefix: "+226",
  name: "Буркина-Фасо",
  minLength: 8,
  length: 8,
  placeholder: "70123456",
  nationalPrefix: "",
};
const local_82460984 = {
  prefix: "+973",
  name: "Бахрейн",
  minLength: 8,
  length: 8,
  placeholder: "36001234",
  nationalPrefix: "",
};
const local_f37cd9fc = {
  prefix: "+257",
  name: "Бурунди",
  minLength: 8,
  length: 8,
  placeholder: "79561234",
  nationalPrefix: "",
};
const local_814ea965 = {
  prefix: "+229",
  name: "Бенин",
  minLength: 8,
  length: 10,
  placeholder: "0195123456",
  nationalPrefix: "",
};
const local_17e7c6d4 = {
  prefix: "+590",
  name: "Сен-Бартелеми",
  minLength: 9,
  length: 9,
  placeholder: "690001234",
  nationalPrefix: "0",
};
const local_eac6ca9b = {
  prefix: "+1",
  name: "Бермудские о-ва",
  minLength: 10,
  length: 10,
  placeholder: "4413701234",
  nationalPrefix: "1",
};
const local_6b70b095 = {
  prefix: "+673",
  name: "Бруней",
  minLength: 7,
  length: 7,
  placeholder: "7123456",
  nationalPrefix: "",
};
const local_348fe1ec = {
  prefix: "+591",
  name: "Боливия",
  minLength: 8,
  length: 9,
  placeholder: "71234567",
  nationalPrefix: "0",
};
const local_02b9d2bb = {
  prefix: "+599",
  name: "Бонэйр, Синт-Эстатиус и Саба",
  minLength: 7,
  length: 7,
  placeholder: "3181234",
  nationalPrefix: "",
};
const local_4f548660 = {
  prefix: "+55",
  name: "Бразилия",
  minLength: 8,
  length: 11,
  placeholder: "11961234567",
  nationalPrefix: "0",
};
const local_29786798 = {
  prefix: "+1",
  name: "Багамы",
  minLength: 10,
  length: 10,
  placeholder: "2423591234",
  nationalPrefix: "1",
};
const local_077aec32 = {
  prefix: "+975",
  name: "Бутан",
  minLength: 7,
  length: 8,
  placeholder: "17123456",
  nationalPrefix: "",
};
const local_e6f57a50 = {
  prefix: "+267",
  name: "Ботсвана",
  minLength: 7,
  length: 10,
  placeholder: "71123456",
  nationalPrefix: "",
};
const local_25c61f08 = {
  prefix: "+501",
  name: "Белиз",
  minLength: 7,
  length: 11,
  placeholder: "6221234",
  nationalPrefix: "",
};
const local_968e4829 = {
  prefix: "+61",
  name: "Кокосовые о-ва",
  minLength: 6,
  length: 12,
  placeholder: "412345678",
  nationalPrefix: "0",
};
const local_88e39bfa = {
  prefix: "+243",
  name: "Конго - Киншаса",
  minLength: 7,
  length: 10,
  placeholder: "991234567",
  nationalPrefix: "0",
};
const local_659377b5 = {
  prefix: "+236",
  name: "Центрально-Африканская Республика",
  minLength: 8,
  length: 8,
  placeholder: "70012345",
  nationalPrefix: "",
};
const local_9a0227fd = {
  prefix: "+242",
  name: "Конго - Браззавиль",
  minLength: 9,
  length: 9,
  placeholder: "061234567",
  nationalPrefix: "",
};
const local_5e4e4951 = {
  prefix: "+225",
  name: "Кот-д’Ивуар",
  minLength: 10,
  length: 10,
  placeholder: "0123456789",
  nationalPrefix: "",
};
const local_9c446b2a = {
  prefix: "+682",
  name: "о-ва Кука",
  minLength: 5,
  length: 5,
  placeholder: "71234",
  nationalPrefix: "",
};
const local_daa4de18 = {
  prefix: "+56",
  name: "Чили",
  minLength: 9,
  length: 11,
  placeholder: "221234567",
  nationalPrefix: "",
};
const local_0f7f5fcc = {
  prefix: "+237",
  name: "Камерун",
  minLength: 8,
  length: 9,
  placeholder: "671234567",
  nationalPrefix: "",
};
const local_317650ab = {
  prefix: "+57",
  name: "Колумбия",
  minLength: 8,
  length: 11,
  placeholder: "3211234567",
  nationalPrefix: "0",
};
const local_6ffd95d0 = {
  prefix: "+506",
  name: "Коста-Рика",
  minLength: 8,
  length: 10,
  placeholder: "83123456",
  nationalPrefix: "",
};
const local_160dae67 = {
  prefix: "+53",
  name: "Куба",
  minLength: 6,
  length: 10,
  placeholder: "51234567",
  nationalPrefix: "0",
};
const local_1782dd34 = {
  prefix: "+238",
  name: "Кабо-Верде",
  minLength: 7,
  length: 7,
  placeholder: "9911234",
  nationalPrefix: "",
};
const local_6a42fab0 = {
  prefix: "+599",
  name: "Кюрасао",
  minLength: 7,
  length: 8,
  placeholder: "95181234",
  nationalPrefix: "",
};
const local_e52bb8a8 = {
  prefix: "+61",
  name: "о-в Рождества",
  minLength: 6,
  length: 12,
  placeholder: "412345678",
  nationalPrefix: "0",
};
const local_b5ff3352 = {
  prefix: "+253",
  name: "Джибути",
  minLength: 8,
  length: 8,
  placeholder: "77831001",
  nationalPrefix: "",
};
const local_98bab6cf = {
  prefix: "+1",
  name: "Доминика",
  minLength: 10,
  length: 10,
  placeholder: "7672251234",
  nationalPrefix: "1",
};
const local_522183bc = {
  prefix: "+213",
  name: "Алжир",
  minLength: 8,
  length: 9,
  placeholder: "551234567",
  nationalPrefix: "0",
};
const local_cd48af75 = {
  prefix: "+593",
  name: "Эквадор",
  minLength: 8,
  length: 11,
  placeholder: "991234567",
  nationalPrefix: "0",
};
const local_c27cff95 = {
  prefix: "+20",
  name: "Египет",
  minLength: 8,
  length: 10,
  placeholder: "1001234567",
  nationalPrefix: "0",
};
const local_c3d62a67 = {
  prefix: "+212",
  name: "Западная Сахара",
  minLength: 9,
  length: 9,
  placeholder: "650123456",
  nationalPrefix: "0",
};
const local_7cc2b010 = {
  prefix: "+291",
  name: "Эритрея",
  minLength: 7,
  length: 7,
  placeholder: "7123456",
  nationalPrefix: "0",
};
const local_88a8a941 = {
  prefix: "+251",
  name: "Эфиопия",
  minLength: 9,
  length: 9,
  placeholder: "911234567",
  nationalPrefix: "0",
};
const local_073dfee8 = {
  prefix: "+679",
  name: "Фиджи",
  minLength: 7,
  length: 11,
  placeholder: "7012345",
  nationalPrefix: "",
};
const local_595b8fde = {
  prefix: "+500",
  name: "Фолклендские о-ва",
  minLength: 5,
  length: 5,
  placeholder: "51234",
  nationalPrefix: "",
};
const local_b435a1bc = {
  prefix: "+691",
  name: "Федеративные Штаты Микронезии",
  minLength: 7,
  length: 7,
  placeholder: "3501234",
  nationalPrefix: "",
};
const local_06d95413 = {
  prefix: "+298",
  name: "Фарерские о-ва",
  minLength: 6,
  length: 6,
  placeholder: "211234",
  nationalPrefix: "",
};
const local_c96e320b = {
  prefix: "+241",
  name: "Габон",
  minLength: 7,
  length: 8,
  placeholder: "06031234",
  nationalPrefix: "",
};
const local_acb2b431 = {
  prefix: "+1",
  name: "Гренада",
  minLength: 10,
  length: 10,
  placeholder: "4734031234",
  nationalPrefix: "1",
};
const local_69e9b311 = {
  prefix: "+594",
  name: "Французская Гвиана",
  minLength: 9,
  length: 9,
  placeholder: "694201234",
  nationalPrefix: "0",
};
const local_88c8f930 = {
  prefix: "+44",
  name: "Гернси",
  minLength: 7,
  length: 10,
  placeholder: "7781123456",
  nationalPrefix: "0",
};
const local_e67a6fbd = {
  prefix: "+233",
  name: "Гана",
  minLength: 8,
  length: 9,
  placeholder: "231234567",
  nationalPrefix: "0",
};
const local_63733d70 = {
  prefix: "+350",
  name: "Гибралтар",
  minLength: 8,
  length: 8,
  placeholder: "57123456",
  nationalPrefix: "",
};
const local_c7a9d3a8 = {
  prefix: "+299",
  name: "Гренландия",
  minLength: 6,
  length: 6,
  placeholder: "221234",
  nationalPrefix: "",
};
const local_b85fd3c9 = {
  prefix: "+220",
  name: "Гамбия",
  minLength: 7,
  length: 9,
  placeholder: "3012345",
  nationalPrefix: "",
};
const local_3eaabdeb = {
  prefix: "+224",
  name: "Гвинея",
  minLength: 8,
  length: 9,
  placeholder: "601123456",
  nationalPrefix: "",
};
const local_624d1630 = {
  prefix: "+590",
  name: "Гваделупа",
  minLength: 9,
  length: 9,
  placeholder: "690001234",
  nationalPrefix: "0",
};
const local_77802e8b = {
  prefix: "+240",
  name: "Экваториальная Гвинея",
  minLength: 9,
  length: 9,
  placeholder: "222123456",
  nationalPrefix: "",
};
const local_c4c063af = {
  prefix: "+502",
  name: "Гватемала",
  minLength: 8,
  length: 11,
  placeholder: "51234567",
  nationalPrefix: "",
};
const local_62219fab = {
  prefix: "+1",
  name: "Гуам",
  minLength: 10,
  length: 10,
  placeholder: "6713001234",
  nationalPrefix: "1",
};
const local_19717865 = {
  prefix: "+245",
  name: "Гвинея-Бисау",
  minLength: 7,
  length: 9,
  placeholder: "955012345",
  nationalPrefix: "",
};
const local_b0caa6f2 = {
  prefix: "+592",
  name: "Гайана",
  minLength: 7,
  length: 7,
  placeholder: "6091234",
  nationalPrefix: "",
};
const local_97c6a8ff = {
  prefix: "+852",
  name: "Гонконг (САР)",
  minLength: 5,
  length: 11,
  placeholder: "51234567",
  nationalPrefix: "",
};
const local_19699a97 = {
  prefix: "+504",
  name: "Гондурас",
  minLength: 8,
  length: 11,
  placeholder: "91234567",
  nationalPrefix: "",
};
const local_978e1926 = {
  prefix: "+509",
  name: "Гаити",
  minLength: 8,
  length: 8,
  placeholder: "34101234",
  nationalPrefix: "",
};
const local_a7abfd5c = {
  prefix: "+62",
  name: "Индонезия",
  minLength: 7,
  length: 13,
  placeholder: "812345678",
  nationalPrefix: "0",
};
const local_80ccc324 = {
  prefix: "+972",
  name: "Израиль",
  minLength: 7,
  length: 12,
  placeholder: "502345678",
  nationalPrefix: "0",
};
const local_e2a22b94 = {
  prefix: "+44",
  name: "о-в Мэн",
  minLength: 10,
  length: 10,
  placeholder: "7924123456",
  nationalPrefix: "0",
};
const local_5e916bf9 = {
  prefix: "+246",
  name: "Британская территория в Индийском океане",
  minLength: 7,
  length: 7,
  placeholder: "3801234",
  nationalPrefix: "",
};
const local_159ead69 = {
  prefix: "+964",
  name: "Ирак",
  minLength: 8,
  length: 10,
  placeholder: "7912345678",
  nationalPrefix: "0",
};
const local_4346affb = {
  prefix: "+44",
  name: "Джерси",
  minLength: 10,
  length: 10,
  placeholder: "7797712345",
  nationalPrefix: "0",
};
const local_290152fb = {
  prefix: "+1",
  name: "Ямайка",
  minLength: 10,
  length: 10,
  placeholder: "8762101234",
  nationalPrefix: "1",
};
const local_074ed68a = {
  prefix: "+962",
  name: "Иордания",
  minLength: 8,
  length: 9,
  placeholder: "790123456",
  nationalPrefix: "0",
};
const local_6c744402 = {
  prefix: "+81",
  name: "Япония",
  minLength: 8,
  length: 13,
  placeholder: "9012345678",
  nationalPrefix: "0",
};
const local_b32f88cb = {
  prefix: "+254",
  name: "Кения",
  minLength: 7,
  length: 10,
  placeholder: "712123456",
  nationalPrefix: "0",
};
const local_507ef91c = {
  prefix: "+855",
  name: "Камбоджа",
  minLength: 8,
  length: 10,
  placeholder: "91234567",
  nationalPrefix: "0",
};
const local_b4bba8cb = {
  prefix: "+686",
  name: "Кирибати",
  minLength: 5,
  length: 8,
  placeholder: "72001234",
  nationalPrefix: "0",
};
const local_1052d0d9 = {
  prefix: "+269",
  name: "Коморы",
  minLength: 7,
  length: 7,
  placeholder: "3212345",
  nationalPrefix: "",
};
const local_2a4a9a92 = {
  prefix: "+1",
  name: "Сент-Китс и Невис",
  minLength: 10,
  length: 10,
  placeholder: "8697652917",
  nationalPrefix: "1",
};
const local_7d466078 = {
  prefix: "+850",
  name: "КНДР",
  minLength: 8,
  length: 10,
  placeholder: "1921234567",
  nationalPrefix: "0",
};
const local_4a3f8ecf = {
  prefix: "+82",
  name: "Республика Корея",
  minLength: 5,
  length: 13,
  placeholder: "1020000000",
  nationalPrefix: "0",
};
const local_15cb5bbb = {
  prefix: "+965",
  name: "Кувейт",
  minLength: 7,
  length: 8,
  placeholder: "50012345",
  nationalPrefix: "",
};
const local_7917c43c = {
  prefix: "+1",
  name: "о-ва Кайман",
  minLength: 10,
  length: 10,
  placeholder: "3453231234",
  nationalPrefix: "1",
};
const local_4d060814 = {
  prefix: "+856",
  name: "Лаос",
  minLength: 8,
  length: 10,
  placeholder: "2023123456",
  nationalPrefix: "0",
};
const local_e77274fc = {
  prefix: "+961",
  name: "Ливан",
  minLength: 7,
  length: 8,
  placeholder: "71123456",
  nationalPrefix: "0",
};
const local_312029d5 = {
  prefix: "+1",
  name: "Сент-Люсия",
  minLength: 10,
  length: 10,
  placeholder: "7582845678",
  nationalPrefix: "1",
};
const local_f4eddb54 = {
  prefix: "+423",
  name: "Лихтенштейн",
  minLength: 7,
  length: 9,
  placeholder: "660234567",
  nationalPrefix: "0",
};
const local_536f5780 = {
  prefix: "+231",
  name: "Либерия",
  minLength: 7,
  length: 9,
  placeholder: "770123456",
  nationalPrefix: "0",
};
const local_dbeebe12 = {
  prefix: "+266",
  name: "Лесото",
  minLength: 8,
  length: 8,
  placeholder: "50123456",
  nationalPrefix: "",
};
const local_fd515183 = {
  prefix: "+218",
  name: "Ливия",
  minLength: 9,
  length: 9,
  placeholder: "912345678",
  nationalPrefix: "0",
};
const local_3de53fd8 = {
  prefix: "+212",
  name: "Марокко",
  minLength: 9,
  length: 9,
  placeholder: "650123456",
  nationalPrefix: "0",
};
const local_4cbcaa51 = {
  prefix: "+590",
  name: "Сен-Мартен",
  minLength: 9,
  length: 9,
  placeholder: "690001234",
  nationalPrefix: "0",
};
const local_6344eccc = {
  prefix: "+261",
  name: "Мадагаскар",
  minLength: 9,
  length: 9,
  placeholder: "321234567",
  nationalPrefix: "0",
};
const local_40b814de = {
  prefix: "+692",
  name: "Маршалловы о-ва",
  minLength: 7,
  length: 7,
  placeholder: "2351234",
  nationalPrefix: "1",
};
const local_0e7b041e = {
  prefix: "+223",
  name: "Мали",
  minLength: 8,
  length: 8,
  placeholder: "65012345",
  nationalPrefix: "",
};
const local_93c19ab9 = {
  prefix: "+95",
  name: "Мьянма (Бирма)",
  minLength: 6,
  length: 10,
  placeholder: "92123456",
  nationalPrefix: "0",
};
const local_2c318ef0 = {
  prefix: "+976",
  name: "Монголия",
  minLength: 8,
  length: 10,
  placeholder: "88123456",
  nationalPrefix: "0",
};
const local_ad8a13fe = {
  prefix: "+853",
  name: "Макао (САР)",
  minLength: 7,
  length: 8,
  placeholder: "66123456",
  nationalPrefix: "",
};
const local_e6c9a1d0 = {
  prefix: "+1",
  name: "Северные Марианские о-ва",
  minLength: 10,
  length: 10,
  placeholder: "6702345678",
  nationalPrefix: "1",
};
const local_42394e74 = {
  prefix: "+596",
  name: "Мартиника",
  minLength: 9,
  length: 9,
  placeholder: "696201234",
  nationalPrefix: "0",
};
const local_9e135b2f = {
  prefix: "+222",
  name: "Мавритания",
  minLength: 8,
  length: 8,
  placeholder: "22123456",
  nationalPrefix: "",
};
const local_8e82878a = {
  prefix: "+1",
  name: "Монтсеррат",
  minLength: 10,
  length: 10,
  placeholder: "6644923456",
  nationalPrefix: "1",
};
const local_d7428fc1 = {
  prefix: "+230",
  name: "Маврикий",
  minLength: 7,
  length: 10,
  placeholder: "52512345",
  nationalPrefix: "",
};
const local_ba3631d0 = {
  prefix: "+960",
  name: "Мальдивы",
  minLength: 7,
  length: 10,
  placeholder: "7712345",
  nationalPrefix: "",
};
const local_1a3ecc71 = {
  prefix: "+265",
  name: "Малави",
  minLength: 7,
  length: 9,
  placeholder: "991234567",
  nationalPrefix: "0",
};
const local_6a878401 = {
  prefix: "+52",
  name: "Мексика",
  minLength: 10,
  length: 10,
  placeholder: "2221234567",
  nationalPrefix: "",
};
const local_5261aed7 = {
  prefix: "+60",
  name: "Малайзия",
  minLength: 8,
  length: 10,
  placeholder: "123456789",
  nationalPrefix: "0",
};
const local_fb14a4d3 = {
  prefix: "+258",
  name: "Мозамбик",
  minLength: 8,
  length: 9,
  placeholder: "821234567",
  nationalPrefix: "",
};
const local_aeb1657b = {
  prefix: "+264",
  name: "Намибия",
  minLength: 8,
  length: 9,
  placeholder: "811234567",
  nationalPrefix: "0",
};
const local_06dca319 = {
  prefix: "+687",
  name: "Новая Каледония",
  minLength: 6,
  length: 6,
  placeholder: "751234",
  nationalPrefix: "",
};
const local_45eb192b = {
  prefix: "+227",
  name: "Нигер",
  minLength: 8,
  length: 8,
  placeholder: "93123456",
  nationalPrefix: "",
};
const local_53e7b868 = {
  prefix: "+672",
  name: "о-в Норфолк",
  minLength: 6,
  length: 6,
  placeholder: "381234",
  nationalPrefix: "",
};
const local_3eb4863b = {
  prefix: "+234",
  name: "Нигерия",
  minLength: 10,
  length: 12,
  placeholder: "8021234567",
  nationalPrefix: "0",
};
const local_1f4b2b89 = {
  prefix: "+505",
  name: "Никарагуа",
  minLength: 8,
  length: 8,
  placeholder: "81234567",
  nationalPrefix: "",
};
const local_810a52ac = {
  prefix: "+977",
  name: "Непал",
  minLength: 8,
  length: 11,
  placeholder: "9841234567",
  nationalPrefix: "0",
};
const local_babf60d3 = {
  prefix: "+674",
  name: "Науру",
  minLength: 7,
  length: 7,
  placeholder: "5551234",
  nationalPrefix: "",
};
const local_e2a40cd4 = {
  prefix: "+683",
  name: "Ниуэ",
  minLength: 4,
  length: 7,
  placeholder: "8884012",
  nationalPrefix: "",
};
const local_1fddcde1 = {
  prefix: "+64",
  name: "Новая Зеландия",
  minLength: 5,
  length: 10,
  placeholder: "211234567",
  nationalPrefix: "0",
};
const local_b27e4406 = {
  prefix: "+968",
  name: "Оман",
  minLength: 7,
  length: 9,
  placeholder: "92123456",
  nationalPrefix: "",
};
const local_d982ccf8 = {
  prefix: "+507",
  name: "Панама",
  minLength: 7,
  length: 11,
  placeholder: "61234567",
  nationalPrefix: "",
};
const local_e140d678 = {
  prefix: "+51",
  name: "Перу",
  minLength: 8,
  length: 9,
  placeholder: "912345678",
  nationalPrefix: "0",
};
const local_e5f807c6 = {
  prefix: "+689",
  name: "Французская Полинезия",
  minLength: 6,
  length: 9,
  placeholder: "87123456",
  nationalPrefix: "",
};
const local_1c5b597b = {
  prefix: "+675",
  name: "Папуа — Новая Гвинея",
  minLength: 7,
  length: 8,
  placeholder: "70123456",
  nationalPrefix: "",
};
const local_0664b6bd = {
  prefix: "+63",
  name: "Филиппины",
  minLength: 6,
  length: 13,
  placeholder: "9051234567",
  nationalPrefix: "0",
};
const local_8df13906 = {
  prefix: "+508",
  name: "Сен-Пьер и Микелон",
  minLength: 6,
  length: 9,
  placeholder: "551234",
  nationalPrefix: "0",
};
const local_30326496 = {
  prefix: "+1",
  name: "Пуэрто-Рико",
  minLength: 10,
  length: 10,
  placeholder: "7872345678",
  nationalPrefix: "1",
};
const local_7de4e3e5 = {
  prefix: "+970",
  name: "Палестинские территории",
  minLength: 8,
  length: 10,
  placeholder: "599123456",
  nationalPrefix: "0",
};
const local_22303149 = {
  prefix: "+680",
  name: "Палау",
  minLength: 7,
  length: 7,
  placeholder: "6201234",
  nationalPrefix: "",
};
const local_a27a127c = {
  prefix: "+595",
  name: "Парагвай",
  minLength: 6,
  length: 11,
  placeholder: "961456789",
  nationalPrefix: "0",
};
const local_db8763ce = {
  prefix: "+974",
  name: "Катар",
  minLength: 7,
  length: 11,
  placeholder: "33123456",
  nationalPrefix: "",
};
const local_2cadb6a5 = {
  prefix: "+262",
  name: "Реюньон",
  minLength: 9,
  length: 9,
  placeholder: "692123456",
  nationalPrefix: "0",
};
const local_3fec797c = {
  prefix: "+250",
  name: "Руанда",
  minLength: 8,
  length: 9,
  placeholder: "720123456",
  nationalPrefix: "0",
};
const local_87f03207 = {
  prefix: "+966",
  name: "Саудовская Аравия",
  minLength: 9,
  length: 10,
  placeholder: "512345678",
  nationalPrefix: "0",
};
const local_0db8fbc8 = {
  prefix: "+677",
  name: "Соломоновы о-ва",
  minLength: 5,
  length: 7,
  placeholder: "7421234",
  nationalPrefix: "",
};
const local_ae2fe6a5 = {
  prefix: "+248",
  name: "Сейшельские о-ва",
  minLength: 7,
  length: 7,
  placeholder: "2510123",
  nationalPrefix: "",
};
const local_6a740920 = {
  prefix: "+249",
  name: "Судан",
  minLength: 9,
  length: 9,
  placeholder: "911231234",
  nationalPrefix: "0",
};
const local_76762eb4 = {
  prefix: "+65",
  name: "Сингапур",
  minLength: 8,
  length: 11,
  placeholder: "81234567",
  nationalPrefix: "",
};
const local_0cf0b34d = {
  prefix: "+290",
  name: "о-в Св. Елены",
  minLength: 4,
  length: 5,
  placeholder: "51234",
  nationalPrefix: "",
};
const local_2da1b094 = {
  prefix: "+47",
  name: "Шпицберген и Ян-Майен",
  minLength: 5,
  length: 8,
  placeholder: "41234567",
  nationalPrefix: "",
};
const local_03b108a6 = {
  prefix: "+232",
  name: "Сьерра-Леоне",
  minLength: 8,
  length: 8,
  placeholder: "25123456",
  nationalPrefix: "0",
};
const local_c6ddaf54 = {
  prefix: "+378",
  name: "Сан-Марино",
  minLength: 8,
  length: 10,
  placeholder: "66661212",
  nationalPrefix: "",
};
const local_5fe53d8c = {
  prefix: "+221",
  name: "Сенегал",
  minLength: 9,
  length: 9,
  placeholder: "701234567",
  nationalPrefix: "",
};
const local_0f0c5743 = {
  prefix: "+252",
  name: "Сомали",
  minLength: 6,
  length: 9,
  placeholder: "71123456",
  nationalPrefix: "0",
};
const local_ea9ace9e = {
  prefix: "+597",
  name: "Суринам",
  minLength: 6,
  length: 7,
  placeholder: "7412345",
  nationalPrefix: "",
};
const local_4b2f413c = {
  prefix: "+211",
  name: "Южный Судан",
  minLength: 9,
  length: 9,
  placeholder: "977123456",
  nationalPrefix: "0",
};
const local_6eab3c28 = {
  prefix: "+239",
  name: "Сан-Томе и Принсипи",
  minLength: 7,
  length: 7,
  placeholder: "9812345",
  nationalPrefix: "",
};
const local_0af94021 = {
  prefix: "+503",
  name: "Сальвадор",
  minLength: 7,
  length: 11,
  placeholder: "70123456",
  nationalPrefix: "",
};
const local_eec9c49d = {
  prefix: "+1",
  name: "Синт-Мартен",
  minLength: 10,
  length: 10,
  placeholder: "7215205678",
  nationalPrefix: "1",
};
const local_e84f8a6d = {
  prefix: "+963",
  name: "Сирия",
  minLength: 8,
  length: 9,
  placeholder: "944567890",
  nationalPrefix: "0",
};
const local_4c7d80a4 = {
  prefix: "+268",
  name: "Эсватини",
  minLength: 8,
  length: 9,
  placeholder: "76123456",
  nationalPrefix: "",
};
const local_5081fb4e = {
  prefix: "+290",
  name: "Тристан-да-Кунья",
  minLength: 4,
  length: 4,
  placeholder: "8999",
  nationalPrefix: "",
};
const local_fa664027 = {
  prefix: "+1",
  name: "Тёркс и Кайкос",
  minLength: 10,
  length: 10,
  placeholder: "6492311234",
  nationalPrefix: "1",
};
const local_8f01b717 = {
  prefix: "+235",
  name: "Чад",
  minLength: 8,
  length: 8,
  placeholder: "63012345",
  nationalPrefix: "",
};
const local_d94237ec = {
  prefix: "+228",
  name: "Того",
  minLength: 8,
  length: 8,
  placeholder: "90112345",
  nationalPrefix: "",
};
const local_bd324155 = {
  prefix: "+66",
  name: "Таиланд",
  minLength: 8,
  length: 13,
  placeholder: "812345678",
  nationalPrefix: "0",
};
const local_42dcfd89 = {
  prefix: "+690",
  name: "Токелау",
  minLength: 4,
  length: 7,
  placeholder: "7290",
  nationalPrefix: "",
};
const local_aa943f52 = {
  prefix: "+670",
  name: "Восточный Тимор",
  minLength: 7,
  length: 8,
  placeholder: "77212345",
  nationalPrefix: "",
};
const local_4d5cbf97 = {
  prefix: "+216",
  name: "Тунис",
  minLength: 8,
  length: 8,
  placeholder: "20123456",
  nationalPrefix: "",
};
const local_68dbc9a9 = {
  prefix: "+676",
  name: "Тонга",
  minLength: 5,
  length: 7,
  placeholder: "7715123",
  nationalPrefix: "",
};
const local_61a0ff38 = {
  prefix: "+1",
  name: "Тринидад и Тобаго",
  minLength: 10,
  length: 10,
  placeholder: "8682911234",
  nationalPrefix: "1",
};
const local_eb711f34 = {
  prefix: "+688",
  name: "Тувалу",
  minLength: 5,
  length: 7,
  placeholder: "901234",
  nationalPrefix: "",
};
const local_e4c4ee62 = {
  prefix: "+886",
  name: "Тайвань",
  minLength: 7,
  length: 11,
  placeholder: "912345678",
  nationalPrefix: "0",
};
const local_0f543af4 = {
  prefix: "+255",
  name: "Танзания",
  minLength: 9,
  length: 9,
  placeholder: "621234567",
  nationalPrefix: "0",
};
const local_74f6dc8d = {
  prefix: "+256",
  name: "Уганда",
  minLength: 9,
  length: 9,
  placeholder: "712345678",
  nationalPrefix: "0",
};
const local_3e949ac7 = {
  prefix: "+598",
  name: "Уругвай",
  minLength: 4,
  length: 12,
  placeholder: "94231234",
  nationalPrefix: "0",
};
const local_530d216d = {
  prefix: "+39",
  name: "Ватикан",
  minLength: 6,
  length: 12,
  placeholder: "3123456789",
  nationalPrefix: "",
};
const local_50ddd249 = {
  prefix: "+1",
  name: "Сент-Винсент и Гренадины",
  minLength: 10,
  length: 10,
  placeholder: "7844301234",
  nationalPrefix: "1",
};
const local_868a8c33 = {
  prefix: "+58",
  name: "Венесуэла",
  minLength: 10,
  length: 10,
  placeholder: "4121234567",
  nationalPrefix: "0",
};
const local_6916d46c = {
  prefix: "+1",
  name: "Виргинские о-ва (Великобритания)",
  minLength: 10,
  length: 10,
  placeholder: "2843001234",
  nationalPrefix: "1",
};
const local_a3e20e59 = {
  prefix: "+1",
  name: "Виргинские о-ва (США)",
  minLength: 10,
  length: 10,
  placeholder: "3406421234",
  nationalPrefix: "1",
};
const local_b01b262a = {
  prefix: "+84",
  name: "Вьетнам",
  minLength: 7,
  length: 10,
  placeholder: "912345678",
  nationalPrefix: "0",
};
const local_bb666857 = {
  prefix: "+678",
  name: "Вануату",
  minLength: 5,
  length: 7,
  placeholder: "5912345",
  nationalPrefix: "",
};
const local_8ad10452 = {
  prefix: "+681",
  name: "Уоллис и Футуна",
  minLength: 6,
  length: 9,
  placeholder: "821234",
  nationalPrefix: "",
};
const local_a2c7f506 = {
  prefix: "+685",
  name: "Самоа",
  minLength: 5,
  length: 10,
  placeholder: "7212345",
  nationalPrefix: "",
};
const local_b05251c3 = {
  prefix: "+383",
  name: "Косово",
  minLength: 8,
  length: 12,
  placeholder: "43201234",
  nationalPrefix: "0",
};
const local_68c39dc6 = {
  prefix: "+967",
  name: "Йемен",
  minLength: 7,
  length: 9,
  placeholder: "712345678",
  nationalPrefix: "0",
};
const local_abe83e9d = {
  prefix: "+262",
  name: "Майотта",
  minLength: 9,
  length: 9,
  placeholder: "639012345",
  nationalPrefix: "0",
};
const local_291a88f1 = {
  prefix: "+27",
  name: "Южно-Африканская Республика",
  minLength: 5,
  length: 10,
  placeholder: "711234567",
  nationalPrefix: "0",
};
const local_bbcd86f1 = {
  prefix: "+260",
  name: "Замбия",
  minLength: 9,
  length: 9,
  placeholder: "955123456",
  nationalPrefix: "0",
};
const local_42fa1b8f = {
  prefix: "+263",
  name: "Зимбабве",
  minLength: 7,
  length: 10,
  placeholder: "712345678",
  nationalPrefix: "0",
};
const local_0dd5e23d = {
  ac: local_77df36d4,
  ae: local_765f32c1,
  af: local_33a52c12,
  ag: local_3f0deb8e,
  ai: local_b8299c23,
  ao: local_abb2106f,
  ar: local_9bdedb9d,
  as: local_dce1e1d4,
  au: local_3e08ab7e,
  aw: local_82f32e24,
  ax: local_3515a500,
  bb: local_2206ff86,
  bd: local_6f5f66a0,
  bf: local_e8952317,
  bh: local_82460984,
  bi: local_f37cd9fc,
  bj: local_814ea965,
  bl: local_17e7c6d4,
  bm: local_eac6ca9b,
  bn: local_6b70b095,
  bo: local_348fe1ec,
  bq: local_02b9d2bb,
  br: local_4f548660,
  bs: local_29786798,
  bt: local_077aec32,
  bw: local_e6f57a50,
  bz: local_25c61f08,
  cc: local_968e4829,
  cd: local_88e39bfa,
  cf: local_659377b5,
  cg: local_9a0227fd,
  ci: local_5e4e4951,
  ck: local_9c446b2a,
  cl: local_daa4de18,
  cm: local_0f7f5fcc,
  co: local_317650ab,
  cr: local_6ffd95d0,
  cu: local_160dae67,
  cv: local_1782dd34,
  cw: local_6a42fab0,
  cx: local_e52bb8a8,
  dj: local_b5ff3352,
  dm: local_98bab6cf,
  do: {
    prefix: "+1",
    name: "Доминиканская Республика",
    minLength: 10,
    length: 10,
    placeholder: "8092345678",
    nationalPrefix: "1",
  },
  dz: local_522183bc,
  ec: local_cd48af75,
  eg: local_c27cff95,
  eh: local_c3d62a67,
  er: local_7cc2b010,
  et: local_88a8a941,
  fj: local_073dfee8,
  fk: local_595b8fde,
  fm: local_b435a1bc,
  fo: local_06d95413,
  ga: local_c96e320b,
  gd: local_acb2b431,
  gf: local_69e9b311,
  gg: local_88c8f930,
  gh: local_e67a6fbd,
  gi: local_63733d70,
  gl: local_c7a9d3a8,
  gm: local_b85fd3c9,
  gn: local_3eaabdeb,
  gp: local_624d1630,
  gq: local_77802e8b,
  gt: local_c4c063af,
  gu: local_62219fab,
  gw: local_19717865,
  gy: local_b0caa6f2,
  hk: local_97c6a8ff,
  hn: local_19699a97,
  ht: local_978e1926,
  id: local_a7abfd5c,
  il: local_80ccc324,
  im: local_e2a22b94,
  io: local_5e916bf9,
  iq: local_159ead69,
  je: local_4346affb,
  jm: local_290152fb,
  jo: local_074ed68a,
  jp: local_6c744402,
  ke: local_b32f88cb,
  kh: local_507ef91c,
  ki: local_b4bba8cb,
  km: local_1052d0d9,
  kn: local_2a4a9a92,
  kp: local_7d466078,
  kr: local_4a3f8ecf,
  kw: local_15cb5bbb,
  ky: local_7917c43c,
  la: local_4d060814,
  lb: local_e77274fc,
  lc: local_312029d5,
  li: local_f4eddb54,
  lr: local_536f5780,
  ls: local_dbeebe12,
  ly: local_fd515183,
  ma: local_3de53fd8,
  mf: local_4cbcaa51,
  mg: local_6344eccc,
  mh: local_40b814de,
  ml: local_0e7b041e,
  mm: local_93c19ab9,
  mn: local_2c318ef0,
  mo: local_ad8a13fe,
  mp: local_e6c9a1d0,
  mq: local_42394e74,
  mr: local_9e135b2f,
  ms: local_8e82878a,
  mu: local_d7428fc1,
  mv: local_ba3631d0,
  mw: local_1a3ecc71,
  mx: local_6a878401,
  my: local_5261aed7,
  mz: local_fb14a4d3,
  na: local_aeb1657b,
  nc: local_06dca319,
  ne: local_45eb192b,
  nf: local_53e7b868,
  ng: local_3eb4863b,
  ni: local_1f4b2b89,
  np: local_810a52ac,
  nr: local_babf60d3,
  nu: local_e2a40cd4,
  nz: local_1fddcde1,
  om: local_b27e4406,
  pa: local_d982ccf8,
  pe: local_e140d678,
  pf: local_e5f807c6,
  pg: local_1c5b597b,
  ph: local_0664b6bd,
  pm: local_8df13906,
  pr: local_30326496,
  ps: local_7de4e3e5,
  pw: local_22303149,
  py: local_a27a127c,
  qa: local_db8763ce,
  re: local_2cadb6a5,
  rw: local_3fec797c,
  sa: local_87f03207,
  sb: local_0db8fbc8,
  sc: local_ae2fe6a5,
  sd: local_6a740920,
  sg: local_76762eb4,
  sh: local_0cf0b34d,
  sj: local_2da1b094,
  sl: local_03b108a6,
  sm: local_c6ddaf54,
  sn: local_5fe53d8c,
  so: local_0f0c5743,
  sr: local_ea9ace9e,
  ss: local_4b2f413c,
  st: local_6eab3c28,
  sv: local_0af94021,
  sx: local_eec9c49d,
  sy: local_e84f8a6d,
  sz: local_4c7d80a4,
  ta: local_5081fb4e,
  tc: local_fa664027,
  td: local_8f01b717,
  tg: local_d94237ec,
  th: local_bd324155,
  tk: local_42dcfd89,
  tl: local_aa943f52,
  tn: local_4d5cbf97,
  to: local_68dbc9a9,
  tt: local_61a0ff38,
  tv: local_eb711f34,
  tw: local_e4c4ee62,
  tz: local_0f543af4,
  ug: local_74f6dc8d,
  uy: local_3e949ac7,
  va: local_530d216d,
  vc: local_50ddd249,
  ve: local_868a8c33,
  vg: local_6916d46c,
  vi: local_a3e20e59,
  vn: local_b01b262a,
  vu: local_bb666857,
  wf: local_8ad10452,
  ws: local_a2c7f506,
  xk: local_b05251c3,
  ye: local_68c39dc6,
  yt: local_abe83e9d,
  za: local_291a88f1,
  zm: local_bbcd86f1,
  zw: local_42fa1b8f,
};
const local_e9a65893 = {
  ...local_0dd5e23d,
  ad: {
    prefix: "+376",
    name: "Андорра",
    minLength: 6,
    length: 9,
    placeholder: "312345",
    nationalPrefix: "",
  },
  al: {
    prefix: "+355",
    name: "Албания",
    minLength: 6,
    length: 9,
    placeholder: "672123456",
    nationalPrefix: "0",
  },
  am: {
    prefix: "+374",
    name: "Армения",
    minLength: 8,
    length: 8,
    placeholder: "77123456",
    nationalPrefix: "0",
  },
  at: {
    prefix: "+43",
    name: "Австрия",
    minLength: 6,
    length: 13,
    placeholder: "664123456",
    nationalPrefix: "0",
  },
  az: {
    prefix: "+994",
    name: "Азербайджан",
    minLength: 9,
    length: 9,
    placeholder: "401234567",
    nationalPrefix: "0",
  },
  ba: {
    prefix: "+387",
    name: "Босния и Герцеговина",
    minLength: 8,
    length: 9,
    placeholder: "61123456",
    nationalPrefix: "0",
  },
  be: {
    prefix: "+32",
    name: "Бельгия",
    minLength: 8,
    length: 9,
    placeholder: "450001234",
    nationalPrefix: "0",
  },
  bg: {
    prefix: "+359",
    name: "Болгария",
    minLength: 6,
    length: 12,
    placeholder: "43012345",
    nationalPrefix: "0",
  },
  by: {
    prefix: "+375",
    name: "Беларусь",
    minLength: 9,
    length: 9,
    placeholder: "294911911",
    nationalPrefix: "8",
  },
  ca: {
    prefix: "+1",
    name: "Канада",
    minLength: 10,
    length: 10,
    placeholder: "5062345678",
    nationalPrefix: "1",
  },
  ch: {
    prefix: "+41",
    name: "Швейцария",
    minLength: 9,
    length: 12,
    placeholder: "781234567",
    nationalPrefix: "0",
  },
  cy: {
    prefix: "+357",
    name: "Кипр",
    minLength: 8,
    length: 8,
    placeholder: "96123456",
    nationalPrefix: "",
  },
  cz: {
    prefix: "+420",
    name: "Чехия",
    minLength: 9,
    length: 12,
    placeholder: "601123456",
    nationalPrefix: "",
  },
  de: {
    prefix: "+49",
    name: "Германия",
    minLength: 6,
    length: 13,
    placeholder: "15123456789",
    nationalPrefix: "0",
  },
  dk: {
    prefix: "+45",
    name: "Дания",
    minLength: 8,
    length: 8,
    placeholder: "34412345",
    nationalPrefix: "",
  },
  ee: {
    prefix: "+372",
    name: "Эстония",
    minLength: 7,
    length: 10,
    placeholder: "51234567",
    nationalPrefix: "",
  },
  es: {
    prefix: "+34",
    name: "Испания",
    minLength: 9,
    length: 9,
    placeholder: "612345678",
    nationalPrefix: "",
  },
  fi: {
    prefix: "+358",
    name: "Финляндия",
    minLength: 5,
    length: 12,
    placeholder: "412345678",
    nationalPrefix: "0",
  },
  fr: {
    prefix: "+33",
    name: "Франция",
    minLength: 9,
    length: 9,
    placeholder: "612345678",
    nationalPrefix: "0",
  },
  gb: {
    prefix: "+44",
    name: "Великобритания",
    minLength: 7,
    length: 10,
    placeholder: "7400123456",
    nationalPrefix: "0",
  },
  ge: {
    prefix: "+995",
    name: "Грузия",
    minLength: 9,
    length: 9,
    placeholder: "555123456",
    nationalPrefix: "0",
  },
  gr: {
    prefix: "+30",
    name: "Греция",
    minLength: 10,
    length: 12,
    placeholder: "6912345678",
    nationalPrefix: "",
  },
  hr: {
    prefix: "+385",
    name: "Хорватия",
    minLength: 7,
    length: 9,
    placeholder: "921234567",
    nationalPrefix: "0",
  },
  hu: {
    prefix: "+36",
    name: "Венгрия",
    minLength: 8,
    length: 9,
    placeholder: "201234567",
    nationalPrefix: "06",
  },
  ie: {
    prefix: "+353",
    name: "Ирландия",
    minLength: 7,
    length: 10,
    placeholder: "850123456",
    nationalPrefix: "0",
  },
  is: {
    prefix: "+354",
    name: "Исландия",
    minLength: 7,
    length: 9,
    placeholder: "6111234",
    nationalPrefix: "",
  },
  it: {
    prefix: "+39",
    name: "Италия",
    minLength: 6,
    length: 12,
    placeholder: "3123456789",
    nationalPrefix: "",
  },
  kg: {
    prefix: "+996",
    name: "Киргизия",
    minLength: 9,
    length: 10,
    placeholder: "700123456",
    nationalPrefix: "0",
  },
  kz: {
    prefix: "+7",
    name: "Казахстан",
    minLength: 10,
    length: 10,
    placeholder: "7710009998",
    nationalPrefix: "8",
  },
  lt: {
    prefix: "+370",
    name: "Литва",
    minLength: 8,
    length: 8,
    placeholder: "61234567",
    nationalPrefix: "0",
  },
  lu: {
    prefix: "+352",
    name: "Люксембург",
    minLength: 5,
    length: 11,
    placeholder: "628123456",
    nationalPrefix: "",
  },
  lv: {
    prefix: "+371",
    name: "Латвия",
    minLength: 8,
    length: 8,
    placeholder: "21234567",
    nationalPrefix: "",
  },
  mc: {
    prefix: "+377",
    name: "Монако",
    minLength: 8,
    length: 9,
    placeholder: "612345678",
    nationalPrefix: "0",
  },
  md: {
    prefix: "+373",
    name: "Молдова",
    minLength: 8,
    length: 8,
    placeholder: "62112345",
    nationalPrefix: "0",
  },
  me: {
    prefix: "+382",
    name: "Черногория",
    minLength: 8,
    length: 9,
    placeholder: "60123456",
    nationalPrefix: "0",
  },
  mk: {
    prefix: "+389",
    name: "Северная Македония",
    minLength: 8,
    length: 8,
    placeholder: "72345678",
    nationalPrefix: "0",
  },
  mt: {
    prefix: "+356",
    name: "Мальта",
    minLength: 8,
    length: 8,
    placeholder: "96961234",
    nationalPrefix: "",
  },
  nl: {
    prefix: "+31",
    name: "Нидерланды",
    minLength: 6,
    length: 11,
    placeholder: "612345678",
    nationalPrefix: "0",
  },
  no: {
    prefix: "+47",
    name: "Норвегия",
    minLength: 6,
    length: 8,
    placeholder: "40612345",
    nationalPrefix: "",
  },
  pl: {
    prefix: "+48",
    name: "Польша",
    minLength: 6,
    length: 10,
    placeholder: "512345678",
    nationalPrefix: "",
  },
  pt: {
    prefix: "+351",
    name: "Португалия",
    minLength: 9,
    length: 9,
    placeholder: "912345678",
    nationalPrefix: "",
  },
  ro: {
    prefix: "+40",
    name: "Румыния",
    minLength: 6,
    length: 9,
    placeholder: "712034567",
    nationalPrefix: "0",
  },
  rs: {
    prefix: "+381",
    name: "Сербия",
    minLength: 6,
    length: 12,
    placeholder: "601234567",
    nationalPrefix: "0",
  },
  ru: {
    prefix: "+7",
    name: "Россия",
    minLength: 10,
    length: 10,
    placeholder: "9123456789",
    nationalPrefix: "8",
  },
  se: {
    prefix: "+46",
    name: "Швеция",
    minLength: 6,
    length: 12,
    placeholder: "701234567",
    nationalPrefix: "0",
  },
  si: {
    prefix: "+386",
    name: "Словения",
    minLength: 5,
    length: 8,
    placeholder: "31234567",
    nationalPrefix: "0",
  },
  sk: {
    prefix: "+421",
    name: "Словакия",
    minLength: 6,
    length: 9,
    placeholder: "912123456",
    nationalPrefix: "0",
  },
  tj: {
    prefix: "+992",
    name: "Таджикистан",
    minLength: 9,
    length: 9,
    placeholder: "917123456",
    nationalPrefix: "",
  },
  tm: {
    prefix: "+993",
    name: "Туркменистан",
    minLength: 8,
    length: 8,
    placeholder: "66123456",
    nationalPrefix: "8",
  },
  tr: {
    prefix: "+90",
    name: "Турция",
    minLength: 7,
    length: 13,
    placeholder: "5012345678",
    nationalPrefix: "0",
  },
  ua: {
    prefix: "+380",
    name: "Украина",
    minLength: 9,
    length: 10,
    placeholder: "501234567",
    nationalPrefix: "0",
  },
  us: {
    prefix: "+1",
    name: "Соединенные Штаты",
    minLength: 10,
    length: 10,
    placeholder: "2015550123",
    nationalPrefix: "1",
  },
  uz: {
    prefix: "+998",
    name: "Узбекистан",
    minLength: 9,
    length: 9,
    placeholder: "912345678",
    nationalPrefix: "",
  },
  in: {
    name: "Индия",
    prefix: "+91",
    minLength: 8,
    length: 13,
    placeholder: "8123456789",
    nationalPrefix: "0",
  },
  lk: {
    name: "Шри-Ланка",
    prefix: "+94",
    minLength: 9,
    length: 9,
    placeholder: "712345678",
    nationalPrefix: "0",
  },
  ir: {
    name: "Иран",
    prefix: "+98",
    minLength: 4,
    length: 10,
    placeholder: "9123456789",
    nationalPrefix: "0",
  },
  pk: {
    name: "Пакистан",
    prefix: "+92",
    minLength: 8,
    length: 12,
    placeholder: "3012345678",
    nationalPrefix: "0",
  },
  cn: {
    name: "Китай",
    prefix: "+86",
    minLength: 7,
    length: 12,
    placeholder: "13123456789",
    nationalPrefix: "",
  },
};
function fn_4c9902b6(arg, arg_2) {
  const local = local_e9a65893[arg];
  if (
    !/^\d+$/.test(arg_2) ||
    arg_2.length < local.minLength ||
    arg_2.length > local.length ||
    (arg === "ru" && !/^(?:9\d{9}|840\d{7})$/.test(arg_2)) ||
    (arg === "by" && !/^(?:25|29|33|44)\d{7}$/.test(arg_2))
  ) {
    return null;
  }
  const local_2 = local.prefix + arg_2;
  if (/^\+[1-9]\d{6,14}$/.test(local_2)) {
    return local_2;
  }
  return null;
}
function fn_82a705c0(arg) {
  if (arg === "by") {
    return "9 цифр после +375. Код мобильного номера: 25, 29, 33 или 44.";
  }
  if (arg === "ru") {
    return "10 цифр после +7.";
  }
  const local = local_e9a65893[arg];
  return `${local.minLength === local.length ? String(local.length) : `${local.minLength}–${local.length}`} цифр после ${local.prefix}.`;
}
const local_e06a974a =
  /^(?:(?:2(?:04|[23]6|[48]9|5[07]|63)|3(?:06|43|54|6[578]|82)|4(?:03|1[68]|[26]8|3[178]|50|74)|5(?:06|1[49]|48|79|8[147])|6(?:04|[18]3|39|47|72)|7(?:0[59]|42|53|78|8[02])|8(?:[06]7|19|25|7[39])|9(?:0[25]|42))[2-9]\d{6})$/;
const local_29aec277 = Object.keys(local_e9a65893).sort(
  (arg, arg_2) =>
    local_e9a65893[arg_2].prefix.length - local_e9a65893[arg].prefix.length,
);
function fn_301061e1(arg, arg_2) {
  if (!/^[+\d\s()-]*$/.test(arg)) {
    return {
      country: arg_2,
      digits: "",
      error: "В номере допустимы только цифры.",
    };
  }
  let local = arg.replace(/[\s()-]/g, "");
  if (local.startsWith("00")) {
    local = `+${local.slice(2)}`;
  }
  let local_2 = arg_2;
  let local_3 = local;
  if (local.startsWith("+")) {
    const local = local_29aec277.find((arg) =>
      local.startsWith(local_e9a65893[arg].prefix),
    );
    if (!local) {
      return {
        country: local_2,
        digits: "",
        error: "Выберите страну из списка.",
      };
    }
    const local_2 = local_e9a65893[local].prefix;
    local_2 = local_e9a65893[arg_2].prefix === local_2 ? arg_2 : local;
    local_3 = local.slice(local_2.length);
    if (local_2 === "+7") {
      local_2 = /^[67]/.test(local_3) ? "kz" : local_3 ? "ru" : local_2;
    }
    if (local_2 === "+1" && local_3.length === 10) {
      local_2 = local_e06a974a.test(local_3) ? "ca" : "us";
    }
  } else {
    if (/^375\d{9}$/.test(local)) {
      local_2 = "by";
      local_3 = local.slice(3);
    } else if (arg_2 === "by" && /^80\d{9}$/.test(local)) {
      local_3 = local.slice(2);
    } else if (
      ((arg_2 === "ru" || arg_2 === "kz") && /^[78]\d{10}$/.test(local)) ||
      ((arg_2 === "ca" || arg_2 === "us") && /^1\d{10}$/.test(local))
    ) {
      local_3 = local.slice(1);
    }
  }
  const local_4 = local_e9a65893[local_2];
  if (
    local_2 !== "it" &&
    local_4.nationalPrefix === "0" &&
    local_3.startsWith("0")
  ) {
    local_3 = local_3.slice(1);
  }
  if (local_2 === "hu" && local_3.startsWith("06")) {
    local_3 = local_3.slice(2);
  }
  if (/^\d*$/.test(local_3)) {
    if (local_3.length > local_4.length) {
      return {
        country: local_2,
        digits: "",
        error: `Слишком длинный номер. ${fn_82a705c0(local_2)}`,
      };
    }
    return {
      country: local_2,
      digits: local_3,
      error: "",
    };
  }
  return {
    country: local_2,
    digits: "",
    error: "В номере допустимы только цифры.",
  };
}
const local_c512743c = ["direct", "reverse"];
const local_02a64186 = (arg) => {
  const local = {
    countries: [],
    methods: {},
    message: new Set(),
  };
  for (const local of arg.regions) {
    const local = local.region.toLowerCase();
    if (!Object.hasOwn(local_e9a65893, local)) {
      continue;
    }
    const local_2 = Array.isArray(local.methods)
      ? local.methods.filter((arg) => local_c512743c.includes(arg))
      : ["direct"];
    local.countries.push(local);
    local.methods[local] = local_2;
    if (local.message) {
      local.message.add(local);
    }
  }
  return local;
};
let local_0a9fda83 = null;
let local_0a9fda83_2 = null;
function fn_0b864cab() {
  const [local, local_2] = imported_11(local_0a9fda83);
  imported_13(() => {
    if (local) {
      return;
    }
    let local = true;
    local_0a9fda83_2 ??= fetch("/api/v1/auth/phone/config", {
      cache: "no-store",
      headers: {
        "X-ITD-Phone-Message": "1",
      },
    })
      .then((arg) => {
        if (!arg.ok) {
          throw new Error("Phone configuration unavailable");
        }
        return arg.json();
      })
      .then((arg) => (local_0a9fda83 = local_02a64186(arg)))
      .catch((arg) => {
        local_0a9fda83_2 = null;
        throw arg;
      });
    local_0a9fda83_2.then(
      (arg) => {
        if (local) {
          local_2(arg);
        }
      },
      () => {},
    );
    return () => {
      local = false;
    };
  }, [local]);
  return local;
}
const local_292c0309 = (arg, arg_2) =>
  !!arg?.methods[arg_2]?.includes("direct");
const local_5652aa21 = (arg, arg_2) =>
  local_292c0309(arg, arg_2) || !!arg?.message.has(arg_2);
const local_b5e072a8 = (arg, arg_2) =>
  !!arg?.methods[arg_2]?.includes("reverse");
const local_3c3f0784 = "../assets/ad-rkd3-yrwc-2.svg";
const local_30d86b85 = "../assets/al-bdcd-gh0-i.svg";
const local_8265ddca =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-am'%20viewBox='0%200%20640%20480'%3e%3cpath%20fill='%23d90012'%20d='M0%200h640v160H0z'/%3e%3cpath%20fill='%230033a0'%20d='M0%20160h640v160H0z'/%3e%3cpath%20fill='%23f2a800'%20d='M0%20320h640v160H0z'/%3e%3c/svg%3e";
const local_d3549a11 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-at'%20viewBox='0%200%20640%20480'%3e%3cpath%20fill='%23fff'%20d='M0%20160h640v160H0z'/%3e%3cpath%20fill='%23c8102e'%20d='M0%200h640v160H0zm0%20320h640v160H0z'/%3e%3c/svg%3e";
const local_c8af7900 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-az'%20viewBox='0%200%20640%20480'%3e%3cpath%20fill='%233f9c35'%20d='M.1%200h640v480H.1z'/%3e%3cpath%20fill='%23ed2939'%20d='M.1%200h640v320H.1z'/%3e%3cpath%20fill='%2300b9e4'%20d='M.1%200h640v160H.1z'/%3e%3ccircle%20cx='304'%20cy='240'%20r='72'%20fill='%23fff'/%3e%3ccircle%20cx='320'%20cy='240'%20r='60'%20fill='%23ed2939'/%3e%3cpath%20fill='%23fff'%20d='m384%20200%207.7%2021.5%2020.6-9.8-9.8%2020.7L424%20240l-21.5%207.7%209.8%2020.6-20.6-9.8L384%20280l-7.7-21.5-20.6%209.8%209.8-20.6L344%20240l21.5-7.7-9.8-20.6%2020.6%209.8z'/%3e%3c/svg%3e";
const local_107493d7 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-ba'%20viewBox='0%200%20640%20480'%3e%3cdefs%3e%3cclipPath%20id='ba-a'%3e%3cpath%20fill-opacity='.7'%20d='M-85.3%200h682.6v512H-85.3z'/%3e%3c/clipPath%3e%3c/defs%3e%3cg%20fill-rule='evenodd'%20clip-path='url(%23ba-a)'%20transform='translate(80)scale(.9375)'%3e%3cpath%20fill='%23009'%20d='M-85.3%200h682.6v512H-85.3z'/%3e%3cpath%20fill='%23FC0'%20d='m56.5%200%20511%20512.3V.3z'/%3e%3cpath%20fill='%23FFF'%20d='M439.9%20481.5%20412%20461.2l-28.6%2020.2%2010.8-33.2-28.2-20.5h35l10.8-33.2%2010.7%2033.3h35l-28%2020.7zm81.3%2010.4-35-.1-10.7-33.3-10.8%2033.2h-35l28.2%2020.5-10.8%2033.2%2028.6-20.2%2028%2020.3-10.5-33zM365.6%20384.7l28-20.7-35-.1-10.7-33.2-10.8%2033.2-35-.1%2028.2%2020.5-10.8%2033.3%2028.6-20.3%2028%2020.4zm-64.3-64.5%2028-20.6-35-.1-10.7-33.3-10.9%2033.2h-34.9l28.2%2020.5-10.8%2033.2%2028.6-20.2%2027.9%2020.3zm-63.7-63.6%2028-20.7h-35L220%20202.5l-10.8%2033.2h-35l28.2%2020.4-10.8%2033.3%2028.6-20.3%2028%2020.4-10.5-33zm-64.4-64.3%2028-20.6-35-.1-10.7-33.3-10.9%2033.2h-34.9L138%20192l-10.8%2033.2%2028.6-20.2%2027.9%2020.3-10.4-33zm-63.6-63.9%2027.9-20.7h-35L91.9%2074.3%2081%20107.6H46L74.4%20128l-10.9%2033.2L92.1%20141l27.8%2020.4zm-64-64%2027.9-20.7h-35L27.9%2010.3%2017%2043.6h-35L10.4%2064l-11%2033.3L28.1%2077l27.8%2020.4zm-64-64L9.4-20.3h-35l-10.7-33.3L-47-20.4h-35L-53.7%200l-10.8%2033.2L-35.9%2013l27.8%2020.4z'/%3e%3c/g%3e%3c/svg%3e";
const local_35796995 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-be'%20viewBox='0%200%20640%20480'%3e%3cg%20fill-rule='evenodd'%20stroke-width='1pt'%3e%3cpath%20fill='%23000001'%20d='M0%200h213.3v480H0z'/%3e%3cpath%20fill='%23ffd90c'%20d='M213.3%200h213.4v480H213.3z'/%3e%3cpath%20fill='%23f31830'%20d='M426.7%200H640v480H426.7z'/%3e%3c/g%3e%3c/svg%3e";
const local_44824f33 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-bg'%20viewBox='0%200%20640%20480'%3e%3cpath%20fill='%23fff'%20d='M0%200h640v160H0z'/%3e%3cpath%20fill='%2300966e'%20d='M0%20160h640v160H0z'/%3e%3cpath%20fill='%23d62612'%20d='M0%20320h640v160H0z'/%3e%3c/svg%3e";
const local_e8b573ab = "../assets/by-be-hsdmql.svg";
const local_31b31c20 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-ca'%20viewBox='0%200%20640%20480'%3e%3cpath%20fill='%23fff'%20d='M150.1%200h339.7v480H150z'/%3e%3cpath%20fill='%23d52b1e'%20d='M-19.7%200h169.8v480H-19.7zm509.5%200h169.8v480H489.9zM201%20232l-13.3%204.4%2061.4%2054c4.7%2013.7-1.6%2017.8-5.6%2025l66.6-8.4-1.6%2067%2013.9-.3-3.1-66.6%2066.7%208c-4.1-8.7-7.8-13.3-4-27.2l61.3-51-10.7-4c-8.8-6.8%203.8-32.6%205.6-48.9%200%200-35.7%2012.3-38%205.8l-9.2-17.5-32.6%2035.8c-3.5.9-5-.5-5.9-3.5l15-74.8-23.8%2013.4q-3.2%201.3-5.2-2.2l-23-46-23.6%2047.8q-2.8%202.5-5%20.7L264%20130.8l13.7%2074.1c-1.1%203-3.7%203.8-6.7%202.2l-31.2-35.3c-4%206.5-6.8%2017.1-12.2%2019.5s-23.5-4.5-35.6-7c4.2%2014.8%2017%2039.6%209%2047.7'/%3e%3c/svg%3e";
const local_722eac1c =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-ch'%20viewBox='0%200%20640%20480'%3e%3cg%20fill-rule='evenodd'%20stroke-width='1pt'%3e%3cpath%20fill='red'%20d='M0%200h640v480H0z'/%3e%3cg%20fill='%23fff'%3e%3cpath%20d='M170%20195h300v90H170z'/%3e%3cpath%20d='M275%2090h90v300h-90z'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e";
const local_cde552b0 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20id='flag-icons-cn'%20viewBox='0%200%20640%20480'%3e%3cdefs%3e%3cpath%20id='cn-a'%20fill='%23ff0'%20d='M-.6.8%200-1%20.6.8-1-.3h2z'/%3e%3c/defs%3e%3cpath%20fill='%23ee1c25'%20d='M0%200h640v480H0z'/%3e%3cuse%20xlink:href='%23cn-a'%20width='30'%20height='20'%20transform='matrix(71.9991%200%200%2072%20120%20120)'/%3e%3cuse%20xlink:href='%23cn-a'%20width='30'%20height='20'%20transform='matrix(-12.33562%20-20.5871%2020.58684%20-12.33577%20240.3%2048)'/%3e%3cuse%20xlink:href='%23cn-a'%20width='30'%20height='20'%20transform='matrix(-3.38573%20-23.75998%2023.75968%20-3.38578%20288%2095.8)'/%3e%3cuse%20xlink:href='%23cn-a'%20width='30'%20height='20'%20transform='matrix(6.5991%20-23.0749%2023.0746%206.59919%20288%20168)'/%3e%3cuse%20xlink:href='%23cn-a'%20width='30'%20height='20'%20transform='matrix(14.9991%20-18.73557%2018.73533%2014.99929%20240%20216)'/%3e%3c/svg%3e";
const local_3fc8f100 = "../assets/cy-cbwsm-qmd-2.svg";
const local_4e8b6083 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-cz'%20viewBox='0%200%20640%20480'%3e%3cpath%20fill='%23fff'%20d='M0%200h640v240H0z'/%3e%3cpath%20fill='%23d7141a'%20d='M0%20240h640v240H0z'/%3e%3cpath%20fill='%2311457e'%20d='M360%20240%200%200v480z'/%3e%3c/svg%3e";
const local_594bdc75 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-de'%20viewBox='0%200%20640%20480'%3e%3cpath%20fill='%23fc0'%20d='M0%20320h640v160H0z'/%3e%3cpath%20fill='%23000001'%20d='M0%200h640v160H0z'/%3e%3cpath%20fill='red'%20d='M0%20160h640v160H0z'/%3e%3c/svg%3e";
const local_1122dc91 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-dk'%20viewBox='0%200%20640%20480'%3e%3cpath%20fill='%23c8102e'%20d='M0%200h640.1v480H0z'/%3e%3cpath%20fill='%23fff'%20d='M205.7%200h68.6v480h-68.6z'/%3e%3cpath%20fill='%23fff'%20d='M0%20205.7h640.1v68.6H0z'/%3e%3c/svg%3e";
const local_87bd8950 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-ee'%20viewBox='0%200%20640%20480'%3e%3cpath%20fill='%231791ff'%20d='M0%200h640v160H0z'/%3e%3cpath%20fill='%23000001'%20d='M0%20160h640v160H0z'/%3e%3cpath%20fill='%23fff'%20d='M0%20320h640v160H0z'/%3e%3c/svg%3e";
const local_5e58938e = "../assets/es-ckximb-j1-2.svg";
const local_0542caac =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-fi'%20viewBox='0%200%20640%20480'%3e%3cpath%20fill='%23fff'%20d='M0%200h640v480H0z'/%3e%3cpath%20fill='%23002f6c'%20d='M0%20174.5h640v131H0z'/%3e%3cpath%20fill='%23002f6c'%20d='M175.5%200h130.9v480h-131z'/%3e%3c/svg%3e";
const local_a4b448b2 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-fr'%20viewBox='0%200%20640%20480'%3e%3cpath%20fill='%23fff'%20d='M0%200h640v480H0z'/%3e%3cpath%20fill='%23000091'%20d='M0%200h213.3v480H0z'/%3e%3cpath%20fill='%23e1000f'%20d='M426.7%200H640v480H426.7z'/%3e%3c/svg%3e";
const local_87674aba =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-gb'%20viewBox='0%200%20640%20480'%3e%3cpath%20fill='%23012169'%20d='M0%200h640v480H0z'/%3e%3cpath%20fill='%23FFF'%20d='m75%200%20244%20181L562%200h78v62L400%20241l240%20178v61h-80L320%20301%2081%20480H0v-60l239-178L0%2064V0z'/%3e%3cpath%20fill='%23C8102E'%20d='m424%20281%20216%20159v40L369%20281zm-184%2020%206%2035L54%20480H0zM640%200v3L391%20191l2-44L590%200zM0%200l239%20176h-60L0%2042z'/%3e%3cpath%20fill='%23FFF'%20d='M241%200v480h160V0zM0%20160v160h640V160z'/%3e%3cpath%20fill='%23C8102E'%20d='M0%20193v96h640v-96zM273%200v480h96V0z'/%3e%3c/svg%3e";
const local_3cd4809d =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-ge'%20viewBox='0%200%20640%20480'%3e%3cpath%20fill='%23fff'%20d='M0%200h640v480H0z'/%3e%3cpath%20fill='red'%20d='M272%200h96v480h-96z'/%3e%3cpath%20fill='red'%20d='M0%20192h640v96H0z'/%3e%3cpath%20fill='red'%20fill-rule='evenodd'%20d='M146.8%20373.1c1-16.8%204-31.1%204-31.1s-9.8%201-14.8%201-14.8-1-14.8-1%203%2014.3%204%2031.2c-16.9-1-31.2-4-31.2-4s1%207.4%201%2014.8-1%2014.8-1%2014.8%2014.3-3%2031.2-4c-1%2016.9-4%2031.2-4%2031.2s7.4-1%2014.8-1%2014.8%201%2014.8%201-3-14.3-4-31.2c16.9%201%2031.2%204%2031.2%204s-1-9.8-1-14.8%201-14.8%201-14.8-14.3%203-31.1%204zm368-288c1-16.8%204-31.1%204-31.1s-9.8%201-14.8%201-14.8-1-14.8-1%203%2014.3%204%2031.1c-16.9-1-31.2-3.9-31.2-3.9s1%207.4%201%2014.8-1%2014.8-1%2014.8%2014.3-3%2031.2-4c-1%2016.9-4%2031.2-4%2031.2s7.4-1%2014.8-1%2014.8%201%2014.8%201-3-14.3-4-31.1c16.9%201%2031.2%204%2031.2%204s-1-10-1-14.9%201-14.8%201-14.8-14.3%203-31.2%204zm-368%200c1-16.8%204-31.1%204-31.1s-9.8%201-14.8%201-14.8-1-14.8-1%203%2014.3%204%2031.2c-16.9-1-31.2-4-31.2-4s1%207.4%201%2014.8-1%2014.8-1%2014.8%2014.3-3%2031.2-4c-1%2016.9-4%2031.2-4%2031.2s7.4-1%2014.8-1%2014.8%201%2014.8%201-3-14.3-4-31.2c16.9%201%2031.2%204%2031.2%204s-1-9.8-1-14.8%201-14.8%201-14.8-14.3%203-31.1%204zm368%20288c1-16.8%204-31.1%204-31.1s-9.8%201-14.8%201-14.8-1-14.8-1%203%2014.3%204%2031.2c-16.9-1-31.2-4-31.2-4s1%207.4%201%2014.8-1%2014.8-1%2014.8%2014.3-3%2031.2-4c-1%2016.9-4%2031.2-4%2031.2s7.4-1%2014.8-1%2014.8%201%2014.8%201-3-14.3-4-31.2c16.9%201%2031.2%204%2031.2%204s-1-9.8-1-14.8%201-14.8%201-14.8-14.3%203-31.2%204z'/%3e%3c/svg%3e";
const local_de9292fb =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-gr'%20viewBox='0%200%20640%20480'%3e%3cpath%20fill='%230d5eaf'%20fill-rule='evenodd'%20d='M0%200h640v53.3H0z'/%3e%3cpath%20fill='%23fff'%20fill-rule='evenodd'%20d='M0%2053.3h640v53.4H0z'/%3e%3cpath%20fill='%230d5eaf'%20fill-rule='evenodd'%20d='M0%20106.7h640V160H0z'/%3e%3cpath%20fill='%23fff'%20fill-rule='evenodd'%20d='M0%20160h640v53.3H0z'/%3e%3cpath%20fill='%230d5eaf'%20d='M0%200h266.7v266.7H0z'/%3e%3cpath%20fill='%230d5eaf'%20fill-rule='evenodd'%20d='M0%20213.3h640v53.4H0z'/%3e%3cpath%20fill='%23fff'%20fill-rule='evenodd'%20d='M0%20266.7h640V320H0z'/%3e%3cpath%20fill='%230d5eaf'%20fill-rule='evenodd'%20d='M0%20320h640v53.3H0z'/%3e%3cpath%20fill='%23fff'%20fill-rule='evenodd'%20d='M0%20373.3h640v53.4H0z'/%3e%3cg%20fill='%23fff'%20fill-rule='evenodd'%20stroke-width='1.3'%3e%3cpath%20d='M106.7%200H160v266.7h-53.3z'/%3e%3cpath%20d='M0%20106.7h266.7V160H0z'/%3e%3c/g%3e%3cpath%20fill='%230d5eaf'%20d='M0%20426.7h640V480H0z'/%3e%3c/svg%3e";
const local_ae8a5fd2 = "../assets/hr-bsg-s-ode-2.svg";
const local_8cf45294 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-hu'%20viewBox='0%200%20640%20480'%3e%3cg%20fill-rule='evenodd'%3e%3cpath%20fill='%23fff'%20d='M640%20480H0V0h640z'/%3e%3cpath%20fill='%23388d00'%20d='M640%20480H0V320h640z'/%3e%3cpath%20fill='%23d43516'%20d='M640%20160.1H0V.1h640z'/%3e%3c/g%3e%3c/svg%3e";
const local_3cf0dbc5 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-ie'%20viewBox='0%200%20640%20480'%3e%3cg%20fill-rule='evenodd'%20stroke-width='1pt'%3e%3cpath%20fill='%23fff'%20d='M0%200h640v480H0z'/%3e%3cpath%20fill='%23009A49'%20d='M0%200h213.3v480H0z'/%3e%3cpath%20fill='%23FF7900'%20d='M426.7%200H640v480H426.7z'/%3e%3c/g%3e%3c/svg%3e";
const local_96da3a7a =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20id='flag-icons-in'%20viewBox='0%200%20640%20480'%3e%3cpath%20fill='%23f93'%20d='M0%200h640v160H0z'/%3e%3cpath%20fill='%23fff'%20d='M0%20160h640v160H0z'/%3e%3cpath%20fill='%23128807'%20d='M0%20320h640v160H0z'/%3e%3cg%20transform='matrix(3.2%200%200%203.2%20320%20240)'%3e%3ccircle%20r='20'%20fill='%23008'/%3e%3ccircle%20r='17.5'%20fill='%23fff'/%3e%3ccircle%20r='3.5'%20fill='%23008'/%3e%3cg%20id='in-d'%3e%3cg%20id='in-c'%3e%3cg%20id='in-b'%3e%3cg%20id='in-a'%20fill='%23008'%3e%3ccircle%20r='.9'%20transform='rotate(7.5%20-8.8%20133.5)'/%3e%3cpath%20d='M0%2017.5.6%207%200%202l-.6%205z'/%3e%3c/g%3e%3cuse%20xlink:href='%23in-a'%20width='100%25'%20height='100%25'%20transform='rotate(15)'/%3e%3c/g%3e%3cuse%20xlink:href='%23in-b'%20width='100%25'%20height='100%25'%20transform='rotate(30)'/%3e%3c/g%3e%3cuse%20xlink:href='%23in-c'%20width='100%25'%20height='100%25'%20transform='rotate(60)'/%3e%3c/g%3e%3cuse%20xlink:href='%23in-d'%20width='100%25'%20height='100%25'%20transform='rotate(120)'/%3e%3cuse%20xlink:href='%23in-d'%20width='100%25'%20height='100%25'%20transform='rotate(-120)'/%3e%3c/g%3e%3c/svg%3e";
const local_93d63d9f = "../assets/ir-ze-ex-hx-h4-2.svg";
const local_ce3fe3bc =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-is'%20viewBox='0%200%20640%20480'%3e%3cdefs%3e%3cclipPath%20id='is-a'%3e%3cpath%20fill-opacity='.7'%20d='M0%200h640v480H0z'/%3e%3c/clipPath%3e%3c/defs%3e%3cg%20fill-rule='evenodd'%20stroke-width='0'%20clip-path='url(%23is-a)'%3e%3cpath%20fill='%23003897'%20d='M0%200h666.7v480H0z'/%3e%3cpath%20fill='%23fff'%20d='M0%20186.7h186.7V0h106.6v186.7h373.4v106.6H293.3V480H186.7V293.3H0z'/%3e%3cpath%20fill='%23d72828'%20d='M0%20213.3h213.3V0h53.4v213.3h400v53.4h-400V480h-53.4V266.7H0z'/%3e%3c/g%3e%3c/svg%3e";
const local_567c619c =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-it'%20viewBox='0%200%20640%20480'%3e%3cg%20fill-rule='evenodd'%20stroke-width='1pt'%3e%3cpath%20fill='%23fff'%20d='M0%200h640v480H0z'/%3e%3cpath%20fill='%23009246'%20d='M0%200h213.3v480H0z'/%3e%3cpath%20fill='%23ce2b37'%20d='M426.7%200H640v480H426.7z'/%3e%3c/g%3e%3c/svg%3e";
const local_ae1f171f = "../assets/kg-d9u-irqcl-2.svg";
const local_6cdbccac = "../assets/kz-s-isq-hhg-r-2.svg";
const local_5136e0fb = "../assets/lk-dpa3-nlz6-2.svg";
const local_5b0bab61 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-lt'%20viewBox='0%200%20640%20480'%3e%3cg%20fill-rule='evenodd'%20stroke-width='1pt'%20transform='scale(.64143%20.96773)'%3e%3crect%20width='1063'%20height='708.7'%20fill='%23006a44'%20rx='0'%20ry='0'%20transform='scale(.93865%20.69686)'/%3e%3crect%20width='1063'%20height='236.2'%20y='475.6'%20fill='%23c1272d'%20rx='0'%20ry='0'%20transform='scale(.93865%20.69686)'/%3e%3cpath%20fill='%23fdb913'%20d='M0%200h997.8v164.6H0z'/%3e%3c/g%3e%3c/svg%3e";
const local_48e988e6 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-lu'%20viewBox='0%200%20640%20480'%3e%3cpath%20fill='%23ed2939'%20d='M0%200h640v160H0z'/%3e%3cpath%20fill='%23fff'%20d='M0%20160h640v160H0z'/%3e%3cpath%20fill='%2300a1de'%20d='M0%20320h640v160H0z'/%3e%3c/svg%3e";
const local_de1d92a9 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-lv'%20viewBox='0%200%20640%20480'%3e%3cg%20fill-rule='evenodd'%3e%3cpath%20fill='%23fff'%20d='M0%200h640v480H0z'/%3e%3cpath%20fill='%23981e32'%20d='M0%200h640v192H0zm0%20288h640v192H0z'/%3e%3c/g%3e%3c/svg%3e";
const local_750d22bc =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-mc'%20viewBox='0%200%20640%20480'%3e%3cg%20fill-rule='evenodd'%20stroke-width='1pt'%3e%3cpath%20fill='%23f31830'%20d='M0%200h640v240H0z'/%3e%3cpath%20fill='%23fff'%20d='M0%20240h640v240H0z'/%3e%3c/g%3e%3c/svg%3e";
const local_95ed68c9 = "../assets/md-u-vh9o3l-h-2.svg";
const local_295d6bbf = "../assets/me-bbqaul-hh-2.svg";
const local_7d4b0dcb =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-mk'%20viewBox='0%200%20640%20480'%3e%3cpath%20fill='%23d20000'%20d='M0%200h640v480H0z'/%3e%3cpath%20fill='%23ffe600'%20d='M0%200h96l224%20231.4L544%200h96L0%20480h96l224-231.4L544%20480h96zm640%20192v96L0%20192v96zM280%200l40%20205.7L360%200zm0%20480%2040-205.7L360%20480z'/%3e%3ccircle%20cx='320'%20cy='240'%20r='77.1'%20fill='%23ffe600'%20stroke='%23d20000'%20stroke-width='17.1'/%3e%3c/svg%3e";
const local_b936e4cd = "../assets/mt-bc0ek-vjc-2.svg";
const local_f4c83c33 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-nl'%20viewBox='0%200%20640%20480'%3e%3cpath%20fill='%23ae1c28'%20d='M0%200h640v160H0z'/%3e%3cpath%20fill='%23fff'%20d='M0%20160h640v160H0z'/%3e%3cpath%20fill='%2321468b'%20d='M0%20320h640v160H0z'/%3e%3c/svg%3e";
const local_dbec4af0 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-no'%20viewBox='0%200%20640%20480'%3e%3cpath%20fill='%23ed2939'%20d='M0%200h640v480H0z'/%3e%3cpath%20fill='%23fff'%20d='M180%200h120v480H180z'/%3e%3cpath%20fill='%23fff'%20d='M0%20180h640v120H0z'/%3e%3cpath%20fill='%23002664'%20d='M210%200h60v480h-60z'/%3e%3cpath%20fill='%23002664'%20d='M0%20210h640v60H0z'/%3e%3c/svg%3e";
const local_7d867bd0 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-pk'%20viewBox='0%200%20640%20480'%3e%3cdefs%3e%3cclipPath%20id='pk-a'%3e%3cpath%20fill-opacity='.7'%20d='M-52.3%200h682.6v512H-52.3z'/%3e%3c/clipPath%3e%3c/defs%3e%3cg%20fill-rule='evenodd'%20stroke-width='1pt'%20clip-path='url(%23pk-a)'%20transform='translate(49)scale(.9375)'%3e%3cpath%20fill='%230c590b'%20d='M-95%200h768v512H-95z'/%3e%3cpath%20fill='%23fff'%20d='M-95%200H97.5v512H-95z'/%3e%3cg%20fill='%23fff'%3e%3cpath%20d='m403.7%20225.4-31.2-6.6-16.4%2027.3-3.4-31.6-31-7.2%2029-13-2.7-31.7%2021.4%2023.6%2029.3-12.4-15.9%2027.6%2021%2024z'/%3e%3cpath%20d='M415.4%20306a121%20121%200%200%201-161.3%2059.4%20122%20122%200%200%201-59.5-162.1A119%20119%200%200%201%20266%20139a156%20156%200%200%200-11.8%2010.9A112.3%20112.3%200%200%200%20415.5%20306z'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e";
const local_e630a6b9 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-pl'%20viewBox='0%200%20640%20480'%3e%3cg%20fill-rule='evenodd'%3e%3cpath%20fill='%23fff'%20d='M640%20480H0V0h640z'/%3e%3cpath%20fill='%23dc143c'%20d='M640%20480H0V240h640z'/%3e%3c/g%3e%3c/svg%3e";
const local_672bd106 = "../assets/pt-cyfmd8o-t-2.svg";
const local_307f755b =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-ro'%20viewBox='0%200%20640%20480'%3e%3cg%20fill-rule='evenodd'%20stroke-width='1pt'%3e%3cpath%20fill='%2300319c'%20d='M0%200h213.3v480H0z'/%3e%3cpath%20fill='%23ffde00'%20d='M213.3%200h213.4v480H213.3z'/%3e%3cpath%20fill='%23de2110'%20d='M426.7%200H640v480H426.7z'/%3e%3c/g%3e%3c/svg%3e";
const local_d5aebde5 = "../assets/rs-brzsqkwq-2.svg";
const local_c4f37de2 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-ru'%20viewBox='0%200%20640%20480'%3e%3cpath%20fill='%23fff'%20d='M0%200h640v160H0z'/%3e%3cpath%20fill='%230039a6'%20d='M0%20160h640v160H0z'/%3e%3cpath%20fill='%23d52b1e'%20d='M0%20320h640v160H0z'/%3e%3c/svg%3e";
const local_00d26f1d =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-se'%20viewBox='0%200%20640%20480'%3e%3cpath%20fill='%23005293'%20d='M0%200h640v480H0z'/%3e%3cpath%20fill='%23fecb00'%20d='M176%200v192H0v96h176v192h96V288h368v-96H272V0z'/%3e%3c/svg%3e";
const local_95fee681 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-si'%20viewBox='0%200%20640%20480'%3e%3cdefs%3e%3cclipPath%20id='si-a'%3e%3cpath%20fill-opacity='.7'%20d='M-15%200h682.6v512H-15.1z'/%3e%3c/clipPath%3e%3c/defs%3e%3cg%20fill-rule='evenodd'%20stroke-width='1pt'%20clip-path='url(%23si-a)'%20transform='translate(14.1)scale(.9375)'%3e%3cpath%20fill='%23fff'%20d='M-62%200H962v512H-62z'/%3e%3cpath%20fill='%23d50000'%20d='M-62%20341.3H962V512H-62z'/%3e%3cpath%20fill='%230000bf'%20d='M-62%20170.7H962v170.6H-62z'/%3e%3cpath%20fill='%23d50000'%20d='M228.4%2093c-4%2061.6-6.4%2095.4-15.7%20111-10.2%2016.8-20%2029.1-59.7%2044-39.6-14.9-49.4-27.2-59.6-44-9.4-15.6-11.7-49.4-15.7-111l5.8-2c11.8-3.6%2020.6-6.5%2027.1-7.8%209.3-2%2017.3-4.2%2042.3-4.7%2025%20.4%2033%202.8%2042.3%204.8q9.7%202.1%2027.3%207.7z'/%3e%3cpath%20fill='%230000bf'%20d='M222.6%2091c-3.8%2061.5-7%2089.7-12%20103.2-9.6%2023.2-24.8%2035.9-57.6%2048-32.8-12.1-48-24.8-57.7-48-5-13.6-8-41.7-11.8-103.3q17.4-5.6%2027.1-7.7c9.3-2%2017.3-4.3%2042.3-4.7%2025%20.4%2033%202.7%2042.3%204.7a284%20284%200%200%201%2027.4%207.7z'/%3e%3cpath%20fill='%23ffdf00'%20d='m153%20109.8%201.5%203.7%207%201-4.5%202.7%204.3%202.9-6.3%201-2%203.4-2-3.5-6-.8%204-3-4.2-2.7%206.7-1z'/%3e%3cpath%20fill='%23fff'%20d='m208.3%20179.6-3.9-3-2.7-4.6-5.4-4.7-2.9-4.7-5.4-4.9-2.6-4.7-3-2.3-1.8-1.9-5%204.3-2.6%204.7-3.3%203-3.7-2.9-2.7-4.8-10.3-18.3-10.3%2018.3-2.7%204.8-3.7%202.9-3.3-3-2.7-4.7-4.9-4.3-1.9%201.8-2.9%202.4-2.6%204.7-5.4%204.9-2.9%204.7-5.4%204.7-2.7%204.6-3.9%203a66%2066%200%200%200%2018.6%2036.3%20107%20107%200%200%200%2036.6%2020.5%20104%20104%200%200%200%2036.8-20.5c5.8-6%2016.6-19.3%2018.6-36.3'/%3e%3cpath%20fill='%23ffdf00'%20d='m169.4%2083.9%201.6%203.7%207%201-4.6%202.7%204.4%202.9-6.3%201-2%203.4-2-3.5-6-.8%204-3-4.2-2.7%206.6-1zm-33%200%201.6%203.7%207%20.9-4.5%202.7%204.3%202.9-6.3%201-2%203.4-2-3.4-6-.9%204-3-4.2-2.7%206.7-1z'/%3e%3cpath%20fill='%230000bf'%20d='M199.7%20203h-7.4l-7-.5-8.3-4h-9.4l-8.1%204-6.5.6-6.4-.6-8.1-4H129l-8.4%204-6.9.6-7.6-.1-3.6-6.2.1-.2%2011.2%201.9%206.9-.5%208.3-4.1h9.4l8.2%204%206.4.6%206.5-.6%208.1-4h9.4l8.4%204%206.9.6%2010.8-2%20.2.4zm-86.4%209.5%207.4-.5%208.3-4h9.4l8.2%204%206.4.5%206.4-.5%208.2-4h9.4l8.3%204%207.5.5%204.8-6h-.1l-5.2%201.4-6.9-.5-8.3-4h-9.4l-8.2%204-6.4.6-6.5-.6-8.1-4H129l-8.4%204-6.9.6-5-1.3v.2l4.5%205.6z'/%3e%3c/g%3e%3c/svg%3e";
const local_d735a7cc =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-sk'%20viewBox='0%200%20640%20480'%3e%3cpath%20fill='%23ee1c25'%20d='M0%200h640v480H0z'/%3e%3cpath%20fill='%230b4ea2'%20d='M0%200h640v320H0z'/%3e%3cpath%20fill='%23fff'%20d='M0%200h640v160H0z'/%3e%3cpath%20fill='%23fff'%20d='M233%20370.8c-43-20.7-104.6-61.9-104.6-143.2%200-81.4%204-118.4%204-118.4h201.3s3.9%2037%203.9%20118.4S276%20350%20233%20370.8'/%3e%3cpath%20fill='%23ee1c25'%20d='M233%20360c-39.5-19-96-56.8-96-131.4s3.6-108.6%203.6-108.6h184.8s3.5%2034%203.5%20108.6C329%20303.3%20272.5%20341%20233%20360'/%3e%3cpath%20fill='%23fff'%20d='M241.4%20209c10.7.2%2031.6.6%2050.1-5.6%200%200-.4%206.7-.4%2014.4s.5%2014.4.5%2014.4c-17-5.7-38.1-5.8-50.2-5.7v41.2h-16.8v-41.2c-12-.1-33.1%200-50.1%205.7%200%200%20.5-6.7.5-14.4s-.5-14.4-.5-14.4c18.5%206.2%2039.4%205.8%2050%205.6v-25.9c-9.7%200-23.7.4-39.6%205.7%200%200%20.5-6.6.5-14.4%200-7.7-.5-14.4-.5-14.4%2015.9%205.3%2029.9%205.8%2039.6%205.7-.5-16.4-5.3-37-5.3-37s9.9.7%2013.8.7%2013.8-.7%2013.8-.7-4.8%2020.6-5.3%2037c9.7.1%2023.7-.4%2039.6-5.7%200%200-.5%206.7-.5%2014.4s.5%2014.4.5%2014.4a119%20119%200%200%200-39.7-5.7v26z'/%3e%3cpath%20fill='%230b4ea2'%20d='M233%20263.3c-19.9%200-30.5%2027.5-30.5%2027.5s-6-13-22.2-13c-11%200-19%209.7-24.2%2018.8%2020%2031.7%2051.9%2051.3%2076.9%2063.4%2025-12%2057-31.7%2076.9-63.4-5.2-9-13.2-18.8-24.2-18.8-16.2%200-22.2%2013-22.2%2013S253%20263.3%20233%20263.3'/%3e%3c/svg%3e";
const local_b2cee6be =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20id='flag-icons-tj'%20viewBox='0%200%20640%20480'%3e%3cpath%20fill='%23060'%20d='M0%200h640v480H0z'/%3e%3cpath%20fill='%23fff'%20d='M0%200h640v342.9H0z'/%3e%3cpath%20fill='%23c00'%20d='M0%200h640v137.1H0z'/%3e%3cpath%20fill='%23f8c300'%20d='M300.8%20233.6a8.6%208.6%200%200%201%2016%204V272h6.4v-34.3a8.6%208.6%200%200%201%2016-4%2020.2%2020.2%200%201%200-38.4%200'/%3e%3cpath%20fill='%23fff'%20d='M305.4%20224.7a14%2014%200%200%201%2014.6%206.5%2014%2014%200%200%201%2014.6-6.5%2014.7%2014.7%200%200%200-29.2%200'/%3e%3cpath%20id='tj-a'%20fill='%23f8c300'%20d='M316.8%20258.3a26%2026%200%200%201-43.8%2016.6%2027%2027%200%200%201-41%2012c2.5%2025%2040%2019.9%2042.8-4.4%2011.7%2020.7%2037.6%2014.7%2045.2-10.6z'/%3e%3cuse%20xlink:href='%23tj-a'%20width='100%25'%20height='100%25'%20fill='%23f8c300'%20transform='matrix(-1%200%200%201%20640%200)'/%3e%3cpath%20id='tj-b'%20fill='%23f8c300'%20d='M291.8%20302.6c-5.3%2011.3-15.7%2013.2-24.8%204.1%200%200%203.6-2.6%207.6-3.3-.8-3.1.7-7.5%202.9-9.8a15%2015%200%200%201%206.1%208.1c5.5-.7%208.2%201%208.2%201z'/%3e%3cuse%20xlink:href='%23tj-b'%20width='100%25'%20height='100%25'%20fill='%23f8c300'%20transform='rotate(9.4%20320%20551.3)'/%3e%3cuse%20xlink:href='%23tj-b'%20width='100%25'%20height='100%25'%20fill='%23f8c300'%20transform='rotate(18.7%20320%20551.3)'/%3e%3cpath%20fill='none'%20stroke='%23f8c300'%20stroke-width='11'%20d='M253.5%20327.8a233%20233%200%200%201%20133%200'/%3e%3cg%20fill='%23f8c300'%20transform='translate(320%20164.6)scale(.68571)'%3e%3cpath%20id='tj-c'%20d='m301930%20415571-790463-574305h977066l-790463%20574305L0-513674z'%20transform='scale(.00005)'/%3e%3c/g%3e%3cg%20id='tj-d'%20fill='%23f8c300'%20transform='translate(320%20260.6)scale(.68571)'%3e%3cuse%20xlink:href='%23tj-c'%20width='100%25'%20height='100%25'%20transform='translate(-70%20-121.2)'/%3e%3cuse%20xlink:href='%23tj-c'%20width='100%25'%20height='100%25'%20transform='translate(-121.2%20-70)'/%3e%3cuse%20xlink:href='%23tj-c'%20width='100%25'%20height='100%25'%20transform='translate(-140)'/%3e%3c/g%3e%3cuse%20xlink:href='%23tj-d'%20width='100%25'%20height='100%25'%20fill='%23f8c300'%20transform='matrix(-1%200%200%201%20640%200)'/%3e%3c/svg%3e";
const local_c95784f3 = "../assets/tm-cnf-en4-c0-2.svg";
const local_481a839a =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-tr'%20viewBox='0%200%20640%20480'%3e%3cg%20fill-rule='evenodd'%3e%3cpath%20fill='%23e30a17'%20d='M0%200h640v480H0z'/%3e%3cpath%20fill='%23fff'%20d='M407%20247.5c0%2066.2-54.6%20119.9-122%20119.9s-122-53.7-122-120%2054.6-119.8%20122-119.8%20122%2053.7%20122%20119.9'/%3e%3cpath%20fill='%23e30a17'%20d='M413%20247.5c0%2053-43.6%2095.9-97.5%2095.9s-97.6-43-97.6-96%2043.7-95.8%2097.6-95.8%2097.6%2042.9%2097.6%2095.9z'/%3e%3cpath%20fill='%23fff'%20d='m430.7%20191.5-1%2044.3-41.3%2011.2%2040.8%2014.5-1%2040.7%2026.5-31.8%2040.2%2014-23.2-34.1%2028.3-33.9-43.5%2012-25.8-37z'/%3e%3c/g%3e%3c/svg%3e";
const local_94996447 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-ua'%20viewBox='0%200%20640%20480'%3e%3cg%20fill-rule='evenodd'%20stroke-width='1pt'%3e%3cpath%20fill='gold'%20d='M0%200h640v480H0z'/%3e%3cpath%20fill='%230057b8'%20d='M0%200h640v240H0z'/%3e%3c/g%3e%3c/svg%3e";
const local_436b0afc =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20id='flag-icons-us'%20viewBox='0%200%20640%20480'%3e%3cpath%20fill='%23bd3d44'%20d='M0%200h640v480H0'/%3e%3cpath%20stroke='%23fff'%20stroke-width='37'%20d='M0%2055.3h640M0%20129h640M0%20203h640M0%20277h640M0%20351h640M0%20425h640'/%3e%3cpath%20fill='%23192f5d'%20d='M0%200h364.8v258.5H0'/%3e%3cmarker%20id='us-a'%20markerHeight='30'%20markerWidth='30'%3e%3cpath%20fill='%23fff'%20d='m14%200%209%2027L0%2010h28L5%2027z'/%3e%3c/marker%3e%3cpath%20fill='none'%20marker-mid='url(%23us-a)'%20d='m0%200%2016%2011h61%2061%2061%2061%2060L47%2037h61%2061%2060%2061L16%2063h61%2061%2061%2061%2060L47%2089h61%2061%2060%2061L16%20115h61%2061%2061%2061%2060L47%20141h61%2061%2060%2061L16%20166h61%2061%2061%2061%2060L47%20192h61%2061%2060%2061L16%20218h61%2061%2061%2061%2060z'/%3e%3c/svg%3e";
const local_e24c00d4 =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20id='flag-icons-uz'%20viewBox='0%200%20640%20480'%3e%3cpath%20fill='%231eb53a'%20d='M0%20320h640v160H0z'/%3e%3cpath%20fill='%230099b5'%20d='M0%200h640v160H0z'/%3e%3cpath%20fill='%23ce1126'%20d='M0%20153.6h640v172.8H0z'/%3e%3cpath%20fill='%23fff'%20d='M0%20163.2h640v153.6H0z'/%3e%3ccircle%20cx='134.4'%20cy='76.8'%20r='57.6'%20fill='%23fff'/%3e%3ccircle%20cx='153.6'%20cy='76.8'%20r='57.6'%20fill='%230099b5'/%3e%3cg%20fill='%23fff'%20transform='translate(261.1%20122.9)scale(1.92)'%3e%3cg%20id='uz-e'%3e%3cg%20id='uz-d'%3e%3cg%20id='uz-c'%3e%3cg%20id='uz-b'%3e%3cpath%20id='uz-a'%20d='M0-6-1.9-.3%201%20.7'/%3e%3cuse%20xlink:href='%23uz-a'%20width='100%25'%20height='100%25'%20transform='scale(-1%201)'/%3e%3c/g%3e%3cuse%20xlink:href='%23uz-b'%20width='100%25'%20height='100%25'%20transform='rotate(72)'/%3e%3c/g%3e%3cuse%20xlink:href='%23uz-b'%20width='100%25'%20height='100%25'%20transform='rotate(-72)'/%3e%3cuse%20xlink:href='%23uz-c'%20width='100%25'%20height='100%25'%20transform='rotate(144)'/%3e%3c/g%3e%3cuse%20xlink:href='%23uz-d'%20width='100%25'%20height='100%25'%20y='-24'/%3e%3cuse%20xlink:href='%23uz-d'%20width='100%25'%20height='100%25'%20y='-48'/%3e%3c/g%3e%3cuse%20xlink:href='%23uz-e'%20width='100%25'%20height='100%25'%20x='24'/%3e%3cuse%20xlink:href='%23uz-e'%20width='100%25'%20height='100%25'%20x='48'/%3e%3cuse%20xlink:href='%23uz-d'%20width='100%25'%20height='100%25'%20x='-48'/%3e%3cuse%20xlink:href='%23uz-d'%20width='100%25'%20height='100%25'%20x='-24'/%3e%3cuse%20xlink:href='%23uz-d'%20width='100%25'%20height='100%25'%20x='-24'%20y='-24'/%3e%3c/g%3e%3c/svg%3e";
const local_574ebdc4 = {
  "../assets/ad.svg": local_3c3f0784,
  "../assets/al.svg": local_30d86b85,
  "../assets/am.svg": local_8265ddca,
  "../assets/at.svg": local_d3549a11,
  "../assets/az.svg": local_c8af7900,
  "../assets/ba.svg": local_107493d7,
  "../assets/be.svg": local_35796995,
  "../assets/bg.svg": local_44824f33,
  "../assets/by.svg": local_e8b573ab,
  "../assets/ca.svg": local_31b31c20,
  "../assets/ch.svg": local_722eac1c,
  "../assets/cn.svg": local_cde552b0,
  "../assets/cy.svg": local_3fc8f100,
  "../assets/cz.svg": local_4e8b6083,
  "../assets/de.svg": local_594bdc75,
  "../assets/dk.svg": local_1122dc91,
  "../assets/ee.svg": local_87bd8950,
  "../assets/es.svg": local_5e58938e,
  "../assets/fi.svg": local_0542caac,
  "../assets/fr.svg": local_a4b448b2,
  "../assets/gb.svg": local_87674aba,
  "../assets/ge.svg": local_3cd4809d,
  "../assets/gr.svg": local_de9292fb,
  "../assets/hr.svg": local_ae8a5fd2,
  "../assets/hu.svg": local_8cf45294,
  "../assets/ie.svg": local_3cf0dbc5,
  "../assets/in.svg": local_96da3a7a,
  "../assets/ir.svg": local_93d63d9f,
  "../assets/is.svg": local_ce3fe3bc,
  "../assets/it.svg": local_567c619c,
  "../assets/kg.svg": local_ae1f171f,
  "../assets/kz.svg": local_6cdbccac,
  "../assets/lk.svg": local_5136e0fb,
  "../assets/lt.svg": local_5b0bab61,
  "../assets/lu.svg": local_48e988e6,
  "../assets/lv.svg": local_de1d92a9,
  "../assets/mc.svg": local_750d22bc,
  "../assets/md.svg": local_95ed68c9,
  "../assets/me.svg": local_295d6bbf,
  "../assets/mk.svg": local_7d4b0dcb,
  "../assets/mt.svg": local_b936e4cd,
  "../assets/nl.svg": local_f4c83c33,
  "../assets/no.svg": local_dbec4af0,
  "../assets/pk.svg": local_7d867bd0,
  "../assets/pl.svg": local_e630a6b9,
  "../assets/pt.svg": local_672bd106,
  "../assets/ro.svg": local_307f755b,
  "../assets/rs.svg": local_d5aebde5,
  "../assets/ru.svg": local_c4f37de2,
  "../assets/se.svg": local_00d26f1d,
  "../assets/si.svg": local_95fee681,
  "../assets/sk.svg": local_d735a7cc,
  "../assets/tj.svg": local_b2cee6be,
  "../assets/tm.svg": local_c95784f3,
  "../assets/tr.svg": local_481a839a,
  "../assets/ua.svg": local_94996447,
  "../assets/us.svg": local_436b0afc,
  "../assets/uz.svg": local_e24c00d4,
};
function fn_2ae33417({ country: arg, lazy: arg_2 = false }) {
  const local = local_574ebdc4[`./flags/${arg}.svg`];
  if (!local) {
    const local = Array.from(arg.toUpperCase(), (arg) =>
      String.fromCodePoint(127397 + arg.charCodeAt(0)),
    ).join("");
    return imported_9("span", {
      "aria-hidden": "true",
      children: local,
    });
  }
  return imported_9("img", {
    src: local,
    width: 26,
    height: 19,
    alt: "",
    "aria-hidden": "true",
    draggable: false,
    loading: arg_2 ? "lazy" : "eager",
  });
}
const local_3597dccf = "yr26_zdl5DjAr";
const local_8ff8c1de = "yr26_LOr-wxIJ";
const local_ab2054f7 = "yr26_8EpXc7RH";
const local_7cf08528 = "yr26_Yr3eTV0k";
const local_a2ca3611 = "yr26_W7E9WOCt";
const local_0b52b4a8 = "yr26_j0X61eFv";
const local_ea8131e7 = "yr26_OtAz5AEi";
const local_4b0b5bd2 = "yr26_MDc8NU1H";
const local_93e116d1 = "yr26_K612NerK";
const local_73a02823 = "yr26_k-TDSNhv";
const local_2974df3a = "yr26_FG-RFQNc";
const local_2e68c2f5 = "yr26_DJW1DDcz";
const local_81f850d3 = "yr26_aqeWCBPS";
const local_98fa53bc = "yr26_UExFr-sS";
const local_ec8e0a93 = "yr26_qGBN53gO";
const local_d210f8e2 = "yr26_AAnb-KSD";
const local_80a23f2f = "yr26_ojWJmIIW";
const local_fb8e13c9 = "yr26_RJAcB9KS";
const local_f5fa27a0 = "yr26_LHRAveu4";
const local_50e0f6b3 = "yr26_EpAqUoYB";
const local_70da23ae = "yr26_uKN-W7dA";
const local_fd447746 = "yr26_is9jN5wJ";
const local_ece41d44 = "yr26_-M0VQQYY";
const local_ec242442 = "yr26_2ieUFSeQ";
const local_c92931d1 = "yr26_hER1RlYp";
const local_9f64f18a = "yr26_7rvRg3W0";
const local_0e24b97d = {
  modal: local_3597dccf,
  content: local_8ff8c1de,
  symbol: local_ab2054f7,
  ringing: local_7cf08528,
  heading: local_a2ca3611,
  form: local_0b52b4a8,
  label: local_ea8131e7,
  phoneSelect: local_4b0b5bd2,
  phoneField: local_93e116d1,
  countryTrigger: local_73a02823,
  flag: local_2974df3a,
  chevron: local_2e68c2f5,
  countryMenu: local_81f850d3,
  countrySearch: local_98fa53bc,
  countryList: local_ec8e0a93,
  countryEmpty: local_d210f8e2,
  countryOption: local_80a23f2f,
  countryName: local_fb8e13c9,
  countryPrefix: local_f5fa27a0,
  countryCheck: local_50e0f6b3,
  phone: local_70da23ae,
  captcha: local_fd447746,
  error: local_ece41d44,
  hint: local_ec242442,
  number: local_c92931d1,
  resend: local_9f64f18a,
};
function fn_c9302d3d({
  country: arg,
  digits: arg_2,
  error: arg_3,
  disabled: arg_4,
  onChange: arg_5,
}) {
  const [local, local_2] = imported_11(false);
  const [local_3, local_4] = imported_11("");
  const local_5 = imported_12(null);
  const useSettingsStore = imported_12(null);
  const local_6 = imported_12(null);
  const local_7 = imported_12([]);
  const local_8 = fn_0b864cab()?.countries ?? [arg];
  const local_9 = local_e9a65893[arg];
  const local_10 = (arg) =>
    arg
      .trim()
      .toLocaleLowerCase("ru-RU")
      .replace(/ё/g, "е")
      .replace(/[-\s]+/g, "./chunk-3f1296ee71cd.js");
  const local_11 = local_10(local_3);
  const local_12 = local_8.filter((arg) =>
    local_10(local_e9a65893[arg].name).includes(local_11),
  );
  imported_13(() => {
    if (!local) {
      local_4("");
    }
  }, [local]);
  imported_13(() => {
    if (!local) {
      return;
    }
    const local = (arg) => {
      if (!local_5.current?.contains(arg.target)) {
        local_2(false);
      }
    };
    document.addEventListener("pointerdown", local);
    return () => document.removeEventListener("pointerdown", local);
  }, [local]);
  const local_13 = (arg) => {
    local_2(false);
    if (arg !== arg) {
      arg_5(arg, "", "");
    }
    local_6.current?.focus();
  };
  const local_14 = (arg) => {
    const local = fn_301061e1(arg, arg);
    arg_5(local.country, local.digits, local.error);
    return local;
  };
  return imported_9(imported_14, {
    children: [
      imported_9("label", {
        className: local_0e24b97d.label,
        htmlFor: "verification-phone",
        children: "Номер телефона",
      }),
      imported_9("div", {
        ref: local_5,
        className: local_0e24b97d.phoneSelect,
        onKeyDown: (arg) => {
          if (local && arg.key === "Escape") {
            arg.preventDefault();
            arg.stopPropagation();
            local_2(false);
            useSettingsStore.current?.focus();
          }
        },
        children: [
          imported_9("div", {
            className: local_0e24b97d.phoneField,
            "data-invalid": !!arg_3,
            children: [
              imported_9("button", {
                ref: useSettingsStore,
                type: "button",
                className: local_0e24b97d.countryTrigger,
                disabled: arg_4,
                "aria-label": `Код страны: ${local_9.name} ${local_9.prefix}`,
                "aria-haspopup": "listbox",
                "aria-expanded": local,
                "aria-controls": "phone-countries",
                onClick: () => local_2((arg) => !arg),
                onKeyDown: (arg) => {
                  if (["ArrowDown", "ArrowUp"].includes(arg.key)) {
                    arg.preventDefault();
                    local_2(true);
                    requestAnimationFrame(() =>
                      local_7.current[local_12.indexOf(arg)]?.focus(),
                    );
                  }
                },
                children: [
                  imported_9("span", {
                    className: local_0e24b97d.flag,
                    children: imported_9(fn_2ae33417, {
                      country: arg,
                    }),
                  }),
                  imported_9("span", {
                    children: local_9.prefix,
                  }),
                  imported_9("svg", {
                    className: local_0e24b97d.chevron,
                    viewBox: "0 0 16 16",
                    "aria-hidden": "true",
                    children: imported_9("path", {
                      d: "m4 6 4 4 4-4",
                    }),
                  }),
                ],
              }),
              imported_9("input", {
                ref: local_6,
                id: "verification-phone",
                type: "tel",
                inputMode: "numeric",
                autoComplete: "tel-national",
                className: local_0e24b97d.phone,
                value: arg_2,
                maxLength: local_9.length,
                placeholder: local_9.placeholder,
                disabled: arg_4,
                "aria-invalid": !!arg_3,
                "aria-describedby": arg_3 ? "phone-error" : undefined,
                onInput: (arg) => {
                  arg.currentTarget.value = local_14(
                    arg.currentTarget.value,
                  ).digits;
                },
                onPaste: (arg) => {
                  if (!arg.clipboardData) {
                    return;
                  }
                  arg.preventDefault();
                  const local = arg.clipboardData.getData("text");
                  const local_2 = arg.currentTarget;
                  const local_3 = local.replace(/[\s()-]/g, "");
                  const local_4 =
                    local.trim().startsWith("+") ||
                    local_3.startsWith("00") ||
                    /^[78]\d{10}$/.test(local_3) ||
                    /^375\d{9}$/.test(local_3);
                  local_14(
                    local_4
                      ? local
                      : arg_2.slice(0, local_2.selectionStart ?? arg_2.length) +
                          local +
                          arg_2.slice(local_2.selectionEnd ?? arg_2.length),
                  );
                },
              }),
            ],
          }),
          local &&
            imported_9("div", {
              className: local_0e24b97d.countryMenu,
              onBlur: (arg) => {
                if (!arg.currentTarget.contains(arg.relatedTarget)) {
                  local_2(false);
                }
              },
              children: [
                imported_9("div", {
                  className: local_0e24b97d.countrySearch,
                  children: [
                    imported_9("svg", {
                      viewBox: "0 0 20 20",
                      "aria-hidden": "true",
                      children: [
                        imported_9("circle", {
                          cx: "8.5",
                          cy: "8.5",
                          r: "5.5",
                        }),
                        imported_9("path", {
                          d: "m13 13 4 4",
                        }),
                      ],
                    }),
                    imported_9("input", {
                      type: "search",
                      "aria-label": "Поиск страны",
                      placeholder: "Поиск страны",
                      value: local_3,
                      autoComplete: "off",
                      spellcheck: false,
                      role: "combobox",
                      "aria-autocomplete": "list",
                      "aria-expanded": local,
                      "aria-controls": "phone-countries",
                      onInput: (arg) => local_4(arg.currentTarget.value),
                      onKeyDown: (arg) => {
                        if (
                          local_12.length &&
                          ["ArrowDown", "ArrowUp"].includes(arg.key)
                        ) {
                          arg.preventDefault();
                          local_7.current[
                            arg.key === "ArrowUp" ? local_12.length - 1 : 0
                          ]?.focus();
                        }
                      },
                    }),
                  ],
                }),
                imported_9("div", {
                  id: "phone-countries",
                  className: local_0e24b97d.countryList,
                  role: "listbox",
                  "aria-label": "Код страны",
                  children: local_12.map((arg, arg_2) =>
                    imported_9(
                      "button",
                      {
                        ref: (arg) => {
                          local_7.current[arg_2] = arg;
                        },
                        type: "button",
                        role: "option",
                        "aria-selected": arg === arg,
                        className: local_0e24b97d.countryOption,
                        onClick: () => local_13(arg),
                        onKeyDown: (arg) => {
                          if (
                            ["ArrowDown", "ArrowUp", "Home", "End"].includes(
                              arg.key,
                            )
                          ) {
                            arg.preventDefault();
                            const local =
                              arg.key === "Home"
                                ? 0
                                : arg.key === "End"
                                  ? local_12.length - 1
                                  : (arg_2 +
                                      (arg.key === "ArrowUp" ? -1 : 1) +
                                      local_12.length) %
                                    local_12.length;
                            local_7.current[local]?.focus();
                          }
                        },
                        children: [
                          imported_9("span", {
                            className: local_0e24b97d.flag,
                            children: imported_9(fn_2ae33417, {
                              country: arg,
                              lazy: true,
                            }),
                          }),
                          imported_9("span", {
                            className: local_0e24b97d.countryName,
                            children: local_e9a65893[arg].name,
                          }),
                          imported_9("span", {
                            className: local_0e24b97d.countryPrefix,
                            children: local_e9a65893[arg].prefix,
                          }),
                          imported_9("span", {
                            className: local_0e24b97d.countryCheck,
                            children: arg === arg ? "✓" : "",
                          }),
                        ],
                      },
                      arg,
                    ),
                  ),
                }),
                !local_12.length &&
                  imported_9("p", {
                    className: local_0e24b97d.countryEmpty,
                    role: "status",
                    children: "Страна не найдена",
                  }),
              ],
            }),
        ],
      }),
    ],
  });
}
function fn_e53bcaa1({ onClose: arg }) {
  const [local, local_2] = imported_11("ru");
  const [local_3, local_4] = imported_11("");
  const [local_5, local_6] = imported_11("");
  const local_7 = fn_0b864cab();
  const local_8 = local_5652aa21(local_7, local);
  const local_9 = local_292c0309(local_7, local);
  const useSettingsStore = local_7?.message.has(local) === true;
  const local_10 = local_b5e072a8(local_7, local);
  const [local_11, local_12] = imported_11(null);
  const [local_13, local_14] = imported_11(0);
  const [local_15, local_16] = imported_11(null);
  const [local_17, local_18] = imported_11([]);
  const [local_19, local_20] = imported_11(false);
  const [local_21, local_22] = imported_11("");
  const [local_23, local_24] = imported_11(0);
  const [local_25, local_26] = imported_11(0);
  const [local_27, local_28] = imported_11(0);
  const [local_29, local_30] = imported_11(0);
  const [GiftSubscriptionModal, local_31] = imported_11(false);
  const [local_32, local_33] = imported_11(false);
  const [local_34, local_35] = imported_11(false);
  const [local_36, local_37] = imported_11(false);
  const [local_38, local_39] = imported_11(true);
  const [local_40, local_41] = imported_11(false);
  const [local_42, local_43] = imported_11(false);
  const local_44 = imported_12(true);
  const local_45 = imported_12(false);
  const local_46 = imported_16((arg) => local_12(arg), []);
  const local_47 = imported_16(() => local_12(null), []);
  imported_13(() => {
    local_44.current = true;
    local_468c1bec
      .methods()
      .then(async (arg) => {
        if (!local_44.current || !arg.phone) {
          return;
        }
        local_41(true);
        const local = await local_468c1bec.sync();
        if (local_44.current && local.success) {
          local_37(true);
          imported_17
            .getState()
            .fetchProfile()
            .catch(() => {});
        }
      })
      .catch((arg) => {
        if (local_44.current) {
          local_22(fn_6c661c13(arg));
        }
      })
      .finally(() => {
        if (local_44.current) {
          local_39(false);
        }
      });
    return () => {
      local_44.current = false;
    };
  }, []);
  imported_13(() => {
    const local = () => {
      local_26(Math.max(0, Math.ceil((local_23 - Date.now()) / 1000)));
      local_30(Math.max(0, Math.ceil((local_27 - Date.now()) / 1000)));
    };
    local();
    const local_2 = window.setInterval(local, 1000);
    return () => clearInterval(local_2);
  }, [local_23, local_27]);
  const local_48 = (arg = 0) => {
    local_16(null);
    local_18([]);
    local_43(false);
    local_33(false);
    local_35(false);
    local_31(false);
    local_12(null);
    local_14((arg) => arg + 1);
    local_28(Date.now() + arg * 1000);
    local_22(local_782a603a);
  };
  const local_49 = async (arg) => {
    if (!local_45.current) {
      local_45.current = true;
      local_20(true);
      local_22("");
      try {
        await arg();
      } catch (error) {
        if (!local_44.current) {
          return;
        }
        if (local_15 && local_0cc008bb(error)) {
          if (error.flowExpiresIn > 0) {
            local_31(true);
            local_28(Date.now() + error.flowExpiresIn * 1000);
            local_22(local_9f078139);
          } else {
            local_48();
          }
          return;
        }
        local_22(fn_6c661c13(error));
        error instanceof clazz_5118d3c8 &&
          (error.retryIn && local_24(Date.now() + error.retryIn * 1000),
          ["OTP_EXPIRED", "OTP_MAX_ATTEMPTS", "INVALID_FLOW_TOKEN"].includes(
            error.code,
          ) && local_43(true));
      } finally {
        local_45.current = false;
        if (local_44.current) {
          local_20(false);
        }
      }
    }
  };
  const local_50 = (arg, arg_2 = "direct") => {
    arg.preventDefault();
    const local = fn_4c9902b6(local, local_3);
    if (!local || local_5) {
      local_22(local_5 || fn_82a705c0(local));
      return;
    }
    if (
      !local_11 ||
      local_19 ||
      local_29 > 0 ||
      (arg_2 === "direct" && (!local_8 || local_25 > 0)) ||
      (arg_2 === "reverse" && !local_10)
    ) {
      return;
    }
    const local_2 = local_11;
    local_12(null);
    local_49(async () => {
      try {
        const local = await local_468c1bec.attach(local, local_2, arg_2);
        local_31(false);
        local_28(0);
        if (!local_44.current) {
          return;
        }
        local_35(arg_2 === "reverse");
        local_33(false);
        local_16({
          phone: local,
          token: local.flowToken,
          delivery: local,
        });
        local_24(Date.now() + local.retryIn * 1000);
        local_18(Array(local.codeLength).fill(""));
        local_43(false);
      } finally {
        if (local_44.current) {
          local_14((arg) => arg + 1);
        }
      }
    });
  };
  const local_51 = (arg) => {
    arg.preventDefault();
    if (!(
      !local_15 ||
      local_15.delivery.reverseOnly ||
      local_19 ||
      local_42 ||
      local_17.some((arg) => !arg)
    )) {
      local_49(async () => {
        if (
          !(
            await local_468c1bec.verify(
              local_15.phone,
              local_17.join(""),
              local_15.token,
            )
          ).success
        ) {
          throw new Error("Attachment was not confirmed");
        }
        if (!local_44.current) {
          return;
        }
        local_41(true);
        if (!(await local_468c1bec.sync()).success) {
          throw new Error("Profile was not confirmed");
        }
        if (local_44.current) {
          local_37(true);
          local_18([]);
          imported_17
            .getState()
            .fetchProfile()
            .catch(() => {});
        }
      });
    }
  };
  const local_52 = () => {
    if (!(!local_15 || local_19 || local_25 > 0 || local_42)) {
      local_49(async () => {
        const local = await local_468c1bec.resend(
          local_15.phone,
          local_15.token,
        );
        if (local_44.current) {
          local_16({
            ...local_15,
            delivery: local,
          });
          local_24(Date.now() + local.retryIn * 1000);
          local_18(Array(local.codeLength).fill(""));
        }
      });
    }
  };
  const local_53 = async (arg) => {
    if (!arg.success) {
      throw new Error("Attachment was not confirmed");
    }
    if (!local_44.current) {
      return;
    }
    local_41(true);
    if (!(await local_468c1bec.sync()).success) {
      throw new Error("Profile was not confirmed");
    }
    if (local_44.current) {
      local_37(true);
      local_18([]);
      imported_17
        .getState()
        .fetchProfile()
        .catch(() => {});
    }
  };
  const local_54 = () => {
    if (!local_19) {
      local_33(false);
      local_16(null);
      local_18([]);
      local_22("");
      local_43(false);
      local_12(null);
      local_14((arg) => arg + 1);
    }
  };
  const local_55 = local_15?.delivery.codeLength ?? 4;
  const local_56 = local_15?.delivery.channel === "message";
  const local_57 = local_56 && !local_15?.delivery.nextChannel;
  const local_58 = local_15?.delivery.channel === "sms";
  const local_59 = local_15?.delivery.channel === "voice_call";
  const local_60 = local_15?.delivery.channel === "push";
  return imported_9(imported_38, {
    onClose: arg,
    title: "Подтверждение телефона",
    className: local_0e24b97d.modal,
    children: imported_9("div", {
      className: local_0e24b97d.content,
      children: [
        imported_9("div", {
          className: `${local_0e24b97d.symbol} ${local_15 && !local_36 && !local_40 && !local_32 ? local_0e24b97d.ringing : ""}`,
          "aria-hidden": "true",
          children: local_36
            ? imported_9("svg", {
                viewBox: "0 0 32 32",
                children: imported_9("path", {
                  d: "m7 16 6 6L25 10",
                }),
              })
            : imported_9("svg", {
                viewBox: "0 0 32 32",
                children: [
                  imported_9("rect", {
                    x: "9",
                    y: "3",
                    width: "14",
                    height: "26",
                    rx: "4",
                  }),
                  imported_9("path", {
                    d: "M14 7h4M15 25h2M4 11v10M28 11v10",
                  }),
                ],
              }),
        }),
        imported_9(
          "div",
          {
            className: local_0e24b97d.heading,
            children: [
              imported_9("h2", {
                children: local_36
                  ? "Номер подтверждён"
                  : local_40
                    ? "Завершаем подтверждение"
                    : local_15
                      ? local_32
                        ? "Позвоните сами"
                        : local_15.delivery.reverseOnly
                          ? "Не удалось позвонить"
                          : local_56
                            ? "Подтвердите номер"
                            : local_58
                              ? "Отправили SMS"
                              : local_60
                                ? "Отправили уведомление"
                                : "Сейчас позвоним"
                      : "Ваш номер телефона",
              }),
              imported_9("p", {
                children: local_36
                  ? "Всё готово — теперь можно публиковать посты и общаться."
                  : local_40
                    ? "Номер уже привязан к аккаунту. Осталось обновить профиль — новый звонок не нужен."
                    : local_15
                      ? local_32
                        ? "Позвоните на выданный номер с этого телефона. Код вводить не нужно."
                        : local_15.delivery.reverseOnly
                          ? "Вы можете позвонить сами или повторить запрос позже."
                          : local_56
                            ? "Введите код из мессенджера"
                            : local_58
                              ? "Введите код из сообщения."
                              : local_60
                                ? "Посмотрите код в уведомлении на устройстве, где вы уже вошли в ИТД."
                                : `Введите последние ${local_55} цифры номера входящего звонка.`
                      : local_8
                        ? "Позвоним и сразу сбросим. Подтвердите номер, чтобы публиковать посты, оставлять комментарии и писать в чатах."
                        : "Подтвердите номер звонком, чтобы публиковать посты, оставлять комментарии и писать в чатах.",
              }),
            ],
          },
          String(local_36) +
            String(local_40) +
            String(!!local_15) +
            String(local_32),
        ),
        local_36
          ? imported_9(imported_36, {
              fullWidth: true,
              size: "lg",
              onClick: arg,
              children: "Готово",
            })
          : local_38
            ? imported_9("p", {
                className: local_0e24b97d.hint,
                role: "status",
                children: "Проверяем номер…",
              })
            : local_40
              ? imported_9("div", {
                  className: local_0e24b97d.form,
                  children: [
                    local_15 &&
                      local_17.some(Boolean) &&
                      imported_9(fn_c9012dbe, {
                        value: local_17,
                        length: local_55,
                        onChange: local_18,
                        disabled: true,
                        status: "success",
                      }),
                    imported_9("p", {
                      className: local_0e24b97d.error,
                      role: "alert",
                      children: local_21,
                    }),
                    imported_9(imported_36, {
                      fullWidth: true,
                      size: "lg",
                      loading: local_19,
                      onClick: () => {
                        local_49(async () => {
                          const local = await local_468c1bec.sync();
                          if (local_44.current && local.success) {
                            local_37(true);
                            imported_17
                              .getState()
                              .fetchProfile()
                              .catch(() => {});
                          }
                        });
                      },
                      children: "Завершить подтверждение",
                    }),
                  ],
                })
              : local_15
                ? imported_9(
                    "form",
                    {
                      className: local_0e24b97d.form,
                      onSubmit: local_51,
                      children: [
                        imported_9("button", {
                          type: "button",
                          className: local_0e24b97d.number,
                          onClick: local_54,
                          disabled: local_19,
                          "aria-label": "Изменить номер телефона",
                          children: [
                            local_15.phone,
                            "./chunk-3f1296ee71cd.js",
                            imported_9("span", {
                              children: "Изменить",
                            }),
                          ],
                        }),
                        imported_9(fn_ab3508ce, {
                          visible: !local_32 && !local_15.delivery.reverseOnly,
                          children: [
                            imported_9(fn_c9012dbe, {
                              value: local_17,
                              length: local_55,
                              disabled: local_19 || local_42,
                              status: local_21 ? "error" : "idle",
                              label:
                                local_58 || local_59 || local_60
                                  ? "Код подтверждения"
                                  : "Последние цифры номера звонящего",
                              onChange: (arg) => {
                                local_18(arg);
                                local_22("");
                              },
                            }),
                            imported_9("p", {
                              className: local_0e24b97d.error,
                              role: "alert",
                              children: local_21,
                            }),
                            local_42
                              ? imported_9(imported_36, {
                                  fullWidth: true,
                                  size: "lg",
                                  onClick: local_54,
                                  disabled: local_19,
                                  children: "Начать заново",
                                })
                              : imported_9(imported_14, {
                                  children: [
                                    imported_9(imported_36, {
                                      type: "submit",
                                      fullWidth: true,
                                      size: "lg",
                                      loading: local_19,
                                      disabled: local_17.some((arg) => !arg),
                                      children: "Подтвердить номер",
                                    }),
                                    !local_57 &&
                                      imported_9("button", {
                                        type: "button",
                                        className: local_0e24b97d.resend,
                                        onClick: local_52,
                                        disabled:
                                          local_19 ||
                                          local_25 > 0 ||
                                          GiftSubscriptionModal,
                                        children:
                                          local_25 > 0
                                            ? `${local_56 ? "Запросить звонок" : "Повторный звонок"} через ${local_25} с`
                                            : local_56
                                              ? "Запросить звонок"
                                              : "Позвонить снова",
                                      }),
                                  ],
                                }),
                            GiftSubscriptionModal &&
                              imported_9(imported_36, {
                                type: "button",
                                fullWidth: true,
                                size: "lg",
                                disabled: local_19 || local_29 > 0,
                                onClick: () => local_48(),
                                children: local_29
                                  ? `Новая проверка через ${local_29} с`
                                  : "Начать новую проверку",
                              }),
                          ],
                        }),
                        imported_9(
                          fn_a22b755c,
                          {
                            embedded: true,
                            fromMessenger: local_56,
                            offerSelfCall: local_57,
                            directEntry: local_34,
                            initialFailure: local_15.delivery.reverseOnly,
                            phone: local_15.phone,
                            flowToken: local_15.token,
                            authenticated: true,
                            disabled: local_19,
                            onRestart: () => local_48(),
                            onModeChange: (arg) => {
                              local_33(arg);
                              local_22("");
                            },
                            onComplete: local_53,
                          },
                          local_15.phone + local_15.token,
                        ),
                        local_15.delivery.reverseOnly &&
                          !local_32 &&
                          imported_9(imported_14, {
                            children: [
                              local_21 &&
                                imported_9("p", {
                                  className: local_0e24b97d.error,
                                  role: "alert",
                                  children: local_21,
                                }),
                              local_42
                                ? imported_9(imported_36, {
                                    fullWidth: true,
                                    size: "lg",
                                    onClick: local_54,
                                    disabled: local_19,
                                    children: "Начать заново",
                                  })
                                : local_9 &&
                                  imported_9("button", {
                                    type: "button",
                                    className: local_0e24b97d.resend,
                                    onClick: local_52,
                                    disabled: local_19 || local_25 > 0,
                                    children:
                                      local_25 > 0
                                        ? `Повторный звонок через ${local_25} с`
                                        : "Позвонить снова",
                                  }),
                            ],
                          }),
                      ],
                    },
                    "code",
                  )
                : imported_9(
                    "form",
                    {
                      className: local_0e24b97d.form,
                      onSubmit: local_50,
                      children: [
                        imported_9(fn_c9302d3d, {
                          country: local,
                          digits: local_3,
                          error: local_5 || local_21,
                          disabled: local_19,
                          onChange: (arg, arg_2, arg_3) => {
                            if (arg !== local) {
                              local_12(null);
                              local_14((arg) => arg + 1);
                            }
                            local_2(arg);
                            local_4(arg_2);
                            local_6(arg_3);
                            local_22("");
                          },
                        }),
                        imported_9("div", {
                          className: local_0e24b97d.captcha,
                          children: imported_9(
                            fn_eb49b083,
                            {
                              theme:
                                document.documentElement.getAttribute(
                                  "data-theme",
                                ) === "dark"
                                  ? "dark"
                                  : "light",
                              onVerify: local_46,
                              onExpire: local_47,
                              onError: local_47,
                            },
                            local_13,
                          ),
                        }),
                        imported_9("p", {
                          className: local_0e24b97d.error,
                          id: "phone-error",
                          role: "alert",
                          children: local_5 || local_21,
                        }),
                        local_8 &&
                          imported_9(imported_36, {
                            type: "submit",
                            fullWidth: true,
                            size: "lg",
                            loading: local_19,
                            disabled:
                              !local_11 ||
                              local_25 > 0 ||
                              local_29 > 0 ||
                              !!local_5 ||
                              !fn_4c9902b6(local, local_3),
                            children:
                              local_25 > 0
                                ? `Повторить через ${local_25} с`
                                : local_29
                                  ? `Новая проверка через ${local_29} с`
                                  : useSettingsStore
                                    ? "Получить код"
                                    : "Получить звонок",
                          }),
                        imported_9(fn_46ae795d, {
                          available: local_10 && !!fn_4c9902b6(local, local_3),
                          disabled:
                            !local_11 || local_19 || local_29 > 0 || !!local_5,
                          onClick: (arg) => local_50(arg, "reverse"),
                        }),
                        imported_9("p", {
                          className: local_0e24b97d.hint,
                          children: [
                            local_8 && !useSettingsStore
                              ? "Звонок бесплатный. "
                              : "",
                            "Номер не появится в профиле.",
                          ],
                        }),
                      ],
                    },
                    "number",
                  ),
        !local_36 && imported_9(fn_d612eb8e, {}),
      ],
    }),
  });
}
const local_4942f276 = () => {
  if (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }
  return "light";
};
const local_cbde8c94 = () => {
  if (typeof window !== "undefined") {
    const local = imported_19.getItem("theme-storage");
    if (local) {
      try {
        const local = JSON.parse(local).state?.theme;
        if (local === "light" || local === "dark") {
          return local;
        }
        return "system";
      } catch {
        return "system";
      }
    }
  }
  return "system";
};
const local_655b2db1 = (arg) => {
  const local = arg === "system" ? local_4942f276() : arg;
  document.documentElement.setAttribute("data-theme", local);
};
const local_703810da = imported_18()(
  imported(
    (arg) => ({
      theme: local_cbde8c94(),
      setTheme: (arg) => {
        local_655b2db1(arg);
        arg({
          theme: arg,
        });
      },
      toggleTheme: () =>
        arg((arg) => {
          const local = arg.theme === "light" ? "dark" : "light";
          local_655b2db1(local);
          return {
            theme: local,
          };
        }),
    }),
    {
      name: "theme-storage",
      storage: imported_2(() => imported_19),
      onRehydrateStorage: () => (arg) => {
        if (arg?.theme) {
          local_655b2db1(arg.theme);
        }
      },
    },
  ),
);
if (typeof window !== "undefined") {
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", () => {
      if (local_703810da.getState().theme === "system") {
        local_655b2db1("system");
      }
    });
}
const local_96437191 = {
  async list() {
    return (await imported_20.get(imported_43.sessions.list))?.sessions ?? [];
  },
  async revoke(arg, arg_2) {
    await imported_20.delete(imported_43.sessions.revoke(arg));
    return {
      loggedOut: arg_2,
    };
  },
  async revokeOthers() {
    return (
      (await imported_20.delete(imported_43.sessions.revokeOthers))
        ?.revokedCount ?? 0
    );
  },
};
const local_a05e8151 = "yr26_phjNbgWp";
const local_323ab3d1 = "yr26_3ypZPzps";
const local_33fcf128 = "yr26_cQ9HTnAa";
const local_4745f21a = "yr26_zwU-09yy";
const local_ba6c80e3 = "yr26_oX6ZrUf3";
const local_81361d81 = "yr26_lGY5sKnZ";
const local_d9485860 = "yr26_Qqn7x14n";
const local_99f828fb = "yr26_pPWXOras";
const local_464e9a2e = "yr26_OC6e6F6p";
const local_a9bf64bf = "yr26_2ZSHAIL1";
const local_a00a79fa = {
  inputWrapper: local_a05e8151,
  label: local_323ab3d1,
  hint: local_33fcf128,
  input: local_4745f21a,
  error: local_ba6c80e3,
  small: local_81361d81,
  medium: local_d9485860,
  large: local_99f828fb,
  default: "yr26_52UsDndc",
  outline: local_464e9a2e,
  errorText: local_a9bf64bf,
};
function fn_b831bbce({
  value: arg,
  onChange: arg_2,
  label: arg_3,
  hint: arg_4,
  error: arg_5,
  size: arg_6 = "medium",
  variant: arg_7 = "default",
  className: arg_8,
  ...arg_9
}) {
  const local = (useSettingsStore) => {
    arg_2?.(useSettingsStore.currentTarget.value);
  };
  return imported_9("div", {
    className: local_a00a79fa.inputWrapper,
    children: [
      arg_3 &&
        imported_9("label", {
          className: local_a00a79fa.label,
          children: [
            arg_3,
            arg_4 &&
              imported_9("span", {
                className: local_a00a79fa.hint,
                children: arg_4,
              }),
          ],
        }),
      imported_9("input", {
        className: `${local_a00a79fa.input} ${local_a00a79fa[arg_6]} ${local_a00a79fa[arg_7]} ${arg_5 ? local_a00a79fa.error : ""} ${arg_8 || ""}`,
        value: arg,
        onInput: local,
        ...arg_9,
      }),
      arg_5 &&
        imported_9("span", {
          className: local_a00a79fa.errorText,
          children: arg_5,
        }),
    ],
  });
}
const local_12bca483 =
  "От 8 до 100 символов, хотя бы одна латинская буква и одна цифра.";
function fn_fa99ef8c(arg) {
  return (
    arg.length >= 8 &&
    arg.length <= 100 &&
    /[A-Za-z]/.test(arg) &&
    /\d/.test(arg)
  );
}
const local_4e91b29b = "yr26_UURSqpym";
const local_986d5555 = "yr26_YTFpCxi5";
const local_9a046aa6 = "yr26_ARYazCKR";
const local_76492cc9 = "yr26_LDQfAhWC";
const local_e4606354 = "yr26_nk4JnVLE";
const local_5bb71eff = "yr26_tuhk2gk0";
const local_609236b7 = "yr26_n3C0Rd3E";
const local_9e6258f8 = {
  form: local_4e91b29b,
  field: local_986d5555,
  label: local_9a046aa6,
  hint: local_76492cc9,
  fieldError: local_e4606354,
  error: local_5bb71eff,
  actions: local_609236b7,
};
export function fn_2572ab35({ onClose: arg, onBack: arg_2 }) {
  const [local, local_2] = imported_11("");
  const [local_3, local_4] = imported_11("");
  const [local_5, local_6] = imported_11("");
  const [local_7, local_8] = imported_11(false);
  const [useSettingsStore, local_9] = imported_11(null);
  const [local_10, local_11] = imported_11({});
  const local_12 = async (arg) => {
    arg.preventDefault();
    local_9(null);
    local_11({});
    if (local_3 !== local_5) {
      local_11({
        confirmPassword: "Пароли не совпадают",
      });
      return;
    }
    if (!fn_fa99ef8c(local_3)) {
      local_11({
        newPassword: local_12bca483,
      });
      return;
    }
    if (local_3 === local) {
      local_11({
        newPassword: "Новый пароль должен отличаться от текущего",
      });
      return;
    }
    local_8(true);
    try {
      await local_94bca746.changePassword({
        oldPassword: local,
        newPassword: local_3,
      });
      await imported_17.getState().logout();
      arg();
    } catch (error) {
      if (imported_21(error)) {
        if (error.code === imported_22.ACCOUNT_CURRENT_PASSWORD_INCORRECT) {
          local_11({
            currentPassword: "Неверный текущий пароль",
          });
        } else if (error.code === "SAME_PASSWORD") {
          local_11({
            newPassword: "Новый пароль должен отличаться от текущего",
          });
        } else if (
          error.code === imported_22.VALIDATION_ERROR &&
          !error.errors
        ) {
          local_11({
            newPassword: local_12bca483,
          });
        } else if (error.code === "PASSWORD_NOT_SET") {
          local_9(
            "У аккаунта ещё нет пароля. Создайте его в разделе «Безопасность»",
          );
        } else if (error.errors) {
          const local = {};
          for (const [local, local_2] of Object.entries(error.errors)) {
            local[local] = imported_23(local_2[0] || "Ошибка валидации");
          }
          local_11(local);
        } else {
          local_9(
            imported_24(
              error.code,
              error.message || "Не удалось сменить пароль",
            ),
          );
        }
      } else {
        local_9("Не удалось сменить пароль");
      }
    } finally {
      local_8(false);
    }
  };
  const local_13 = local.length > 0 && local_3.length > 0 && local_5.length > 0;
  return imported_9(imported_38, {
    onClose: arg_2,
    title: "Смена пароля",
    children: imported_9("form", {
      onSubmit: local_12,
      className: local_9e6258f8.form,
      children: [
        imported_9("div", {
          className: local_9e6258f8.field,
          children: [
            imported_9("label", {
              className: local_9e6258f8.label,
              children: "Текущий пароль",
            }),
            imported_9(fn_b831bbce, {
              type: "password",
              value: local,
              onChange: local_2,
              placeholder: "Введите текущий пароль",
              autoComplete: "current-password",
            }),
            local_10.currentPassword &&
              imported_9("span", {
                className: local_9e6258f8.fieldError,
                children: local_10.currentPassword,
              }),
          ],
        }),
        imported_9("div", {
          className: local_9e6258f8.field,
          children: [
            imported_9("label", {
              className: local_9e6258f8.label,
              children: "Новый пароль",
            }),
            imported_9(fn_b831bbce, {
              type: "password",
              value: local_3,
              onChange: local_4,
              placeholder: "Введите новый пароль",
              autoComplete: "new-password",
            }),
            imported_9("span", {
              className: local_9e6258f8.hint,
              children: local_12bca483,
            }),
            local_10.newPassword &&
              imported_9("span", {
                className: local_9e6258f8.fieldError,
                children: local_10.newPassword,
              }),
          ],
        }),
        imported_9("div", {
          className: local_9e6258f8.field,
          children: [
            imported_9("label", {
              className: local_9e6258f8.label,
              children: "Подтверждение пароля",
            }),
            imported_9(fn_b831bbce, {
              type: "password",
              value: local_5,
              onChange: local_6,
              placeholder: "Повторите новый пароль",
              autoComplete: "new-password",
            }),
            local_10.confirmPassword &&
              imported_9("span", {
                className: local_9e6258f8.fieldError,
                children: local_10.confirmPassword,
              }),
          ],
        }),
        useSettingsStore &&
          imported_9("div", {
            className: local_9e6258f8.error,
            children: useSettingsStore,
          }),
        imported_9("div", {
          className: local_9e6258f8.actions,
          children: [
            imported_9(imported_36, {
              type: "button",
              variant: "secondary",
              onClick: arg_2,
              disabled: local_7,
              children: "Отмена",
            }),
            imported_9(imported_36, {
              type: "submit",
              disabled: !local_13 || local_7,
              children: local_7 ? "Сохранение..." : "Сменить пароль",
            }),
          ],
        }),
        imported_9(imported_42, {}),
      ],
    }),
  });
}
const local_4c289c1e = "yr26_Zo6N5R-n";
const local_9750bdea = "yr26_rM8o8BME";
const local_339f5c81 = {
  toggle: local_4c289c1e,
  active: local_9750bdea,
};
function fn_9e1dab18({ checked: arg, onChange: arg_2, disabled: arg_3 }) {
  const local = (arg) => {
    arg.stopPropagation();
    if (!arg_3) {
      arg_2(!arg);
    }
  };
  return imported_9("button", {
    type: "button",
    className: `${local_339f5c81.toggle} ${arg ? local_339f5c81.active : ""}`,
    onClick: local,
    disabled: arg_3,
    role: "switch",
    "aria-checked": arg,
  });
}
function fn_e6f2bd50() {
  return imported_9(imported_14, {
    children:
      "Удаление аккаунта не отменяет подписку, оформленную в App Store или Google Play. Отмените её отдельно в магазине, в котором оформили покупку.",
  });
}
const local_339bb6e4 = "yr26_W6pp5rMx";
const local_0d6716fb = "yr26_u0GEJeUu";
const local_70537242 = "yr26_GALRyH-p";
const local_c8de7b7e = "yr26_CmW-5eTO";
const local_e5cc91d8 = {
  content: local_339bb6e4,
  title: local_0d6716fb,
  subtitle: local_70537242,
  actions: local_c8de7b7e,
};
export function fn_081d8787({ onClose: arg }) {
  const local = async () => {
    await imported_17.getState().deleteAccount();
    arg();
  };
  return imported_9(imported_38, {
    onClose: arg,
    showHeader: false,
    children: imported_9("div", {
      className: local_e5cc91d8.content,
      children: [
        imported_9("h2", {
          className: local_e5cc91d8.title,
          children: "Удалить аккаунт?",
        }),
        imported_9("p", {
          className: local_e5cc91d8.subtitle,
          children:
            "Вы действительно хотите удалить аккаунт? У вас будет 30 дней на восстановление аккаунта, если вы передумаете.",
        }),
        imported_9("p", {
          className: local_e5cc91d8.subtitle,
          children: imported_9(fn_e6f2bd50, {}),
        }),
        imported_9("div", {
          className: local_e5cc91d8.actions,
          children: [
            imported_9(imported_36, {
              variant: "secondary",
              onClick: (arg) => {
                arg.stopPropagation();
                arg();
              },
              children: "Отмена",
            }),
            imported_9(imported_36, {
              variant: "danger",
              onClick: (arg) => {
                arg.stopPropagation();
                local();
              },
              children: "Удалить аккаунт",
            }),
          ],
        }),
      ],
    }),
  });
}
const local_9224f8b4 = "yr26_RGS2OqUX";
const local_7a667d1b = "yr26_RvH1Ln7v";
const local_a0098c63 = "yr26_CzQeu-NG";
const local_2082a889 = "yr26_LNpnUIIE";
const local_6cbbe637 = "yr26_Yk1hnyfA";
const local_c5f98350 = "yr26_ZsnSY-Sg";
const local_64d09dd6 = "yr26_0tbnhzvk";
const local_2997515d = "yr26_AtiL4UYM";
const local_ff7fc985 = "yr26_g5wLnadT";
const local_90edf01e = "yr26_hWmivDdo";
const local_bbf1321d = "yr26_96-hLaAe";
const local_35ca7fbf = "yr26_PbkI7ebt";
const local_21b44919 = "yr26_AADPWe7x";
const local_266d1875 = "yr26_zoRLYkjl";
const local_924b33fd = "yr26_4e-wo5yB";
const local_06c84e5b = "yr26_c7R5ttwY";
const local_d9eb934a = "yr26_ubNqSEEj";
const local_a678a94d = "yr26_-zwt9v0E";
const local_9b6b5b94 = "yr26_KZDM20wI";
const local_98c532f6 = "yr26_S1IquxQL";
const local_3b900bff = "yr26_0SA-wNx5";
const local_4d89c169 = "yr26_Zioyfpmk";
const local_5d46fa66 = "yr26_heNGMUmT";
const local_b44b04fb = "yr26_GCTMDbZl";
const local_7d7234eb = "yr26_-LJOA0WW";
const local_5dbb1698 = "yr26_HW14sVjU";
const local_0b92927b = "yr26_K5foNo6s";
const local_4a077e10 = "yr26_iDMElKc6";
const local_e4950bd6 = "yr26_Jyj7E9ou";
const local_58096ca8 = "yr26_OYtR7PH-";
const local_27220ce4 = "yr26_Po6cQiWs";
const local_19bed231 = "yr26_zUwws5z6";
const local_6ee2030b = "yr26_gZZK83ff";
const local_e6a37aa1 = "yr26_j3OwoWmm";
const local_4b92f969 = "yr26_HNaKo74V";
const local_21a83f52 = "yr26_WoMuMm-h";
const local_b70aafb8 = "yr26_-F9-gh0E";
const local_d544f408 = "yr26_g6z2EOcq";
const local_3aebdaec = "yr26_AqQoVBiS";
const local_bf7db6b9 = "yr26_KaOehNlR";
const local_b644af45 = "yr26_hXccm5-X";
const local_afd6acda = "yr26_v-JujAWj";
const local_58e2a0c6 = "yr26_7pW8egw5";
const local_4652d485 = "yr26_LtGfn6yS";
const local_7466da0b = "yr26_3UF0rdQq";
const local_0cdf4912 = "yr26_KDtDZumn";
const local_505ce9ef = "yr26_7YgKIEFo";
const local_e6a09216 = "yr26_vnRzTyha";
const local_786cbbf3 = "yr26_7FnJD3Cx";
const local_0da579f7 = "yr26_GyDg-tjz";
const local_22fa7cef = "yr26_3ixGLHjP";
const local_036e10c9 = "yr26_fQnhIolt";
const local_0db56dd6 = "yr26_07Hu-Sqy";
const local_85a3a4bd = "yr26_JWMTvaRY";
const local_37180b95 = "yr26_0KByaNwA";
const local_e0e3f239 = "yr26_HdKt3a8k";
const local_a808a250 = "yr26_-jb41mYh";
const local_43c11d94 = "yr26_AiFEi2xw";
const local_7ed1ed9a = "yr26_RkI2L6Sp";
const local_e23d062d = "yr26_3IIMdM1R";
const local_dad696df = "yr26_VZ-hCzIT";
const local_f2915fe4 = "yr26_Th0Un5tk";
const local_a4ece6b6 = "yr26_b0ipOWKz";
const local_df1b3753 = "yr26_LJH-3NEd";
const local_e50cf145 = "yr26_o3BhxPOk";
const local_29fe885b = "yr26_lIFn--M9";
const local_edcf0c4f = "yr26_MCnO4TpU";
const local_8604a991 = "yr26_auBMl3eM";
const local_a1bab72b = "yr26_SNR7zpGd";
const local_b52a6f44 = "yr26_ck0GpI-Y";
const local_49d55fc6 = "yr26_lyws-f6x";
const local_0666ad07 = "yr26_Ph2BYFMT";
const local_077fed9b = "yr26_DkjDuaJx";
const local_86871897 = "yr26_Slh1XMiH";
const local_98798dac = {
  modalContainer: local_9224f8b4,
  settingsModal: local_7a667d1b,
  sidebar: local_a0098c63,
  sidebarTitle: local_2082a889,
  navItem: local_6cbbe637,
  active: local_c5f98350,
  contentWrapper: local_64d09dd6,
  content: local_2997515d,
  actionBar: local_ff7fc985,
  contentTitle: local_90edf01e,
  subscriptionCancel: local_bbf1321d,
  subscriptionRenew: local_35ca7fbf,
  paymentMethodsList: local_21b44919,
  paymentMethodRow: local_266d1875,
  paymentMethodIcon: local_924b33fd,
  paymentMethodInfo: local_06c84e5b,
  paymentMethodTitle: local_d9eb934a,
  paymentMethodBadge: local_a678a94d,
  paymentMethodSubtitle: local_9b6b5b94,
  paymentMethodActions: local_98c532f6,
  paymentMethodAdd: local_3b900bff,
  paymentMethodsEmpty: local_4d89c169,
  paymentMethodBtn: local_5d46fa66,
  paymentMethodBtnDanger: local_b44b04fb,
  section: local_7d7234eb,
  sectionTitle: local_5dbb1698,
  settingItem: local_0b92927b,
  clickable: local_4a077e10,
  column: local_e4950bd6,
  settingInfo: local_58096ca8,
  settingIcon: local_27220ce4,
  blue: local_19bed231,
  red: local_6ee2030b,
  purple: local_e6a37aa1,
  settingText: local_4b92f969,
  settingTitle: local_21a83f52,
  settingDescription: local_b70aafb8,
  settingControl: local_d544f408,
  sessionsList: local_3aebdaec,
  sessionItem: local_bf7db6b9,
  sessionIcon: local_b644af45,
  sessionInfo: local_afd6acda,
  sessionDevice: local_58e2a0c6,
  sessionTime: local_4652d485,
  sessionCurrentBadge: local_7466da0b,
  sessionRemove: local_0cdf4912,
  avatarDisplay: local_505ce9ef,
  pinGrid: local_e6a09216,
  pinItem: local_786cbbf3,
  pinActive: local_0da579f7,
  pinImage: local_22fa7cef,
  pinName: local_036e10c9,
  bioTextarea: local_0db56dd6,
  fieldError: local_85a3a4bd,
  saveError: local_37180b95,
  emptyBlocklist: local_e0e3f239,
  blockedUsersList: local_a808a250,
  blockedUserItem: local_43c11d94,
  blockedUserInfo: local_7ed1ed9a,
  blockedUserName: local_e23d062d,
  blockedUserUsername: local_dad696df,
  deleteAccountButton: local_f2915fe4,
  logoutButton: local_a4ece6b6,
  mobilePager: local_df1b3753,
  detailOpen: local_e50cf145,
  mobileScreen: local_29fe885b,
  mobileMenuTitle: local_edcf0c4f,
  mobileMenu: local_8604a991,
  mobileMenuItem: local_a1bab72b,
  mobileMenuIcon: local_b52a6f44,
  mobileMenuChevron: local_49d55fc6,
  mobileHeader: local_0666ad07,
  mobileBack: local_077fed9b,
  mobileHeaderTitle: local_86871897,
};
const local_776f5c82 = imported_25(function (
  { onDirtyChange: arg, onSavingChange: arg_2, onClose: arg_3 },
  arg_4,
) {
  const local = imported_17((arg) => arg.profile);
  const local_2 = imported_17((arg) => arg.logout);
  const local_3 = imported_17((arg) => arg.isLoggingOut);
  const { openModal: local_4, closeModal: local_5 } = imported_26();
  const useSettingsStore = imported_27();
  const [local_6] = imported_44();
  const local_7 = local_6?.url || window.location.pathname;
  const [local_8, local_9] = imported_11(true);
  const [local_10, local_11] = imported_11(false);
  const [local_12, local_13] = imported_11(false);
  const [local_14, local_15] = imported_11({});
  const [local_16, local_17] = imported_11(null);
  const [local_18, local_19] = imported_11(null);
  const [local_20, local_21] = imported_11({
    name: "",
    username: "",
    bio: "",
    avatar: "😀",
  });
  const [local_22, local_23] = imported_11([]);
  const [local_24, local_25] = imported_11(null);
  const local_26 = imported_12(null);
  const [GiftSubscriptionModal, local_27] = imported_11(true);
  imported_13(() => {
    if (local) {
      const local = {
        name: local.displayName,
        username: local.username || "",
        bio: local.bio || "",
        avatar: local.clanAvatar ?? local.avatar,
      };
      local_21(local);
      local_19(local);
      local_9(false);
      const local_2 = local.pin ?? null;
      local_25(local_2);
      local_26.current = local_2;
    }
  }, [local]);
  imported_13(() => {
    imported_3
      .getMyPins()
      .then((arg) => {
        local_23(arg.pins);
        if (arg.activePin && !local_26.current) {
          const local = arg.pins.find((arg) => arg.slug === arg.activePin);
          if (local) {
            local_25(local);
            local_26.current = local;
          }
        }
      })
      .catch(() => local_23([]))
      .finally(() => local_27(false));
  }, []);
  imported_13(() => {
    arg(local_12);
  }, [local_12]);
  imported_13(() => {
    arg_2(local_10);
  }, [local_10]);
  const local_28 = imported_16(
    (arg, arg_2) => {
      if (!local_18) {
        return false;
      }
      const local = Object.keys(arg).some((arg) => arg[arg] !== local_18[arg]);
      const local_2 =
        (arg_2?.slug ?? null) !== (local_26.current?.slug ?? null);
      return local || local_2;
    },
    [local_18],
  );
  const local_29 = (arg, arg_2) => {
    if (local_14[arg]) {
      local_15((arg) => {
        const local = {
          ...arg,
        };
        delete local[arg];
        return local;
      });
    }
    local_17(null);
    local_21((arg) => {
      const local = {
        ...arg,
        [arg]: arg_2,
      };
      local_13(local_28(local, local_24));
      return local;
    });
  };
  const local_30 = imported_16(
    (arg) => {
      const local = local_24?.slug === arg.slug ? null : arg;
      local_25(local);
      local_13(local_28(local_20, local));
    },
    [local_24, local_20, local_28],
  );
  const local_31 = async () => {
    if (!local_12 || local_10) {
      return;
    }
    local_11(true);
    local_15({});
    local_17(null);
    const local = local_18?.username;
    const local_2 = local_20.username;
    try {
      if (
        local_18 &&
        Object.keys(local_20).some((arg) => local_20[arg] !== local_18[arg])
      ) {
        await imported_3.updateProfile({
          displayName: local_20.name,
          username: local_20.username || undefined,
          bio: local_20.bio || null,
        });
      }
      (local_24?.slug ?? null) !== (local_26.current?.slug ?? null) &&
        (local_24
          ? await imported_3.setActivePin(local_24.slug)
          : await imported_3.removeActivePin());
      local_19({
        ...local_20,
      });
      local_26.current = local_24;
      local_13(false);
      const local = imported_17.getState().profile;
      if (local) {
        imported_17.getState().setProfile({
          ...local,
          displayName: local_20.name,
          username: local_20.username,
          bio: local_20.bio || null,
          pin: local_24,
        });
      }
      if (
        local_2 &&
        local_2 !== local &&
        (local_7 === `/@${local}` || local_7 === `/@${local?.id}`)
      ) {
        imported_45(`/@${local_2}`);
      }
    } catch (error) {
      console.error("Failed to save profile:", error);
      if (imported_21(error)) {
        if (error.errors) {
          const local = {};
          for (const [local, local_2] of Object.entries(error.errors)) {
            local[local] = imported_23(local_2[0] || "Ошибка валидации");
          }
          local_15(local);
        } else {
          local_17(
            imported_24(
              error.code,
              error.message || "Не удалось сохранить изменения",
            ),
          );
        }
      } else {
        local_17("Не удалось сохранить изменения");
      }
    } finally {
      local_11(false);
    }
  };
  const local_32 = () => {
    if (local_18) {
      local_21({
        ...local_18,
      });
      local_25(local_26.current);
      local_13(false);
    }
  };
  imported_28(arg_4, () => ({
    save: local_31,
    discard: local_32,
  }));
  if (local_8) {
    return imported_9(imported_14, {
      children: [
        imported_9("h2", {
          className: local_98798dac.contentTitle,
          children: "Аккаунт",
        }),
        imported_9(imported_37, {}),
      ],
    });
  }
  return imported_9(imported_14, {
    children: [
      imported_9("h2", {
        className: local_98798dac.contentTitle,
        children: "Аккаунт",
      }),
      imported_9("div", {
        className: local_98798dac.section,
        children: [
          imported_9("div", {
            className: local_98798dac.settingItem,
            children: [
              imported_9("div", {
                className: local_98798dac.settingInfo,
                children: imported_9("div", {
                  className: local_98798dac.settingText,
                  children: [
                    imported_9("span", {
                      className: local_98798dac.settingTitle,
                      children: "Эмоджи-клан",
                    }),
                    imported_9("span", {
                      className: local_98798dac.settingDescription,
                      children: "Выбран при регистрации. Изменить нельзя",
                    }),
                  ],
                }),
              }),
              imported_9("div", {
                className: local_98798dac.avatarDisplay,
                children: local_20.avatar,
              }),
            ],
          }),
          imported_9("div", {
            className: local_98798dac.settingItem,
            children: [
              imported_9("div", {
                className: local_98798dac.settingInfo,
                children: imported_9("div", {
                  className: local_98798dac.settingText,
                  children: [
                    imported_9("span", {
                      className: local_98798dac.settingTitle,
                      children: "Имя",
                    }),
                    imported_9("span", {
                      className: local_98798dac.settingDescription,
                      children: "Ваше отображаемое имя",
                    }),
                  ],
                }),
              }),
              imported_9("div", {
                className: local_98798dac.settingControl,
                children: [
                  imported_9(fn_b831bbce, {
                    value: local_20.name,
                    onChange: (arg) => local_29("name", arg),
                  }),
                  local_14.displayName &&
                    imported_9("span", {
                      className: local_98798dac.fieldError,
                      children: local_14.displayName,
                    }),
                ],
              }),
            ],
          }),
          imported_9("div", {
            className: local_98798dac.settingItem,
            children: [
              imported_9("div", {
                className: local_98798dac.settingInfo,
                children: imported_9("div", {
                  className: local_98798dac.settingText,
                  children: [
                    imported_9("span", {
                      className: local_98798dac.settingTitle,
                      children: "Username",
                    }),
                    imported_9("span", {
                      className: local_98798dac.settingDescription,
                      children:
                        "Ваш уникальный идентификатор (только латиница, цифры и _)",
                    }),
                  ],
                }),
              }),
              imported_9("div", {
                className: local_98798dac.settingControl,
                children: [
                  imported_9(fn_b831bbce, {
                    value: local_20.username,
                    onChange: (arg) => local_29("username", arg),
                  }),
                  local_14.username &&
                    imported_9("span", {
                      className: local_98798dac.fieldError,
                      children: local_14.username,
                    }),
                ],
              }),
            ],
          }),
          imported_9("div", {
            className: `${local_98798dac.settingItem} ${local_98798dac.column}`,
            children: [
              imported_9("div", {
                className: local_98798dac.settingInfo,
                children: imported_9("div", {
                  className: local_98798dac.settingText,
                  children: [
                    imported_9("span", {
                      className: local_98798dac.settingTitle,
                      children: "О себе",
                    }),
                    imported_9("span", {
                      className: local_98798dac.settingDescription,
                      children: "Расскажите немного о себе",
                    }),
                  ],
                }),
              }),
              imported_9("textarea", {
                className: local_98798dac.bioTextarea,
                value: local_20.bio,
                onChange: (arg) => local_29("bio", arg.target.value),
                placeholder: "Напиши что-нибудь о себе...",
                rows: 3,
              }),
              local_14.bio &&
                imported_9("span", {
                  className: local_98798dac.fieldError,
                  children: local_14.bio,
                }),
            ],
          }),
          !GiftSubscriptionModal &&
            local_22.length > 0 &&
            imported_9("div", {
              className: `${local_98798dac.settingItem} ${local_98798dac.column}`,
              children: [
                imported_9("div", {
                  className: local_98798dac.settingInfo,
                  children: imported_9("div", {
                    className: local_98798dac.settingText,
                    children: [
                      imported_9("span", {
                        className: local_98798dac.settingTitle,
                        children: "Пин",
                      }),
                      imported_9("span", {
                        className: local_98798dac.settingDescription,
                        children: "Отображается рядом с именем",
                      }),
                    ],
                  }),
                }),
                imported_9("div", {
                  className: local_98798dac.pinGrid,
                  children: local_22.map((arg) =>
                    imported_9(
                      "button",
                      {
                        className: `${local_98798dac.pinItem} ${local_24?.slug === arg.slug ? local_98798dac.pinActive : ""}`,
                        onClick: () => local_30(arg),
                        disabled: local_10,
                        title: arg.description || arg.name,
                        type: "button",
                        children: [
                          imported_9("img", {
                            src: arg.url,
                            alt: arg.name,
                            className: local_98798dac.pinImage,
                          }),
                          imported_9("span", {
                            className: local_98798dac.pinName,
                            children: arg.name,
                          }),
                        ],
                      },
                      arg.slug,
                    ),
                  ),
                }),
              ],
            }),
          local_16 &&
            imported_9("div", {
              className: local_98798dac.saveError,
              children: local_16,
            }),
        ],
      }),
      useSettingsStore &&
        imported_9("div", {
          className: local_98798dac.section,
          children: imported_9("button", {
            type: "button",
            className: local_98798dac.logoutButton,
            disabled: local_3,
            "aria-busy": local_3,
            onClick: async () => {
              if (await local_2()) {
                arg_3();
              }
            },
            children: [
              imported_9(local_b6621a61, {
                size: 20,
              }),
              imported_9("span", {
                children: local_3 ? "Выходим..." : "Выйти из аккаунта",
              }),
            ],
          }),
        }),
      imported_9("div", {
        className: local_98798dac.section,
        children: [
          imported_9("button", {
            type: "button",
            className: local_98798dac.deleteAccountButton,
            onClick: () =>
              local_4(
                imported_9(fn_081d8787, {
                  onClose: local_5,
                }),
              ),
            children: "Удалить аккаунт",
          }),
          imported_9(imported_42, {}),
          useSettingsStore &&
            imported_9("p", {
              children: imported_9("a", {
                href: "/terms",
                target: "_blank",
                rel: "noopener noreferrer",
                children: "Пользовательское соглашение",
              }),
            }),
        ],
      }),
    ],
  });
});
const local_43646ed4 = "yr26_hqOmgP0m";
const local_2b5c1dbb = "yr26_UsEhKoZz";
const local_f1669419 = "yr26_sbNK5c0E";
const local_59851caf = "yr26_8rIdDU76";
const local_e5cc91d8_2 = {
  content: local_43646ed4,
  title: local_2b5c1dbb,
  subtitle: local_f1669419,
  actions: local_59851caf,
};
export function fn_bc6396a2({
  expiresAt: arg,
  onConfirm: arg_2,
  onClose: arg_3,
}) {
  const [local, local_2] = imported_11(false);
  const local_3 = new Date(arg).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const local_4 = async () => {
    if (!local) {
      local_2(true);
      try {
        await arg_2();
        arg_3();
      } catch {
        local_2(false);
      }
    }
  };
  return imported_9(imported_38, {
    onClose: arg_3,
    showHeader: false,
    children: imported_9("div", {
      className: local_e5cc91d8_2.content,
      children: [
        imported_9("h2", {
          className: local_e5cc91d8_2.title,
          children: "Отключить автопродление?",
        }),
        imported_9("p", {
          className: local_e5cc91d8_2.subtitle,
          children: [
            "Подписка будет действовать до ",
            local_3,
            ". После этой даты она просто не продлится автоматически. Вы сможете включить автопродление обратно в любой момент.",
          ],
        }),
        imported_9("div", {
          className: local_e5cc91d8_2.actions,
          children: [
            imported_9(imported_36, {
              variant: "secondary",
              onClick: (arg) => {
                arg.stopPropagation();
                arg_3();
              },
              children: "Оставить",
            }),
            imported_9(imported_36, {
              variant: "danger",
              onClick: (arg) => {
                arg.stopPropagation();
                local_4();
              },
              disabled: local,
              children: "Отключить автопродление",
            }),
          ],
        }),
      ],
    }),
  });
}
const local_ee87aacc = "yr26_eG-DgHXW";
const local_7ef89a52 = "yr26_wBihm-jv";
const local_ec243c71 = "yr26_sBq2Nf9-";
const local_eb0bdc7f = "yr26_U2JtBN5x";
const local_e5cc91d8_3 = {
  content: local_ee87aacc,
  title: local_7ef89a52,
  subtitle: local_ec243c71,
  actions: local_eb0bdc7f,
};
function fn_a0e3d540({
  title: arg,
  message: arg_2,
  confirmText: arg_3 = "Подтвердить",
  cancelText: arg_4 = "Отмена",
  danger: arg_5 = false,
  onConfirm: arg_6,
  onClose: arg_7,
}) {
  const [local, local_2] = imported_11(false);
  const local_3 = async () => {
    if (!local) {
      local_2(true);
      try {
        await arg_6();
        arg_7();
      } catch {
        local_2(false);
      }
    }
  };
  return imported_29(
    imported_9(imported_38, {
      onClose: arg_7,
      showHeader: false,
      children: imported_9("div", {
        className: local_e5cc91d8_3.content,
        children: [
          imported_9("h2", {
            className: local_e5cc91d8_3.title,
            children: arg,
          }),
          imported_9("p", {
            className: local_e5cc91d8_3.subtitle,
            children: arg_2,
          }),
          imported_9("div", {
            className: local_e5cc91d8_3.actions,
            children: [
              imported_9(imported_36, {
                variant: "secondary",
                onClick: (useSettingsStore) => {
                  useSettingsStore.stopPropagation();
                  arg_7();
                },
                children: arg_4,
              }),
              imported_9(imported_36, {
                variant: arg_5 ? "danger" : "primary",
                onClick: (useSettingsStore) => {
                  useSettingsStore.stopPropagation();
                  local_3();
                },
                disabled: local,
                loading: local,
                children: arg_3,
              }),
            ],
          }),
        ],
      }),
    }),
    document.body,
  );
}
const local_8c9ffa27 = "yr26_hBw29mMs";
const local_d38119db = "yr26_KjjG1Av0";
const local_d315710e = "yr26_wX224RQ-";
const local_22d7d59c = "yr26_tyuKztB3";
const local_d6705a54 = "yr26_lv6Rrzz-";
const local_b305877c = {
  content: local_8c9ffa27,
  title: local_d38119db,
  subtitle: local_d315710e,
  disclaimer: local_22d7d59c,
  actions: local_d6705a54,
};
export function fn_d8f1af49({ onConfirm: arg, onClose: arg_2 }) {
  const [local, local_2] = imported_11(false);
  const local_3 = async () => {
    if (!local) {
      local_2(true);
      try {
        await arg();
        arg_2();
      } catch {
        local_2(false);
      }
    }
  };
  return imported_9(imported_38, {
    onClose: arg_2,
    showHeader: false,
    children: imported_9("div", {
      className: local_b305877c.content,
      children: [
        imported_9("h2", {
          className: local_b305877c.title,
          children: "Включить автопродление?",
        }),
        imported_9("p", {
          className: local_b305877c.subtitle,
          children:
            "Подписка будет автоматически продлеваться каждый месяц. Средства будут списываться с привязанной карты.",
        }),
        imported_9("p", {
          className: local_b305877c.disclaimer,
          children: [
            "Нажимая «Включить», вы соглашаетесь с",
            "./chunk-3f1296ee71cd.js",
            imported_9("a", {
              href: "/subscription-terms",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "условиями подписки",
            }),
            ",",
            "./chunk-3f1296ee71cd.js",
            imported_9("a", {
              href: "/privacy",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "политикой конфиденциальности",
            }),
            " и",
            "./chunk-3f1296ee71cd.js",
            imported_9("a", {
              href: "/terms",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "условиями использования",
            }),
            ".",
          ],
        }),
        imported_9("div", {
          className: local_b305877c.actions,
          children: [
            imported_9(imported_36, {
              variant: "secondary",
              onClick: (arg) => {
                arg.stopPropagation();
                arg_2();
              },
              children: "Отмена",
            }),
            imported_9(imported_36, {
              variant: "primary",
              onClick: (arg) => {
                arg.stopPropagation();
                local_3();
              },
              disabled: local,
              children: "Включить",
            }),
          ],
        }),
      ],
    }),
  });
}
function fn_2c1b28aa({ text: arg }) {
  return imported_9(imported_57, {
    text: arg,
    multiline: true,
    children: imported_9("span", {
      className: imported_6.infoBtn,
      children: imported_9(local_8b33296c, {
        size: 14,
      }),
    }),
  });
}
const local_ae1f867d = "new";
function fn_046f7b47(arg) {
  if (arg.type === "bank_card") {
    return `${arg.cardBrand || "Карта"} •••• ${arg.cardLast4 || ""}`.trim();
  }
  if (arg.type === "sbp") {
    return "СБП";
  }
  return arg.type;
}
export function fn_aafae55e({
  isOpen: arg,
  onClose: arg_2,
  preferCurrentPayment: arg_3,
}) {
  const local = imported_30();
  const local_2 = imported_17((arg) => arg.status);
  const [local_3, local_4] = imported_11(false);
  const [local_5, local_6] = imported_11(false);
  const [local_7, useSettingsStore] = imported_11(0);
  const local_8 = `${arg}:${local_2}:${local?.id}:${local?.subscription?.isActive}`;
  const local_9 = imported_12(local_8);
  local_9.current = local_8;
  const local_10 = imported_12(true);
  const local_11 = imported_12(0);
  const local_12 = () => {
    const local = imported_32.captureRequest();
    const local_2 = local_11.current;
    return () =>
      local_10.current &&
      local_9.current === local_8 &&
      local() &&
      local_11.current === local_2 &&
      imported_17.getState().status === "authenticated" &&
      imported_17.getState().profile?.id === local?.id;
  };
  const local_13 = () => {
    local_11.current++;
    local_9.current = "";
    arg_2();
  };
  imported_13(() => {
    local_10.current = true;
    return () => {
      local_10.current = false;
    };
  }, []);
  const [local_14, local_15] = imported_11([]);
  const [local_16, local_17] = imported_11(local_ae1f867d);
  const [local_18, local_19] = imported_11(null);
  imported_13(() => {
    local_11.current++;
    local_15([]);
    local_17(local_ae1f867d);
    local_19(null);
    local_4(false);
    local_6(false);
    if (!arg || local_2 !== "authenticated" || !local?.id) {
      return;
    }
    let local = true;
    const local_2 = local_12();
    const local_3 = () => local && local_2();
    subscriptionApi
      .getStatus()
      .then((arg) => {
        if (local_3()) {
          local_19({
            active: arg.active,
            profileActive: local?.subscription?.isActive,
            expiresAt: arg.expiresAt,
          });
          local_4(true);
          if (arg.recurringEnabled) {
            subscriptionApi
              .getMethods()
              .then((arg) => {
                if (!local_3()) {
                  return;
                }
                local_15(arg);
                const GiftSubscriptionModal =
                  arg.find((arg) => arg.isDefault) || arg[0];
                local_17(
                  GiftSubscriptionModal
                    ? GiftSubscriptionModal.id
                    : local_ae1f867d,
                );
              })
              .catch(() => {
                if (local_3()) {
                  local_15([]);
                }
              });
          }
        }
      })
      .catch(() => {
        if (local_3()) {
          local_6(true);
        }
      });
    return () => {
      local = false;
    };
  }, [arg, local_2, local?.id, local?.subscription?.isActive, local_7]);
  const local_20 =
    (local_18?.profileActive === local?.subscription?.isActive
      ? local_18?.active
      : null) ??
    local?.subscription?.isActive ??
    false;
  const local_21 = imported_4({
    preferCurrentPayment: arg_3,
    open: arg,
    eligible: local_3 && !local_20 && local_2 === "authenticated",
    ownerId: local?.id ?? null,
    kind: "self",
    recipientId: null,
    recipientName: null,
    scopeKey: local_8,
    methodId: local_16 !== local_ae1f867d ? local_16 : undefined,
    captureCurrent: local_12,
    onClose: local_13,
    onSucceeded: () => {
      imported_31.success("Подписка оформлена!");
      local_13();
      imported_17
        .getState()
        .fetchProfile()
        .catch(() => {});
    },
  });
  const local_22 = imported_5(arg, "ИТД НУКСТА");
  if (arg) {
    return imported_29(
      imported_9(imported_38, {
        onClose: local_21.dismiss,
        showHeader: false,
        frameless: true,
        className: imported_6.modal,
        children: [
          imported_9(imported_51, {}),
          imported_9("div", {
            className: imported_6.sub,
            ref: local_22,
            "data-purchase-scroll": true,
            children: [
              imported_9("div", {
                className: imported_6.top,
                children: [
                  imported_9("div", {
                    className: imported_6.title,
                    children: "ИТД НУКСТА",
                  }),
                  imported_9("div", {
                    className: `${imported_6.section} ${imported_6.profileSection}`,
                    children: [
                      imported_9("div", {
                        className: imported_6.label,
                        children: "Ваш профиль с ИТД НУКСТА",
                      }),
                      imported_9("div", {
                        className: imported_6.row,
                        children: [
                          imported_9(imported_56, {
                            src: local?.avatar || null,
                            baseAvatar: local?.baseAvatar,
                            size: "sm",
                          }),
                          imported_9("div", {
                            children: [
                              imported_9("div", {
                                className: imported_6.name,
                                children: [
                                  imported_9("span", {
                                    className: imported_6.nameGradient,
                                    children: local?.displayName,
                                  }),
                                  imported_9("img", {
                                    src: "https://cdn.xn--d1ah4a.com/public/pins/nuksta.gif",
                                    alt: "НУКСТА",
                                    width: 24,
                                    height: 24,
                                    className: imported_6.namePinBadge,
                                  }),
                                ],
                              }),
                              imported_9("div", {
                                className: imported_6.dim,
                                children: "только что",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              imported_9("img", {
                src: "../assets/purchase-20261118.webp",
                alt: "",
                width: 960,
                height: 683,
                decoding: "async",
                className: imported_6.promoImage,
              }),
              imported_9("div", {
                className: imported_6.bottom,
                children: [
                  imported_9("div", {
                    className: imported_6.section,
                    children: [
                      imported_9("div", {
                        className: imported_6.labelRow,
                        children: [
                          imported_9("span", {
                            className: imported_6.label,
                            children: "Прикольные украшалки",
                          }),
                          imported_9(fn_2c1b28aa, {
                            text: "итд — полностью независимый проект, который мы делаем сами, без инвесторов и крупных компаний. подписка НУКСТА — это способ поддержать нас, если вам хочется. это совсем не обязательно, мы рады каждому и так! ❤️",
                          }),
                        ],
                      }),
                      imported_9("div", {
                        className: imported_6.features,
                        children: [
                          imported_9("div", {
                            className: imported_6.row,
                            children: [
                              imported_9("span", {
                                className: imported_6.icon,
                                children: imported_9("div", {
                                  className: imported_6.iconGradient,
                                }),
                              }),
                              imported_9("div", {
                                children: imported_9("div", {
                                  className: `${imported_6.featureTitle} ${imported_6.gradientText}`,
                                  children: "Уникальный цвет ника",
                                }),
                              }),
                            ],
                          }),
                          imported_9("div", {
                            className: imported_6.row,
                            children: [
                              imported_9("span", {
                                className: imported_6.icon,
                                children: imported_9("img", {
                                  src: "https://cdn.xn--d1ah4a.com/public/pins/nuksta.gif",
                                  alt: "Пин",
                                  width: 20,
                                  height: 20,
                                }),
                              }),
                              imported_9("div", {
                                children: imported_9("div", {
                                  className: imported_6.featureTitle,
                                  children: "Пин поддерживателя",
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  imported_9("div", {
                    className: imported_6.section,
                    children: [
                      imported_9("div", {
                        className: imported_6.labelRow,
                        children: [
                          imported_9("span", {
                            className: imported_6.label,
                            children: "Сможете с нами тестить новые штуки",
                          }),
                          imported_9(fn_2c1b28aa, {
                            text: "мы постоянно добавляем в итд новые штуки и обычно тестим их внутри команды перед релизом. с подпиской НУКСТА вы сможете попробовать их первыми вместе с нами! а когда всё протестим — фишки станут доступны всем пользователям итд",
                          }),
                        ],
                      }),
                      imported_9("div", {
                        className: imported_6.features,
                        children: [
                          imported_9("div", {
                            className: imported_6.row,
                            children: [
                              imported_9("span", {
                                className: imported_6.icon,
                                children: imported_9(local_4c6f99c7, {
                                  size: 20,
                                }),
                              }),
                              imported_9("div", {
                                className: imported_6.featureContent,
                                children: imported_9("div", {
                                  className: imported_6.featureTitle,
                                  children: "Загрузка видео",
                                }),
                              }),
                            ],
                          }),
                          imported_9("div", {
                            className: imported_6.row,
                            children: [
                              imported_9("span", {
                                className: imported_6.icon,
                                children: imported_9(imported_46, {
                                  size: 20,
                                }),
                              }),
                              imported_9("div", {
                                className: imported_6.featureContent,
                                children: imported_9("div", {
                                  className: imported_6.featureTitle,
                                  children: "Сообщения",
                                }),
                              }),
                            ],
                          }),
                          imported_9("div", {
                            className: imported_6.row,
                            children: [
                              imported_9("span", {
                                className: imported_6.icon,
                                children: imported_9(local_645d4878, {
                                  size: 20,
                                }),
                              }),
                              imported_9("div", {
                                className: imported_6.featureContent,
                                children: imported_9("div", {
                                  className: imported_6.featureTitle,
                                  children: [
                                    "Музыка ",
                                    imported_9("span", {
                                      className: imported_6.soon,
                                      children: "soon",
                                    }),
                                  ],
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  imported_9("div", {
                    className: imported_6.footer,
                    children: [
                      imported_9(imported_7, {
                        ...local_21.panel,
                        onRetryRead: () => {
                          if (local_5) {
                            useSettingsStore((arg) => arg + 1);
                          } else {
                            local_21.panel.onRetryRead();
                          }
                        },
                        step: local_20 ? "active" : local_21.panel.step,
                        actualExpiryLabel:
                          local_20 && local_18?.expiresAt
                            ? new Date(local_18.expiresAt).toLocaleDateString(
                                "ru-RU",
                              )
                            : local_21.panel.actualExpiryLabel,
                        error: local_5
                          ? "Не удалось загрузить условия подписки. Откройте окно ещё раз"
                          : local_21.panel.error,
                        methodSelector:
                          local_14.length > 0
                            ? imported_9("label", {
                                className: imported_6.methodSelectRow,
                                children: [
                                  imported_9("span", {
                                    className: imported_6.methodSelectLabel,
                                    children: "Способ оплаты",
                                  }),
                                  imported_9("select", {
                                    className: imported_6.methodSelect,
                                    value: local_16,
                                    disabled: !local_21.panel.canEditTerms,
                                    onChange: (arg) =>
                                      local_17(arg.currentTarget.value),
                                    children: [
                                      local_14.map((arg) =>
                                        imported_9(
                                          "option",
                                          {
                                            value: arg.id,
                                            children: fn_046f7b47(arg),
                                          },
                                          arg.id,
                                        ),
                                      ),
                                      imported_9("option", {
                                        value: local_ae1f867d,
                                        children: "Новый способ оплаты",
                                      }),
                                    ],
                                  }),
                                ],
                              })
                            : undefined,
                      }),
                      imported_9("button", {
                        type: "button",
                        className: imported_6.closeBtn,
                        onClick: local_21.dismiss,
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
const local_2fcdda14 = {
  yoo_money: "ЮMoney",
  sberbank: "SberPay",
  tinkoff_bank: "T-Pay",
  sbp: "СБП",
  mobile_balance: "Баланс телефона",
  sber_loan: "Кредит от СберБанка",
  sber_bnpl: "Плати частями",
  cash: "Наличные",
};
const local_24f9d3be = {
  bank_card: "Банковская карта",
  yoo_money: "Электронный кошелёк",
  sberbank: "SberPay",
  tinkoff_bank: "T-Pay",
  sbp: "Система быстрых платежей",
  mobile_balance: "Оплата с телефона",
  sber_loan: "Покупки в кредит",
  sber_bnpl: "Рассрочка",
  cash: "Наличные",
};
function fn_24fd5f51(arg) {
  if (arg.type === "bank_card") {
    return `${arg.cardBrand || "Карта"} •••• ${arg.cardLast4 || ""}`.trim();
  }
  return local_2fcdda14[arg.type] || arg.type;
}
function fn_486ae540(arg) {
  return local_24f9d3be[arg.type] || "";
}
const local_f06debfc_3 = 5;
function fn_fe48801b() {
  const local = imported_17((arg) => arg.profile);
  const [local_2, local_3] = imported_11(false);
  const [local_4, local_5] = imported_11(false);
  const [local_6, local_7] = imported_11(false);
  const [local_8, local_9] = imported_11([]);
  const [local_10, useSettingsStore] = imported_11(true);
  const [local_11, local_12] = imported_11(false);
  const [local_13, local_14] = imported_11(false);
  const [local_15, local_16] = imported_11(null);
  const [local_17, local_18] = imported_11(false);
  imported_13(() => {
    subscriptionApi
      .getStatus()
      .then((arg) => local_18(!!arg.recurringEnabled))
      .catch(() => local_18(false));
  }, []);
  imported_13(() => {
    let local = false;
    const local_2 = local?.id;
    const local_3 = () => {
      useSettingsStore(true);
      subscriptionApi
        .getMethods()
        .then((arg) => {
          if (!local && imported_17.getState().profile?.id === local_2) {
            local_9(arg);
          }
        })
        .catch(() => {
          if (!local) {
            local_9([]);
          }
        })
        .finally(() => {
          if (!local) {
            useSettingsStore(false);
          }
        });
    };
    if (local_17) {
      local_3();
      window.addEventListener("focus", local_3);
    }
    return () => {
      local = true;
      window.removeEventListener("focus", local_3);
    };
  }, [local_17, local?.id]);
  const local_19 = () => {
    subscriptionApi
      .getMethods()
      .then(local_9)
      .catch(() => {});
  };
  const local_20 = async (arg) => {
    try {
      await subscriptionApi.setDefaultMethod(arg);
      local_9((arg) =>
        arg.map((arg) => ({
          ...arg,
          isDefault: arg.id === arg,
        })),
      );
    } catch {
      imported_31.error("Не удалось изменить основной способ оплаты");
    }
  };
  const local_21 = async (arg) => {
    try {
      const local = await subscriptionApi.deleteMethod(arg.id);
      local_9((arg) => arg.filter((arg) => arg.id !== arg.id));
      if (local.autoRenewalDisabled && local?.subscription) {
        imported_17.getState().setProfile({
          ...local,
          subscription: {
            ...local.subscription,
            autoRenewal: false,
          },
        });
      }
      local_19();
    } catch {
      imported_31.error("Не удалось отвязать карту");
    }
  };
  const local_22 = async (arg) => {
    if (local_11) {
      return;
    }
    local_12(true);
    local_14(false);
    const local = window.open("about:blank", "_blank");
    try {
      const local = await subscriptionApi.bindCard(arg);
      const local_2 = local.error;
      if (local_2 || !local.confirmationUrl) {
        local?.close();
        imported_31.error(local_2 || "Привязка карт временно недоступна");
        return;
      }
      if (local) {
        local.location.href = local.confirmationUrl;
      } else {
        window.location.href = local.confirmationUrl;
      }
    } catch (error) {
      local?.close();
      imported_31.error(
        error instanceof Error && error.message
          ? error.message
          : "Привязка карт временно недоступна",
      );
    } finally {
      local_12(false);
    }
  };
  const local_23 = [...local_8].sort((arg, arg_2) => {
    if (arg.isDefault !== arg_2.isDefault) {
      if (arg.isDefault) {
        return -1;
      }
      return 1;
    }
    return (arg_2.createdAt || "").localeCompare(arg.createdAt || "");
  });
  const local_24 =
    local_17 && !local_10 && local_8.some((arg) => arg.canAutoRenew === true);
  return imported_9(imported_14, {
    children: [
      imported_9("h2", {
        className: local_98798dac.contentTitle,
        children: "Оплата",
      }),
      imported_9("div", {
        className: local_98798dac.section,
        children: [
          local?.subscription?.isActive
            ? imported_9("div", {
                className: local_98798dac.settingItem,
                children: [
                  imported_9("div", {
                    className: local_98798dac.settingInfo,
                    children: imported_9("div", {
                      className: local_98798dac.settingText,
                      children: [
                        imported_9("span", {
                          className: local_98798dac.settingTitle,
                          children: "Подписка ИТД НУКСТА",
                        }),
                        imported_9("span", {
                          className: local_98798dac.settingDescription,
                          children: local.subscription.expiresAt
                            ? (() => {
                                const local = new Date(
                                  local.subscription.expiresAt,
                                );
                                const local_2 = new Date();
                                const local_3 = Math.max(
                                  0,
                                  Math.ceil(
                                    (local.getTime() - local_2.getTime()) /
                                      (1000 * 60 * 60 * 24),
                                  ),
                                );
                                return `до ${local.toLocaleDateString("ru-RU", {
                                  day: "numeric",
                                  month: "long",
                                  year: "numeric",
                                })} (${local_3} ${local_3 === 1 ? "день" : local_3 < 5 ? "дня" : "дней"})`;
                              })()
                            : "Активна",
                        }),
                        !local.subscription.autoRenewal &&
                          !local_10 &&
                          !local_24 &&
                          imported_9("span", {
                            className: local_98798dac.settingDescription,
                            children:
                              "Для автопродления сначала добавьте способ оплаты",
                          }),
                      ],
                    }),
                  }),
                  local.subscription.autoRenewal
                    ? imported_9("button", {
                        type: "button",
                        className: local_98798dac.subscriptionCancel,
                        onClick: () => local_3(true),
                        children: "Отключить автопродление",
                      })
                    : imported_9("button", {
                        type: "button",
                        className: local_98798dac.subscriptionRenew,
                        disabled: !local_24,
                        title: local_24
                          ? undefined
                          : "Сначала добавьте и подтвердите способ оплаты",
                        onClick: () => {
                          if (local_24) {
                            local_5(true);
                          }
                        },
                        children: "Включить автопродление",
                      }),
                ],
              })
            : imported_9("div", {
                className: local_98798dac.settingItem,
                children: [
                  imported_9("div", {
                    className: local_98798dac.settingInfo,
                    children: imported_9("div", {
                      className: local_98798dac.settingText,
                      children: [
                        imported_9("span", {
                          className: local_98798dac.settingTitle,
                          children: "Подписка ИТД НУКСТА",
                        }),
                        imported_9("span", {
                          className: local_98798dac.settingDescription,
                          children: "Не оформлена",
                        }),
                      ],
                    }),
                  }),
                  imported_9("button", {
                    type: "button",
                    className: local_98798dac.subscriptionRenew,
                    onClick: () => local_7(true),
                    children: "Оформить",
                  }),
                ],
              }),
          local_17 &&
            imported_9("div", {
              className: `${local_98798dac.settingItem} ${local_98798dac.column}`,
              children: [
                imported_9("div", {
                  className: local_98798dac.settingInfo,
                  children: imported_9("div", {
                    className: local_98798dac.settingText,
                    children: [
                      imported_9("span", {
                        className: local_98798dac.settingTitle,
                        children: "Способы оплаты",
                      }),
                      imported_9("span", {
                        className: local_98798dac.settingDescription,
                        children:
                          "Сохранённые способы для автопродления подписки. Отвязать можно в любой момент",
                      }),
                    ],
                  }),
                }),
                imported_9("div", {
                  className: local_98798dac.paymentMethodsList,
                  children: local_10
                    ? imported_9(imported_37, {})
                    : imported_9(imported_14, {
                        children: [
                          local_23.map((arg) => {
                            const local =
                              arg.type === "bank_card"
                                ? local_0ead779e
                                : local_2db7ffcd;
                            return imported_9(
                              "div",
                              {
                                className: local_98798dac.paymentMethodRow,
                                children: [
                                  imported_9("div", {
                                    className: local_98798dac.paymentMethodIcon,
                                    children: imported_9(local, {
                                      size: 18,
                                    }),
                                  }),
                                  imported_9("div", {
                                    className: local_98798dac.paymentMethodInfo,
                                    children: [
                                      imported_9("span", {
                                        className:
                                          local_98798dac.paymentMethodTitle,
                                        children: [
                                          fn_24fd5f51(arg),
                                          arg.isDefault &&
                                            local_8.length > 1 &&
                                            imported_9("span", {
                                              className:
                                                local_98798dac.paymentMethodBadge,
                                              children: "основной",
                                            }),
                                        ],
                                      }),
                                      imported_9("span", {
                                        className:
                                          local_98798dac.paymentMethodSubtitle,
                                        children: fn_486ae540(arg),
                                      }),
                                    ],
                                  }),
                                  imported_9("div", {
                                    className:
                                      local_98798dac.paymentMethodActions,
                                    children: [
                                      !arg.isDefault &&
                                        imported_9("button", {
                                          type: "button",
                                          className:
                                            local_98798dac.paymentMethodBtn,
                                          onClick: () => local_20(arg.id),
                                          children: "Сделать основным",
                                        }),
                                      imported_9("button", {
                                        type: "button",
                                        className:
                                          local_98798dac.paymentMethodBtnDanger,
                                        onClick: () => local_16(arg),
                                        children: "Отвязать",
                                      }),
                                    ],
                                  }),
                                ],
                              },
                              arg.id,
                            );
                          }),
                          local_8.length === 0 &&
                            imported_9("div", {
                              className: local_98798dac.paymentMethodsEmpty,
                              children: [
                                imported_9(local_0ead779e, {
                                  size: 18,
                                }),
                                imported_9("span", {
                                  children: "Нет привязанных методов оплаты",
                                }),
                              ],
                            }),
                          local_8.length < local_f06debfc_3
                            ? local_13
                              ? imported_9(imported_14, {
                                  children: [
                                    imported_9("button", {
                                      type: "button",
                                      className:
                                        local_98798dac.paymentMethodAdd,
                                      onClick: () => local_22("bank_card"),
                                      disabled: local_11,
                                      children: [
                                        imported_9("span", {
                                          className:
                                            local_98798dac.paymentMethodIcon,
                                          children: imported_9(local_0ead779e, {
                                            size: 16,
                                          }),
                                        }),
                                        "Банковская карта",
                                      ],
                                    }),
                                    imported_9("button", {
                                      type: "button",
                                      className:
                                        local_98798dac.paymentMethodAdd,
                                      onClick: () => local_22("sbp"),
                                      disabled: local_11,
                                      children: [
                                        imported_9("span", {
                                          className:
                                            local_98798dac.paymentMethodIcon,
                                          children: imported_9(local_2db7ffcd, {
                                            size: 16,
                                          }),
                                        }),
                                        "СБП",
                                      ],
                                    }),
                                  ],
                                })
                              : imported_9("button", {
                                  type: "button",
                                  className: local_98798dac.paymentMethodAdd,
                                  onClick: () => local_14(true),
                                  disabled: local_11,
                                  children: [
                                    imported_9("span", {
                                      className:
                                        local_98798dac.paymentMethodIcon,
                                      children: imported_9(imported_48, {
                                        size: 16,
                                      }),
                                    }),
                                    "Добавить способ оплаты",
                                  ],
                                })
                            : imported_9("div", {
                                className: local_98798dac.paymentMethodsEmpty,
                                children: imported_9("span", {
                                  children: [
                                    "Достигнут лимит способов оплаты (",
                                    local_f06debfc_3,
                                    ")",
                                  ],
                                }),
                              }),
                        ],
                      }),
                }),
              ],
            }),
        ],
      }),
      local_2 &&
        local?.subscription?.expiresAt &&
        imported_9(fn_bc6396a2, {
          expiresAt: local.subscription.expiresAt,
          onConfirm: async () => {
            const local = await subscriptionApi.setAutoRenewal(false);
            imported_17.getState().setProfile({
              ...local,
              subscription: {
                ...local.subscription,
                autoRenewal: local.autoRenewal,
              },
            });
          },
          onClose: () => local_3(false),
        }),
      local_4 &&
        imported_9(fn_d8f1af49, {
          onConfirm: async () => {
            const local = await subscriptionApi.getMethods();
            local_9(local);
            if (!local.some((arg) => arg.canAutoRenew === true)) {
              local_5(false);
              imported_31.error("Сначала добавьте и подтвердите способ оплаты");
              return;
            }
            const local_2 = await subscriptionApi.setAutoRenewal(true);
            imported_17.getState().setProfile({
              ...local,
              subscription: {
                ...local.subscription,
                autoRenewal: local_2.autoRenewal,
                ...(local_2.expiresAt
                  ? {
                      expiresAt: local_2.expiresAt,
                    }
                  : {}),
              },
            });
          },
          onClose: () => local_5(false),
        }),
      local_15 &&
        imported_9(fn_a0e3d540, {
          title: "Отвязать способ оплаты?",
          message: `${fn_24fd5f51(local_15)} будет отвязан. Это действие нельзя отменить.`,
          confirmText: "Отвязать",
          danger: true,
          onConfirm: () => local_21(local_15),
          onClose: () => local_16(null),
        }),
      imported_9(fn_aafae55e, {
        isOpen: local_6,
        onClose: () => {
          local_7(false);
          subscriptionApi
            .getMethods()
            .then(local_9)
            .catch(() => {});
        },
      }),
    ],
  });
}
const local_c0ef550d = "yr26_j6zXmcG3";
const local_f1f0efbc = "yr26_ltbOnHR-";
const local_b3e80023 = "yr26_c-IWemVU";
const local_6283e79e = "yr26_EjGhBHNK";
const local_70cf4100 = "yr26_oPIi-Z3O";
const local_cb22f08a = "yr26_OIc9F7bP";
const local_863579ed = "yr26_qxhs2fsg";
const local_28704e24 = {
  selectWrapper: local_c0ef550d,
  select: local_f1f0efbc,
  open: local_b3e80023,
  selectedValue: local_6283e79e,
  dropdown: local_70cf4100,
  option: local_cb22f08a,
  selected: local_863579ed,
};
function fn_ad40a75b({
  value: arg,
  options: arg_2,
  onChange: arg_3,
  disabled: arg_4,
}) {
  const [local, local_2] = imported_11(false);
  const local_3 = imported_12(null);
  const local_4 = arg_2.find((arg) => arg.value === arg);
  imported_13(() => {
    const local = (useSettingsStore) => {
      if (
        local_3.current &&
        !local_3.current.contains(useSettingsStore.target)
      ) {
        local_2(false);
      }
    };
    if (local) {
      document.addEventListener("mousedown", local);
    }
    return () => {
      document.removeEventListener("mousedown", local);
    };
  }, [local]);
  const local_5 = (arg) => {
    arg_3(arg);
    local_2(false);
  };
  return imported_9("div", {
    ref: local_3,
    className: local_28704e24.selectWrapper,
    children: [
      imported_9("button", {
        type: "button",
        className: `${local_28704e24.select} ${local ? local_28704e24.open : ""}`,
        onClick: (arg) => {
          arg.stopPropagation();
          if (!arg_4) {
            local_2(!local);
          }
        },
        disabled: arg_4,
        children: [
          imported_9("span", {
            className: local_28704e24.selectedValue,
            children: local_4?.label,
          }),
          imported_9(local_6b96bea9, {
            size: 16,
          }),
        ],
      }),
      local &&
        imported_9("div", {
          className: local_28704e24.dropdown,
          children: arg_2.map((arg) =>
            imported_9(
              "button",
              {
                type: "button",
                className: `${local_28704e24.option} ${arg.value === arg ? local_28704e24.selected : ""}`,
                onClick: () => local_5(arg.value),
                children: arg.label,
              },
              arg.value,
            ),
          ),
        }),
    ],
  });
}
const local_341987ca = [
  {
    value: "everyone",
    label: "Все",
  },
  {
    value: "followers",
    label: "Подписчики",
  },
  {
    value: "mutual",
    label: "Взаимные подписчики",
  },
  {
    value: "nobody",
    label: "Никто",
  },
];
const local_6c3e9196 = [
  ...local_341987ca.slice(0, 2),
  {
    value: "following",
    label: "Те, на кого я подписан",
  },
  ...local_341987ca.slice(2),
];
const local_bfddd7ce = [
  {
    value: "light",
    label: "Светлая",
  },
  {
    value: "dark",
    label: "Тёмная",
  },
  {
    value: "system",
    label: "Системная",
  },
];
function fn_92ca2ba3() {
  const { theme: local, setTheme: local_2 } = local_703810da();
  return imported_9(imported_14, {
    children: [
      imported_9("h2", {
        className: local_98798dac.contentTitle,
        children: "Оформление",
      }),
      imported_9("div", {
        className: local_98798dac.section,
        children: imported_9("div", {
          className: local_98798dac.settingItem,
          children: [
            imported_9("div", {
              className: local_98798dac.settingInfo,
              children: imported_9("div", {
                className: local_98798dac.settingText,
                children: [
                  imported_9("span", {
                    className: local_98798dac.settingTitle,
                    children: "Тема",
                  }),
                  imported_9("span", {
                    className: local_98798dac.settingDescription,
                    children: "Выберите цветовую схему приложения",
                  }),
                ],
              }),
            }),
            imported_9(fn_ad40a75b, {
              value: local,
              options: local_bfddd7ce,
              onChange: (arg) => local_2(arg),
            }),
          ],
        }),
      }),
    ],
  });
}
async function fn_2c3bc593(arg, arg_2, arg_3, arg_4 = false, arg_5 = "direct") {
  const local = await fetch(`/api/v1/auth${arg_2}`, {
    method: arg,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-Requested-With": "XMLHttpRequest",
      "X-ITD-Phone-Reverse": "1",
      "X-ITD-Flow-Expiry": "1",
      ...(arg_5 === "reverse"
        ? {
            "X-ITD-Phone-Method": "reverse",
          }
        : arg_2 === "/phone/change"
          ? {
              "X-ITD-Phone-Message": "1",
            }
          : {}),
      ...imported_33(),
    },
    ...(arg_3
      ? {
          body: JSON.stringify(arg_3),
        }
      : {}),
    signal: AbortSignal.timeout(20000),
  });
  const local_2 = await local.json().catch(() => null);
  if (local.ok) {
    return local_2;
  }
  const local_3 = local_2?.error || local_2;
  if (
    local.status === 401 &&
    !arg_4 &&
    (!local_3?.code || local_3.code === "UNAUTHORIZED") &&
    (await imported_34())
  ) {
    return fn_2c3bc593(arg, arg_2, arg_3, true, arg_5);
  }
  const local_4 = Math.max(
    Number(local_3?.retryIn) || 0,
    Number(local_3?.retryAfter) || 0,
    Number(local.headers.get("Retry-After")) || 0,
  );
  throw new clazz_5118d3c8(
    local_3?.code || (local.status === 401 ? "UNAUTHORIZED" : "REQUEST_FAILED"),
    local.status === 429 ? Math.max(local_4, 30) : local_4,
    fn_8b3a31ee(local),
  );
}
function fn_d032fbfc(arg) {
  if (typeof arg.flowToken !== "string" || arg.flowToken.length !== 32) {
    throw new Error("Invalid verification flow");
  }
  return arg.flowToken;
}
const local_edd4736c = {
  methods: () => fn_2c3bc593("GET", "/methods"),
  setPassword: (arg) =>
    fn_2c3bc593("POST", "/set-password", {
      password: arg,
    }),
  attachEmail: async (arg) =>
    fn_d032fbfc(
      await fn_2c3bc593("POST", "/email/attach", {
        email: arg,
      }),
    ),
  verifyEmail: (arg, arg_2, arg_3) =>
    fn_2c3bc593("POST", "/verify-otp", {
      email: arg,
      otp: arg_2,
      flowToken: arg_3,
    }),
  resendEmail: (arg, arg_2) =>
    fn_2c3bc593("POST", "/email/resend-otp", {
      email: arg,
      flowToken: arg_2,
    }),
  changePhone: async (arg, arg_2, arg_3 = "direct") => {
    const local = await fn_2c3bc593(
      "POST",
      "/phone/change",
      {
        phone: arg,
        captcha: arg_2,
      },
      false,
      arg_3,
    );
    return {
      ...fn_a75a6d35(local),
      flowToken: fn_d032fbfc(local),
    };
  },
  resendPhone: async (arg, arg_2) =>
    fn_a75a6d35(
      await fn_2c3bc593("POST", "/resend-otp", {
        phone: arg,
        flowToken: arg_2,
      }),
    ),
  changeEmail: async (arg) =>
    fn_d032fbfc(
      await fn_2c3bc593("POST", "/email/change", {
        email: arg,
      }),
    ),
  verifyChange: async (arg, arg_2, arg_3) => {
    const local = await fn_2c3bc593("POST", "/verify-otp", {
      ...arg,
      otp: arg_2,
      flowToken: arg_3,
    });
    if (
      local.mode !== "change" ||
      typeof local.changeToken !== "string" ||
      !Array.isArray(local.proofs)
    ) {
      throw new Error("Unexpected change response");
    }
    return {
      changeToken: local.changeToken,
      proofs: local.proofs,
      waitDays: Number(local.waitDays) || 7,
    };
  },
  requestProof: async (arg, arg_2) => {
    const local = await fn_2c3bc593("POST", "/change/proof", {
      changeToken: arg,
      method: arg_2,
    });
    return {
      sentTo: local.sentTo,
      delivery: local.delivery
        ? fn_a75a6d35({
            delivery: local.delivery,
            retryIn: 0,
          })
        : null,
    };
  },
  confirm: (arg, arg_2) =>
    fn_2c3bc593("POST", "/change/confirm", {
      changeToken: arg,
      ...arg_2,
    }),
  wait: (arg) =>
    fn_2c3bc593("POST", "/change/wait", {
      changeToken: arg,
    }),
  pending: async () => (await fn_2c3bc593("GET", "/change/pending")).requests,
  cancelPending: (arg) =>
    fn_2c3bc593("DELETE", `/change/pending/${encodeURIComponent(arg)}`),
};
const local_45600a9b = (arg) => {
  if (arg instanceof clazz_5118d3c8) {
    return arg.code;
  }
  return "";
};
function fn_f369556a(arg, arg_2, arg_3 = false) {
  const local = arg_2 === "phone";
  return (
    {
      SAME_PHONE: "Это ваш текущий номер.",
      SAME_EMAIL: "Это ваша текущая почта.",
      EMAIL_TAKEN: "Эта почта уже используется другим аккаунтом.",
      IDENTIFIER_TAKEN: local
        ? "Этот номер уже привязан к другому аккаунту."
        : "Эта почта уже используется другим аккаунтом.",
      CHANGE_PENDING:
        "Смена уже ждёт подтверждения. Отмените её в разделе «Безопасность», чтобы начать новую.",
      CHANGE_COOLDOWN: "Новую смену можно начать через сутки после отмены.",
      METHOD_CHANGED: local
        ? "Номер уже изменился. Откройте настройки заново."
        : "Почта уже изменилась. Откройте настройки заново.",
      INVALID_CHANGE_TOKEN:
        "Время на подтверждение вышло. Начните смену заново.",
      NOT_ATTACHED: local
        ? "Сначала привяжите номер."
        : "Сначала привяжите почту.",
      PROOF_NOT_AVAILABLE: "Этот способ сейчас недоступен.",
      NO_PROOF_REQUESTED: "Сначала запросите код.",
      NOT_FOUND: "Заявка уже не действует.",
      SESSION_TOO_NEW:
        "Отменить заявку можно с устройства, на котором вход выполнен раньше, чем её подали.",
      ...(arg_2 === "email"
        ? {
            ALREADY_ATTACHED: "К аккаунту уже привязана почта.",
          }
        : {}),
      ...(arg_2
        ? {
            INVALID_PASSWORD: "Неверный пароль.",
            DELIVERY_FAILED: "Не удалось отправить код. Попробуйте ещё раз.",
          }
        : {}),
      ...(arg_3
        ? {
            OTP_INVALID: "Неверный код. Проверьте письмо и попробуйте ещё раз.",
            DELIVERY_FAILED: "Не удалось отправить письмо. Попробуйте ещё раз.",
          }
        : {}),
    }[local_45600a9b(arg)] ||
    local_39740d38(arg) ||
    fn_6c661c13(arg)
  );
}
function fn_20f2ed02() {
  const [local, local_2] = imported_11(0);
  const [local_3, local_4] = imported_11(() => Date.now());
  imported_13(() => {
    if (local <= Date.now()) {
      return;
    }
    const local = setInterval(() => {
      const local = Date.now();
      local_4(local);
      if (local >= local) {
        clearInterval(local);
      }
    }, 1000);
    return () => clearInterval(local);
  }, [local]);
  return [
    Math.max(0, Math.ceil((local - local_3) / 1000)),
    (arg) => {
      const local = Date.now();
      local_4(local);
      local_2(local + arg * 1000);
    },
  ];
}
function fn_47c8dfb0(arg, arg_2) {
  const [local, local_2] = imported_11(false);
  const [local_3, local_4] = imported_11("");
  const local_5 = imported_12(false);
  return {
    busy: local,
    error: local_3,
    setError: local_4,
    run: async (arg, arg_2) => {
      if (!local_5.current) {
        local_5.current = true;
        local_2(true);
        local_4("");
        try {
          await arg();
        } catch (useSettingsStore) {
          local_4(arg(useSettingsStore));
          useSettingsStore instanceof clazz_5118d3c8 &&
            useSettingsStore.retryIn &&
            arg_2?.(useSettingsStore.retryIn);
          arg_2?.(useSettingsStore);
        } finally {
          local_5.current = false;
          local_2(false);
        }
      }
    },
  };
}
const local_482c1796 = (arg) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(arg);
const local_eaf27045 = (arg) => {
  if (arg.channel === "message") {
    return "Подтвердите номер";
  }
  if (arg.channel === "sms") {
    return "Отправили SMS";
  }
  if (arg.channel === "push") {
    return "Отправили уведомление";
  }
  return "Сейчас позвоним";
};
const local_054659a4 = (arg) => {
  if (arg.channel === "message") {
    return "Введите код из мессенджера";
  }
  if (arg.channel === "sms") {
    return "Введите код из сообщения.";
  }
  if (arg.channel === "voice_call") {
    return `Возьмите трубку — робот продиктует код из ${arg.codeLength} цифр.`;
  }
  if (arg.channel === "push") {
    return "Посмотрите код в уведомлении на устройстве, где вы уже вошли в ИТД.";
  }
  return `Отвечать не нужно. Введите последние ${arg.codeLength} цифры номера, с которого поступит звонок.`;
};
function fn_6e88fa62(arg) {
  const local = arg % 10;
  const local_2 = arg % 100;
  const local_3 =
    local === 1 && local_2 !== 11
      ? "день"
      : local >= 2 && local <= 4 && (local_2 < 12 || local_2 > 14)
        ? "дня"
        : "дней";
  return `${arg} ${local_3}`;
}
function fn_f0108511(arg) {
  const local = new Date(arg);
  if (Number.isNaN(local.getTime())) {
    return arg;
  }
  return `${local.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
  })} в ${local.toLocaleTimeString("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
  })}`;
}
const local_f06debfc_4 = 60;
function fn_06c965bc({ onClose: arg, onAttached: arg_2 }) {
  const [local, local_2] = imported_11("email");
  const [local_3, local_4] = imported_11("");
  const [local_5, local_6] = imported_11("");
  const [local_7, local_8] = imported_11([]);
  const [useSettingsStore, local_9] = fn_20f2ed02();
  const {
    busy: local_10,
    error: local_11,
    setError: local_12,
    run: local_13,
  } = fn_47c8dfb0(
    (arg) => fn_f369556a(arg, "email", local === "code"),
    local_9,
  );
  const local_14 = (arg) => {
    arg.preventDefault();
    if (local_10 || useSettingsStore) {
      return;
    }
    const local = local_3.trim().toLowerCase();
    if (!local_482c1796(local)) {
      local_12("Проверьте адрес почты.");
      return;
    }
    local_13(async () => {
      local_6(await local_edd4736c.attachEmail(local));
      local_4(local);
      local_8(Array(6).fill(""));
      local_9(local_f06debfc_4);
      local_2("code");
    });
  };
  const local_15 = (arg) => {
    arg.preventDefault();
    if (!(local_10 || !local_7.every(Boolean))) {
      local_13(
        async () => {
          if (
            !(
              await local_edd4736c.verifyEmail(
                local_3,
                local_7.join(""),
                local_5,
              )
            ).success
          ) {
            throw new Error("Email was not attached");
          }
          arg_2(local_3);
        },
        () => local_8(Array(6).fill("")),
      );
    }
  };
  const local_16 = () => {
    if (!(local_10 || useSettingsStore)) {
      local_13(async () => {
        await local_edd4736c.resendEmail(local_3, local_5);
        local_8(Array(6).fill(""));
        local_9(local_f06debfc_4);
      });
    }
  };
  const local_17 = () => {
    if (!local_10) {
      local_2("email");
      local_6("");
      local_8([]);
      local_12("");
      local_9(0);
    }
  };
  return imported_9(imported_38, {
    title: "Почта",
    onClose: arg,
    className: local_e5cebc8f.dialog,
    onBeforeClose: () => !local_10,
    children: imported_9("div", {
      className: local_e5cebc8f.dialogContent,
      children: imported_9("div", {
        className: local_e5cebc8f.card,
        children: [
          imported_9("h1", {
            children:
              local === "email" ? "Привязать почту" : "Подтвердите почту",
          }),
          imported_9("p", {
            className: local_e5cebc8f.description,
            children:
              local === "email"
                ? "Пришлём код подтверждения на эту почту."
                : `Мы отправили код на ${local_3}.`,
          }),
          local === "email" &&
            imported_9("form", {
              className: local_e5cebc8f.form,
              onSubmit: local_14,
              children: [
                imported_9("label", {
                  className: local_e5cebc8f.field,
                  children: [
                    "Почта",
                    imported_9("input", {
                      type: "email",
                      autoComplete: "email",
                      placeholder: "you@example.com",
                      maxLength: 255,
                      required: true,
                      value: local_3,
                      onInput: (arg) => {
                        local_4(arg.currentTarget.value);
                        local_12("");
                      },
                      disabled: local_10,
                    }),
                  ],
                }),
                local_11 &&
                  imported_9("p", {
                    className: local_e5cebc8f.error,
                    role: "alert",
                    children: local_11,
                  }),
                imported_9(imported_36, {
                  type: "submit",
                  size: "lg",
                  fullWidth: true,
                  loading: local_10,
                  disabled: !local_3 || !!useSettingsStore,
                  children: useSettingsStore
                    ? `Подождите ${useSettingsStore} с`
                    : "Отправить код",
                }),
                imported_9(imported_42, {}),
              ],
            }),
          local === "code" &&
            imported_9("form", {
              className: local_e5cebc8f.form,
              onSubmit: local_15,
              children: [
                imported_9(fn_c9012dbe, {
                  value: local_7,
                  length: 6,
                  onChange: (arg) => {
                    local_8(arg);
                    local_12("");
                  },
                  disabled: local_10,
                  status: local_11 ? "error" : "idle",
                }),
                local_11 &&
                  imported_9("p", {
                    className: local_e5cebc8f.error,
                    role: "alert",
                    children: local_11,
                  }),
                imported_9(imported_36, {
                  type: "submit",
                  size: "lg",
                  fullWidth: true,
                  loading: local_10,
                  disabled: !local_7.every(Boolean),
                  children: "Подтвердить почту",
                }),
                imported_9("button", {
                  type: "button",
                  className: local_e5cebc8f.link,
                  disabled: local_10 || !!useSettingsStore,
                  onClick: local_16,
                  children: useSettingsStore
                    ? `Отправить код повторно через ${useSettingsStore} с`
                    : "Отправить код повторно",
                }),
                imported_9("button", {
                  type: "button",
                  className: local_e5cebc8f.back,
                  disabled: local_10,
                  onClick: local_17,
                  children: "Ошиблись в адресе? Изменить",
                }),
              ],
            }),
        ],
      }),
    }),
  });
}
const local_f06debfc_5 = 60;
const local_367ab72d = [
  "INVALID_CHANGE_TOKEN",
  "METHOD_CHANGED",
  "IDENTIFIER_TAKEN",
];
function fn_f7b85666(arg, arg_2, arg_3) {
  if (arg === "email_code") {
    if (arg_3.email) {
      return `Код на почту ${arg_3.email}`;
    }
    return "Код на почту";
  }
  if (arg === "phone_code") {
    if (arg_3.phone) {
      return `Код на номер ${arg_3.phone}`;
    }
    return "Код на номер";
  }
  if (arg_2 === "phone") {
    if (arg_3.phone) {
      return `Код на старый номер ${arg_3.phone}`;
    }
    return "Код на старый номер";
  }
  if (arg_3.email) {
    return `Код на старую почту ${arg_3.email}`;
  }
  return "Код на старую почту";
}
function fn_2b0fd026({ kind: arg, methods: arg_2, onClose: arg_3 }) {
  const local = arg === "phone";
  const [local_2, local_3] = imported_11("value");
  const [local_4, local_5] = imported_11("ru");
  const [local_6, local_7] = imported_11("");
  const [useSettingsStore, local_8] = imported_11("");
  const [local_9, local_10] = imported_11(null);
  const [local_11, local_12] = imported_11(0);
  const [local_13, local_14] = imported_11("");
  const [local_15, local_16] = imported_11("");
  const [local_17, local_18] = imported_11("");
  const [local_19, local_20] = imported_11(null);
  const local_21 = local_2 === "code" && local_19?.channel === "message";
  const local_22 = local_21 && !local_19?.nextChannel;
  const [local_23, local_24] = imported_11([]);
  const [local_25, local_26] = imported_11(false);
  const [local_27, local_28] = imported_11(false);
  const [GiftSubscriptionModal, local_29] = imported_11(null);
  const [local_30, local_31] = imported_11("");
  const [local_32, local_33] = imported_11(null);
  const [local_34, local_35] = imported_11(null);
  const [local_36, local_37] = imported_11(null);
  const [local_38, local_39] = imported_11(null);
  const [local_40, local_41] = fn_20f2ed02();
  const [local_42, local_43] = fn_20f2ed02();
  const [local_44, local_45] = imported_11(false);
  const local_46 =
    local_2 === "code"
      ? !local
      : local_2 === "proofCode" && !local_34?.delivery;
  const {
    busy: local_47,
    error: local_48,
    setError: local_49,
    run: local_50,
  } = fn_47c8dfb0((arg) => fn_f369556a(arg, arg, local_46), local_41);
  const local_51 = imported_16((arg) => local_10(arg), []);
  const local_52 = imported_16(() => local_10(null), []);
  const local_53 = fn_0b864cab();
  const local_54 = local_5652aa21(local_53, local_4);
  const local_55 = local_b5e072a8(local_53, local_4);
  const local_56 =
    local && !useSettingsStore ? fn_4c9902b6(local_4, local_6) : null;
  const local_57 =
    local_2 === "code"
      ? (local_19?.codeLength ?? 6)
      : (local_34?.delivery?.codeLength ?? 6);
  const local_58 = local_23.length === local_57 && local_23.every(Boolean);
  const local_59 = (arg = 0) => {
    local_3("value");
    local_18("");
    local_20(null);
    local_24([]);
    local_26(false);
    local_28(false);
    local_45(false);
    local_10(null);
    local_12((arg) => arg + 1);
    local_43(arg);
    local_49(local_782a603a);
  };
  const local_60 = !!GiftSubscriptionModal?.proofs.includes("password");
  const local_61 = (arg, arg_2) => {
    local_39({
      title: arg,
      lede: arg_2,
    });
    local_49("");
    local_3("result");
  };
  const local_62 = (arg) => {
    if (local_367ab72d.includes(local_45600a9b(arg))) {
      local_61("Не получилось", fn_f369556a(arg, arg));
    }
  };
  const local_63 = () =>
    local_61(
      local ? "Номер изменён" : "Почта изменена",
      local
        ? `Теперь входите по номеру ${local_15}`
        : `Теперь входите по почте ${local_15}`,
    );
  const local_64 = (arg, arg_2 = "direct") => {
    arg.preventDefault();
    if (
      local_47 ||
      local_42 ||
      (arg_2 === "direct" && (local_40 || (local && !local_54))) ||
      (arg_2 === "reverse" && (!local || !local_55))
    ) {
      return;
    }
    if (local) {
      if (!local_56 || !local_9) {
        return;
      }
      const local = local_9;
      local_10(null);
      local_50(async () => {
        try {
          const local = await local_edd4736c.changePhone(
            local_56,
            local,
            arg_2,
          );
          local_45(false);
          local_43(0);
          local_28(arg_2 === "reverse");
          local_26(false);
          local_16(local_56);
          local_18(local.flowToken);
          local_20(local);
          local_24(Array(local.codeLength).fill(""));
          local_41(local.retryIn);
          local_3("code");
        } finally {
          local_12((arg) => arg + 1);
        }
      });
      return;
    }
    const local = local_13.trim().toLowerCase();
    if (!local_482c1796(local)) {
      local_49("Проверьте адрес почты.");
      return;
    }
    local_50(async () => {
      local_18(await local_edd4736c.changeEmail(local));
      local_14(local);
      local_16(local);
      local_20(null);
      local_24(Array(6).fill(""));
      local_41(local_f06debfc_5);
      local_3("code");
    });
  };
  const local_65 = (arg) => {
    arg.preventDefault();
    if (
      !local_58 ||
      local_47 ||
      (local_2 === "code" && local_19?.reverseOnly)
    ) {
      return;
    }
    const local = local_23.join("");
    if (local_2 === "code") {
      local_50(
        async () => {
          const local = await local_edd4736c.verifyChange(
            local
              ? {
                  phone: local_15,
                }
              : {
                  email: local_15,
                },
            local,
            local_17,
          );
          local_29(local);
          local_31("");
          local_41(0);
          local_3("proof");
        },
        (arg) => {
          if (local && local_0cc008bb(arg)) {
            local_59(arg.flowExpiresIn ?? 0);
          } else {
            local_24(Array(local_57).fill(""));
          }
        },
      );
      return;
    }
    if (GiftSubscriptionModal) {
      local_50(
        async () => {
          await local_edd4736c.confirm(GiftSubscriptionModal.changeToken, {
            code: local,
          });
          local_63();
        },
        (arg) => {
          local_24(Array(local_57).fill(""));
          local_62(arg);
        },
      );
    }
  };
  const local_66 = () => {
    if (!(local_47 || local_40)) {
      local_50(
        async () => {
          if (local_2 === "proofCode" && GiftSubscriptionModal && local_36) {
            const local = await local_edd4736c.requestProof(
              GiftSubscriptionModal.changeToken,
              local_36,
            );
            local_35(local);
            local_24(Array(local.delivery?.codeLength ?? 6).fill(""));
            local_41(local_f06debfc_5);
          } else if (local) {
            const local = await local_edd4736c.resendPhone(local_15, local_17);
            local_20(local);
            local_24(Array(local.codeLength).fill(""));
            local_41(local.retryIn);
          } else {
            await local_edd4736c.resendEmail(local_15, local_17);
            local_24(Array(6).fill(""));
            local_41(local_f06debfc_5);
          }
        },
        local_2 === "proofCode"
          ? local_62
          : (arg) => {
              local &&
                local_0cc008bb(arg) &&
                (arg.flowExpiresIn > 0
                  ? (local_45(true),
                    local_43(arg.flowExpiresIn),
                    local_49(local_9f078139))
                  : local_59());
            },
      );
    }
  };
  const local_67 = (arg) => {
    arg.preventDefault();
    if (!(!GiftSubscriptionModal || !local_30 || local_47)) {
      local_33("password");
      local_50(async () => {
        await local_edd4736c.confirm(GiftSubscriptionModal.changeToken, {
          password: local_30,
        });
        local_63();
      }, local_62).finally(() => local_33(null));
    }
  };
  const local_68 = (arg) => {
    if (!(!GiftSubscriptionModal || local_47)) {
      local_33(arg);
      local_50(async () => {
        if (arg === "wait") {
          const local = await local_edd4736c.wait(
            GiftSubscriptionModal.changeToken,
          );
          local_61(
            "Заявка принята",
            `${local ? "Номер" : "Почта"} сменится ${fn_f0108511(local.appliesAt)}. До этого заявку можно отменить в разделе «Безопасность»; на всех ваших устройствах придёт уведомление.`,
          );
          return;
        }
        const local = await local_edd4736c.requestProof(
          GiftSubscriptionModal.changeToken,
          arg,
        );
        local_37(arg);
        local_35(local);
        local_24(Array(local.delivery?.codeLength ?? 6).fill(""));
        local_41(local_f06debfc_5);
        local_3("proofCode");
      }, local_62).finally(() => local_33(null));
    }
  };
  const local_69 = () => {
    if (!local_47) {
      local_49("");
      local_41(0);
      if (local_2 === "proofCode") {
        local_3("proof");
      } else {
        local_3("value");
        local_24([]);
        local_10(null);
        local_12((arg) => arg + 1);
      }
    }
  };
  const local_70 = local_34?.delivery ?? null;
  const local_71 =
    local_2 === "value"
      ? local
        ? "Новый номер"
        : "Новая почта"
      : local_2 === "code"
        ? local_19?.reverseOnly
          ? "Не удалось позвонить"
          : local_19
            ? local_eaf27045(local_19)
            : "Код из письма"
        : local_2 === "proof"
          ? "Подтвердите смену"
          : local_2 === "proofCode"
            ? local_70
              ? local_eaf27045(local_70)
              : "Код из письма"
            : local_38?.title;
  const local_72 =
    local_2 === "value"
      ? local
        ? local_54
          ? "Запросите код, чтобы подтвердить новый номер."
          : "Подтвердите новый номер звонком."
        : "Пришлём на неё код, чтобы убедиться, что почта ваша."
      : local_2 === "code"
        ? local_19?.reverseOnly
          ? "Вы можете позвонить сами или повторить запрос позже."
          : local_19
            ? local_054659a4(local_19)
            : `Отправили на ${local_15}.`
        : local_2 === "proof"
          ? local_60
            ? "Введите пароль от аккаунта или выберите другой способ."
            : "Выберите, как подтвердить, что смену запросили вы."
          : local_2 === "proofCode"
            ? local_70
              ? local_054659a4(local_70)
              : `Отправили на ${local_34?.sentTo ?? ""}.`
            : local_38?.lede;
  const local_73 =
    (local_2 === "code" && local_19) || local_2 === "proof"
      ? local_15
      : local_2 === "proofCode" && local_70 && local_70.channel !== "push"
        ? local_34?.sentTo
        : null;
  const local_74 = GiftSubscriptionModal
    ? [
        ...GiftSubscriptionModal.proofs
          .filter((arg) => arg !== "password")
          .map((arg) => [arg, fn_f7b85666(arg, arg, arg_2)]),
        ["wait", `Подождать ${fn_6e88fa62(GiftSubscriptionModal.waitDays)}`],
      ]
    : [];
  return imported_9(imported_38, {
    title: local ? "Смена номера" : "Смена почты",
    onClose: arg_3,
    className: local_e5cebc8f.dialog,
    onBeforeClose: () => !local_47,
    children: imported_9("div", {
      className: local_e5cebc8f.dialogContent,
      children: imported_9("div", {
        className: local_e5cebc8f.card,
        children: [
          imported_9("h1", {
            children:
              local_25 && local_2 === "code" ? "Позвоните сами" : local_71,
          }),
          local_73 &&
            imported_9("p", {
              className: local_e5cebc8f.number,
              children: local_73,
            }),
          imported_9("p", {
            className: local_e5cebc8f.description,
            children:
              local_25 && local_2 === "code"
                ? "Позвоните на выданный номер с этого телефона. Код вводить не нужно."
                : local_72,
          }),
          local_2 === "value" &&
            imported_9("form", {
              className: local_e5cebc8f.form,
              onSubmit: local_64,
              children: [
                local
                  ? imported_9(imported_14, {
                      children: [
                        imported_9(fn_c9302d3d, {
                          country: local_4,
                          digits: local_6,
                          error: useSettingsStore,
                          disabled: local_47,
                          onChange: (arg, arg_2, arg_3) => {
                            if (arg !== local_4) {
                              local_10(null);
                              local_12((arg) => arg + 1);
                            }
                            local_5(arg);
                            local_7(arg_2);
                            local_8(arg_3);
                            local_49("");
                          },
                        }),
                        imported_9("div", {
                          className: local_e5cebc8f.captcha,
                          children: imported_9(
                            fn_eb49b083,
                            {
                              theme:
                                document.documentElement.getAttribute(
                                  "data-theme",
                                ) === "dark"
                                  ? "dark"
                                  : "light",
                              onVerify: local_51,
                              onExpire: local_52,
                              onError: local_52,
                            },
                            local_11,
                          ),
                        }),
                      ],
                    })
                  : imported_9("label", {
                      className: local_e5cebc8f.field,
                      children: [
                        "Новая почта",
                        imported_9("input", {
                          type: "email",
                          autoComplete: "email",
                          placeholder: "you@example.com",
                          maxLength: 255,
                          required: true,
                          value: local_13,
                          onInput: (arg) => {
                            local_14(arg.currentTarget.value);
                            local_49("");
                          },
                          disabled: local_47,
                        }),
                      ],
                    }),
                (local_48 || useSettingsStore) &&
                  imported_9("p", {
                    className: local_e5cebc8f.error,
                    role: "alert",
                    children: local_48 || useSettingsStore,
                  }),
                (!local || local_54) &&
                  imported_9(imported_36, {
                    type: "submit",
                    size: "lg",
                    fullWidth: true,
                    loading: local_47,
                    disabled:
                      !!local_40 ||
                      !!local_42 ||
                      (local ? !local_56 || !local_9 : !local_13),
                    children: local_40
                      ? `Подождите ${local_40} с`
                      : local_42
                        ? `Новая проверка через ${local_42} с`
                        : "Получить код",
                  }),
                imported_9(fn_46ae795d, {
                  available: local && !!local_56 && local_55,
                  disabled: local_47 || !!local_42 || !local_9,
                  onClick: (arg) => local_64(arg, "reverse"),
                }),
                local
                  ? imported_9(fn_d612eb8e, {})
                  : imported_9(imported_42, {}),
              ],
            }),
          (local_2 === "code" || local_2 === "proofCode") &&
            imported_9("form", {
              className: local_e5cebc8f.form,
              onSubmit: local_65,
              children: [
                imported_9(fn_ab3508ce, {
                  visible:
                    local_2 !== "code" || (!local_25 && !local_19?.reverseOnly),
                  children: [
                    imported_9(fn_c9012dbe, {
                      value: local_23,
                      length: local_57,
                      onChange: (arg) => {
                        local_24(arg);
                        local_49("");
                      },
                      disabled: local_47,
                      status: local_48 ? "error" : "idle",
                    }),
                    local_48 &&
                      imported_9("p", {
                        className: local_e5cebc8f.error,
                        role: "alert",
                        children: local_48,
                      }),
                    imported_9(imported_36, {
                      type: "submit",
                      size: "lg",
                      fullWidth: true,
                      loading: local_47,
                      disabled: !local_58,
                      children:
                        local_2 === "code" ? "Продолжить" : "Подтвердить",
                    }),
                    !local_22 &&
                      imported_9("button", {
                        type: "button",
                        className: local_e5cebc8f.link,
                        disabled: local_47 || !!local_40 || local_44,
                        onClick: local_66,
                        children: local_40
                          ? `${local_21 ? "Запросить звонок" : "Отправить код повторно"} через ${local_40} с`
                          : local_21
                            ? "Запросить звонок"
                            : "Отправить код повторно",
                      }),
                    local_44 &&
                      imported_9(imported_36, {
                        type: "button",
                        fullWidth: true,
                        size: "lg",
                        disabled: local_47 || !!local_42,
                        onClick: () => local_59(),
                        children: local_42
                          ? `Новая проверка через ${local_42} с`
                          : "Начать новую проверку",
                      }),
                  ],
                }),
                local_2 === "code" &&
                  local &&
                  imported_9(
                    fn_a22b755c,
                    {
                      embedded: true,
                      fromMessenger: local_21,
                      offerSelfCall: local_22,
                      directEntry: local_27,
                      initialFailure: local_19?.reverseOnly,
                      phone: local_15,
                      flowToken: local_17,
                      authenticated: true,
                      disabled: local_47,
                      onRestart: () => local_59(),
                      onModeChange: (arg) => {
                        local_26(arg);
                        local_49("");
                      },
                      onComplete: async (arg) => {
                        if (
                          !arg.changeToken ||
                          !Array.isArray(arg.proofs) ||
                          typeof arg.waitDays !== "number"
                        ) {
                          throw new Error("Invalid change confirmation");
                        }
                        local_29(arg);
                        local_31("");
                        local_41(0);
                        local_3("proof");
                      },
                    },
                    local_15 + local_17,
                  ),
                local_2 === "code" &&
                  local_19?.reverseOnly &&
                  !local_25 &&
                  imported_9(imported_14, {
                    children: [
                      local_48 &&
                        imported_9("p", {
                          className: local_e5cebc8f.error,
                          role: "alert",
                          children: local_48,
                        }),
                      local_292c0309(local_53, local_4) &&
                        imported_9("button", {
                          type: "button",
                          className: local_e5cebc8f.link,
                          disabled: local_47 || !!local_40,
                          onClick: local_66,
                          children: local_40
                            ? `Повторить через ${local_40} с`
                            : "Позвонить ещё раз",
                        }),
                    ],
                  }),
                local_2 === "code" && local && imported_9(fn_d612eb8e, {}),
                imported_9("button", {
                  type: "button",
                  className: local_e5cebc8f.back,
                  disabled: local_47,
                  onClick: local_69,
                  children:
                    local_2 === "code"
                      ? local
                        ? "Другой номер"
                        : "Другая почта"
                      : "Другой способ",
                }),
              ],
            }),
          local_2 === "proof" &&
            GiftSubscriptionModal &&
            imported_9("form", {
              className: local_e5cebc8f.form,
              onSubmit: local_67,
              children: [
                local_60 &&
                  imported_9(imported_14, {
                    children: [
                      imported_9("label", {
                        className: local_e5cebc8f.field,
                        children: [
                          "Пароль",
                          imported_9("input", {
                            type: "password",
                            autoComplete: "current-password",
                            placeholder: "Пароль от аккаунта",
                            maxLength: 100,
                            value: local_30,
                            onInput: (arg) => {
                              local_31(arg.currentTarget.value);
                              local_49("");
                            },
                            disabled: local_47,
                          }),
                        ],
                      }),
                      imported_9(imported_36, {
                        type: "submit",
                        size: "lg",
                        fullWidth: true,
                        loading: local_47 && local_32 === "password",
                        disabled:
                          !local_30 || (local_47 && local_32 !== "password"),
                        children: "Подтвердить",
                      }),
                    ],
                  }),
                local_48 &&
                  imported_9("p", {
                    className: local_e5cebc8f.error,
                    role: "alert",
                    children: local_48,
                  }),
                local_74.map(([arg, arg_2]) =>
                  imported_9(
                    imported_36,
                    {
                      type: "button",
                      variant: "secondary",
                      size: "lg",
                      fullWidth: true,
                      loading: local_47 && local_32 === arg,
                      disabled: local_47 && local_32 !== arg,
                      onClick: () => local_68(arg),
                      children: arg_2,
                    },
                    arg,
                  ),
                ),
              ],
            }),
          local_2 === "result" &&
            imported_9(imported_36, {
              size: "lg",
              fullWidth: true,
              onClick: arg_3,
              children: "Готово",
            }),
        ],
      }),
    }),
  });
}
function fn_2a06d949({ onClose: arg, onSaved: arg_2 }) {
  const [local, local_2] = imported_11("");
  const [local_3, local_4] = imported_11("");
  const [local_5, local_6] = imported_11(false);
  const {
    busy: local_7,
    error: local_8,
    setError: local_9,
    run: local_10,
  } = fn_47c8dfb0((arg) => fn_f369556a(arg));
  const local_11 = (arg) => {
    arg.preventDefault();
    if (!local_7) {
      if (!fn_fa99ef8c(local)) {
        local_9(local_12bca483);
        return;
      }
      if (local !== local_3) {
        local_9("Пароли не совпадают.");
        return;
      }
      local_10(async () => {
        await local_edd4736c.setPassword(local);
        local_2("");
        local_4("");
        local_6(true);
        arg_2();
      });
    }
  };
  return imported_9(imported_38, {
    title: "Пароль",
    onClose: arg,
    className: local_e5cebc8f.dialog,
    onBeforeClose: () => !local_7,
    children: imported_9("div", {
      className: local_e5cebc8f.dialogContent,
      children: imported_9("div", {
        className: local_e5cebc8f.card,
        children: [
          imported_9("h1", {
            children: local_5 ? "Пароль создан" : "Создать пароль",
          }),
          imported_9("p", {
            className: local_e5cebc8f.description,
            children: local_5
              ? "Теперь можно входить с паролем по почте и по номеру."
              : "С паролем можно входить по почте и по номеру без кода.",
          }),
          local_5
            ? imported_9(imported_36, {
                size: "lg",
                fullWidth: true,
                onClick: arg,
                children: "Готово",
              })
            : imported_9("form", {
                className: local_e5cebc8f.form,
                onSubmit: local_11,
                children: [
                  imported_9("label", {
                    className: local_e5cebc8f.field,
                    children: [
                      "Новый пароль",
                      imported_9("input", {
                        type: "password",
                        autoComplete: "new-password",
                        maxLength: 100,
                        required: true,
                        value: local,
                        onInput: (arg) => {
                          local_2(arg.currentTarget.value);
                          local_9("");
                        },
                        disabled: local_7,
                      }),
                    ],
                  }),
                  imported_9("label", {
                    className: local_e5cebc8f.field,
                    children: [
                      "Повторите пароль",
                      imported_9("input", {
                        type: "password",
                        autoComplete: "new-password",
                        maxLength: 100,
                        required: true,
                        value: local_3,
                        onInput: (arg) => {
                          local_4(arg.currentTarget.value);
                          local_9("");
                        },
                        disabled: local_7,
                      }),
                    ],
                  }),
                  imported_9("p", {
                    className: local_e5cebc8f.terms,
                    children: local_12bca483,
                  }),
                  local_8 &&
                    imported_9("p", {
                      className: local_e5cebc8f.error,
                      role: "alert",
                      children: local_8,
                    }),
                  imported_9(imported_36, {
                    type: "submit",
                    size: "lg",
                    fullWidth: true,
                    loading: local_7,
                    disabled: !local || !local_3,
                    children: "Создать пароль",
                  }),
                  imported_9(imported_42, {}),
                ],
              }),
        ],
      }),
    }),
  });
}
function fn_bb490df2({ onChangePassword: arg }) {
  const [local, local_2] = imported_11(null);
  const [local_3, local_4] = imported_11([]);
  const [local_5, local_6] = imported_11("");
  const [local_7, local_8] = imported_11(null);
  const [local_9, useSettingsStore] = imported_11(null);
  const [local_10, local_11] = imported_11(false);
  const [local_12, local_13] = imported_11("");
  const local_14 = async () => {
    try {
      const [local, local_2] = await Promise.all([
        local_edd4736c.methods(),
        local_edd4736c.pending(),
      ]);
      local_2(local);
      local_4(local_2);
      local_6("");
    } catch {
      local_6("Не удалось загрузить способы входа. Попробуйте ещё раз.");
    }
  };
  imported_13(() => {
    local_14();
  }, []);
  const local_15 = () => {
    local_8(null);
    local_14();
  };
  const local_16 = async (arg) => {
    local_11(true);
    try {
      await local_edd4736c.cancelPending(arg.id);
      local_4((arg) => arg.filter((arg) => arg.id !== arg.id));
    } catch (error) {
      local_13(fn_f369556a(error, arg.kind));
    } finally {
      local_11(false);
      useSettingsStore(null);
    }
  };
  const local_17 = local
    ? local.hasPassword
      ? local.email
        ? null
        : "Привяжите почту, чтобы входить по ней и восстанавливать пароль."
      : "Создайте пароль, чтобы входить по почте и по номеру без кода."
    : null;
  return imported_9(imported_14, {
    children: [
      imported_9("div", {
        className: local_e5cebc8f.rows,
        children: [
          local_5 &&
            imported_9("div", {
              className: local_e5cebc8f.error,
              role: "alert",
              children: [
                local_5,
                imported_9("button", {
                  className: local_e5cebc8f.link,
                  onClick: () => {
                    local_14();
                  },
                  children: "Повторить",
                }),
              ],
            }),
          imported_9("div", {
            className: local_e5cebc8f.row,
            children: [
              imported_9("div", {
                children: [
                  imported_9("strong", {
                    children: "Телефон",
                  }),
                  imported_9("p", {
                    children: local
                      ? local.phone || "Номер не привязан"
                      : "Загрузка…",
                  }),
                ],
              }),
              imported_9(imported_36, {
                size: "sm",
                disabled: !local,
                onClick: () =>
                  local_8(
                    local?.phone
                      ? {
                          change: "phone",
                        }
                      : "attachPhone",
                  ),
                children: local?.phone ? "Изменить" : "Привязать",
              }),
            ],
          }),
          imported_9("div", {
            className: local_e5cebc8f.row,
            children: [
              imported_9("div", {
                children: [
                  imported_9("strong", {
                    children: "Почта",
                  }),
                  imported_9("p", {
                    children: local
                      ? local.email || "Почта не привязана"
                      : "Загрузка…",
                  }),
                ],
              }),
              imported_9(imported_36, {
                size: "sm",
                disabled: !local,
                onClick: () =>
                  local_8(
                    local?.email
                      ? {
                          change: "email",
                        }
                      : "attachEmail",
                  ),
                children: local?.email ? "Изменить" : "Привязать",
              }),
            ],
          }),
          imported_9("div", {
            className: local_e5cebc8f.row,
            children: [
              imported_9("div", {
                children: [
                  imported_9("strong", {
                    children: "Пароль",
                  }),
                  imported_9("p", {
                    children: local
                      ? local.hasPassword
                        ? "Пароль установлен"
                        : "Пароль пока не создан"
                      : "Загрузка…",
                  }),
                ],
              }),
              imported_9(imported_36, {
                size: "sm",
                disabled: !local,
                onClick: () => {
                  if (local?.hasPassword) {
                    return arg();
                  }
                  return local_8("setPassword");
                },
                children: local?.hasPassword ? "Сменить" : "Создать",
              }),
            ],
          }),
          local_17 &&
            imported_9("p", {
              className: local_e5cebc8f.hint,
              children: local_17,
            }),
        ],
      }),
      local_3.length > 0 &&
        imported_9("div", {
          className: local_e5cebc8f.rows,
          children: [
            local_3.map((arg) =>
              imported_9(
                "div",
                {
                  className: local_e5cebc8f.row,
                  children: [
                    imported_9("div", {
                      children: [
                        imported_9("strong", {
                          children:
                            arg.kind === "phone"
                              ? "Смена номера"
                              : "Смена почты",
                        }),
                        imported_9("p", {
                          children: ["На ", arg.newIdentifier],
                        }),
                        imported_9("p", {
                          children: ["Сработает ", fn_f0108511(arg.appliesAt)],
                        }),
                      ],
                    }),
                    imported_9(imported_36, {
                      size: "sm",
                      variant: "danger",
                      onClick: () => useSettingsStore(arg),
                      children: "Отменить",
                    }),
                  ],
                },
                arg.id,
              ),
            ),
            imported_9("p", {
              className: local_e5cebc8f.hint,
              children:
                "Смена применится сама в указанный срок. Если её запросили не вы — отмените заявку и смените пароль.",
            }),
          ],
        }),
      local_7 === "attachPhone" &&
        imported_9(fn_e53bcaa1, {
          onClose: local_15,
        }),
      local_7 === "attachEmail" &&
        imported_9(fn_06c965bc, {
          onClose: local_15,
          onAttached: local_15,
        }),
      local_7 === "setPassword" &&
        local &&
        imported_9(fn_2a06d949, {
          onClose: local_15,
          onSaved: () =>
            local_2({
              ...local,
              hasPassword: true,
            }),
        }),
      typeof local_7 === "object" &&
        local_7 &&
        local &&
        imported_9(fn_2b0fd026, {
          kind: local_7.change,
          methods: local,
          onClose: local_15,
        }),
      local_9 &&
        imported_9(imported_52, {
          title: "Отменить смену?",
          message: `${local_9.kind === "phone" ? "Номер останется прежним" : "Почта останется прежней"}. Новую смену можно будет начать через сутки.`,
          onDismiss: () => {
            if (!local_10) {
              useSettingsStore(null);
            }
          },
          actions: [
            {
              label: "Оставить",
              role: "cancel",
              onClick: () => useSettingsStore(null),
            },
            {
              label: "Отменить смену",
              role: "destructive",
              loading: local_10,
              onClick: () => {
                local_16(local_9);
              },
            },
          ],
        }),
      local_12 &&
        imported_9(imported_52, {
          title: "Не удалось отменить",
          message: local_12,
          onDismiss: () => local_13(""),
          actions: [
            {
              label: "Понятно",
              role: "cancel",
              onClick: () => local_13(""),
            },
          ],
        }),
    ],
  });
}
function fn_db72d620(arg, arg_2, arg_3, arg_4) {
  const local = arg % 10;
  const local_2 = arg % 100;
  if (local_2 >= 11 && local_2 <= 19) {
    return arg_4;
  }
  if (local === 1) {
    return arg_2;
  }
  if (local >= 2 && local <= 4) {
    return arg_3;
  }
  return arg_4;
}
function fn_68c4ab09(arg) {
  const local = new Date(arg).getTime();
  if (Number.isNaN(local)) {
    return "—";
  }
  const local_2 = Math.max(0, Math.floor((Date.now() - local) / 1000));
  if (local_2 < 60) {
    return "только что";
  }
  const local_3 = Math.floor(local_2 / 60);
  if (local_3 < 60) {
    return `${local_3} ${fn_db72d620(local_3, "минуту", "минуты", "минут")} назад`;
  }
  const local_4 = Math.floor(local_3 / 60);
  if (local_4 < 24) {
    return `${local_4} ${fn_db72d620(local_4, "час", "часа", "часов")} назад`;
  }
  const local_5 = Math.floor(local_4 / 24);
  if (local_5 < 30) {
    return `${local_5} ${fn_db72d620(local_5, "день", "дня", "дней")} назад`;
  }
  return new Date(arg).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
function fn_c427f245(arg) {
  if (arg.clientName === "ITD iOS") {
    return "Приложение ИТД · iOS";
  }
  if (arg.clientName === "ITD Android") {
    return "Приложение ИТД · Android";
  }
  const local = arg.clientName ?? "Неизвестное устройство";
  if (arg.osName) {
    return `${local} · ${arg.osName}${arg.osVersion ? ` ${arg.osVersion}` : ""}`;
  }
  return local;
}
function fn_983517b5(arg) {
  const local = [arg.ipCity, arg.ipCountry].filter(Boolean);
  if (local.length) {
    return local.join(", ");
  }
  return "Местоположение неизвестно";
}
function fn_2d43bd11({ type: arg }) {
  switch (arg) {
    case "mobile":
      return imported_9("svg", {
        width: "20",
        height: "20",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
          imported_9("rect", {
            x: "6",
            y: "2",
            width: "12",
            height: "20",
            rx: "2.5",
          }),
          imported_9("path", {
            d: "M11 18.5h2",
          }),
        ],
      });
    case "tablet":
      return imported_9("svg", {
        width: "20",
        height: "20",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
          imported_9("rect", {
            x: "4",
            y: "2.5",
            width: "16",
            height: "19",
            rx: "2.5",
          }),
          imported_9("path", {
            d: "M11 18h2",
          }),
        ],
      });
    default:
      return imported_9("svg", {
        width: "20",
        height: "20",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
          imported_9("rect", {
            x: "2.5",
            y: "4",
            width: "19",
            height: "13",
            rx: "2",
          }),
          imported_9("path", {
            d: "M8.5 21h7M12 17v4",
          }),
        ],
      });
  }
}
function fn_b711fdc2({ onChangePassword: arg }) {
  const [local, local_2] = imported_11([]);
  const [local_3, local_4] = imported_11(true);
  const [local_5, local_6] = imported_11(null);
  const [local_7, local_8] = imported_11(null);
  const [local_9, useSettingsStore] = imported_11(false);
  const local_10 = imported_16(async () => {
    local_4(true);
    local_6(null);
    try {
      local_2(await local_96437191.list());
    } catch {
      local_6("Не удалось загрузить активные сессии");
    } finally {
      local_4(false);
    }
  }, []);
  imported_13(() => {
    local_10();
  }, [local_10]);
  const [local_11, local_12] = imported_11(null);
  const local_13 = imported_16(
    async (arg) => {
      local_8(arg.id);
      try {
        const { loggedOut: local } = await local_96437191.revoke(
          arg.id,
          arg.isCurrent,
        );
        if (local) {
          await imported_17.getState().logout({
            sessionAlreadyRevoked: true,
          });
          return;
        }
        local_2((arg) => arg.filter((arg) => arg.id !== arg.id));
        imported_31.success("Сессия завершена");
      } catch {
        local_10();
      } finally {
        local_8(null);
      }
    },
    [local_10],
  );
  const local_14 = imported_16(async () => {
    try {
      const local = await local_96437191.revokeOthers();
      useSettingsStore(false);
      imported_31.success(
        local > 0 ? `Завершено сессий: ${local}` : "Других активных сессий нет",
      );
      await local_10();
    } catch {}
  }, [local_10]);
  const local_15 = local.reduce((arg, arg_2) => {
    if (arg_2.isCurrent) {
      return arg;
    }
    return arg + 1;
  }, 0);
  return imported_9(imported_14, {
    children: [
      imported_9("h2", {
        className: local_98798dac.contentTitle,
        children: "Безопасность",
      }),
      imported_9(fn_bb490df2, {
        onChangePassword: arg,
      }),
      imported_9("div", {
        className: local_98798dac.section,
        children: [
          imported_9("div", {
            className: local_98798dac.settingText,
            style: {
              marginBottom: 12,
            },
            children: [
              imported_9("span", {
                className: local_98798dac.settingTitle,
                children: "Активные сессии",
              }),
              imported_9("span", {
                className: local_98798dac.settingDescription,
                children:
                  "Устройства, на которых сейчас выполнен вход в ваш аккаунт",
              }),
            ],
          }),
          local_3
            ? imported_9(imported_37, {})
            : local_5
              ? imported_9("div", {
                  className: local_98798dac.saveError,
                  children: local_5,
                })
              : local.length === 0
                ? imported_9("div", {
                    className: local_98798dac.emptyBlocklist,
                    children: "Активных сессий не найдено",
                  })
                : imported_9(imported_14, {
                    children: [
                      imported_9("div", {
                        className: local_98798dac.sessionsList,
                        children: local.map((arg) =>
                          imported_9(
                            "div",
                            {
                              className: local_98798dac.sessionItem,
                              children: [
                                imported_9("div", {
                                  className: local_98798dac.sessionIcon,
                                  children: imported_9(fn_2d43bd11, {
                                    type: arg.deviceType,
                                  }),
                                }),
                                imported_9("div", {
                                  className: local_98798dac.sessionInfo,
                                  children: [
                                    imported_9("div", {
                                      className: local_98798dac.sessionDevice,
                                      children: fn_c427f245(arg),
                                    }),
                                    imported_9("div", {
                                      className: local_98798dac.sessionTime,
                                      children: [
                                        fn_983517b5(arg),
                                        " · ",
                                        fn_68c4ab09(arg.lastUsedAt),
                                      ],
                                    }),
                                  ],
                                }),
                                arg.isCurrent
                                  ? imported_9("span", {
                                      className:
                                        local_98798dac.sessionCurrentBadge,
                                      children: "Это устройство",
                                    })
                                  : imported_9("button", {
                                      type: "button",
                                      className: local_98798dac.sessionRemove,
                                      title: "Завершить сессию",
                                      "aria-label": "Завершить сессию",
                                      disabled: local_7 === arg.id,
                                      onClick: () => local_12(arg),
                                      children:
                                        local_7 === arg.id
                                          ? imported_9(imported_39, {
                                              size: 16,
                                            })
                                          : imported_9(imported_40, {
                                              size: 16,
                                            }),
                                    }),
                              ],
                            },
                            arg.id,
                          ),
                        ),
                      }),
                      local_15 > 0 &&
                        imported_9("button", {
                          type: "button",
                          className: local_98798dac.logoutButton,
                          onClick: () => useSettingsStore(true),
                          children: "Завершить все другие сессии",
                        }),
                    ],
                  }),
        ],
      }),
      local_11 &&
        imported_9(fn_a0e3d540, {
          title: "Завершить сессию?",
          message: `Вы действительно хотите завершить сессию «${fn_c427f245(local_11)}»? Устройство будет разлогинено.`,
          confirmText: "Завершить",
          danger: true,
          onConfirm: () => local_13(local_11),
          onClose: () => local_12(null),
        }),
      local_9 &&
        imported_9(fn_a0e3d540, {
          title: "Завершить все другие сессии?",
          message: `Вы действительно хотите завершить ${local_15} ${fn_db72d620(local_15, "другую сессию", "другие сессии", "других сессий")}? Устройства будут разлогинены.`,
          confirmText: `Завершить все (${local_15})`,
          danger: true,
          onConfirm: local_14,
          onClose: () => useSettingsStore(false),
        }),
    ],
  });
}
const local_15ce9003 = imported_25(function (
  { onDirtyChange: arg, onSavingChange: arg_2 },
  arg_3,
) {
  const {
    settings: local,
    fetchSettings: local_2,
    updateSettings: local_3,
  } = imported_58();
  const [local_4, local_5] = imported_11({
    webEnabled: true,
    soundEnabled: true,
    messages: true,
    follows: true,
    reactions: true,
    replies: true,
    mentions: true,
    wallPosts: true,
  });
  const [local_6, useSettingsStore] = imported_11(null);
  const [local_7, local_8] = imported_11(false);
  const [local_9, local_10] = imported_11(false);
  const [local_11, local_12] = imported_11(false);
  imported_13(() => {
    if (!local_11 && !local) {
      local_2();
    }
  }, [local_11]);
  imported_13(() => {
    if (local && !local_11) {
      const local = {
        webEnabled: local.webEnabled,
        soundEnabled: local.soundEnabled,
        messages: local.preferences.messages,
        follows: local.preferences.follows,
        reactions: local.preferences.reactions,
        replies: local.preferences.replies,
        mentions: local.preferences.mentions,
        wallPosts: local.preferences.wallPosts,
      };
      local_5(local);
      useSettingsStore(local);
      local_8(false);
      local_12(true);
    }
  }, [local, local_11]);
  imported_13(() => {
    arg(local_7);
  }, [local_7]);
  imported_13(() => {
    arg_2(local_9);
  }, [local_9]);
  const local_13 = (arg, arg_2) => {
    const local = {
      ...local_4,
      [arg]: arg_2,
    };
    local_5(local);
    if (local_6) {
      const local = Object.keys(local).some(
        (arg) => local[arg] !== local_6[arg],
      );
      local_8(local);
    }
  };
  const local_14 = async () => {
    if (!(!local_7 || local_9)) {
      local_10(true);
      try {
        await local_3({
          webEnabled: local_4.webEnabled,
          soundEnabled: local_4.soundEnabled,
          preferences: {
            messages: local_4.messages,
            follows: local_4.follows,
            reactions: local_4.reactions,
            replies: local_4.replies,
            mentions: local_4.mentions,
            wallPosts: local_4.wallPosts,
          },
        });
        useSettingsStore({
          ...local_4,
        });
        local_8(false);
        imported_31.success("Настройки уведомлений сохранены");
      } catch (error) {
        console.error("Failed to save notification settings:", error);
        imported_31.error("Не удалось сохранить настройки");
      } finally {
        local_10(false);
      }
    }
  };
  const local_15 = () => {
    if (local_6) {
      local_5({
        ...local_6,
      });
      local_8(false);
    }
  };
  imported_28(arg_3, () => ({
    save: local_14,
    discard: local_15,
  }));
  return imported_9(imported_14, {
    children: [
      imported_9("h2", {
        className: local_98798dac.contentTitle,
        children: "Уведомления",
      }),
      imported_9("div", {
        className: local_98798dac.section,
        children: [
          imported_9("div", {
            className: local_98798dac.sectionTitle,
            children: "Основные",
          }),
          imported_9("div", {
            className: `${local_98798dac.settingItem} ${local_98798dac.clickable}`,
            onClick: () => local_13("webEnabled", !local_4.webEnabled),
            children: [
              imported_9("div", {
                className: local_98798dac.settingInfo,
                children: [
                  imported_9("div", {
                    className: `${local_98798dac.settingIcon} ${local_98798dac.blue}`,
                    children: imported_9(local_d58fc756, {
                      size: 20,
                    }),
                  }),
                  imported_9("div", {
                    className: local_98798dac.settingText,
                    children: [
                      imported_9("span", {
                        className: local_98798dac.settingTitle,
                        children: "Уведомления",
                      }),
                      imported_9("span", {
                        className: local_98798dac.settingDescription,
                        children: "Включение или отключение всех уведомлений",
                      }),
                    ],
                  }),
                ],
              }),
              imported_9(fn_9e1dab18, {
                checked: local_4.webEnabled,
                onChange: (arg) => local_13("webEnabled", arg),
              }),
            ],
          }),
          imported_9("div", {
            className: `${local_98798dac.settingItem} ${local_98798dac.clickable}`,
            onClick: () => local_13("soundEnabled", !local_4.soundEnabled),
            children: [
              imported_9("div", {
                className: local_98798dac.settingInfo,
                children: [
                  imported_9("div", {
                    className: `${local_98798dac.settingIcon} ${local_98798dac.blue}`,
                    children: imported_9(local_eb61682a, {
                      size: 20,
                    }),
                  }),
                  imported_9("div", {
                    className: local_98798dac.settingText,
                    children: [
                      imported_9("span", {
                        className: local_98798dac.settingTitle,
                        children: "Уведомления со звуком",
                      }),
                      imported_9("span", {
                        className: local_98798dac.settingDescription,
                        children: "Воспроизводить звуки уведомлений",
                      }),
                    ],
                  }),
                ],
              }),
              imported_9(fn_9e1dab18, {
                checked: local_4.soundEnabled,
                onChange: (arg) => local_13("soundEnabled", arg),
              }),
            ],
          }),
        ],
      }),
      imported_9("div", {
        className: local_98798dac.section,
        children: [
          imported_9("div", {
            className: local_98798dac.sectionTitle,
            children: "Сообщения",
          }),
          imported_9("div", {
            className: `${local_98798dac.settingItem} ${local_98798dac.clickable}`,
            onClick: () => local_13("messages", !local_4.messages),
            children: [
              imported_9("div", {
                className: local_98798dac.settingInfo,
                children: [
                  imported_9("div", {
                    className: `${local_98798dac.settingIcon} ${local_98798dac.blue}`,
                    children: imported_9(local_8b78497b, {
                      size: 20,
                    }),
                  }),
                  imported_9("div", {
                    className: local_98798dac.settingText,
                    children: [
                      imported_9("span", {
                        className: local_98798dac.settingTitle,
                        children: "Новые сообщения",
                      }),
                      imported_9("span", {
                        className: local_98798dac.settingDescription,
                        children:
                          "Всплывающие уведомления о новых сообщениях на сайте",
                      }),
                    ],
                  }),
                ],
              }),
              imported_9(fn_9e1dab18, {
                checked: local_4.messages,
                onChange: (arg) => local_13("messages", arg),
              }),
            ],
          }),
        ],
      }),
      imported_9("div", {
        className: local_98798dac.section,
        children: [
          imported_9("div", {
            className: local_98798dac.sectionTitle,
            children: "Пользователи",
          }),
          imported_9("div", {
            className: `${local_98798dac.settingItem} ${local_98798dac.clickable}`,
            onClick: () => local_13("follows", !local_4.follows),
            children: [
              imported_9("div", {
                className: local_98798dac.settingInfo,
                children: [
                  imported_9("div", {
                    className: `${local_98798dac.settingIcon} ${local_98798dac.blue}`,
                    children: imported_9(local_c1f17bb2, {
                      size: 20,
                    }),
                  }),
                  imported_9("div", {
                    className: local_98798dac.settingText,
                    children: [
                      imported_9("span", {
                        className: local_98798dac.settingTitle,
                        children: "Подписки",
                      }),
                      imported_9("span", {
                        className: local_98798dac.settingDescription,
                        children: "Уведомления о подписках и запросах в друзья",
                      }),
                    ],
                  }),
                ],
              }),
              imported_9(fn_9e1dab18, {
                checked: local_4.follows,
                onChange: (arg) => local_13("follows", arg),
              }),
            ],
          }),
          imported_9("div", {
            className: `${local_98798dac.settingItem} ${local_98798dac.clickable}`,
            onClick: () => local_13("wallPosts", !local_4.wallPosts),
            children: [
              imported_9("div", {
                className: local_98798dac.settingInfo,
                children: [
                  imported_9("div", {
                    className: `${local_98798dac.settingIcon} ${local_98798dac.blue}`,
                    children: imported_9(local_8b78497b, {
                      size: 20,
                    }),
                  }),
                  imported_9("div", {
                    className: local_98798dac.settingText,
                    children: [
                      imported_9("span", {
                        className: local_98798dac.settingTitle,
                        children: "Посты на стене",
                      }),
                      imported_9("span", {
                        className: local_98798dac.settingDescription,
                        children: "Уведомления о новых постах на вашей стене",
                      }),
                    ],
                  }),
                ],
              }),
              imported_9(fn_9e1dab18, {
                checked: local_4.wallPosts,
                onChange: (arg) => local_13("wallPosts", arg),
              }),
            ],
          }),
        ],
      }),
      imported_9("div", {
        className: local_98798dac.section,
        children: [
          imported_9("div", {
            className: local_98798dac.sectionTitle,
            children: "Посты",
          }),
          imported_9("div", {
            className: `${local_98798dac.settingItem} ${local_98798dac.clickable}`,
            onClick: () => local_13("reactions", !local_4.reactions),
            children: [
              imported_9("div", {
                className: local_98798dac.settingInfo,
                children: [
                  imported_9("div", {
                    className: `${local_98798dac.settingIcon} ${local_98798dac.red}`,
                    children: imported_9(local_a008ba72, {
                      size: 20,
                    }),
                  }),
                  imported_9("div", {
                    className: local_98798dac.settingText,
                    children: [
                      imported_9("span", {
                        className: local_98798dac.settingTitle,
                        children: "Лайки и реакции",
                      }),
                      imported_9("span", {
                        className: local_98798dac.settingDescription,
                        children:
                          "Уведомления о реакциях на ваши посты и комментарии",
                      }),
                    ],
                  }),
                ],
              }),
              imported_9(fn_9e1dab18, {
                checked: local_4.reactions,
                onChange: (arg) => local_13("reactions", arg),
              }),
            ],
          }),
          imported_9("div", {
            className: `${local_98798dac.settingItem} ${local_98798dac.clickable}`,
            onClick: () => local_13("replies", !local_4.replies),
            children: [
              imported_9("div", {
                className: local_98798dac.settingInfo,
                children: [
                  imported_9("div", {
                    className: `${local_98798dac.settingIcon} ${local_98798dac.blue}`,
                    children: imported_9(local_8b78497b, {
                      size: 20,
                    }),
                  }),
                  imported_9("div", {
                    className: local_98798dac.settingText,
                    children: [
                      imported_9("span", {
                        className: local_98798dac.settingTitle,
                        children: "Комментарии и ответы",
                      }),
                      imported_9("span", {
                        className: local_98798dac.settingDescription,
                        children: "Уведомления о новых комментариях и ответах",
                      }),
                    ],
                  }),
                ],
              }),
              imported_9(fn_9e1dab18, {
                checked: local_4.replies,
                onChange: (arg) => local_13("replies", arg),
              }),
            ],
          }),
          imported_9("div", {
            className: `${local_98798dac.settingItem} ${local_98798dac.clickable}`,
            onClick: () => local_13("mentions", !local_4.mentions),
            children: [
              imported_9("div", {
                className: local_98798dac.settingInfo,
                children: [
                  imported_9("div", {
                    className: `${local_98798dac.settingIcon} ${local_98798dac.purple}`,
                    children: imported_9(local_a6568a5b, {
                      size: 20,
                    }),
                  }),
                  imported_9("div", {
                    className: local_98798dac.settingText,
                    children: [
                      imported_9("span", {
                        className: local_98798dac.settingTitle,
                        children: "Упоминания",
                      }),
                      imported_9("span", {
                        className: local_98798dac.settingDescription,
                        children: "Уведомления когда вас упоминают в постах",
                      }),
                    ],
                  }),
                ],
              }),
              imported_9(fn_9e1dab18, {
                checked: local_4.mentions,
                onChange: (arg) => local_13("mentions", arg),
              }),
            ],
          }),
        ],
      }),
    ],
  });
});
const local_e5e89392 = imported_25(function (
  { onDirtyChange: arg, onSavingChange: arg_2 },
  arg_3,
) {
  const [local, local_2] = imported_11({
    isPrivate: false,
    whoCanPostOnWall: "everyone",
    whoCanSeeMyPostReactions: "everyone",
    whoCanMessageMe: "everyone",
    showLastSeen: true,
  });
  const [local_3, local_4] = imported_11(null);
  const [local_5, local_6] = imported_11(false);
  const [useSettingsStore, local_7] = imported_11(false);
  const [local_8, local_9] = imported_11(false);
  const [local_10, local_11] = imported_11(false);
  const [local_12, local_13] = imported_11([]);
  const [local_14, local_15] = imported_11(null);
  const [local_16, local_17] = imported_11(true);
  const [local_18, local_19] = imported_11(false);
  const [local_20, local_21] = imported_11(false);
  imported_13(() => {
    local_22();
    if (!local_20) {
      local_23();
    }
  }, []);
  imported_13(() => {
    arg(local_5);
  }, [local_5]);
  imported_13(() => {
    arg_2(useSettingsStore);
  }, [useSettingsStore]);
  const local_22 = async () => {
    if (!local_10) {
      local_9(true);
    }
    try {
      const local = await imported_3.getPrivacySettings();
      const local_2 = {
        isPrivate: local.isPrivate ?? false,
        whoCanPostOnWall: local.whoCanPostOnWall ?? "everyone",
        whoCanSeeMyPostReactions: local.whoCanSeeMyPostReactions ?? "everyone",
        whoCanMessageMe: local.whoCanMessageMe ?? "everyone",
        showLastSeen: local.showLastSeen ?? true,
      };
      local_2(local_2);
      local_4(local_2);
      local_6(false);
      local_11(true);
    } catch (error) {
      console.error("Failed to load privacy settings:", error);
    } finally {
      local_9(false);
    }
  };
  const local_23 = async (arg) => {
    if (!local_18) {
      local_19(true);
      try {
        const local = await imported_53.getBlockedUsers({
          cursor: arg,
          limit: 20,
        });
        local_13(arg ? (arg) => [...arg, ...local.users] : local.users);
        local_15(local.nextCursor);
        local_17(local.hasMore);
        local_21(true);
      } catch (error) {
        console.error("Failed to load blocked users:", error);
      } finally {
        local_19(false);
      }
    }
  };
  const local_24 = async (arg) => {
    try {
      await imported_53.unblockUser(arg);
      local_13((arg) => arg.filter((arg) => arg.id !== arg));
      imported_31.success("Пользователь разблокирован");
    } catch (error) {
      console.error("Failed to unblock user:", error);
      imported_31.error("Не удалось разблокировать пользователя");
    }
  };
  const local_25 = () => {
    if (local_16 && local_14) {
      local_23(local_14);
    }
  };
  const local_26 = (arg, arg_2) => {
    const local = {
      ...local,
      [arg]: arg_2,
    };
    local_2(local);
    if (local_3) {
      const local = Object.keys(local).some(
        (arg) => local[arg] !== local_3[arg],
      );
      local_6(local);
    }
  };
  const local_27 = async () => {
    if (!(!local_5 || useSettingsStore)) {
      local_7(true);
      try {
        await imported_3.updatePrivacySettings({
          whoCanPostOnWall: local.whoCanPostOnWall,
          whoCanSeeMyPostReactions: local.whoCanSeeMyPostReactions,
          whoCanMessageMe: local.whoCanMessageMe,
          showLastSeen: local.showLastSeen,
        });
        local_4({
          ...local,
        });
        local_6(false);
        imported_31.success("Настройки приватности сохранены");
      } catch (error) {
        console.error("Failed to save privacy settings:", error);
        imported_31.error("Не удалось сохранить настройки");
      } finally {
        local_7(false);
      }
    }
  };
  const GiftSubscriptionModal = () => {
    if (local_3) {
      local_2({
        ...local_3,
      });
      local_6(false);
    }
  };
  imported_28(arg_3, () => ({
    save: local_27,
    discard: GiftSubscriptionModal,
  }));
  return imported_9(imported_14, {
    children: [
      imported_9("h2", {
        className: local_98798dac.contentTitle,
        children: "Приватность",
      }),
      local_10 &&
        imported_9("div", {
          className: local_98798dac.section,
          children: [
            imported_9("div", {
              className: local_98798dac.settingItem,
              children: [
                imported_9("div", {
                  className: local_98798dac.settingInfo,
                  children: imported_9("div", {
                    className: local_98798dac.settingText,
                    children: [
                      imported_9("span", {
                        className: local_98798dac.settingTitle,
                        children: "Стена",
                      }),
                      imported_9("span", {
                        className: local_98798dac.settingDescription,
                        children: "Кто может писать на вашей стене",
                      }),
                    ],
                  }),
                }),
                imported_9(fn_ad40a75b, {
                  value: local.whoCanPostOnWall,
                  options: local_341987ca,
                  onChange: (arg) => local_26("whoCanPostOnWall", arg),
                }),
              ],
            }),
            imported_9("div", {
              className: local_98798dac.settingItem,
              children: [
                imported_9("div", {
                  className: local_98798dac.settingInfo,
                  children: imported_9("div", {
                    className: local_98798dac.settingText,
                    children: [
                      imported_9("span", {
                        className: local_98798dac.settingTitle,
                        children: "Лайки",
                      }),
                      imported_9("span", {
                        className: local_98798dac.settingDescription,
                        children: "Кто может видеть ваши лайкнутые посты",
                      }),
                    ],
                  }),
                }),
                imported_9(fn_ad40a75b, {
                  value: local.whoCanSeeMyPostReactions,
                  options: local_341987ca,
                  onChange: (arg) => local_26("whoCanSeeMyPostReactions", arg),
                }),
              ],
            }),
            imported_9("div", {
              className: local_98798dac.settingItem,
              children: [
                imported_9("div", {
                  className: local_98798dac.settingInfo,
                  children: imported_9("div", {
                    className: local_98798dac.settingText,
                    children: [
                      imported_9("span", {
                        className: local_98798dac.settingTitle,
                        children: "Сообщения",
                      }),
                      imported_9("span", {
                        className: local_98798dac.settingDescription,
                        children: "Кто может писать вам сообщения",
                      }),
                    ],
                  }),
                }),
                imported_9(fn_ad40a75b, {
                  value: local.whoCanMessageMe,
                  options: local_6c3e9196,
                  onChange: (arg) => local_26("whoCanMessageMe", arg),
                }),
              ],
            }),
            imported_9("div", {
              className: `${local_98798dac.settingItem} ${local_98798dac.clickable}`,
              onClick: () => local_26("showLastSeen", !local.showLastSeen),
              children: [
                imported_9("div", {
                  className: local_98798dac.settingInfo,
                  children: imported_9("div", {
                    className: local_98798dac.settingText,
                    children: [
                      imported_9("span", {
                        className: local_98798dac.settingTitle,
                        children: "Онлайн-статус",
                      }),
                      imported_9("span", {
                        className: local_98798dac.settingDescription,
                        children:
                          "Показывать онлайн и время визита. При отключении точный статус других тоже скрыт.",
                      }),
                    ],
                  }),
                }),
                imported_9(fn_9e1dab18, {
                  checked: local.showLastSeen,
                  onChange: (arg) => local_26("showLastSeen", arg),
                }),
              ],
            }),
          ],
        }),
      imported_9("div", {
        className: local_98798dac.section,
        children: [
          imported_9("div", {
            className: local_98798dac.sectionTitle,
            children: "Чёрный список",
          }),
          local_18 && !local_20
            ? imported_9(imported_37, {})
            : local_20
              ? imported_9(imported_14, {
                  children:
                    local_12.length === 0
                      ? imported_9("div", {
                          className: local_98798dac.emptyBlocklist,
                          children: "Чёрный список пуст",
                        })
                      : imported_9("div", {
                          className: local_98798dac.blockedUsersList,
                          children: [
                            local_12.map((arg) =>
                              imported_9(
                                "div",
                                {
                                  className: local_98798dac.blockedUserItem,
                                  children: [
                                    imported_9(imported_56, {
                                      src: arg.avatar,
                                      alt: arg.displayName,
                                      size: "sm",
                                    }),
                                    imported_9("div", {
                                      className: local_98798dac.blockedUserInfo,
                                      children: [
                                        imported_9("span", {
                                          className:
                                            local_98798dac.blockedUserName,
                                          children: arg.displayName,
                                        }),
                                        arg.username &&
                                          imported_9("span", {
                                            className:
                                              local_98798dac.blockedUserUsername,
                                            children: ["@", arg.username],
                                          }),
                                      ],
                                    }),
                                    imported_9(imported_36, {
                                      size: "sm",
                                      variant: "secondary",
                                      onClick: () => local_24(arg.id),
                                      children: "Разблокировать",
                                    }),
                                  ],
                                },
                                arg.id,
                              ),
                            ),
                            local_16 &&
                              imported_9(imported_36, {
                                variant: "secondary",
                                onClick: local_25,
                                disabled: local_18,
                                loading: local_18,
                                children: "Загрузить ещё",
                              }),
                          ],
                        }),
                })
              : null,
        ],
      }),
    ],
  });
});
const local_efab4349 = "yr26_X5Don-Sl";
const local_d4fc3b70 = "yr26_Q74tSMoF";
const local_00855a31 = "yr26_sNXyPX4v";
const local_5770e177 = "yr26_YvwCxUMB";
const local_621535a4 = "yr26_Txc2-Igk";
const local_ffb5efc2 = "yr26_rCHgYfxu";
const local_22d56913 = "yr26_q9lrAAaW";
const local_b13cd586 = {
  note: local_efab4349,
  nicknameRow: local_d4fc3b70,
  error: local_00855a31,
  avatarRow: local_5770e177,
  avatarPreview: local_621535a4,
  avatarActions: local_ffb5efc2,
  danger: local_22d56913,
};
async function fn_a0727a08(arg) {
  const [local, local_2, local_3] = await Promise.allSettled(arg);
  const local_4 = [local, local_2, local_3].filter(
    (arg) => arg.status === "rejected",
  ).length;
  return {
    profile: local.status === "fulfilled" ? local.value : null,
    nicknames: local_2.status === "fulfilled" ? local_2.value : null,
    avatar: local_3.status === "fulfilled" ? local_3.value : null,
    failed: local_4,
  };
}
function fn_1452be33() {
  const local = imported_30()?.id;
  const [local_2, local_3] = imported_11(null);
  const [local_4, local_5] = imported_11(null);
  const [local_6, local_7] = imported_11(null);
  const [local_8, local_9] = imported_11(false);
  const [local_10, useSettingsStore] = imported_11(true);
  const [local_11, local_12] = imported_11(false);
  const [local_13, local_14] = imported_11("");
  const local_15 = imported_16(async () => {
    if (local) {
      useSettingsStore(true);
      local_14("");
      try {
        const local = await fn_a0727a08([
          imported_54.profile(local),
          imported_54.nicknames(),
          imported_54.profileAvatar(),
        ]);
        local_3(local.profile);
        local_5(local.nicknames);
        local_7(local.avatar);
        if (local.failed === 3) {
          local_14("Не удалось загрузить настройки ивента.");
        } else if (local.failed > 0) {
          local_14("Часть настроек не загрузилась.");
        }
      } finally {
        useSettingsStore(false);
      }
    }
  }, [local]);
  imported_13(() => {
    local_15();
  }, [local_15]);
  const local_16 = async (arg) => {
    if (!(!local || !local_2?.curtains.hasCurtains || local_11)) {
      local_12(true);
      try {
        await imported_54.setCurtains(local, arg);
        local_3(
          (arg) =>
            arg && {
              ...arg,
              curtains: {
                ...arg.curtains,
                closed: arg,
              },
            },
        );
        imported_55(local);
        imported_31.success(arg ? "Шторы задёрнуты" : "Шторы открыты");
      } catch {
        imported_31.error("Не удалось изменить положение штор");
      } finally {
        local_12(false);
      }
    }
  };
  const local_17 = async (arg) => {
    if (!local || !local_4 || local_11) {
      return;
    }
    const local = arg || null;
    if (local !== local_4.active) {
      local_12(true);
      try {
        const local = await imported_54.setActiveNickname(local);
        local_5(
          (arg) =>
            arg && {
              ...arg,
              active: local.nickname,
            },
        );
        window.dispatchEvent(
          new CustomEvent("event-nickname-changed", {
            detail: {
              userId: local,
              label: local.nickname,
            },
          }),
        );
        imported_55(local);
        imported_31.success(
          local.nickname ? "Кликуха выбрана" : "Кликуха снята",
        );
      } catch {
        imported_31.error("Не удалось сменить кликуху");
      } finally {
        local_12(false);
      }
    }
  };
  const local_18 = async () => {
    if (!(!local_6?.active || local_11)) {
      local_12(true);
      try {
        await imported_54.removeProfileAvatar();
        local_7(
          (arg) =>
            arg && {
              ...arg,
              active: null,
            },
        );
        await imported_17.getState().fetchProfile();
        if (local) {
          const local = imported_17.getState().profile;
          if (local?.id === local) {
            imported_49
              .getState()
              .replaceAuthorAvatar(local, local.avatar ?? null);
          }
          imported_55(local);
        }
        imported_31.success("Аватарка удалена");
      } catch (error) {
        imported_31.error("Не удалось удалить аватарку");
        throw error;
      } finally {
        local_12(false);
      }
    }
  };
  const local_19 = local_2?.curtains;
  const local_20 = [
    {
      value: "",
      label: "Без кликухи",
    },
    ...(local_4?.owned ?? []).map((arg) => ({
      value: arg,
      label: arg.toLocaleLowerCase("ru-RU"),
    })),
  ];
  return imported_9(imported_14, {
    children: [
      imported_9("h2", {
        className: local_98798dac.contentTitle,
        children: "Ивент",
      }),
      local_10 &&
        imported_9("p", {
          className: local_b13cd586.note,
          children: "Загрузка настроек…",
        }),
      local_13 &&
        imported_9("div", {
          className: local_b13cd586.error,
          role: "alert",
          children: [
            imported_9("span", {
              children: local_13,
            }),
            imported_9("button", {
              type: "button",
              onClick: () => {
                local_15();
              },
              children: "Повторить",
            }),
          ],
        }),
      !local_10 &&
        (local_2 || local_4 || local_6) &&
        imported_9("div", {
          className: local_98798dac.section,
          children: [
            local_2 &&
              imported_9(imported_14, {
                children: [
                  imported_9("div", {
                    className: local_98798dac.settingItem,
                    children: [
                      imported_9("div", {
                        className: local_98798dac.settingInfo,
                        children: imported_9("div", {
                          className: local_98798dac.settingText,
                          children: [
                            imported_9("span", {
                              className: local_98798dac.settingTitle,
                              children: "Задёрнуть шторы",
                            }),
                            imported_9("span", {
                              className: local_98798dac.settingDescription,
                              children: "Гости увидят полотно вместо профиля",
                            }),
                          ],
                        }),
                      }),
                      imported_9(fn_9e1dab18, {
                        checked: local_19?.closed ?? false,
                        disabled: !local_19?.hasCurtains || local_11,
                        onChange: (arg) => {
                          local_16(arg);
                        },
                      }),
                    ],
                  }),
                  !local_19?.hasCurtains &&
                    imported_9("p", {
                      className: local_b13cd586.note,
                      children:
                        "Шторы можно закрывать, когда сбор достигнет 100 мелков.",
                    }),
                ],
              }),
            local_4 &&
              local_4.owned.length > 0 &&
              imported_9("div", {
                className: `${local_98798dac.settingItem} ${local_b13cd586.nicknameRow}`,
                children: [
                  imported_9("div", {
                    className: local_98798dac.settingInfo,
                    children: imported_9("div", {
                      className: local_98798dac.settingText,
                      children: [
                        imported_9("span", {
                          className: local_98798dac.settingTitle,
                          children: "Кликуха",
                        }),
                        imported_9("span", {
                          className: local_98798dac.settingDescription,
                          children: "Золотом после имени в профиле",
                        }),
                      ],
                    }),
                  }),
                  imported_9(fn_ad40a75b, {
                    value: local_4.active ?? "",
                    options: local_20,
                    disabled: local_11,
                    onChange: (arg) => {
                      local_17(arg);
                    },
                  }),
                ],
              }),
            local_6?.active &&
              imported_9("div", {
                className: `${local_98798dac.settingItem} ${local_b13cd586.avatarRow}`,
                children: [
                  imported_9("div", {
                    className: local_98798dac.settingInfo,
                    children: [
                      imported_9("img", {
                        className: local_b13cd586.avatarPreview,
                        src: local_6.active.url,
                        alt: "Текущая аватарка",
                      }),
                      imported_9("div", {
                        className: local_98798dac.settingText,
                        children: [
                          imported_9("span", {
                            className: local_98798dac.settingTitle,
                            children: "Аватарка",
                          }),
                          imported_9("span", {
                            className: local_98798dac.settingDescription,
                            children: "Своя картинка установлена",
                          }),
                        ],
                      }),
                    ],
                  }),
                  imported_9("div", {
                    className: local_b13cd586.avatarActions,
                    children: imported_9("button", {
                      type: "button",
                      className: local_b13cd586.danger,
                      disabled: local_11,
                      onClick: () => local_9(true),
                      children: "Удалить",
                    }),
                  }),
                ],
              }),
          ],
        }),
      local_8 &&
        imported_9(fn_a0e3d540, {
          title: "Удалить аватарку?",
          message:
            "В профиле снова появится ваш эмодзи. Потраченное право установки не вернётся.",
          confirmText: "Удалить",
          danger: true,
          onConfirm: local_18,
          onClose: () => local_9(false),
        }),
    ],
  });
}
const local_f81543a8 = [
  {
    id: "account",
    icon: local_6ffff459,
    label: "Аккаунт",
    color: "#3b82f6",
  },
  {
    id: "payment",
    icon: local_840b6115,
    label: "Оплата",
    color: "#34c759",
  },
  {
    id: "appearance",
    icon: imported_50,
    label: "Оформление",
    color: "#8b5cf6",
  },
  {
    id: "security",
    icon: local_8b255c95,
    label: "Безопасность",
    color: "#ef4444",
  },
  {
    id: "privacy",
    icon: local_fb3663a3,
    label: "Приватность",
    color: "#f59e0b",
  },
  {
    id: "notifications",
    icon: local_d58fc756,
    label: "Уведомления",
    color: "#ec4899",
  },
  {
    id: "event",
    icon: imported_50,
    label: "Ивент",
    color: "#a855f7",
  },
];
export function fn_ddd2893f({ onClose: arg }) {
  const local = imported_47();
  const local_2 = local_f81543a8.filter(
    (arg) => arg.id !== "event" || local.status === "allowed",
  );
  const local_3 = imported_27();
  const [local_4, local_5] = imported_11("account");
  imported_13(() => {
    if (local.status !== "allowed" && local_4 === "event") {
      local_5("account");
    }
  }, [local.status, local_4]);
  const [local_6, local_7] = imported_11(false);
  const [local_8, local_9] = imported_11(false);
  const [useSettingsStore, local_10] = imported_11({});
  const [local_11, local_12] = imported_11({});
  const local_13 = imported_12(null);
  const local_14 = imported_12(null);
  const local_15 = imported_12(null);
  const local_16 = Object.values(useSettingsStore).some(Boolean);
  const local_17 = Object.values(local_11).some(Boolean);
  const local_18 = imported_16(
    (arg) => (arg) => {
      local_10((arg) => ({
        ...arg,
        [arg]: arg,
      }));
    },
    [],
  );
  const local_19 = imported_16(
    (arg) => (arg) => {
      local_12((arg) => ({
        ...arg,
        [arg]: arg,
      }));
    },
    [],
  );
  const local_20 = async () => {
    const local = [];
    if (useSettingsStore.account) {
      local.push(local_13.current?.save() ?? Promise.resolve());
    }
    if (useSettingsStore.notifications) {
      local.push(local_14.current?.save() ?? Promise.resolve());
    }
    if (useSettingsStore.privacy) {
      local.push(local_15.current?.save() ?? Promise.resolve());
    }
    await Promise.all(local);
  };
  const local_21 = (arg) => {
    if (arg !== local_4) {
      local_10({});
      local_5(arg);
    }
  };
  const local_22 = (arg) => {
    local_10({});
    local_5(arg);
    local_7(true);
  };
  const local_23 = () => {
    local_10({});
    local_7(false);
  };
  const local_24 = () => {
    arg();
  };
  const local_25 = () => {
    switch (local_4) {
      case "account":
        return imported_9(local_776f5c82, {
          ref: local_13,
          onDirtyChange: local_18("account"),
          onSavingChange: local_19("account"),
          onClose: arg,
        });
      case "payment":
        return imported_9(fn_fe48801b, {});
      case "appearance":
        return imported_9(fn_92ca2ba3, {});
      case "security":
        return imported_9(fn_b711fdc2, {
          onChangePassword: () => local_9(true),
        });
      case "notifications":
        return imported_9(local_15ce9003, {
          ref: local_14,
          onDirtyChange: local_18("notifications"),
          onSavingChange: local_19("notifications"),
        });
      case "privacy":
        return imported_9(local_e5e89392, {
          ref: local_15,
          onDirtyChange: local_18("privacy"),
          onSavingChange: local_19("privacy"),
        });
      case "event":
        if (local.status === "allowed") {
          return imported_9(fn_1452be33, {});
        }
        return null;
    }
  };
  if (local_8) {
    return imported_9(fn_2572ab35, {
      onClose: arg,
      onBack: () => local_9(false),
    });
  }
  const local_26 = local_16
    ? imported_9("div", {
        className: local_98798dac.actionBar,
        children: [
          imported_9(imported_36, {
            variant: "secondary",
            onClick: local_24,
            children: "Отмена",
          }),
          imported_9(imported_36, {
            variant: "primary",
            onClick: local_20,
            disabled: local_17,
            loading: local_17,
            children: "Сохранить",
          }),
        ],
      })
    : null;
  return imported_9(imported_38, {
    onClose: local_24,
    frameless: true,
    size: "wide",
    className: local_98798dac.modalContainer,
    children: imported_9("div", {
      className: local_98798dac.settingsModal,
      children: local_3
        ? imported_9("div", {
            className: `${local_98798dac.mobilePager} ${local_6 ? local_98798dac.detailOpen : ""}`,
            children: [
              imported_9("div", {
                className: local_98798dac.mobileScreen,
                children: [
                  imported_9("div", {
                    className: local_98798dac.mobileMenuTitle,
                    children: "Настройки",
                  }),
                  imported_9("nav", {
                    className: local_98798dac.mobileMenu,
                    children: [
                      local_2.map((arg) =>
                        imported_9(
                          "button",
                          {
                            type: "button",
                            className: local_98798dac.mobileMenuItem,
                            onClick: () => local_22(arg.id),
                            children: [
                              imported_9("span", {
                                className: local_98798dac.mobileMenuIcon,
                                style: {
                                  background: arg.color,
                                },
                                children: imported_9(arg.icon, {
                                  size: 16,
                                }),
                              }),
                              imported_9("span", {
                                children: arg.label,
                              }),
                              imported_9("span", {
                                className: local_98798dac.mobileMenuChevron,
                                children: imported_9(imported_35, {
                                  size: 18,
                                }),
                              }),
                            ],
                          },
                          arg.id,
                        ),
                      ),
                      imported_9("a", {
                        className: local_98798dac.mobileMenuItem,
                        href: "/legal",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        children: "Правовые документы",
                      }),
                    ],
                  }),
                ],
              }),
              imported_9("div", {
                className: local_98798dac.mobileScreen,
                children: [
                  imported_9("div", {
                    className: local_98798dac.mobileHeader,
                    children: [
                      imported_9("button", {
                        type: "button",
                        className: local_98798dac.mobileBack,
                        onClick: local_23,
                        children: [
                          imported_9(local_2211700d, {
                            size: 22,
                          }),
                          imported_9("span", {
                            children: "Настройки",
                          }),
                        ],
                      }),
                      imported_9("span", {
                        className: local_98798dac.mobileHeaderTitle,
                        children: local_2.find((arg) => arg.id === local_4)
                          ?.label,
                      }),
                    ],
                  }),
                  imported_9("div", {
                    className: local_98798dac.content,
                    children: local_25(),
                  }),
                  local_26,
                ],
              }),
            ],
          })
        : imported_9(imported_14, {
            children: [
              imported_9("div", {
                className: local_98798dac.sidebar,
                children: [
                  imported_9("div", {
                    className: local_98798dac.sidebarTitle,
                    children: "Настройки",
                  }),
                  imported_9("nav", {
                    children: local_2.map((arg) =>
                      imported_9(
                        "button",
                        {
                          type: "button",
                          className: `${local_98798dac.navItem} ${local_4 === arg.id ? local_98798dac.active : ""}`,
                          onClick: () => local_21(arg.id),
                          children: [
                            imported_9(arg.icon, {
                              size: 24,
                            }),
                            imported_9("span", {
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
              imported_9("div", {
                className: local_98798dac.contentWrapper,
                children: [
                  imported_9("div", {
                    className: local_98798dac.content,
                    children: local_25(),
                  }),
                  local_26,
                ],
              }),
            ],
          }),
    }),
  });
}
export { GiftSubscriptionModal, subscriptionApi, useSettingsStore };
