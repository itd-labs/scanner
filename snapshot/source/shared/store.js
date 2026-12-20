import {
  symbol_002 as imported,
  symbol_020 as imported_2,
  symbol_015 as imported_3,
  symbol_021 as imported_4,
  symbol_007 as imported_5,
} from "./contracts.js";
import {
  symbol_029 as imported_6,
  symbol_047 as imported_7,
  symbol_032 as imported_8,
  symbol_038 as imported_9,
  symbol_034 as imported_10,
  symbol_033 as imported_11,
} from "./anniversary-app.js";
import { symbol_007 as imported_12 } from "./subscription-api.js";
import { symbol_006 as imported_13 } from "./assets.js";
const local_853c1f53 = {
  subscription_gift: "subscription_gift",
  alice_task_reminder: "alice_task_reminder",
  like: "post_reaction",
  comment_like: "comment_reaction",
  comment: "post_comment",
  reply: "comment_reply",
  repost: "post_repost",
  mention: "post_mention",
  follow: "follow",
  wall_post: "wall_post",
};
function fn_12faa856(arg) {
  const local = arg.type === "repost" ? null : (arg.subjectId ?? null);
  return {
    id: arg.id,
    type: local_853c1f53[arg.type] ?? "follow",
    entityId: local ?? arg.targetId ?? null,
    parentEntityId: local ? (arg.targetId ?? null) : null,
    isRead: arg.read ?? false,
    payload: {
      actors: arg.actor
        ? [
            {
              ...arg.actor,
              halloween: imported_2(arg.actor.halloween),
            },
          ]
        : [],
      count: 1,
      entityPreview: arg.preview ?? null,
      commentId: local ?? undefined,
      ...(arg.type === "subscription_gift" && {
        clickUrl: "/settings/subscription",
      }),
      ...(arg.type === "alice_task_reminder" && {
        title: arg.title ?? "",
        eventId: arg.eventId ?? undefined,
        expiresAt: arg.expiresAt ?? undefined,
        clickUrl: "/event/alice-ai?source=push_tasks_reminder",
      }),
    },
    createdAt: arg.createdAt,
    updatedAt: arg.readAt ?? arg.createdAt,
  };
}
const local_70a90137 = {
  async getNotifications(arg = {}) {
    const local = new URLSearchParams();
    const local_2 = arg.limit ?? 20;
    local.set("limit", local_2.toString());
    const local_3 = arg.cursor ? parseInt(arg.cursor) : (arg.offset ?? 0);
    if (local_3 > 0) {
      local.set("offset", local_3.toString());
    }
    const local_4 = local.toString();
    const local_5 = `${imported.notifications.list}${local_4 ? `?${local_4}` : ""}`;
    const local_6 = await imported_6.get(local_5);
    const local_7 = local_6.notifications ?? [];
    const local_8 = local_6.hasMore ? String(local_3 + local_7.length) : null;
    return {
      notifications: local_7.map(fn_12faa856),
      nextCursor: local_8,
    };
  },
  async getUnreadCount() {
    return (await imported_6.get(imported.notifications.count)).count;
  },
  async getUnreadStatus() {
    return imported_6.get(imported.notifications.count, {
      skipErrorToast: true,
    });
  },
  async markAllAsRead() {
    await imported_6.post(imported.notifications.markAllRead);
  },
  async getSettings(arg = false) {
    const local = await imported_6.get(imported.notifications.settings, {
      skipErrorToast: arg,
    });
    return {
      webEnabled: local.enabled ?? true,
      soundEnabled: local.sound ?? true,
      preferences: {
        follows: local.follows ?? true,
        reactions: local.likes ?? true,
        replies: local.comments ?? true,
        mentions: local.mentions ?? true,
        wallPosts: local.wallPosts ?? true,
        messages: local.messages ?? true,
      },
    };
  },
  async updateSettings(arg) {
    const local = {};
    if (arg.webEnabled !== undefined) {
      local.enabled = arg.webEnabled;
    }
    if (arg.soundEnabled !== undefined) {
      local.sound = arg.soundEnabled;
    }
    const local_2 = arg.preferences;
    if (local_2?.follows !== undefined) {
      local.follows = local_2.follows;
    }
    if (local_2?.reactions !== undefined) {
      local.likes = local_2.reactions;
    }
    if (local_2?.replies !== undefined) {
      local.comments = local_2.replies;
    }
    if (local_2?.mentions !== undefined) {
      local.mentions = local_2.mentions;
    }
    if (local_2?.wallPosts !== undefined) {
      local.wallPosts = local_2.wallPosts;
    }
    if (local_2?.messages !== undefined) {
      local.messages = local_2.messages;
    }
    await imported_6.put(imported.notifications.settings, local);
  },
};
function fn_7f488cb7(arg) {
  const local = (arg?.displayName?.trim() || arg?.username?.trim() || "").split(
    /\s+/,
  )[0];
  if (local) {
    return `Пользователь ${local}`;
  }
  return "Пользователь";
}
let local_0a9fda83 = null;
let local_657db3b7;
let local_f06debfc = 0;
let local_657db3b7_2;
function fn_04aeb3c3(arg) {
  const local = imported_7.getState();
  return (
    local.status === "authenticated" &&
    !!local.profile?.id &&
    (arg === undefined || local.profile.id === arg)
  );
}
function fn_e198891a(arg = false) {
  const local = imported_7.getState();
  const local_2 = local.profile?.id;
  if (local.status !== "authenticated" || !local_2) {
    return Promise.resolve();
  }
  const local_3 = imported_8.captureRequest();
  const local_4 = () => local_3() && fn_04aeb3c3(local_2);
  if (local_0a9fda83?.owner === local_2 && local_0a9fda83.isCurrent()) {
    if (arg) {
      local_0a9fda83.forced = true;
    }
    return local_0a9fda83.promise;
  }
  if (
    !arg &&
    local_657db3b7 === local_2 &&
    local_657db3b7_2?.() &&
    Date.now() - local_f06debfc < 60000
  ) {
    return Promise.resolve();
  }
  if (!arg) {
    local_657db3b7 = local_2;
    local_f06debfc = Date.now();
    local_657db3b7_2 = local_4;
  }
  const local_5 = {
    owner: local_2,
    promise: Promise.resolve(),
    isCurrent: local_4,
    forced: arg,
  };
  local_0a9fda83 = local_5;
  local_5.promise = (async () => {
    try {
      let local = arg;
      if (!arg) {
        try {
          local = (await imported_12.getStatus()).active;
        } catch {}
      }
      if (!local_4() || (!local && !local_5.forced)) {
        return;
      }
      do {
        local_5.forced = false;
        if (!local_4()) {
          return;
        }
        try {
          await imported_7.getState().fetchProfile();
        } catch {}
      } while (local_5.forced && local_4());
    } catch {
    } finally {
      if (local_0a9fda83 === local_5) {
        local_0a9fda83 = null;
      }
    }
  })();
  return local_5.promise;
}
const local_eeb70029 = [1000, 2000, 4000, 8000, 16000, 30000];
const local_f06debfc_2 = 0.3;
const local_f06debfc_3 = 15;
function fn_a180603d(arg) {
  const local = local_eeb70029[Math.min(arg, local_eeb70029.length - 1)];
  const local_2 = local * local_f06debfc_2 * (Math.random() * 2 - 1);
  return Math.round(local + local_2);
}
function fn_62f40fb7(arg) {
  const { url: local, onMessage: local_2, onStatusChange: local_3 } = arg;
  let local_4 = null;
  let local_5 = null;
  let local_6 = 0;
  let local_7 = null;
  function fn() {
    if (local_4 || local_5) {
      return;
    }
    if (!imported_9()) {
      local_3("error");
      return;
    }
    local_3("connecting");
    const local = new AbortController();
    local_4 = local;
    (async () => {
      try {
        const local = await imported_10(local, {
          method: "GET",
          headers: {
            Accept: "text/event-stream",
            "Cache-Control": "no-cache",
          },
          signal: local.signal,
        });
        if (local.signal.aborted || local_4 !== local) {
          await local.body?.cancel();
          return;
        }
        if (!local.ok) {
          if (local.status === 401) {
            local_4 = null;
            local_3("error");
            return;
          }
          throw new Error(`SSE connection failed: ${local.status}`);
        }
        if (!local.body) {
          throw new Error("SSE response has no body");
        }
        local_6 = 0;
        local_3("connected");
        if (local_7) {
          local_7.cancel().catch(() => {});
          local_7 = null;
        }
        const local_2 = local.body.getReader();
        local_7 = local_2;
        const local_3 = new TextDecoder();
        let local_4 = "";
        let local_5 = "";
        let local_6 = [];
        while (true) {
          const { done: local, value: local_2 } = await local_2.read();
          if (local) {
            if (local.signal.aborted || local_4 !== local) {
              return;
            }
            throw new Error("SSE stream closed");
          }
          if (local.signal.aborted || local_4 !== local) {
            return;
          }
          local_4 += local_3.decode(local_2, {
            stream: true,
          });
          const local_3 = local_4.split(`
`);
          local_4 = local_3.pop() || "";
          for (const local of local_3) {
            const local = local.replace(/\r$/, "");
            if (local.startsWith("event:")) {
              local_5 = local.slice(6).replace(/^ /, "");
            } else if (local.startsWith("data:")) {
              local_6.push(local.slice(5).replace(/^ /, ""));
            } else if (local === "") {
              if (local_6.length) {
                try {
                  const local = JSON.parse(
                    local_6.join(`
`),
                  );
                  const local_2 = local_5 || local.type;
                  local_2(local_2, local);
                } catch {
                  console.error("SSE message parse error");
                }
              }
              local_5 = "";
              local_6 = [];
            }
          }
        }
      } catch (error) {
        if (
          local.signal.aborted ||
          local_4 !== local ||
          error.name === "AbortError"
        ) {
          return;
        }
        if (local_7) {
          local_7.cancel().catch(() => {});
        }
        local_7 = null;
        local_4 = null;
        local_3("error");
        if (local_6 >= local_f06debfc_3) {
          console.warn(
            "SSE: Max reconnect attempts reached, stopping reconnection",
          );
          return;
        }
        const local = fn_a180603d(local_6);
        local_6++;
        local_5 = setTimeout(() => {
          local_5 = null;
          fn();
        }, local);
      }
    })();
  }
  function fn_2() {
    if (local_5) {
      clearTimeout(local_5);
      local_5 = null;
    }
    if (local_7) {
      local_7.cancel().catch(() => {});
      local_7 = null;
    }
    if (local_4) {
      local_4.abort();
      local_4 = null;
    }
    local_6 = 0;
    local_3("disconnected");
  }
  return {
    connect: fn,
    disconnect: fn_2,
  };
}
function fn_d41553c6(arg, arg_2 = 0.65, arg_3 = Date.now() + 60000) {
  if (!imported_3() || !arg || Date.now() >= arg_3) {
    return () => {};
  }
  const local = new Audio(arg);
  local.volume = arg_2;
  let local_2 = false;
  let local_3 = false;
  let local_4;
  const local_5 = () => {
    window.removeEventListener("pointerdown", local_6);
    window.removeEventListener("keydown", local_6);
    window.clearTimeout(local_4);
    local_3 = false;
  };
  const local_6 = () => {
    local_5();
    if (!(!imported_3() || local_2 || Date.now() >= arg_3)) {
      local.play().catch(() => {});
    }
  };
  local.play().catch(() => {
    if (!(local_2 || local_3 || Date.now() >= arg_3)) {
      local_3 = true;
      window.addEventListener("pointerdown", local_6, {
        once: true,
      });
      window.addEventListener("keydown", local_6, {
        once: true,
      });
      local_4 = window.setTimeout(local_5, Math.max(0, arg_3 - Date.now()));
    }
  });
  const local_7 = () => {
    local_2 = true;
    local_5();
    local.pause();
    local_8();
  };
  const local_8 = imported_4((arg) => {
    if (!arg) {
      local_7();
    }
  });
  return () => {
    local_8();
    local_2 = true;
    local_5();
    local.pause();
  };
}
const local_6d574dcf = {
  notifications: [],
  unreadCount: 0,
  nextCursor: null,
  status: "idle",
  sseStatus: "disconnected",
  error: null,
  settings: null,
  settingsLoading: false,
  isInitialized: false,
  lastSseToast: null,
};
const local_a1e12a9e = new Map();
const local_a1e12a9e_2 = new Set();
let local_657db3b7_3;
let local_0a9fda83_2 = null;
let local_0a9fda83_3 = null;
let local_f06debfc_4 = 0;
let local_f06debfc_5 = 0;
let local_0a9fda83_4 = null;
let local_f06debfc_6 = 0;
let local_f06debfc_7 = 0;
let local_f06debfc_8 = 0;
function fn_77905351(arg, arg_2 = true) {
  if (
    !imported_3() ||
    !arg.eventId ||
    !arg.expiresAt ||
    !Number.isFinite(Date.parse(arg.expiresAt)) ||
    Date.parse(arg.expiresAt) <= Date.now()
  ) {
    return;
  }
  const local = fn_12faa856(arg);
  const local_2 = symbol_001.getState();
  const local_3 = local_2.notifications.some((arg) => arg.id === arg.id);
  let local_4 = local_a1e12a9e_2.has(arg.id);
  try {
    local_4 ||= sessionStorage.getItem(`alice-reminder:${arg.id}`) === "shown";
  } catch {}
  if (arg_2 && !local_3) {
    symbol_001.setState({
      notifications: [local, ...local_2.notifications],
      unreadCount: local_2.unreadCount + (arg.read || local_4 ? 0 : 1),
    });
  }
  if (!(local_4 || arg.read || local_2.settings?.webEnabled === false)) {
    local_a1e12a9e_2.add(arg.id);
    try {
      sessionStorage.setItem(`alice-reminder:${arg.id}`, "shown");
    } catch {}
    symbol_001.setState({
      lastSseToast: {
        id: arg.id,
        type: "alice_task_reminder",
        actorName: arg.title ?? "",
        actorUsername: "",
        actorAvatar: "",
        count: 1,
        message: arg.preview ?? "",
        clickUrl: local.payload.clickUrl,
        eventId: arg.eventId,
        expiresAt: arg.expiresAt,
      },
    });
    if (arg.sound && local_2.settings?.soundEnabled !== false) {
      fn_76d7a0d7();
    }
  }
}
function fn_f29263d7(arg) {
  symbol_001.setState((arg) => {
    const local = arg.notifications.filter(
      (arg) =>
        arg.type === "alice_task_reminder" &&
        (arg
          ? arg.payload.eventId === arg
          : Date.parse(arg.payload.expiresAt ?? "") <= Date.now()),
    );
    if (local.length) {
      return {
        notifications: arg.notifications.filter((arg) => !local.includes(arg)),
        unreadCount: Math.max(
          0,
          arg.unreadCount - local.filter((arg) => !arg.isRead).length,
        ),
      };
    }
    return arg;
  });
  window.dispatchEvent(
    new CustomEvent("alice-reminder-expired", {
      detail: {
        eventId: arg,
      },
    }),
  );
}
function fn_17fa4fa6(arg) {
  symbol_001.getState().isInitialized &&
    ((arg?.type === "focus" || arg?.type === "online") && fn_e198891a(),
    local_0a9fda83_3 || local_fe98e7bd.connect(),
    Date.now() - local_f06debfc_4 > 15000 &&
      symbol_001.getState().fetchUnreadCount());
}
const local_fe98e7bd = fn_62f40fb7({
  url: `${imported_5}${imported.notifications.stream}`,
  onMessage: (arg, arg_2) => {
    if (arg === "notification.event-ended") {
      fn_f29263d7(arg_2.eventId);
      symbol_001.getState().fetchUnreadCount();
      return;
    }
    if (arg === "notification.event" && arg_2.type === "alice_task_reminder") {
      fn_77905351(arg_2);
      return;
    }
    if (arg === "alice.bell") {
      if (!imported_3()) {
        return;
      }
      const local = arg_2;
      const local_2 = Date.parse(local.expiresAt ?? "");
      if (local.id && local_2 > Date.now() && !local_a1e12a9e.has(local.id)) {
        for (const [local, local_2] of local_a1e12a9e) {
          if (local_2 <= Date.now()) {
            local_a1e12a9e.delete(local);
          }
        }
        local_a1e12a9e.set(local.id, local_2);
        if (symbol_001.getState().settings?.soundEnabled !== false) {
          fn_d41553c6(imported_13, 0.65, local_2);
        }
        window.dispatchEvent(
          new CustomEvent("alice-bell-toast", {
            detail: {
              buyerUsername:
                typeof local.buyerUsername === "string"
                  ? local.buyerUsername.replace(/^@/, "")
                  : "",
            },
          }),
        );
      }
      return;
    }
    if (arg === "notification" || arg === "notification.web") {
      if (
        (typeof arg_2.userId === "string" && !fn_04aeb3c3(arg_2.userId)) ||
        (arg_2.type === "subscription_gift" &&
          (!fn_04aeb3c3(arg_2.userId) ||
            (fn_e198891a(true),
            symbol_001
              .getState()
              .notifications.some((arg) => arg.id === arg_2.id))))
      ) {
        return;
      }
      const local = fn_12faa856(arg_2);
      if (
        symbol_001.getState().notifications.some((arg) => arg.id === local.id)
      ) {
        return;
      }
      const local_2 = local.payload.actors[0];
      const local_3 =
        local.type === "subscription_gift"
          ? fn_7f488cb7(local_2)
          : local_2?.displayName || "Пользователь";
      const local_4 = {
        actorId: local_2?.id,
        actorHalloween: local_2?.halloween,
        id: local.id,
        type: local.type,
        actorName: local_3,
        actorUsername: local_2?.username || "",
        actorAvatar: local_2?.avatar || "",
        count: local.payload.count,
        message: fn_de743490(local.type, local_3, local.payload.count),
        clickUrl: local.payload.clickUrl,
        entityId: local.entityId,
        parentEntityId: local.parentEntityId,
      };
      symbol_001.setState((arg) => ({
        notifications: [local, ...arg.notifications],
        unreadCount: arg.unreadCount + 1,
        lastSseToast: local_4,
      }));
      if (arg_2.sound) {
        fn_76d7a0d7();
      }
    }
  },
  onStatusChange: (arg) => {
    symbol_001.setState({
      sseStatus: arg,
      error: arg === "error" ? "SSE connection error" : null,
    });
    if (arg === "connected" && symbol_001.getState().isInitialized) {
      symbol_001.getState().fetchUnreadCount();
      fn_e198891a();
    }
  },
});
const symbol_001 = imported_11()((arg, arg_2) => ({
  ...local_6d574dcf,
  initialize: () => {
    if (arg_2().isInitialized) {
      if (!local_0a9fda83_3) {
        local_fe98e7bd.connect();
      }
      return;
    }
    arg({
      isInitialized: true,
    });
    const local = local_f06debfc_5;
    local_0a9fda83_3 = arg_2()
      .fetchSettings(true)
      .then(() => {
        if (local === local_f06debfc_5) {
          local_fe98e7bd.connect();
          return arg_2().fetchUnreadCount();
        }
      })
      .finally(() => {
        if (local === local_f06debfc_5) {
          local_0a9fda83_3 = null;
        }
      });
    window.addEventListener("focus", fn_17fa4fa6);
    window.addEventListener("online", fn_17fa4fa6);
    const local_2 = 300000 + Math.random() * 60000;
    local_657db3b7_3 = setInterval(() => {
      fn_f29263d7();
      if (!document.hidden && Date.now() - local_f06debfc_4 > local_2) {
        fn_17fa4fa6();
      }
    }, 1000);
  },
  fetchNotifications: async (arg = false) => {
    const local = local_f06debfc_5;
    const {
      status: local_2,
      nextCursor: local_3,
      notifications: local_4,
    } = arg_2();
    if (
      local_2 !== "loading" &&
      !(!arg && local_3 === null && local_4.length > 0)
    ) {
      arg({
        status: "loading",
        error: null,
      });
      try {
        const local = arg ? undefined : (local_3 ?? undefined);
        const local_2 = await local_70a90137.getNotifications({
          cursor: local,
          limit: 20,
        });
        if (local !== local_f06debfc_5) {
          return;
        }
        arg({
          notifications: arg
            ? local_2.notifications
            : [...local_4, ...local_2.notifications],
          nextCursor: local_2.nextCursor,
          status: "success",
        });
      } catch (a) {
        if (local !== local_f06debfc_5) {
          return;
        }
        const local =
          a instanceof Error ? a.message : "Failed to fetch notifications";
        arg({
          status: "error",
          error: local,
        });
      }
    }
  },
  fetchUnreadCount: async () => {
    if (local_0a9fda83_2) {
      return local_0a9fda83_2;
    }
    local_f06debfc_4 = Date.now();
    const local = local_f06debfc_5;
    local_0a9fda83_2 = (async () => {
      try {
        const local = await local_70a90137.getUnreadStatus();
        if (!arg_2().isInitialized || local !== local_f06debfc_5) {
          return;
        }
        const local_2 = local.eventReminders;
        if (local_2) {
          window.dispatchEvent(
            new CustomEvent("alice-reminder-active", {
              detail: local_2.activeEventIds,
            }),
          );
          for (const local of new Set(
            arg_2()
              .notifications.filter((arg) => arg.type === "alice_task_reminder")
              .map((arg) => arg.payload.eventId),
          )) {
            if (local && !local_2.activeEventIds.includes(local)) {
              fn_f29263d7(local);
            }
          }
          if (local_2.latest) {
            fn_77905351(local_2.latest, false);
          }
        }
        arg({
          unreadCount: local.count,
        });
      } catch {
      } finally {
        if (local === local_f06debfc_5) {
          local_0a9fda83_2 = null;
        }
      }
    })();
    return local_0a9fda83_2;
  },
  markAllAsRead: async () => {
    arg((arg) => ({
      notifications: arg.notifications.map((arg) => ({
        ...arg,
        isRead: true,
      })),
      unreadCount: 0,
    }));
    try {
      await local_70a90137.markAllAsRead();
    } catch {}
  },
  connectSSE: () => local_fe98e7bd.connect(),
  disconnectSSE: () => local_fe98e7bd.disconnect(),
  fetchSettings: (arg = false) => {
    const local = local_f06debfc_5;
    if (local_0a9fda83_4?.generation === local) {
      return local_0a9fda83_4.promise;
    }
    const local_2 = local_f06debfc_6;
    arg({
      settingsLoading: true,
    });
    const local_3 = {
      generation: local,
      promise: Promise.resolve(),
    };
    local_3.promise = (async () => {
      try {
        const local = await local_70a90137.getSettings(arg);
        if (local !== local_f06debfc_5) {
          return;
        }
        arg(
          local_2 === local_f06debfc_6 && local_f06debfc_8 === 0
            ? {
                settings: local,
                settingsLoading: false,
              }
            : {
                settingsLoading: false,
              },
        );
      } catch {
        if (local === local_f06debfc_5) {
          arg({
            settingsLoading: false,
          });
        }
      }
    })().finally(() => {
      if (local_0a9fda83_4 === local_3) {
        local_0a9fda83_4 = null;
      }
    });
    local_0a9fda83_4 = local_3;
    return local_3.promise;
  },
  updateSettings: async (arg) => {
    const local = local_f06debfc_5;
    const local_2 = ++local_f06debfc_7;
    local_f06debfc_6++;
    local_f06debfc_8++;
    const { settings: local_3 } = arg_2();
    if (local_3) {
      const local = {
        webEnabled: arg.webEnabled ?? local_3.webEnabled,
        soundEnabled: arg.soundEnabled ?? local_3.soundEnabled,
        preferences: {
          ...local_3.preferences,
          ...arg.preferences,
        },
      };
      arg({
        settings: local,
      });
    }
    try {
      await local_70a90137.updateSettings(arg);
    } catch {
      if (local === local_f06debfc_5 && local_2 === local_f06debfc_7) {
        arg({
          settings: local_3,
        });
      }
    } finally {
      local === local_f06debfc_5 && (local_f06debfc_8--, local_f06debfc_6++);
    }
  },
  reset: () => {
    local_f06debfc_5++;
    local_0a9fda83_4 = null;
    local_f06debfc_8 = 0;
    local_f06debfc_6++;
    local_f06debfc_7++;
    local_0a9fda83_3 = null;
    local_0a9fda83_2 = null;
    local_f06debfc_4 = 0;
    local_fe98e7bd.disconnect();
    if (local_657db3b7_3) {
      clearInterval(local_657db3b7_3);
    }
    window.removeEventListener("focus", fn_17fa4fa6);
    window.removeEventListener("online", fn_17fa4fa6);
    local_a1e12a9e_2.clear();
    window.dispatchEvent(
      new CustomEvent("alice-reminder-expired", {
        detail: {
          all: true,
        },
      }),
    );
    arg(local_6d574dcf);
  },
}));
const local_bbac4a30 = {
  subscription_gift: () => "подарил вам подписку",
  follow: (arg, arg_2) => {
    if (arg_2 > 1) {
      return `${arg} и ещё ${arg_2 - 1} подписались на вас`;
    }
    return `${arg} подписался(-ась) на вас`;
  },
  follow_request: (arg) => `${arg} хочет подписаться на вас`,
  follow_accepted: (arg) => `${arg} принял(а) вашу заявку`,
  post_reaction: (arg, arg_2) => {
    if (arg_2 > 1) {
      return `${arg} и ещё ${arg_2 - 1} оценили ваш пост`;
    }
    return `${arg} оценил(а) ваш пост`;
  },
  post_comment: (arg) => `${arg} прокомментировал(а) ваш пост`,
  post_repost: (arg, arg_2) => {
    if (arg_2 > 1) {
      return `${arg} и ещё ${arg_2 - 1} сделали репост`;
    }
    return `${arg} сделал(а) репост`;
  },
  comment_reaction: (arg, arg_2) => {
    if (arg_2 > 1) {
      return `${arg} и ещё ${arg_2 - 1} оценили ваш комментарий`;
    }
    return `${arg} оценил(а) ваш комментарий`;
  },
  comment_reply: (arg) => `${arg} ответил(а) на ваш комментарий`,
  post_mention: (arg) => `${arg} упомянул(а) вас в посте`,
  comment_mention: (arg) => `${arg} упомянул(а) вас в комментарии`,
  wall_post: (arg) => `${arg} написал(а) на вашей стене`,
};
function fn_de743490(arg, arg_2, arg_3) {
  const local = local_bbac4a30[arg];
  if (local) {
    return local(arg_2, arg_3);
  }
  return "Новое уведомление";
}
function fn_76d7a0d7() {
  try {
    const local = new Audio("../assets/notification.ogg");
    local.volume = 0.5;
    local.play().catch(() => {});
  } catch {}
}
imported_4((arg) => {
  if (!arg) {
    fn_f29263d7("aliceai-2026");
    window.dispatchEvent(
      new CustomEvent("alice-reminder-active", {
        detail: [],
      }),
    );
  }
});
export { symbol_001 };
