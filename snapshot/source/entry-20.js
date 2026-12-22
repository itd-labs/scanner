function fn_31ee8fe6() {
  window.dispatchEvent(new CustomEvent("ne:yatz"));
}
function fn_68d55874() {
  return [...document.querySelectorAll("yt-image-banner-view-model img")];
}
async function fn_417877a1(arg) {
  let local = new Image();
  local.src = arg;
  await local.decode();
  await Promise.all(
    fn_68d55874().map(async (arg) => {
      let local = arg.cloneNode();
      let {
        offsetTop: local_2,
        offsetLeft: local_3,
        offsetWidth: local_4,
        offsetHeight: local_5,
      } = arg;
      local.removeAttribute("srcset");
      local.src = arg;
      Object.assign(local.style, {
        position: "absolute",
        top: `${local_2}px`,
        left: `${local_3}px`,
        width: `${local_4}px`,
        height: `${local_5}px`,
        margin: "0",
      });
      arg.after(local);
      await local.decode().catch(() => {});
      await local.animate(
        [
          {
            opacity: 0,
          },
          {
            opacity: 1,
          },
        ],
        {
          duration: 400,
          easing: "ease-out",
        },
      ).finished;
      arg.removeAttribute("srcset");
      arg.src = arg;
      await arg.decode().catch(() => {});
      local.remove();
    }),
  );
}
function fn_5b849aae(arg) {
  return fn_68d55874().map((arg) => {
    let local = arg();
    local.classList.add("ne-banner-overlay");
    arg.after(local);
    return local;
  });
}
const local_99b9de68 = (arg) => new Promise((arg) => setTimeout(arg, arg));
const local_70e2cb1e = matchMedia("(prefers-reduced-motion: reduce)").matches;
const local_2b0f3a35 = "./assets/banner.jpg";
const local_eaabec5f = "https://yatz.ru/";
function fn_65f7489f() {
  let local = document.createElement("a");
  local.className = "ne-brian-link";
  local.href = local_eaabec5f;
  local.target = "_blank";
  local.rel = "noopener";
  local.setAttribute("aria-label", "Премия YATZ");
  return local;
}
await local_99b9de68(1200);
await fn_417877a1(local_2b0f3a35);
fn_5b849aae(fn_65f7489f);
fn_31ee8fe6();
