import {
  symbol_008 as imported,
  symbol_011 as imported_2,
  symbol_006 as imported_3,
  symbol_012 as imported_4,
  symbol_020 as imported_5,
  symbol_024 as imported_6,
} from "./anniversary-replay.js";
import "./anniversary-app.js";
import "./contracts.js";
import "./chunk-3d909e8e2e2e.js";
import "./posts-api.js";
import "./post-header-module.js";
import "./assets.js";
import "./werewolf.js";
import "../components/icon-trash.js";
import "./posts-store.js";
import "./comments-store.js";
const local_aad0de78 = 1024 * 1024;
function fn_fc592770(arg) {
  if (arg) {
    return `thumb-${arg}`;
  }
  return "main";
}
const local_202bcdb2 = (arg, arg_2) => `/__filebox/${arg}/${arg_2}/meta`;
const local_f5e95ef6 = (arg, arg_2, arg_3) =>
  `/__filebox/${arg}/${arg_2}/chunk/${arg_3}`;
async function fn_3b23d3ea(arg, arg_2, arg_3) {
  const local = crypto.getRandomValues(new Uint8Array(12));
  const local_2 = await crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv: local,
      additionalData: new TextEncoder().encode(arg_2),
    },
    arg,
    arg_3,
  );
  const local_3 = new Uint8Array(12 + local_2.byteLength);
  local_3.set(local, 0);
  local_3.set(new Uint8Array(local_2), 12);
  return local_3;
}
async function fn_38708fe9(arg, arg_2, arg_3) {
  try {
    const local = new Uint8Array(arg_3);
    const local_2 = await crypto.subtle.decrypt(
      {
        name: "AES-GCM",
        iv: local.slice(0, 12),
        additionalData: new TextEncoder().encode(arg_2),
      },
      arg,
      local.slice(12),
    );
    return new Uint8Array(local_2);
  } catch {
    return null;
  }
}
export async function fn_6bffa2f9(arg, arg_2 = "") {
  try {
    if (typeof caches === "undefined" || !arg) {
      return null;
    }
    const local = imported();
    if (!imported_2(local)) {
      return null;
    }
    const local_2 = fn_fc592770(arg_2);
    const local_3 = await caches.open(imported_3(local));
    const local_4 = await local_3.match(local_202bcdb2(arg, local_2));
    if (!local_4) {
      return null;
    }
    const local_5 = await imported_4(local.namespace);
    const local_6 = await imported_5(
      local_5,
      local_202bcdb2(arg, local_2),
      await local_4.arrayBuffer(),
    );
    if (!local_6) {
      return null;
    }
    const local_7 = [];
    for (let local = 0; local * local_aad0de78 < local_6.total; local++) {
      const local = await local_3.match(local_f5e95ef6(arg, local_2, local));
      if (!local) {
        return null;
      }
      const local_2 = await fn_38708fe9(
        local_5,
        local_f5e95ef6(arg, local_2, local),
        await local.arrayBuffer(),
      );
      if (!local_2) {
        return null;
      }
      local_7.push(local_2);
    }
    if (imported_2(local)) {
      return (
        fn_cf21230d(arg),
        new Blob(
          local_7,
          local_6.mime
            ? {
                type: local_6.mime,
              }
            : undefined,
        )
      );
    }
    return null;
  } catch {
    return null;
  }
}
async function fn_459f7eec(arg, arg_2, arg_3, arg_4, arg_5) {
  if (!imported_2(arg)) {
    return;
  }
  const local = await caches.open(imported_3(arg));
  const local_2 = local_202bcdb2(arg_2, arg_3);
  if (await local.match(local_2)) {
    return;
  }
  const local_3 = await imported_4(arg.namespace);
  for (let local = 0; local * local_aad0de78 < arg_4.size; local++) {
    const local = new Uint8Array(
      await arg_4
        .slice(
          local * local_aad0de78,
          Math.min((local + 1) * local_aad0de78, arg_4.size),
        )
        .arrayBuffer(),
    );
    const local_2 = await fn_3b23d3ea(
      local_3,
      local_f5e95ef6(arg_2, arg_3, local),
      local,
    );
    if (!imported_2(arg)) {
      return;
    }
    await local.put(
      local_f5e95ef6(arg_2, arg_3, local),
      new Response(local_2, {
        headers: {
          "x-bytes": String(local_2.byteLength),
        },
      }),
    );
  }
  const local_4 = await imported_6(local_3, local_2, {
    total: arg_4.size,
    mime: arg_5,
  });
  if (imported_2(arg)) {
    await local.put(
      local_2,
      new Response(local_4, {
        headers: {
          "x-bytes": "0",
        },
      }),
    );
    fn_cf21230d(arg_2);
  }
}
export async function fn_0ab1be73(arg, arg_2, arg_3, arg_4 = imported()) {
  try {
    if (typeof caches === "undefined") {
      return;
    }
    if (imported_2(arg_4)) {
      await fn_459f7eec(arg_4, arg, "main", arg_2, arg_3);
    }
  } catch {}
}
export async function fn_c4ffaf82(arg, arg_2, arg_3 = imported()) {
  try {
    if (typeof caches === "undefined") {
      return;
    }
    const local = atob(arg_2);
    const local_2 = new Uint8Array(local.length);
    for (let local = 0; local < local.length; local++) {
      local_2[local] = local.charCodeAt(local);
    }
    if (imported_2(arg_3)) {
      await fn_459f7eec(
        arg_3,
        arg,
        "thumb-m",
        new Blob([local_2]),
        "image/jpeg",
      );
    }
  } catch {}
}
function fn_cf21230d(arg) {
  const local = indexedDB.open("itd-filebox", 1);
  local.onupgradeneeded = () => {
    local.result.createObjectStore("touch");
  };
  local.onsuccess = () => {
    const local = local.result;
    try {
      const local = local.transaction("touch", "readwrite");
      local.objectStore("touch").put(Date.now(), arg);
      local.oncomplete = () => local.close();
      local.onerror = () => local.close();
    } catch {
      local.close();
    }
  };
}
