const local_fd2c138f = Date.parse("2027-03-01T00:00:00+03:00");
function fn_ba1e5dc8() {
  let local = [...document.querySelectorAll("ytd-guide-section-renderer")].find(
    (arg) =>
      arg.querySelector("#guide-section-title")?.textContent?.trim() ===
      "Другие возможности",
  );
  let local_2 = local?.querySelector(
    "#items > ytd-guide-entry-renderer:last-of-type",
  );
  if (!local_2) {
    return;
  }
  let local_3 = local_2.cloneNode(true);
  let local_4 = local_3.querySelector("a#endpoint");
  let local_5 = local_3.querySelector("yt-formatted-string.title");
  let local_6 = local_3.querySelector("yt-icon.guide-icon");
  if (!local_4 || !local_5 || !local_6) {
    return;
  }
  let local_7 =
    location.pathname
      .replace(/^\/@?/, "")
      .split("./site/index.html")[0]
      ?.toLowerCase() || "home";
  local_4.href = `https://yatz.ru/?utm_source=neyoutube&utm_medium=guide&utm_campaign=${encodeURIComponent(local_7)}`;
  local_4.target = "_blank";
  local_4.rel = "noopener";
  local_4.title = "Премия YATZ";
  local_5.textContent = "Премия YATZ";
  local_6.replaceChildren(
    Object.assign(document.createElement("span"), {
      className: "ne-yg-icon",
    }),
  );
  (local?.querySelector("#items > ytd-guide-entry-renderer") ?? local_2).after(
    local_3,
  );
}
if (Date.now() < local_fd2c138f) {
  fn_ba1e5dc8();
}
