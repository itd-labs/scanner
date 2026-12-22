const local_62faa018 =
  location.hostname.includes("twitch") || location.hostname === "localhost"
    ? "twitch"
    : "youtube";
document.documentElement.dataset.neSite = local_62faa018;
const local_a1e12a9e = new Map();
const local_0f018a95 = [];
const local_0f018a95_2 = [];
function fn_4b0fba6f(arg, arg_2) {
  let local = local_a1e12a9e.get(arg);
  if (!local) {
    local_a1e12a9e.set(arg, (local = new Map()));
  }
  if (!local.has(arg_2)) {
    local.set(arg_2, arg.getAttribute(arg_2));
  }
}
function fn_deb95e2d(arg, arg_2, arg_3) {
  if (!arg || arg.getAttribute(arg_2) === arg_3) {
    return;
  }
  fn_4b0fba6f(arg, arg_2);
  if (arg_3 === null) {
    arg.removeAttribute(arg_2);
  } else {
    arg.setAttribute(arg_2, arg_3);
  }
}
function fn_7e6c0b5d(arg, arg_2, arg_3) {
  fn_deb95e2d(arg, arg_2, arg_3 ? "" : null);
}
function fn_689ccdb7(arg, arg_2, arg_3) {
  if (arg) {
    fn_deb95e2d(
      arg,
      "class",
      arg.className
        .replace(arg_2, arg_3)
        .replace(/\s+/g, "./entry-30.js")
        .trim(),
    );
  }
}
function fn_edc6d4e7(arg, arg_2) {
  if (!arg) {
    return;
  }
  fn_4b0fba6f(arg, "style");
  Object.assign(arg.style, arg_2);
}
function fn_8886e6cf(arg, arg_2) {
  if (!arg || !arg_2 || arg.parentNode === arg_2) {
    return;
  }
  local_0f018a95.push({
    node: arg,
    parent: arg.parentNode,
    next: arg.nextSibling,
  });
  arg_2.appendChild(arg);
}
function fn_d2555347(arg, arg_2) {
  let local = document.createElement(arg);
  local.className = arg_2;
  local_0f018a95_2.push(local);
  return local;
}
function fn_b477ed4a(arg) {
  local_0f018a95_2.push(arg);
}
function fn_84bbead0() {
  for (let {
    node: local,
    parent: local_2,
    next: local_3,
  } of local_0f018a95.reverse()) {
    local_2.insertBefore(local, local_3);
  }
  local_0f018a95.length = 0;
  for (let local of local_0f018a95_2) {
    local.remove();
  }
  local_0f018a95_2.length = 0;
  for (let [local, local_2] of local_a1e12a9e) {
    for (let [local, local_2] of local_2) {
      if (local_2 === null) {
        local.removeAttribute(local);
      } else {
        local.setAttribute(local, local_2);
      }
    }
  }
  local_a1e12a9e.clear();
}
const local_2293605f = (arg) => document.querySelector(arg);
const local_2293605f_2 = (arg) => document.querySelectorAll(arg);
const local_f06debfc = 3;
const local_4f61be47 = ["Главная", "Shorts", "Вы"];
const local_fcbddb60 =
  '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M18.4 7.6 12 14 5.6 7.6 4.2 9l7.8 7.8L19.8 9z"/></svg>';
function fn_0ee49629() {
  let local = local_2293605f("ytd-masthead ytd-topbar-logo-renderer a#logo");
  let local_2 = local_2293605f(
    "yt-page-header-view-model .ytPageHeaderViewModelTitle",
  )?.textContent?.trim();
  if (!local || !local_2) {
    return;
  }
  let local_3 = fn_d2555347("span", "ne-m-topbar-title");
  local_3.textContent = local_2;
  local.append(local_3);
}
function fn_f1e2535c() {
  let local = fn_d2555347("nav", "ne-m-pivot");
  for (let local of local_4f61be47) {
    let local = local_2293605f(
      `#guide ytd-guide-entry-renderer a#endpoint[title="${local}"]`,
    );
    let local_2 = document.createElement("a");
    local_2.className = "ne-m-pivot-tab";
    local_2.href = local?.getAttribute("href") ?? "./site/index.html";
    let local_3 = local?.querySelector("yt-icon")?.cloneNode(true);
    if (local_3) {
      local_2.append(local_3);
    }
    local_2.append(local);
    local.append(local_2);
  }
  document.body.append(local);
}
function fn_faf3de2e() {
  for (let local of local_2293605f_2("ytd-shelf-renderer")) {
    let local = local.querySelector("yt-horizontal-list-renderer #items");
    if (
      !local ||
      local.childElementCount <= local_f06debfc ||
      local.querySelector("ytd-post-renderer, ytm-shorts-lockup-view-model-v2")
    ) {
      continue;
    }
    let local_2 = fn_d2555347("button", "ne-m-expand");
    local_2.innerHTML = local_fcbddb60;
    local_2.addEventListener("click", () =>
      local.toggleAttribute("data-ne-expanded"),
    );
    local.querySelector("#contents")?.after(local_2);
  }
}
function fn_f87d1776() {
  for (let local of local_2293605f_2(
    "ytd-grid-channel-renderer #channel-info #title",
  )) {
    let local = local
      .closest("a")
      ?.getAttribute("href")
      ?.match(/@[^/?]+/)?.[0];
    if (!local) {
      continue;
    }
    let local_2 = fn_d2555347("span", "ne-m-handle");
    local_2.textContent = local;
    local.after(local_2);
  }
  let local = local_2293605f(
    "yt-page-header-view-model .ytPageHeaderViewModelTitle",
  )?.textContent?.trim();
  if (!local) {
    return;
  }
  for (let local of local_2293605f_2(
    ".ytLockupViewModelHost:has(yt-collections-stack) yt-content-metadata-view-model",
  )) {
    let local = fn_d2555347("span", "ne-m-owner");
    local.textContent = `${local} · Плейлист`;
    local.prepend(local);
  }
}
function fn_0dd19bc1() {
  fn_7e6c0b5d(document.documentElement, "data-ne-mobile", true);
  fn_0ee49629();
  fn_f1e2535c();
  fn_faf3de2e();
  fn_f87d1776();
}
const local_f06debfc_2 = 1440;
const local_f06debfc_3 = 600;
const local_f06debfc_4 = 1313;
const local_f06debfc_5 = 792;
const local_eeb70029 = [0, 458, 670, 886, 1098, 1313];
const local_21def58e = [
  "items",
  "posts",
  "slim-items",
  "game-cards",
  "mini-game-cards",
  "channel-items",
];
const local_9458ff3a = {
  1: [1, 1, 1, 1, 1, 1],
  2: [1, 1, 2, 2, 2, 2],
  3: [2, 2, 2, 3, 3, 3],
  4: [2, 2, 4, 4, 4, 4],
  5: [3, 3, 5, 6, 6, 6],
  6: [3, 3, 6, 7, 7, 7],
};
const local_b23c21c1 = [...local_2293605f_2("[guide-persistent-and-visible]")];
const local_23608dd8 =
  '<span class="yt-icon-shape style-scope yt-icon ytSpecIconShapeHost"><div style="width: 100%; height: 100%; display: block; fill: currentcolor;"><svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style="pointer-events: none; display: inherit; width: 100%; height: 100%;"><path d="M11 2a9 9 0 105.641 16.01.966.966 0 00.152.197l3.5 3.5a1 1 0 101.414-1.414l-3.5-3.5a1 1 0 00-.197-.153A8.96 8.96 0 0020 11a9 9 0 00-9-9Zm0 2a7 7 0 110 14 7 7 0 010-14Z"></path></svg></div></span>';
function fn_fdd18c31() {
  let local = local_2293605f("ytd-mini-guide-renderer #items");
  if (!local) {
    return;
  }
  for (let local of [
    ...local_2293605f_2("#guide ytd-guide-entry-renderer a#endpoint[title]"),
  ].slice(0, 4)) {
    let local = fn_d2555347(
      "ytd-mini-guide-entry-renderer",
      "style-scope ytd-mini-guide-renderer",
    );
    let local_2 = document.createElement("a");
    local_2.id = "endpoint";
    local_2.className =
      "yt-simple-endpoint style-scope ytd-mini-guide-entry-renderer";
    local_2.href = local.getAttribute("href") ?? "./site/index.html";
    local_2.title = local.title;
    local_2.setAttribute("aria-label", local.title);
    let local_3 = local.querySelector("yt-icon")?.cloneNode(true);
    if (local_3) {
      local_3.id = "icon";
      local_3.className =
        "guide-icon style-scope ytd-mini-guide-entry-renderer";
      local_2.append(local_3);
    }
    let local_4 = document.createElement("span");
    local_4.className = "title style-scope ytd-mini-guide-entry-renderer";
    local_4.textContent = local.title;
    local_2.append(local_4);
    local.append(local_2);
    local.append(local);
  }
}
function fn_f8e215f0(arg) {
  if (arg === 240) {
    return;
  }
  for (let local of [
    local_2293605f("tp-yt-app-drawer#guide"),
    local_2293605f("tp-yt-app-drawer#guide > #contentContainer"),
  ]) {
    fn_7e6c0b5d(local, "opened", false);
    fn_7e6c0b5d(local, "persistent", false);
  }
  fn_7e6c0b5d(local_2293605f("div#header.ytd-app"), "hidden", false);
  for (let local of local_b23c21c1) {
    fn_7e6c0b5d(local, "guide-persistent-and-visible", false);
    fn_7e6c0b5d(local, "mini-guide-visible", arg === 72);
  }
  let local = local_2293605f("ytd-mini-guide-renderer");
  fn_7e6c0b5d(local, "hidden", arg !== 72);
  fn_7e6c0b5d(local, "disable-upgrade", arg !== 72);
  if (arg === 72) {
    fn_fdd18c31();
  }
}
function fn_af481af3() {
  let local = local_2293605f("#search-button-narrow yt-icon");
  if (!local || local.childElementCount) {
    return;
  }
  local.insertAdjacentHTML("beforeend", local_23608dd8);
  fn_b477ed4a(local.lastElementChild);
}
function fn_d0d447fd(arg, arg_2) {
  let local = local_eeb70029.findLastIndex((arg) => arg - arg_2 >= arg) + 1;
  for (let local of local_2293605f_2(
    "ytd-two-column-browse-results-renderer.grid, ytd-tabbed-page-header.grid",
  )) {
    fn_689ccdb7(local, /\bgrid-\d+-columns\b/, `grid-${local}-columns`);
  }
  if (arg_2 !== 240 || local !== 5) {
    for (let local of local_2293605f_2("ytd-rich-grid-renderer[style]")) {
      fn_4b0fba6f(local, "style");
      local_21def58e.forEach((arg, arg_2) =>
        local.style.setProperty(
          `--ytd-rich-grid-${arg}-per-row`,
          String(local_9458ff3a[local][arg_2]),
        ),
      );
    }
  }
  for (let local of local_2293605f_2(
    "ytd-item-section-renderer.ytd-section-list-renderer",
  )) {
    fn_7e6c0b5d(local, "is-grid-view-enabled", arg < 1000);
  }
}
function fn_904a56a9(arg, arg_2) {
  if (arg_2 < 1024) {
    for (let local of arg.querySelectorAll(
      ".ytContentMetadataViewModelMediumText, .ytAttributionViewModelMediumText, .ytTruncatedTextMediumText",
    )) {
      fn_689ccdb7(
        local,
        /\byt(ContentMetadata|Attribution|TruncatedText)(ViewModel)?MediumText\b/g,
        "",
      );
    }
    for (let local of arg.querySelectorAll(
      "truncated-text [style*='2rem'], truncated-text[style*='2rem']",
    )) {
      let local =
        arg_2 < 600 && local.matches("truncated-text-content")
          ? "3.6rem"
          : "1.8rem";
      fn_deb95e2d(
        local,
        "style",
        local.getAttribute("style").replace(/(?<![\d.])2rem/g, local),
      );
    }
  }
  let local =
    arg_2 < 600 ? "ExtraLarge" : arg_2 < 840 ? "ExtraExtraLarge" : "Giant";
  for (let local of arg.querySelectorAll(
    ".ytSpecAvatarShapeButtonGiant, .ytSpecAvatarShapeAvatarSizeGiant",
  )) {
    fn_689ccdb7(
      local,
      /\b(ytSpecAvatarShapeButton|ytSpecAvatarShapeAvatarSize)Giant\b/,
      `$1${local}`,
    );
  }
  let local_2 = arg.querySelector(
    ".ytPageHeaderViewModelHeadline ~ .ytPageHeaderViewModelHeadlineInfo:empty",
  );
  if (arg_2 < 840 && local_2) {
    if (arg_2 < 600) {
      fn_8886e6cf(
        arg.querySelector(
          ".ytPageHeaderViewModelHeadline .ytPageHeaderViewModelDescription",
        ),
        local_2,
      );
    }
    fn_8886e6cf(
      arg.querySelector(
        ".ytPageHeaderViewModelHeadline .ytPageHeaderViewModelAttribution",
      ),
      local_2,
    );
    let local = arg.querySelector(
      ".ytPageHeaderViewModelHeadline yt-flexible-actions-view-model",
    );
    if (local) {
      let local = fn_d2555347("div", "ytFlexibleActionsViewModelActionRow");
      for (let local of [
        ...local.querySelectorAll(":scope > .ytFlexibleActionsViewModelAction"),
      ]) {
        fn_689ccdb7(local, /$/, " ytFlexibleActionsViewModelActionRowAction");
        fn_8886e6cf(local, local);
      }
      local.append(local);
      fn_689ccdb7(
        local,
        /\b(ytPageHeaderViewModelFlexibleActionsMarginBottom|ytFlexibleActionsViewModelInline)\b/g,
        "",
      );
      fn_8886e6cf(local, local_2);
    }
  }
  if (arg_2 < 600) {
    fn_689ccdb7(
      arg.querySelector(".ytPageHeaderViewModelTitleLarge"),
      /\bytPageHeaderViewModelTitleLarge\b/,
      "ytPageHeaderViewModelTitleMedium",
    );
    fn_689ccdb7(
      arg.querySelector(".ytPageHeaderViewModelContentMetadata"),
      /\bytContentMetadataViewModelInline\b/,
      "",
    );
    for (let local of arg.querySelectorAll(
      ".ytContentMetadataViewModelMetadataRowInline",
    )) {
      fn_689ccdb7(local, /\bytContentMetadataViewModelMetadataRowInline\b/, "");
    }
    for (let local of arg.querySelectorAll(
      ".ytContentMetadataViewModelDelimiterStandalone",
    )) {
      fn_edc6d4e7(local, {
        display: "none",
      });
    }
    let local = arg.querySelector("yt-image-banner-view-model");
    if (
      local &&
      !local.classList.contains("ytImageBannerViewModelSmallInset")
    ) {
      fn_deb95e2d(
        local,
        "class",
        `${local.className} ytImageBannerViewModelSmallInset`,
      );
    }
  }
  fn_55086fbf(arg);
}
function fn_55086fbf(arg) {
  for (let local of arg.querySelectorAll("truncated-text")) {
    let local = local.querySelector(".ytTruncatedTextInlineButton");
    let local_2 = local.querySelector(".ytTruncatedTextAbsoluteButton");
    if (local && local_2?.style.left) {
      fn_edc6d4e7(local_2, {
        left: `${local.getBoundingClientRect().left - local.getBoundingClientRect().left}px`,
      });
    }
  }
}
function fn_fecc54ac() {
  let local = local_2293605f("tp-yt-paper-tabs#tabs #tabsContainer");
  let local_2 = local_2293605f("tp-yt-paper-tabs#tabs #right");
  if (local && local_2 && local.scrollWidth > local.clientWidth + 1) {
    fn_689ccdb7(local_2, /\bhidden\b/, "");
    fn_edc6d4e7(local_2, {
      pointerEvents: "",
    });
  }
}
function fn_4c2251bd(arg) {
  if (arg - 240 >= local_eeb70029[5]) {
    fn_d0d447fd(arg, 240);
  }
  let local = local_2293605f("tp-yt-app-header#header");
  if (local && arg > local_f06debfc_2) {
    fn_edc6d4e7(local_2293605f("#contentContainer.tp-yt-app-header-layout"), {
      paddingTop: `${local.getBoundingClientRect().height}px`,
    });
  }
  let local_2 = document.querySelector("yt-page-header-view-model");
  if (local_2) {
    fn_55086fbf(local_2);
  }
}
function fn_2bf5be41(arg) {
  let local = arg >= local_f06debfc_4 ? 240 : arg >= local_f06debfc_5 ? 72 : 0;
  fn_f8e215f0(local);
  fn_af481af3();
  fn_d0d447fd(arg, local);
  let local_2 = local_2293605f("tp-yt-app-header#header");
  fn_edc6d4e7(local_2, {
    left: `${local}px`,
  });
  let local_3 = document.querySelector("yt-page-header-view-model");
  if (local_3) {
    fn_904a56a9(local_3, arg);
  }
  fn_fecc54ac();
  if (arg < local_f06debfc_3) {
    fn_0dd19bc1();
  }
  if (local_2) {
    fn_edc6d4e7(local_2293605f("#contentContainer.tp-yt-app-header-layout"), {
      paddingTop: `${local_2.getBoundingClientRect().height}px`,
    });
  }
}
function fn_2bd53e7e(arg) {
  let local = local_2293605f(".persistent-player");
  let local_2 = local_2293605f(".channel-root__player");
  let local_3 = local?.offsetParent;
  if (!local || !local_2 || !local_3) {
    return;
  }
  if (!local_2293605f(".channel-root__player--offline")) {
    let local = Math.max(
      local_3.clientWidth / local.offsetWidth,
      local_2.offsetHeight / local.offsetHeight,
    );
    fn_edc6d4e7(local, {
      transformOrigin: "center top",
      transform: `translateX(${(local_3.clientWidth - local.offsetWidth) / 2}px) scale(${local})`,
    });
    return;
  }
  let local_4 = local_2293605f("[data-target='persistent-player-content']");
  if (local_4) {
    let local = local_4.getBoundingClientRect();
    let local_2 = local_3.getBoundingClientRect();
    fn_edc6d4e7(local, {
      left: `${local.left - local_2.left + local_3.scrollLeft}px`,
      top: `${local.top - local_2.top + local_3.scrollTop}px`,
      width: `${local.width}px`,
      height: `${local.height}px`,
    });
  }
  let local_5 = local_2293605f(".channel-root__info");
  if (local_5?.style.marginTop) {
    fn_edc6d4e7(local_5, {
      marginTop: `${local_2.getBoundingClientRect().height - (arg >= 768 ? 16 : 0)}px`,
    });
  }
}
function fn_849ed46a() {
  let local = local_2293605f("tp-yt-app-header#header");
  let local_2 = local?.querySelector("#tabs-container");
  let local_3 = local_2293605f("#masthead-container");
  let local_4 = local?.closest("ytd-browse");
  let local_5 = local_4?.querySelector(":scope > #header");
  if (!local || !local_2 || !local_3 || !local_4 || !local_5?.contains(local)) {
    return;
  }
  let local_6 = getComputedStyle(local).zIndex;
  fn_edc6d4e7(local, {
    position: "relative",
    left: "",
    marginTop: "0px",
    animation: "none",
    transform: "none",
  });
  fn_edc6d4e7(local_2293605f("#contentContainer.tp-yt-app-header-layout"), {
    paddingTop: "0px",
  });
  fn_edc6d4e7(local.querySelector("tp-yt-app-toolbar"), {
    animation: "none",
    backgroundColor: "var(--yt-spec-base-background, #0f0f0f)",
  });
  fn_edc6d4e7(local_4, {
    overflow: "clip",
    minWidth: "0",
  });
  let local_7 =
    local_2.getBoundingClientRect().top - local_5.getBoundingClientRect().top;
  fn_edc6d4e7(local_5, {
    position: "sticky",
    top: `${local_3.getBoundingClientRect().bottom - local_7}px`,
    zIndex: local_6 === "auto" ? "1" : local_6,
  });
}
let local_f06debfc_6 = 0;
function fn_82049d3a() {
  fn_84bbead0();
  let local = window.innerWidth;
  local_f06debfc_6 = local;
  if (local >= local_f06debfc_2) {
    if (local_62faa018 === "youtube") {
      fn_4c2251bd(local);
    }
  } else if (local_62faa018 === "youtube") {
    fn_2bf5be41(local);
  } else {
    fn_2bd53e7e(local);
  }
  if (local_62faa018 === "youtube") {
    fn_849ed46a();
  }
}
let local_9b12006c = false;
function fn_e9862290() {
  if (local_9b12006c) {
    return;
  }
  local_9b12006c = true;
  requestAnimationFrame(() => {
    local_9b12006c = false;
    fn_82049d3a();
  });
}
addEventListener("resize", () => {
  if (
    local_62faa018 === "youtube" &&
    window.innerWidth === local_f06debfc_6 &&
    window.innerWidth < local_f06debfc_3
  ) {
    return;
  }
  fn_e9862290();
});
document.fonts.ready.then(fn_e9862290);
fn_82049d3a();
