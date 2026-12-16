const local_955ad018 = (
  arg,
  arg_2 = local_955ad018,
  arg_3 = arg_2.f ||
    (arg_2.f = [
      "assets/postsStore.js",
      "assets/anniversary-app.js",
      "assets/anniversary-app.css",
      "assets/contracts.js",
      "assets/postsApi.js",
      "assets/postsApi.css",
      "assets/werewolf.js",
      "assets/werewolf.css",
      "assets/postsStore.css",
    ]),
) => arg.map((arg) => arg_3[arg]);
import {
  symbol_029 as imported,
  symbol_033 as imported_2,
  symbol_028 as imported_3,
  symbol_047 as imported_4,
} from "./anniversary-app.js";
import {
  symbol_002 as imported_5,
  symbol_020 as imported_6,
} from "./contracts.js";
const local_a663ed8c = {
  new: "newest",
  old: "oldest",
  popular: "popular",
};
function fn_63ffb8c1(arg) {
  return {
    id: arg.id,
    username: arg.username,
    displayName: arg.displayName,
    avatar: arg.avatar,
    baseAvatar:
      typeof arg.baseAvatar === "string" || arg.baseAvatar === null
        ? arg.baseAvatar
        : undefined,
    isVerified: arg.isVerified ?? arg.verified ?? false,
    hasNuksta: arg.hasNuksta ?? false,
    pin: arg.pin ?? null,
    halloween: imported_6(arg.halloween),
  };
}
function fn_ad30157e(arg) {
  const local = arg.stats?.reactions ?? arg.likesCount ?? 0;
  const local_2 = arg.stats?.replies ?? arg.repliesCount ?? 0;
  const local_3 = arg.viewerStatus?.reaction ?? (arg.isLiked ? "like" : null);
  const local_4 = arg.text ?? arg.content ?? "";
  return {
    id: arg.id,
    postId: arg.postId,
    author: fn_63ffb8c1(arg.author),
    parentId: arg.parentId,
    rootId: arg.rootId ?? null,
    text: local_4,
    spans: arg.spans ?? [],
    attachments: arg.attachments ?? [],
    reactions: {
      total: local,
      myReaction: local_3,
    },
    stats: {
      replies: local_2,
    },
    replyTo: arg.replyTo ?? null,
    previewReplies:
      (arg.previewReplies ?? arg.replies)
        ? (arg.previewReplies ?? arg.replies).map(fn_ad30157e)
        : undefined,
    createdAt: arg.createdAt,
    editedAt: arg.editedAt ?? null,
  };
}
const local_6256e988 = {
  async getComments(arg, arg_2 = {}) {
    const local = new URLSearchParams();
    if (arg_2.limit) {
      local.set("limit", arg_2.limit.toString());
    }
    if (arg_2.sort) {
      local.set("sort", local_a663ed8c[arg_2.sort]);
    }
    if (arg_2.cursor) {
      local.set("cursor", arg_2.cursor);
    }
    const local_2 = local.toString();
    const local_3 = `${imported_5.posts.comments(arg)}${local_2 ? `?${local_2}` : ""}`;
    const local_4 = await imported.get(local_3);
    let local_5 = [];
    let local_6 = null;
    if (Array.isArray(local_4.data)) {
      local_5 = local_4.data;
    } else if (local_4.data && "comments" in local_4.data) {
      local_5 = local_4.data.comments;
      local_6 = local_4.data.nextCursor ?? null;
    } else if (local_4.comments) {
      local_5 = local_4.comments;
    }
    local_6 = local_6 ?? local_4.cursor ?? local_4.meta?.cursor?.next ?? null;
    return {
      data: local_5.map(fn_ad30157e),
      nextCursor: local_6,
    };
  },
  async getReplies(arg, arg_2 = {}) {
    const local = new URLSearchParams();
    if (arg_2.limit) {
      local.set("limit", arg_2.limit.toString());
    }
    if (arg_2.cursor) {
      local.set("cursor", arg_2.cursor);
    }
    const local_2 = local.toString();
    const local_3 = `${imported_5.comments.replies(arg)}${local_2 ? `?${local_2}` : ""}`;
    const local_4 = await imported.get(local_3);
    let local_5 = [];
    let local_6 = null;
    if (Array.isArray(local_4.data)) {
      local_5 = local_4.data;
    } else if (local_4.data && "replies" in local_4.data) {
      local_5 = local_4.data.replies;
      local_6 = local_4.data.nextCursor ?? null;
    } else if (local_4.replies) {
      local_5 = local_4.replies;
    }
    local_6 = local_6 ?? local_4.cursor ?? local_4.meta?.cursor?.next ?? null;
    return {
      data: local_5.map(fn_ad30157e),
      nextCursor: local_6,
    };
  },
  async createComment(arg, arg_2, arg_3, arg_4, arg_5) {
    return await imported.post(imported_5.posts.comments(arg), {
      content: arg_2,
      attachmentIds: arg_5?.map((arg) => arg.mediaId),
    });
  },
  async createReply(arg, arg_2, arg_3, arg_4, arg_5) {
    return await imported.post(imported_5.comments.replies(arg), {
      content: arg_2,
      replyToUserId: arg_4,
      attachmentIds: arg_5?.map((arg) => arg.mediaId),
    });
  },
  async editComment(arg, arg_2, arg_3) {
    await imported.patch(imported_5.comments.edit(arg), {
      content: arg_2,
    });
  },
  async deleteComment(arg) {
    await imported.delete(imported_5.comments.delete(arg));
  },
  async likeComment(arg) {
    await imported.post(imported_5.comments.like(arg));
  },
  async unlikeComment(arg) {
    await imported.delete(imported_5.comments.like(arg));
  },
};
export function fn_fe2ed958(arg, arg_2) {
  let local;
  try {
    local = arg();
  } catch {
    return;
  }
  return {
    getItem: (arg) => {
      var local;
      const local_2 = (arg) => {
        if (arg === null) {
          return null;
        }
        return JSON.parse(arg, undefined);
      };
      const local_3 = (local = local.getItem(arg)) != null ? local : null;
      if (local_3 instanceof Promise) {
        return local_3.then(local_2);
      }
      return local_2(local_3);
    },
    setItem: (arg, arg_2) =>
      local.setItem(arg, JSON.stringify(arg_2, undefined)),
    removeItem: (arg) => local.removeItem(arg),
  };
}
const local_9dbd4d0a = (arg) => (arg) => {
  try {
    const local = arg(arg);
    if (local instanceof Promise) {
      return local;
    }
    return {
      then(arg) {
        return local_9dbd4d0a(arg)(local);
      },
      catch(arg) {
        return this;
      },
    };
  } catch (error) {
    return {
      then(arg) {
        return this;
      },
      catch(arg) {
        return local_9dbd4d0a(arg)(error);
      },
    };
  }
};
export const local_8f5c417a = (arg, arg_2) => (arg, arg_2, arg_3) => {
  let local = {
    storage: fn_fe2ed958(() => window.localStorage),
    partialize: (arg) => arg,
    version: 0,
    merge: (arg, arg_2) => ({
      ...arg_2,
      ...arg,
    }),
    ...arg_2,
  };
  let local_2 = false;
  let local_3 = 0;
  const local_4 = new Set();
  const local_5 = new Set();
  let local_6 = local.storage;
  if (!local_6) {
    return arg(
      (...arg) => {
        console.warn(
          `[zustand persist middleware] Unable to update item '${local.name}', the given storage is currently unavailable.`,
        );
        arg(...arg);
      },
      arg_2,
      arg_3,
    );
  }
  const local_7 = () => {
    const local = local.partialize({
      ...arg_2(),
    });
    return local_6.setItem(local.name, {
      state: local,
      version: local.version,
    });
  };
  const local_8 = arg_3.setState;
  arg_3.setState = (arg, arg_2) => {
    local_8(arg, arg_2);
    return local_7();
  };
  const local_9 = arg(
    (...arg) => {
      arg(...arg);
      return local_7();
    },
    arg_2,
    arg_3,
  );
  arg_3.getInitialState = () => local_9;
  let local_10;
  const local_11 = () => {
    var local;
    var local_2;
    if (!local_6) {
      return;
    }
    const local_3 = ++local_3;
    local_2 = false;
    local_4.forEach((arg) => {
      var local;
      return arg((local = arg_2()) != null ? local : local_9);
    });
    const local_4 =
      ((local_2 = local.onRehydrateStorage) == null
        ? undefined
        : local_2.call(local, (local = arg_2()) != null ? local : local_9)) ||
      undefined;
    return local_9dbd4d0a(local_6.getItem.bind(local_6))(local.name)
      .then((arg) => {
        if (arg) {
          if (
            typeof arg.version === "number" &&
            arg.version !== local.version
          ) {
            if (local.migrate) {
              const local = local.migrate(arg.state, arg.version);
              if (local instanceof Promise) {
                return local.then((arg) => [true, arg]);
              }
              return [true, local];
            }
            console.error(
              "State loaded from storage couldn't be migrated since no migrate function was provided",
            );
          } else {
            return [false, arg.state];
          }
        }
        return [false, undefined];
      })
      .then((arg) => {
        var local;
        if (local_3 !== local_3) {
          return;
        }
        const [local_2, local_3] = arg;
        local_10 = local.merge(
          local_3,
          (local = arg_2()) != null ? local : local_9,
        );
        arg(local_10, true);
        if (local_2) {
          return local_7();
        }
      })
      .then(() => {
        if (local_3 === local_3) {
          local_4?.(arg_2(), undefined);
          local_10 = arg_2();
          local_2 = true;
          local_5.forEach((arg) => arg(local_10));
        }
      })
      .catch((arg) => {
        local_3 === local_3 && local_4?.(undefined, arg);
      });
  };
  arg_3.persist = {
    setOptions: (arg) => {
      local = {
        ...local,
        ...arg,
      };
      if (arg.storage) {
        local_6 = arg.storage;
      }
    },
    clearStorage: () => {
      ++local_3;
      local_6?.removeItem(local.name);
    },
    getOptions: () => local,
    rehydrate: () => local_11(),
    hasHydrated: () => local_2,
    onHydrate: (arg) => {
      local_4.add(arg);
      return () => {
        local_4.delete(arg);
      };
    },
    onFinishHydration: (arg) => {
      local_5.add(arg);
      return () => {
        local_5.delete(arg);
      };
    },
  };
  if (!local.skipHydration) {
    local_11();
  }
  return local_10 || local_9;
};
export const local_1d82b259 = imported_2()(
  local_8f5c417a(
    (arg) => ({
      commentsSort: "popular",
      setCommentsSort: (arg) => {
        arg({
          commentsSort: arg,
        });
      },
    }),
    {
      name: "settings",
      storage: fn_fe2ed958(() => localStorage),
    },
  ),
);
const local_a1e12a9e = new Map();
const local_aad0de78 = 60 * 1000;
const local_aad0de78_2 = 300 * 1000;
const local_f06debfc = 20;
const local_f06debfc_2 = 500;
function fn_e336e58a() {
  const local = Date.now();
  for (const [local, local_2] of local_a1e12a9e.entries()) {
    if (local - local_2.timestamp > local_aad0de78_2) {
      local_a1e12a9e.delete(local);
    }
  }
  if (local_a1e12a9e.size > local_f06debfc) {
    const local = Array.from(local_a1e12a9e.entries()).sort(
      (arg, arg_2) => arg[1].timestamp - arg_2[1].timestamp,
    );
    local
      .slice(0, local.length - local_f06debfc)
      .forEach(([arg]) => local_a1e12a9e.delete(arg));
  }
}
export const local_5edbc4d0 = imported_2((arg, arg_2) => ({
  comments: [],
  commentsLoading: false,
  commentsLoadingMore: false,
  commentsHasMore: true,
  commentsNextCursor: null,
  highlightedCommentId: null,
  clearComments: () => {
    arg({
      comments: [],
      commentsLoading: true,
      commentsHasMore: true,
      commentsNextCursor: null,
    });
  },
  fetchComments: async (arg) => {
    const { usePostsStore: local } = await imported_3(
      async () => {
        const { usePostsStore: local } = await import("./posts-store.js").then(
          (arg) => arg.p,
        );
        return {
          usePostsStore: local,
        };
      },
      local_955ad018([0, 1, 2, 3, 4, 5, 6, 7, 8]),
    );
    const local_2 = local.getState().currentPost;
    if (local_2 && local_2.id === arg && local_2.stats.comments === 0) {
      arg({
        comments: [],
        commentsLoading: false,
        commentsHasMore: false,
        commentsNextCursor: null,
      });
      return;
    }
    fn_e336e58a();
    const local_3 = local_1d82b259.getState().commentsSort;
    const local_4 = arg;
    const local_5 = local_a1e12a9e.get(local_4);
    const local_6 = Date.now();
    if (local_5 && local_5.sort === local_3) {
      if (local_6 - local_5.timestamp < local_aad0de78) {
        arg({
          comments: local_5.comments,
          commentsNextCursor: local_5.nextCursor,
          commentsHasMore: local_5.hasMore,
          commentsLoading: false,
        });
        local_6256e988
          .getComments(arg, {
            limit: 100,
            sort: local_3,
          })
          .then((arg) => {
            const local = arg.data;
            local_a1e12a9e.set(local_4, {
              comments: local,
              hasMore: arg.nextCursor !== null,
              nextCursor: arg.nextCursor,
              timestamp: Date.now(),
              sort: local_3,
            });
            arg((arg) => {
              if (arg.comments.length > 0 && arg.comments[0]?.postId === arg) {
                return {
                  comments: local,
                  commentsNextCursor: arg.nextCursor,
                  commentsHasMore: arg.nextCursor !== null,
                };
              }
              return arg;
            });
          })
          .catch(() => {});
        return;
      } else {
        arg({
          comments: local_5.comments,
          commentsNextCursor: local_5.nextCursor,
          commentsHasMore: local_5.hasMore,
          commentsLoading: true,
        });
      }
    } else {
      arg({
        commentsLoading: true,
        comments: [],
        commentsHasMore: true,
        commentsNextCursor: null,
      });
    }
    try {
      const local = await local_6256e988.getComments(arg, {
        limit: 100,
        sort: local_3,
      });
      const local_2 = local.data;
      local_a1e12a9e.set(local_4, {
        comments: local_2,
        hasMore: local.nextCursor !== null,
        nextCursor: local.nextCursor,
        timestamp: Date.now(),
        sort: local_3,
      });
      arg({
        comments: local_2,
        commentsNextCursor: local.nextCursor,
        commentsHasMore: local.nextCursor !== null,
        commentsLoading: false,
      });
    } catch {
      arg({
        commentsLoading: false,
      });
    }
  },
  loadMoreComments: async (arg) => {
    const {
      commentsLoadingMore: local,
      commentsHasMore: local_2,
      commentsNextCursor: local_3,
    } = arg_2();
    if (local || !local_2) {
      return;
    }
    const local_4 = local_1d82b259.getState().commentsSort;
    arg({
      commentsLoadingMore: true,
    });
    try {
      const local = await local_6256e988.getComments(arg, {
        limit: 100,
        sort: local_4,
        cursor: local_3 ?? undefined,
      });
      arg((arg) => {
        const local = [...arg.comments, ...local.data];
        return {
          comments:
            local.length > local_f06debfc_2
              ? local.slice(-local_f06debfc_2)
              : local,
          commentsNextCursor: local.nextCursor,
          commentsHasMore: local.nextCursor !== null,
          commentsLoadingMore: false,
        };
      });
    } catch {
      arg({
        commentsLoadingMore: false,
      });
    }
  },
  toggleCommentLike: async (arg) => {
    const { comments: local } = arg_2();
    let local_2 = local.findIndex((arg) => arg.id === arg);
    let local_3 = false;
    let local_4 = -1;
    let local_5 = -1;
    if (local_2 === -1) {
      for (let local = 0; local < local.length; local++) {
        const local = (local[local].previewReplies ?? []).findIndex(
          (arg) => arg.id === arg,
        );
        if (local !== -1) {
          local_3 = true;
          local_4 = local;
          local_5 = local;
          break;
        }
      }
    }
    if (local_2 === -1 && !local_3) {
      return;
    }
    const local_6 = local_3
      ? local[local_4].previewReplies[local_5]
      : local[local_2];
    const local_7 = local_6.reactions.myReaction;
    const local_8 = local_6.reactions.total;
    const local_9 = local_7 !== null;
    const local_10 = local_9 ? Math.max(0, local_8 - 1) : local_8 + 1;
    const local_11 = local_9 ? null : "love";
    const local_12 = [...local];
    if (local_3) {
      const local = [...(local_12[local_4].previewReplies ?? [])];
      local[local_5] = {
        ...local[local_5],
        reactions: {
          total: local_10,
          myReaction: local_11,
        },
      };
      local_12[local_4] = {
        ...local_12[local_4],
        previewReplies: local,
      };
    } else {
      local_12[local_2] = {
        ...local_12[local_2],
        reactions: {
          total: local_10,
          myReaction: local_11,
        },
      };
    }
    arg({
      comments: local_12,
    });
    try {
      if (local_9) {
        await local_6256e988.unlikeComment(arg);
      } else {
        await local_6256e988.likeComment(arg);
      }
    } catch (error) {
      console.error("Failed to toggle comment like:", error);
      const local = [...arg_2().comments];
      if (local_3) {
        const local = local.findIndex((arg) =>
          arg.previewReplies?.some((arg) => arg.id === arg),
        );
        if (local !== -1) {
          const local = local[local].previewReplies.findIndex(
            (arg) => arg.id === arg,
          );
          if (local !== -1) {
            const local = [...local[local].previewReplies];
            local[local] = {
              ...local[local],
              reactions: {
                total: local_8,
                myReaction: local_7,
              },
            };
            local[local] = {
              ...local[local],
              previewReplies: local,
            };
          }
        }
      } else {
        const local = local.findIndex((arg) => arg.id === arg);
        if (local !== -1) {
          local[local] = {
            ...local[local],
            reactions: {
              total: local_8,
              myReaction: local_7,
            },
          };
        }
      }
      arg({
        comments: local,
      });
    }
  },
  addComment: async (
    arg,
    {
      text: arg_2,
      spans: arg_3 = [],
      parentId: arg_4,
      attachments: arg_5,
      replyToUserId: arg_6,
      replyToInfo: arg_7,
    },
  ) => {
    try {
      const local = arg_4
        ? await local_6256e988.createReply(arg_4, arg_2, arg_3, arg_6, arg_5)
        : await local_6256e988.createComment(
            arg,
            arg_2,
            arg_3,
            undefined,
            arg_5,
          );
      const local_2 = imported_4.getState().profile;
      if (local_2) {
        const local = (local.attachments || [])
          .filter((arg) => typeof arg === "object" && arg !== null)
          .map((arg) => {
            if (arg.type === "media" && arg.media) {
              return {
                id: arg.media.id,
                type: arg.media.type,
                url: arg.media.url,
                duration: arg.media.duration,
              };
            }
            return {
              id: arg.id,
              type: arg.type,
              url: arg.url,
              duration: arg.duration,
            };
          });
        const local_2 = {
          id: local.id,
          postId: arg,
          author: {
            id: local_2.id,
            username: local_2.username,
            displayName: local_2.displayName,
            avatar: local_2.avatar,
            isVerified: local_2.isVerified,
          },
          parentId: arg_4 ?? null,
          rootId: arg_4 ?? null,
          text: local.text ?? local.content ?? arg_2,
          spans: local.spans,
          attachments: local,
          replyTo: local.replyTo ?? arg_7 ?? null,
          reactions: {
            total: 0,
            myReaction: null,
          },
          stats: {
            replies: 0,
          },
          createdAt: new Date().toISOString(),
          editedAt: null,
        };
        arg(
          arg_4
            ? (arg) => ({
                comments: arg.comments.map((arg) => {
                  if (arg.id === arg_4) {
                    return {
                      ...arg,
                      previewReplies: [...(arg.previewReplies || []), local_2],
                      stats: {
                        ...arg.stats,
                        replies: arg.stats.replies + 1,
                      },
                    };
                  }
                  return arg;
                }),
                highlightedCommentId: local.id,
              })
            : (arg) => ({
                comments: [local_2, ...arg.comments],
                highlightedCommentId: local.id,
              }),
        );
      }
      const { usePostsStore: local_3 } = await imported_3(
        async () => {
          const { usePostsStore: local } =
            await import("./posts-store.js").then((arg) => arg.p);
          return {
            usePostsStore: local,
          };
        },
        local_955ad018([0, 1, 2, 3, 4, 5, 6, 7, 8]),
      );
      const local_4 = local_3.getState();
      if (local_4.currentPost && local_4.currentPost.id === arg) {
        local_3.setState({
          currentPost: {
            ...local_4.currentPost,
            stats: {
              ...local_4.currentPost.stats,
              comments: local_4.currentPost.stats.comments + 1,
            },
          },
        });
      }
      const local_5 = local_1d82b259.getState().commentsSort;
      const local_6 = local_a1e12a9e.get(arg);
      if (local_6) {
        local_a1e12a9e.set(arg, {
          ...local_6,
          comments: arg_2().comments,
          timestamp: Date.now(),
        });
      } else {
        local_a1e12a9e.set(arg, {
          comments: arg_2().comments,
          hasMore: arg_2().commentsHasMore,
          nextCursor: arg_2().commentsNextCursor,
          timestamp: Date.now(),
          sort: local_5,
        });
      }
    } catch (error) {
      console.error("Failed to add comment:", error);
      throw error;
    }
  },
  loadReplies: async (arg) => {
    const { comments: local } = arg_2();
    if (local.findIndex((arg) => arg.id === arg) !== -1) {
      try {
        const local = await local_6256e988.getReplies(arg, {
          limit: 100,
        });
        arg((arg) => ({
          comments: arg.comments.map((arg) => {
            if (arg.id === arg) {
              return {
                ...arg,
                previewReplies: local.data,
              };
            }
            return arg;
          }),
        }));
      } catch (error) {
        console.error("Failed to load replies:", error);
      }
    }
  },
  editComment: async (arg, arg_2, arg_3) => {
    const { comments: local } = arg_2();
    const local_2 = (arg) =>
      arg.map((arg) => {
        if (arg.id === arg) {
          return {
            ...arg,
            text: arg_2,
            spans: arg_3 ?? arg.spans,
            editedAt: new Date().toISOString(),
          };
        }
        if (arg.previewReplies) {
          return {
            ...arg,
            previewReplies: arg.previewReplies.map((arg) => {
              if (arg.id === arg) {
                return {
                  ...arg,
                  text: arg_2,
                  spans: arg_3 ?? arg.spans,
                  editedAt: new Date().toISOString(),
                };
              }
              return arg;
            }),
          };
        }
        return arg;
      });
    const local_3 = local;
    arg({
      comments: local_2(local),
    });
    try {
      await local_6256e988.editComment(arg, arg_2, arg_3);
    } catch (error) {
      console.error("Failed to edit comment:", error);
      arg({
        comments: local_3,
      });
      throw error;
    }
  },
  deleteComment: async (arg) => {
    const { comments: local } = arg_2();
    const local_2 = local.some((arg) => arg.id === arg);
    const local_3 = local.find((arg) =>
      arg.previewReplies?.some((arg) => arg.id === arg),
    );
    const local_4 = local;
    if (local_2) {
      arg({
        comments: local.filter((arg) => arg.id !== arg),
      });
    } else if (local_3) {
      arg({
        comments: local.map((arg) => {
          if (arg.id === local_3.id) {
            return {
              ...arg,
              previewReplies: arg.previewReplies?.filter(
                (arg) => arg.id !== arg,
              ),
              stats: {
                ...arg.stats,
                replies: arg.stats.replies - 1,
              },
            };
          }
          return arg;
        }),
      });
    }
    const { usePostsStore: local_5 } = await imported_3(
      async () => {
        const { usePostsStore: local } = await import("./posts-store.js").then(
          (arg) => arg.p,
        );
        return {
          usePostsStore: local,
        };
      },
      local_955ad018([0, 1, 2, 3, 4, 5, 6, 7, 8]),
    );
    const local_6 = local_5.getState().currentPost;
    if (local_6) {
      local_5.setState({
        currentPost: {
          ...local_6,
          stats: {
            ...local_6.stats,
            comments: Math.max(0, local_6.stats.comments - 1),
          },
        },
      });
    }
    try {
      await local_6256e988.deleteComment(arg);
    } catch (error) {
      console.error("Failed to delete comment:", error);
      arg({
        comments: local_4,
      });
      throw error;
    }
  },
  clearHighlightedComment: () => {
    arg({
      highlightedCommentId: null,
    });
  },
  setHighlightedCommentId: (arg) => {
    arg({
      highlightedCommentId: arg,
    });
  },
  reset: () => {
    local_a1e12a9e.clear();
    arg({
      comments: [],
      commentsLoading: false,
      commentsLoadingMore: false,
      commentsHasMore: true,
      commentsNextCursor: null,
      highlightedCommentId: null,
    });
  },
}));
export const local_ab34ad2e = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      useCommentsStore: local_5edbc4d0,
    },
    Symbol.toStringTag,
    {
      value: "Module",
    },
  ),
);
