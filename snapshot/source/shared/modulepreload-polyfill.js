(function () {
  const local = document.createElement("link").relList;
  if (local && local.supports && local.supports("modulepreload")) {
    return;
  }
  for (const local of document.querySelectorAll('link[rel="modulepreload"]')) {
    fn_2(local);
  }
  new MutationObserver((arg) => {
    for (const local of arg) {
      if (local.type === "childList") {
        for (const local of local.addedNodes) {
          if (local.tagName === "LINK" && local.rel === "modulepreload") {
            fn_2(local);
          }
        }
      }
    }
  }).observe(document, {
    childList: true,
    subtree: true,
  });
  function fn(arg) {
    const local = {};
    if (arg.integrity) {
      local.integrity = arg.integrity;
    }
    if (arg.referrerPolicy) {
      local.referrerPolicy = arg.referrerPolicy;
    }
    if (arg.crossOrigin === "use-credentials") {
      local.credentials = "include";
    } else if (arg.crossOrigin === "anonymous") {
      local.credentials = "omit";
    } else {
      local.credentials = "same-origin";
    }
    return local;
  }
  function fn_2(arg) {
    if (arg.ep) {
      return;
    }
    arg.ep = true;
    const local = fn(arg);
    fetch(arg.href, local);
  }
})();
