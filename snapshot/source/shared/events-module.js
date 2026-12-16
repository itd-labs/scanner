const local_4400c87e = "../assets/bat-c2-kspm25.webp";
const local_b23a0ca3 = "../assets/candle-coa-awzm-v.webp";
const local_86603274 = "../assets/chocolate-bat-dm5-mw-tfh.webp";
const local_6bc4fe23 = "../assets/ear-l-dko1i-uu-e.webp";
const local_863d6cac = "../assets/ear-r-cgus0nj2.webp";
const local_d8ed265c = "../assets/eye-lollipop-unm-vi-tg1.webp";
const local_2682b3ee = "../assets/fire-dywb-k4-ud.webp";
const local_1d02a92f = "../assets/g-face-strain-k980gx-ia.webp";
const local_e4f089ce = "../assets/g-face-surprised-ds-mpn-vze.webp";
const local_52488d6c = "../assets/g-face-weak-9q-hdo-nwc.webp";
const local_459f1a60 = "../assets/hand-grab-b6f-qh9l-w.webp";
const local_1db2c6b6 = "../assets/hand-point-fy9-r8-rqt.webp";
const local_f9bd85f5 = "../assets/puff-cjmv-bp-z.webp";
const local_8fdb5178 = "../assets/toffee-dzo-bv0gr.webp";
const local_2e3d84e9 = "../assets/web-corner-br-b7-5t-hsg.webp";
const local_955c11ec = "../assets/web-corner-dau-ushig.webp";
const local_d41917a9 = "../assets/wolf-fang-csv-fj2-pl.webp";
const local_71c5f32f = "../assets/g-arm-l-dchdhpuo.webp";
const local_10c5c02a = "../assets/g-arm-r-b327-rlwp.webp";
const local_4429bfed = "../assets/g-body-dwwgfl-w5.webp";
const local_5154d32a = "../assets/g-face-blink-bhnz715w.webp";
const local_9b2f8b75 = "../assets/g-face-smirk-dm-kk-q8-ta.webp";
const local_a81fca20 = "../assets/moon-c2-es-ek4k.webp";
const local_45af1bcc = {
  "../assets/bat-2.webp": local_4400c87e,
  "../assets/candle.webp": local_b23a0ca3,
  "../assets/chocolate-bat-2.webp": local_86603274,
  "../assets/ear-l.webp": local_6bc4fe23,
  "../assets/ear-r.webp": local_863d6cac,
  "../assets/eye-lollipop-2.webp": local_d8ed265c,
  "../assets/fire.webp": local_2682b3ee,
  "../assets/g-face-strain.webp": local_1d02a92f,
  "../assets/g-face-surprised.webp": local_e4f089ce,
  "../assets/g-face-weak.webp": local_52488d6c,
  "../assets/hand-grab.webp": local_459f1a60,
  "../assets/hand-point.webp": local_1db2c6b6,
  "../assets/puff.webp": local_f9bd85f5,
  "../assets/toffee-2.webp": local_8fdb5178,
  "../assets/web-corner-br.webp": local_2e3d84e9,
  "../assets/web-corner-2.webp": local_955c11ec,
  "../assets/wolf-fang.webp": local_d41917a9,
};
const local_3bb32479 = {
  "../assets/g-arm-l-2.webp": local_71c5f32f,
  "../assets/g-arm-r-2.webp": local_10c5c02a,
  "../assets/g-body-2.webp": local_4429bfed,
  "../assets/g-face-blink-2.webp": local_5154d32a,
  "../assets/g-face-smirk-2.webp": local_9b2f8b75,
  "../assets/moon-2.webp": local_a81fca20,
};
export const local_e0ce0167 = (arg) => {
  const local =
    local_45af1bcc[`./art/halloween/${arg}`] ?? local_3bb32479[`./art/${arg}`];
  if (!local) {
    throw new Error(`Missing recap Halloween asset: ${arg}`);
  }
  return local;
};
const local_4d444e58 = "yr26_9hkxLY2Q";
const local_f8d370c9 = "yr26_4fKdOPBn";
const local_10595202 = "yr26_Y8ELHez3";
const local_42c2f97e = "yr26_k0-e-1R7";
const local_b8d36ca5 = "yr26_P91H33dF";
const local_d65e8ba2 = "yr26_wBw1-RzC";
const local_4e215f41 = "yr26_6URTyEe0";
const local_ca427474 = "yr26_R0Z0JQZn";
const local_936c94c5 = "yr26_M-glzzzU";
const local_54a3c201 = "yr26_Xelvr9V9";
const local_fc6e3d81 = "yr26_YWWYCxdC";
const local_6ef5e6cc = "yr26_5Y9SbPyA";
const local_4c61d7bc = "yr26_l3j1kQ7Z";
const symbol_001 = {
  notebookText: local_4d444e58,
  paperStroke: local_f8d370c9,
  moonDock: local_10595202,
  returnPanel: local_42c2f97e,
  returnButton: local_b8d36ca5,
  batNotice: local_d65e8ba2,
  chapter: local_4e215f41,
  period: local_ca427474,
  openTour: local_936c94c5,
  merged: local_54a3c201,
  beats: local_fc6e3d81,
  follow: local_6ef5e6cc,
  tourLink: local_4c61d7bc,
};
export { symbol_001 };
