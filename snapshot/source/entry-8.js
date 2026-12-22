function fn_4b064ee1(arg) {
  let local = 0;
  let local_2 = 1;
  let local_3 = arg;
  for (let local = 0; local < 20; local++) {
    local_3 = (local + local_2) / 2;
    if (0.15 * local_3 * (1 - local_3) ** 2 + local_3 ** 3 < arg) {
      local = local_3;
    } else {
      local_2 = local_3;
    }
  }
  return 3 * local_3 ** 2 - 2 * local_3 ** 3;
}
const local_44af2897 = (arg) =>
  new URL(`thumbnails/${arg}.jpg`, import.meta.url).href;
function fn_c807c3bb(arg, arg_2) {
  arg.src = arg_2;
  arg.classList.add("ytCoreImageLoaded");
  let local = arg.closest("yt-img-shadow");
  local?.classList.remove("empty");
  local?.setAttribute("loaded", "");
}
function fn_cd5fb7d0(arg) {
  for (let local of arg.querySelectorAll(
    "yt-thumbnail-view-model img:not([src])",
  )) {
    let local = /[?&]v=([\w-]{11})|\/shorts\/([\w-]{11})/.exec(
      local.closest("a")?.getAttribute("href") ?? "",
    );
    if (local) {
      fn_c807c3bb(local, local_44af2897(local[1] ?? local[2]));
    }
  }
  for (let local of arg.querySelectorAll(
    "ytd-grid-channel-renderer #channel-info img:not([src])",
  )) {
    let local = /\/(@[\w.-]+)/.exec(
      local.closest("a")?.getAttribute("href") ?? "",
    );
    if (local) {
      fn_c807c3bb(local, local_44af2897(local[1]));
    }
  }
  let local = arg.querySelector("ytd-post-renderer #author-thumbnail img[src]");
  for (let local of arg.querySelectorAll(
    "ytd-post-renderer #author-thumbnail img:not([src])",
  )) {
    if (local) {
      fn_c807c3bb(local, local.src);
    }
  }
}
function fn_0ca2f1c5(arg) {
  let local = arg.querySelector("#scroll-container");
  let local_2 = arg.querySelector("#items");
  if (!local || !local_2) {
    return;
  }
  fn_cd5fb7d0(arg);
  let local_3 = () => {
    arg.toggleAttribute("at-start", local.scrollLeft <= 8);
    arg.toggleAttribute(
      "at-end",
      local.scrollLeft + local.clientWidth >= local.scrollWidth - 8,
    );
  };
  let local_4 = 0;
  let local_5 = 0;
  let local_6 = (arg) => {
    let [local, local_2] = local_2.children;
    let local_3 =
      local && local_2
        ? local_2.offsetLeft - local.offsetLeft
        : local.clientWidth;
    let local_4 =
      Math.max(1, Math.floor(local.clientWidth / local_3)) * local_3;
    let local_5 = local_5 ? local_4 : local.scrollLeft;
    let local_6 = local.scrollWidth - local.clientWidth;
    local_4 = Math.min(
      local_6,
      Math.max(0, Math.round((local_5 + arg * local_4) / local_3) * local_3),
    );
    let local_7 = local.scrollLeft;
    let local_8 = performance.now();
    cancelAnimationFrame(local_5);
    let local_9 = (arg) => {
      let local = Math.min(1, (arg - local_8) / 150);
      local.scrollLeft = local_7 + (local_4 - local_7) * fn_4b064ee1(local);
      local_5 = local < 1 ? requestAnimationFrame(local_9) : 0;
    };
    local_5 = requestAnimationFrame(local_9);
  };
  arg
    .querySelector("#left-arrow")
    ?.addEventListener("click", () => local_6(-1));
  arg
    .querySelector("#right-arrow")
    ?.addEventListener("click", () => local_6(1));
  local.addEventListener("scroll", local_3, {
    passive: true,
  });
  let local_7 = new ResizeObserver(local_3);
  local_7.observe(local);
  local_7.observe(local_2);
}
document.querySelectorAll("yt-horizontal-list-renderer").forEach(fn_0ca2f1c5);
