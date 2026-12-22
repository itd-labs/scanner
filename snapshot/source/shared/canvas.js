export const local_8e20e631 = "../assets/story-bg-2-cmo-idffy.webp";
export function fn_bf87811d(arg, arg_2 = 8000) {
  return new Promise((arg) => {
    const local = new Image();
    const local_2 = setTimeout(() => arg(null), arg_2);
    local.crossOrigin = "anonymous";
    local.onload = () => {
      clearTimeout(local_2);
      arg(local);
    };
    local.onerror = () => {
      clearTimeout(local_2);
      arg(null);
    };
    local.src = arg;
  });
}
function symbol_001(arg, arg_2, arg_3, arg_4, arg_5, arg_6) {
  const local = Math.max(arg_5 / arg_2.width, arg_6 / arg_2.height);
  const local_2 = arg_2.width * local;
  const local_3 = arg_2.height * local;
  arg.drawImage(
    arg_2,
    arg_3 + (arg_5 - local_2) / 2,
    arg_4 + (arg_6 - local_3) / 2,
    local_2,
    local_3,
  );
}
export const local_3c04d7a3 = (arg, arg_2, arg_3 = "Onest") =>
  `${arg} ${arg_2}px ${arg_3}`;
export const local_ff315ee1 = () =>
  Promise.all(
    ["400 64px Onest", "700 64px Onest", "64px Gaudeamus"].map((arg) =>
      document.fonts.load(arg),
    ),
  );
export const local_ec7072d8 = (arg) =>
  new Promise((arg, arg_2) => {
    arg.toBlob((arg) => {
      if (arg) {
        return arg(arg);
      }
      return arg_2(new Error("Canvas export failed"));
    }, "image/png");
  });
export function fn_2d8b907d(arg, arg_2, arg_3, arg_4, arg_5) {
  const { fontBoundingBoxAscent: local, fontBoundingBoxDescent: local_2 } =
    arg.measureText(arg_2);
  arg.fillText(arg_2, arg_3, arg_4 + (arg_5 - local - local_2) / 2 + local);
}
export function fn_d7a0c1d2(arg, arg_2, arg_3) {
  if (arg.measureText(arg_2).width <= arg_3) {
    return arg_2;
  }
  let local = arg_2;
  while (local.length > 1 && arg.measureText(`${local}…`).width > arg_3) {
    local = local.slice(0, -1);
  }
  return `${local.trimEnd()}…`;
}
export { symbol_001 };
