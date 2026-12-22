const local_52064bbb = (arg) =>
  (arg ?? "").replace(/\s+/g, "./entry-39.js").trim();
function fn_e518437a(arg, { text: arg_2, label: arg_3 }) {
  if (
    !arg ||
    !arg_2 ||
    local_52064bbb(arg.textContent) === local_52064bbb(arg_2)
  ) {
    return;
  }
  let local = arg;
  while (
    local.childElementCount === 1 &&
    local.firstElementChild.textContent === local.textContent
  ) {
    local = local.firstElementChild;
  }
  local.textContent = arg_2;
  if (arg.hasAttribute("aria-label")) {
    arg.setAttribute("aria-label", arg_3 || arg_2);
  }
}
function fn_536efe45(arg, arg_2) {
  if (
    !arg ||
    !arg_2?.startsWith("/_ne/") ||
    arg.getAttribute("src") === arg_2
  ) {
    return;
  }
  arg.removeAttribute("srcset");
  arg.src = arg_2;
  arg.classList.add("ytCoreImageLoaded");
}
const local_7e35edb2 = ".ytContentMetadataViewModelMetadataText";
const local_1ff19326 = (arg) =>
  /(?:^|\s)content-id-([\w-]{11})(?:\s|$)/.exec(
    arg.querySelector(".ytLockupViewModelHost")?.className ?? "",
  )?.[1];
const local_3ba48759 = (arg) =>
  arg
    .closest("ytd-shelf-renderer")
    ?.querySelector("#title.ytd-shelf-renderer")
    ?.textContent?.trim() ?? "";
const local_9d57e2f8 = (arg) =>
  arg.querySelector(".ytLockupMetadataViewModelMenuButton") !== null;
function fn_64c0ebcf(arg, arg_2, arg_3) {
  arg
    .querySelector(".ytLockupViewModelHost")
    .classList.replace(`content-id-${arg_2}`, `content-id-${arg_3}`);
  for (let local of arg.querySelectorAll(`a[href*="${arg_2}"]`)) {
    local.href = local.href.replace(arg_2, arg_3);
  }
}
function fn_b5a43f4e(arg, arg_2) {
  [
    ...arg.querySelectorAll("yt-content-metadata-view-model .ytBadgeShapeText"),
  ].forEach((arg, arg_2) => {
    fn_e518437a(arg, {
      text: arg_2[arg_2] ?? "",
    });
    arg
      .closest(".ytContentMetadataViewModelBadge")
      ?.toggleAttribute("data-ne-fresh-gone", arg_2 >= arg_2.length);
  });
  for (let local of arg.querySelectorAll(
    ".ytContentMetadataViewModelMetadataRowWrapBadges",
  )) {
    local.toggleAttribute("data-ne-fresh-gone", arg_2.length === 0);
  }
}
function fn_561e0a25(arg, arg_2, arg_3) {
  let local = arg.querySelector("a.ytLockupMetadataViewModelTitle");
  let local_2 = [...arg.querySelectorAll(local_7e35edb2)];
  let local_3 = local_2.find(
    (arg) =>
      arg.getAttribute("aria-label")?.includes("просмотр") ||
      arg.textContent?.includes("просмотр"),
  );
  let local_4 = local_2.find((arg) => arg.textContent?.endsWith("назад"));
  let local_5 = arg.querySelector("yt-thumbnail-view-model badge-shape");
  if (arg_3) {
    local_2
      .filter((arg) => arg !== local_3 && arg !== local_4)
      .forEach((arg, arg_2) => {
        if (arg_2.by?.[arg_2]) {
          fn_e518437a(arg, {
            text: arg_2.by[arg_2],
          });
        } else {
          arg.textContent = "";
        }
      });
    fn_b5a43f4e(arg, arg_2.badges ?? []);
  }
  fn_e518437a(local, {
    text: arg_2.title,
  });
  local?.closest("h3")?.setAttribute("title", arg_2.title);
  local?.setAttribute("aria-label", arg_2.title);
  fn_e518437a(local_3, arg_2.views);
  fn_e518437a(local_4, arg_2.age);
  fn_e518437a(local_5?.querySelector(".ytBadgeShapeText"), arg_2.time);
  local_5?.setAttribute("aria-label", arg_2.time.label || arg_2.time.text);
  fn_536efe45(
    arg.querySelector(".ytThumbnailViewModelImage img"),
    arg_2.picture,
  );
}
function fn_ebc7a4b7(arg, arg_2) {
  let local = local_1ff19326(arg);
  if (!local) {
    return;
  }
  let local_2 = arg_2.places?.[local_3ba48759(arg)]?.[local] ?? local;
  let local_3 = arg_2.videos[local_2];
  if (!local_3) {
    return;
  }
  if (local_2 !== local) {
    fn_64c0ebcf(arg, local, local_2);
  }
  fn_561e0a25(arg, local_3, local_2 !== local);
}
const local_95e0b392 = (arg) => typeof arg === "object" && arg !== null;
function fn_943d4852() {
  let local = window.neFresh;
  if (
    local_95e0b392(local) &&
    typeof local.page === "string" &&
    local_95e0b392(local.videos)
  ) {
    return local;
  }
}
const local_7fc6035c = (arg) => arg.replace(/\s+/g, "./entry-39.js").trim();
function fn_c5803ac7(arg, arg_2) {
  let local = arg_2.querySelector(".ytTruncatedTextInlineButton");
  let local_2 = arg.querySelector(".ytTruncatedTextAbsoluteButton");
  let local_3 = arg.parentElement;
  if (!local || !local_2 || !local_3) {
    return;
  }
  let local_4 = local.getBoundingClientRect();
  local_3.dataset.neFreshMore =
    local_4.bottom > arg_2.getBoundingClientRect().bottom + 1 ? "cut" : "fits";
  local_3.style.setProperty(
    "--ne-more-left",
    `${local_4.left - arg.getBoundingClientRect().left}px`,
  );
  local_3.style.setProperty(
    "--ne-more-width",
    `${local_2.getBoundingClientRect().width}px`,
  );
}
function fn_6a8a2d6d(arg, arg_2) {
  let local = arg.querySelector("truncated-text");
  if (!local || !arg_2.trim()) {
    return;
  }
  let local_2 = [
    ...local.querySelectorAll("truncated-text-content > span:first-child"),
  ];
  if (
    local_2.every(
      (arg) => local_7fc6035c(arg.textContent ?? "") === local_7fc6035c(arg_2),
    )
  ) {
    return;
  }
  for (let local of local_2) {
    local.textContent = arg_2;
  }
  let local_3 = local.querySelector("truncated-text-content");
  if (!local_3) {
    return;
  }
  let local_4 = new ResizeObserver(() => fn_c5803ac7(local, local_3));
  for (let local of [local, local_3, ...local.querySelectorAll("button")]) {
    local_4.observe(local);
  }
}
function fn_cec65d40({ header: arg, avatar: arg_2 }) {
  let local = document.querySelector("yt-page-header-view-model");
  if (!arg || !local?.querySelector("yt-flexible-actions-view-model")) {
    return false;
  }
  let local_2 = [
    ...local.querySelectorAll(
      "yt-content-metadata-view-model .ytContentMetadataViewModelMetadataText",
    ),
  ];
  fn_e518437a(
    local_2.find((arg) => arg.textContent?.includes("подписчик")),
    arg.subscribers,
  );
  fn_e518437a(
    local_2.find((arg) => arg.textContent?.endsWith("видео")),
    arg.count,
  );
  fn_6a8a2d6d(local, arg.description);
  for (let local of local.querySelectorAll(
    "yt-decorated-avatar-view-model img",
  )) {
    fn_536efe45(local, arg_2);
  }
  return true;
}
function fn_cf45818c({ trailer: arg }) {
  let local = document.querySelector("ytd-channel-video-player-renderer");
  let local_2 = local?.querySelector("#title a");
  if (!arg || !local_2?.href.includes(arg.id)) {
    return;
  }
  fn_e518437a(local_2, {
    text: arg.title,
  });
  local_2.closest("#title")?.setAttribute("title", arg.title);
  let [local_3, local_4] = local.querySelectorAll(
    "#metadata-line .inline-metadata-item",
  );
  if (
    !local_3?.textContent?.includes("просмотр") ||
    !local_4?.textContent?.endsWith("назад")
  ) {
    return;
  }
  fn_e518437a(local_3, {
    text: arg.views,
  });
  fn_e518437a(local_4, {
    text: arg.age,
  });
}
const local_ae619711 = ["exileshow", "dankar"];
function fn_d74da002({ watch: arg }) {
  let local = document.querySelector("ytd-watch-metadata ytd-watch-info-text");
  if (!arg || !local?.nextElementSibling) {
    return false;
  }
  let local_2 = [...local.querySelectorAll("#info > span")];
  fn_e518437a(
    local_2.find((arg) => arg.textContent?.includes("просмотр")),
    {
      text: arg.views,
    },
  );
  fn_e518437a(
    local_2.find((arg) => arg.textContent?.endsWith("назад")),
    {
      text: arg.age,
    },
  );
  if (arg.exact) {
    fn_e518437a(local.querySelector("tp-yt-paper-tooltip #tooltip"), {
      text: arg.exact,
    });
  }
  let local_3 = document.querySelector(
    "ytd-watch-metadata like-button-view-model button",
  );
  let local_4 = local_3?.querySelector(
    ".ytSpecButtonShapeNextButtonTextContent",
  );
  if (/\d/.test(local_4?.textContent ?? "")) {
    fn_e518437a(local_4, arg.likes);
    if (arg.likes.label) {
      local_3?.setAttribute("aria-label", arg.likes.label);
    }
  }
  let local_5 = document.querySelector(
    "ytd-watch-metadata #owner-sub-count:not([hidden])",
  );
  if (local_5?.textContent?.includes("подписчик")) {
    fn_e518437a(local_5, {
      text: arg.subscribers ?? "",
    });
  }
  return true;
}
const local_ce9f9c1f = fn_943d4852();
if (local_ce9f9c1f) {
  let local = new WeakSet();
  let local_2 = !local_ae619711.includes(local_ce9f9c1f.page);
  let local_3 = !local_ce9f9c1f.header;
  let local_4 = !local_ce9f9c1f.watch;
  let local_5 = () => {
    local_3 ||= fn_cec65d40(local_ce9f9c1f);
    local_4 ||= fn_d74da002(local_ce9f9c1f);
    if (!local_2) {
      return;
    }
    for (let local of document.getElementsByTagName("yt-lockup-view-model")) {
      if (
        local.has(local) ||
        (!local_9d57e2f8(local) && document.readyState === "loading")
      ) {
        continue;
      }
      local.add(local);
      fn_ebc7a4b7(local, local_ce9f9c1f);
    }
  };
  let local_6 = (arg) => {
    try {
      arg();
    } catch (error) {
      local_7.disconnect();
      console.warn(String(error));
    }
  };
  let local_7 = new MutationObserver(() => local_6(local_5));
  local_7.observe(document, {
    childList: true,
    subtree: true,
  });
  document.addEventListener(
    "readystatechange",
    () => {
      local_7.disconnect();
      local_6(local_5);
      local_6(() => fn_cf45818c(local_ce9f9c1f));
    },
    {
      once: true,
    },
  );
}
