const local_2369c5e7 =
  Number.isFinite ||
  function (arg) {
    return typeof arg === "number" && isFinite(arg);
  };
const local_a7c4f0dd =
  Number.isSafeInteger ||
  function (arg) {
    return typeof arg === "number" && Math.abs(arg) <= local_06372a48;
  };
const local_06372a48 = Number.MAX_SAFE_INTEGER || 9007199254740991;
export let local_60b2d885 = {
  NETWORK_ERROR: "networkError",
  MEDIA_ERROR: "mediaError",
  KEY_SYSTEM_ERROR: "keySystemError",
  MUX_ERROR: "muxError",
  OTHER_ERROR: "otherError",
};
export let local_61de2a22 = {
  KEY_SYSTEM_NO_KEYS: "keySystemNoKeys",
  KEY_SYSTEM_NO_ACCESS: "keySystemNoAccess",
  KEY_SYSTEM_NO_SESSION: "keySystemNoSession",
  KEY_SYSTEM_NO_CONFIGURED_LICENSE: "keySystemNoConfiguredLicense",
  KEY_SYSTEM_LICENSE_REQUEST_FAILED: "keySystemLicenseRequestFailed",
  KEY_SYSTEM_SERVER_CERTIFICATE_REQUEST_FAILED:
    "keySystemServerCertificateRequestFailed",
  KEY_SYSTEM_SERVER_CERTIFICATE_UPDATE_FAILED:
    "keySystemServerCertificateUpdateFailed",
  KEY_SYSTEM_SESSION_UPDATE_FAILED: "keySystemSessionUpdateFailed",
  KEY_SYSTEM_STATUS_OUTPUT_RESTRICTED: "keySystemStatusOutputRestricted",
  KEY_SYSTEM_STATUS_INTERNAL_ERROR: "keySystemStatusInternalError",
  KEY_SYSTEM_DESTROY_MEDIA_KEYS_ERROR: "keySystemDestroyMediaKeysError",
  KEY_SYSTEM_DESTROY_CLOSE_SESSION_ERROR: "keySystemDestroyCloseSessionError",
  KEY_SYSTEM_DESTROY_REMOVE_SESSION_ERROR: "keySystemDestroyRemoveSessionError",
  MANIFEST_LOAD_ERROR: "manifestLoadError",
  MANIFEST_LOAD_TIMEOUT: "manifestLoadTimeOut",
  MANIFEST_PARSING_ERROR: "manifestParsingError",
  MANIFEST_INCOMPATIBLE_CODECS_ERROR: "manifestIncompatibleCodecsError",
  LEVEL_EMPTY_ERROR: "levelEmptyError",
  PLAYLIST_UNCHANGED_ERROR: "playlistUnchangedError",
  LEVEL_LOAD_ERROR: "levelLoadError",
  LEVEL_LOAD_TIMEOUT: "levelLoadTimeOut",
  LEVEL_PARSING_ERROR: "levelParsingError",
  LEVEL_SWITCH_ERROR: "levelSwitchError",
  AUDIO_TRACK_LOAD_ERROR: "audioTrackLoadError",
  AUDIO_TRACK_LOAD_TIMEOUT: "audioTrackLoadTimeOut",
  SUBTITLE_LOAD_ERROR: "subtitleTrackLoadError",
  SUBTITLE_TRACK_LOAD_TIMEOUT: "subtitleTrackLoadTimeOut",
  FRAG_LOAD_ERROR: "fragLoadError",
  FRAG_LOAD_TIMEOUT: "fragLoadTimeOut",
  FRAG_DECRYPT_ERROR: "fragDecryptError",
  FRAG_PARSING_ERROR: "fragParsingError",
  FRAG_GAP: "fragGap",
  REMUX_ALLOC_ERROR: "remuxAllocError",
  KEY_LOAD_ERROR: "keyLoadError",
  KEY_LOAD_TIMEOUT: "keyLoadTimeOut",
  BUFFER_ADD_CODEC_ERROR: "bufferAddCodecError",
  BUFFER_INCOMPATIBLE_CODECS_ERROR: "bufferIncompatibleCodecsError",
  BUFFER_APPEND_ERROR: "bufferAppendError",
  BUFFER_APPENDING_ERROR: "bufferAppendingError",
  BUFFER_APPEND_NO_PROGRESS: "bufferAppendNoProgress",
  BUFFER_STALLED_ERROR: "bufferStalledError",
  BUFFER_FULL_ERROR: "bufferFullError",
  BUFFER_SEEK_OVER_HOLE: "bufferSeekOverHole",
  BUFFER_NUDGE_ON_STALL: "bufferNudgeOnStall",
  ASSET_LIST_LOAD_ERROR: "assetListLoadError",
  ASSET_LIST_LOAD_TIMEOUT: "assetListLoadTimeout",
  ASSET_LIST_PARSING_ERROR: "assetListParsingError",
  INTERSTITIAL_ASSET_ITEM_ERROR: "interstitialAssetItemError",
  INTERNAL_EXCEPTION: "internalException",
  INTERNAL_ABORTED: "aborted",
  ATTACH_MEDIA_ERROR: "attachMediaError",
  MEDIA_SOURCE_REQUIRES_RESET: "mediaSourceRequiresReset",
  UNKNOWN: "unknown",
};
export let local_c4934a06 = {
  MEDIA_ATTACHING: "hlsMediaAttaching",
  MEDIA_ATTACHED: "hlsMediaAttached",
  MEDIA_DETACHING: "hlsMediaDetaching",
  MEDIA_DETACHED: "hlsMediaDetached",
  MEDIA_ENDED: "hlsMediaEnded",
  STALL_RESOLVED: "hlsStallResolved",
  BUFFER_RESET: "hlsBufferReset",
  BUFFER_CODECS: "hlsBufferCodecs",
  BUFFER_CREATED: "hlsBufferCreated",
  BUFFER_APPENDING: "hlsBufferAppending",
  BUFFER_APPENDED: "hlsBufferAppended",
  BUFFER_EOS: "hlsBufferEos",
  BUFFERED_TO_END: "hlsBufferedToEnd",
  BUFFER_FLUSHING: "hlsBufferFlushing",
  BUFFER_FLUSHED: "hlsBufferFlushed",
  MANIFEST_LOADING: "hlsManifestLoading",
  MANIFEST_LOADED: "hlsManifestLoaded",
  MANIFEST_PARSED: "hlsManifestParsed",
  LEVEL_SWITCHING: "hlsLevelSwitching",
  LEVEL_SWITCHED: "hlsLevelSwitched",
  LEVEL_LOADING: "hlsLevelLoading",
  LEVEL_LOADED: "hlsLevelLoaded",
  LEVEL_UPDATED: "hlsLevelUpdated",
  LEVEL_PTS_UPDATED: "hlsLevelPtsUpdated",
  LEVELS_UPDATED: "hlsLevelsUpdated",
  AUDIO_TRACKS_UPDATED: "hlsAudioTracksUpdated",
  AUDIO_TRACK_SWITCHING: "hlsAudioTrackSwitching",
  AUDIO_TRACK_SWITCHED: "hlsAudioTrackSwitched",
  AUDIO_TRACK_LOADING: "hlsAudioTrackLoading",
  AUDIO_TRACK_LOADED: "hlsAudioTrackLoaded",
  AUDIO_TRACK_UPDATED: "hlsAudioTrackUpdated",
  SUBTITLE_TRACKS_UPDATED: "hlsSubtitleTracksUpdated",
  SUBTITLE_TRACKS_CLEARED: "hlsSubtitleTracksCleared",
  SUBTITLE_TRACK_SWITCH: "hlsSubtitleTrackSwitch",
  SUBTITLE_TRACK_LOADING: "hlsSubtitleTrackLoading",
  SUBTITLE_TRACK_LOADED: "hlsSubtitleTrackLoaded",
  SUBTITLE_TRACK_UPDATED: "hlsSubtitleTrackUpdated",
  SUBTITLE_FRAG_PROCESSED: "hlsSubtitleFragProcessed",
  CUES_PARSED: "hlsCuesParsed",
  NON_NATIVE_TEXT_TRACKS_FOUND: "hlsNonNativeTextTracksFound",
  INIT_PTS_FOUND: "hlsInitPtsFound",
  FRAG_LOADING: "hlsFragLoading",
  FRAG_LOAD_EMERGENCY_ABORTED: "hlsFragLoadEmergencyAborted",
  FRAG_LOADED: "hlsFragLoaded",
  FRAG_DECRYPTED: "hlsFragDecrypted",
  FRAG_PARSING_INIT_SEGMENT: "hlsFragParsingInitSegment",
  FRAG_PARSING_USERDATA: "hlsFragParsingUserdata",
  FRAG_PARSING_METADATA: "hlsFragParsingMetadata",
  FRAG_PARSED: "hlsFragParsed",
  FRAG_BUFFERED: "hlsFragBuffered",
  FRAG_CHANGED: "hlsFragChanged",
  FPS_DROP: "hlsFpsDrop",
  FPS_DROP_LEVEL_CAPPING: "hlsFpsDropLevelCapping",
  MAX_AUTO_LEVEL_UPDATED: "hlsMaxAutoLevelUpdated",
  ERROR: "hlsError",
  DESTROYING: "hlsDestroying",
  KEY_LOADING: "hlsKeyLoading",
  KEY_LOADED: "hlsKeyLoaded",
  LIVE_BACK_BUFFER_REACHED: "hlsLiveBackBufferReached",
  BACK_BUFFER_REACHED: "hlsBackBufferReached",
  STEERING_MANIFEST_LOADED: "hlsSteeringManifestLoaded",
  ASSET_LIST_LOADING: "hlsAssetListLoading",
  ASSET_LIST_LOADED: "hlsAssetListLoaded",
  INTERSTITIALS_UPDATED: "hlsInterstitialsUpdated",
  INTERSTITIALS_BUFFERED_TO_BOUNDARY: "hlsInterstitialsBufferedToBoundary",
  INTERSTITIAL_ASSET_PLAYER_CREATED: "hlsInterstitialAssetPlayerCreated",
  INTERSTITIAL_STARTED: "hlsInterstitialStarted",
  INTERSTITIAL_ASSET_STARTED: "hlsInterstitialAssetStarted",
  INTERSTITIAL_ASSET_ENDED: "hlsInterstitialAssetEnded",
  INTERSTITIAL_ASSET_ERROR: "hlsInterstitialAssetError",
  INTERSTITIAL_ENDED: "hlsInterstitialEnded",
  INTERSTITIALS_PRIMARY_RESUMED: "hlsInterstitialsPrimaryResumed",
  PLAYOUT_LIMIT_REACHED: "hlsPlayoutLimitReached",
  EVENT_CUE_ENTER: "hlsEventCueEnter",
};
function fn_92cbbf99(arg) {
  if (
    arg &&
    arg.__esModule &&
    Object.prototype.hasOwnProperty.call(arg, "default")
  ) {
    return arg.default;
  }
  return arg;
}
let local_657db3b7;
const local_e3981bba = {
  exports: {},
};
let local_657db3b7_2;
let local_657db3b7_3;
let local_657db3b7_4;
let local_657db3b7_5;
let local_657db3b7_6;
const local_6aea6aaa = local_657db3b7
  ? local_e3981bba.exports
  : ((local_657db3b7 = 1),
    (local_657db3b7_2 =
      /^(?=((?:[a-zA-Z0-9+\-.]+:)?))\1(?=((?:\/\/[^\/?#]*)?))\2(?=((?:(?:[^?#\/]*\/)*[^;?#\/]*)?))\3((?:;[^?#]*)?)(\?[^#]*)?(#[^]*)?$/),
    (local_657db3b7_3 = /^(?=([^\/?#]*))\1([^]*)$/),
    (local_657db3b7_4 = /(?:\/|^)\.(?=\/)/g),
    (local_657db3b7_5 = /(?:\/|^)\.\.\/(?!\.\.\/)[^\/]*(?=\/)/g),
    (local_e3981bba.exports = local_657db3b7_6 =
      {
        buildAbsoluteURL(arg, arg_2, arg_3) {
          arg_3 = arg_3 || {};
          arg = arg.trim();
          if (!(arg_2 = arg_2.trim())) {
            if (!arg_3.alwaysNormalize) {
              return arg;
            }
            const local = local_657db3b7_6.parseURL(arg);
            if (!local) {
              throw new Error("Error trying to parse base URL.");
            }
            local.path = local_657db3b7_6.normalizePath(local.path);
            return local_657db3b7_6.buildURLFromParts(local);
          }
          const local = local_657db3b7_6.parseURL(arg_2);
          if (!local) {
            throw new Error("Error trying to parse relative URL.");
          }
          if (local.scheme) {
            if (arg_3.alwaysNormalize) {
              return (
                (local.path = local_657db3b7_6.normalizePath(local.path)),
                local_657db3b7_6.buildURLFromParts(local)
              );
            }
            return arg_2;
          }
          const local_2 = local_657db3b7_6.parseURL(arg);
          if (!local_2) {
            throw new Error("Error trying to parse base URL.");
          }
          if (!local_2.netLoc && local_2.path && local_2.path[0] !== "/") {
            const local = local_657db3b7_3.exec(local_2.path);
            local_2.netLoc = local[1];
            local_2.path = local[2];
          }
          if (local_2.netLoc && !local_2.path) {
            local_2.path = "/";
          }
          const local_3 = {
            scheme: local_2.scheme,
            netLoc: local.netLoc,
            path: null,
            params: local.params,
            query: local.query,
            fragment: local.fragment,
          };
          if (
            !local.netLoc &&
            ((local_3.netLoc = local_2.netLoc), local.path[0] !== "/")
          ) {
            if (local.path) {
              const local = local_2.path;
              const local_2 =
                local.substring(0, local.lastIndexOf("/") + 1) + local.path;
              local_3.path = local_657db3b7_6.normalizePath(local_2);
            } else {
              local_3.path = local_2.path;
              if (!local.params) {
                local_3.params = local_2.params;
                if (!local.query) {
                  local_3.query = local_2.query;
                }
              }
            }
          }
          if (local_3.path === null) {
            local_3.path = arg_3.alwaysNormalize
              ? local_657db3b7_6.normalizePath(local.path)
              : local.path;
          }
          return local_657db3b7_6.buildURLFromParts(local_3);
        },
        parseURL(arg) {
          const local = local_657db3b7_2.exec(arg);
          if (local) {
            return {
              scheme: local[1] || "",
              netLoc: local[2] || "",
              path: local[3] || "",
              params: local[4] || "",
              query: local[5] || "",
              fragment: local[6] || "",
            };
          }
          return null;
        },
        normalizePath(arg) {
          for (
            arg = arg
              .split("")
              .reverse()
              .join("")
              .replace(local_657db3b7_4, "");
            arg.length !== (arg = arg.replace(local_657db3b7_5, "")).length;
          );
          return arg.split("").reverse().join("");
        },
        buildURLFromParts(arg) {
          return (
            arg.scheme +
            arg.netLoc +
            arg.path +
            arg.params +
            arg.query +
            arg.fragment
          );
        },
      }));
export class clazz_b61feaaa {
  constructor() {
    this.aborted = false;
    this.loaded = 0;
    this.retry = 0;
    this.total = 0;
    this.chunkCount = 0;
    this.bwEstimate = 0;
    this.loading = {
      start: 0,
      first: 0,
      end: 0,
    };
    this.parsing = {
      start: 0,
      end: 0,
    };
    this.buffering = {
      start: 0,
      first: 0,
      end: 0,
    };
  }
}
export var local_b4eba26e = {
  MANIFEST: "manifest",
  LEVEL: "level",
  AUDIO_TRACK: "audioTrack",
  SUBTITLE_TRACK: "subtitleTrack",
  MEDIA_FRAGMENT: "media-fragment",
  KEY: "key",
  STEERING_MANIFEST: "steering-manifest",
  SERVER_CERTIFICATE: "server-certificate",
  INTERSTITIAL_ASSET_LIST: "interstitial-asset-list",
};
export var local_979dabf5 = {
  MAIN: "main",
  AUDIO: "audio",
  SUBTITLE: "subtitle",
};
const local_7ff43735 = {
  AUDIO: "audio",
  VIDEO: "video",
  AUDIOVIDEO: "audiovideo",
};
export class clazz_4627c1b1 {
  constructor(arg) {
    this._byteRange = null;
    this._url = null;
    this._stats = null;
    this._streams = null;
    this.base = undefined;
    this.relurl = undefined;
    if (typeof arg === "string") {
      arg = {
        url: arg,
      };
    }
    this.base = arg;
    (function (arg, arg_2) {
      const local = fn_5994f3fa(arg, arg_2);
      if (local) {
        local.enumerable = true;
        Object.defineProperty(arg, arg_2, local);
      }
    })(this, "stats");
  }
  setByteRange(arg, arg_2) {
    const local = arg.split("@", 2);
    let local_2;
    local_2 =
      local.length === 1
        ? (arg_2 == null ? undefined : arg_2.byteRangeEndOffset) || 0
        : parseInt(local[1]);
    this._byteRange = [local_2, parseInt(local[0]) + local_2];
  }
  get baseurl() {
    return this.base.url;
  }
  get byteRange() {
    if (this._byteRange === null) {
      return [];
    }
    return this._byteRange;
  }
  get byteRangeStartOffset() {
    return this.byteRange[0];
  }
  get byteRangeEndOffset() {
    return this.byteRange[1];
  }
  get elementaryStreams() {
    if (this._streams === null) {
      this._streams = {
        [local_7ff43735.AUDIO]: null,
        [local_7ff43735.VIDEO]: null,
        [local_7ff43735.AUDIOVIDEO]: null,
      };
    }
    return this._streams;
  }
  set elementaryStreams(arg) {
    this._streams = arg;
  }
  get hasStats() {
    return this._stats !== null;
  }
  get hasStreams() {
    return this._streams !== null;
  }
  get stats() {
    if (this._stats === null) {
      this._stats = new clazz_b61feaaa();
    }
    return this._stats;
  }
  set stats(arg) {
    this._stats = arg;
  }
  get url() {
    if (!this._url && this.relurl) {
      this._url = local_6aea6aaa.buildAbsoluteURL(this.baseurl, this.relurl, {
        alwaysNormalize: true,
      });
    }
    return this._url || "";
  }
  set url(arg) {
    this._url = arg;
  }
  clearElementaryStreamInfo() {
    const { elementaryStreams: local } = this;
    local[local_7ff43735.AUDIO] = null;
    local[local_7ff43735.VIDEO] = null;
    local[local_7ff43735.AUDIOVIDEO] = null;
    this.url = null;
  }
}
function fn_359b9722(arg) {
  return arg.sn !== "initSegment";
}
function fn_e785c5c0(arg, arg_2) {
  return (
    arg.sn === (arg_2 == null ? undefined : arg_2.sn) &&
    arg.level === arg_2.level
  );
}
function fn_a33612a8(arg, arg_2) {
  return (
    arg.sn === (arg_2 == null ? undefined : arg_2.sn) &&
    arg.level === arg_2.level &&
    arg.cc === arg_2.cc
  );
}
export class clazz_be3af3b2 extends clazz_4627c1b1 {
  constructor(arg, arg_2) {
    super(arg_2);
    this._decryptdata = null;
    this._programDateTime = null;
    this._ref = null;
    this._bitrate = undefined;
    this.rawProgramDateTime = null;
    this.tagList = [];
    this.duration = 0;
    this.sn = 0;
    this.levelkeys = undefined;
    this.type = undefined;
    this.loader = null;
    this.keyLoader = null;
    this.level = -1;
    this.cc = 0;
    this.startPTS = undefined;
    this.endPTS = undefined;
    this.startDTS = undefined;
    this.endDTS = undefined;
    this.start = 0;
    this.playlistOffset = 0;
    this.deltaPTS = undefined;
    this.maxStartPTS = undefined;
    this.minEndPTS = undefined;
    this.data = undefined;
    this.bitrateTest = false;
    this.title = null;
    this.initSegment = null;
    this.endList = undefined;
    this.gap = undefined;
    this.urlId = 0;
    this.type = arg;
  }
  get byteLength() {
    if (this.hasStats) {
      const local = this.stats.total;
      if (local) {
        return local;
      }
    }
    if (this.byteRange.length) {
      const local = this.byteRange[0];
      const local_2 = this.byteRange[1];
      if (local_2369c5e7(local) && local_2369c5e7(local_2)) {
        return local_2 - local;
      }
    }
    return null;
  }
  get bitrate() {
    if (this.byteLength) {
      return (8 * this.byteLength) / this.duration;
    }
    if (this._bitrate) {
      return this._bitrate;
    }
    return null;
  }
  set bitrate(arg) {
    this._bitrate = arg;
  }
  get decryptdata() {
    let local;
    const { levelkeys: local_2 } = this;
    if (!local_2 || local_2.NONE) {
      return null;
    }
    if (local_2.identity) {
      if (!this._decryptdata) {
        this._decryptdata = local_2.identity.getDecryptData(this.sn);
      }
    } else if ((local = this._decryptdata) == null || !local.keyId) {
      const local = Object.keys(local_2);
      if (local.length === 1) {
        const local = (this._decryptdata = local_2[local[0]] || null);
        if (local) {
          this._decryptdata = local.getDecryptData(this.sn, local_2);
        }
      }
    }
    return this._decryptdata;
  }
  get end() {
    return this.start + this.duration;
  }
  get endProgramDateTime() {
    if (this.programDateTime === null) {
      return null;
    }
    const local = local_2369c5e7(this.duration) ? this.duration : 0;
    return this.programDateTime + 1000 * local;
  }
  get encrypted() {
    let local;
    if ((local = this._decryptdata) != null && local.encrypted) {
      return true;
    }
    if (this.levelkeys) {
      let local;
      const local_2 = Object.keys(this.levelkeys);
      const local_3 = local_2.length;
      if (
        local_3 > 1 ||
        (local_3 === 1 &&
          (local = this.levelkeys[local_2[0]]) != null &&
          local.encrypted)
      ) {
        return true;
      }
    }
    return false;
  }
  get programDateTime() {
    if (this._programDateTime === null && this.rawProgramDateTime) {
      this.programDateTime = Date.parse(this.rawProgramDateTime);
    }
    return this._programDateTime;
  }
  set programDateTime(arg) {
    if (local_2369c5e7(arg)) {
      this._programDateTime = arg;
    } else {
      this._programDateTime = this.rawProgramDateTime = null;
    }
  }
  get ref() {
    if (fn_359b9722(this)) {
      return (
        this._ref ||
          (this._ref = {
            base: this.base,
            start: this.start,
            duration: this.duration,
            sn: this.sn,
            programDateTime: this.programDateTime,
          }),
        this._ref
      );
    }
    return null;
  }
  addStart(arg) {
    this.setStart(this.start + arg);
  }
  setStart(arg) {
    this.start = arg;
    if (this._ref) {
      this._ref.start = arg;
    }
  }
  setDuration(arg) {
    this.duration = arg;
    if (this._ref) {
      this._ref.duration = arg;
    }
  }
  setKeyFormat(arg) {
    const local = this.levelkeys;
    if (local) {
      let local;
      const local_2 = local[arg];
      if (!(!local_2 || ((local = this._decryptdata) != null && local.keyId))) {
        this._decryptdata = local_2.getDecryptData(this.sn, local);
      }
    }
  }
  abortRequests() {
    let local;
    let local_2;
    if (!((local = this.loader) == null)) {
      local.abort();
    }
    if (!((local_2 = this.keyLoader) == null)) {
      local_2.abort();
    }
  }
  setElementaryStreamInfo(arg, arg_2, arg_3, arg_4, arg_5, arg_6 = false) {
    const { elementaryStreams: local } = this;
    const local_2 = local[arg];
    if (local_2) {
      local_2.startPTS = Math.min(local_2.startPTS, arg_2);
      local_2.endPTS = Math.max(local_2.endPTS, arg_3);
      local_2.startDTS = Math.min(local_2.startDTS, arg_4);
      local_2.endDTS = Math.max(local_2.endDTS, arg_5);
    } else {
      local[arg] = {
        startPTS: arg_2,
        endPTS: arg_3,
        startDTS: arg_4,
        endDTS: arg_5,
        partial: arg_6,
      };
    }
  }
}
export class clazz_63c80644 extends clazz_4627c1b1 {
  constructor(arg, arg_2, arg_3, arg_4, arg_5) {
    super(arg_3);
    this.fragOffset = 0;
    this.duration = 0;
    this.independent = false;
    this.relurl = undefined;
    this.fragment = undefined;
    this.index = undefined;
    this.gap = false;
    this.duration = arg.decimalFloatingPoint("DURATION");
    this.gap = arg.bool("GAP");
    this.independent = arg.bool("INDEPENDENT");
    this.relurl = arg.enumeratedString("URI");
    this.fragment = arg_2;
    this.index = arg_4;
    const local = arg.enumeratedString("BYTERANGE");
    if (local) {
      this.setByteRange(local, arg_5);
    }
    if (arg_5) {
      this.fragOffset = arg_5.fragOffset + arg_5.duration;
    }
  }
  get start() {
    return this.fragment.start + this.fragOffset;
  }
  get end() {
    return this.start + this.duration;
  }
  get loaded() {
    const { elementaryStreams: local } = this;
    return !!(
      local.audio ||
      local.video ||
      local.audiovideo ||
      (this.fragment.type === local_979dabf5.SUBTITLE && this.stats.loaded)
    );
  }
}
function fn_5994f3fa(arg, arg_2) {
  const local = Object.getPrototypeOf(arg);
  if (local) {
    const local = Object.getOwnPropertyDescriptor(local, arg_2);
    return local || fn_5994f3fa(local, arg_2);
  }
}
function fn_8e948dc5() {
  fn_8e948dc5 = Object.assign
    ? Object.assign.bind()
    : function (arg) {
        for (let local = 1; local < arguments.length; local++) {
          const local = arguments[local];
          for (const local in local) {
            if (Object.prototype.hasOwnProperty.call(local, local)) {
              arg[local] = local[local];
            }
          }
        }
        return arg;
      };
  return fn_8e948dc5.apply(null, arguments);
}
function fn_81f28ef4(arg) {
  switch (arg.details) {
    case local_61de2a22.FRAG_LOAD_TIMEOUT:
    case local_61de2a22.KEY_LOAD_TIMEOUT:
    case local_61de2a22.LEVEL_LOAD_TIMEOUT:
    case local_61de2a22.MANIFEST_LOAD_TIMEOUT:
    case local_61de2a22.AUDIO_TRACK_LOAD_TIMEOUT:
    case local_61de2a22.SUBTITLE_TRACK_LOAD_TIMEOUT:
    case local_61de2a22.ASSET_LIST_LOAD_TIMEOUT:
      return true;
  }
  return false;
}
function fn_668264fe(arg) {
  return arg.details.startsWith("key");
}
function fn_b3d0d17c(arg) {
  return fn_668264fe(arg) && !!arg.frag && !arg.frag.decryptdata;
}
function fn_def7e5d4(arg, arg_2) {
  const local = fn_81f28ef4(arg_2);
  return arg.default[`${local ? "timeout" : "error"}Retry`];
}
function fn_4638aa0c(arg, arg_2) {
  const local = arg.backoff === "linear" ? 1 : 2 ** arg_2;
  return Math.min(local * arg.retryDelayMs, arg.maxRetryDelayMs);
}
function fn_e484efd8(arg) {
  return {
    ...arg,
    errorRetry: null,
    timeoutRetry: null,
  };
}
function fn_a88bceb8(arg, arg_2, arg_3, arg_4) {
  if (!arg) {
    return false;
  }
  const local = arg_4 == null ? undefined : arg_4.code;
  const local_2 =
    arg_2 < arg.maxNumRetry &&
    ((function (arg) {
      return fn_307a8769(arg) || (!!arg && (arg < 400 || arg > 499));
    })(local) ||
      !!arg_3);
  if (arg.shouldRetry) {
    return arg.shouldRetry(arg, arg_2, arg_3, arg_4, local_2);
  }
  return local_2;
}
function fn_307a8769(arg) {
  return arg === 0 && navigator.onLine === false;
}
function fn_3f15f4dd(arg, arg_2) {
  return (
    arg_2 > 0 &&
    arg.loadError > 0 &&
    arg.loadErrorTime !== 0 &&
    self.performance.now() - arg.loadErrorTime > arg_2
  );
}
class clazz_5b0829d4 {
  constructor(arg, arg_2 = 0, arg_3 = 0) {
    this.halfLife = undefined;
    this.alpha_ = undefined;
    this.estimate_ = undefined;
    this.totalWeight_ = undefined;
    this.halfLife = arg;
    this.alpha_ = arg ? Math.exp(Math.log(0.5) / arg) : 0;
    this.estimate_ = arg_2;
    this.totalWeight_ = arg_3;
  }
  sample(arg, arg_2) {
    const local = this.alpha_ ** arg;
    this.estimate_ = arg_2 * (1 - local) + local * this.estimate_;
    this.totalWeight_ += arg;
  }
  getTotalWeight() {
    return this.totalWeight_;
  }
  getEstimate() {
    if (this.alpha_) {
      const local = 1 - this.alpha_ ** this.totalWeight_;
      if (local) {
        return this.estimate_ / local;
      }
    }
    return this.estimate_;
  }
}
class clazz_f860038e {
  constructor(arg, arg_2, arg_3, arg_4 = 100) {
    this.defaultEstimate_ = undefined;
    this.minWeight_ = undefined;
    this.minDelayMs_ = undefined;
    this.slow_ = undefined;
    this.fast_ = undefined;
    this.defaultTTFB_ = undefined;
    this.ttfb_ = undefined;
    this.defaultEstimate_ = arg_3;
    this.minWeight_ = 0.001;
    this.minDelayMs_ = 50;
    this.slow_ = new clazz_5b0829d4(arg);
    this.fast_ = new clazz_5b0829d4(arg_2);
    this.defaultTTFB_ = arg_4;
    this.ttfb_ = new clazz_5b0829d4(arg);
  }
  update(arg, arg_2) {
    const { slow_: local, fast_: local_2, ttfb_: local_3 } = this;
    if (local.halfLife !== arg) {
      this.slow_ = new clazz_5b0829d4(
        arg,
        local.getEstimate(),
        local.getTotalWeight(),
      );
    }
    if (local_2.halfLife !== arg_2) {
      this.fast_ = new clazz_5b0829d4(
        arg_2,
        local_2.getEstimate(),
        local_2.getTotalWeight(),
      );
    }
    if (local_3.halfLife !== arg) {
      this.ttfb_ = new clazz_5b0829d4(
        arg,
        local_3.getEstimate(),
        local_3.getTotalWeight(),
      );
    }
  }
  sample(arg, arg_2) {
    if (arg_2 <= 0) {
      return;
    }
    const local = Math.min(this.minDelayMs_, arg_2 / 100000);
    const local_2 = 8 * arg_2;
    const local_3 = Math.max(arg, local) / 1000;
    const local_4 = local_2 / local_3;
    this.fast_.sample(local_3, local_4);
    this.slow_.sample(local_3, local_4);
  }
  sampleTTFB(arg) {
    const local = arg / 1000;
    const local_2 = Math.sqrt(2) * Math.exp(-(local ** 2) / 2);
    this.ttfb_.sample(local_2, Math.max(arg, 5));
  }
  canEstimate() {
    return this.fast_.getTotalWeight() >= this.minWeight_;
  }
  getEstimate() {
    if (this.canEstimate()) {
      return Math.min(this.fast_.getEstimate(), this.slow_.getEstimate());
    }
    return this.defaultEstimate_;
  }
  getEstimateTTFB() {
    if (this.ttfb_.getTotalWeight() >= this.minWeight_) {
      return this.ttfb_.getEstimate();
    }
    return this.defaultTTFB_;
  }
  get defaultEstimate() {
    return this.defaultEstimate_;
  }
  destroy() {}
}
class clazz_2681b65c {
  constructor(arg, arg_2) {
    this.trace = undefined;
    this.debug = undefined;
    this.log = undefined;
    this.warn = undefined;
    this.info = undefined;
    this.error = undefined;
    const local = `[${arg}]:`;
    this.trace = local_7deb83e8;
    this.debug = arg_2.debug.bind(null, local);
    this.log = arg_2.log.bind(null, local);
    this.warn = arg_2.warn.bind(null, local);
    this.info = arg_2.info.bind(null, local);
    this.error = arg_2.error.bind(null, local);
  }
}
const local_7deb83e8 = function () {};
const local_a7abc7cb = {
  trace: local_7deb83e8,
  debug: local_7deb83e8,
  log: local_7deb83e8,
  warn: local_7deb83e8,
  info: local_7deb83e8,
  error: local_7deb83e8,
};
function fn_596e62e6() {
  return {
    ...local_a7abc7cb,
  };
}
function fn_ffa2e76c(arg, arg_2, arg_3) {
  if (arg_2[arg]) {
    return arg_2[arg].bind(arg_2);
  }
  return (function (arg, arg_2) {
    const local = self.console[arg];
    if (local) {
      return local.bind(
        self.console,
        `${arg_2 ? `[${arg_2}] ` : ""}[${arg}] >`,
      );
    }
    return local_7deb83e8;
  })(arg, arg_3);
}
const local_ce9f9c1f = fn_596e62e6();
const local_f090a36f = local_ce9f9c1f;
let local_657db3b7_7;
let local_657db3b7_8;
const local_924673d6 = local_657db3b7_8
  ? local_657db3b7_7
  : ((local_657db3b7_8 = 1), (local_657db3b7_7 = {}));
export var AudioTrackController = fn_92cbbf99(local_924673d6);
export function fn_dcb99836(arg = true) {
  if (typeof self === "undefined") {
    return;
  }
  return (
    ((arg || !self.MediaSource) && self.ManagedMediaSource) ||
    self.MediaSource ||
    self.WebKitMediaSource
  );
}
function fn_7913faee(arg) {
  return (
    arg instanceof ArrayBuffer ||
    (typeof SharedArrayBuffer !== "undefined" &&
      arg instanceof SharedArrayBuffer)
  );
}
const local_e3c2479e = "utf-16";
const local_3fa5a910 = "utf-16be";
const local_05cca7a3 = "utf-16le";
const local_0ff09a25 = "utf-8";
function fn_7850b684(arg, arg_2) {
  return (
    arg_2 + 10 <= arg.length &&
    arg[arg_2] === 73 &&
    arg[arg_2 + 1] === 68 &&
    arg[arg_2 + 2] === 51 &&
    arg[arg_2 + 3] < 255 &&
    arg[arg_2 + 4] < 255 &&
    arg[arg_2 + 6] < 128 &&
    arg[arg_2 + 7] < 128 &&
    arg[arg_2 + 8] < 128 &&
    arg[arg_2 + 9] < 128
  );
}
function fn_f5348e87(arg, arg_2) {
  let local = 0;
  local = (127 & arg[arg_2]) << 21;
  local |= (127 & arg[arg_2 + 1]) << 14;
  local |= (127 & arg[arg_2 + 2]) << 7;
  local |= 127 & arg[arg_2 + 3];
  return local;
}
function fn_467f08c7(arg, arg_2) {
  return (
    fn_7850b684(arg, arg_2) &&
    fn_f5348e87(arg, arg_2 + 6) + 10 <= arg.length - arg_2
  );
}
function fn_7850b684_2(arg, arg_2) {
  return (
    arg_2 + 10 <= arg.length &&
    arg[arg_2] === 51 &&
    arg[arg_2 + 1] === 68 &&
    arg[arg_2 + 2] === 73 &&
    arg[arg_2 + 3] < 255 &&
    arg[arg_2 + 4] < 255 &&
    arg[arg_2 + 6] < 128 &&
    arg[arg_2 + 7] < 128 &&
    arg[arg_2 + 8] < 128 &&
    arg[arg_2 + 9] < 128
  );
}
function fn_1f65519b(arg, arg_2) {
  const local = arg_2;
  let local_2 = 0;
  while (fn_7850b684(arg, arg_2)) {
    local_2 += 10;
    local_2 += fn_f5348e87(arg, arg_2 + 6);
    if (fn_7850b684_2(arg, arg_2 + 10)) {
      local_2 += 10;
    }
    arg_2 += local_2;
  }
  if (local_2 > 0) {
    return arg.subarray(local, local + local_2);
  }
}
function fn_c4b15109(arg, arg_2 = 0, arg_3 = Infinity) {
  return (function (arg, arg_2, arg_3, arg_4) {
    local_2 = arg;
    const local = fn_7913faee(local_2) ? local_2 : local_2.buffer;
    var local_2;
    let local_3 = 1;
    if ("BYTES_PER_ELEMENT" in arg_4) {
      local_3 = arg_4.BYTES_PER_ELEMENT;
    }
    local_8 = arg;
    const local_4 =
      local_8 &&
      fn_7913faee(local_8.buffer) &&
      local_8.byteLength !== undefined &&
      local_8.byteOffset !== undefined
        ? arg.byteOffset
        : 0;
    const local_5 = (local_4 + arg.byteLength) / local_3;
    const local_6 = (local_4 + arg_2) / local_3;
    const local_7 = Math.floor(Math.max(0, Math.min(local_6, local_5)));
    var local_8;
    return new arg_4(
      local,
      local_7,
      Math.floor(Math.min(local_7 + Math.max(arg_3, 0), local_5)) - local_7,
    );
  })(arg, arg_2, arg_3, Uint8Array);
}
function fn_2b9ef809(arg, arg_2 = false) {
  const local = arg_2 ? arg.indexOf(0) : arg.length;
  const local_2 = (function (arg, arg_2 = {}) {
    let local;
    local = fn_7913faee(arg)
      ? new DataView(arg)
      : new DataView(arg.buffer, arg.byteOffset, arg.byteLength);
    let local_2 = 0;
    let { encoding: local_3 } = arg_2;
    if (!local_3) {
      const local = local.getUint8(0);
      const local_2 = local.getUint8(1);
      if (local == 239 && local_2 == 187 && local.getUint8(2) == 191) {
        local_3 = local_0ff09a25;
        local_2 = 3;
      } else if (local == 254 && local_2 == 255) {
        local_3 = local_3fa5a910;
        local_2 = 2;
      } else if (local == 255 && local_2 == 254) {
        local_3 = local_05cca7a3;
        local_2 = 2;
      } else {
        local_3 = local_0ff09a25;
      }
    }
    if (typeof TextDecoder !== "undefined") {
      return new TextDecoder(local_3).decode(local);
    }
    const { byteLength: local_4 } = local;
    const local_5 = local_3 !== local_3fa5a910;
    let local_6;
    let local_7 = "";
    while (local_2 < local_4) {
      switch (local_3) {
        case local_0ff09a25:
          local_6 = local.getUint8(local_2);
          if (local_6 < 128) {
            local_2++;
          } else if (local_6 >= 194 && local_6 <= 223) {
            if (local_2 + 1 < local_4) {
              const local = local.getUint8(local_2 + 1);
              if (local >= 128 && local <= 191) {
                local_6 = ((31 & local_6) << 6) | (63 & local);
                local_2 += 2;
              } else {
                local_2++;
              }
            } else {
              local_2++;
            }
          } else if (local_6 >= 224 && local_6 <= 239) {
            if (local_2 + 2 <= local_4 - 1) {
              const local = local.getUint8(local_2 + 1);
              const local_2 = local.getUint8(local_2 + 2);
              if (
                local >= 128 &&
                local <= 191 &&
                local_2 >= 128 &&
                local_2 <= 191
              ) {
                local_6 =
                  ((15 & local_6) << 12) | ((63 & local) << 6) | (63 & local_2);
                local_2 += 3;
              } else {
                local_2++;
              }
            } else {
              local_2++;
            }
          } else if (local_6 >= 240 && local_6 <= 244) {
            if (local_2 + 3 <= local_4 - 1) {
              const local = local.getUint8(local_2 + 1);
              const local_2 = local.getUint8(local_2 + 2);
              const local_3 = local.getUint8(local_2 + 3);
              if (
                local >= 128 &&
                local <= 191 &&
                local_2 >= 128 &&
                local_2 <= 191 &&
                local_3 >= 128 &&
                local_3 <= 191
              ) {
                local_6 =
                  ((7 & local_6) << 18) |
                  ((63 & local) << 12) |
                  ((63 & local_2) << 6) |
                  (63 & local_3);
                local_2 += 4;
              } else {
                local_2++;
              }
            } else {
              local_2++;
            }
          } else {
            local_2++;
          }
          break;
        case local_3fa5a910:
        case local_e3c2479e:
        case local_05cca7a3:
          local_6 = local.getUint16(local_2, local_5);
          local_2 += 2;
      }
      local_7 += String.fromCodePoint(local_6);
    }
    return local_7;
  })(new DataView(arg.buffer, arg.byteOffset, local), {
    encoding: local_0ff09a25,
  });
  if (arg_2) {
    return local_2;
  }
  return local_2.replace(/\0/g, "");
}
function fn_284f3e3a(arg) {
  const local = {
    key: arg.type,
    description: "",
    data: "",
    mimeType: null,
    pictureType: null,
  };
  if (arg.size < 2) {
    return;
  }
  if (arg.data[0] !== 3) {
    return void console.log(
      "Ignore frame with unrecognized character encoding",
    );
  }
  const local_2 = arg.data.subarray(1).indexOf(0);
  if (-1 === local_2) {
    return;
  }
  const local_3 = fn_2b9ef809(fn_c4b15109(arg.data, 1, local_2));
  const local_4 = arg.data[2 + local_2];
  const local_5 = arg.data.subarray(3 + local_2).indexOf(0);
  if (-1 === local_5) {
    return;
  }
  const local_6 = fn_2b9ef809(fn_c4b15109(arg.data, 3 + local_2, local_5));
  let local_7;
  let local_8;
  if (local_3 === "--\x3e") {
    local_7 = fn_2b9ef809(fn_c4b15109(arg.data, 4 + local_2 + local_5));
  } else {
    local_7 = fn_7913faee((local_8 = arg.data.subarray(4 + local_2 + local_5)))
      ? local_8
      : local_8.byteOffset == 0 &&
          local_8.byteLength == local_8.buffer.byteLength
        ? local_8.buffer
        : new Uint8Array(local_8).buffer;
  }
  local.mimeType = local_3;
  local.pictureType = local_4;
  local.description = local_6;
  local.data = local_7;
  return local;
}
function fn_be032cbb(arg) {
  if (arg.type === "PRIV") {
    return (function (arg) {
      if (arg.size < 2) {
        return;
      }
      const local = fn_2b9ef809(arg.data, true);
      const local_2 = new Uint8Array(arg.data.subarray(local.length + 1));
      return {
        key: arg.type,
        info: local,
        data: local_2.buffer,
      };
    })(arg);
  }
  if (arg.type[0] === "W") {
    return (function (arg) {
      if (arg.type === "WXXX") {
        if (arg.size < 2) {
          return;
        }
        let local = 1;
        const local_2 = fn_2b9ef809(arg.data.subarray(local), true);
        local += local_2.length + 1;
        const local_3 = fn_2b9ef809(arg.data.subarray(local));
        return {
          key: arg.type,
          info: local_2,
          data: local_3,
        };
      }
      const local = fn_2b9ef809(arg.data);
      return {
        key: arg.type,
        info: "",
        data: local,
      };
    })(arg);
  }
  if (arg.type === "APIC") {
    return fn_284f3e3a(arg);
  }
  return (function (arg) {
    if (arg.size < 2) {
      return;
    }
    if (arg.type === "TXXX") {
      let local = 1;
      const { data: local_2 } = arg;
      const local_3 = fn_2b9ef809(local_2.subarray(local), true);
      local += local_3.length + 1;
      const local_4 = fn_2b9ef809(local_2.subarray(local));
      return {
        key: arg.type,
        info: local_3,
        data: local_4,
      };
    }
    const local = fn_2b9ef809(arg.data.subarray(1));
    return {
      key: arg.type,
      info: "",
      data: local,
    };
  })(arg);
}
function fn_9f88b0bb(arg) {
  const local = String.fromCharCode(arg[0], arg[1], arg[2], arg[3]);
  const local_2 = fn_f5348e87(arg, 4);
  return {
    type: local,
    size: local_2,
    data: arg.subarray(10, 10 + local_2),
  };
}
const local_f06debfc = 10;
const local_f06debfc_2 = 10;
function fn_7d939cf1(arg) {
  let local = 0;
  const local_2 = [];
  while (fn_7850b684(arg, local)) {
    const local = fn_f5348e87(arg, local + 6);
    if ((arg[local + 5] >> 6) & 1) {
      local += local_f06debfc;
    }
    local += local_f06debfc;
    const local_2 = local + local;
    while (local + local_f06debfc_2 < local_2) {
      const local = fn_9f88b0bb(arg.subarray(local));
      const local_2 = fn_be032cbb(local);
      if (local_2) {
        local_2.push(local_2);
      }
      local += local.size + local_f06debfc;
    }
    if (fn_7850b684_2(arg, local)) {
      local += local_f06debfc;
    }
  }
  return local_2;
}
function fn_659addb8(arg) {
  return (
    arg &&
    arg.key === "PRIV" &&
    arg.info === "com.apple.streaming.transportStreamTimestamp"
  );
}
function fn_76acf999(arg) {
  if (arg.data.byteLength === 8) {
    const local = new Uint8Array(arg.data);
    const local_2 = 1 & local[3];
    let local_3 =
      (local[4] << 23) + (local[5] << 15) + (local[6] << 7) + local[7];
    local_3 /= 45;
    if (local_2) {
      local_3 += 47721858.84;
    }
    return Math.round(local_3);
  }
}
function fn_48c0c424(arg) {
  const local = fn_7d939cf1(arg);
  for (const local of local) {
    if (fn_659addb8(local)) {
      return fn_76acf999(local);
    }
  }
}
function fn_cd6cc822(arg) {
  let local = "";
  for (let local = 0; local < arg.length; local++) {
    let local = arg[local].toString(16);
    if (local.length < 2) {
      local = `0${local}`;
    }
    local += local;
  }
  return local;
}
function fn_5ac1fec2(arg) {
  return Uint8Array.from(
    arg
      .replace(/^0x/, "")
      .replace(/([\da-fA-F]{2}) ?/g, "0x$1 ")
      .replace(/ +$/, "")
      .split("./hls.js"),
  ).buffer;
}
function fn_7637ec26(arg) {
  return String.fromCharCode.apply(null, arg);
}
const local_de28067f = 2 ** 32 - 1;
const local_0e80523a = {
  avc1: 1635148593,
  avcC: 1635148611,
  hvc1: 1752589105,
  hvcC: 1752589123,
  btrt: 1651798644,
  dinf: 1684631142,
  dref: 1685218662,
  esds: 1702061171,
  free: 1718773093,
  ftyp: 1718909296,
  hdlr: 1751411826,
  mdat: 1835295092,
  mdhd: 1835296868,
  mdia: 1835297121,
  mfhd: 1835427940,
  minf: 1835626086,
  moof: 1836019558,
  moov: 1836019574,
  mp4a: 1836069985,
  ".mp3": 778924083,
  dac3: 1684103987,
  "ac-3": 1633889587,
  mvex: 1836475768,
  mvhd: 1836476516,
  pasp: 1885434736,
  sdtp: 1935963248,
  stbl: 1937007212,
  stco: 1937007471,
  stsc: 1937011555,
  stsd: 1937011556,
  stsz: 1937011578,
  stts: 1937011827,
  tfdt: 1952867444,
  tfhd: 1952868452,
  traf: 1953653094,
  trak: 1953653099,
  trun: 1953658222,
  trex: 1953654136,
  tkhd: 1953196132,
  vmhd: 1986881636,
  smhd: 1936549988,
};
const local_d968b24d = {
  video: 1,
  audio: 2,
  id3: 3,
  text: 4,
};
function fn_fe5ba1f7(arg, arg_2) {
  const local = (arg[arg_2] << 8) | arg[arg_2 + 1];
  if (local < 0) {
    return 65536 + local;
  }
  return local;
}
function fn_2b007cab(arg, arg_2) {
  const local =
    (arg[arg_2] << 24) |
    (arg[arg_2 + 1] << 16) |
    (arg[arg_2 + 2] << 8) |
    arg[arg_2 + 3];
  if (local < 0) {
    return 4294967296 + local;
  }
  return local;
}
function fn_3f43012d(arg, arg_2) {
  let local = fn_2b007cab(arg, arg_2);
  local *= 2 ** 32;
  local += fn_2b007cab(arg, arg_2 + 4);
  return local;
}
function fn_e7517d09(arg, arg_2) {
  let local = "";
  for (let local = arg_2; local < arg.length; local++) {
    local += String.fromCharCode(arg[local]);
    if (arg[local] === 0) {
      return local;
    }
  }
  return null;
}
function fn_e26ab495(arg, arg_2) {
  return (
    (arg[arg_2] << 24) |
    (arg[arg_2 + 1] << 16) |
    (arg[arg_2 + 2] << 8) |
    arg[arg_2 + 3]
  );
}
function fn_401b8d04(arg, arg_2, arg_3) {
  arg[arg_2] = arg_3 >> 24;
  arg[arg_2 + 1] = (arg_3 >> 16) & 255;
  arg[arg_2 + 2] = (arg_3 >> 8) & 255;
  arg[arg_2 + 3] = 255 & arg_3;
}
function fn_2b158022(arg, arg_2) {
  const local = [];
  if (arg_2.length) {
    return (fn_2f046da4(arg, arg_2, 0, 0, arg.byteLength, local), local);
  }
  return local;
}
function fn_2f046da4(arg, arg_2, arg_3, arg_4, arg_5, arg_6) {
  const local = arg_2[arg_3];
  if ((local == null ? undefined : local.length) !== 4) {
    return;
  }
  const local_2 = local.charCodeAt(0);
  const local_3 = local.charCodeAt(1);
  const local_4 = local.charCodeAt(2);
  const local_5 = local.charCodeAt(3);
  const local_6 = arg_2.length - 1;
  for (let local = arg_4; local < arg_5;) {
    const local = local + 8 <= arg_5;
    const local_2 =
      local + 4 <= arg_5
        ? 16777216 * arg[local] +
          ((arg[local + 1] << 16) | (arg[local + 2] << 8) | arg[local + 3])
        : fn_2b007cab(arg, local);
    const local_3 = local_2 > 1 ? local + local_2 : arg_5;
    if (
      local &&
      arg[local + 4] === local_2 &&
      arg[local + 5] === local_3 &&
      arg[local + 6] === local_4 &&
      arg[local + 7] === local_5
    ) {
      const local = Math.min(local_3, arg_5);
      if (arg_3 === local_6) {
        arg_6.push(arg.subarray(local + 8, local));
      } else {
        fn_2f046da4(arg, arg_2, arg_3 + 1, local + 8, local, arg_6);
      }
    }
    local = local_3;
  }
}
function fn_97a91d1a(arg) {
  const local = [];
  const local_2 = arg[0];
  let local_3 = 8;
  const local_4 = fn_2b007cab(arg, local_3);
  local_3 += 4;
  let local_5 = 0;
  let local_6 = 0;
  if (local_2 === 0) {
    local_5 = fn_2b007cab(arg, local_3);
    local_6 = fn_2b007cab(arg, local_3 + 4);
    local_3 += 8;
  } else {
    local_5 = fn_3f43012d(arg, local_3);
    local_6 = fn_3f43012d(arg, local_3 + 8);
    local_3 += 16;
  }
  local_3 += 2;
  let local_7 = arg.length + local_6;
  const local_8 = fn_fe5ba1f7(arg, local_3);
  local_3 += 2;
  for (let local = 0; local < local_8; local++) {
    let local = local_3;
    const local_2 = fn_2b007cab(arg, local);
    local += 4;
    const local_3 = 2147483647 & local_2;
    if ((2147483648 & local_2) >>> 31 === 1) {
      local_f090a36f.warn("SIDX has hierarchical references (not supported)");
      return null;
    }
    const local_4 = fn_2b007cab(arg, local);
    local += 4;
    local.push({
      referenceSize: local_3,
      subsegmentDuration: local_4,
      info: {
        duration: local_4 / local_4,
        start: local_7,
        end: local_7 + local_3 - 1,
      },
    });
    local_7 += local_3;
    local += 4;
    local_3 = local;
  }
  return {
    earliestPresentationTime: local_5,
    timescale: local_4,
    version: local_2,
    referencesCount: local_8,
    references: local,
  };
}
function fn_5a0a6441(arg) {
  const local = [];
  const local_2 = fn_2b158022(arg, ["moov", "trak"]);
  for (let local = 0; local < local_2.length; local++) {
    const local = local_2[local];
    const local_2 = fn_2b158022(local, ["tkhd"])[0];
    if (local_2) {
      let local = local_2[0];
      const local_2 = fn_2b007cab(local_2, local === 0 ? 12 : 20);
      const local_3 = fn_2b158022(local, ["mdia", "mdhd"])[0];
      if (local_3) {
        local = local_3[0];
        const local = fn_2b007cab(local_3, local === 0 ? 12 : 20);
        const local_2 = fn_2b158022(local, ["mdia", "hdlr"])[0];
        if (local_2) {
          const local = fn_7637ec26(local_2.subarray(8, 12));
          const local_2 = {
            soun: local_7ff43735.AUDIO,
            vide: local_7ff43735.VIDEO,
          }[local];
          const local_3 = fn_6f1c5861(
            fn_2b158022(local, ["mdia", "minf", "stbl", "stsd"])[0],
          );
          if (local_2) {
            local[local_2] = {
              timescale: local,
              type: local_2,
              stsd: local_3,
            };
            local[local_2] = {
              timescale: local,
              id: local_2,
              ...local_3,
            };
          } else {
            local[local_2] = {
              timescale: local,
              type: local,
              stsd: local_3,
            };
          }
        }
      }
    }
  }
  fn_2b158022(arg, ["moov", "mvex", "trex"]).forEach((arg) => {
    const local = fn_2b007cab(arg, 4);
    const local_2 = local[local];
    if (local_2) {
      local_2.default = {
        duration: fn_2b007cab(arg, 12),
        sampleSize: fn_2b007cab(arg, 16),
        flags: fn_2b007cab(arg, 20),
      };
    }
  });
  return local;
}
function fn_6f1c5861(arg) {
  const local = arg.subarray(8);
  const local_2 = local.subarray(86);
  const local_3 = fn_7637ec26(local.subarray(4, 8));
  let local_4;
  let local_5 = local_3;
  const local_6 = local_3 === "enca" || local_3 === "encv";
  if (local_6) {
    const local = fn_2b158022(local, [local_3])[0];
    fn_2b158022(local.subarray(local_3 === "enca" ? 28 : 78), ["sinf"]).forEach(
      (arg) => {
        const local = fn_2b158022(arg, ["schm"])[0];
        if (local) {
          const local = fn_7637ec26(local.subarray(4, 8));
          if (local === "cbcs" || local === "cenc") {
            const local = fn_2b158022(arg, ["frma"])[0];
            if (local) {
              local_5 = fn_7637ec26(local);
            }
          }
        }
      },
    );
  }
  const local_7 = local_5;
  switch (local_5) {
    case "avc1":
    case "avc2":
    case "avc3":
    case "avc4": {
      const local = fn_2b158022(local_2, ["avcC"])[0];
      if (local && local.length > 3) {
        local_5 += `.${fn_5683d6f9(local[1])}${fn_5683d6f9(local[2])}${fn_5683d6f9(local[3])}`;
        local_4 = fn_32a3bb1b(local_7 === "avc1" ? "dva1" : "dvav", local_2);
      }
      break;
    }
    case "mp4a": {
      const local = fn_2b158022(local, [local_3])[0];
      const local_2 = fn_2b158022(local.subarray(28), ["esds"])[0];
      if (local_2 && local_2.length > 7) {
        let local = 4;
        if (local_2[local++] !== 3) {
          break;
        }
        local = fn_17639960(local_2, local);
        local += 2;
        const local_2 = local_2[local++];
        if (128 & local_2) {
          local += 2;
        }
        if (64 & local_2) {
          local += local_2[local++];
        }
        if (local_2[local++] !== 4) {
          break;
        }
        local = fn_17639960(local_2, local);
        const local_3 = local_2[local++];
        if (local_3 !== 64) {
          break;
        }
        local_5 += `.${fn_5683d6f9(local_3)}`;
        local += 12;
        if (local_2[local++] !== 5) {
          break;
        }
        local = fn_17639960(local_2, local);
        const local_4 = local_2[local++];
        let local_5 = (248 & local_4) >> 3;
        if (local_5 === 31) {
          local_5 += 1 + ((7 & local_4) << 3) + ((224 & local_2[local]) >> 5);
        }
        local_5 += `.${local_5}`;
      }
      break;
    }
    case "hvc1":
    case "hev1": {
      const local = fn_2b158022(local_2, ["hvcC"])[0];
      if (local && local.length > 12) {
        const local = local[1];
        const local_2 = ["", "A", "B", "C"][local >> 6];
        const local_3 = 31 & local;
        const local_4 = fn_2b007cab(local, 2);
        const local_5 = (32 & local) >> 5 ? "H" : "L";
        const local_6 = local[12];
        const local_7 = local.subarray(6, 12);
        local_5 += `.${local_2}${local_3}`;
        local_5 += `.${(function (arg) {
          let local = 0;
          for (let local = 0; local < 32; local++) {
            local |= ((arg >> local) & 1) << (31 - local);
          }
          return local >>> 0;
        })(local_4)
          .toString(16)
          .toUpperCase()}`;
        local_5 += `.${local_5}${local_6}`;
        let local_8 = "";
        for (let local = local_7.length; local--;) {
          const local = local_7[local];
          if (local || local_8) {
            local_8 = `.${local.toString(16).toUpperCase()}${local_8}`;
          }
        }
        local_5 += local_8;
      }
      local_4 = fn_32a3bb1b(local_7 == "hev1" ? "dvhe" : "dvh1", local_2);
      break;
    }
    case "dvh1":
    case "dvhe":
    case "dvav":
    case "dva1":
    case "dav1":
      local_5 = fn_32a3bb1b(local_5, local_2) || local_5;
      break;
    case "vp09": {
      const local = fn_2b158022(local_2, ["vpcC"])[0];
      if (local && local.length > 6) {
        const local = local[4];
        const local_2 = local[5];
        const local_3 = (local[6] >> 4) & 15;
        local_5 += `.${fn_3188a26d(local)}.${fn_3188a26d(local_2)}.${fn_3188a26d(local_3)}`;
      }
      break;
    }
    case "av01": {
      const local = fn_2b158022(local_2, ["av1C"])[0];
      if (local && local.length > 2) {
        const local = local[1] >>> 5;
        const local_2 = 31 & local[1];
        const local_3 = local[2] >>> 7 ? "H" : "M";
        const local_4 = (64 & local[2]) >> 6;
        const local_5 = (32 & local[2]) >> 5;
        const local_6 =
          local === 2 && local_4 ? (local_5 ? 12 : 10) : local_4 ? 10 : 8;
        const local_7 = (16 & local[2]) >> 4;
        const local_8 = (8 & local[2]) >> 3;
        const local_9 = (4 & local[2]) >> 2;
        const local_10 = 3 & local[2];
        const local_11 = 1;
        const local_12 = 1;
        const local_13 = 1;
        const local_14 = 0;
        local_5 += `.${local}.${fn_3188a26d(local_2)}${local_3}.${fn_3188a26d(local_6)}.${local_7}.${local_8}${local_9}${local_10}.${fn_3188a26d(local_11)}.${fn_3188a26d(local_12)}.${fn_3188a26d(local_13)}.${local_14}`;
        local_4 = fn_32a3bb1b("dav1", local_2);
      }
      break;
    }
  }
  return {
    codec: local_5,
    encrypted: local_6,
    supplemental: local_4,
  };
}
function fn_32a3bb1b(arg, arg_2) {
  const local = fn_2b158022(arg_2, ["dvvC"]);
  const local_2 = local.length ? local[0] : fn_2b158022(arg_2, ["dvcC"])[0];
  if (local_2) {
    const local = (local_2[2] >> 1) & 127;
    const local_2 = ((local_2[2] << 5) & 32) | ((local_2[3] >> 3) & 31);
    return `${arg}.${fn_3188a26d(local)}.${fn_3188a26d(local_2)}`;
  }
}
function fn_17639960(arg, arg_2) {
  const local = arg_2 + 5;
  while (128 & arg[arg_2++] && arg_2 < local);
  return arg_2;
}
function fn_5683d6f9(arg) {
  return `0${arg.toString(16).toUpperCase()}`.slice(-2);
}
function fn_3188a26d(arg) {
  return (arg < 10 ? "0" : "") + arg;
}
function fn_f60c76fe(arg, arg_2) {
  fn_2b158022(arg, ["moov", "trak"]).forEach((arg) => {
    const local = fn_2b158022(arg, ["mdia", "minf", "stbl", "stsd"])[0];
    if (!local) {
      return;
    }
    const local_2 = local.subarray(8);
    let local_3 = fn_2b158022(local_2, ["enca"]);
    const local_4 = local_3.length > 0;
    if (!local_4) {
      local_3 = fn_2b158022(local_2, ["encv"]);
    }
    local_3.forEach((arg) => {
      fn_2b158022(local_4 ? arg.subarray(28) : arg.subarray(78), [
        "sinf",
      ]).forEach((arg) => {
        const local = (function (arg) {
          const local = fn_2b158022(arg, ["schm"])[0];
          if (local) {
            const local = fn_7637ec26(local.subarray(4, 8));
            if (local === "cbcs" || local === "cenc") {
              const local = fn_2b158022(arg, ["schi", "tenc"])[0];
              if (local) {
                return local;
              }
            }
          }
        })(arg);
        if (local) {
          arg_2(local, local_4);
        }
      });
    });
  });
}
let local_657db3b7_9;
function fn_9e175829(arg) {
  if (typeof TextDecoder === "undefined") {
    return fn_2b9ef809(arg);
  }
  return (local_657db3b7_9 || (local_657db3b7_9 = new TextDecoder("utf-8")))
    .decode(arg)
    .replace(/\0/g, "");
}
function fn_e2c729ea(arg, arg_2, arg_3, arg_4, arg_5) {
  const local = {};
  let local_2 = false;
  const local_3 = (function (arg) {
    const local = arg.byteLength;
    const local_2 = [];
    for (let local = 0; local < local;) {
      const local = local + 8 <= local;
      const local_2 =
        local + 4 <= local
          ? 16777216 * arg[local] +
            ((arg[local + 1] << 16) | (arg[local + 2] << 8) | arg[local + 3])
          : fn_2b007cab(arg, local);
      const local_3 = local_2 > 1 ? local + local_2 : local;
      if (
        local &&
        arg[local + 4] === 109 &&
        arg[local + 5] === 111 &&
        arg[local + 6] === 111 &&
        arg[local + 7] === 102
      ) {
        const local = Math.min(local_3, local);
        for (let local = local + 8; local < local;) {
          const local = local + 8 <= local;
          const local_2 =
            local + 4 <= local
              ? 16777216 * arg[local] +
                ((arg[local + 1] << 16) |
                  (arg[local + 2] << 8) |
                  arg[local + 3])
              : fn_2b007cab(arg, local);
          const local_3 = local_2 > 1 ? local + local_2 : local;
          if (
            local &&
            arg[local + 4] === 116 &&
            arg[local + 5] === 114 &&
            arg[local + 6] === 97 &&
            arg[local + 7] === 102
          ) {
            const local = Math.min(local_3, local);
            let local_2;
            let local_3;
            const local_4 = [];
            for (let local = local + 8; local < local;) {
              const local = local + 8 <= local;
              const local_2 =
                local + 4 <= local
                  ? 16777216 * arg[local] +
                    ((arg[local + 1] << 16) |
                      (arg[local + 2] << 8) |
                      arg[local + 3])
                  : fn_2b007cab(arg, local);
              const local_3 = local_2 > 1 ? local + local_2 : local;
              if (local && arg[local + 4] === 116) {
                const local = Math.min(local_3, local);
                arg[local + 5] === 102 &&
                arg[local + 6] === 104 &&
                arg[local + 7] === 100
                  ? local_3 || (local_3 = arg.subarray(local + 8, local))
                  : arg[local + 5] === 102 &&
                      arg[local + 6] === 100 &&
                      arg[local + 7] === 116
                    ? local_2 || (local_2 = arg.subarray(local + 8, local))
                    : arg[local + 5] === 114 &&
                      arg[local + 6] === 117 &&
                      arg[local + 7] === 110 &&
                      local_4.push(arg.subarray(local + 8, local));
              }
              local = local_3;
            }
            local_2.push({
              moofOffset: arg.byteOffset + local,
              tfdt: local_2,
              tfhd: local_3,
              truns: local_4,
            });
          }
          local = local_3;
        }
      }
      local = local_3;
    }
    return local_2;
  })(arg);
  const local_4 = arg.byteLength;
  for (let local = 0; local < local_3.length; local++) {
    const {
      moofOffset: local,
      tfdt: local_2,
      tfhd: local_3,
      truns: local_4,
    } = local_3[local];
    const local_5 = fn_2b007cab(local_3, 4);
    const local_6 = arg_2[local_5];
    if (!local_6) {
      continue;
    }
    const local_7 =
      local[local_5] ||
      (local[local_5] = {
        start: NaN,
        duration: 0,
        sampleCount: 0,
        trun: [],
        timescale: local_6.timescale,
        type: local_6.type,
      });
    let local_8;
    if (local_2) {
      const local = local_2[0];
      local_8 = fn_2b007cab(local_2, 4);
      local === 1 &&
        (local_8 === local_de28067f
          ? arg_3.warn(
              "[mp4-demuxer]: Ignoring assumed invalid signed 64-bit track fragment decode time",
            )
          : ((local_8 *= local_de28067f + 1),
            (local_8 += fn_2b007cab(local_2, 8))));
      if (
        local_2369c5e7(local_8) &&
        (!local_2369c5e7(local_7.start) || local_8 < local_7.start)
      ) {
        local_7.start = local_8;
      }
      if (arg_5 && local_2369c5e7(local_8)) {
        arg_5.timeOffset = local_8 / arg_5.timescale;
      }
    }
    const local_9 =
      (arg_5 == null ? undefined : arg_5.trackId) === local_5 &&
      local_6.type === local_7ff43735.VIDEO;
    const local_10 = local_6.default;
    const local_11 = 16777215 & fn_2b007cab(local_3, 0);
    let local_12;
    let local_13 = (local_10 == null ? undefined : local_10.duration) || 0;
    let local_14 = (local_10 == null ? undefined : local_10.sampleSize) || 0;
    let local_15 = 8;
    if (1 & local_11) {
      local_15 += 8;
    }
    if (2 & local_11) {
      local_15 += 4;
    }
    if (8 & local_11) {
      local_13 = fn_2b007cab(local_3, local_15);
      local_12 = local_3.byteOffset - arg.byteOffset + local_15;
      local_15 += 4;
    }
    if (16 & local_11) {
      local_14 = fn_2b007cab(local_3, local_15);
    }
    let local_16 = 0;
    const local_17 = (1 & local_11) != 0;
    const local_18 = !local_17 && (131072 & local_11) != 0;
    if (local_17) {
      local_16 = fn_2b007cab(local_3, 8);
      local_16 *= 2 ** 32;
      local_16 += fn_2b007cab(local_3, 12);
    } else if (local_18) {
      local_16 = local;
    }
    let local_19 = local_8 || 0;
    let local_20 = 0;
    let local_21 = local_13;
    for (let local = 0; local < local_4.length; local++) {
      const local = local_4[local];
      const local_2 = fn_2b007cab(local, 4);
      const local_3 = local_7.sampleCount;
      local_7.sampleCount += local_2;
      const local_4 = 1 & local[3];
      let local_5 = 0;
      const local_6 = 4 & local[3];
      const local_7 = 1 & local[2];
      const local_8 = 2 & local[2];
      const local_9 = 4 & local[2];
      const local_10 = 8 & local[2];
      let local_11 = 8;
      if (local_4) {
        local_5 = fn_e26ab495(local, local_11);
        local_11 += 4;
      }
      if (local_6) {
        if (!(1 & local[local_11 + 1] || local_7.keyFrameIndex !== undefined)) {
          local_7.keyFrameIndex = local_3;
        }
        local_11 += 4;
      }
      let local_12;
      let local_13;
      let local_14;
      let local_15 = local_16 + local_5;
      if (arg_4 || local[1] !== 0 || local[2] !== 6 || local[3] !== 1) {
        if (arg_4) {
          local_12 = [];
          local_13 = {
            sampleOffset: local_15,
            samples: local_12,
            defaultSampleDurationOffset: local_12,
          };
          if (local_15 <= local_4) {
            local_7.trun.push(local_13);
          }
        }
        for (let local = 0; local < local_2; local++) {
          let local;
          let local_2;
          let local_3;
          if (local_7) {
            if (arg_4) {
              local = local.byteOffset - arg.byteOffset + local_11;
            }
            local_21 = fn_2b007cab(local, local_11);
            local_11 += 4;
          } else {
            local_21 = local_13;
          }
          if (local_8) {
            local_14 = fn_2b007cab(local, local_11);
            local_11 += 4;
          } else {
            local_14 = local_14;
          }
          if (local_9) {
            local_3 = 1 & local[local_11 + 1] ? 1 : 0;
            if (arg_4) {
              local_2 = {
                isNonSync: local_3,
                dependsOn: (3 & local[local_11]) == 1 ? 1 : 2,
              };
            }
            local_11 += 4;
          }
          let local_4 = 0;
          if (local_10) {
            local_4 =
              local[0] === 0
                ? fn_2b007cab(local, local_11)
                : fn_e26ab495(local, local_11);
            local_11 += 4;
          }
          if (local_9) {
            let local = local_15;
            let local_2 = 0;
            while (local_2 < local_14) {
              const local = fn_2b007cab(arg, local);
              local += 4;
              if (fn_a71bc2ef(arg_5.isHEVCFlavor, arg[local])) {
                fn_dfe0cb80(
                  arg.subarray(local, local + local),
                  arg_5.isHEVCFlavor ? 2 : 1,
                  arg_5.timeOffset + local_4 / arg_5.timescale,
                  arg_5.samples,
                );
              }
              local += local;
              local_2 += local + 4;
            }
            arg_5.timeOffset += local_21 / arg_5.timescale;
          }
          local_15 += local_14;
          if (local_15 <= local_4) {
            if (local_13 && local !== undefined) {
              local_13.lastSampleDurationOffset = local;
            }
            if (local_3 === 0 && local_7.keyFrameIndex === undefined) {
              local_7.keyFrameIndex = local;
              local_7.keyFrameStart = local_19;
            }
            const local = local_19 + local_4;
            if (!local_2369c5e7(local_7.ptsMin) || local < local_7.ptsMin) {
              local_7.ptsMin = local;
            }
            if (
              !local_2369c5e7(local_7.ptsMax) ||
              local + local_21 > local_7.ptsMax
            ) {
              local_7.ptsMax = local + local_21;
            }
            if (local_12) {
              local_12[local] = {
                cts: local_4,
                duration: local_21,
                flags: local_2,
                size: local_14,
              };
            }
          }
          local_19 += local_21;
          local_20 += local_21;
        }
        if (!local_20 && local_13) {
          local_20 += local_13 * local_2;
        }
      } else {
        let local;
        let local_2;
        const local_3 = local_19;
        const local_4 = local_15;
        const local_5 = local_11;
        let local_6 = -1;
        let local_7 = 0;
        let local_8 = 0;
        let local_9 =
          (local = arg_5 == null ? undefined : arg_5.timeOffset) != null
            ? local
            : 0;
        const local_10 =
          local_13 /
          ((local_2 = arg_5 == null ? undefined : arg_5.timescale) != null
            ? local_2
            : 1);
        const local_11 =
          (arg_5 == null ? undefined : arg_5.isHEVCFlavor) === true;
        const local_12 = local_11 ? 2 : 1;
        for (let local = 0; local < local_2; local++) {
          const local =
            local[local_11] === 0
              ? (local[local_11 + 1] << 16) |
                (local[local_11 + 2] << 8) |
                local[local_11 + 3]
              : fn_2b007cab(local, local_11);
          const local_2 =
            -1 === local_6 &&
            local_7.keyFrameIndex === undefined &&
            (1 & local[local_11 + 5]) == 0;
          local_11 += 8;
          const local_3 = local_15 + local;
          if (local_9) {
            if (local > 0) {
              let local = local_15;
              do {
                const local =
                  arg[local] === 0
                    ? (arg[local + 1] << 16) |
                      (arg[local + 2] << 8) |
                      arg[local + 3]
                    : fn_2b007cab(arg, local);
                local += 4;
                const local_2 = arg[local];
                const local_3 = local_11 ? (local_2 >> 1) & 63 : 31 & local_2;
                if (
                  local_11 ? local_3 === 39 || local_3 === 40 : local_3 === 6
                ) {
                  fn_dfe0cb80(
                    arg.subarray(local, local + local),
                    local_12,
                    local_9,
                    arg_5.samples,
                  );
                }
                local += local;
              } while (local < local_3);
            }
            local_9 += local_10;
          }
          local_15 = local_3;
          if (local_2) {
            local_6 = local;
            local_7 = local_15;
          }
        }
        if (local_15 <= local_4) {
          local_8 = local_2;
        } else {
          let local = local_4;
          let local_2 = local_5;
          for (let local = 0; local < local_2; local++) {
            local +=
              local[local_2] === 0
                ? (local[local_2 + 1] << 16) |
                  (local[local_2 + 2] << 8) |
                  local[local_2 + 3]
                : fn_2b007cab(local, local_2);
            if (local > local_4) {
              break;
            }
            local_8 = local + 1;
            local_2 += 8;
          }
        }
        if (local_9) {
          arg_5.timeOffset = local_9;
        }
        if (
          -1 !== local_6 &&
          local_7 <= local_4 &&
          local_7.keyFrameIndex === undefined
        ) {
          local_7.keyFrameIndex = local_6;
          local_7.keyFrameStart = local_3 + local_6 * local_13;
        }
        if (local_8) {
          if (!local_2369c5e7(local_7.ptsMin) || local_3 < local_7.ptsMin) {
            local_7.ptsMin = local_3;
          }
          const local = local_3 + local_8 * local_13;
          if (!local_2369c5e7(local_7.ptsMax) || local > local_7.ptsMax) {
            local_7.ptsMax = local;
          }
        }
        const local_13 = local_13 * local_2;
        local_19 = local_3 + local_13;
        local_20 += local_13;
      }
    }
    local_7.duration += local_20;
    if (local_7.duration) {
      local_2 = true;
    }
  }
  if (!local_2) {
    let local = Infinity;
    let local_2 = 0;
    const local_3 = fn_2b158022(arg, ["sidx"]);
    for (let local = 0; local < local_3.length; local++) {
      const local = fn_97a91d1a(local_3[local]);
      if (local != null && local.references) {
        local = Math.min(
          local,
          local.earliestPresentationTime / local.timescale,
        );
        const local = local.references.reduce(
          (arg, arg_2) => arg + arg_2.info.duration || 0,
          0,
        );
        local_2 = Math.max(
          local_2,
          local + local.earliestPresentationTime / local.timescale,
        );
      }
    }
    if (local_2 && local_2369c5e7(local_2)) {
      Object.keys(local).forEach((arg) => {
        if (!local[arg].duration) {
          local[arg].duration =
            local_2 * local[arg].timescale - local[arg].start;
        }
      });
    }
  }
  return local;
}
function fn_71efc4d4(arg, arg_2) {
  const local = new Uint8Array(arg.length + arg_2.length);
  local.set(arg);
  local.set(arg_2, arg.length);
  return local;
}
function fn_64e0bf0a(arg) {
  if (!arg) {
    return false;
  }
  const local = arg.substring(0, 4);
  return (
    local === "hvc1" || local === "hev1" || local === "dvh1" || local === "dvhe"
  );
}
function fn_a71bc2ef(arg, arg_2) {
  if (arg) {
    const local = (arg_2 >> 1) & 63;
    return local === 39 || local === 40;
  }
  return (31 & arg_2) === 6;
}
function fn_dfe0cb80(arg, arg_2, arg_3, arg_4) {
  const local = fn_ca8daa6e(arg);
  let local_2 = 0;
  local_2 += arg_2;
  let local_3 = 0;
  let local_4 = 0;
  let local_5 = 0;
  while (local_2 < local.length) {
    local_3 = 0;
    do {
      if (local_2 >= local.length) {
        break;
      }
      local_5 = local[local_2++];
      local_3 += local_5;
    } while (local_5 === 255);
    local_4 = 0;
    do {
      if (local_2 >= local.length) {
        break;
      }
      local_5 = local[local_2++];
      local_4 += local_5;
    } while (local_5 === 255);
    const local = local.length - local_2;
    let local_2 = local_2;
    if (local_4 < local) {
      local_2 += local_4;
    } else if (local_4 > local) {
      local_f090a36f.error(
        `Malformed SEI payload. ${local_4} is too small, only ${local} bytes left to parse.`,
      );
      break;
    }
    if (local_3 === 4) {
      if (local[local_2++] === 181) {
        const local = fn_fe5ba1f7(local, local_2);
        local_2 += 2;
        if (local === 49) {
          const local = fn_2b007cab(local, local_2);
          local_2 += 4;
          if (local === 1195456820) {
            const local = local[local_2++];
            if (local === 3) {
              const local = local[local_2++];
              const local_2 = 64 & local;
              const local_3 = local_2 ? 2 + 3 * (31 & local) : 0;
              const local_4 = new Uint8Array(local_3);
              if (local_2) {
                local_4[0] = local;
                for (let local = 1; local < local_3; local++) {
                  local_4[local] = local[local_2++];
                }
              }
              arg_4.push({
                type: local,
                payloadType: local_3,
                pts: arg_3,
                bytes: local_4,
              });
            }
          }
        }
      }
    } else if (local_3 === 5 && local_4 > 16) {
      const local = [];
      for (let local = 0; local < 16; local++) {
        const local = local[local_2++].toString(16);
        local.push(local.length == 1 ? `0${local}` : local);
        if (!(local !== 3 && local !== 5 && local !== 7 && local !== 9)) {
          local.push("-");
        }
      }
      const local_2 = local_4 - 16;
      const local_3 = new Uint8Array(local_2);
      for (let local = 0; local < local_2; local++) {
        local_3[local] = local[local_2++];
      }
      arg_4.push({
        payloadType: local_3,
        pts: arg_3,
        uuid: local.join(""),
        userData: fn_9e175829(local_3),
        userDataBytes: local_3,
      });
    }
  }
}
function fn_ca8daa6e(arg) {
  const local = arg.byteLength;
  let local_2;
  let local_3 = arg.indexOf(3, 3);
  while (-1 !== local_3) {
    if (arg[local_3 - 1] === 0 && arg[local_3 - 2] === 0) {
      (local_2 || (local_2 = [])).push(local_3);
    }
    local_3 = arg.indexOf(3, local_3 + 1);
  }
  if (!local_2) {
    return arg;
  }
  const local_4 = local - local_2.length;
  const local_5 = new Uint8Array(local_4);
  let local_6 = 0;
  let local_7 = 0;
  for (let local = 0; local < local_4; local_7++, local++) {
    local_7 === local_2[local_6] && (local_7++, local_6++);
    local_5[local] = arg[local_7];
  }
  return local_5;
}
const local_95a4cb72 = fn_8f2092fb("userAgent");
let local_657db3b7_10;
let local_657db3b7_11;
let local_657db3b7_12;
function fn_8f2092fb(arg) {
  try {
    return navigator[arg] || "";
  } catch (error) {}
  return "";
}
function fn_5afc1340() {
  if (local_657db3b7_10 === undefined) {
    const local = local_95a4cb72.match(/Chrome\/(\d+)/i);
    local_657db3b7_10 = local ? parseInt(local[1]) : 0;
  }
  return local_657db3b7_10;
}
fn_8f2092fb("vendor");
const local_623b8e89 = {
  audio: {
    a3ds: 1,
    "ac-3": 0.95,
    "ac-4": 1,
    alac: 0.9,
    alaw: 1,
    dra1: 1,
    "dts+": 1,
    "dts-": 1,
    dtsc: 1,
    dtse: 1,
    dtsh: 1,
    "ec-3": 0.9,
    enca: 1,
    fLaC: 0.9,
    flac: 0.9,
    FLAC: 0.9,
    g719: 1,
    g726: 1,
    m4ae: 1,
    mha1: 1,
    mha2: 1,
    mhm1: 1,
    mhm2: 1,
    mlpa: 1,
    mp4a: 1,
    "raw ": 1,
    Opus: 1,
    opus: 1,
    samr: 1,
    sawb: 1,
    sawp: 1,
    sevc: 1,
    sqcp: 1,
    ssmv: 1,
    twos: 1,
    ulaw: 1,
  },
  video: {
    avc1: 1,
    avc2: 1,
    avc3: 1,
    avc4: 1,
    avcp: 1,
    av01: 0.8,
    dav1: 0.8,
    drac: 1,
    dva1: 1,
    dvav: 1,
    dvh1: 0.7,
    dvhe: 0.7,
    encv: 1,
    hev1: 0.75,
    hvc1: 0.75,
    mjp2: 1,
    mp4v: 1,
    mvc1: 1,
    mvc2: 1,
    mvc3: 1,
    mvc4: 1,
    resv: 1,
    rv60: 1,
    s263: 1,
    svc1: 1,
    svc2: 1,
    "vc-1": 1,
    vp08: 1,
    vp09: 0.9,
  },
  text: {
    stpp: 1,
    wvtt: 1,
  },
  image: {
    mjpg: 1,
  },
};
function fn_5d75e399(arg, arg_2) {
  const local = local_623b8e89[arg_2];
  return !!local && !!local[arg.slice(0, 4)];
}
function fn_1671aeeb(arg, arg_2, arg_3 = true) {
  return !arg.split(",").some((arg) => !fn_e9ed086f(arg, arg_2, arg_3));
}
function fn_e9ed086f(arg, arg_2, arg_3 = true) {
  let local;
  const local_2 = fn_dcb99836(arg_3);
  return (
    (local =
      local_2 == null
        ? undefined
        : local_2.isTypeSupported(fn_36e77b74(arg, arg_2))) != null && local
  );
}
function fn_36e77b74(arg, arg_2) {
  return `${arg_2}/mp4;codecs=${arg}`;
}
function fn_cb79484b(arg) {
  if (arg) {
    const local = arg.substring(0, 4);
    return local_623b8e89.video[local];
  }
  return 2;
}
function fn_b801d13c(arg) {
  const local = /\(Windows.+Firefox\//i.test(local_95a4cb72);
  return arg.split(",").reduce((arg, arg_2) => {
    const local = local && fn_64e0bf0a(arg_2) ? 9 : local_623b8e89.video[arg_2];
    if (local) {
      return (2 * local + arg) / (arg ? 3 : 2);
    }
    return (local_623b8e89.audio[arg_2] + arg) / (arg ? 2 : 1);
  }, 0);
}
const local_603ced16 = {};
const local_b30b1ab0 = /flac|opus|mp4a\.40\.34/i;
function fn_c7734ab6(arg, arg_2 = true) {
  return arg.replace(local_b30b1ab0, (arg) =>
    (function (arg, arg_2 = true) {
      if (local_603ced16[arg]) {
        return local_603ced16[arg];
      }
      const local = {
        flac: ["flac", "fLaC", "FLAC"],
        opus: ["opus", "Opus"],
        "mp4a.40.34": ["mp3"],
      }[arg];
      for (let local = 0; local < local.length; local++) {
        let local;
        if (fn_e9ed086f(local[local], "audio", arg_2)) {
          local_603ced16[arg] = local[local];
          return local[local];
        }
        if (
          local[local] === "mp3" &&
          (local = fn_dcb99836(arg_2)) != null &&
          local.isTypeSupported("audio/mpeg")
        ) {
          return "";
        }
      }
      return arg;
    })(arg.toLowerCase(), arg_2),
  );
}
function fn_21327be7(arg, arg_2) {
  if (
    arg &&
    (arg.length > 4 ||
      -1 !== ["ac-3", "ec-3", "alac", "fLaC", "Opus"].indexOf(arg)) &&
    (fn_a7ab8d3a(arg, "audio") || fn_a7ab8d3a(arg, "video"))
  ) {
    return arg;
  }
  if (arg_2) {
    const local = arg_2.split(",");
    if (local.length > 1) {
      if (arg) {
        for (let local = local.length; local--;) {
          if (local[local].substring(0, 4) === arg.substring(0, 4)) {
            return local[local];
          }
        }
      }
      return local[0];
    }
  }
  return arg_2 || arg;
}
function fn_a7ab8d3a(arg, arg_2) {
  return fn_5d75e399(arg, arg_2) && fn_e9ed086f(arg, arg_2);
}
function fn_2078d991(arg) {
  const local = fn_dcb99836(arg) || {
    isTypeSupported: () => false,
  };
  return {
    mpeg: local.isTypeSupported("audio/mpeg"),
    mp3: local.isTypeSupported('audio/mp4; codecs="mp3"'),
    ac3: false,
  };
}
function fn_ecbdd831(arg, arg_2, arg_3) {
  const local = encodeURIComponent(arg_2);
  const local_2 = `${local}=${encodeURIComponent(arg_3)}`;
  let local_3 = false;
  const local_4 = [];
  arg.search
    .substring(1)
    .split("&")
    .forEach((arg) => {
      arg === local || arg.startsWith(`${local}=`)
        ? local_3 || (local_4.push(local_2), (local_3 = true))
        : arg && local_4.push(arg);
    });
  if (!local_3) {
    local_4.push(local_2);
  }
  arg.search = local_4.join("&");
}
const local_49611780 = ["NONE", "TYPE-0", "TYPE-1", null];
const local_9cf186bf = ["SDR", "PQ", "HLG"];
export var local_6b577ebc = {
  No: "",
  Yes: "YES",
  v2: "v2",
};
function fn_90280ace(arg) {
  const { canSkipUntil: local, canSkipDateRanges: local_2, age: local_3 } = arg;
  if (local && local_3 < local / 2) {
    if (local_2) {
      return local_6b577ebc.v2;
    }
    return local_6b577ebc.Yes;
  }
  return local_6b577ebc.No;
}
export class clazz_f0c1797e {
  constructor(arg, arg_2, arg_3) {
    this.msn = undefined;
    this.part = undefined;
    this.skip = undefined;
    this.msn = arg;
    this.part = arg_2;
    this.skip = arg_3;
  }
  addDirectives(arg) {
    const local = new self.URL(arg);
    if (this.msn !== undefined) {
      fn_ecbdd831(local, "_HLS_msn", this.msn.toString());
    }
    if (this.part !== undefined) {
      fn_ecbdd831(local, "_HLS_part", this.part.toString());
    }
    if (this.skip) {
      fn_ecbdd831(local, "_HLS_skip", this.skip);
    }
    return local.href;
  }
}
export class clazz_2a346305 {
  constructor(arg) {
    this._attrs = undefined;
    this.audioCodec = undefined;
    this.bitrate = undefined;
    this.codecSet = undefined;
    this.url = undefined;
    this.frameRate = undefined;
    this.height = undefined;
    this.id = undefined;
    this.name = undefined;
    this.supplemental = undefined;
    this.videoCodec = undefined;
    this.width = undefined;
    this.imageCodec = undefined;
    this.iframes = undefined;
    this.details = undefined;
    this.fragmentError = 0;
    this.loadError = 0;
    this.loadErrorTime = 0;
    this.loaded = undefined;
    this.realBitrate = 0;
    this.supportedPromise = undefined;
    this.supportedResult = undefined;
    this._avgBitrate = 0;
    this._audioGroups = undefined;
    this._subtitleGroups = undefined;
    this._urlId = 0;
    this.url = [arg.url];
    this._attrs = [arg.attrs];
    this.bitrate = arg.bitrate;
    if (arg.details) {
      this.details = arg.details;
    }
    this.id = arg.id || 0;
    this.name = arg.name;
    this.width = arg.width || 0;
    this.height = arg.height || 0;
    this.frameRate = arg.attrs.optionalFloat("FRAME-RATE", 0);
    this._avgBitrate = arg.attrs.decimalInteger("AVERAGE-BANDWIDTH");
    this.audioCodec = arg.audioCodec;
    this.videoCodec = arg.videoCodec;
    if ("imageCodec" in arg) {
      this.imageCodec = arg.imageCodec;
    }
    this.codecSet = [arg.videoCodec, arg.audioCodec]
      .filter((arg) => !!arg)
      .map((arg) => arg.substring(0, 4))
      .join(",");
    if ("supplemental" in arg) {
      var local;
      this.supplemental = arg.supplemental;
      const local =
        (local = arg.supplemental) == null ? undefined : local.videoCodec;
      if (local && local !== arg.videoCodec) {
        this.codecSet += `,${local.substring(0, 4)}`;
      }
    }
    if ("iframes" in arg && arg.iframes) {
      this.iframes = true;
    } else {
      this.addGroupId("audio", arg.attrs.AUDIO);
      this.addGroupId("text", arg.attrs.SUBTITLES);
    }
  }
  get maxBitrate() {
    return Math.max(this.realBitrate, this.bitrate);
  }
  get averageBitrate() {
    return this._avgBitrate || this.realBitrate || this.bitrate;
  }
  get attrs() {
    return this._attrs[0];
  }
  get codecs() {
    return this.attrs.CODECS || "";
  }
  get pathwayId() {
    return this.attrs["PATHWAY-ID"] || ".";
  }
  get videoRange() {
    return this.attrs["VIDEO-RANGE"] || "SDR";
  }
  get score() {
    return this.attrs.optionalFloat("SCORE", 0);
  }
  get uri() {
    return this.url[0] || "";
  }
  hasAudioGroup(arg) {
    return fn_9122f973(this._audioGroups, arg);
  }
  hasSubtitleGroup(arg) {
    return fn_9122f973(this._subtitleGroups, arg);
  }
  get audioGroups() {
    return this._audioGroups;
  }
  get subtitleGroups() {
    return this._subtitleGroups;
  }
  addGroupId(arg, arg_2) {
    if (arg_2) {
      if (arg === "audio") {
        let local = this._audioGroups;
        if (!local) {
          local = this._audioGroups = [];
        }
        if (-1 === local.indexOf(arg_2)) {
          local.push(arg_2);
        }
      } else if (arg === "text") {
        let local = this._subtitleGroups;
        if (!local) {
          local = this._subtitleGroups = [];
        }
        if (-1 === local.indexOf(arg_2)) {
          local.push(arg_2);
        }
      }
    }
  }
  get urlId() {
    return 0;
  }
  set urlId(arg) {}
  get audioGroupIds() {
    if (this.audioGroups) {
      return [this.audioGroupId];
    }
  }
  get textGroupIds() {
    if (this.subtitleGroups) {
      return [this.textGroupId];
    }
  }
  get audioGroupId() {
    let local;
    if ((local = this.audioGroups) == null) {
      return undefined;
    }
    return local[0];
  }
  get textGroupId() {
    let local;
    if ((local = this.subtitleGroups) == null) {
      return undefined;
    }
    return local[0];
  }
  addFallback() {}
}
function fn_9122f973(arg, arg_2) {
  return !(!arg_2 || !arg) && -1 !== arg.indexOf(arg_2);
}
function fn_f47b80b3(arg, arg_2) {
  let local = false;
  let local_2 = [];
  if (arg) {
    local = arg !== "SDR";
    local_2 = [arg];
  }
  if (arg_2) {
    local_2 = arg_2.allowedVideoRanges || local_9cf186bf.slice(0);
    const local = local_2.join("") !== "SDR" && !arg_2.videoCodec;
    local =
      arg_2.preferHDR !== undefined
        ? arg_2.preferHDR
        : local &&
          (function () {
            if (typeof matchMedia === "function") {
              const local = matchMedia("(dynamic-range: high)");
              const local_2 = matchMedia("bad query");
              if (local.media !== local_2.media) {
                return local.matches === true;
              }
            }
            return false;
          })();
    if (!local) {
      local_2 = ["SDR"];
    }
  }
  return {
    preferHDR: local,
    allowedVideoRanges: local_2,
  };
}
const local_85bd9a02 = (arg, arg_2) =>
  JSON.stringify(
    arg,
    ((arg) => {
      const local = new WeakSet();
      return (arg, arg_2) => {
        if (arg) {
          arg_2 = arg(arg, arg_2);
        }
        if (typeof arg_2 === "object" && arg_2 !== null) {
          if (local.has(arg_2)) {
            return;
          }
          local.add(arg_2);
        }
        return arg_2;
      };
    })(arg_2),
  );
function fn_ea4cb6f1(arg, arg_2) {
  local_f090a36f.log(
    `[abr] start candidates with "${arg}" ignored because ${arg_2}`,
  );
}
function fn_315e13c2(arg) {
  return arg.reduce(
    (arg, arg_2) => {
      let local = arg.groups[arg_2.groupId];
      if (!local) {
        local = arg.groups[arg_2.groupId] = {
          tracks: [],
          channels: {
            2: 0,
          },
          hasDefault: false,
          hasAutoSelect: false,
        };
      }
      local.tracks.push(arg_2);
      const local_2 = arg_2.channels || "2";
      local.channels[local_2] = (local.channels[local_2] || 0) + 1;
      local.hasDefault = local.hasDefault || arg_2.default;
      local.hasAutoSelect = local.hasAutoSelect || arg_2.autoselect;
      if (local.hasDefault) {
        arg.hasDefaultAudio = true;
      }
      if (local.hasAutoSelect) {
        arg.hasAutoSelectAudio = true;
      }
      return arg;
    },
    {
      hasDefaultAudio: false,
      hasAutoSelectAudio: false,
      groups: {},
    },
  );
}
function fn_294ea532(arg, arg_2) {
  let local;
  return (
    !!arg &&
    arg !== ((local = arg_2.loadLevelObj) == null ? undefined : local.uri)
  );
}
export class clazz_6ad37ba1 extends clazz_2681b65c {
  constructor(arg) {
    super("abr", arg.logger);
    this.hls = undefined;
    this.lastLevelLoadSec = 0;
    this.lastLoadedFragLevel = -1;
    this.firstSelection = -1;
    this.firstAutoFloor = -1;
    this._nextAutoLevel = -1;
    this.nextAutoLevelKey = "";
    this.audioTracksByGroup = null;
    this.codecTiers = null;
    this.timer = -1;
    this.fragCurrent = null;
    this.partCurrent = null;
    this.bitrateTestDelay = 0;
    this.rebufferNotice = -1;
    this.supportedCache = {};
    this.bwEstimator = undefined;
    this._abandonRulesCheck = (arg) => {
      var local;
      const { fragCurrent: local_2, partCurrent: local_3, hls: local_4 } = this;
      if (!local_4) {
        return;
      }
      const { autoLevelEnabled: local_5, media: local_6 } = local_4;
      if (!local_2 || !local_6) {
        return;
      }
      const local_7 = performance.now();
      const local_8 = local_3 ? local_3.stats : local_2.stats;
      const local_9 = local_3 ? local_3.duration : local_2.duration;
      const local_10 = local_7 - local_8.loading.start;
      const local_11 = local_4.minAutoLevel;
      const local_12 = local_2.level;
      const local_13 = this._nextAutoLevel;
      if (
        local_8.aborted ||
        (local_8.loaded && local_8.loaded === local_8.total) ||
        local_12 <= local_11
      ) {
        this.clearTimer();
        return void (this._nextAutoLevel = -1);
      }
      if (!local_5) {
        return;
      }
      const local_14 = local_13 > -1 && local_13 !== local_12;
      const local_15 = !!arg || local_14;
      if (
        !local_15 &&
        (local_6.paused || !local_6.playbackRate || !local_6.readyState)
      ) {
        return;
      }
      const local_16 = local_4.mainForwardBufferInfo;
      if (!local_15 && local_16 === null) {
        return;
      }
      const local_17 = this.bwEstimator.getEstimateTTFB();
      const local_18 = Math.abs(local_6.playbackRate);
      if (local_10 <= Math.max(local_17, (local_9 / (2 * local_18)) * 1000)) {
        return;
      }
      const local_19 = local_16 ? local_16.len / local_18 : 0;
      const local_20 = local_8.loading.first
        ? local_8.loading.first - local_8.loading.start
        : -1;
      const local_21 = local_8.loaded && local_20 > -1;
      const local_22 = this.getBwEstimate();
      const local_23 = local_4.levels;
      const local_24 = local_23[local_12];
      const local_25 = Math.max(
        local_8.loaded,
        Math.round(
          (local_9 * (local_2.bitrate || local_24.averageBitrate)) / 8,
        ),
      );
      let local_26 = local_21 ? local_10 - local_20 : local_10;
      if (local_26 < 1 && local_21) {
        local_26 = Math.min(local_10, (8 * local_8.loaded) / local_22);
      }
      const local_27 = local_21 ? (1000 * local_8.loaded) / local_26 : 0;
      const local_28 = local_17 / 1000;
      const local_29 = local_27
        ? (local_25 - local_8.loaded) / local_27
        : (8 * local_25) / local_22 + local_28;
      if (local_29 <= local_19) {
        return;
      }
      const local_30 = local_27 ? 8 * local_27 : local_22;
      const local_31 =
        ((local =
          (arg == null ? undefined : arg.details) ||
          local_4.latestLevelDetails) == null
          ? undefined
          : local.live) === true;
      const local_32 = local_4.config.abrBandWidthUpFactor;
      let local_33;
      let local_34 = Number.POSITIVE_INFINITY;
      for (local_33 = local_12 - 1; local_33 > local_11; local_33--) {
        const local = local_23[local_33].maxBitrate;
        const local_2 = !local_23[local_33].details || local_31;
        local_34 = this.getTimeToLoadFrag(
          local_28,
          local_30,
          local_9 * local,
          local_2,
        );
        if (local_34 < Math.min(local_19, local_9 + local_28)) {
          break;
        }
      }
      if (local_34 >= local_29) {
        return;
      }
      if (local_34 > 10 * local_9) {
        return;
      }
      if (local_21) {
        this.bwEstimator.sample(
          local_10 - Math.min(local_17, local_20),
          local_8.loaded,
        );
      } else {
        this.bwEstimator.sampleTTFB(local_10);
      }
      const local_35 = local_23[local_33].maxBitrate;
      if (this.getBwEstimate() * local_32 > local_35) {
        this.firstAutoFloor = Math.min(local_33, local_4.firstLevel);
        this.resetEstimator(local_35);
      }
      const local_36 = this.findBestLevel(
        local_35,
        local_11,
        local_33,
        0,
        local_19,
        1,
        1,
      );
      if (local_36 > -1) {
        local_33 = local_36;
      }
      this.warn(
        `Fragment ${local_2.sn}${local_3 ? ` part ${local_3.index}` : ""} of level ${local_12} is loading too slowly;\n      Fragment duration: ${local_2.duration.toFixed(3)}\n      Time to underbuffer: ${local_19.toFixed(3)} s\n      Estimated load time for current fragment: ${local_29.toFixed(3)} s\n      Estimated load time for down switch fragment: ${local_34.toFixed(3)} s\n      TTFB estimate: ${0 | local_20} ms\n      Current BW estimate: ${local_2369c5e7(local_22) ? 0 | local_22 : "Unknown"} bps\n      New BW estimate: ${0 | this.getBwEstimate()} bps\n      Switching to level ${local_33} @ ${0 | local_35} bps`,
      );
      local_4.nextLoadLevel = local_33;
      local_4.nextAutoLevel = local_33;
      this.clearTimer();
      const local_37 = () => {
        this.clearTimer();
        const local = this.hls;
        if (
          this.fragCurrent === local_2 &&
          local.loadLevel === local_33 &&
          local_33 > 0
        ) {
          const local = this.getStarvationDelay();
          this.warn(
            `Aborting inflight request ${local_33 > 0 ? "and switching down" : ""}\n      Fragment duration: ${local_2.duration.toFixed(3)} s\n      Time to underbuffer: ${local.toFixed(3)} s`,
          );
          local_2.abortRequests();
          this.fragCurrent = null;
          this.partCurrent = null;
          if (local_33 > local_11) {
            let local = this.findBestLevel(
              local.levels[local_11].bitrate,
              local_11,
              local_33,
              0,
              local,
              1,
              1,
            );
            if (-1 === local) {
              local = local_11;
            }
            local.nextLoadLevel = local;
            local.nextAutoLevel = local;
            this.firstAutoFloor = Math.min(local, local.firstLevel);
            this.resetEstimator(local.levels[local].bitrate);
          }
        }
      };
      if (local_14 || local_29 > 2 * local_34) {
        local_37();
      } else {
        this.timer = self.setInterval(local_37, 1000 * local_34);
      }
      local_4.trigger(local_c4934a06.FRAG_LOAD_EMERGENCY_ABORTED, {
        frag: local_2,
        part: local_3,
        stats: local_8,
      });
    };
    this.hls = arg;
    this.bwEstimator = this.initEstimator();
    this.registerListeners();
  }
  resetEstimator(arg) {
    if (this.hls) {
      if (arg) {
        this.log(`setting initial bwe to ${arg}`);
        this.hls.config.abrEwmaDefaultEstimate = arg;
      }
      this.firstSelection = -1;
      this.bwEstimator = this.initEstimator();
    }
  }
  initEstimator() {
    const local = this.hls.config;
    return new clazz_f860038e(
      local.abrEwmaSlowVoD,
      local.abrEwmaFastVoD,
      local.abrEwmaDefaultEstimate,
    );
  }
  registerListeners() {
    const local = this.hls;
    local.on(local_c4934a06.MANIFEST_LOADING, this.onManifestLoading, this);
    local.on(local_c4934a06.FRAG_LOADING, this.onFragLoading, this);
    local.on(local_c4934a06.FRAG_LOADED, this.onFragLoaded, this);
    local.on(local_c4934a06.FRAG_BUFFERED, this.onFragBuffered, this);
    local.on(local_c4934a06.LEVEL_SWITCHING, this.onLevelSwitching, this);
    local.on(local_c4934a06.LEVEL_LOADED, this.onLevelLoaded, this);
    local.on(local_c4934a06.LEVELS_UPDATED, this.onLevelsUpdated, this);
    local.on(
      local_c4934a06.MAX_AUTO_LEVEL_UPDATED,
      this.onMaxAutoLevelUpdated,
      this,
    );
    local.on(local_c4934a06.ERROR, this.onError, this);
  }
  unregisterListeners() {
    const { hls: local } = this;
    if (local) {
      local.off(local_c4934a06.MANIFEST_LOADING, this.onManifestLoading, this);
      local.off(local_c4934a06.FRAG_LOADING, this.onFragLoading, this);
      local.off(local_c4934a06.FRAG_LOADED, this.onFragLoaded, this);
      local.off(local_c4934a06.FRAG_BUFFERED, this.onFragBuffered, this);
      local.off(local_c4934a06.LEVEL_SWITCHING, this.onLevelSwitching, this);
      local.off(local_c4934a06.LEVEL_LOADED, this.onLevelLoaded, this);
      local.off(local_c4934a06.LEVELS_UPDATED, this.onLevelsUpdated, this);
      local.off(
        local_c4934a06.MAX_AUTO_LEVEL_UPDATED,
        this.onMaxAutoLevelUpdated,
        this,
      );
      local.off(local_c4934a06.ERROR, this.onError, this);
    }
  }
  destroy() {
    this.unregisterListeners();
    this.clearTimer();
    this.hls = null;
    this._abandonRulesCheck = null;
    this.supportedCache = null;
    this.audioTracksByGroup = null;
    this.codecTiers = null;
    this.fragCurrent = null;
    this.partCurrent = null;
  }
  onManifestLoading(arg, arg_2) {
    this.lastLoadedFragLevel = -1;
    this.firstSelection = -1;
    this.firstAutoFloor = -1;
    this.lastLevelLoadSec = 0;
    this.supportedCache = {};
    this.fragCurrent = null;
    this.partCurrent = null;
    this.onLevelsUpdated();
    this.clearTimer();
  }
  onLevelsUpdated() {
    if (this.lastLoadedFragLevel > -1 && this.fragCurrent) {
      this.lastLoadedFragLevel = this.fragCurrent.level;
    }
    this._nextAutoLevel = -1;
    this.onMaxAutoLevelUpdated();
    this.codecTiers = null;
    this.audioTracksByGroup = null;
  }
  onMaxAutoLevelUpdated() {
    this.firstSelection = -1;
    this.nextAutoLevelKey = "";
  }
  onFragLoading(arg, arg_2) {
    const local = arg_2.frag;
    if (!this.ignoreFragment(local)) {
      let local;
      if (!local.bitrateTest) {
        this.fragCurrent = local;
        this.partCurrent = (local = arg_2.part) != null ? local : null;
      }
      this.clearTimer();
      this.timer = self.setInterval(this._abandonRulesCheck, 100);
    }
  }
  onLevelSwitching(arg, arg_2) {
    this.clearTimer();
  }
  onError(arg, arg_2) {
    if (!arg_2.fatal) {
      switch (arg_2.details) {
        case local_61de2a22.BUFFER_ADD_CODEC_ERROR:
        case local_61de2a22.BUFFER_APPEND_ERROR:
          this.lastLoadedFragLevel = -1;
          this.firstSelection = -1;
          break;
        case local_61de2a22.FRAG_LOAD_TIMEOUT: {
          const local = arg_2.frag;
          const { fragCurrent: local_2, partCurrent: local_3 } = this;
          if (local && fn_a33612a8(local, local_2)) {
            const local = performance.now();
            const local_2 = local_3 ? local_3.stats : local.stats;
            const local_3 = local - local_2.loading.start;
            const local_4 = local_2.loading.first
              ? local_2.loading.first - local_2.loading.start
              : -1;
            if (local_2.loaded && local_4 > -1) {
              const local = this.bwEstimator.getEstimateTTFB();
              this.bwEstimator.sample(
                local_3 - Math.min(local, local_4),
                local_2.loaded,
              );
            } else {
              this.bwEstimator.sampleTTFB(local_3);
            }
          }
          break;
        }
      }
    }
  }
  getTimeToLoadFrag(arg, arg_2, arg_3, arg_4) {
    return arg + arg_3 / arg_2 + (arg_4 ? arg + this.lastLevelLoadSec : 0);
  }
  onLevelLoaded(arg, arg_2) {
    const local = this.hls.config;
    const { loading: local_2 } = arg_2.stats;
    const local_3 = local_2.end - local_2.first;
    if (local_2369c5e7(local_3)) {
      this.lastLevelLoadSec = local_3 / 1000;
    }
    if (arg_2.details.live) {
      this.bwEstimator.update(local.abrEwmaSlowLive, local.abrEwmaFastLive);
    } else {
      this.bwEstimator.update(local.abrEwmaSlowVoD, local.abrEwmaFastVoD);
    }
    if (this.timer > -1) {
      this._abandonRulesCheck(arg_2.levelInfo);
    }
  }
  onFragLoaded(arg, arg_2) {
    let local;
    const { frag: local_2, part: local_3 } = arg_2;
    const local_4 = local_3 ? local_3.stats : local_2.stats;
    if (local_2.type === local_979dabf5.MAIN) {
      this.bwEstimator.sampleTTFB(
        local_4.loading.first - local_4.loading.start,
      );
    }
    if (!this.ignoreFragment(local_2)) {
      this.clearTimer();
      if (local_2.level === this._nextAutoLevel) {
        this._nextAutoLevel = -1;
      }
      this.firstSelection = -1;
      if ((local = this.hls) != null && local.config.abrMaxWithRealBitrate) {
        const local = local_3 ? local_3.duration : local_2.duration;
        const local_2 = this.hls.levels[local_2.level];
        const local_3 =
          (local_2.loaded ? local_2.loaded.bytes : 0) + local_4.loaded;
        const local_4 = (local_2.loaded ? local_2.loaded.duration : 0) + local;
        local_2.loaded = {
          bytes: local_3,
          duration: local_4,
        };
        local_2.realBitrate = Math.round((8 * local_3) / local_4);
      }
      if (local_2.bitrateTest) {
        const local = {
          stats: local_4,
          frag: local_2,
          part: local_3,
          id: local_2.type,
        };
        this.onFragBuffered(local_c4934a06.FRAG_BUFFERED, local);
        local_2.bitrateTest = false;
      } else {
        this.lastLoadedFragLevel = local_2.level;
      }
    }
  }
  onFragBuffered(arg, arg_2) {
    const { frag: local, part: local_2 } = arg_2;
    const local_3 =
      local_2 != null && local_2.stats.loaded ? local_2.stats : local.stats;
    if (local_3.aborted) {
      return;
    }
    if (this.ignoreFragment(local)) {
      return;
    }
    const local_4 =
      ((local.bitrate || 0) >= 100000
        ? local_3.parsing.end
        : local_3.loading.end) -
      local_3.loading.start -
      Math.min(
        local_3.loading.first - local_3.loading.start,
        this.bwEstimator.getEstimateTTFB(),
      );
    this.bwEstimator.sample(local_4, local_3.loaded);
    local_3.bwEstimate = this.getBwEstimate();
    if (local.bitrateTest) {
      this.bitrateTestDelay = local_4 / 1000;
    } else {
      this.bitrateTestDelay = 0;
      if (this.firstAutoFloor > -1 && this.bwEstimator.canEstimate()) {
        this.firstAutoFloor = -1;
      }
    }
  }
  ignoreFragment(arg) {
    return arg.type !== local_979dabf5.MAIN || arg.sn === "initSegment";
  }
  clearTimer() {
    if (this.timer > -1) {
      self.clearInterval(this.timer);
      this.timer = -1;
    }
  }
  get firstAutoLevel() {
    const { hls: local } = this;
    if (!local) {
      return 0;
    }
    const { maxAutoLevel: local_2, minAutoLevel: local_3 } = local;
    const local_4 = this.getBwEstimate();
    const local_5 = this.getStarvationDelay();
    const local_6 = local.config.maxStarvationDelay;
    const local_7 = this.findBestLevel(
      local_4,
      local_3,
      local_2,
      local_5 / 2,
      local_6,
      1,
      1,
    );
    if (local_7 > -1) {
      return local_7;
    }
    const local_8 = local.firstLevel;
    const local_9 = -1 === this.firstAutoFloor ? Infinity : this.firstAutoFloor;
    const local_10 = Math.min(Math.max(local_8, local_3), local_2, local_9);
    this.warn(
      `Could not find best starting auto level. Defaulting to first in playlist ${local_8} clamped to ${local_10}`,
    );
    return local_10;
  }
  get forcedAutoLevel() {
    if (this.nextAutoLevelKey) {
      return -1;
    }
    return this._nextAutoLevel;
  }
  get nextAutoLevel() {
    if (!this.hls) {
      return -1;
    }
    const local = this.forcedAutoLevel;
    const local_2 = this.bwEstimator.canEstimate();
    const local_3 = this.lastLoadedFragLevel > -1;
    if (!(
      -1 === local ||
      (local_2 && local_3 && this.nextAutoLevelKey !== this.getAutoLevelKey())
    )) {
      return local;
    }
    const local_4 =
      local_2 && local_3 ? this.getNextABRAutoLevel() : this.firstAutoLevel;
    if (-1 !== local) {
      const local = this.hls.levels;
      if (
        local.length > Math.max(local, local_4) &&
        local[local].loadError <= local[local_4].loadError
      ) {
        return local;
      }
    }
    this._nextAutoLevel = local_4;
    this.nextAutoLevelKey = this.getAutoLevelKey();
    return local_4;
  }
  getAutoLevelKey() {
    return `${this.getBwEstimate()}_${this.getStarvationDelay().toFixed(2)}`;
  }
  getNextABRAutoLevel() {
    const { fragCurrent: local, partCurrent: local_2, hls: local_3 } = this;
    if (!local_3) {
      return -1;
    }
    if (local_3.levels.length <= 1) {
      return local_3.loadLevel;
    }
    const {
      maxAutoLevel: local_4,
      config: local_5,
      minAutoLevel: local_6,
    } = local_3;
    const local_7 = local_2 ? local_2.duration : local ? local.duration : 0;
    const local_8 = this.getBwEstimate();
    const local_9 = this.getStarvationDelay();
    let local_10 = local_5.abrBandWidthFactor;
    let local_11 = local_5.abrBandWidthUpFactor;
    if (local_9) {
      const local = this.findBestLevel(
        local_8,
        local_6,
        local_4,
        local_9,
        0,
        local_10,
        local_11,
      );
      if (local >= 0) {
        this.rebufferNotice = -1;
        return local;
      }
    }
    let local_12 = local_7
      ? Math.min(local_7, local_5.maxStarvationDelay)
      : local_5.maxStarvationDelay;
    if (!local_9) {
      const local = this.bitrateTestDelay;
      if (local) {
        local_12 =
          (local_7
            ? Math.min(local_7, local_5.maxLoadingDelay)
            : local_5.maxLoadingDelay) - local;
        this.info(
          `bitrate test took ${Math.round(1000 * local)}ms, set first fragment max fetchDuration to ${Math.round(1000 * local_12)} ms`,
        );
        local_10 = 1;
        local_11 = 1;
      }
    }
    const local_13 = this.findBestLevel(
      local_8,
      local_6,
      local_4,
      local_9,
      local_12,
      local_10,
      local_11,
    );
    if (this.rebufferNotice !== local_13) {
      this.rebufferNotice = local_13;
      this.info(
        `${local_9 ? "rebuffering expected" : "buffer is empty"}, optimal quality level ${local_13}`,
      );
    }
    if (local_13 > -1) {
      return local_13;
    }
    const local_14 = local_3.levels[local_6];
    const local_15 = local_3.loadLevelObj;
    if (
      local_15 &&
      (local_14 == null ? undefined : local_14.bitrate) < local_15.bitrate
    ) {
      return local_6;
    }
    return local_3.loadLevel;
  }
  getStarvationDelay() {
    const local = this.hls;
    const local_2 = local == null ? undefined : local.media;
    if (!local_2) {
      return Infinity;
    }
    const local_3 =
      local_2 && local_2.playbackRate !== 0
        ? Math.abs(local_2.playbackRate)
        : 1;
    const local_4 = local.mainForwardBufferInfo;
    return (local_4 ? local_4.len : 0) / local_3;
  }
  getBwEstimate() {
    return this.bwEstimator.getEstimate();
  }
  findBestLevel(arg, arg_2, arg_3, arg_4, arg_5, arg_6, arg_7) {
    const {
      hls: local,
      lastLoadedFragLevel: local_2,
      fragCurrent: local_3,
      partCurrent: local_4,
    } = this;
    if (!local) {
      return -1;
    }
    const local_5 = arg_4 + arg_5;
    const local_6 = -1 === local_2 ? local.firstLevel : local_2;
    const {
      levels: local_7,
      allAudioTracks: local_8,
      loadLevel: local_9,
      latestLevelDetails: local_10,
      config: local_11,
    } = local;
    if (local_7.length === 1) {
      return 0;
    }
    const local_12 = local_7[local_6];
    const local_13 = !(local_10 == null || !local_10.live);
    const local_14 = -1 === local_9 || -1 === local_2;
    let local_15;
    let local_16 = "SDR";
    let local_17 = (local_12 == null ? undefined : local_12.frameRate) || 0;
    const { audioPreference: local_18, videoPreference: local_19 } = local_11;
    if (!this.audioTracksByGroup) {
      this.audioTracksByGroup = fn_315e13c2(local_8);
    }
    let local_20 = -1;
    if (local_14) {
      if (-1 !== this.firstSelection) {
        return this.firstSelection;
      }
      const local =
        this.codecTiers ||
        (this.codecTiers = (function (arg, arg_2, arg_3, arg_4) {
          return arg.slice(arg_3, arg_4 + 1).reduce((arg, arg_2, arg_3) => {
            if (!arg_2.codecSet) {
              return arg;
            }
            const local = arg_2.audioGroups;
            let local_2 = arg[arg_2.codecSet];
            if (!local_2) {
              arg[arg_2.codecSet] = local_2 = {
                minBitrate: Infinity,
                minHeight: Infinity,
                minFramerate: Infinity,
                minIndex: arg_3,
                maxScore: 0,
                videoRanges: {
                  SDR: 0,
                },
                channels: {
                  2: 0,
                },
                hasDefaultAudio: !local,
                fragmentError: 0,
              };
            }
            local_2.minBitrate = Math.min(local_2.minBitrate, arg_2.bitrate);
            const local_3 = Math.min(arg_2.height, arg_2.width);
            local_2.minHeight = Math.min(local_2.minHeight, local_3);
            local_2.minFramerate = Math.min(
              local_2.minFramerate,
              arg_2.frameRate,
            );
            local_2.minIndex = Math.min(local_2.minIndex, arg_3);
            local_2.maxScore = Math.max(local_2.maxScore, arg_2.score);
            local_2.fragmentError += arg_2.fragmentError;
            local_2.videoRanges[arg_2.videoRange] =
              (local_2.videoRanges[arg_2.videoRange] || 0) + 1;
            return arg;
          }, {});
        })(local_7, 0, arg_2, arg_3));
      const local_2 = (function (arg, arg_2, arg_3, arg_4, arg_5) {
        const local = Object.keys(arg);
        const local_2 = arg_4 == null ? undefined : arg_4.channels;
        const local_3 = arg_4 == null ? undefined : arg_4.audioCodec;
        const local_4 = arg_5 == null ? undefined : arg_5.videoCodec;
        const local_5 = local_2 && parseInt(local_2) === 2;
        let local_6 = false;
        let local_7 = false;
        let local_8 = Infinity;
        let local_9 = Infinity;
        let local_10 = Infinity;
        let local_11 = Infinity;
        let local_12 = 0;
        let local_13 = [];
        const { preferHDR: local_14, allowedVideoRanges: local_15 } =
          fn_f47b80b3(arg_2, arg_5);
        for (let local = local.length; local--;) {
          const local = arg[local[local]];
          if (!local_6) {
            local_6 = local.channels[2] > 0;
          }
          local_8 = Math.min(local_8, local.minHeight);
          local_9 = Math.min(local_9, local.minFramerate);
          local_10 = Math.min(local_10, local.minBitrate);
          if (local_15.filter((arg) => local.videoRanges[arg] > 0).length > 0) {
            local_7 = true;
          }
        }
        local_8 = local_2369c5e7(local_8) ? local_8 : 0;
        local_9 = local_2369c5e7(local_9) ? local_9 : 0;
        const local_16 = Math.max(1080, local_8);
        const local_17 = Math.max(30, local_9);
        local_10 = local_2369c5e7(local_10) ? local_10 : arg_3;
        arg_3 = Math.max(local_10, arg_3);
        if (!local_7) {
          arg_2 = undefined;
        }
        const local_18 = local.length > 1;
        return {
          codecSet: local.reduce((arg, arg_2) => {
            const local = arg[arg_2];
            if (arg_2 === arg) {
              return arg;
            }
            local_13 = local_7
              ? local_15.filter((arg) => local.videoRanges[arg] > 0)
              : [];
            if (local_18) {
              if (local.minBitrate > arg_3) {
                fn_ea4cb6f1(
                  arg_2,
                  `min bitrate of ${local.minBitrate} > current estimate of ${arg_3}`,
                );
                return arg;
              }
              if (!local.hasDefaultAudio) {
                fn_ea4cb6f1(
                  arg_2,
                  "no renditions with default or auto-select sound found",
                );
                return arg;
              }
              if (local_3 && arg_2.indexOf(local_3.substring(0, 4)) % 5 != 0) {
                fn_ea4cb6f1(
                  arg_2,
                  `audio codec preference "${local_3}" not found`,
                );
                return arg;
              }
              if (local_2 && !local_5) {
                if (!local.channels[local_2]) {
                  fn_ea4cb6f1(
                    arg_2,
                    `no renditions with ${local_2} channel sound found (channels options: ${Object.keys(local.channels)})`,
                  );
                  return arg;
                }
              } else if (
                (!local_3 || local_5) &&
                local_6 &&
                local.channels[2] === 0
              ) {
                fn_ea4cb6f1(arg_2, "no renditions with stereo sound found");
                return arg;
              }
              if (local.minHeight > local_16) {
                fn_ea4cb6f1(
                  arg_2,
                  `min resolution of ${local.minHeight} > maximum of ${local_16}`,
                );
                return arg;
              }
              if (local.minFramerate > local_17) {
                fn_ea4cb6f1(
                  arg_2,
                  `min framerate of ${local.minFramerate} > maximum of ${local_17}`,
                );
                return arg;
              }
              if (!local_13.some((arg) => local.videoRanges[arg] > 0)) {
                fn_ea4cb6f1(
                  arg_2,
                  `no variants with VIDEO-RANGE of ${local_85bd9a02(local_13)} found`,
                );
                return arg;
              }
              if (local_4 && arg_2.indexOf(local_4.substring(0, 4)) % 5 != 0) {
                fn_ea4cb6f1(
                  arg_2,
                  `video codec preference "${local_4}" not found`,
                );
                return arg;
              }
              if (local.maxScore < local_12) {
                fn_ea4cb6f1(
                  arg_2,
                  `max score of ${local.maxScore} < selected max of ${local_12}`,
                );
                return arg;
              }
            }
            if (
              arg &&
              (fn_b801d13c(arg_2) >= fn_b801d13c(arg) ||
                local.fragmentError > arg[arg].fragmentError)
            ) {
              return arg;
            }
            return (
              (local_11 = local.minIndex),
              (local_12 = local.maxScore),
              arg_2
            );
          }, undefined),
          videoRanges: local_13,
          preferHDR: local_14,
          minFramerate: local_9,
          minBitrate: local_10,
          minIndex: local_11,
        };
      })(local, local_16, arg, local_18, local_19);
      const {
        codecSet: local_3,
        videoRanges: local_4,
        minFramerate: local_5,
        minBitrate: local_6,
        minIndex: local_7,
        preferHDR: local_8,
      } = local_2;
      local_20 = local_7;
      local_15 = local_3;
      local_16 = local_8 ? local_4[local_4.length - 1] : local_4[0];
      local_17 = local_5;
      arg = Math.max(arg, local_6);
      this.log(`picked start tier ${local_85bd9a02(local_2)}`);
    } else {
      local_15 = local_12 == null ? undefined : local_12.codecSet;
      local_16 = local_12 == null ? undefined : local_12.videoRange;
    }
    const local_21 = local_4
      ? local_4.duration
      : local_3
        ? local_3.duration
        : 0;
    const local_22 = this.bwEstimator.getEstimateTTFB() / 1000;
    const local_23 = [];
    for (let local = arg_3; local >= arg_2; local--) {
      let local;
      const local_2 = local_7[local];
      const local_3 = local > local_6;
      if (!local_2) {
        continue;
      }
      if (
        ((local_15 && local_2.codecSet !== local_15) ||
          (local_16 && local_2.videoRange !== local_16) ||
          (local_3 && local_17 > local_2.frameRate) ||
          (!local_3 && local_17 > 0 && local_17 < local_2.frameRate) ||
          ((local = local_2.supportedResult) != null &&
            (local = local.decodingInfoResults) != null &&
            local.some((arg) => arg.smooth === false))) &&
        (!local_14 || local !== local_20)
      ) {
        local_23.push(local);
        continue;
      }
      const local_4 = local_2.details;
      const local_5 =
        (local_4
          ? local_4 == null
            ? undefined
            : local_4.partTarget
          : local_4 == null
            ? undefined
            : local_4.averagetargetduration) ||
        local_21 ||
        1;
      let local_6;
      local_6 = local_3 ? arg_7 * arg : arg_6 * arg;
      const local_7 =
        local_21 && arg_4 >= 2 * local_21 && arg_5 === 0
          ? local_2.averageBitrate
          : local_2.maxBitrate;
      const local_8 = this.getTimeToLoadFrag(
        local_22,
        local_6,
        local_7 * local_5,
        !local_4 || local_4.live,
      );
      if (
        local_6 >= local_7 &&
        (local === local_2 ||
          (local_2.loadError === 0 && local_2.fragmentError === 0) ||
          fn_3f15f4dd(local_2, local_11.errorPenaltyExpireMs)) &&
        (local_8 <= local_22 ||
          !local_2369c5e7(local_8) ||
          (local_13 && !this.bitrateTestDelay) ||
          local_8 < local_5)
      ) {
        const local = this.forcedAutoLevel;
        if (!(local === local_9 || (-1 !== local && local === local_9))) {
          if (local_23.length) {
            this.trace(
              `Skipped level(s) ${local_23.join(",")} of ${arg_3} max with CODECS and VIDEO-RANGE:"${local_7[local_23[0]].codecs}" ${local_7[local_23[0]].videoRange}; not compatible with "${local_15}" ${local_16}`,
            );
          }
          this.info(
            `switch candidate:${local_6}->${local} adjustedbw(${Math.round(local_6)})-bitrate=${Math.round(local_6 - local_7)} ttfb:${local_22.toFixed(1)} avgDuration:${local_5.toFixed(1)} maxFetchDuration:${local_5.toFixed(1)} fetchDuration:${local_8.toFixed(1)} firstSelection:${local_14} codecSet:${local_2.codecSet} videoRange:${local_2.videoRange} hls.loadLevel:${local_9}`,
          );
        }
        if (local_14) {
          this.firstSelection = local;
        }
        return local;
      }
    }
    return -1;
  }
  set nextAutoLevel(arg) {
    const local = this.deriveNextAutoLevel(arg);
    if (this._nextAutoLevel !== local) {
      this.nextAutoLevelKey = "";
      this._nextAutoLevel = local;
    }
  }
  deriveNextAutoLevel(arg) {
    if (!this.hls) {
      return -1;
    }
    const { maxAutoLevel: local, minAutoLevel: local_2 } = this.hls;
    return Math.min(Math.max(arg, local_2), local);
  }
}
const local_dbe67ce7 = function (arg, arg_2) {
  let local = 0;
  let local_2 = arg.length - 1;
  let local_3 = null;
  let local_4 = null;
  while (local <= local_2) {
    local_3 = ((local + local_2) / 2) | 0;
    local_4 = arg[local_3];
    const local = arg_2(local_4);
    if (local > 0) {
      local = local_3 + 1;
    } else {
      if (!(local < 0)) {
        return local_4;
      }
      local_2 = local_3 - 1;
    }
  }
  return null;
};
function fn_42482687(arg, arg_2, arg_3 = 0, arg_4 = 0, arg_5 = 0.005) {
  let local = null;
  if (arg) {
    local = arg_2[1 + arg.sn - arg_2[0].sn] || null;
    const local = arg.endDTS - arg_3;
    if (local > 0 && local < 0.0000015) {
      arg_3 += 0.0000015;
    }
    if (local && arg.level !== local.level && local.end <= arg.end) {
      local = arg_2[2 + arg.sn - arg_2[0].sn] || null;
    }
  } else {
    if (arg_3 === 0 && arg_2[0].start === 0) {
      local = arg_2[0];
    }
  }
  if (
    local &&
    (((!arg || arg.level === local.level) &&
      fn_d0fd9982(arg_3, arg_4, local) === 0) ||
      (function (arg, arg_2, arg_3) {
        if (
          (arg_2 == null ? undefined : arg_2.start) === 0 &&
          arg_2.level < arg.level &&
          (arg_2.endPTS || 0) > 0
        ) {
          const local = arg_2.tagList.reduce((arg, arg_2) => {
            if (arg_2[0] === "INF") {
              arg += parseFloat(arg_2[1]);
            }
            return arg;
          }, arg_3);
          return arg.start <= local;
        }
        return false;
      })(local, arg, Math.min(arg_5, arg_4)))
  ) {
    return local;
  }
  const local_2 = local_dbe67ce7(arg_2, fn_d0fd9982.bind(null, arg_3, arg_4));
  if (!local_2 || (local_2 === arg && local)) {
    return local;
  }
  return local_2;
}
function fn_d0fd9982(arg = 0, arg_2 = 0, arg_3) {
  if (arg_3.start <= arg && arg_3.start + arg_3.duration > arg) {
    return 0;
  }
  const local = Math.min(
    arg_2,
    arg_3.duration + (arg_3.deltaPTS ? arg_3.deltaPTS : 0),
  );
  if (arg_3.start + arg_3.duration - local <= arg) {
    return 1;
  }
  if (arg_3.start - local > arg && arg_3.start) {
    return -1;
  }
  return 0;
}
function fn_e255c686(arg, arg_2, arg_3) {
  const local =
    1000 *
    Math.min(arg_2, arg_3.duration + (arg_3.deltaPTS ? arg_3.deltaPTS : 0));
  return (arg_3.endProgramDateTime || 0) - local > arg;
}
export var local_58bcf8ef = {
  DoNothing: 0,
  SendEndCallback: 1,
  SendAlternateToPenaltyBox: 2,
  RemoveAlternatePermanently: 3,
  InsertDiscontinuity: 4,
  RetryRequest: 5,
};
export var local_58bcf8ef_2 = {
  None: 0,
  MoveAllAlternatesMatchingHost: 1,
  MoveAllAlternatesMatchingHDCP: 2,
  MoveAllAlternatesMatchingKey: 4,
  SwitchToSDR: 8,
  ResetMediaSource: 16,
};
export class clazz_be9ada35 extends clazz_2681b65c {
  constructor(arg) {
    super("error-controller", arg.logger);
    this.hls = undefined;
    this.playlistError = 0;
    this.hls = arg;
    this.registerListeners();
  }
  registerListeners() {
    const local = this.hls;
    local.on(local_c4934a06.ERROR, this.onError, this);
    local.on(local_c4934a06.MANIFEST_LOADING, this.onManifestLoading, this);
    local.on(local_c4934a06.LEVEL_UPDATED, this.onLevelUpdated, this);
  }
  unregisterListeners() {
    const local = this.hls;
    if (local) {
      local.off(local_c4934a06.ERROR, this.onError, this);
      local.off(local_c4934a06.ERROR, this.onErrorOut, this);
      local.off(local_c4934a06.MANIFEST_LOADING, this.onManifestLoading, this);
      local.off(local_c4934a06.LEVEL_UPDATED, this.onLevelUpdated, this);
    }
  }
  destroy() {
    this.unregisterListeners();
    this.hls = null;
  }
  startLoad(arg) {}
  stopLoad() {
    this.playlistError = 0;
  }
  getVariantLevelIndex(arg) {
    if ((arg == null ? undefined : arg.type) === local_979dabf5.MAIN) {
      return arg.level;
    }
    return this.getVariantIndex();
  }
  getVariantIndex() {
    let local;
    const local_2 = this.hls;
    const local_3 = local_2.currentLevel;
    if (
      ((local = local_2.loadLevelObj) != null && local.details) ||
      -1 === local_3
    ) {
      return local_2.loadLevel;
    }
    return local_3;
  }
  variantHasKey(arg, arg_2) {
    if (arg) {
      let local;
      if ((local = arg.details) != null && local.hasKey(arg_2)) {
        return true;
      }
      const local_2 = arg.audioGroups;
      if (local_2) {
        return this.hls.allAudioTracks
          .filter((arg) => local_2.indexOf(arg.groupId) >= 0)
          .some((arg) => {
            var local;
            if ((local = arg.details) == null) {
              return undefined;
            }
            return local.hasKey(arg_2);
          });
      }
    }
    return false;
  }
  onManifestLoading() {
    this.playlistError = 0;
  }
  onLevelUpdated() {
    this.playlistError = 0;
  }
  onError(arg, arg_2) {
    let local;
    if (arg_2.fatal) {
      return;
    }
    const local_2 = this.hls;
    const local_3 = arg_2.context;
    switch (arg_2.details) {
      case local_61de2a22.FRAG_LOAD_ERROR:
      case local_61de2a22.FRAG_LOAD_TIMEOUT:
      case local_61de2a22.KEY_LOAD_ERROR:
      case local_61de2a22.KEY_LOAD_TIMEOUT:
        return void (arg_2.errorAction =
          this.getFragRetryOrSwitchAction(arg_2));
      case local_61de2a22.FRAG_PARSING_ERROR:
        if ((local = arg_2.frag) != null && local.gap) {
          return void (arg_2.errorAction = fn_de504ea8());
        }
      case local_61de2a22.FRAG_GAP:
      case local_61de2a22.FRAG_DECRYPT_ERROR:
        arg_2.errorAction = this.getFragRetryOrSwitchAction(arg_2);
        return void (arg_2.errorAction.action =
          local_58bcf8ef.SendAlternateToPenaltyBox);
      case local_61de2a22.PLAYLIST_UNCHANGED_ERROR:
      case local_61de2a22.LEVEL_EMPTY_ERROR:
      case local_61de2a22.LEVEL_PARSING_ERROR:
        {
          let local;
          const local_2 =
            arg_2.parent === local_979dabf5.MAIN
              ? arg_2.level
              : local_2.loadLevel;
          if (
            arg_2.details === local_61de2a22.LEVEL_EMPTY_ERROR &&
            (local = arg_2.context) != null &&
            (local = local.levelDetails) != null &&
            local.live
          ) {
            arg_2.errorAction = this.getPlaylistRetryOrSwitchAction(
              arg_2,
              local_2,
            );
          } else {
            arg_2.levelRetry = false;
            arg_2.errorAction = this.getLevelSwitchAction(arg_2, local_2);
          }
        }
        return;
      case local_61de2a22.LEVEL_LOAD_ERROR:
      case local_61de2a22.LEVEL_LOAD_TIMEOUT:
        return void (
          typeof (local_3 == null ? undefined : local_3.level) === "number" &&
          (arg_2.errorAction = this.getPlaylistRetryOrSwitchAction(
            arg_2,
            local_3.level,
          ))
        );
      case local_61de2a22.AUDIO_TRACK_LOAD_ERROR:
      case local_61de2a22.AUDIO_TRACK_LOAD_TIMEOUT:
      case local_61de2a22.SUBTITLE_LOAD_ERROR:
      case local_61de2a22.SUBTITLE_TRACK_LOAD_TIMEOUT:
        if (local_3) {
          const local = local_2.loadLevelObj;
          if (
            local &&
            ((local_3.type === local_b4eba26e.AUDIO_TRACK &&
              local.hasAudioGroup(local_3.groupId)) ||
              (local_3.type === local_b4eba26e.SUBTITLE_TRACK &&
                local.hasSubtitleGroup(local_3.groupId)))
          ) {
            arg_2.errorAction = this.getPlaylistRetryOrSwitchAction(
              arg_2,
              local_2.loadLevel,
            );
            arg_2.errorAction.action = local_58bcf8ef.SendAlternateToPenaltyBox;
            return void (arg_2.errorAction.flags =
              local_58bcf8ef_2.MoveAllAlternatesMatchingHost);
          }
        }
        return;
      case local_61de2a22.KEY_SYSTEM_STATUS_OUTPUT_RESTRICTED:
        return void (arg_2.errorAction = {
          action: local_58bcf8ef.SendAlternateToPenaltyBox,
          flags: local_58bcf8ef_2.MoveAllAlternatesMatchingHDCP,
        });
      case local_61de2a22.KEY_SYSTEM_SESSION_UPDATE_FAILED:
      case local_61de2a22.KEY_SYSTEM_STATUS_INTERNAL_ERROR:
      case local_61de2a22.KEY_SYSTEM_NO_SESSION:
        return void (arg_2.errorAction = {
          action: local_58bcf8ef.SendAlternateToPenaltyBox,
          flags: local_58bcf8ef_2.MoveAllAlternatesMatchingKey,
        });
      case local_61de2a22.BUFFER_ADD_CODEC_ERROR:
      case local_61de2a22.REMUX_ALLOC_ERROR:
      case local_61de2a22.BUFFER_APPEND_ERROR:
        return void (
          arg_2.errorAction ||
          (arg_2.errorAction = this.getLevelSwitchAction(arg_2, arg_2.level))
        );
      case local_61de2a22.MEDIA_SOURCE_REQUIRES_RESET:
        if (!arg_2.errorAction) {
          arg_2.errorAction = this.getLevelSwitchAction(arg_2, arg_2.level);
        }
        return void (arg_2.errorAction.flags |=
          local_58bcf8ef_2.ResetMediaSource | local_58bcf8ef_2.SwitchToSDR);
      case local_61de2a22.INTERNAL_EXCEPTION:
      case local_61de2a22.BUFFER_APPENDING_ERROR:
      case local_61de2a22.BUFFER_APPEND_NO_PROGRESS:
      case local_61de2a22.BUFFER_FULL_ERROR:
      case local_61de2a22.LEVEL_SWITCH_ERROR:
      case local_61de2a22.BUFFER_STALLED_ERROR:
      case local_61de2a22.BUFFER_SEEK_OVER_HOLE:
      case local_61de2a22.BUFFER_NUDGE_ON_STALL:
        return void (arg_2.errorAction = fn_de504ea8());
    }
    if (arg_2.type === local_60b2d885.KEY_SYSTEM_ERROR) {
      arg_2.levelRetry = false;
      arg_2.errorAction = fn_de504ea8();
    }
  }
  getPlaylistRetryOrSwitchAction(arg, arg_2) {
    const local = fn_def7e5d4(this.hls.config.playlistLoadPolicy, arg);
    const local_2 = this.playlistError++;
    if (fn_a88bceb8(local, local_2, fn_81f28ef4(arg), arg.response)) {
      return {
        action: local_58bcf8ef.RetryRequest,
        flags: local_58bcf8ef_2.None,
        retryConfig: local,
        retryCount: local_2,
      };
    }
    const local_3 = this.getLevelSwitchAction(arg, arg_2);
    if (local) {
      local_3.retryConfig = local;
      local_3.retryCount = local_2;
    }
    return local_3;
  }
  getFragRetryOrSwitchAction(arg) {
    const local = this.hls;
    const local_2 = this.getVariantLevelIndex(arg.frag);
    const local_3 = local.levels[local_2];
    const { fragLoadPolicy: local_4, keyLoadPolicy: local_5 } = local.config;
    const local_6 = fn_def7e5d4(fn_668264fe(arg) ? local_5 : local_4, arg);
    const local_7 = local.levels.reduce(
      (arg, arg_2) => arg + arg_2.fragmentError,
      0,
    );
    if (
      local_3 &&
      (arg.details !== local_61de2a22.FRAG_GAP && local_3.fragmentError++,
      !fn_b3d0d17c(arg))
    ) {
      if (fn_a88bceb8(local_6, local_7, fn_81f28ef4(arg), arg.response)) {
        return {
          action: local_58bcf8ef.RetryRequest,
          flags: local_58bcf8ef_2.None,
          retryConfig: local_6,
          retryCount: local_7,
        };
      }
    }
    const local_8 = this.getLevelSwitchAction(arg, local_2);
    if (local_6) {
      local_8.retryConfig = local_6;
      local_8.retryCount = local_7;
    }
    return local_8;
  }
  getLevelSwitchAction(arg, arg_2) {
    const local = this.hls;
    if (arg_2 == null) {
      arg_2 = local.loadLevel;
    }
    const local_2 = this.hls.levels[arg_2];
    if (local_2) {
      let local;
      let local_2;
      const local_3 = arg.details;
      local_2.loadError++;
      local_2.loadErrorTime = self.performance.now();
      local_3 === local_61de2a22.BUFFER_APPEND_ERROR && local_2.fragmentError++;
      let local_4 = -1;
      const {
        levels: local_5,
        loadLevel: local_6,
        minAutoLevel: local_7,
        maxAutoLevel: local_8,
      } = local;
      if (!(
        local.autoLevelEnabled || local.config.preserveManualLevelOnError
      )) {
        local.loadLevel = -1;
      }
      const local_9 = (local = arg.frag) == null ? undefined : local.type;
      const local_10 =
        ((local_9 === local_979dabf5.AUDIO &&
          local_3 === local_61de2a22.FRAG_PARSING_ERROR) ||
          (arg.sourceBufferName === "audio" && fn_f7d02ec6(arg))) &&
        local_5.some(({ audioCodec: arg }) => local_2.audioCodec !== arg);
      const local_11 =
        arg.sourceBufferName === "video" &&
        fn_f7d02ec6(arg) &&
        local_5.some(
          ({ codecSet: arg, audioCodec: arg_2 }) =>
            local_2.codecSet !== arg && local_2.audioCodec === arg_2,
        );
      const { type: local_12, groupId: local_13 } =
        (local_2 = arg.context) != null ? local_2 : {};
      for (let local = local_5.length; local--;) {
        const local = (local + local_6) % local_5.length;
        if (
          local !== local_6 &&
          local >= local_7 &&
          local <= local_8 &&
          (local_5[local].loadError === 0 ||
            fn_3f15f4dd(local_5[local], local.config.errorPenaltyExpireMs))
        ) {
          let local;
          let local_2;
          const local_3 = local_5[local];
          if (
            local_3 === local_61de2a22.FRAG_GAP &&
            local_9 === local_979dabf5.MAIN &&
            arg.frag
          ) {
            const local = local_5[local].details;
            if (local) {
              const local = fn_42482687(
                arg.frag,
                local.fragments,
                arg.frag.start,
              );
              if (local != null && local.gap) {
                continue;
              }
            }
          } else {
            if (
              (local_12 === local_b4eba26e.AUDIO_TRACK &&
                local_3.hasAudioGroup(local_13)) ||
              (local_12 === local_b4eba26e.SUBTITLE_TRACK &&
                local_3.hasSubtitleGroup(local_13))
            ) {
              continue;
            }
            if (
              (local_9 === local_979dabf5.AUDIO &&
                (local = local_2.audioGroups) != null &&
                local.some((arg) => local_3.hasAudioGroup(arg))) ||
              (local_9 === local_979dabf5.SUBTITLE &&
                (local_2 = local_2.subtitleGroups) != null &&
                local_2.some((arg) => local_3.hasSubtitleGroup(arg))) ||
              (local_10 && local_2.audioCodec === local_3.audioCodec) ||
              (local_11 && local_2.codecSet === local_3.codecSet) ||
              (!local_10 && local_2.audioCodec !== local_3.audioCodec)
            ) {
              continue;
            }
          }
          local_4 = local;
          break;
        }
      }
      if (local_4 > -1 && local.loadLevel !== local_4) {
        arg.levelRetry = true;
        this.playlistError = 0;
        return {
          action: local_58bcf8ef.SendAlternateToPenaltyBox,
          flags: local_58bcf8ef_2.None,
          nextAutoLevel: local_4,
        };
      }
    }
    return {
      action: local_58bcf8ef.SendAlternateToPenaltyBox,
      flags: local_58bcf8ef_2.MoveAllAlternatesMatchingHost,
    };
  }
  onErrorOut(arg, arg_2) {
    let local;
    let local_2;
    switch ((local = arg_2.errorAction) == null ? undefined : local.action) {
      case local_58bcf8ef.DoNothing:
        break;
      case local_58bcf8ef.SendAlternateToPenaltyBox:
        this.sendAlternateToPenaltyBox(arg_2);
        if (!(
          arg_2.errorAction.resolved ||
          arg_2.details === local_61de2a22.FRAG_GAP ||
          arg_2.details === local_61de2a22.PLAYLIST_UNCHANGED_ERROR ||
          fn_b85af9e7(arg_2)
        )) {
          arg_2.fatal = true;
        }
    }
    if (
      (((local_2 = arg_2.errorAction) == null ? undefined : local_2.flags) ||
        0) & local_58bcf8ef_2.ResetMediaSource
    ) {
      this.hls.recoverMediaError();
    }
    if (arg_2.fatal) {
      this.hls.stopLoad();
    }
  }
  sendAlternateToPenaltyBox(arg) {
    const local = this.hls;
    const local_2 = arg.errorAction;
    if (!local_2) {
      return;
    }
    let local_3 = local_2.nextAutoLevel;
    if (local_2.flags === local_58bcf8ef_2.None) {
      this.switchLevel(arg, local_3);
    } else if (local_2.flags & local_58bcf8ef_2.SwitchToSDR) {
      const local = this.hls.levels;
      for (let local = local.length; local--;) {
        local[local].videoRange !== "SDR"
          ? (local[local].fragmentError++, local[local].loadError++)
          : local_3 === undefined && (local_3 = local);
      }
    } else if (local_2.flags & local_58bcf8ef_2.MoveAllAlternatesMatchingHDCP) {
      const local = this.getVariantLevelIndex(arg.frag);
      const local_2 = local.levels[local];
      const local_3 = local_2 == null ? undefined : local_2.attrs["HDCP-LEVEL"];
      local_2.hdcpLevel = local_3;
      const local_4 = local_3 === "NONE";
      if (local_3 && !local_4) {
        local.maxHdcpLevel =
          local_49611780[local_49611780.indexOf(local_3) - 1];
        local_2.resolved = true;
        this.warn(
          `Restricting playback to HDCP-LEVEL of "${local.maxHdcpLevel}" or lower`,
        );
      } else {
        if (local_4) {
          this.warn("HDCP policy resticted output with HDCP-LEVEL=NONE");
        }
        local_2.flags |= local_58bcf8ef_2.MoveAllAlternatesMatchingKey;
      }
    }
    if (local_2.flags & local_58bcf8ef_2.MoveAllAlternatesMatchingKey) {
      const local = arg.decryptdata;
      if (local) {
        const local = this.hls.levels;
        const local_2 = local.length;
        for (let local = local_2; local--;) {
          let local;
          let local_2;
          if (this.variantHasKey(local[local], local)) {
            this.log(
              `Banned key found in level ${local} (${local[local].bitrate}bps) or audio group "${(local = local[local].audioGroups) == null ? undefined : local.join(",")}" (${(local_2 = arg.frag) == null ? undefined : local_2.type} fragment) ${fn_cd6cc822(local.keyId || [])}`,
            );
            local[local].fragmentError++;
            local[local].loadError++;
            this.log(`Removing level ${local} with key error (${arg.error})`);
            this.hls.removeLevel(local);
          }
        }
        const local_3 = arg.frag;
        if (this.hls.levels.length < local_2) {
          local_2.resolved = true;
        } else if (local_3 && local_3.type !== local_979dabf5.MAIN) {
          const local = local_3.decryptdata;
          if (local && !local.matches(local)) {
            local_2.resolved = true;
          }
        }
      }
    }
    if (!local_2.resolved) {
      this.switchLevel(arg, local_3);
    }
  }
  switchLevel(arg, arg_2) {
    if (
      arg_2 !== undefined &&
      arg.errorAction &&
      (this.warn(`switching to level ${arg_2} after ${arg.details}`),
      (this.hls.nextAutoLevel = arg_2),
      (arg.errorAction.resolved = true),
      (this.hls.nextLoadLevel = this.hls.nextAutoLevel),
      arg.details === local_61de2a22.BUFFER_ADD_CODEC_ERROR &&
        arg.mimeType &&
        arg.sourceBufferName !== "audiovideo")
    ) {
      const local = arg.mimeType.replace(/^.+codecs=["']?([^"']+).*$/, "$1");
      const local_2 = this.hls.levels;
      for (let local = local_2.length; local--;) {
        if (local_2[local][`${arg.sourceBufferName}Codec`] === local) {
          this.log(
            `Removing level ${local} for ${arg.details} ("${local}" not supported)`,
          );
          this.hls.removeLevel(local);
        }
      }
    }
  }
}
function fn_f7d02ec6(arg) {
  const local = arg.details;
  return (
    local === local_61de2a22.BUFFER_ADD_CODEC_ERROR ||
    local === local_61de2a22.MEDIA_SOURCE_REQUIRES_RESET ||
    (local === local_61de2a22.BUFFER_APPEND_ERROR && !fn_b85af9e7(arg))
  );
}
function fn_b85af9e7(arg) {
  return (
    arg.details === local_61de2a22.BUFFER_APPEND_ERROR &&
    (arg.error.name === "QuotaExceededError" ||
      arg.error.name === "InvalidStateError")
  );
}
function fn_de504ea8(arg) {
  const local = {
    action: local_58bcf8ef.DoNothing,
    flags: local_58bcf8ef_2.None,
  };
  if (arg) {
    local.resolved = true;
  }
  return local;
}
const local_c29518fa = /^(\d+)x(\d+)$/;
const local_009dbcca = /(.+?)=(".*?"|.*?)(?:,|$)/g;
export class clazz_21be8d7f {
  constructor(arg, arg_2) {
    if (typeof arg === "string") {
      arg = clazz_21be8d7f.parseAttrList(arg, arg_2);
    }
    fn_8e948dc5(this, arg);
  }
  get clientAttrs() {
    return Object.keys(this).filter((arg) => arg.substring(0, 2) === "X-");
  }
  decimalInteger(arg) {
    const local = parseInt(this[arg], 10);
    if (local > Number.MAX_SAFE_INTEGER) {
      return Infinity;
    }
    return local;
  }
  hexadecimalInteger(arg) {
    if (this[arg]) {
      let local = (this[arg] || "0x").slice(2);
      local = (1 & local.length ? "0" : "") + local;
      const local_2 = new Uint8Array(local.length / 2);
      for (let local = 0; local < local.length / 2; local++) {
        local_2[local] = parseInt(local.slice(2 * local, 2 * local + 2), 16);
      }
      return local_2;
    }
    return null;
  }
  hexadecimalIntegerAsNumber(arg) {
    const local = parseInt(this[arg], 16);
    if (local > Number.MAX_SAFE_INTEGER) {
      return Infinity;
    }
    return local;
  }
  decimalFloatingPoint(arg) {
    return parseFloat(this[arg]);
  }
  optionalFloat(arg, arg_2) {
    const local = this[arg];
    if (local) {
      return parseFloat(local);
    }
    return arg_2;
  }
  enumeratedString(arg) {
    return this[arg];
  }
  enumeratedStringList(arg, arg_2) {
    const local = this[arg];
    return (local ? local.split(/[ ,]+/) : []).reduce((arg, arg_2) => {
      arg[arg_2.toLowerCase()] = true;
      return arg;
    }, arg_2);
  }
  bool(arg) {
    return this[arg] === "YES";
  }
  decimalResolution(arg) {
    const local = local_c29518fa.exec(this[arg]);
    if (local !== null) {
      return {
        width: parseInt(local[1], 10),
        height: parseInt(local[2], 10),
      };
    }
  }
  static parseAttrList(arg, arg_2) {
    let local;
    const local_2 = {};
    for (
      local_009dbcca.lastIndex = 0;
      (local = local_009dbcca.exec(arg)) !== null;
    ) {
      const local = local[1].trim();
      let local_2 = local[2];
      const local_3 =
        local_2.indexOf('"') === 0 &&
        local_2.lastIndexOf('"') === local_2.length - 1;
      let local_4 = false;
      if (local_3) {
        local_2 = local_2.slice(1, -1);
      } else {
        switch (local) {
          case "IV":
          case "SCTE35-CMD":
          case "SCTE35-IN":
          case "SCTE35-OUT":
            local_4 = true;
        }
      }
      if (arg_2 && (local_3 || local_4));
      else if (!local_4 && !local_3) {
        switch (local) {
          case "CLOSED-CAPTIONS":
            if (local_2 === "NONE") {
              break;
            }
          case "ALLOWED-CPC":
          case "CLASS":
          case "ASSOC-LANGUAGE":
          case "AUDIO":
          case "BYTERANGE":
          case "CHANNELS":
          case "CHARACTERISTICS":
          case "CODECS":
          case "DATA-ID":
          case "END-DATE":
          case "GROUP-ID":
          case "ID":
          case "IMPORT":
          case "INSTREAM-ID":
          case "KEYFORMAT":
          case "KEYFORMATVERSIONS":
          case "LANGUAGE":
          case "NAME":
          case "PATHWAY-ID":
          case "QUERYPARAM":
          case "RECENTLY-REMOVED-DATERANGES":
          case "SERVER-URI":
          case "STABLE-RENDITION-ID":
          case "STABLE-VARIANT-ID":
          case "START-DATE":
          case "SUBTITLES":
          case "SUPPLEMENTAL-CODECS":
          case "URI":
          case "VALUE":
          case "VIDEO":
          case "X-ASSET-LIST":
          case "X-ASSET-URI":
            local_f090a36f.warn(`${arg}: attribute ${local} is missing quotes`);
        }
      }
      local_2[local] = local_2;
    }
    return local_2;
  }
}
function fn_543b9278(arg) {
  return arg === "SCTE35-OUT" || arg === "SCTE35-IN" || arg === "SCTE35-CMD";
}
export class clazz_12576c73 {
  constructor(arg, arg_2, arg_3 = 0) {
    var local;
    this.attr = undefined;
    this.tagAnchor = undefined;
    this.tagOrder = undefined;
    this._startDate = undefined;
    this._endDate = undefined;
    this._dateAtEnd = undefined;
    this._cue = undefined;
    this._badValueForSameId = undefined;
    this.tagAnchor = (arg_2 == null ? undefined : arg_2.tagAnchor) || null;
    this.tagOrder =
      (local = arg_2 == null ? undefined : arg_2.tagOrder) != null
        ? local
        : arg_3;
    if (arg_2) {
      const local = arg_2.attr;
      for (const local in local) {
        if (
          Object.prototype.hasOwnProperty.call(arg, local) &&
          arg[local] !== local[local]
        ) {
          local_f090a36f.warn(
            `DATERANGE tag attribute: "${local}" does not match for tags with ID: "${arg.ID}"`,
          );
          this._badValueForSameId = local;
          break;
        }
      }
      arg = fn_8e948dc5(new clazz_21be8d7f({}), local, arg);
    }
    this.attr = arg;
    if (arg_2) {
      this._startDate = arg_2._startDate;
      this._cue = arg_2._cue;
      this._endDate = arg_2._endDate;
      this._dateAtEnd = arg_2._dateAtEnd;
    } else {
      this._startDate = new Date(arg["START-DATE"]);
    }
    if ("END-DATE" in arg) {
      const local =
        (arg_2 == null ? undefined : arg_2.endDate) ||
        new Date(arg["END-DATE"]);
      if (local_2369c5e7(local.getTime())) {
        this._endDate = local;
      }
    }
  }
  get id() {
    return this.attr.ID;
  }
  get class() {
    return this.attr.CLASS;
  }
  get cue() {
    const local = this._cue;
    if (local === undefined) {
      return (this._cue = this.attr.enumeratedStringList(
        this.attr.CUE ? "CUE" : "X-CUE",
        {
          pre: false,
          post: false,
          once: false,
        },
      ));
    }
    return local;
  }
  get startTime() {
    const { tagAnchor: local } = this;
    if (local === null || local.programDateTime === null) {
      return (
        local_f090a36f.warn(
          `Expected tagAnchor Fragment with PDT set for DateRange "${this.id}": ${local}`,
        ),
        NaN
      );
    }
    return (
      local.start + (this.startDate.getTime() - local.programDateTime) / 1000
    );
  }
  get startDate() {
    return this._startDate;
  }
  get endDate() {
    const local = this._endDate || this._dateAtEnd;
    if (local) {
      return local;
    }
    const local_2 = this.duration;
    if (local_2 !== null) {
      return (this._dateAtEnd = new Date(
        this._startDate.getTime() + 1000 * local_2,
      ));
    }
    return null;
  }
  get duration() {
    if ("DURATION" in this.attr) {
      const local = this.attr.decimalFloatingPoint("DURATION");
      if (local_2369c5e7(local)) {
        return local;
      }
    } else if (this._endDate) {
      return (this._endDate.getTime() - this._startDate.getTime()) / 1000;
    }
    return null;
  }
  get plannedDuration() {
    if ("PLANNED-DURATION" in this.attr) {
      return this.attr.decimalFloatingPoint("PLANNED-DURATION");
    }
    return null;
  }
  get endOnNext() {
    return this.attr.bool("END-ON-NEXT");
  }
  get isInterstitial() {
    return this.class === "com.apple.hls.interstitial";
  }
  get isValid() {
    return (
      !!this.id &&
      !this._badValueForSameId &&
      local_2369c5e7(this.startDate.getTime()) &&
      (this.duration === null || this.duration >= 0) &&
      (!this.endOnNext || !!this.class) &&
      (!this.attr.CUE ||
        (!this.cue.pre && !this.cue.post) ||
        this.cue.pre !== this.cue.post) &&
      (!this.isInterstitial ||
        "X-ASSET-URI" in this.attr ||
        "X-ASSET-LIST" in this.attr)
    );
  }
  get invalidReason() {
    if (this.id) {
      if (this._badValueForSameId) {
        return `Date range ${this._badValueForSameId} mismatch`;
      }
      if (local_2369c5e7(this.startDate.getTime())) {
        if (
          !this.isInterstitial ||
          "X-ASSET-URI" in this.attr ||
          "X-ASSET-LIST" in this.attr
        ) {
          if (this.isValid) {
            return null;
          }
          return "Unknown (check DURATION(|END|NEXT), CLASS, and CUE)";
        }
        return "Interstitial Date range missing X-ASSET-(LIST|URI)";
      }
      return "Date range invalid start date";
    }
    return "Missing ID";
  }
}
export class clazz_52ad43f3 {
  constructor(arg) {
    this.PTSKnown = false;
    this.alignedSliding = false;
    this.averagetargetduration = undefined;
    this.endCC = 0;
    this.endSN = 0;
    this.fragments = undefined;
    this.fragmentHint = undefined;
    this.partList = null;
    this.dateRanges = undefined;
    this.dateRangeTagCount = 0;
    this.live = true;
    this.iframesOnly = false;
    this.requestScheduled = -1;
    this.ageHeader = 0;
    this.advancedDateTime = undefined;
    this.updated = true;
    this.advanced = true;
    this.misses = 0;
    this.startCC = 0;
    this.startSN = 0;
    this.startTimeOffset = null;
    this.targetduration = 0;
    this.totalduration = 0;
    this.type = null;
    this.url = undefined;
    this.m3u8 = "";
    this.version = null;
    this.canBlockReload = false;
    this.canSkipUntil = 0;
    this.canSkipDateRanges = false;
    this.skippedSegments = 0;
    this.recentlyRemovedDateranges = undefined;
    this.partHoldBack = 0;
    this.holdBack = 0;
    this.partTarget = 0;
    this.preloadHint = undefined;
    this.renditionReports = undefined;
    this.tuneInGoal = 0;
    this.deltaUpdateFailed = undefined;
    this.driftStartTime = 0;
    this.driftEndTime = 0;
    this.driftStart = 0;
    this.driftEnd = 0;
    this.encryptedFragments = undefined;
    this.playlistParsingError = null;
    this.variableList = null;
    this.hasVariableRefs = false;
    this.appliedTimelineOffset = undefined;
    this.fragments = [];
    this.encryptedFragments = [];
    this.dateRanges = {};
    this.url = arg;
  }
  reloaded(arg) {
    if (!arg) {
      this.advanced = true;
      return void (this.updated = true);
    }
    const local = this.lastPartSn - arg.lastPartSn;
    const local_2 = this.lastPartIndex - arg.lastPartIndex;
    this.updated =
      this.endSN !== arg.endSN || !!local_2 || !!local || !this.live;
    this.advanced =
      this.endSN > arg.endSN || local > 0 || (local === 0 && local_2 > 0);
    if (this.updated || this.advanced) {
      this.misses = 0;
    } else {
      this.misses = arg.misses + 1;
    }
  }
  hasKey(arg) {
    return this.encryptedFragments.some((arg) => {
      let local = arg.decryptdata;
      if (!local) {
        arg.setKeyFormat(arg.keyFormat);
        local = arg.decryptdata;
      }
      return !!local && arg.matches(local);
    });
  }
  get hasProgramDateTime() {
    return (
      !!this.fragments.length &&
      local_2369c5e7(this.fragments[this.fragments.length - 1].programDateTime)
    );
  }
  get levelTargetDuration() {
    return this.averagetargetduration || this.targetduration || 10;
  }
  get drift() {
    const local = this.driftEndTime - this.driftStartTime;
    if (local > 0) {
      return (1000 * (this.driftEnd - this.driftStart)) / local;
    }
    return 1;
  }
  get edge() {
    return this.partEnd || this.fragmentEnd;
  }
  get partEnd() {
    let local;
    if ((local = this.partList) != null && local.length) {
      return this.partList[this.partList.length - 1].end;
    }
    return this.fragmentEnd;
  }
  get fragmentEnd() {
    if (this.fragments.length) {
      return this.fragments[this.fragments.length - 1].end;
    }
    return 0;
  }
  get fragmentStart() {
    if (this.fragments.length) {
      return this.fragments[0].start;
    }
    return 0;
  }
  get age() {
    if (this.advancedDateTime) {
      return Math.max(Date.now() - this.advancedDateTime, 0) / 1000;
    }
    return 0;
  }
  get lastPartIndex() {
    let local;
    if ((local = this.partList) != null && local.length) {
      return this.partList[this.partList.length - 1].index;
    }
    return -1;
  }
  get maxPartIndex() {
    const local = this.partList;
    if (local) {
      const local = this.lastPartIndex;
      if (-1 !== local) {
        for (let local = local.length; local--;) {
          if (local[local].index > local) {
            return local[local].index;
          }
        }
        return local;
      }
    }
    return 0;
  }
  get lastPartSn() {
    let local;
    if ((local = this.partList) != null && local.length) {
      return this.partList[this.partList.length - 1].fragment.sn;
    }
    return this.endSN;
  }
  get expired() {
    if (this.live && this.age && this.misses < 3) {
      const local = this.partEnd - this.fragmentStart;
      return (
        this.age >
        Math.max(local, this.totalduration) + this.levelTargetDuration
      );
    }
    return false;
  }
}
function fn_95811e1a(arg, arg_2) {
  return (
    arg.length === arg_2.length &&
    !arg.some((arg, arg_2) => arg !== arg_2[arg_2])
  );
}
function fn_644ca371(arg, arg_2) {
  return (!arg && !arg_2) || (!(!arg || !arg_2) && fn_95811e1a(arg, arg_2));
}
const local_f06debfc_3 = 0;
const local_f06debfc_4 = 1;
function fn_4a8b0e8d(arg) {
  return arg === "AES-128" || arg === "AES-256" || arg === "AES-256-CTR";
}
function fn_15e4ac11(arg) {
  switch (arg) {
    case "AES-128":
    case "AES-256":
      return local_f06debfc_3;
    case "AES-256-CTR":
      return local_f06debfc_4;
    default:
      throw new Error(`invalid full segment method ${arg}`);
  }
}
let local_603ced16_2 = {};
export class clazz_74eb85ca {
  static clearKeyUriToKeyIdMap() {
    local_603ced16_2 = {};
  }
  static setKeyIdForUri(arg, arg_2) {
    local_603ced16_2[arg] = arg_2;
  }
  static addKeyIdForUri(arg) {
    const local =
      Object.keys(local_603ced16_2).length % Number.MAX_SAFE_INTEGER;
    const local_2 = new Uint8Array(16);
    new DataView(local_2.buffer, 12, 4).setUint32(0, local);
    local_603ced16_2[arg] = local_2;
    return local_2;
  }
  constructor(arg, arg_2, arg_3, arg_4 = [1], arg_5 = null, arg_6) {
    this.uri = undefined;
    this.method = undefined;
    this.keyFormat = undefined;
    this.keyFormatVersions = undefined;
    this.encrypted = undefined;
    this.isCommonEncryption = undefined;
    this.iv = null;
    this.key = null;
    this.keyId = null;
    this.pssh = null;
    this.scheme = undefined;
    this.method = arg;
    this.uri = arg_2;
    this.keyFormat = arg_3;
    this.keyFormatVersions = arg_4;
    this.iv = arg_5;
    this.encrypted = !!arg && arg !== "NONE";
    this.isCommonEncryption = this.encrypted && !fn_4a8b0e8d(arg);
    if (arg_6 != null && arg_6.startsWith("0x")) {
      this.keyId = new Uint8Array(fn_5ac1fec2(arg_6));
    }
  }
  matches(arg) {
    return (
      arg.uri === this.uri &&
      arg.method === this.method &&
      arg.encrypted === this.encrypted &&
      arg.keyFormat === this.keyFormat &&
      fn_95811e1a(arg.keyFormatVersions, this.keyFormatVersions) &&
      fn_644ca371(arg.iv, this.iv) &&
      fn_644ca371(arg.keyId, this.keyId)
    );
  }
  isSupported() {
    if (this.method) {
      if (fn_4a8b0e8d(this.method) || this.method === "NONE") {
        return true;
      }
      if (this.keyFormat === "identity") {
        return this.method === "SAMPLE-AES";
      }
    }
    return false;
  }
  getDecryptData(arg, arg_2) {
    if (!this.encrypted || !this.uri) {
      return null;
    }
    if (fn_4a8b0e8d(this.method)) {
      let local = this.iv;
      if (!local) {
        if (typeof arg !== "number") {
          local_f090a36f.warn(
            `missing IV for initialization segment with method="${this.method}" - compliance issue`,
          );
          arg = 0;
        }
        local = (function (arg) {
          const local = new Uint8Array(16);
          for (let local = 12; local < 16; local++) {
            local[local] = (arg >> (8 * (15 - local))) & 255;
          }
          return local;
        })(arg);
      }
      return new clazz_74eb85ca(
        this.method,
        this.uri,
        "identity",
        this.keyFormatVersions,
        local,
      );
    }
    return this;
  }
}
const local_36d2f830 =
  /#EXT-X-STREAM-INF:([^\r\n]*)(?:[\r\n](?:#[^\r\n]*)?)*([^\r\n]+)|#EXT-X-(I-FRAME-STREAM-INF|SESSION-DATA|SESSION-KEY|DEFINE|CONTENT-STEERING|START):([^\r\n]*)(?:[\r\n]+|$)/g;
const local_68bd9904 = /#EXT-X-MEDIA:(.*)/g;
const local_5faeb0ca = /^#EXT(?:INF|-X-TARGETDURATION):/m;
const local_ec2bdab3 = new RegExp(
  [
    /#EXTINF:\s*(\d*(?:\.\d+)?)(?:,(.*)\s+)?/.source,
    /(?!#) *(\S[^\r\n]*)/.source,
    /#.*/.source,
  ].join("|"),
  "g",
);
const local_c14c95f6 = new RegExp(
  [
    /#EXT-X-(PROGRAM-DATE-TIME|BYTERANGE|DATERANGE|DEFINE|KEY|MAP|PART|PART-INF|PLAYLIST-TYPE|PRELOAD-HINT|RENDITION-REPORT|SERVER-CONTROL|SKIP|START):(.+)/
      .source,
    /#EXT-X-(BITRATE|DISCONTINUITY-SEQUENCE|MEDIA-SEQUENCE|TARGETDURATION|VERSION): *(\d+)/
      .source,
    /#EXT-X-(DISCONTINUITY|ENDLIST|GAP|INDEPENDENT-SEGMENTS|I-FRAMES-ONLY)/
      .source,
    /(#)([^:]*):(.*)/.source,
    /(#)(.*)(?:.*)\r?\n?/.source,
  ].join("|"),
);
export class clazz_0bc92673 {
  static findGroup(arg, arg_2) {
    for (let local = 0; local < arg.length; local++) {
      const local = arg[local];
      if (local.id === arg_2) {
        return local;
      }
    }
  }
  static resolve(arg, arg_2) {
    return local_6aea6aaa.buildAbsoluteURL(arg_2, arg, {
      alwaysNormalize: true,
    });
  }
  static isMediaPlaylist(arg) {
    return local_5faeb0ca.test(arg);
  }
  static parseMasterPlaylist(arg, arg_2) {
    const local = {
      contentSteering: null,
      levels: [],
      iframeVariants: [],
      playlistParsingError: null,
      sessionData: null,
      sessionKeys: null,
      startTimeOffset: null,
      variableList: null,
      hasVariableRefs: false,
    };
    const local_2 = [];
    local_36d2f830.lastIndex = 0;
    if (!arg.startsWith("#EXTM3U")) {
      local.playlistParsingError = new Error("no EXTM3U delimiter");
      return local;
    }
    let local_3;
    while ((local_3 = local_36d2f830.exec(arg)) != null) {
      if (local_3[1]) {
        const local = fn_74d5e64e(
          new clazz_21be8d7f(local_3[1], local),
          local_3[2],
          arg_2,
          local,
          local_2,
        );
        if (local) {
          local.levels.push(local);
        }
      } else if (local_3[3]) {
        const local = local_3[3];
        const local_2 = local_3[4];
        switch (local) {
          case "I-FRAME-STREAM-INF":
            {
              const local = new clazz_21be8d7f(local_2, local);
              const local_2 = fn_74d5e64e(
                local,
                local.URI,
                arg_2,
                local,
                local_2,
                true,
              );
              if (local_2) {
                local.iframeVariants.push(local_2);
              }
            }
            break;
          case "SESSION-DATA": {
            const local = new clazz_21be8d7f(local_2, local);
            const local_2 = local["DATA-ID"];
            if (local_2) {
              if (local.sessionData === null) {
                local.sessionData = {};
              }
              local.sessionData[local_2] = local;
            }
            break;
          }
          case "SESSION-KEY": {
            const local = fn_0a7fe8ea(local_2, arg_2, local);
            if (local.encrypted && local.isSupported()) {
              if (local.sessionKeys === null) {
                local.sessionKeys = [];
              }
              local.sessionKeys.push(local);
            } else {
              local_f090a36f.warn(
                `[Keys] Ignoring invalid EXT-X-SESSION-KEY tag: "${local_2}"`,
              );
            }
            break;
          }
          case "DEFINE":
            break;
          case "CONTENT-STEERING": {
            const local = new clazz_21be8d7f(local_2, local);
            local.contentSteering = {
              uri: clazz_0bc92673.resolve(local["SERVER-URI"], arg_2),
              pathwayId: local["PATHWAY-ID"] || ".",
            };
            break;
          }
          case "START":
            local.startTimeOffset = fn_f3026b15(local_2);
        }
      }
    }
    const local_4 = local_2.length > 0 && local_2.length < local.levels.length;
    local.levels = local_4 ? local_2 : local.levels;
    if (local.levels.length === 0) {
      local.playlistParsingError = new Error("no levels found in manifest");
    }
    return local;
  }
  static parseMasterPlaylistMedia(arg, arg_2, arg_3) {
    let local;
    const local_2 = {};
    const local_3 = arg_3.levels;
    const local_4 = {
      AUDIO: local_3.map((arg) => ({
        id: arg.attrs.AUDIO,
        audioCodec: arg.audioCodec,
      })),
      SUBTITLES: local_3.map((arg) => ({
        id: arg.attrs.SUBTITLES,
        textCodec: arg.textCodec,
      })),
      "CLOSED-CAPTIONS": [],
    };
    let local_5 = 0;
    for (
      local_68bd9904.lastIndex = 0;
      (local = local_68bd9904.exec(arg)) !== null;
    ) {
      const local = new clazz_21be8d7f(local[1], arg_3);
      const local_2 = local.TYPE;
      if (local_2) {
        const local = local_4[local_2];
        const local_2 = local_2[local_2] || [];
        local_2[local_2] = local_2;
        const local_3 = local.LANGUAGE;
        const local_4 = local["ASSOC-LANGUAGE"];
        const local_5 = local.CHANNELS;
        const local_6 = local.CHARACTERISTICS;
        const local_7 = local["INSTREAM-ID"];
        const local_8 = {
          attrs: local,
          bitrate: 0,
          id: local_5++,
          groupId: local["GROUP-ID"] || "",
          name: local.NAME || local_3 || "",
          type: local_2,
          default: local.bool("DEFAULT"),
          autoselect: local.bool("AUTOSELECT"),
          forced: local.bool("FORCED"),
          lang: local_3,
          url: local.URI ? clazz_0bc92673.resolve(local.URI, arg_2) : "",
        };
        if (local_4) {
          local_8.assocLang = local_4;
        }
        if (local_5) {
          local_8.channels = local_5;
        }
        if (local_6) {
          local_8.characteristics = local_6;
        }
        if (local_7) {
          local_8.instreamId = local_7;
        }
        if (local != null && local.length) {
          const local =
            clazz_0bc92673.findGroup(local, local_8.groupId) || local[0];
          fn_4cf528bd(local_8, local, "audioCodec");
          fn_4cf528bd(local_8, local, "textCodec");
        }
        local_2.push(local_8);
      }
    }
    return local_2;
  }
  static parseLevelPlaylist(arg, arg_2, arg_3, arg_4, arg_5, arg_6) {
    let local;
    const local_2 = {
      url: arg_2,
    };
    const local_3 = new clazz_52ad43f3(arg_2);
    const local_4 = local_3.fragments;
    const local_5 = [];
    let local_6;
    let local_7;
    let local_8;
    let local_9;
    let local_10 = null;
    let local_11 = 0;
    let local_12 = 0;
    let local_13 = 0;
    let local_14 = 0;
    let local_15 = 0;
    let local_16 = null;
    let local_17 = new clazz_be3af3b2(arg_4, local_2);
    let local_18 = -1;
    let local_19 = false;
    let local_20 = null;
    local_ec2bdab3.lastIndex = 0;
    local_3.m3u8 = arg;
    local_3.hasVariableRefs = false;
    if (
      ((local = local_ec2bdab3.exec(arg)) == null ? undefined : local[0]) !==
      "#EXTM3U"
    ) {
      local_3.playlistParsingError = new Error(
        "Missing format identifier #EXTM3U",
      );
      return local_3;
    }
    while ((local_6 = local_ec2bdab3.exec(arg)) !== null) {
      if (local_19) {
        local_19 = false;
        local_17 = new clazz_be3af3b2(arg_4, local_2);
        local_17.playlistOffset = local_13;
        local_17.setStart(local_13);
        local_17.sn = local_11;
        local_17.cc = local_14;
        if (local_15) {
          local_17.bitrate = local_15;
        }
        local_17.level = arg_3;
        if (local_10) {
          local_17.initSegment = local_10;
          if (local_10.rawProgramDateTime) {
            local_17.rawProgramDateTime = local_10.rawProgramDateTime;
            local_10.rawProgramDateTime = null;
          }
          if (local_20) {
            local_17.setByteRange(local_20);
            local_20 = null;
          }
        }
      }
      const local = local_6[1];
      if (local) {
        local_17.duration = parseFloat(local);
        const local = ` ${local_6[2]}`.slice(1);
        local_17.title = local || null;
        local_17.tagList.push(local ? ["INF", local, local] : ["INF", local]);
      } else if (local_6[3]) {
        if (local_2369c5e7(local_17.duration)) {
          let local;
          local_17.playlistOffset = local_13;
          local_17.setStart(local_13);
          if (local_8) {
            fn_e3592500(local_17, local_8, local_3);
          }
          local_17.sn = local_11;
          local_17.level = arg_3;
          local_17.cc = local_14;
          const local_2 = ` ${local_6[3]}`.slice(1);
          local_17.relurl = local_2;
          fn_6adc2395(local_17, local_16, local_5);
          local_16 = local_17;
          local_13 += local_17.duration;
          local_11++;
          local_12 = 0;
          const local_3 = local_17.byteRange;
          if (local_3.length === 2) {
            local_17.bitrate =
              ((8 * (local_3[1] - local_3[0])) / local_17.duration) | 0;
          }
          if (
            local_3.iframesOnly &&
            local_3[0] &&
            ((local = local_10) == null ? undefined : local.cc) !== local_14
          ) {
            const local = new clazz_be3af3b2(arg_4, local_2);
            local.relurl = local_17.relurl;
            local.setByteRange(`${Math.min(local_3[0], 1316)}@0`);
            local.level = arg_3;
            local.sn = "initSegment";
            if (local_8) {
              local.levelkeys = local_8;
              if (local_8.identity) {
                local._decryptdata = local_8.identity.getDecryptData(0);
              }
            }
            local_10 = local;
            local_17.initSegment = local_10;
          }
          local_4.push(local_17);
          local_19 = true;
        }
      } else {
        local_6 = local_6[0].match(local_c14c95f6);
        if (!local_6) {
          local_f090a36f.warn(
            "No matches on slow regex match for level playlist!",
          );
          continue;
        }
        for (
          local_7 = 1;
          local_7 < local_6.length && local_6[local_7] === undefined;
          local_7++
        );
        const local = ` ${local_6[local_7]}`.slice(1);
        const local_2 = ` ${local_6[local_7 + 1]}`.slice(1);
        const local_3 = local_6[local_7 + 2]
          ? ` ${local_6[local_7 + 2]}`.slice(1)
          : null;
        switch (local) {
          case "BYTERANGE":
            if (local_16) {
              local_17.setByteRange(local_2, local_16);
            } else {
              local_17.setByteRange(local_2);
            }
            break;
          case "PROGRAM-DATE-TIME":
            local_17.rawProgramDateTime = local_2;
            local_17.tagList.push(["PROGRAM-DATE-TIME", local_2]);
            if (-1 === local_18) {
              local_18 = local_4.length;
            }
            break;
          case "PLAYLIST-TYPE":
            if (local_3.type) {
              fn_1554f758(local_3, local, local_6);
            }
            local_3.type = local_2.toUpperCase();
            break;
          case "MEDIA-SEQUENCE":
            if (local_3.startSN !== 0) {
              fn_1554f758(local_3, local, local_6);
            } else if (local_16 !== null) {
              fn_1d8f197f(local_3, local, local_6);
            }
            local_3.startSN = parseInt(local_2);
            local_11 = local_3.startSN + local_3.skippedSegments;
            break;
          case "SKIP": {
            if (local_3.skippedSegments) {
              fn_1554f758(local_3, local, local_6);
            }
            const local = new clazz_21be8d7f(local_2, local_3);
            const local_2 = local.decimalInteger("SKIPPED-SEGMENTS");
            if (local_2369c5e7(local_2)) {
              local_3.skippedSegments += local_2;
              for (let local = local_2; local--;) {
                local_4.push(null);
              }
              local_11 += local_2;
            }
            const local_3 = local.enumeratedString(
              "RECENTLY-REMOVED-DATERANGES",
            );
            if (local_3) {
              local_3.recentlyRemovedDateranges = (
                local_3.recentlyRemovedDateranges || []
              ).concat(local_3.split("./hls.js"));
            }
            break;
          }
          case "TARGETDURATION":
            if (local_3.targetduration !== 0) {
              fn_1554f758(local_3, local, local_6);
            }
            local_3.targetduration = Math.max(parseInt(local_2), 1);
            break;
          case "VERSION":
            if (local_3.version !== null) {
              fn_1554f758(local_3, local, local_6);
            }
            local_3.version = parseInt(local_2);
            break;
          case "INDEPENDENT-SEGMENTS":
          case "DEFINE":
            break;
          case "I-FRAMES-ONLY":
            local_3.iframesOnly = true;
            break;
          case "ENDLIST":
            if (!local_3.live) {
              fn_1554f758(local_3, local, local_6);
            }
            local_3.live = false;
            break;
          case "#":
            if (local_2 || local_3) {
              local_17.tagList.push(local_3 ? [local_2, local_3] : [local_2]);
            }
            break;
          case "DISCONTINUITY":
            local_14++;
            local_17.tagList.push(["DIS"]);
            break;
          case "GAP":
            local_17.gap = true;
            local_17.tagList.push([local]);
            break;
          case "BITRATE":
            local_17.tagList.push([local, local_2]);
            local_15 = 1000 * parseInt(local_2);
            if (local_2369c5e7(local_15)) {
              local_17.bitrate = local_15;
            } else {
              local_15 = 0;
            }
            break;
          case "DATERANGE": {
            const local = new clazz_21be8d7f(local_2, local_3);
            const local_2 = new clazz_12576c73(
              local,
              local_3.dateRanges[local.ID],
              local_3.dateRangeTagCount,
            );
            local_3.dateRangeTagCount++;
            if (local_2.isValid || local_3.skippedSegments) {
              local_3.dateRanges[local_2.id] = local_2;
            } else {
              local_f090a36f.log(
                `Ignoring invalid DATERANGE tag: ${local_2.invalidReason}: ${local_2}`,
              );
            }
            local_17.tagList.push(["EXT-X-DATERANGE", local_2]);
            break;
          }
          case "DISCONTINUITY-SEQUENCE":
            if (local_3.startCC !== 0) {
              fn_1554f758(local_3, local, local_6);
            }
            local_3.startCC = local_14 = parseInt(local_2);
            local_4.forEach((arg) => arg && (arg.cc = local_14));
            break;
          case "KEY": {
            const local = fn_0a7fe8ea(local_2, arg_2, local_3);
            if (local.isSupported()) {
              if (local.method === "NONE") {
                local_8 = undefined;
                break;
              }
              if (!local_8) {
                local_8 = {};
              }
              const local = local_8[local.keyFormat];
              if (!(local != null && local.matches(local))) {
                if (local) {
                  local_8 = {
                    ...local_8,
                  };
                }
                local_8[local.keyFormat] = local;
              }
            } else {
              local_f090a36f.warn(
                `[Keys] Ignoring unsupported EXT-X-KEY tag: "${local_2}" (light build)`,
              );
            }
            break;
          }
          case "START":
            local_3.startTimeOffset = fn_f3026b15(local_2);
            break;
          case "MAP": {
            const local = new clazz_21be8d7f(local_2, local_3);
            if (local_17.duration) {
              const local = new clazz_be3af3b2(arg_4, local_2);
              fn_8800a5c6(local, local, arg_3, local_8);
              local_10 = local;
              local_17.initSegment = local_10;
              if (local_10.rawProgramDateTime && !local_17.rawProgramDateTime) {
                local_17.rawProgramDateTime = local_10.rawProgramDateTime;
              }
            } else {
              const local = local_17.byteRangeEndOffset;
              if (local) {
                const local = local_17.byteRangeStartOffset;
                local_20 = `${local - local}@${local}`;
              } else {
                local_20 = null;
              }
              fn_8800a5c6(local_17, local, arg_3, local_8);
              local_10 = local_17;
              local_19 = true;
            }
            local_10.cc = local_14;
            break;
          }
          case "SERVER-CONTROL":
            if (local_9) {
              fn_1554f758(local_3, local, local_6);
            }
            local_9 = new clazz_21be8d7f(local_2);
            local_3.canBlockReload = local_9.bool("CAN-BLOCK-RELOAD");
            local_3.canSkipUntil = local_9.optionalFloat("CAN-SKIP-UNTIL", 0);
            local_3.canSkipDateRanges =
              local_3.canSkipUntil > 0 && local_9.bool("CAN-SKIP-DATERANGES");
            local_3.partHoldBack = local_9.optionalFloat("PART-HOLD-BACK", 0);
            local_3.holdBack = local_9.optionalFloat("HOLD-BACK", 0);
            break;
          case "PART-INF": {
            if (local_3.partTarget) {
              fn_1554f758(local_3, local, local_6);
            }
            const local = new clazz_21be8d7f(local_2);
            local_3.partTarget = local.decimalFloatingPoint("PART-TARGET");
            break;
          }
          case "PART": {
            let local = local_3.partList;
            if (!local) {
              local = local_3.partList = [];
            }
            const local_2 = local_12 > 0 ? local[local.length - 1] : undefined;
            const local_3 = local_12++;
            const local_4 = new clazz_21be8d7f(local_2, local_3);
            const local_5 = new clazz_63c80644(
              local_4,
              local_17,
              local_2,
              local_3,
              local_2,
            );
            local.push(local_5);
            local_17.duration += local_5.duration;
            break;
          }
          case "PRELOAD-HINT": {
            const local = new clazz_21be8d7f(local_2, local_3);
            local_3.preloadHint = local;
            break;
          }
          case "RENDITION-REPORT": {
            const local = new clazz_21be8d7f(local_2, local_3);
            local_3.renditionReports = local_3.renditionReports || [];
            local_3.renditionReports.push(local);
            break;
          }
          default:
            local_f090a36f.warn(`line parsed but not handled: ${local_6}`);
        }
      }
    }
    if (local_16 && !local_16.relurl) {
      local_4.pop();
      local_13 -= local_16.duration;
      if (local_3.partList) {
        local_3.fragmentHint = local_16;
      }
    } else if (local_3.partList) {
      fn_6adc2395(local_17, local_16, local_5);
      local_17.cc = local_14;
      local_3.fragmentHint = local_17;
      if (local_8) {
        fn_e3592500(local_17, local_8, local_3);
      }
    }
    if (!local_3.targetduration) {
      local_3.playlistParsingError = new Error("Missing Target Duration");
    }
    const local_21 = local_4.length;
    const local_22 = local_4[0];
    const local_23 = local_4[local_21 - 1];
    local_13 += local_3.skippedSegments * local_3.targetduration;
    if (local_13 > 0 && local_21 && local_23) {
      local_3.averagetargetduration = local_13 / local_21;
      const local = local_23.sn;
      local_3.endSN = local !== "initSegment" ? local : 0;
      if (!local_3.live) {
        local_23.endList = true;
      }
      local_18 > 0 &&
        (!(function (arg, arg_2, arg_3) {
          if (!arg_3) {
            arg_3 = arg[arg_2];
          }
          if (!arg_3) {
            return;
          }
          for (let local = arg_2; local--;) {
            const local = arg[local];
            if (!local) {
              return;
            }
            local.programDateTime =
              arg_3.programDateTime - 1000 * local.duration;
            arg_3 = local;
          }
        })(local_4, local_18, local_18 > local_21 - 1 ? local_17 : null),
        local_22 && local_5.unshift(local_22));
    }
    if (local_3.fragmentHint) {
      local_13 += local_3.fragmentHint.duration;
    }
    local_3.totalduration = local_13;
    if (local_5.length && local_3.dateRangeTagCount && local_22) {
      fn_76a83352(local_5, local_3);
    }
    local_3.endCC = local_14;
    return local_3;
  }
}
function fn_74d5e64e(arg, arg_2, arg_3, arg_4, arg_5, arg_6) {
  let local;
  if (arg_2 === undefined) {
    return null;
  }
  const local_2 = arg_2;
  const local_3 = {
    attrs: arg,
    bitrate:
      arg.decimalInteger("BANDWIDTH") ||
      arg.decimalInteger("AVERAGE-BANDWIDTH"),
    name: arg.NAME,
    url: clazz_0bc92673.resolve(local_2, arg_3),
  };
  const local_4 = arg.decimalResolution("RESOLUTION");
  if (local_4) {
    local_3.width = local_4.width;
    local_3.height = local_4.height;
  }
  fn_31222e3c(arg.CODECS, local_3);
  const local_5 = arg["SUPPLEMENTAL-CODECS"];
  if (local_5) {
    local_3.supplemental = {};
    fn_31222e3c(local_5, local_3.supplemental);
  }
  if (!((local = local_3.unknownCodecs) != null && local.length)) {
    arg_5.push(local_3);
  }
  if (arg_6) {
    local_3.iframes = true;
  }
  return local_3;
}
function fn_76a83352(arg, arg_2) {
  let local = arg.length;
  if (!local) {
    if (!arg_2.hasProgramDateTime) {
      return;
    }
    {
      const local = arg_2.fragments[arg_2.fragments.length - 1];
      arg.push(local);
      local++;
    }
  }
  const local_2 = arg[local - 1];
  const local_3 = arg_2.live ? Infinity : arg_2.totalduration;
  const local_4 = Object.keys(arg_2.dateRanges);
  for (let local = local_4.length; local--;) {
    const local = arg_2.dateRanges[local_4[local]];
    const local_2 = local.startDate.getTime();
    local.tagAnchor = local_2.ref;
    for (let local = local; local--;) {
      let local;
      if (
        ((local = arg[local]) == null ? undefined : local.sn) < arg_2.startSN
      ) {
        break;
      }
      const local_2 = fn_5d989ea2(arg_2, local_2, arg, local, local_3);
      if (-1 !== local_2) {
        local.tagAnchor = arg_2.fragments[local_2].ref;
        break;
      }
    }
  }
}
function fn_5d989ea2(arg, arg_2, arg_3, arg_4, arg_5) {
  const local = arg_3[arg_4];
  if (local) {
    const local = local.programDateTime;
    if (arg_2 >= local || arg_4 === 0) {
      let local;
      if (
        arg_2 <=
        local +
          1000 *
            ((((local = arg_3[arg_4 + 1]) == null ? undefined : local.start) ||
              arg_5) -
              local.start)
      ) {
        const local = arg_3[arg_4].sn - arg.startSN;
        if (local < 0) {
          return -1;
        }
        const local_2 = arg.fragments;
        if (local_2.length > arg_3.length) {
          for (
            let local =
              (arg_3[arg_4 + 1] || local_2[local_2.length - 1]).sn -
              arg.startSN;
            local > local;
            local--
          ) {
            const local = local_2[local].programDateTime;
            if (
              arg_2 >= local &&
              arg_2 < local + 1000 * local_2[local].duration
            ) {
              return local;
            }
          }
        }
        return local;
      }
    }
  }
  return -1;
}
function fn_0a7fe8ea(arg, arg_2, arg_3) {
  let local;
  let local_2;
  const local_3 = new clazz_21be8d7f(arg, arg_3);
  const local_4 = (local = local_3.METHOD) != null ? local : "";
  const local_5 = local_3.URI;
  const local_6 = local_3.hexadecimalInteger("IV");
  const local_7 = local_3.KEYFORMATVERSIONS;
  const local_8 = (local_2 = local_3.KEYFORMAT) != null ? local_2 : "identity";
  if (local_5 && local_3.IV && !local_6) {
    local_f090a36f.error(`Invalid IV: ${local_3.IV}`);
  }
  const local_9 = local_5 ? clazz_0bc92673.resolve(local_5, arg_2) : "";
  const local_10 = (local_7 || "1")
    .split("/")
    .map(Number)
    .filter(Number.isFinite);
  return new clazz_74eb85ca(
    local_4,
    local_9,
    local_8,
    local_10,
    local_6,
    local_3.KEYID,
  );
}
function fn_f3026b15(arg) {
  const local = new clazz_21be8d7f(arg).decimalFloatingPoint("TIME-OFFSET");
  if (local_2369c5e7(local)) {
    return local;
  }
  return null;
}
function fn_31222e3c(arg, arg_2) {
  let local = (arg || "").split(/[ ,]+/).filter((arg) => arg);
  ["video", "audio", "text", "image"].forEach((arg) => {
    const local = local.filter((arg) => fn_5d75e399(arg, arg));
    if (local.length) {
      arg_2[`${arg}Codec`] = local.map((arg) => arg.split("/")[0]).join(",");
      local = local.filter((arg) => -1 === local.indexOf(arg));
    }
  });
  arg_2.unknownCodecs = local;
}
function fn_4cf528bd(arg, arg_2, arg_3) {
  const local = arg_2[arg_3];
  if (local) {
    arg[arg_3] = local;
  }
}
function fn_6adc2395(arg, arg_2, arg_3) {
  if (arg.rawProgramDateTime) {
    arg_3.push(arg);
  } else if (arg_2 != null && arg_2.programDateTime) {
    arg.programDateTime = arg_2.endProgramDateTime;
  }
}
function fn_8800a5c6(arg, arg_2, arg_3, arg_4) {
  arg.relurl = arg_2.URI;
  if (arg_2.BYTERANGE) {
    arg.setByteRange(arg_2.BYTERANGE);
  }
  arg.level = arg_3;
  arg.sn = "initSegment";
  if (arg_4) {
    arg.levelkeys = arg_4;
  }
  arg.initSegment = null;
}
function fn_e3592500(arg, arg_2, arg_3) {
  arg.levelkeys = arg_2;
  const { encryptedFragments: local } = arg_3;
  if (!(
    (local.length && local[local.length - 1].levelkeys === arg_2) ||
    !Object.keys(arg_2).some((arg) => arg_2[arg].isCommonEncryption)
  )) {
    local.push(arg);
  }
}
function fn_1554f758(arg, arg_2, arg_3) {
  arg.playlistParsingError = new Error(
    `#EXT-X-${arg_2} must not appear more than once (${arg_3[0]})`,
  );
}
function fn_1d8f197f(arg, arg_2, arg_3) {
  arg.playlistParsingError = new Error(
    `#EXT-X-${arg_2} must appear before the first Media Segment (${arg_3[0]})`,
  );
}
function fn_42976a0b(arg, arg_2) {
  const local = arg_2.startPTS;
  if (local_2369c5e7(local)) {
    let local;
    let local_2 = 0;
    if (arg_2.sn > arg.sn) {
      local_2 = local - arg.start;
      local = arg;
    } else {
      local_2 = arg.start - local;
      local = arg_2;
    }
    if (local.duration !== local_2) {
      local.setDuration(local_2);
    }
  } else if (arg_2.sn > arg.sn) {
    if (arg.cc === arg_2.cc && arg.minEndPTS) {
      arg_2.setStart(arg.start + (arg.minEndPTS - arg.start));
    } else {
      arg_2.setStart(arg.start + arg.duration);
    }
  } else {
    arg_2.setStart(Math.max(arg.start - arg_2.duration, 0));
  }
}
function fn_eea03a09(arg, arg_2, arg_3, arg_4, arg_5, arg_6, arg_7, arg_8) {
  if (arg_4 - arg_3 <= 0) {
    arg_8.warn("Fragment should have a positive duration", arg_2);
    arg_4 = arg_3 + arg_2.duration;
    arg_6 = arg_5 + arg_2.duration;
  }
  let local = arg_3;
  let local_2 = arg_4;
  const local_3 = arg_2.startPTS;
  const local_4 = arg_2.endPTS;
  if (local_2369c5e7(local_3)) {
    const local = Math.abs(local_3 - arg_3);
    if (arg && local > arg.totalduration) {
      arg_8.warn(
        `media timestamps and playlist times differ by ${local}s for level ${arg_2.level} ${arg.url}`,
      );
    } else if (local_2369c5e7(arg_2.deltaPTS)) {
      arg_2.deltaPTS = Math.max(local, arg_2.deltaPTS);
    } else {
      arg_2.deltaPTS = local;
    }
    local = Math.max(arg_3, local_3);
    arg_3 = Math.min(arg_3, local_3);
    arg_5 =
      arg_2.startDTS !== undefined ? Math.min(arg_5, arg_2.startDTS) : arg_5;
    local_2 = Math.min(arg_4, local_4);
    arg_4 = Math.max(arg_4, local_4);
    arg_6 = arg_2.endDTS !== undefined ? Math.max(arg_6, arg_2.endDTS) : arg_6;
  }
  const local_5 = arg_3 - arg_2.start;
  if (arg_2.start !== 0) {
    arg_2.setStart(arg_3);
  }
  arg_2.setDuration(arg_4 - arg_2.start);
  arg_2.startPTS = arg_3;
  arg_2.maxStartPTS = local;
  arg_2.startDTS = arg_5;
  arg_2.endPTS = arg_4;
  arg_2.minEndPTS = local_2;
  arg_2.endDTS = arg_6;
  const local_6 = arg_2.sn;
  if (!arg || local_6 < arg.startSN || local_6 > arg.endSN) {
    return 0;
  }
  let local_7;
  const local_8 = local_6 - arg.startSN;
  const local_9 = arg.fragments;
  local_9[local_8] = arg_2;
  for (local_7 = local_8; local_7 > 0; local_7--) {
    fn_42976a0b(local_9[local_7], local_9[local_7 - 1]);
  }
  for (local_7 = local_8; local_7 < local_9.length - 1; local_7++) {
    fn_42976a0b(local_9[local_7], local_9[local_7 + 1]);
  }
  if (arg.fragmentHint) {
    fn_42976a0b(local_9[local_9.length - 1], arg.fragmentHint);
  }
  arg.PTSKnown = true;
  arg.alignedSliding = true;
  return local_5;
}
function fn_7d6d4951(arg, arg_2, arg_3) {
  if (arg === arg_2) {
    return;
  }
  let local = null;
  const local_2 = arg.fragments;
  for (let local = local_2.length - 1; local >= 0; local--) {
    const local = local_2[local].initSegment;
    if (local) {
      local = local;
      break;
    }
  }
  let local_3;
  arg.fragmentHint && delete arg.fragmentHint.endPTS;
  (function (arg, arg_2, arg_3) {
    let local;
    const local_2 = arg_2.skippedSegments;
    const local_3 = Math.max(arg.startSN, arg_2.startSN) - arg_2.startSN;
    const local_4 =
      (arg.fragmentHint ? 1 : 0) +
      (local_2 ? arg_2.endSN : Math.min(arg.endSN, arg_2.endSN)) -
      arg_2.startSN;
    const local_5 = arg_2.startSN - arg.startSN;
    const local_6 = arg_2.fragmentHint
      ? arg_2.fragments.concat(arg_2.fragmentHint)
      : arg_2.fragments;
    const local_7 =
      (local = arg.fragmentHint) != null && local.duration
        ? arg.fragments.concat(arg.fragmentHint)
        : arg.fragments;
    for (let local = local_3; local <= local_4; local++) {
      const local = local_7[local_5 + local];
      let local_2 = local_6[local];
      if (local_2 && !local_2 && local) {
        local_2 = arg_2.fragments[local] = local;
      }
      if (local && local_2) {
        arg_3(local, local_2, local, local_6);
        const local = local.relurl;
        const local_2 = local_2.relurl;
        if (local && fn_fc85335d(local, local_2)) {
          return void (arg_2.playlistParsingError = fn_d29f5369(
            `media sequence mismatch ${local_2.sn}:`,
            arg,
            arg_2,
            local,
            local_2,
          ));
        }
        if (local.cc !== local_2.cc) {
          return void (arg_2.playlistParsingError = fn_d29f5369(
            `discontinuity sequence mismatch (${local.cc}!=${local_2.cc})`,
            arg,
            arg_2,
            local,
            local_2,
          ));
        }
      }
    }
  })(arg, arg_2, (arg, arg_2, arg_3, arg_4) => {
    if ((!arg_2.startCC || arg_2.skippedSegments) && arg_2.cc !== arg.cc) {
      const local = arg.cc - arg_2.cc;
      for (let local = arg_3; local < arg_4.length; local++) {
        arg_4[local].cc += local;
      }
      arg_2.endCC = arg_4[arg_4.length - 1].cc;
    }
    if (local_2369c5e7(arg.startPTS) && local_2369c5e7(arg.endPTS)) {
      arg_2.setStart((arg_2.startPTS = arg.startPTS));
      arg_2.startDTS = arg.startDTS;
      arg_2.maxStartPTS = arg.maxStartPTS;
      arg_2.endPTS = arg.endPTS;
      arg_2.endDTS = arg.endDTS;
      arg_2.minEndPTS = arg.minEndPTS;
      arg_2.setDuration(arg.endPTS - arg.startPTS);
      if (arg_2.duration) {
        local_3 = arg_2;
      }
      arg_2.PTSKnown = arg_2.alignedSliding = true;
    }
    if (arg.hasStreams) {
      arg_2.elementaryStreams = arg.elementaryStreams;
    }
    arg_2.loader = arg.loader;
    if (arg.hasStats) {
      arg_2.stats = arg.stats;
    }
    if (arg.initSegment) {
      arg_2.initSegment = arg.initSegment;
      local = arg.initSegment;
    }
  });
  const local_4 = arg_2.fragments;
  const local_5 = arg_2.fragmentHint
    ? local_4.concat(arg_2.fragmentHint)
    : local_4;
  if (local) {
    local_5.forEach((arg) => {
      var local;
      if (!(
        !arg ||
        (arg.initSegment &&
          arg.initSegment.relurl !==
            ((local = local) == null ? undefined : local.relurl))
      )) {
        arg.initSegment = local;
      }
    });
  }
  if (arg_2.skippedSegments) {
    arg_2.deltaUpdateFailed = local_4.some((arg) => !arg);
    if (arg_2.deltaUpdateFailed) {
      arg_3.warn(
        "[level-helper] Previous playlist missing segments skipped in delta playlist",
      );
      for (let local = arg_2.skippedSegments; local--;) {
        local_4.shift();
      }
      arg_2.startSN = local_4[0].sn;
    } else {
      if (arg_2.canSkipDateRanges) {
        arg_2.dateRanges = (function (arg, arg_2, arg_3) {
          const { dateRanges: local, recentlyRemovedDateranges: local_2 } =
            arg_2;
          const local_3 = {
            ...arg,
          };
          if (local_2) {
            local_2.forEach((arg) => {
              delete local_3[arg];
            });
          }
          const local_4 = Object.keys(local_3).length;
          if (!local_4) {
            return local;
          }
          Object.keys(local).forEach((arg) => {
            const local = local_3[arg];
            const local_2 = new clazz_12576c73(local[arg].attr, local);
            if (local_2.isValid) {
              local_3[arg] = local_2;
              if (!local) {
                local_2.tagOrder += local_4;
              }
            } else {
              arg_3.warn(
                `Ignoring invalid Playlist Delta Update DATERANGE tag: "${local_85bd9a02(local[arg].attr)}"`,
              );
            }
          });
          return local_3;
        })(arg.dateRanges, arg_2, arg_3);
      }
      const local = arg.fragments.filter((arg) => arg.rawProgramDateTime);
      if (arg.hasProgramDateTime && !arg_2.hasProgramDateTime) {
        for (let local = 1; local < local_5.length; local++) {
          if (local_5[local].programDateTime === null) {
            fn_6adc2395(local_5[local], local_5[local - 1], local);
          }
        }
      }
      fn_76a83352(local, arg_2);
    }
    arg_2.endCC = local_4[local_4.length - 1].cc;
  }
  if (!arg_2.startCC) {
    let local;
    const local_2 = fn_3a86b3e2(arg, arg_2.startSN - 1);
    arg_2.startCC =
      (local = local_2 == null ? undefined : local_2.cc) != null
        ? local
        : local_4[0].cc;
  }
  (function (arg, arg_2, arg_3) {
    if (arg && arg_2) {
      let local = 0;
      for (let local = 0, local_2 = arg.length; local < local_2; local++) {
        const local = arg[local];
        const local_2 = arg_2[local + local];
        if (
          local &&
          local_2 &&
          local.index === local_2.index &&
          local.fragment.sn === local_2.fragment.sn
        ) {
          arg_3(local, local_2);
        } else {
          local--;
        }
      }
    }
  })(arg.partList, arg_2.partList, (arg, arg_2) => {
    arg_2.elementaryStreams = arg.elementaryStreams;
    arg_2.stats = arg.stats;
    arg_2.gap = arg.gap || arg_2.gap;
  });
  if (local_3) {
    arg_2.iframesOnly && (local_3.type, local_979dabf5.MAIN);
    fn_eea03a09(
      arg_2,
      local_3,
      local_3.startPTS,
      local_3.endPTS,
      local_3.startDTS,
      local_3.endDTS,
      0,
      arg_3,
    );
  } else {
    fn_24235596(arg, arg_2);
  }
  if (local_4.length) {
    arg_2.totalduration = arg_2.edge - local_4[0].start;
  }
  arg_2.driftStartTime = arg.driftStartTime;
  arg_2.driftStart = arg.driftStart;
  const local_6 = arg_2.advancedDateTime;
  if (arg_2.advanced && local_6) {
    const local = arg_2.edge;
    if (!arg_2.driftStart) {
      arg_2.driftStartTime = local_6;
      arg_2.driftStart = local;
    }
    arg_2.driftEndTime = local_6;
    arg_2.driftEnd = local;
  } else {
    arg_2.driftEndTime = arg.driftEndTime;
    arg_2.driftEnd = arg.driftEnd;
    arg_2.advancedDateTime = arg.advancedDateTime;
  }
  if (-1 === arg_2.requestScheduled) {
    arg_2.requestScheduled = arg.requestScheduled;
  }
}
function fn_d29f5369(arg, arg_2, arg_3, arg_4, arg_5) {
  return new Error(
    `${arg} ${arg_5.url}\nPlaylist starting @${arg_2.startSN}\n${arg_2.m3u8}\n\nPlaylist starting @${arg_3.startSN}\n${arg_3.m3u8}`,
  );
}
function fn_24235596(arg, arg_2, arg_3 = true, arg_4) {
  const local = arg_2.startSN + arg_2.skippedSegments - arg.startSN;
  const local_2 = arg.fragments;
  const local_3 = local >= 0;
  let local_4 = 0;
  if (local_3 && local < local_2.length) {
    local_4 = local_2[local].start;
    if (!(arg_4 == null)) {
      arg_4.log(
        `Aligning playlists based on SN ${arg_2.startSN} (diff: ${local_4})`,
      );
    }
  } else if (local_3 && arg_2.startSN === arg.endSN + 1) {
    local_4 = arg.fragmentEnd;
    if (!(arg_4 == null)) {
      arg_4.log(
        `Aligning playlists based on first/last SN ${arg_2.startSN} (diff: ${local_4})`,
      );
    }
  } else if (local_3 && arg_3) {
    local_4 = arg.fragmentStart + local * arg_2.levelTargetDuration;
  } else {
    if (arg_2.skippedSegments || arg_2.fragmentStart !== 0) {
      return local_4;
    }
    local_4 = arg.fragmentStart;
    if (!(arg_4 == null)) {
      arg_4.log(
        `Aligning playlists based on first SN ${arg_2.startSN} (diff: ${local_4})`,
      );
    }
  }
  (function (arg, arg_2) {
    if (arg_2) {
      const local = arg.fragments;
      for (let local = arg.skippedSegments; local < local.length; local++) {
        local[local].addStart(arg_2);
      }
      if (arg.fragmentHint) {
        arg.fragmentHint.addStart(arg_2);
      }
    }
  })(arg_2, local_4);
  return local_4;
}
function fn_ce9c4b9d(arg, arg_2 = Infinity) {
  let local = 1000 * arg.targetduration;
  if (arg.updated) {
    const local = arg.fragments;
    const local_2 = 4;
    if (local.length && local * local_2 > arg_2) {
      const local = 1000 * local[local.length - 1].duration;
      if (local < local) {
        local = local;
      }
    }
  } else {
    local /= 2;
  }
  return Math.round(local);
}
function fn_3a86b3e2(arg, arg_2, arg_3) {
  let local;
  if (!arg) {
    return null;
  }
  let local_2 = arg.fragments[arg_2 - arg.startSN];
  return (
    local_2 ||
    ((local_2 = arg.fragmentHint),
    ((local = local_2) == null ? undefined : local.sn) === arg_2
      ? local_2
      : arg_3 && arg_2 < arg.startSN && arg_3.sn === arg_2
        ? arg_3
        : null)
  );
}
function fn_8d202547(arg, arg_2, arg_3) {
  if (arg) {
    return fn_1dbe05e7(arg.partList, arg_2, arg_3);
  }
  return null;
}
function fn_1dbe05e7(arg, arg_2, arg_3) {
  if (arg) {
    for (let local = arg.length; local--;) {
      const local = arg[local];
      if (local.index === arg_3 && local.fragment.sn === arg_2) {
        return local;
      }
    }
  }
  return null;
}
function fn_83ec849a(arg) {
  arg.forEach((arg, arg_2) => {
    var local;
    if (!((local = arg.details) == null)) {
      local.fragments.forEach((arg) => {
        arg.level = arg_2;
        if (arg.initSegment) {
          arg.initSegment.level = arg_2;
        }
      });
    }
  });
}
function fn_fc85335d(arg, arg_2) {
  return !(arg === arg_2 || !arg_2) && fn_30c22f85(arg) !== fn_30c22f85(arg_2);
}
function fn_30c22f85(arg) {
  return arg.replace(/\?[^?]*$/, "");
}
export class clazz_18fd5a78 extends clazz_2681b65c {
  constructor(arg, arg_2) {
    super(arg_2, arg.logger);
    this.hls = undefined;
    this.canLoad = false;
    this.timer = -1;
    this.hls = arg;
  }
  destroy() {
    this.clearTimer();
    this.hls = null;
  }
  clearTimer() {
    if (-1 !== this.timer) {
      self.clearTimeout(this.timer);
      this.timer = -1;
    }
  }
  startLoad() {
    this.canLoad = true;
    this.loadPlaylist();
  }
  stopLoad() {
    this.canLoad = false;
    this.clearTimer();
  }
  switchParams(arg, arg_2, arg_3) {
    const local = arg_2 == null ? undefined : arg_2.renditionReports;
    if (local) {
      let local = -1;
      for (let local = 0; local < local.length; local++) {
        const local = local[local];
        let local_2;
        try {
          local_2 = new self.URL(local.URI, arg_2.url).href;
        } catch (error) {
          this.warn(
            `Could not construct new URL for Rendition Report: ${error}`,
          );
          local_2 = local.URI || "";
        }
        if (local_2 === arg) {
          local = local;
          break;
        }
        if (local_2 === arg.substring(0, local_2.length)) {
          local = local;
        }
      }
      if (-1 !== local) {
        const local = local[local];
        const local_2 = parseInt(local["LAST-MSN"]) || arg_2.lastPartSn;
        let local_3 = parseInt(local["LAST-PART"]) || arg_2.lastPartIndex;
        if (this.hls.config.lowLatencyMode) {
          const local = Math.min(
            arg_2.age - arg_2.partTarget,
            arg_2.targetduration,
          );
          if (local_3 >= 0 && local > arg_2.partTarget) {
            local_3 += 1;
          }
        }
        const local_4 = arg_3 && fn_90280ace(arg_3);
        return new clazz_f0c1797e(
          local_2,
          local_3 >= 0 ? local_3 : undefined,
          local_4,
        );
      }
    }
  }
  loadPlaylist(arg) {
    this.clearTimer();
  }
  loadingPlaylist(arg, arg_2) {
    this.clearTimer();
  }
  shouldLoadPlaylist(arg) {
    return (
      this.canLoad && !!arg && !!arg.url && (!arg.details || arg.details.live)
    );
  }
  getUrlWithDirectives(arg, arg_2) {
    if (arg_2) {
      try {
        return arg_2.addDirectives(arg);
      } catch (error) {
        this.warn(
          `Could not construct new URL with HLS Delivery Directives: ${error}`,
        );
      }
    }
    return arg;
  }
  playlistLoaded(arg, arg_2, arg_3) {
    const { details: local, stats: local_2 } = arg_2;
    const local_3 = local.fragments;
    const local_4 = self.performance.now();
    const local_5 = local_2.loading.first
      ? Math.max(0, Math.floor(local_4 - local_2.loading.first))
      : 0;
    local.advancedDateTime = Date.now() - local_5;
    const local_6 = this.hls.config.timelineOffset;
    if (local_6 !== local.appliedTimelineOffset) {
      const local = Math.max(local_6 || 0, 0);
      local.appliedTimelineOffset = local;
      local_3.forEach((arg) => {
        if (!(arg == null)) {
          arg.setStart(arg.playlistOffset + local);
        }
      });
    }
    if (local.live || (arg_3 != null && arg_3.live)) {
      let local;
      const local_2 = "levelInfo" in arg_2 ? arg_2.levelInfo : arg_2.track;
      local.reloaded(arg_3);
      const local_3 =
        (local = local_3[local_3.length - 1]) == null ? undefined : local.type;
      if (local.misses >= this.hls.config.liveMaxUnchangedPlaylistRefresh) {
        const local = new Error(
          `${local_3} playlist ${local_2.id} hit max allowed unchanged reloads.`,
        );
        this.warn(local);
        const { networkDetails: local_2, context: local_3 } = arg_2;
        return void this.hls.trigger(local_c4934a06.ERROR, {
          type: local_60b2d885.NETWORK_ERROR,
          details: local_61de2a22.PLAYLIST_UNCHANGED_ERROR,
          fatal: false,
          url: local.url,
          error: local,
          reason: local.message,
          level: arg_2.level,
          parent: local_3,
          context: local_3,
          networkDetails: local_2,
          stats: local_2,
        });
      }
      if (arg_3) {
        fn_7d6d4951(arg_3, local, this);
        const local = local.playlistParsingError;
        if (local) {
          this.warn(local);
          const local = this.hls;
          if (!local.config.ignorePlaylistParsingErrors) {
            const { networkDetails: local } = arg_2;
            return void local.trigger(local_c4934a06.ERROR, {
              type: local_60b2d885.NETWORK_ERROR,
              details: local_61de2a22.LEVEL_PARSING_ERROR,
              fatal: false,
              url: local.url,
              error: local,
              reason: local.message,
              level: arg_2.level,
              parent: local_3,
              networkDetails: local,
              stats: local_2,
            });
          }
          local.playlistParsingError = null;
        }
      }
      if (-1 === local.requestScheduled) {
        local.requestScheduled = local_2.loading.start;
      }
      const local_4 = this.hls.mainForwardBufferInfo;
      const local_5 = local_4 ? local_4.end - local_4.len : 0;
      const local_6 = fn_ce9c4b9d(local, 1000 * (local.edge - local_5));
      if (local.requestScheduled + local_6 < local_4) {
        local.requestScheduled = local_4;
      } else if (local.requestScheduled <= local_4) {
        local.requestScheduled += local_6;
      }
      const local_7 = arg_2.deliveryDirectives;
      this.log(
        `live playlist ${arg} ${local.advanced ? `REFRESHED ${local.lastPartSn} - ${local.lastPartIndex}` : local.updated ? "UPDATED" : `MISSED (received ${local.lastPartSn} - ${local.lastPartIndex}${local_7 ? ` | requested ${local_7.msn} - ${local_7.part}` : ""})`}`,
      );
      if (!this.canLoad || !local.live) {
        return;
      }
      let local_8;
      let local_9;
      let local_10;
      if (local.canBlockReload && local.endSN && local.advanced) {
        const local = this.hls.config.lowLatencyMode;
        const local_2 = local.lastPartSn;
        const local_3 = local.endSN;
        const local_4 = local.lastPartIndex;
        const local_5 = local_2 === local_3;
        if (-1 !== local_4) {
          if (local_5) {
            local_9 = local_3 + 1;
            local_10 = local ? 0 : local_4;
          } else {
            local_9 = local_2;
            local_10 = local ? local_4 + 1 : local.maxPartIndex;
          }
        } else {
          local_9 = local_3 + 1;
        }
        const local_6 = local.age;
        const local_7 = local_6 + local.ageHeader;
        let local_8 = Math.min(
          local_7 - local.partTarget,
          1.5 * local.targetduration,
        );
        if (local_8 > 0) {
          if (local_7 > 3 * local.targetduration) {
            this.log(
              `Playlist last advanced ${local_6.toFixed(2)}s ago. Omitting segment and part directives.`,
            );
            local_9 = undefined;
            local_10 = undefined;
          } else if (
            arg_3 != null &&
            arg_3.tuneInGoal &&
            local_7 - local.partTarget > arg_3.tuneInGoal
          ) {
            this.warn(
              `CDN Tune-in goal increased from: ${arg_3.tuneInGoal} to: ${local_8} with playlist age: ${local.age}`,
            );
            local_8 = 0;
          } else {
            const local = Math.floor(local_8 / local.targetduration);
            local_9 += local;
            if (local_10 !== undefined) {
              local_10 += Math.round(
                (local_8 % local.targetduration) / local.partTarget,
              );
            }
            this.log(
              `CDN Tune-in age: ${local.ageHeader}s last advanced ${local_6.toFixed(2)}s goal: ${local_8} skip sn ${local} to part ${local_10}`,
            );
          }
          local.tuneInGoal = local_8;
        }
        local_8 = this.getDeliveryDirectives(
          local,
          arg_2.deliveryDirectives,
          local_9,
          local_10,
        );
        if (local || !local_5) {
          local.requestScheduled = local_4;
          return void this.loadingPlaylist(local_2, local_8);
        }
      } else {
        if (local.canBlockReload || local.canSkipUntil) {
          local_8 = this.getDeliveryDirectives(
            local,
            arg_2.deliveryDirectives,
            local_9,
            local_10,
          );
        }
      }
      if (local_8 && local_9 !== undefined && local.canBlockReload) {
        local.requestScheduled =
          local_2.loading.first + Math.max(local_6 - 2 * local_5, local_6 / 2);
      }
      this.scheduleLoading(local_2, local_8, local);
    } else {
      this.clearTimer();
    }
  }
  scheduleLoading(arg, arg_2, arg_3) {
    const local = arg_3 || arg.details;
    if (!local) {
      return void this.loadingPlaylist(arg, arg_2);
    }
    const local_2 = self.performance.now();
    const local_3 = local.requestScheduled;
    if (local_2 >= local_3) {
      return void this.loadingPlaylist(arg, arg_2);
    }
    const local_4 = local_3 - local_2;
    this.log(
      `reload live playlist ${arg.name || `${arg.bitrate}bps`} in ${Math.round(local_4)} ms`,
    );
    this.clearTimer();
    this.timer = self.setTimeout(
      () => this.loadingPlaylist(arg, arg_2),
      local_4,
    );
  }
  getDeliveryDirectives(arg, arg_2, arg_3, arg_4) {
    let local = fn_90280ace(arg);
    if (arg_2 != null && arg_2.skip && arg.deltaUpdateFailed) {
      arg_3 = arg_2.msn;
      arg_4 = arg_2.part;
      local = local_6b577ebc.No;
    }
    return new clazz_f0c1797e(arg_3, arg_4, local);
  }
  checkRetry(arg) {
    const local = arg.details;
    const local_2 = fn_81f28ef4(arg);
    const local_3 = arg.errorAction;
    const {
      action: local_4,
      retryCount: local_5 = 0,
      retryConfig: local_6,
    } = local_3 || {};
    const local_7 =
      !!local_3 &&
      !!local_6 &&
      (local_4 === local_58bcf8ef.RetryRequest ||
        (!local_3.resolved &&
          local_4 === local_58bcf8ef.SendAlternateToPenaltyBox));
    if (local_7) {
      let local;
      if (local_5 >= local_6.maxNumRetry) {
        return false;
      }
      if (
        local_2 &&
        (local = arg.context) != null &&
        local.deliveryDirectives
      ) {
        this.warn(
          `Retrying playlist loading ${local_5 + 1}/${local_6.maxNumRetry} after "${local}" without delivery-directives`,
        );
        this.loadPlaylist();
      } else {
        let local;
        const local_2 = fn_307a8769(
          (local = arg.response) == null ? undefined : local.code,
        );
        this.clearTimer();
        if (local_2) {
          this.log("Waiting for connection (offline)");
          arg.reason = "offline";
          this.timer = self.setTimeout(() => this.checkOfflineStatus(), 1000);
        } else {
          const local = fn_4638aa0c(local_6, local_5);
          this.warn(
            `Retrying playlist loading ${local_5 + 1}/${local_6.maxNumRetry} after "${local}" in ${local}ms`,
          );
          this.timer = self.setTimeout(() => this.loadPlaylist(), local);
        }
      }
      arg.levelRetry = true;
      local_3.resolved = true;
    }
    return local_7;
  }
  checkOfflineStatus() {
    this.clearTimer();
    if (fn_307a8769(0)) {
      this.timer = self.setTimeout(() => this.checkOfflineStatus(), 1000);
    } else {
      this.log("Connection restored (online)");
      this.loadPlaylist();
    }
  }
}
const local_df652731 = "NOT_LOADED";
const local_35f6f456 = "APPENDING";
const local_8383df62 = "PARTIAL";
const local_24136921 = "OK";
class clazz_7663da7e {
  constructor(arg) {
    this.activePartLists = Object.create(null);
    this.endListFragments = Object.create(null);
    this.fragments = Object.create(null);
    this.timeRanges = Object.create(null);
    this.bufferPadding = 0.2;
    this.hls = undefined;
    this.hasGaps = false;
    this.hls = arg;
    this._registerListeners();
  }
  _registerListeners() {
    const { hls: local } = this;
    if (local) {
      local.on(local_c4934a06.MANIFEST_LOADING, this.onManifestLoading, this);
      local.on(local_c4934a06.BUFFER_APPENDED, this.onBufferAppended, this);
      local.on(local_c4934a06.FRAG_BUFFERED, this.onFragBuffered, this);
      local.on(local_c4934a06.FRAG_LOADED, this.onFragLoaded, this);
    }
  }
  _unregisterListeners() {
    const { hls: local } = this;
    if (local) {
      local.off(local_c4934a06.MANIFEST_LOADING, this.onManifestLoading, this);
      local.off(local_c4934a06.BUFFER_APPENDED, this.onBufferAppended, this);
      local.off(local_c4934a06.FRAG_BUFFERED, this.onFragBuffered, this);
      local.off(local_c4934a06.FRAG_LOADED, this.onFragLoaded, this);
    }
  }
  destroy() {
    this._unregisterListeners();
    this.hls = null;
    this.fragments = null;
    this.activePartLists = null;
    this.endListFragments = null;
    this.timeRanges = null;
  }
  getAppendedFrag(arg, arg_2) {
    const local = this.activePartLists[arg_2];
    if (local) {
      for (let local = local.length; local--;) {
        const local = local[local];
        if (!local) {
          break;
        }
        if (local.start <= arg && arg <= local.end && local.loaded) {
          return local;
        }
      }
    }
    return this.getBufferedFrag(arg, arg_2);
  }
  getBufferedFrag(arg, arg_2) {
    return this.getFragAtPos(arg, arg_2, true);
  }
  getFragAtPos(arg, arg_2, arg_3) {
    const { fragments: local } = this;
    const local_2 = Object.keys(local);
    for (let local = local_2.length; local--;) {
      const local = local[local_2[local]];
      if (
        (local == null ? undefined : local.body.type) === arg_2 &&
        (!arg_3 || local.buffered)
      ) {
        const local = local.body;
        if (local.start <= arg && arg <= local.end) {
          return local;
        }
      }
    }
    return null;
  }
  detectEvictedFragments(arg, arg_2, arg_3, arg_4, arg_5, arg_6) {
    if (this.timeRanges) {
      this.timeRanges[arg] = arg_2;
    }
    const local = (arg_5 == null ? undefined : arg_5.fragment.sn) || -1;
    Object.keys(this.fragments).forEach((arg) => {
      const local = this.fragments[arg];
      if (!local || !this.hls) {
        return;
      }
      const local_2 = local.body;
      if (local >= local_2.sn) {
        return;
      }
      if (!local.buffered && (!local.loaded || arg_6)) {
        return void (local_2.type === arg_3 && this.removeFragment(local_2));
      }
      const local_3 = local.range[arg];
      if (local_3) {
        if (local_3.time.length !== 0) {
          local_3.time.some((arg) => {
            const local = !this.isTimeBuffered(arg.startPTS, arg.endPTS, arg_2);
            if (local) {
              this.removeFragment(local_2);
            }
            return local;
          });
          if (arg_4 && arg_4 !== local_2 && fn_5afc1340()) {
            const local = arg_4.endPTS;
            const local_2 = local_2.startPTS;
            if (local && local_2 && local.range.video) {
              const local = local_2 - local;
              if (local < 0 && local > -0.1) {
                this.removeFragment(local_2);
                this.hls.trigger(local_c4934a06.BUFFER_FLUSHING, {
                  startOffset: local + 0.004,
                  endOffset: Infinity,
                  type: "video",
                });
              }
            }
          }
        } else {
          this.removeFragment(local_2);
        }
      }
    });
  }
  detectPartialFragments(arg) {
    const local = this.timeRanges;
    const { frag: local_2, part: local_3, id: local_4 } = arg;
    if (!local || !fn_359b9722(local_2)) {
      return;
    }
    const local_5 = fn_eb48e6ee(local_2);
    const local_6 = this.fragments[local_5];
    if (!local_6 || (local_6.buffered && local_2.gap)) {
      return;
    }
    const local_7 = !local_2.relurl;
    Object.keys(local).forEach((arg) => {
      const local = local_2.elementaryStreams[arg];
      if (!local) {
        return;
      }
      const local_2 = local[arg];
      const local_3 = local_7 || local.partial === true;
      local_6.range[arg] = this.getBufferedTimes(
        local_2,
        local_3,
        local_3,
        local_2,
      );
      this.detectEvictedFragments(arg, local_2, local_4, local_2, local_3);
    });
    local_6.loaded = null;
    const local_8 = Object.keys(local_6.range);
    if (local_8.length) {
      this.bufferedEnd(local_6, local_2);
      if (!fn_13ff1316(local_6)) {
        this.removeParts(local_2.sn - 1, local_2.type);
      }
      if (!local_3) {
        const local = Math.min(0.004, local_2.duration);
        local_8.some((arg) => {
          var local;
          const local_2 =
            (local = local_6.range[arg]) == null ? undefined : local.time;
          const local_3 =
            local_2.length === 0 ||
            (local_2.length === 1 &&
              local_2[0].endPTS - local_2[0].startPTS < local);
          if (local_3) {
            this.addAsGap(local_2);
          }
          return local_3;
        });
      }
    } else {
      this.removeFragment(local_2);
    }
  }
  addAsGap(arg) {
    arg.gap = true;
    this.removeFragment(arg);
    this.fragBuffered(arg, true);
  }
  bufferedEnd(arg, arg_2) {
    arg.buffered = true;
    if ((arg.body.endList = arg_2.endList || arg.body.endList)) {
      this.endListFragments[arg.body.type] = arg;
    }
  }
  removeParts(arg, arg_2) {
    const local = this.activePartLists[arg_2];
    if (local) {
      this.activePartLists[arg_2] = fn_748fe670(
        local,
        (arg) => arg.fragment.sn >= arg,
      );
    }
  }
  fragBuffered(arg, arg_2) {
    const local = fn_eb48e6ee(arg);
    let local_2 = this.fragments[local];
    if (!local_2 && arg_2) {
      local_2 = this.fragments[local] = {
        body: arg,
        appendedPTS: null,
        loaded: null,
        buffered: false,
        range: Object.create(null),
      };
      if (arg.gap) {
        this.hasGaps = true;
      }
    }
    if (local_2) {
      local_2.loaded = null;
      this.bufferedEnd(local_2, arg);
    }
    return local_2;
  }
  getBufferedTimes(arg, arg_2, arg_3, arg_4) {
    const local = {
      time: [],
      partial: arg_3,
    };
    const local_2 = arg.start;
    const local_3 = arg.end;
    const local_4 = arg.minEndPTS || local_3;
    const local_5 = arg.maxStartPTS || local_2;
    for (let local = 0; local < arg_4.length; local++) {
      const local = arg_4.start(local) - this.bufferPadding;
      const local_2 = arg_4.end(local) + this.bufferPadding;
      if (local_5 >= local && local_4 <= local_2) {
        local.time.push({
          startPTS: Math.max(local_2, arg_4.start(local)),
          endPTS: Math.min(local_3, arg_4.end(local)),
        });
        break;
      }
      if (local_2 < local_2 && local_3 > local) {
        const local = Math.max(local_2, arg_4.start(local));
        const local_2 = Math.min(local_3, arg_4.end(local));
        if (local_2 > local) {
          local.partial = true;
          local.time.push({
            startPTS: local,
            endPTS: local_2,
          });
        }
      } else if (local_3 <= local) {
        break;
      }
    }
    return local;
  }
  getPartialFragment(arg) {
    let local;
    let local_2;
    let local_3;
    let local_4 = null;
    let local_5 = 0;
    const { bufferPadding: local_6, fragments: local_7 } = this;
    Object.keys(local_7).forEach((arg) => {
      const local = local_7[arg];
      if (local && fn_13ff1316(local)) {
        local_2 = local.body.start - local_6;
        local_3 = local.body.end + local_6;
        if (arg >= local_2 && arg <= local_3) {
          local = Math.min(arg - local_2, local_3 - arg);
          if (local_5 <= local) {
            local_4 = local.body;
            local_5 = local;
          }
        }
      }
    });
    return local_4;
  }
  isEndListAppended(arg) {
    const local = this.endListFragments[arg];
    return local !== undefined && (local.buffered || fn_13ff1316(local));
  }
  getState(arg) {
    const local = fn_eb48e6ee(arg);
    const local_2 = this.fragments[local];
    if (local_2) {
      if (local_2.buffered) {
        if (fn_13ff1316(local_2)) {
          return local_8383df62;
        }
        return local_24136921;
      }
      return local_35f6f456;
    }
    return local_df652731;
  }
  isTimeBuffered(arg, arg_2, arg_3) {
    let local;
    let local_2;
    for (let local = 0; local < arg_3.length; local++) {
      local = arg_3.start(local) - this.bufferPadding;
      local_2 = arg_3.end(local) + this.bufferPadding;
      if (arg >= local && arg_2 <= local_2) {
        return true;
      }
      if (arg_2 <= local) {
        return false;
      }
    }
    return false;
  }
  onManifestLoading() {
    this.removeAllFragments();
  }
  onFragLoaded(arg, arg_2) {
    if (!fn_359b9722(arg_2.frag) || arg_2.frag.bitrateTest) {
      return;
    }
    const local = arg_2.frag;
    const local_2 = arg_2.part ? null : arg_2;
    const local_3 = fn_eb48e6ee(local);
    this.fragments[local_3] = {
      body: local,
      appendedPTS: null,
      loaded: local_2,
      buffered: false,
      range: Object.create(null),
    };
  }
  onBufferAppended(arg, arg_2) {
    const { frag: local, part: local_2, timeRanges: local_3 } = arg_2;
    if (!fn_359b9722(local)) {
      return;
    }
    const local_4 = local.type;
    if (local_2) {
      let local = this.activePartLists[local_4];
      if (!local) {
        this.activePartLists[local_4] = local = [];
      }
      local.push(local_2);
    }
    this.timeRanges = local_3;
  }
  onFragBuffered(arg, arg_2) {
    this.detectPartialFragments(arg_2);
  }
  hasFragment(arg) {
    const local = fn_eb48e6ee(arg);
    return !!this.fragments[local];
  }
  hasFragments(arg) {
    const { fragments: local } = this;
    const local_2 = Object.keys(local);
    if (!arg) {
      return local_2.length > 0;
    }
    for (let local = local_2.length; local--;) {
      const local = local[local_2[local]];
      if ((local == null ? undefined : local.body.type) === arg) {
        return true;
      }
    }
    return false;
  }
  hasParts(arg) {
    let local;
    return !((local = this.activePartLists[arg]) == null || !local.length);
  }
  getBackBufferEvictionEnd(arg, arg_2, arg_3) {
    const { fragments: local } = this;
    let local_2 = 0;
    let local_3 = 0;
    const local_4 = Object.keys(local);
    for (let local = 0; local < local_4.length; local++) {
      const local = local[local_4[local]];
      if (!local || !local.buffered || local.body.type !== arg_2) {
        continue;
      }
      const local_2 = local.body;
      if (local_2.gap) {
        return 0;
      }
      const local_3 =
        (local_2.hasStats && local_2.stats.loaded) ||
        local_2.byteLength ||
        (local_2.bitrate && 8 * local_2.bitrate * local_2.duration);
      if (
        local_2.end <= arg &&
        local_3 &&
        ((local_2 += local_3),
        (local_3 = Math.max(local_3, local_2.end)),
        local_2 >= arg_3)
      ) {
        return local_3;
      }
    }
    if (local_3 > 0) {
      return local_3;
    }
    return 0;
  }
  removeFragmentsInRange(arg, arg_2, arg_3, arg_4, arg_5) {
    if (!(arg_4 && !this.hasGaps)) {
      Object.keys(this.fragments).forEach((arg) => {
        const local = this.fragments[arg];
        if (!local) {
          return;
        }
        const local_2 = local.body;
        local_2.type !== arg_3 ||
          (arg_4 && !local_2.gap) ||
          (local_2.start < arg_2 &&
            local_2.end > arg &&
            (local.buffered || arg_5) &&
            this.removeFragment(local_2));
      });
    }
  }
  removeFragment(arg) {
    const local = fn_eb48e6ee(arg);
    arg.clearElementaryStreamInfo();
    const local_2 = this.activePartLists[arg.type];
    if (local_2) {
      const local = arg.sn;
      this.activePartLists[arg.type] = fn_748fe670(
        local_2,
        (arg) => arg.fragment.sn !== local,
      );
    }
    delete this.fragments[local];
    arg.endList && delete this.endListFragments[arg.type];
  }
  removeAllFragments() {
    let local;
    this.fragments = Object.create(null);
    this.endListFragments = Object.create(null);
    this.activePartLists = Object.create(null);
    this.hasGaps = false;
    const local_2 =
      (local = this.hls) == null || (local = local.latestLevelDetails) == null
        ? undefined
        : local.partList;
    if (local_2) {
      local_2.forEach((arg) => arg.clearElementaryStreamInfo());
    }
  }
}
function fn_13ff1316(arg) {
  let local;
  let local_2;
  let local_3;
  let local_4;
  return (
    arg.buffered &&
    !!(
      arg.body.gap ||
      ((local = arg.range.video) != null && local.partial) ||
      ((local_2 = arg.range.audio) != null && local_2.partial) ||
      ((local_3 = arg.range.audiovideo) != null && local_3.partial) ||
      ((local_4 = arg.range.subs) != null && local_4.partial)
    )
  );
}
function fn_eb48e6ee(arg) {
  return `${arg.type}_${arg.level}_${arg.sn}`;
}
function fn_748fe670(arg, arg_2) {
  return arg.filter((arg) => {
    const local = arg_2(arg);
    if (!local) {
      arg.clearElementaryStreamInfo();
    }
    return local;
  });
}
class clazz_90400b6a {
  constructor(arg, arg_2, arg_3) {
    this.subtle = undefined;
    this.aesIV = undefined;
    this.aesMode = undefined;
    this.subtle = arg;
    this.aesIV = arg_2;
    this.aesMode = arg_3;
  }
  decrypt(arg, arg_2) {
    switch (this.aesMode) {
      case local_f06debfc_3:
        return this.subtle.decrypt(
          {
            name: "AES-CBC",
            iv: this.aesIV,
          },
          arg_2,
          arg,
        );
      case local_f06debfc_4:
        return this.subtle.decrypt(
          {
            name: "AES-CTR",
            counter: this.aesIV,
            length: 64,
          },
          arg_2,
          arg,
        );
      default:
        throw new Error(`[AESCrypto] invalid aes mode ${this.aesMode}`);
    }
  }
}
class clazz_d8853e0f {
  constructor() {
    this.rcon = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54];
    this.subMix = [
      new Uint32Array(256),
      new Uint32Array(256),
      new Uint32Array(256),
      new Uint32Array(256),
    ];
    this.invSubMix = [
      new Uint32Array(256),
      new Uint32Array(256),
      new Uint32Array(256),
      new Uint32Array(256),
    ];
    this.sBox = new Uint32Array(256);
    this.invSBox = new Uint32Array(256);
    this.key = new Uint32Array(0);
    this.ksRows = 0;
    this.keySize = 0;
    this.keySchedule = undefined;
    this.invKeySchedule = undefined;
    this.initTable();
  }
  uint8ArrayToUint32Array_(arg) {
    const local = new DataView(arg);
    const local_2 = new Uint32Array(4);
    for (let local = 0; local < 4; local++) {
      local_2[local] = local.getUint32(4 * local);
    }
    return local_2;
  }
  initTable() {
    const local = this.sBox;
    const local_2 = this.invSBox;
    const local_3 = this.subMix;
    const local_4 = local_3[0];
    const local_5 = local_3[1];
    const local_6 = local_3[2];
    const local_7 = local_3[3];
    const local_8 = this.invSubMix;
    const local_9 = local_8[0];
    const local_10 = local_8[1];
    const local_11 = local_8[2];
    const local_12 = local_8[3];
    const local_13 = new Uint32Array(256);
    let local_14 = 0;
    let local_15 = 0;
    let local_16 = 0;
    for (local_16 = 0; local_16 < 256; local_16++) {
      local_13[local_16] =
        local_16 < 128 ? local_16 << 1 : (local_16 << 1) ^ 283;
    }
    for (local_16 = 0; local_16 < 256; local_16++) {
      let local =
        local_15 ^
        (local_15 << 1) ^
        (local_15 << 2) ^
        (local_15 << 3) ^
        (local_15 << 4);
      local = (local >>> 8) ^ (255 & local) ^ 99;
      local[local_14] = local;
      local_2[local] = local_14;
      const local_2 = local_13[local_14];
      const local_3 = local_13[local_2];
      const local_4 = local_13[local_3];
      let local_5 = (257 * local_13[local]) ^ (16843008 * local);
      local_4[local_14] = (local_5 << 24) | (local_5 >>> 8);
      local_5[local_14] = (local_5 << 16) | (local_5 >>> 16);
      local_6[local_14] = (local_5 << 8) | (local_5 >>> 24);
      local_7[local_14] = local_5;
      local_5 =
        (16843009 * local_4) ^
        (65537 * local_3) ^
        (257 * local_2) ^
        (16843008 * local_14);
      local_9[local] = (local_5 << 24) | (local_5 >>> 8);
      local_10[local] = (local_5 << 16) | (local_5 >>> 16);
      local_11[local] = (local_5 << 8) | (local_5 >>> 24);
      local_12[local] = local_5;
      if (local_14) {
        local_14 = local_2 ^ local_13[local_13[local_13[local_4 ^ local_2]]];
        local_15 ^= local_13[local_13[local_15]];
      } else {
        local_14 = local_15 = 1;
      }
    }
  }
  expandKey(arg) {
    const local = this.uint8ArrayToUint32Array_(arg);
    let local_2 = true;
    let local_3 = 0;
    while (local_3 < local.length && local_2) {
      local_2 = local[local_3] === this.key[local_3];
      local_3++;
    }
    if (local_2) {
      return;
    }
    this.key = local;
    const local_4 = (this.keySize = local.length);
    if (local_4 !== 4 && local_4 !== 6 && local_4 !== 8) {
      throw new Error(`Invalid aes key size=${local_4}`);
    }
    const local_5 = (this.ksRows = 4 * (local_4 + 6 + 1));
    let local_6;
    let local_7;
    const local_8 = (this.keySchedule = new Uint32Array(local_5));
    const local_9 = (this.invKeySchedule = new Uint32Array(local_5));
    const local_10 = this.sBox;
    const local_11 = this.rcon;
    const local_12 = this.invSubMix;
    const local_13 = local_12[0];
    const local_14 = local_12[1];
    const local_15 = local_12[2];
    const local_16 = local_12[3];
    let local_17;
    let local_18;
    for (local_6 = 0; local_6 < local_5; local_6++) {
      if (local_6 < local_4) {
        local_17 = local_8[local_6] = local[local_6];
      } else {
        local_18 = local_17;
        if (local_6 % local_4 == 0) {
          local_18 = (local_18 << 8) | (local_18 >>> 24);
          local_18 =
            (local_10[local_18 >>> 24] << 24) |
            (local_10[(local_18 >>> 16) & 255] << 16) |
            (local_10[(local_18 >>> 8) & 255] << 8) |
            local_10[255 & local_18];
          local_18 ^= local_11[(local_6 / local_4) | 0] << 24;
        } else if (local_4 > 6 && local_6 % local_4 == 4) {
          local_18 =
            (local_10[local_18 >>> 24] << 24) |
            (local_10[(local_18 >>> 16) & 255] << 16) |
            (local_10[(local_18 >>> 8) & 255] << 8) |
            local_10[255 & local_18];
        }
        local_8[local_6] = local_17 =
          (local_8[local_6 - local_4] ^ local_18) >>> 0;
      }
    }
    for (local_7 = 0; local_7 < local_5; local_7++) {
      local_6 = local_5 - local_7;
      local_18 = 3 & local_7 ? local_8[local_6] : local_8[local_6 - 4];
      local_9[local_7] =
        local_7 < 4 || local_6 <= 4
          ? local_18
          : local_13[local_10[local_18 >>> 24]] ^
            local_14[local_10[(local_18 >>> 16) & 255]] ^
            local_15[local_10[(local_18 >>> 8) & 255]] ^
            local_16[local_10[255 & local_18]];
      local_9[local_7] = local_9[local_7] >>> 0;
    }
  }
  networkToHostOrderSwap(arg) {
    return (
      (arg << 24) |
      ((65280 & arg) << 8) |
      ((16711680 & arg) >> 8) |
      (arg >>> 24)
    );
  }
  decrypt(arg, arg_2, arg_3) {
    const local = this.keySize + 6;
    const local_2 = this.invKeySchedule;
    const local_3 = this.invSBox;
    const local_4 = this.invSubMix;
    const local_5 = local_4[0];
    const local_6 = local_4[1];
    const local_7 = local_4[2];
    const local_8 = local_4[3];
    const local_9 = this.uint8ArrayToUint32Array_(arg_3);
    let local_10 = local_9[0];
    let local_11 = local_9[1];
    let local_12 = local_9[2];
    let local_13 = local_9[3];
    const local_14 = new Int32Array(arg);
    const local_15 = new Int32Array(local_14.length);
    let local_16;
    let local_17;
    let local_18;
    let local_19;
    let local_20;
    let local_21;
    let local_22;
    let local_23;
    let local_24;
    let local_25;
    let local_26;
    let local_27;
    let local_28;
    let local_29;
    const local_30 = this.networkToHostOrderSwap;
    while (arg_2 < local_14.length) {
      local_24 = local_30(local_14[arg_2]);
      local_25 = local_30(local_14[arg_2 + 1]);
      local_26 = local_30(local_14[arg_2 + 2]);
      local_27 = local_30(local_14[arg_2 + 3]);
      local_20 = local_24 ^ local_2[0];
      local_21 = local_27 ^ local_2[1];
      local_22 = local_26 ^ local_2[2];
      local_23 = local_25 ^ local_2[3];
      local_28 = 4;
      for (local_29 = 1; local_29 < local; local_29++) {
        local_16 =
          local_5[local_20 >>> 24] ^
          local_6[(local_21 >> 16) & 255] ^
          local_7[(local_22 >> 8) & 255] ^
          local_8[255 & local_23] ^
          local_2[local_28];
        local_17 =
          local_5[local_21 >>> 24] ^
          local_6[(local_22 >> 16) & 255] ^
          local_7[(local_23 >> 8) & 255] ^
          local_8[255 & local_20] ^
          local_2[local_28 + 1];
        local_18 =
          local_5[local_22 >>> 24] ^
          local_6[(local_23 >> 16) & 255] ^
          local_7[(local_20 >> 8) & 255] ^
          local_8[255 & local_21] ^
          local_2[local_28 + 2];
        local_19 =
          local_5[local_23 >>> 24] ^
          local_6[(local_20 >> 16) & 255] ^
          local_7[(local_21 >> 8) & 255] ^
          local_8[255 & local_22] ^
          local_2[local_28 + 3];
        local_20 = local_16;
        local_21 = local_17;
        local_22 = local_18;
        local_23 = local_19;
        local_28 += 4;
      }
      local_16 =
        (local_3[local_20 >>> 24] << 24) ^
        (local_3[(local_21 >> 16) & 255] << 16) ^
        (local_3[(local_22 >> 8) & 255] << 8) ^
        local_3[255 & local_23] ^
        local_2[local_28];
      local_17 =
        (local_3[local_21 >>> 24] << 24) ^
        (local_3[(local_22 >> 16) & 255] << 16) ^
        (local_3[(local_23 >> 8) & 255] << 8) ^
        local_3[255 & local_20] ^
        local_2[local_28 + 1];
      local_18 =
        (local_3[local_22 >>> 24] << 24) ^
        (local_3[(local_23 >> 16) & 255] << 16) ^
        (local_3[(local_20 >> 8) & 255] << 8) ^
        local_3[255 & local_21] ^
        local_2[local_28 + 2];
      local_19 =
        (local_3[local_23 >>> 24] << 24) ^
        (local_3[(local_20 >> 16) & 255] << 16) ^
        (local_3[(local_21 >> 8) & 255] << 8) ^
        local_3[255 & local_22] ^
        local_2[local_28 + 3];
      local_15[arg_2] = local_30(local_16 ^ local_10);
      local_15[arg_2 + 1] = local_30(local_19 ^ local_11);
      local_15[arg_2 + 2] = local_30(local_18 ^ local_12);
      local_15[arg_2 + 3] = local_30(local_17 ^ local_13);
      local_10 = local_24;
      local_11 = local_25;
      local_12 = local_26;
      local_13 = local_27;
      arg_2 += 4;
    }
    return local_15.buffer;
  }
}
class clazz_ac06b7c4 {
  constructor(arg, arg_2, arg_3) {
    this.subtle = undefined;
    this.key = undefined;
    this.aesMode = undefined;
    this.subtle = arg;
    this.key = arg_2;
    this.aesMode = arg_3;
  }
  expandKey() {
    const local = (function (arg) {
      switch (arg) {
        case local_f06debfc_3:
          return "AES-CBC";
        case local_f06debfc_4:
          return "AES-CTR";
        default:
          throw new Error(`[FastAESKey] invalid aes mode ${arg}`);
      }
    })(this.aesMode);
    return this.subtle.importKey(
      "raw",
      this.key,
      {
        name: local,
      },
      false,
      ["encrypt", "decrypt"],
    );
  }
}
class clazz_57659568 {
  constructor(arg, arg_2) {
    this.logEnabled = true;
    this.decryptRange = undefined;
    this.subtle = null;
    this.softwareDecrypter = null;
    this.key = null;
    this.fastAesKey = null;
    this.remainderData = null;
    this.currentIV = null;
    this.currentResult = null;
    this.useSoftware = undefined;
    this.enableSoftwareAES = undefined;
    this.enableSoftwareAES = arg.enableSoftwareAES;
    if (arg_2 !== true) {
      try {
        const local = self.crypto;
        if (local) {
          this.subtle = local.subtle || local.webkitSubtle;
        }
      } catch (error) {}
    }
    this.useSoftware = !this.subtle;
  }
  destroy() {
    this.subtle = null;
    this.softwareDecrypter = null;
    this.key = null;
    this.fastAesKey = null;
    this.remainderData = null;
    this.currentIV = null;
    this.currentResult = null;
  }
  isSync() {
    return this.useSoftware;
  }
  flush() {
    const { currentResult: local, remainderData: local_2 } = this;
    if (!local || local_2) {
      this.reset();
      return null;
    }
    const local_3 = new Uint8Array(local);
    this.reset();
    const local_4 = this.decryptRange;
    if (local_4) {
      if (local_4.start === 0 && local_4.end >= local_3.length) {
        return local_3;
      }
      return local_3.slice(local_4.start, local_4.end);
    }
    return (function (arg) {
      const local = arg.byteLength;
      const local_2 = local && new DataView(arg.buffer).getUint8(local - 1);
      if (local_2) {
        return arg.slice(0, local - local_2);
      }
      return arg;
    })(local_3);
  }
  reset() {
    this.currentResult = null;
    this.currentIV = null;
    this.remainderData = null;
    if (this.softwareDecrypter) {
      this.softwareDecrypter = null;
    }
  }
  decrypt(arg, arg_2, arg_3, arg_4, arg_5) {
    this.decryptRange = arg_5;
    if (this.useSoftware || arg_5) {
      return new Promise((arg, arg_2) => {
        const local = ArrayBuffer.isView(arg) ? arg : new Uint8Array(arg);
        this.softwareDecrypt(local, arg_2, arg_3, arg_4);
        const local_2 = this.flush();
        if (local_2) {
          arg(local_2.buffer);
        } else {
          arg_2(new Error("[softwareDecrypt] Failed to decrypt data"));
        }
      });
    }
    return this.webCryptoDecrypt(new Uint8Array(arg), arg_2, arg_3, arg_4);
  }
  softwareDecrypt(arg, arg_2, arg_3, arg_4) {
    const {
      currentIV: local,
      currentResult: local_2,
      remainderData: local_3,
    } = this;
    if (arg_4 !== local_f06debfc_3 || arg_2.byteLength !== 16) {
      local_f090a36f.warn("SoftwareDecrypt: can only handle AES-128-CBC");
      return null;
    }
    this.logOnce("JS AES decrypt");
    if (local_3) {
      arg = fn_71efc4d4(local_3, arg);
      this.remainderData = null;
    }
    const local_4 = this.getValidChunk(arg);
    if (!local_4.length) {
      return null;
    }
    if (local) {
      arg_3 = local;
    }
    let local_5 = this.softwareDecrypter;
    if (!local_5) {
      local_5 = this.softwareDecrypter = new clazz_d8853e0f();
    }
    local_5.expandKey(arg_2);
    const local_6 = local_2;
    this.currentResult = local_5.decrypt(local_4.buffer, 0, arg_3);
    this.currentIV = local_4.slice(-16).buffer;
    return local_6 || null;
  }
  webCryptoDecrypt(arg, arg_2, arg_3, arg_4) {
    if (this.key !== arg_2 || !this.fastAesKey) {
      if (!this.subtle) {
        return Promise.resolve(this.onWebCryptoError(arg, arg_2, arg_3, arg_4));
      }
      this.key = arg_2;
      this.fastAesKey = new clazz_ac06b7c4(this.subtle, arg_2, arg_4);
    }
    return this.fastAesKey
      .expandKey()
      .then((arg) => {
        if (!this.subtle) {
          return Promise.reject(new Error("web crypto not initialized"));
        }
        this.logOnce("WebCrypto AES decrypt");
        return new clazz_90400b6a(
          this.subtle,
          new Uint8Array(arg_3),
          arg_4,
        ).decrypt(arg.buffer, arg);
      })
      .catch((arg) => {
        local_f090a36f.warn(
          `[decrypter]: WebCrypto Error, disable WebCrypto API, ${arg.name}: ${arg.message}`,
        );
        return this.onWebCryptoError(arg, arg_2, arg_3, arg_4);
      });
  }
  onWebCryptoError(arg, arg_2, arg_3, arg_4) {
    const local = this.enableSoftwareAES;
    if (local) {
      this.useSoftware = true;
      this.logEnabled = true;
      this.softwareDecrypt(arg, arg_2, arg_3, arg_4);
      const local = this.flush();
      if (local) {
        return local.buffer;
      }
    }
    throw new Error(
      `WebCrypto${local ? " and softwareDecrypt" : ""}: failed to decrypt data`,
    );
  }
  getValidChunk(arg) {
    let local = arg;
    const local_2 = arg.length - (arg.length % 16);
    if (local_2 !== arg.length) {
      local = arg.slice(0, local_2);
      this.remainderData = arg.slice(local_2);
    }
    return local;
  }
  logOnce(arg) {
    if (this.logEnabled) {
      local_f090a36f.log(`[decrypter]: ${arg}`);
      this.logEnabled = false;
    }
  }
}
const local_8b19ec6e = 2 ** 17;
class clazz_dca7fb3f {
  constructor(arg) {
    this.config = undefined;
    this.loader = null;
    this.partLoadTimeout = -1;
    this.config = arg;
  }
  destroy() {
    if (this.loader) {
      this.loader.destroy();
      this.loader = null;
    }
  }
  abort() {
    if (this.loader) {
      this.loader.abort();
    }
  }
  load(arg, arg_2, arg_3, arg_4) {
    const local = arg.url;
    if (!local) {
      return Promise.reject(
        new clazz_cef96d9c({
          type: local_60b2d885.NETWORK_ERROR,
          details: local_61de2a22.FRAG_LOAD_ERROR,
          fatal: false,
          frag: arg,
          error: new Error(
            `Fragment does not have a ${local ? "part list" : "url"}`,
          ),
          networkDetails: null,
        }),
      );
    }
    this.abort();
    const local_2 = this.config;
    const local_3 = local_2.fLoader;
    const local_4 = local_2.loader;
    return new Promise((arg, arg_2) => {
      if (this.loader) {
        this.loader.destroy();
      }
      if (arg.gap) {
        if (arg.tagList.some((arg) => arg[0] === "GAP")) {
          return void arg_2(fn_4132fd5f(arg));
        }
        arg.gap = false;
      }
      const local = (this.loader = local_3
        ? new local_3(local_2)
        : new local_4(local_2));
      const local_2 = fn_67e3f0a3(arg, null, arg_2);
      arg.loader = local;
      const local_3 = fn_e484efd8(local_2.fragLoadPolicy.default);
      const local_4 = {
        loadPolicy: local_3,
        timeout: local_3.maxLoadTimeMs,
        maxRetry: 0,
        retryDelay: 0,
        maxRetryDelay: 0,
        highWaterMark: arg.sn === "initSegment" ? Infinity : local_8b19ec6e,
      };
      local.stats.retry = arg.stats.retry;
      arg.stats = local.stats;
      const local_5 = {
        onSuccess: (arg, arg_2, arg_3, arg_4) => {
          this.resetLoader(arg, local);
          let local = arg.data;
          if (arg_3.resetIV && arg.decryptdata) {
            arg.decryptdata.iv = new Uint8Array(local.slice(0, 16));
            local = local.slice(16);
          }
          arg({
            frag: arg,
            part: null,
            payload: local,
            networkDetails: arg_4,
          });
        },
        onError: (arg, arg_2, arg_3, arg_4) => {
          this.resetLoader(arg, local);
          arg_2(
            new clazz_cef96d9c({
              type: local_60b2d885.NETWORK_ERROR,
              details: local_61de2a22.FRAG_LOAD_ERROR,
              fatal: false,
              frag: arg,
              response: {
                url: local,
                data: undefined,
                ...arg,
              },
              error: new Error(`HTTP Error ${arg.code} ${arg.text}`),
              networkDetails: arg_3,
              stats: arg_4,
            }),
          );
        },
        onAbort: (arg, arg_2, arg_3) => {
          this.resetLoader(arg, local);
          arg_2(
            new clazz_cef96d9c({
              type: local_60b2d885.NETWORK_ERROR,
              details: local_61de2a22.INTERNAL_ABORTED,
              fatal: false,
              frag: arg,
              error: new Error("Aborted"),
              networkDetails: arg_3,
              stats: arg,
            }),
          );
        },
        onTimeout: (arg, arg_2, arg_3) => {
          this.resetLoader(arg, local);
          arg_2(
            new clazz_cef96d9c({
              type: local_60b2d885.NETWORK_ERROR,
              details: local_61de2a22.FRAG_LOAD_TIMEOUT,
              fatal: false,
              frag: arg,
              error: new Error(`Timeout after ${local_4.timeout}ms`),
              networkDetails: arg_3,
              stats: arg,
            }),
          );
        },
      };
      if (arg_3) {
        const local = this.gateProgress(arg_3, arg_4);
        local_5.onProgress = (arg, arg_2, arg_3, arg_4) =>
          local({
            frag: arg,
            part: null,
            payload: arg_3,
            networkDetails: arg_4,
          });
      }
      local.load(local_2, local_4, local_5);
    });
  }
  gateProgress(arg, arg_2) {
    let local = arg;
    if (arg_2) {
      const local = [];
      let local_2 = false;
      arg_2
        .then(() => {
          local_2 = true;
          local.forEach((arg) => arg(arg));
          local.length = 0;
        })
        .catch(() => {});
      local = (arg) => {
        if (local_2) {
          arg(arg);
        } else {
          local.push(arg);
        }
      };
    }
    return local;
  }
  loadPart(arg, arg_2, arg_3) {
    this.abort();
    const local = this.config;
    const local_2 = local.fLoader;
    const local_3 = local.loader;
    return new Promise((arg, arg_2) => {
      if (this.loader) {
        this.loader.destroy();
      }
      if (arg.gap || arg_2.gap) {
        return void arg_2(fn_4132fd5f(arg, arg_2));
      }
      const local = (this.loader = local_2
        ? new local_2(local)
        : new local_3(local));
      const local_2 = fn_67e3f0a3(arg, arg_2);
      arg.loader = local;
      const local_3 = fn_e484efd8(local.fragLoadPolicy.default);
      const local_4 = {
        loadPolicy: local_3,
        timeout: local_3.maxLoadTimeMs,
        maxRetry: 0,
        retryDelay: 0,
        maxRetryDelay: 0,
        highWaterMark: local_8b19ec6e,
      };
      arg_2.stats = local.stats;
      local.load(local_2, local_4, {
        onSuccess: (arg, arg_2, arg_3, arg_4) => {
          this.resetLoader(arg, local);
          this.updateStatsFromPart(arg, arg_2);
          const local = {
            frag: arg,
            part: arg_2,
            payload: arg.data,
            networkDetails: arg_4,
          };
          arg_3(local);
          arg(local);
        },
        onError: (arg, arg_2, arg_3, arg_4) => {
          this.resetLoader(arg, local);
          arg_2(
            new clazz_cef96d9c({
              type: local_60b2d885.NETWORK_ERROR,
              details: local_61de2a22.FRAG_LOAD_ERROR,
              fatal: false,
              frag: arg,
              part: arg_2,
              response: {
                url: local_2.url,
                data: undefined,
                ...arg,
              },
              error: new Error(`HTTP Error ${arg.code} ${arg.text}`),
              networkDetails: arg_3,
              stats: arg_4,
            }),
          );
        },
        onAbort: (arg, arg_2, arg_3) => {
          arg.stats.aborted = arg_2.stats.aborted;
          this.resetLoader(arg, local);
          arg_2(
            new clazz_cef96d9c({
              type: local_60b2d885.NETWORK_ERROR,
              details: local_61de2a22.INTERNAL_ABORTED,
              fatal: false,
              frag: arg,
              part: arg_2,
              error: new Error("Aborted"),
              networkDetails: arg_3,
              stats: arg,
            }),
          );
        },
        onTimeout: (arg, arg_2, arg_3) => {
          this.resetLoader(arg, local);
          arg_2(
            new clazz_cef96d9c({
              type: local_60b2d885.NETWORK_ERROR,
              details: local_61de2a22.FRAG_LOAD_TIMEOUT,
              fatal: false,
              frag: arg,
              part: arg_2,
              error: new Error(`Timeout after ${local_4.timeout}ms`),
              networkDetails: arg_3,
              stats: arg,
            }),
          );
        },
      });
    });
  }
  updateStatsFromPart(arg, arg_2) {
    const local = arg.stats;
    const local_2 = arg_2.stats;
    const local_3 = local_2.total;
    local.loaded += local_2.loaded;
    if (local_3) {
      const local = Math.round(arg.duration / arg_2.duration);
      const local_2 = Math.min(Math.round(local.loaded / local_3), local);
      const local_3 = (local - local_2) * Math.round(local.loaded / local_2);
      local.total = local.loaded + local_3;
    } else {
      local.total = Math.max(local.loaded, local.total);
    }
    const local_4 = local.loading;
    const local_5 = local_2.loading;
    if (local_4.start) {
      local_4.first += local_5.first - local_5.start;
    } else {
      local_4.start = local_5.start;
      local_4.first = local_5.first;
    }
    local_4.end = local_5.end;
  }
  resetLoader(arg, arg_2) {
    arg.loader = null;
    arg.url = null;
    if (this.loader === arg_2) {
      self.clearTimeout(this.partLoadTimeout);
      this.loader = null;
    }
    arg_2.destroy();
  }
}
function fn_67e3f0a3(arg, arg_2 = null, arg_3) {
  const local = {
    type: local_b4eba26e.MEDIA_FRAGMENT,
    frag: arg,
    part: arg_2,
    responseType: "arraybuffer",
    url: (arg_2 || arg).url,
    headers: {},
    rangeStart: 0,
    rangeEnd: 0,
  };
  const local_2 = fn_b8b28fe1(arg, arg_2, arg_3);
  if (local_2.resetIV) {
    local.resetIV = true;
  }
  if (local_2.byteRange) {
    local.rangeStart = local_2.byteRange.start;
    local.rangeEnd = local_2.byteRange.end;
  }
  return local;
}
function fn_b8b28fe1(arg, arg_2 = null, arg_3) {
  const local = {};
  const local_2 = arg_2 || arg;
  const local_3 = local_2.byteRangeStartOffset;
  const local_4 = local_2.byteRangeEndOffset;
  let local_5;
  let local_6;
  if (local_2369c5e7(local_3) && local_2369c5e7(local_4)) {
    if (
      (arg.sn !== "initSegment" && !arg_3) ||
      ((local_6 =
        (local_5 = arg.decryptdata) == null ? undefined : local_5.method) !==
        "AES-128" &&
        local_6 !== "AES-256")
    ) {
      local.byteRange = {
        start: local_3,
        end: local_4,
      };
    } else {
      let local = 16 * Math.floor(local_3 / 16);
      const local_2 = 16 * Math.ceil(local_4 / 16);
      local.decryptRange = {
        start: local_3 - local,
        end: local_4 - local,
      };
      if (local >= 16) {
        local.resetIV = true;
        local -= 16;
      }
      local.byteRange = {
        start: local,
        end: local_2,
      };
    }
  }
  return local;
}
function fn_4132fd5f(arg, arg_2) {
  const local = new Error(`GAP ${arg.gap ? "tag" : "attribute"} found`);
  const local_2 = {
    type: local_60b2d885.MEDIA_ERROR,
    details: local_61de2a22.FRAG_GAP,
    fatal: false,
    frag: arg,
    error: local,
    networkDetails: null,
  };
  if (arg_2) {
    local_2.part = arg_2;
  }
  (arg_2 || arg).stats.aborted = true;
  return new clazz_cef96d9c(local_2);
}
class clazz_cef96d9c extends Error {
  constructor(arg) {
    super(arg.error.message);
    this.data = undefined;
    this.data = arg;
  }
}
class clazz_db073cbc extends clazz_2681b65c {
  constructor(arg, arg_2) {
    super(arg, arg_2);
    this._boundTick = undefined;
    this._tickTimer = null;
    this._tickInterval = null;
    this._tickCallCount = 0;
    this._boundTick = this.tick.bind(this);
  }
  destroy() {
    this.onHandlerDestroying();
    this.onHandlerDestroyed();
  }
  onHandlerDestroying() {
    this.clearNextTick();
    this.clearInterval();
  }
  onHandlerDestroyed() {}
  hasInterval() {
    return !!this._tickInterval;
  }
  hasNextTick() {
    return !!this._tickTimer;
  }
  setInterval(arg) {
    return (
      !this._tickInterval &&
      ((this._tickCallCount = 0),
      (this._tickInterval = self.setInterval(this._boundTick, arg)),
      true)
    );
  }
  clearInterval() {
    return (
      !!this._tickInterval &&
      (self.clearInterval(this._tickInterval),
      (this._tickInterval = null),
      true)
    );
  }
  clearNextTick() {
    return (
      !!this._tickTimer &&
      (self.clearTimeout(this._tickTimer), (this._tickTimer = null), true)
    );
  }
  tick() {
    this._tickCallCount++;
    if (this._tickCallCount === 1) {
      this.doTick();
      if (this._tickCallCount > 1) {
        this.tickImmediate();
      }
      this._tickCallCount = 0;
    } else {
      this.log(
        `possible exception thrown in task-loop (${this.constructor.name}.doTick)`,
      );
      this._tickCallCount = 0;
    }
  }
  tickImmediate() {
    this.clearNextTick();
    this._tickTimer = self.setTimeout(this._boundTick, 0);
  }
  doTick() {}
}
export class clazz_08ddb702 {
  constructor(
    arg,
    arg_2,
    arg_3,
    arg_4 = 0,
    arg_5 = -1,
    arg_6 = false,
    arg_7,
    arg_8,
    arg_9,
  ) {
    this.level = undefined;
    this.sn = undefined;
    this.part = undefined;
    this.id = undefined;
    this.size = undefined;
    this.partial = undefined;
    this.iframe = undefined;
    this.duration = undefined;
    this.decryptRange = undefined;
    this.transmuxing = {
      start: 0,
      executeStart: 0,
      executeEnd: 0,
      end: 0,
    };
    this.buffering = {
      audio: {
        start: 0,
        executeStart: 0,
        executeEnd: 0,
        end: 0,
      },
      video: {
        start: 0,
        executeStart: 0,
        executeEnd: 0,
        end: 0,
      },
      audiovideo: {
        start: 0,
        executeStart: 0,
        executeEnd: 0,
        end: 0,
      },
    };
    this.level = arg;
    this.sn = arg_2;
    this.id = arg_3;
    this.size = arg_4;
    this.part = arg_5;
    this.partial = arg_6;
    this.duration = arg_7 || 0;
    this.decryptRange = arg_9;
    this.iframe = arg_8 || false;
  }
}
const local_445b6a00 = {
  length: 0,
  start: () => 0,
  end: () => 0,
};
class clazz_dc3b02ac {
  static isBuffered(arg, arg_2) {
    if (arg) {
      const local = clazz_dc3b02ac.getBuffered(arg);
      for (let local = local.length; local--;) {
        if (arg_2 >= local.start(local) && arg_2 <= local.end(local)) {
          return true;
        }
      }
    }
    return false;
  }
  static bufferedRanges(arg) {
    if (arg) {
      const local = clazz_dc3b02ac.getBuffered(arg);
      return clazz_dc3b02ac.timeRangesToArray(local);
    }
    return [];
  }
  static timeRangesToArray(arg) {
    const local = [];
    for (let local = 0; local < arg.length; local++) {
      local.push({
        start: arg.start(local),
        end: arg.end(local),
      });
    }
    return local;
  }
  static bufferInfo(arg, arg_2, arg_3) {
    if (arg) {
      const local = clazz_dc3b02ac.bufferedRanges(arg);
      if (local.length) {
        return clazz_dc3b02ac.bufferedInfo(local, arg_2, arg_3);
      }
    }
    return {
      len: 0,
      start: arg_2,
      end: arg_2,
      bufferedIndex: -1,
    };
  }
  static bufferedInfo(arg, arg_2, arg_3) {
    arg_2 = Math.max(0, arg_2);
    if (arg.length > 1) {
      arg.sort((arg, arg_2) => arg.start - arg_2.start || arg_2.end - arg.end);
    }
    let local = -1;
    let local_2 = [];
    if (arg_3) {
      for (let local = 0; local < arg.length; local++) {
        if (arg_2 >= arg[local].start && arg_2 <= arg[local].end) {
          local = local;
        }
        const local = local_2.length;
        if (local) {
          const local = local_2[local - 1].end;
          if (arg[local].start - local < arg_3) {
            if (arg[local].end > local) {
              local_2[local - 1].end = arg[local].end;
            }
          } else {
            local_2.push(arg[local]);
          }
        } else {
          local_2.push(arg[local]);
        }
      }
    } else {
      local_2 = arg;
    }
    let local_3;
    let local_4 = 0;
    let local_5 = arg_2;
    let local_6 = arg_2;
    for (let local = 0; local < local_2.length; local++) {
      const local = local_2[local].start;
      const local_2 = local_2[local].end;
      if (-1 === local && arg_2 >= local && arg_2 <= local_2) {
        local = local;
      }
      if (arg_2 + arg_3 >= local && arg_2 < local_2) {
        local_5 = local;
        local_6 = local_2;
        local_4 = local_6 - arg_2;
      } else if (arg_2 + arg_3 < local) {
        local_3 = local;
        break;
      }
    }
    return {
      len: local_4,
      start: local_5 || 0,
      end: local_6 || 0,
      nextStart: local_3,
      buffered: arg,
      bufferedIndex: local,
    };
  }
  static getBuffered(arg) {
    try {
      return arg.buffered || local_445b6a00;
    } catch (error) {
      local_f090a36f.log("failed to get media.buffered", error);
      return local_445b6a00;
    }
  }
}
function fn_f393f98b(arg, arg_2) {
  for (let local = 0, local_2 = arg.length; local < local_2; local++) {
    let local;
    if (((local = arg[local]) == null ? undefined : local.cc) === arg_2) {
      return arg[local];
    }
  }
  return null;
}
function fn_653f9f63(arg, arg_2) {
  const local = arg.start + arg_2;
  arg.setStart(local);
}
function fn_5d79dd12(arg, arg_2) {
  const local = arg_2.fragments;
  for (let local = 0, local_2 = local.length; local < local_2; local++) {
    fn_653f9f63(local[local], arg);
  }
  if (arg_2.fragmentHint) {
    fn_653f9f63(arg_2.fragmentHint, arg);
  }
  arg_2.alignedSliding = true;
}
function fn_81f99fc0(arg, arg_2, arg_3) {
  arg &&
    (!(function (arg, arg_2, arg_3) {
      if (
        !(function (arg, arg_2) {
          return !!(
            arg &&
            arg_2.startCC < arg.endCC &&
            arg_2.endCC > arg.startCC
          );
        })(arg_2, arg)
      ) {
        return;
      }
      const local = Math.min(arg_2.endCC, arg.endCC);
      const local_2 = fn_f393f98b(arg_2.fragments, local);
      const local_3 = fn_f393f98b(arg.fragments, local);
      if (!local_2 || !local_3) {
        return;
      }
      const local_4 = local_2.start - local_3.start;
      arg_3.log(
        `Aligning playlists using dicontinuity sequence ${local} (diff: ${local_4})`,
      );
      fn_5d79dd12(local_4, arg);
    })(arg_2, arg, arg_3),
    arg_2.alignedSliding ||
      (function (arg, arg_2, arg_3) {
        if (!arg.hasProgramDateTime || !arg_2.hasProgramDateTime) {
          return;
        }
        const local = arg.fragments;
        const local_2 = arg_2.fragments;
        if (!local.length || !local_2.length) {
          return;
        }
        let local_3;
        let local_4;
        const local_5 = Math.min(arg_2.endCC, arg.endCC);
        if (arg_2.startCC < local_5 && arg.startCC < local_5) {
          local_3 = fn_f393f98b(local_2, local_5);
          local_4 = fn_f393f98b(local, local_5);
        }
        if (!(local_3 && local_4)) {
          local_3 =
            local_2[Math.floor(local_2.length / 2)] ||
            local_2.filter((arg) => !!arg)[0];
          local_4 =
            fn_f393f98b(local, local_3.cc) ||
            local[Math.floor(local.length / 2)];
        }
        const local_6 = local_3.programDateTime;
        const local_7 = local_4.programDateTime;
        if (!local_6 || !local_7) {
          return;
        }
        const local_8 = (local_7 - local_6) / 1000;
        if (Math.abs(local_8) > Math.max(60, arg.totalduration)) {
          return void arg_3.log(
            `Cannot align playlists using PDT without overlap (${Math.abs(local_8)} > ${arg.totalduration})`,
          );
        }
        const local_9 = local_8 - (local_4.start - local_3.start);
        arg_3.log(`Aligning playlists using PDT (diff: ${local_9})`);
        fn_5d79dd12(local_9, arg);
      })(arg_2, arg, arg_3),
    arg_2.alignedSliding ||
      arg_2.skippedSegments ||
      fn_24235596(arg, arg_2, false, arg_3));
}
function fn_6812a857(arg, arg_2, arg_3) {
  fn_658a9be7(arg, arg_2, arg_3);
  arg.addEventListener(arg_2, arg_3);
}
function fn_658a9be7(arg, arg_2, arg_3) {
  arg.removeEventListener(arg_2, arg_3);
}
function fn_de7a3754(arg) {
  let local = "";
  const local_2 = arg.length;
  for (let local = 0; local < local_2; local++) {
    local += `[${arg.start(local).toFixed(3)}-${arg.end(local).toFixed(3)}]`;
  }
  return local;
}
const local_8170f891 = {
  STOPPED: "STOPPED",
  IDLE: "IDLE",
  KEY_LOADING: "KEY_LOADING",
  FRAG_LOADING: "FRAG_LOADING",
  FRAG_LOADING_WAITING_RETRY: "FRAG_LOADING_WAITING_RETRY",
  PARSING: "PARSING",
  PARSED: "PARSED",
  ENDED: "ENDED",
  ERROR: "ERROR",
  WAITING_LEVEL: "WAITING_LEVEL",
};
export class clazz_e9034b49 extends clazz_db073cbc {
  constructor(arg, arg_2, arg_3, arg_4, arg_5) {
    super(arg_4, arg.logger);
    this.hls = undefined;
    this.fragPrevious = null;
    this.fragCurrent = null;
    this.fragPlaying = null;
    this.fragmentTracker = undefined;
    this.transmuxer = null;
    this._state = local_8170f891.STOPPED;
    this.playlistType = undefined;
    this.media = null;
    this.mediaBuffer = null;
    this.config = undefined;
    this.bitrateTest = false;
    this.lastCurrentTime = 0;
    this.nextLoadPosition = 0;
    this.startPosition = -1;
    this.startTimeOffset = null;
    this.retryDate = 0;
    this.levels = null;
    this.fragmentLoader = undefined;
    this.initFragmentLoader = undefined;
    this.keyLoader = undefined;
    this.levelLastLoaded = null;
    this.startFragRequested = false;
    this.decrypter = undefined;
    this.initPTS = [];
    this.buffering = true;
    this.loadingParts = false;
    this.loopSn = undefined;
    this.onMediaSeeking = () => {
      const {
        config: local,
        fragCurrent: local_2,
        media: local_3,
        mediaBuffer: local_4,
        state: local_5,
      } = this;
      const local_6 = local_3 ? local_3.currentTime : 0;
      const local_7 = clazz_dc3b02ac.bufferInfo(
        local_4 || local_3,
        local_6,
        local.maxBufferHole,
      );
      const local_8 = local_7.len;
      this.log(
        `Media seeking to ${local_6}, state: ${local_5}, ${local_8 ? "in" : "out of"} buffer`,
      );
      if (this.state === local_8170f891.ENDED) {
        this.resetLoadingState();
      } else if (local_2) {
        const local = local.maxFragLookUpTolerance;
        const local_2 = local_2.start - local;
        const local_3 = local_2.start + local_2.duration + local;
        if (!local_8 || local_3 < local_7.start || local_2 > local_7.end) {
          const local = local_6 < local_2;
          const local_2 = local_6 > local_3;
          (local || local_2) &&
            (!local_2.loader ||
            (!local_2 && this.isFragmentNearlyDownloaded(local_2))
              ? (this.fragPrevious = null)
              : (this.log(
                  `Cancelling fragment load for seek (sn: ${local_2.sn}) - ${local ? "backward" : "forward"} seek`,
                ),
                local_2.abortRequests(),
                this.resetLoadingState()));
        }
      }
      if (local_3) {
        this.fragmentTracker.removeFragmentsInRange(
          local_6,
          Infinity,
          this.playlistType,
          true,
        );
        if (local_6 > this.lastCurrentTime) {
          this.lastCurrentTime = local_6;
        }
        if (!this.loadingParts) {
          const local = Math.max(local_7.end, local_6);
          const local_2 = this.shouldLoadParts(this.getLevelDetails(), local);
          if (local_2) {
            this.log(
              `LL-Part loading ON after seeking to ${local_6} with buffer @${local}`,
            );
            this.loadingParts = local_2;
          }
        }
      }
      const local_9 = !clazz_dc3b02ac.isBuffered(local_3, local_6);
      if (!(this.hls.hasEnoughToStart && !local_9)) {
        this.log(
          `Setting ${local_9 ? "startPosition" : "nextLoadPosition"} to ${local_6} for seek without enough to start`,
        );
        this.nextLoadPosition = local_6;
        if (local_9) {
          this.startPosition = local_6;
        }
      }
      if (local_8 < 1 && this.state === local_8170f891.IDLE) {
        this.tickImmediate();
      }
    };
    this.onMediaEnded = () => {
      this.log("setting startPosition to 0 because media ended");
      this.startPosition = 0;
      this.lastCurrentTime = 0;
    };
    this.playlistType = arg_5;
    this.hls = arg;
    this.fragmentLoader = new clazz_dca7fb3f(arg.config);
    this.initFragmentLoader = new clazz_dca7fb3f(arg.config);
    this.keyLoader = arg_3;
    this.fragmentTracker = arg_2;
    this.config = arg.config;
    this.decrypter = new clazz_57659568(arg.config);
  }
  registerListeners() {
    const { hls: local } = this;
    local.on(local_c4934a06.MEDIA_ATTACHED, this.onMediaAttached, this);
    local.on(local_c4934a06.MEDIA_DETACHING, this.onMediaDetaching, this);
    local.on(local_c4934a06.MANIFEST_LOADING, this.onManifestLoading, this);
    local.on(local_c4934a06.MANIFEST_LOADED, this.onManifestLoaded, this);
    local.on(local_c4934a06.ERROR, this.onError, this);
  }
  unregisterListeners() {
    const { hls: local } = this;
    local.off(local_c4934a06.MEDIA_ATTACHED, this.onMediaAttached, this);
    local.off(local_c4934a06.MEDIA_DETACHING, this.onMediaDetaching, this);
    local.off(local_c4934a06.MANIFEST_LOADING, this.onManifestLoading, this);
    local.off(local_c4934a06.MANIFEST_LOADED, this.onManifestLoaded, this);
    local.off(local_c4934a06.ERROR, this.onError, this);
  }
  doTick() {
    this.onTickEnd();
  }
  onTickEnd() {}
  startLoad(arg) {}
  stopLoad() {
    if (this.state === local_8170f891.STOPPED) {
      return;
    }
    this.fragmentLoader.abort();
    this.initFragmentLoader.abort();
    this.keyLoader.abort(this.playlistType);
    const local = this.fragCurrent;
    if (local != null && local.loader) {
      local.abortRequests();
      this.fragmentTracker.removeFragment(local);
    }
    this.resetTransmuxer();
    this.fragCurrent = null;
    this.fragPrevious = null;
    this.clearInterval();
    this.clearNextTick();
    this.state = local_8170f891.STOPPED;
  }
  get startPositionValue() {
    const { nextLoadPosition: local, startPosition: local_2 } = this;
    if (-1 === local_2 && local) {
      const local = this.getLevelDetails();
      if (local != null && local.live) {
        return (
          (this.hls.liveSyncPosition || local.fragmentStart) +
          this.timelineOffset
        );
      }
      return local;
    }
    return local_2;
  }
  get bufferingEnabled() {
    return this.buffering;
  }
  get backtrackFragment() {}
  set backtrackFragment(arg) {}
  get couldBacktrack() {
    return false;
  }
  set couldBacktrack(arg) {}
  pauseBuffering() {
    this.buffering = false;
  }
  resumeBuffering() {
    this.buffering = true;
  }
  get inFlightFrag() {
    return {
      frag: this.fragCurrent,
      state: this.state,
    };
  }
  _streamEnded(arg, arg_2) {
    if (arg_2.live || !this.media) {
      return false;
    }
    const local = arg.end || 0;
    const local_2 = this.config.timelineOffset || 0;
    if (local <= local_2) {
      return false;
    }
    const local_3 = arg.buffered;
    if (this.config.maxBufferHole && local_3 && local_3.length > 1) {
      arg = clazz_dc3b02ac.bufferedInfo(local_3, arg.start, 0);
    }
    const local_4 = arg.nextStart;
    if (local_4 && local_4 > local_2 && local_4 < arg_2.edge) {
      return false;
    }
    if (this.media.currentTime < arg.start) {
      return false;
    }
    const local_5 = arg_2.partList;
    if (local_5 != null && local_5.length) {
      const local = local_5[local_5.length - 1];
      return clazz_dc3b02ac.isBuffered(
        this.media,
        local.start + local.duration / 2,
      );
    }
    const local_6 = arg_2.fragments[arg_2.fragments.length - 1];
    return this.fragmentTracker.isEndListAppended(local_6.type);
  }
  getLevelDetails() {
    if (this.levels && this.levelLastLoaded !== null) {
      return this.levelLastLoaded.details;
    }
  }
  get timelineOffset() {
    const local = this.config.timelineOffset;
    let local_2;
    if (local) {
      return (
        ((local_2 = this.getLevelDetails()) == null
          ? undefined
          : local_2.appliedTimelineOffset) || local
      );
    }
    return 0;
  }
  onMediaAttached(arg, arg_2) {
    const local = (this.media = this.mediaBuffer = arg_2.media);
    fn_6812a857(local, "seeking", this.onMediaSeeking);
    fn_6812a857(local, "ended", this.onMediaEnded);
    const local_2 = this.config;
    if (
      this.levels &&
      local_2.autoStartLoad &&
      this.state === local_8170f891.STOPPED
    ) {
      this.startLoad(local_2.startPosition);
    }
  }
  onMediaDetaching(arg, arg_2) {
    this.fragPlaying = null;
    const local = !!arg_2.transferMedia;
    const local_2 = this.media;
    if (local_2 !== null) {
      if (local_2.ended) {
        this.log("MSE detaching and video ended, reset startPosition");
        this.startPosition = this.lastCurrentTime = 0;
      }
      fn_658a9be7(local_2, "seeking", this.onMediaSeeking);
      fn_658a9be7(local_2, "ended", this.onMediaEnded);
      this.media = null;
      this.mediaBuffer = null;
      this.loopSn = undefined;
      if (local) {
        this.resetLoadingState();
        return void this.resetTransmuxer();
      }
      this.loadingParts = false;
      this.fragmentTracker.removeAllFragments();
      this.stopLoad();
    }
  }
  onManifestLoading() {
    this.initPTS = [];
    this.fragPlaying = null;
    this.levels = null;
    this.levelLastLoaded = null;
    this.fragCurrent = null;
    this.lastCurrentTime = 0;
    this.startPosition = -1;
    this.startFragRequested = false;
  }
  onError(arg, arg_2) {}
  onManifestLoaded(arg, arg_2) {
    this.startTimeOffset = arg_2.startTimeOffset;
  }
  onHandlerDestroying() {
    this.stopLoad();
    if (this.transmuxer) {
      this.transmuxer.destroy();
      this.transmuxer = null;
    }
    super.onHandlerDestroying();
    this.hls = null;
    this.onMediaSeeking = null;
    this.onMediaEnded = null;
  }
  onHandlerDestroyed() {
    this.state = local_8170f891.STOPPED;
    if (this.fragmentLoader) {
      this.fragmentLoader.destroy();
    }
    if (this.initFragmentLoader) {
      this.initFragmentLoader.destroy();
    }
    if (this.keyLoader) {
      this.keyLoader.destroy();
    }
    if (this.decrypter) {
      this.decrypter.destroy();
    }
    this.hls = null;
    this.decrypter = null;
    this.keyLoader = null;
    this.fragmentLoader = null;
    this.initFragmentLoader = null;
    this.fragmentTracker = null;
    super.onHandlerDestroyed();
  }
  loadFragment(arg, arg_2, arg_3) {
    this.startFragRequested = true;
    this._loadFragForPlayback(arg, arg_2, arg_3);
  }
  _loadFragForPlayback(arg, arg_2, arg_3) {
    this._doFragLoad(arg, arg_2, arg_3, (arg) => {
      const local = arg.frag;
      if (this.fragContextChanged(local)) {
        this.warn(
          `${local.type} sn: ${local.sn}${arg.part ? ` part: ${arg.part.index}` : ""} of ${this.fragInfo(local, false, arg.part)} was dropped during download.`,
        );
        return void this.fragmentTracker.removeFragment(local);
      }
      const local_2 = ++local.stats.chunkCount;
      this.log(
        `load progress ${local.type} sn: ${local.sn}${arg.part ? ` part: ${arg.part.index}` : ""} of ${this.fragInfo(local, false, arg.part)} chunk: ${local_2}`,
      );
      this._handleFragmentLoadProgress(arg);
    })
      .then((arg) => {
        if (!arg) {
          return;
        }
        const local = this.state;
        const local_2 = arg.frag;
        if (this.fragContextChanged(local_2)) {
          if (
            local === local_8170f891.FRAG_LOADING ||
            (!this.fragCurrent && local === local_8170f891.PARSING)
          ) {
            this.fragmentTracker.removeFragment(local_2);
            this.state = local_8170f891.IDLE;
          }
        } else {
          if ("payload" in arg) {
            this.log(
              `Loaded ${local_2.type} sn: ${local_2.sn} of ${this.playlistLabel()} ${local_2.level} (bytes ${local_2.stats.loaded})`,
            );
            this.hls.trigger(local_c4934a06.FRAG_LOADED, arg);
          }
          this._handleFragmentLoadComplete(arg);
        }
      })
      .catch((arg) => {
        if (
          this.state !== local_8170f891.STOPPED &&
          this.state !== local_8170f891.ERROR
        ) {
          this.log(
            `Frag error ${arg.type} sn:${arg.sn} cc:${arg.cc}: ${(arg == null ? undefined : arg.message) || arg}`,
          );
          this.resetFragmentLoading(arg);
        }
      });
  }
  clearTrackerIfNeeded(arg) {
    let local;
    const { fragmentTracker: local_2 } = this;
    if (local_2.getState(arg) === local_35f6f456) {
      const local = arg.type;
      const local_2 = this.getFwdBufferInfo(this.mediaBuffer, local);
      const local_3 = Math.max(
        arg.duration,
        local_2 ? local_2.len : this.config.maxBufferLength,
      );
      const local_4 = this.backtrackFragment;
      if (
        (local_4 ? arg.sn - local_4.sn : 0) === 1 ||
        this.reduceMaxBufferLength(local_3, arg.duration)
      ) {
        local_2.removeFragment(arg);
      }
    } else {
      if (
        ((local = this.mediaBuffer) == null
          ? undefined
          : local.buffered.length) === 0
      ) {
        local_2.removeAllFragments();
      } else if (local_2.hasParts(arg.type)) {
        local_2.detectPartialFragments({
          frag: arg,
          part: null,
          stats: arg.stats,
          id: arg.type,
        });
        if (local_2.getState(arg) === local_8383df62) {
          local_2.removeFragment(arg);
        }
      }
    }
  }
  checkLiveUpdate(arg) {
    if (arg.updated && !arg.live) {
      const local = this.fragmentTracker;
      const local_2 = arg.fragments[arg.fragments.length - 1];
      if (local_2.endList && !local.isEndListAppended(this.playlistType)) {
        const local = local.getPartialFragment(local_2.end);
        if (local) {
          local.removeFragment(local);
          local.fragBuffered(local_2, true);
        }
      }
      local.detectPartialFragments({
        frag: local_2,
        part: null,
        stats: local_2.stats,
        id: local_2.type,
      });
    }
    if (!arg.fragments[0]) {
      arg.deltaUpdateFailed = true;
    }
  }
  waitForLive(arg) {
    const local = arg.details;
    return (
      (local == null ? undefined : local.live) &&
      local.type !== "EVENT" &&
      (this.levelLastLoaded !== arg || local.expired)
    );
  }
  flushMainBuffer(arg, arg_2, arg_3 = null) {
    if (!(arg - arg_2)) {
      return;
    }
    const local = {
      startOffset: arg,
      endOffset: arg_2,
      type: arg_3,
    };
    this.hls.trigger(local_c4934a06.BUFFER_FLUSHING, local);
  }
  _loadInitSegment(arg) {
    const { hls: local } = this;
    this.initFragmentLoader.abort();
    local.trigger(local_c4934a06.FRAG_LOADING, {
      frag: arg,
      targetBufferTime: 0,
    });
    return this.initFragmentLoader
      .load(arg)
      .then((arg) => {
        var local;
        const local_2 = arg.frag;
        if (
          !this.levels ||
          !fn_a33612a8(
            local_2,
            (local = this.fragCurrent) == null ? undefined : local.initSegment,
          )
        ) {
          throw new clazz_cef96d9c({
            type: local_60b2d885.NETWORK_ERROR,
            details: local_61de2a22.INTERNAL_ABORTED,
            error: new Error("init load aborted"),
            fatal: false,
            frag: local_2,
            networkDetails: null,
          });
        }
        return arg;
      })
      .then((arg) => {
        const { frag: local, payload: local_2 } = arg;
        const local_3 = local.decryptdata;
        if (
          local_2 &&
          local_2.byteLength > 0 &&
          local_3 != null &&
          local_3.key &&
          local_3.iv &&
          fn_4a8b0e8d(local_3.method)
        ) {
          const local = self.performance.now();
          const { decryptRange: local_2 } = fn_b8b28fe1(
            local,
            null,
            this.iframesOnly,
          );
          return this.decrypter
            .decrypt(
              new Uint8Array(local_2),
              local_3.key.buffer,
              local_3.iv.buffer,
              fn_15e4ac11(local_3.method),
              local_2,
            )
            .catch((arg) => {
              local.trigger(local_c4934a06.ERROR, {
                type: local_60b2d885.MEDIA_ERROR,
                details: local_61de2a22.FRAG_DECRYPT_ERROR,
                fatal: false,
                error: arg,
                reason: arg.message,
                frag: local,
              });
              this.fragmentLoader.abort();
              throw arg;
            })
            .then((arg) => {
              const local = self.performance.now();
              local.trigger(local_c4934a06.FRAG_DECRYPTED, {
                frag: local,
                part: null,
                payload: arg,
                stats: {
                  tstart: local,
                  tdecrypt: local,
                },
              });
              arg.payload = arg;
              return this.completeInitSegmentLoad(arg);
            });
        }
        return this.completeInitSegmentLoad(arg);
      });
  }
  completeInitSegmentLoad(arg) {
    const local = arg.frag.stats;
    arg.frag.data = new Uint8Array(arg.payload);
    local.parsing.start = local.buffering.start = self.performance.now();
    local.parsing.end = local.buffering.end = self.performance.now();
  }
  loadInitSegmentIfNeeded(arg) {
    const { initSegment: local } = arg;
    if (!this.bitrateTest && fn_359b9722(arg) && local && !local.data) {
      let local;
      return (
        !local.encrypted || ((local = local.decryptdata) != null && local.key)
          ? this._loadInitSegment(local)
          : this.keyLoader.load(local).then(() => this._loadInitSegment(local))
      ).catch((arg) => {
        if (
          this.state === local_8170f891.STOPPED ||
          this.state === local_8170f891.ERROR
        ) {
          throw arg;
        }
        if ("data" in arg) {
          arg.data.frag = arg;
          this.fragmentLoader.abort();
          this.handleFragLoadError(arg);
        }
        this.resetFragmentLoading(arg);
        throw arg;
      });
    }
  }
  unhandledEncryptionError(arg, arg_2) {
    let local;
    let local_2;
    const local_3 = arg.tracks;
    if (
      local_3 &&
      !arg_2.encrypted &&
      (((local = local_3.audio) != null && local.encrypted) ||
        ((local_2 = local_3.video) != null && local_2.encrypted)) &&
      (!this.config.emeEnabled || !this.keyLoader.emeController)
    ) {
      const local = this.media;
      const local_2 = new Error("EME not supported (light build)");
      this.warn(local_2.message);
      if (!local || local.mediaKeys) {
        return false;
      }
      return (
        this.hls.trigger(local_c4934a06.ERROR, {
          type: local_60b2d885.KEY_SYSTEM_ERROR,
          details: local_61de2a22.KEY_SYSTEM_NO_KEYS,
          fatal: true,
          error: local_2,
          frag: arg_2,
        }),
        this.resetTransmuxer(),
        true
      );
    }
    return false;
  }
  fragContextChanged(arg) {
    const { fragCurrent: local } = this;
    return !arg || !fn_a33612a8(arg, local);
  }
  fragBufferedComplete(arg, arg_2) {
    const local = this.mediaBuffer ? this.mediaBuffer : this.media;
    this.log(
      `Buffered ${arg.type} sn: ${arg.sn}${arg_2 ? ` part: ${arg_2.index}` : ""} of ${this.fragInfo(arg, false, arg_2)} > buffer:${local ? fn_de7a3754(clazz_dc3b02ac.getBuffered(local)) : "(detached)"})`,
    );
    if (fn_359b9722(arg)) {
      let local;
      if (arg.type !== local_979dabf5.SUBTITLE) {
        const local = arg.elementaryStreams;
        if (!Object.keys(local).some((arg) => !!local[arg])) {
          return void (this.state = local_8170f891.IDLE);
        }
      }
      const local_2 =
        (local = this.levels) == null ? undefined : local[arg.level];
      if (
        local_2 != null &&
        local_2.fragmentError &&
        (arg_2 || this.fragmentTracker.getState(arg) !== local_8383df62)
      ) {
        this.log(
          `Resetting level fragment error count of ${local_2.fragmentError} on frag buffered`,
        );
        local_2.fragmentError = 0;
        arg.stats.retry = 0;
      }
    }
    this.state = local_8170f891.IDLE;
  }
  _handleFragmentLoadComplete(arg) {
    const { transmuxer: local } = this;
    if (!local) {
      return;
    }
    const local_2 = arg.frag;
    const { part: local_3, partsLoaded: local_4 } = arg;
    const local_5 =
      !local_4 || local_4.length === 0 || local_4.some((arg) => !arg);
    const { decryptRange: local_6 } = fn_b8b28fe1(local_2, local_3);
    const local_7 = new clazz_08ddb702(
      local_2.level,
      local_2.sn,
      local_2.stats.chunkCount + 1,
      0,
      local_3 ? local_3.index : -1,
      !local_5,
      local_2.duration,
      this.iframesOnly,
      local_6,
    );
    this.log(
      `load complete ${local_2.type} sn: ${local_2.sn}${local_3 ? ` part: ${local_3.index}` : ""} of ${this.fragInfo(local_2, false, local_3)}`,
    );
    local.flush(local_7);
  }
  _handleFragmentLoadProgress(arg) {}
  loadKeyFor(arg, arg_2, arg_3) {
    let local;
    let local_2 = null;
    if (!arg.encrypted || ((local = arg.decryptdata) != null && local.key)) {
      if (!arg.encrypted) {
        local_2 = this.keyLoader.loadClear(
          arg,
          arg_2.encryptedFragments,
          this.startFragRequested,
        );
        if (local_2) {
          this.log(
            `[eme] blocking frag sn: ${arg.sn} load until media-keys acquired`,
          );
        }
      }
    } else {
      this.log(
        `Loading key for ${arg.sn} of [${arg_2.startSN}-${arg_2.endSN}], ${this.playlistLabel()} ${arg.level}`,
      );
      this.state = local_8170f891.KEY_LOADING;
      local_2 = this.keyLoader.load(arg, arg_3).then((arg) => {
        if (!this.fragContextChanged(arg.frag)) {
          this.hls.trigger(local_c4934a06.KEY_LOADED, arg);
          if (this.state === local_8170f891.KEY_LOADING) {
            this.state = local_8170f891.IDLE;
          }
          return arg;
        }
      });
      this.hls.trigger(local_c4934a06.KEY_LOADING, {
        frag: arg,
      });
    }
    return local_2;
  }
  _doFragLoad(arg, arg_2, arg_3 = null, arg_4) {
    this.fragCurrent = arg;
    const local = arg_2.details;
    if (!this.levels || !local) {
      throw new Error(
        `frag load aborted, missing level${local ? "" : " detail"}s`,
      );
    }
    const local_2 = this.fragPrevious;
    if (!fn_e785c5c0(arg, local_2)) {
      const local = this.shouldLoadParts(arg_2.details, arg.end);
      if (local !== this.loadingParts) {
        this.log(
          `LL-Part loading ${local ? "ON" : "OFF"} loading sn ${local_2 == null ? undefined : local_2.sn}->${arg.sn}`,
        );
        this.loadingParts = local;
      }
    }
    arg_3 = Math.max(arg.start, arg_3 || 0);
    if (this.loadingParts) {
      const local = local.partList;
      if (local && arg_4) {
        if (arg_3 > local.fragmentEnd && local.fragmentHint) {
          arg = local.fragmentHint;
        }
        const local = this.getNextPart(local, arg, arg_3);
        if (local > -1) {
          const local = local[local];
          if (
            !fn_e785c5c0((arg = this.fragCurrent = local.fragment), local_2) &&
            !this.shouldLoadParts(arg_2.details, arg.end)
          ) {
            this.log(
              `LL-Part loading OFF @${this.playhead} next part: ${this.fragInfo(arg, false, local)}`,
            );
            this.loadingParts = false;
            return Promise.resolve(null);
          }
          if (!this.filterReplacedPrimary(local, arg_2.details)) {
            return Promise.resolve(null);
          }
          const local_2 = this.loadKeyFor(arg, local);
          if (this.fragContextChanged(arg)) {
            return Promise.resolve(null);
          }
          let local_3;
          this.log(
            `Loading ${arg.type} sn: ${arg.sn} part: ${local.index} (${local}/${local.length - 1}) of ${this.fragInfo(arg, false, local)} cc: ${arg.cc} [${local.startSN}-${local.endSN}], target: ${arg_3}${local.byteRange.length ? ` range:${local.byteRange.join("-")}` : ""}`,
          );
          this.nextLoadPosition = local.start + local.duration;
          this.state = local_8170f891.FRAG_LOADING;
          const local_4 = this.loadInitSegmentIfNeeded(arg);
          if (local_2 || local_4) {
            const local = !!local_2;
            local_3 = Promise.all([local_2, local_4])
              .then(([arg]) => {
                if (!local || (arg && !this.fragContextChanged(arg.frag))) {
                  return this.doFragPartsLoad(arg, local, arg_2, arg_4);
                }
                return null;
              })
              .catch((arg) => this.handleFragLoadError(arg));
          } else {
            local_3 = this.doFragPartsLoad(arg, local, arg_2, arg_4).catch(
              (arg) => this.handleFragLoadError(arg),
            );
          }
          this.hls.trigger(local_c4934a06.FRAG_LOADING, {
            frag: arg,
            part: local,
            targetBufferTime: arg_3,
          });
          if (this.fragCurrent === null) {
            return Promise.reject(
              new Error(
                "frag load aborted, context changed in FRAG_LOADING parts",
              ),
            );
          }
          return local_3;
        }
        if (!arg.url || this.loadedEndOfParts(local, arg_3)) {
          return Promise.resolve(null);
        }
      }
    }
    let local_3;
    if (this.loadingParts) {
      this.log(
        `LL-Part loading OFF after next part miss @${arg_3} Check buffer at sn: ${arg.sn} loaded parts: ${(local_3 = local.partList) == null ? undefined : local_3.filter((arg) => arg.loaded).map((arg) => `[${arg.start}-${arg.end}]`)}`,
      );
      this.loadingParts = false;
    } else if (!arg.url) {
      return Promise.resolve(null);
    }
    if (!this.filterReplacedPrimary(arg, arg_2.details)) {
      return Promise.resolve(null);
    }
    const local_4 = this.loadInitSegmentIfNeeded(arg);
    const local_5 = this.loadKeyFor(arg, local, local_4);
    let local_6;
    if (this.fragContextChanged(arg)) {
      this.log(
        `Context changed in KEY_LOADING sn: ${arg.sn} ${arg.relurl} > ${(local_6 = this.fragCurrent) == null ? undefined : local_6.relurl}`,
      );
      if (!(local_4 == null)) {
        local_4.catch(() => null);
      }
      if (!(local_5 == null)) {
        local_5.catch(() => null);
      }
      return Promise.resolve(null);
    }
    this.log(
      `Loading ${arg.type} sn: ${arg.sn} of ${this.fragInfo(arg, false)} cc: ${arg.cc} ${`[${local.startSN}-${local.endSN}]`}, target: ${arg_3}${arg.byteRange.length ? ` range:${arg.byteRange.join("-")}` : ""}`,
    );
    if (local_2369c5e7(arg.sn) && !this.bitrateTest) {
      this.nextLoadPosition = arg.start + arg.duration;
    }
    this.state = local_8170f891.FRAG_LOADING;
    const local_7 =
      this.config.progressive && arg.type !== local_979dabf5.SUBTITLE;
    let local_8;
    local_8 =
      local_7 && local_5
        ? local_5
            .then((arg) => {
              if (!arg || this.fragContextChanged(arg.frag)) {
                return null;
              }
              return this.fragmentLoader.load(
                arg,
                this.iframesOnly,
                arg_4,
                local_4,
              );
            })
            .catch((arg) => this.handleFragLoadError(arg))
        : Promise.all([
            this.fragmentLoader.load(
              arg,
              this.iframesOnly,
              local_7 ? arg_4 : undefined,
              local_7 ? local_4 : undefined,
            ),
            local_5,
            local_4,
          ])
            .then(([arg]) => {
              if (!local_7 && arg_4) {
                arg_4(arg);
              }
              return arg;
            })
            .catch((arg) => this.handleFragLoadError(arg));
    this.hls.trigger(local_c4934a06.FRAG_LOADING, {
      frag: arg,
      targetBufferTime: arg_3,
    });
    if (this.fragCurrent === null) {
      return Promise.reject(
        new Error("frag load aborted, context changed in FRAG_LOADING"),
      );
    }
    return Promise.all([local_8, local_4]).then(([arg]) => arg);
  }
  doFragPartsLoad(arg, arg_2, arg_3, arg_4) {
    return new Promise((arg, arg_2) => {
      var local;
      const local_2 = [];
      const local_3 =
        (local = arg_3.details) == null ? undefined : local.partList;
      const local_4 = (arg) => {
        this.fragmentLoader
          .loadPart(arg, arg, arg_4)
          .then((arg) => {
            local_2[arg.index] = arg;
            const local = arg.part;
            this.hls.trigger(local_c4934a06.FRAG_LOADED, arg);
            const local_2 =
              fn_8d202547(arg_3.details, arg.sn, arg.index + 1) ||
              fn_1dbe05e7(local_3, arg.sn, arg.index + 1);
            if (!local_2) {
              return arg({
                frag: arg,
                part: local,
                partsLoaded: local_2,
              });
            }
            local_4(local_2);
          })
          .catch(arg_2);
      };
      local_4(arg_2);
    });
  }
  handleFragLoadError(arg) {
    if ("data" in arg) {
      const local = arg.data;
      if (local.frag && local.details === local_61de2a22.INTERNAL_ABORTED) {
        this.handleFragLoadAborted(local.frag, local.part);
      } else if (
        local.frag &&
        local.type === local_60b2d885.KEY_SYSTEM_ERROR &&
        !local.fatal
      ) {
        local.frag.abortRequests();
        this.resetStartWhenNotLoaded();
        this.resetFragmentLoading(local.frag);
      }
      this.hls.trigger(local_c4934a06.ERROR, local);
    } else {
      this.hls.trigger(local_c4934a06.ERROR, {
        type: local_60b2d885.OTHER_ERROR,
        details: local_61de2a22.INTERNAL_EXCEPTION,
        err: arg,
        error: arg,
        fatal: true,
      });
    }
    return null;
  }
  _handleTransmuxerFlush(arg) {
    const local = this.getCurrentContext(arg);
    if (!local || this.state !== local_8170f891.PARSING) {
      return void (
        this.fragCurrent ||
        this.state === local_8170f891.STOPPED ||
        this.state === local_8170f891.ERROR ||
        (this.state = local_8170f891.IDLE)
      );
    }
    const { frag: local_2, part: local_3, level: local_4 } = local;
    const local_5 = self.performance.now();
    local_2.stats.parsing.end = local_5;
    if (local_3) {
      local_3.stats.parsing.end = local_5;
    }
    const local_6 = this.getLevelDetails();
    const local_7 =
      (local_6 && local_2.sn > local_6.endSN) ||
      this.shouldLoadParts(local_6, local_2.end);
    if (local_7 !== this.loadingParts) {
      this.log(
        `LL-Part loading ${local_7 ? "ON" : "OFF"} after parsing segment ending @${local_2.end}`,
      );
      this.loadingParts = local_7;
    }
    this.updateLevelTiming(local_2, local_3, local_4, arg);
  }
  shouldLoadParts(arg, arg_2) {
    if (this.config.lowLatencyMode) {
      if (!arg) {
        return this.loadingParts;
      }
      if (arg.partList && !this.iframesOnly) {
        let local;
        const local_2 = arg.partList[0];
        if (
          arg_2 >=
          local_2.end +
            (((local = arg.fragmentHint) == null
              ? undefined
              : local.duration) || 0)
        ) {
          if (this.playhead > local_2.start - local_2.fragment.duration) {
            return true;
          }
        }
      }
    }
    return false;
  }
  getCurrentContext(arg) {
    const { levels: local, fragCurrent: local_2 } = this;
    const { level: local_3, sn: local_4, part: local_5 } = arg;
    if (local == null || !local[local_3]) {
      this.warn(
        `Levels object was unset while buffering fragment ${local_4} of ${this.playlistLabel()} ${local_3}. The current chunk will not be buffered.`,
      );
      return null;
    }
    const local_6 = local[local_3];
    const local_7 = local_6.details;
    const local_8 =
      local_5 > -1 ? fn_8d202547(local_7, local_4, local_5) : null;
    const local_9 = local_8
      ? local_8.fragment
      : fn_3a86b3e2(local_7, local_4, local_2);
    if (local_9) {
      return (
        local_2 && local_2 !== local_9 && (local_9.stats = local_2.stats),
        {
          frag: local_9,
          part: local_8,
          level: local_6,
        }
      );
    }
    return null;
  }
  bufferFragmentData(arg, arg_2, arg_3, arg_4, arg_5) {
    if (this.state !== local_8170f891.PARSING) {
      return;
    }
    if (fn_359b9722(arg_2) && !this.fragContextChanged(arg_2)) {
      this.fragPrevious = arg_2;
    }
    const { data1: local, data2: local_2 } = arg;
    let local_3 = local;
    if (local_2) {
      local_3 = fn_71efc4d4(local, local_2);
    }
    if (!local_3.length) {
      return;
    }
    const local_4 = this.initPTS[arg_2.cc];
    const local_5 = local_4 ? -local_4.baseTime / local_4.timescale : undefined;
    const local_6 = {
      type: arg.type,
      frag: arg_2,
      part: arg_3,
      chunkMeta: arg_4,
      offset: local_5,
      parent: arg_2.type,
      data: local_3,
    };
    this.hls.trigger(local_c4934a06.BUFFER_APPENDING, local_6);
    if (arg.dropped && arg.independent && !arg_3) {
      if (arg_5) {
        return;
      }
      this.flushBufferGap(arg_2);
    }
  }
  flushBufferGap(arg) {
    const local = this.media;
    if (!local) {
      return;
    }
    if (!clazz_dc3b02ac.isBuffered(local, local.currentTime)) {
      return void this.flushMainBuffer(0, arg.start);
    }
    const local_2 = local.currentTime;
    const local_3 = clazz_dc3b02ac.bufferInfo(local, local_2, 0);
    const local_4 = arg.duration;
    const local_5 = Math.min(
      2 * this.config.maxFragLookUpTolerance,
      0.25 * local_4,
    );
    const local_6 = Math.max(
      Math.min(arg.start - local_5, local_3.end - local_5),
      local_2 + local_5,
    );
    if (arg.start - local_6 > local_5) {
      this.flushMainBuffer(local_6, arg.start);
    }
  }
  getFwdBufferInfo(arg, arg_2) {
    let local;
    const local_2 = this.playhead;
    const local_3 =
      this.lastCurrentTime > local_2 ||
      ((local = this.media) != null && local.paused)
        ? 0
        : this.config.maxBufferHole;
    return this.getFwdBufferInfoAtPos(arg, local_2, arg_2, local_3);
  }
  getFwdBufferInfoAtPos(arg, arg_2, arg_3, arg_4) {
    const local = clazz_dc3b02ac.bufferInfo(arg, arg_2, arg_4);
    if (local.len === 0 && local.nextStart !== undefined) {
      const local = this.fragmentTracker.getBufferedFrag(arg_2, arg_3);
      if (local && (local.nextStart <= local.end || local.gap)) {
        const local = Math.max(
          Math.min(local.nextStart, local.end) - arg_2,
          arg_4,
        );
        return clazz_dc3b02ac.bufferInfo(arg, arg_2, local);
      }
    }
    return local;
  }
  getMaxBufferLength(arg) {
    const { config: local } = this;
    let local_2;
    local_2 = arg
      ? Math.max((8 * local.maxBufferSize) / arg, local.maxBufferLength)
      : local.maxBufferLength;
    return Math.min(local_2, local.maxMaxBufferLength);
  }
  exceedsMaxBuffer(arg, arg_2, arg_3) {
    const local = arg.nextStart;
    if (local && arg_3.start > local) {
      const local = arg.buffered;
      if (local) {
        let local = arg.len;
        const local_2 = arg.bufferedIndex;
        for (let local = local.length - 1; local > local_2; local--) {
          if (local[local].start < arg_3.start) {
            local += local[local].end - local[local].start;
          }
        }
        return local >= arg_2;
      }
    }
    return false;
  }
  reduceMaxBufferLength(arg, arg_2) {
    const local = this.config;
    const local_2 = Math.max(
      Math.min(arg - arg_2, local.maxBufferLength),
      arg_2 / 2,
    );
    const local_3 = Math.max(
      arg - 3 * arg_2,
      local.maxMaxBufferLength / 2,
      local_2,
    );
    return (
      local_3 >= local_2 &&
      ((local.maxMaxBufferLength = local_3),
      this.warn(`Reduce max buffer length to ${local_3}s`),
      true)
    );
  }
  getAppendedFrag(arg) {
    const local = this.fragmentTracker
      ? this.fragmentTracker.getAppendedFrag(arg, this.playlistType)
      : null;
    if (local && "fragment" in local) {
      return local.fragment;
    }
    return local;
  }
  getNextFragment(arg, arg_2) {
    const local = arg_2.fragments;
    const local_2 = local.length;
    if (!local_2) {
      return null;
    }
    const { config: local_3 } = this;
    const local_4 = arg_2.fragmentStart;
    const local_5 = local_3.lowLatencyMode && !!arg_2.partList;
    let local_6 = null;
    if (arg_2.live) {
      const local = local_3.initialLiveManifestSize;
      if (local_2 < local) {
        this.warn(
          `Not enough fragments to start playback (have: ${local_2}, need: ${local})`,
        );
        return null;
      }
      if (!(this.startFragRequested || !local_5 || this.loadingParts)) {
        this.log("LL-Part loading ON for initial live fragment");
        this.loadingParts = true;
      }
      if (
        (!arg_2.PTSKnown &&
          !this.startFragRequested &&
          -1 === this.startPosition) ||
        arg < local_4
      ) {
        let local;
        local_6 = this.getInitialLiveFragment(arg_2);
        const local_2 = this.config.startPosition;
        const local_3 = this.hls.startPosition;
        const local_4 = this.hls.liveSyncPosition;
        const local_5 =
          ((local = local_6) == null ? undefined : local.start) || 0;
        let local_6;
        let local_7;
        if (-1 !== local_3 && local_3 >= local_4) {
          local_6 = local_3;
          local_7 = local_3 === local_2 ? "config" : "next load start";
        } else if (local_4) {
          local_6 = local_4;
          local_7 = "live edge";
        } else {
          local_6 = arg;
          local_7 = "buffer pos";
        }
        if (local_6 < local_5) {
          local_6 = local_5;
          local_7 = "live frag start";
        }
        if (local_6 < local_4) {
          local_6 = local_4;
          local_7 = "playlist start";
        }
        if (this.startPosition != local_6 || this.nextLoadPosition != local_6) {
          const local =
            arg_2.live && !this.filterReplacedPrimary(local_6, arg_2)
              ? -1
              : local_6;
          this.log(
            `Setting startPosition to ${local} next load ${local_6} ${-1 === local_3 ? "" : `(from ${local_2}) `}based on ${local_7}. live edge: ${local_4} live frag start: ${local_5} playlist start: ${local_4} buffer pos: ${arg}`,
          );
          this.startPosition = local;
          this.nextLoadPosition = local_6;
        }
      }
    } else {
      if (arg <= local_4) {
        local_6 = local[0];
      }
    }
    if (!local_6) {
      const local = this.loadingParts ? arg_2.partEnd : arg_2.fragmentEnd;
      local_6 = this.getFragmentAtPosition(arg, local, arg_2);
    }
    let local_7 = this.filterReplacedPrimary(local_6, arg_2);
    let local_8;
    let local_9;
    if (!local_7 && local_6) {
      local_8 = arg_2;
      local_9 = local_6.sn;
      local_7 =
        this.loadingParts && local_9 === local_8.endSN && local_8.fragmentHint
          ? local_8.fragmentHint
          : local_8.fragments[1 + local_9 - local_8.startSN] || null;
      if (local_7) {
        this.nextLoadPosition = local_7.start;
      }
    }
    return local_7;
  }
  isLoopLoading(arg, arg_2) {
    if (this.nextLoadPosition <= arg_2) {
      return false;
    }
    const local = this.fragmentTracker.getState(arg);
    if (local === local_24136921) {
      return true;
    }
    if (local === local_8383df62) {
      if (arg.gap) {
        return true;
      }
      if (arg.stats.retry > 1) {
        return true;
      }
    }
    return false;
  }
  getNextFragmentLoopLoading(arg, arg_2, arg_3, arg_4, arg_5) {
    let local = null;
    if (
      arg.gap &&
      ((local = this.getNextFragment(this.nextLoadPosition, arg_2)),
      local && !local.gap && arg_3.nextStart)
    ) {
      const local = this.getFwdBufferInfoAtPos(
        this.mediaBuffer ? this.mediaBuffer : this.media,
        arg_3.nextStart,
        arg_4,
        0,
      );
      if (local !== null && arg_3.len + local.len >= arg_5) {
        const local = local.sn;
        if (this.loopSn !== local) {
          this.log(
            `buffer full after gaps in "${arg_4}" playlist starting at sn: ${local}`,
          );
          this.loopSn = local;
        }
        return null;
      }
    }
    this.loopSn = undefined;
    return local;
  }
  get primaryPrefetch() {
    this.config;
    return false;
  }
  filterReplacedPrimary(arg, arg_2) {
    if (arg) {
      return (this.config, arg);
    }
    return arg;
  }
  getNextPart(arg, arg_2, arg_3) {
    let local = -1;
    let local_2 = false;
    let local_3 = true;
    for (let local = 0, local_2 = arg.length; local < local_2; local++) {
      const local = arg[local];
      local_3 = local_3 && !local.independent;
      if (local > -1 && arg_3 < local.start) {
        break;
      }
      const local_2 = local.loaded || local.gap;
      if (local_2) {
        local = -1;
      } else if (
        local_2 ||
        ((local.independent || local_3) && local.fragment === arg_2)
      ) {
        local = local;
      }
      local_2 = local_2 && !local.gap;
    }
    const local_4 = arg[local];
    if (local_4 && local_4.fragment !== arg_2) {
      this.log(
        `Need buffer at ${arg_3} but next unloaded part starts at ${local_4.start} (sn: ${arg_2.sn} -> ${local_4.fragment.sn})`,
      );
    }
    return local;
  }
  loadedEndOfParts(arg, arg_2) {
    let local;
    for (let local = arg.length; local--;) {
      local = arg[local];
      if (!local.loaded) {
        return false;
      }
      if (arg_2 > local.start) {
        return true;
      }
    }
    return false;
  }
  getInitialLiveFragment(arg) {
    const local = arg.fragments;
    const local_2 = this.fragPrevious;
    let local_3 = null;
    if (local_2) {
      if (arg.hasProgramDateTime) {
        local_3 = (function (arg, arg_2, arg_3) {
          if (
            arg_2 === null ||
            !Array.isArray(arg) ||
            !arg.length ||
            !local_2369c5e7(arg_2)
          ) {
            return null;
          }
          if (arg_2 < (arg[0].programDateTime || 0)) {
            return null;
          }
          if (arg_2 >= (arg[arg.length - 1].endProgramDateTime || 0)) {
            return null;
          }
          for (let local = 0; local < arg.length; ++local) {
            const local = arg[local];
            if (fn_e255c686(arg_2, arg_3, local)) {
              return local;
            }
          }
          return null;
        })(
          local,
          local_2.endProgramDateTime,
          this.config.maxFragLookUpTolerance,
        );
        if (local_3) {
          this.log(
            `Live playlist, switching playlist, load frag with same PDT: ${local_2.programDateTime}`,
          );
        }
      }
      if (!local_3) {
        const local = local_2.sn + 1;
        if (local >= arg.startSN && local <= arg.endSN) {
          const local = local[local - arg.startSN];
          if (local_2.cc === local.cc) {
            local_3 = local;
            this.log(
              `Live playlist, switching playlist, load frag with next SN: ${local_3.sn}`,
            );
          }
        }
        if (!local_3) {
          local_3 = (function (arg, arg_2, arg_3) {
            if (arg && arg.startCC <= arg_2 && arg.endCC >= arg_2) {
              let local = arg.fragments;
              const { fragmentHint: local_2 } = arg;
              let local_3;
              if (local_2) {
                local = local.concat(local_2);
              }
              local_dbe67ce7(local, (arg) => {
                if (arg.cc < arg_2) {
                  return 1;
                }
                if (arg.cc > arg_2) {
                  return -1;
                }
                return (
                  (local_3 = arg),
                  arg.end <= arg_3 ? 1 : arg.start > arg_3 ? -1 : 0
                );
              });
              return local_3 || null;
            }
            return null;
          })(arg, local_2.cc, local_2.end);
          if (local_3) {
            this.log(
              `Live playlist, switching playlist, load frag with same CC: ${local_3.sn}`,
            );
          }
        }
      }
    } else {
      const local = this.hls.liveSyncPosition;
      if (local !== null) {
        local_3 = this.getFragmentAtPosition(
          local,
          this.bitrateTest ? arg.fragmentEnd : arg.edge,
          arg,
        );
      }
    }
    return local_3;
  }
  getFragmentAtPosition(arg, arg_2, arg_3) {
    const { config: local } = this;
    let { fragPrevious: local_2 } = this;
    let { fragments: local_3, endSN: local_4 } = arg_3;
    const { fragmentHint: local_5 } = arg_3;
    const { maxFragLookUpTolerance: local_6 } = local;
    const local_7 = arg_3.partList;
    const local_8 = !!(
      this.loadingParts &&
      local_7 != null &&
      local_7.length &&
      local_5
    );
    let local_9;
    if (
      local_8 &&
      !this.bitrateTest &&
      local_7[local_7.length - 1].fragment.sn === local_5.sn
    ) {
      local_3 = local_3.concat(local_5);
      local_4 = local_5.sn;
    }
    if (local_2 && this.fragmentTracker.getState(local_2) === local_df652731) {
      local_2 = null;
    }
    if (arg < arg_2) {
      let local;
      local_9 = fn_42482687(
        local_2,
        local_3,
        arg,
        arg < this.lastCurrentTime ||
          arg > arg_2 - local_6 ||
          ((local = this.media) != null && local.paused) ||
          !this.startFragRequested
          ? 0
          : local_6,
      );
    } else {
      local_9 = local_3[local_3.length - 1];
    }
    if (local_9) {
      const local = local_9.sn - arg_3.startSN;
      const local_2 = this.fragmentTracker.getState(local_9);
      if (
        local_2 === local_24136921 ||
        (local_2 === local_8383df62 && local_9.gap)
      ) {
        local_2 = local_9;
      }
      if (
        fn_e785c5c0(local_9, local_2) &&
        (!local_8 || local_7[0].fragment.sn > local_9.sn || !arg_3.live)
      ) {
        const local = local_3[local + 1];
        local_9 =
          local_9.sn < local_4 &&
          this.fragmentTracker.getState(local) !== local_24136921
            ? local
            : null;
      }
    }
    return local_9;
  }
  alignPlaylists(arg, arg_2, arg_3) {
    const local = arg.fragments.length;
    if (!local) {
      this.warn("No fragments in live playlist");
      return 0;
    }
    const local_2 = arg.fragmentStart;
    const local_3 = !arg_2;
    const local_4 = arg.alignedSliding && local_2369c5e7(local_2);
    if (local_3 || (!local_4 && !local_2)) {
      fn_81f99fc0(arg_3, arg, this);
      const local = arg.fragmentStart;
      this.log(
        `Live playlist sliding: ${local} start-sn: ${arg_2 ? arg_2.startSN : "na"}->${arg.startSN} fragments: ${local}`,
      );
      return local;
    }
    return local_2;
  }
  waitForCdnTuneIn(arg) {
    return (
      arg.live &&
      arg.canBlockReload &&
      arg.partTarget &&
      arg.tuneInGoal > Math.max(arg.partHoldBack, 3 * arg.partTarget)
    );
  }
  setStartPosition(arg, arg_2) {
    let local = this.startPosition;
    if (local < arg_2) {
      local = -1;
    }
    const local_2 = this.timelineOffset;
    if (-1 === local) {
      const local = this.startTimeOffset !== null;
      const local_2 = local ? this.startTimeOffset : arg.startTimeOffset;
      if (local_2 !== null && local_2369c5e7(local_2)) {
        local = arg_2 + local_2;
        if (local_2 < 0) {
          local += arg.edge;
        }
        local = Math.min(Math.max(arg_2, local), arg_2 + arg.totalduration);
        this.log(
          `Setting startPosition to ${local} for start time offset ${local_2} found in ${local ? "multivariant" : "media"} playlist`,
        );
        this.startPosition = local;
      } else if (arg.live) {
        const local = this.hls.liveSyncPosition;
        local = local || arg_2;
        this.log(
          `Setting startPosition to -1 to start at ${local ? "live edge" : "playlist start"} ${local}`,
        );
        this.startPosition = -1;
      } else {
        this.log("setting startPosition to 0 by default");
        this.startPosition = 0;
        local = 0;
      }
      this.lastCurrentTime = local + local_2;
    }
    this.nextLoadPosition = local + local_2;
  }
  getLoadPosition() {
    let local;
    const { media: local_2 } = this;
    let local_3 = 0;
    if (
      (local = this.hls) != null &&
      local.hasEnoughToStart &&
      local_2 &&
      !this.iframesOnly
    ) {
      local_3 = local_2.currentTime;
    } else if (this.nextLoadPosition >= 0) {
      local_3 = this.nextLoadPosition;
    }
    return local_3;
  }
  get playhead() {
    let local;
    if ((local = this.hls) != null && local.hasEnoughToStart) {
      let local;
      const local_2 =
        (local = this.media) == null ? undefined : local.currentTime;
      if (local_2369c5e7(local_2)) {
        return local_2;
      }
      return this.lastCurrentTime;
    }
    return this.getLoadPosition();
  }
  get iframesOnly() {
    let local;
    if (this.playlistType !== local_979dabf5.MAIN) {
      return false;
    }
    const local_2 = this.getLevelDetails();
    if (local_2) {
      return local_2.iframesOnly;
    }
    if ((local = this.levelLastLoaded) == null) {
      return undefined;
    }
    return local.iframes;
  }
  handleFragLoadAborted(arg, arg_2) {
    if (
      this.transmuxer &&
      arg.type === this.playlistType &&
      fn_359b9722(arg) &&
      arg.stats.aborted
    ) {
      this.log(
        `Fragment ${arg.sn}${arg_2 ? ` part ${arg_2.index}` : ""} of ${this.playlistLabel()} ${arg.level} was aborted`,
      );
      this.resetFragmentLoading(arg);
    }
  }
  resetFragmentLoading(arg) {
    if (!(
      this.fragCurrent &&
      (this.fragContextChanged(arg) ||
        this.state === local_8170f891.FRAG_LOADING_WAITING_RETRY)
    )) {
      this.state = local_8170f891.IDLE;
    }
  }
  onFragmentOrKeyLoadError(arg, arg_2) {
    if (arg_2.chunkMeta && !arg_2.frag) {
      const local = this.getCurrentContext(arg_2.chunkMeta);
      if (local) {
        arg_2.frag = local.frag;
      }
    }
    const { frag: local, part: local_2 } = arg_2;
    if (!local || !this.levels || local.type !== arg) {
      return;
    }
    let local_3;
    if (this.fragContextChanged(local)) {
      return void this.warn(
        `Frag load error must match current frag to retry ${local.relurl} > ${(local_3 = this.fragCurrent) == null ? undefined : local_3.relurl}`,
      );
    }
    const local_4 = arg_2.details === local_61de2a22.FRAG_GAP;
    if (local_4) {
      this.fragmentTracker.addAsGap(local);
    }
    const local_5 = arg_2.errorAction;
    if (!local_5) {
      return void (this.state = local_8170f891.ERROR);
    }
    const {
      action: local_6,
      flags: local_7,
      retryCount: local_8 = 0,
      retryConfig: local_9,
    } = local_5;
    const local_10 = !!local_9;
    const local_11 = local_10 && local_6 === local_58bcf8ef.RetryRequest;
    const local_12 =
      local_10 &&
      !local_5.resolved &&
      local_7 & local_58bcf8ef_2.MoveAllAlternatesMatchingHost;
    const local_13 = this.hls.latestLevelDetails;
    const local_14 = local_13 == null ? undefined : local_13.live;
    if (
      !local_11 &&
      local_12 &&
      fn_359b9722(local) &&
      local_14 &&
      local.sn < local_13.endSN &&
      !fn_b3d0d17c(arg_2)
    ) {
      this.resetFragmentErrors(arg);
      if (local_2) {
        local_2.gap = true;
      } else {
        this.treatAsGap(local);
      }
      local_5.resolved = true;
    } else if ((local_11 || local_12) && local_8 < local_9.maxNumRetry) {
      let local;
      const local_2 = fn_307a8769(
        (local = arg_2.response) == null ? undefined : local.code,
      );
      const local_3 = fn_4638aa0c(local_9, local_8);
      this.resetStartWhenNotLoaded();
      this.retryDate = self.performance.now() + local_3;
      this.state = local_8170f891.FRAG_LOADING_WAITING_RETRY;
      local_5.resolved = true;
      if (local_2) {
        this.log("Waiting for connection (offline)");
        this.retryDate = Infinity;
        return void (arg_2.reason = "offline");
      }
      this.warn(
        `Fragment ${local.sn} of ${arg} ${local.level} errored with ${arg_2.details}, retrying loading ${local_8 + 1}/${local_9.maxNumRetry} in ${local_3}ms`,
      );
    } else if (local_9) {
      this.resetFragmentErrors(arg);
      if (!(local_8 < local_9.maxNumRetry)) {
        return void this.warn(
          `${arg_2.details} reached or exceeded max retry (${local_8})`,
        );
      }
      if (!(local_4 || local_6 === local_58bcf8ef.RemoveAlternatePermanently)) {
        local_5.resolved = true;
      }
    } else {
      this.state =
        local_6 === local_58bcf8ef.SendAlternateToPenaltyBox
          ? local_8170f891.WAITING_LEVEL
          : local_8170f891.ERROR;
    }
    this.tickImmediate();
  }
  checkRetryDate() {
    const local = self.performance.now();
    const local_2 = this.retryDate;
    const local_3 = local_2 === Infinity;
    if (!local_2 || local >= local_2 || (local_3 && !fn_307a8769(0))) {
      if (local_3) {
        this.log("Connection restored (online)");
      }
      this.resetStartWhenNotLoaded();
      this.state = local_8170f891.IDLE;
    }
  }
  reduceLengthAndFlushBuffer(arg) {
    if (
      this.state === local_8170f891.PARSING ||
      this.state === local_8170f891.PARSED
    ) {
      const local = arg.frag;
      const local_2 = arg.parent;
      const local_3 = this.getFwdBufferInfo(this.mediaBuffer, local_2);
      const local_4 = local_3 && local_3.len > 0.5;
      if (local_4) {
        this.reduceMaxBufferLength(
          local_3.len,
          (local == null ? undefined : local.duration) || 10,
        );
      }
      const local_5 = !local_4;
      if (local_5) {
        this.warn(
          `Buffer full error while media.currentTime (${this.playhead}) is not buffered, flush ${local_2} buffer`,
        );
      } else if (
        local_3.nextStart &&
        local &&
        local_3.nextStart > local.start
      ) {
        this.flushMainBuffer(
          local_3.nextStart,
          Number.POSITIVE_INFINITY,
          local_2 === local_979dabf5.AUDIO ? local_2 : undefined,
        );
      }
      if (local) {
        this.fragmentTracker.removeFragment(local);
        this.nextLoadPosition = local.start;
      }
      this.resetLoadingState();
      return local_5;
    }
    return false;
  }
  resetFragmentErrors(arg) {
    if (arg === local_979dabf5.AUDIO) {
      this.fragCurrent = null;
    }
    if (!this.hls.hasEnoughToStart) {
      this.startFragRequested = false;
    }
    if (this.state !== local_8170f891.STOPPED) {
      this.state = local_8170f891.IDLE;
    }
  }
  afterBufferFlushed(arg, arg_2) {
    if (!arg) {
      return;
    }
    const local = clazz_dc3b02ac.getBuffered(arg);
    this.fragmentTracker.detectEvictedFragments(
      arg_2,
      local,
      this.playlistType,
    );
    if (this.state === local_8170f891.ENDED) {
      this.resetLoadingState();
    }
  }
  resetLoadingState() {
    this.log("Reset loading state");
    this.fragCurrent = null;
    this.fragPrevious = null;
    if (this.state !== local_8170f891.STOPPED) {
      this.state = local_8170f891.IDLE;
    }
  }
  resetStartWhenNotLoaded() {
    if (!this.hls.hasEnoughToStart) {
      this.startFragRequested = false;
      const local = this.getLevelDetails();
      if (local != null && local.live) {
        this.log("resetting startPosition for live start");
        this.startPosition = -1;
        this.setStartPosition(local, local.fragmentStart);
        this.resetLoadingState();
      } else {
        this.nextLoadPosition = this.startPosition;
      }
    }
  }
  resetWhenMissingContext(arg) {
    this.log(
      `Loading context changed while buffering sn ${arg.sn} of ${this.playlistLabel()} ${-1 === arg.level ? "<removed>" : arg.level}. This chunk will not be buffered.`,
    );
    this.removeUnbufferedFrags();
    this.resetStartWhenNotLoaded();
    this.resetLoadingState();
  }
  removeUnbufferedFrags(arg = 0) {
    this.fragmentTracker.removeFragmentsInRange(
      arg,
      Infinity,
      this.playlistType,
      false,
      true,
    );
  }
  updateLevelTiming(arg, arg_2, arg_3, arg_4) {
    const local = arg_3.details;
    if (!local) {
      return void this.warn("level.details undefined");
    }
    this.log(
      `update level timing ${arg.type} sn: ${arg.sn}${arg_2 ? ` part: ${arg_2.index}` : ""} of ${this.fragInfo(arg, false, arg_2)}`,
    );
    if (
      !Object.keys(arg.elementaryStreams).reduce((arg, arg_2) => {
        const local = arg.elementaryStreams[arg_2];
        if (local) {
          const local = local.endPTS - local.startPTS;
          if (local <= 0) {
            this.warn(
              `Could not parse fragment ${arg.sn} ${arg_2} duration reliably (${local})`,
            );
            return arg || false;
          }
          const local_2 = arg_4.partial
            ? 0
            : fn_eea03a09(
                local,
                arg,
                local.startPTS,
                local.endPTS,
                local.startDTS,
                local.endDTS,
                this.iframesOnly,
                this,
              );
          this.hls.trigger(local_c4934a06.LEVEL_PTS_UPDATED, {
            details: local,
            level: arg_3,
            drift: local_2,
            type: arg_2,
            frag: arg,
            start: local.startPTS,
            end: local.endPTS,
          });
          return true;
        }
        return arg;
      }, false)
    ) {
      let local;
      let local_2;
      let local_3;
      let local_4;
      const local_5 =
        ((local = this.transmuxer) == null ? undefined : local.error) === null;
      const local_6 =
        ((local_2 = this.transmuxer) == null ? undefined : local_2.error) !=
        null;
      const local_7 =
        ((local_3 =
          (local_4 = this.levels) == null ? undefined : local_4.length) != null
          ? local_3
          : 0) > 1;
      if (
        arg_3.fragmentError === 0 ||
        (local_5 && (arg_3.fragmentError < 2 || arg.endList)) ||
        (local_6 && local_7)
      ) {
        this.treatAsGap(arg, arg_3);
      }
      if (local_5) {
        const local = new Error(
          `Found no media in ${this.playlistLabel()} ${arg.level} ${arg_2 ? `part: ${arg_2.index} of ` : ""}sn: ${arg.sn} at playlist time: ${arg.start}. Resetting transmuxer to fallback to playlist timing`,
        );
        this.warn(local.message);
        this.hls.trigger(local_c4934a06.ERROR, {
          type: local_60b2d885.MEDIA_ERROR,
          details: local_61de2a22.FRAG_PARSING_ERROR,
          fatal: false,
          error: local,
          frag: arg,
          reason: `Found no media in msn ${arg.sn} of ${this.playlistLabel()} "${arg_3.url}"`,
        });
        if (!this.hls) {
          return;
        }
        this.resetTransmuxer();
      }
    }
    this.state = local_8170f891.PARSED;
    this.log(
      `Parsed ${arg.type} sn: ${arg.sn}${arg_2 ? ` part: ${arg_2.index}` : ""} of ${this.fragInfo(arg, false, arg_2)}`,
    );
    this.hls.trigger(local_c4934a06.FRAG_PARSED, {
      frag: arg,
      part: arg_2,
      chunkMeta: arg_4,
    });
  }
  playlistLabel() {
    return `${this.playlistType} playlist`;
  }
  fragInfo(arg, arg_2 = true, arg_3) {
    let local;
    let local_2;
    return `${this.playlistLabel()} ${arg.level} (${arg_3 ? "part" : "frag"}:[${(local = arg_2 && !arg_3 ? arg.startPTS : (arg_3 || arg).start) != null ? local : NaN}-${(local_2 = arg_2 && !arg_3 ? arg.endPTS : (arg_3 || arg).end) != null ? local_2 : NaN}]${arg_3 && arg.type === "main" ? `INDEPENDENT=${arg_3.independent ? "YES" : "NO"}` : ""})`;
  }
  treatAsGap(arg, arg_2) {
    arg_2 && arg_2.fragmentError++;
    this.fragmentTracker.addAsGap(arg);
  }
  resetTransmuxer() {
    let local;
    if (!((local = this.transmuxer) == null)) {
      local.reset();
    }
  }
  isFragmentNearlyDownloaded(arg) {
    let local;
    const local_2 = (local = arg.loader) == null ? undefined : local.stats;
    if (!local_2) {
      return false;
    }
    const local_3 = local_2.loading.first > 0;
    const local_4 =
      (local_2.total - local_2.loaded) /
      (this.hls.bandwidthEstimate || this.hls.config.abrEwmaDefaultEstimate);
    return local_3 && local_4 <= 0.15;
  }
  recoverWorkerError(arg) {
    if (arg.event === "demuxerWorker") {
      this.fragmentTracker.removeAllFragments();
      if (this.transmuxer) {
        this.transmuxer.destroy();
        this.transmuxer = null;
      }
      this.resetStartWhenNotLoaded();
      this.resetLoadingState();
    }
  }
  set state(arg) {
    const local = this._state;
    if (local !== arg) {
      this._state = arg;
      this.log(`${local}->${arg}`);
    }
  }
  get state() {
    return this._state;
  }
  calculateOptimalSwitchPoint(arg, arg_2) {
    let local = 0;
    const {
      hls: local_2,
      media: local_3,
      config: local_4,
      levels: local_5,
      playlistType: local_6,
    } = this;
    const local_7 = this.getLevelDetails();
    if (local_3 && !local_3.paused && local_5) {
      let local;
      const local_2 =
        local_6 === local_979dabf5.AUDIO
          ? local_924673d6.estimatedAudioBitrate(arg.audioCodec, 128000)
          : arg.maxBitrate;
      const local_3 = 1 + local_2.ttfbEstimate / 1000;
      const local_4 = local_2.bandwidthEstimate * local_4.abrBandWidthUpFactor;
      local =
        local_3 +
        (local_2 *
          ((local_7 &&
            (this.loadingParts
              ? local_7.partTarget
              : local_7.averagetargetduration)) ||
            ((local = this.fragCurrent) == null ? undefined : local.duration) ||
            6)) /
          local_4;
      if (!arg.details) {
        local += local_3;
      }
    }
    const local_8 = this.playhead;
    return {
      fetchdelay: local,
      okToFlushForwardBuffer:
        !(local_7 != null && local_7.live) || arg_2.end - local_8 > 1.5 * local,
    };
  }
  scheduleTrackSwitch(arg, arg_2, arg_3) {
    const { media: local, playlistType: local_2 } = this;
    if (!local || !arg) {
      return;
    }
    const local_3 = arg_3 ? this.getBufferedFrag(this.playhead + arg_2) : null;
    if (local_3) {
      const local = this.followingBufferedFrag(local_3);
      if (local) {
        let local;
        this.abortCurrentFrag();
        const local_2 = local.maxStartPTS ? local.maxStartPTS : local.start;
        const local_3 = local.duration;
        const local_4 = Math.max(
          local_3.end,
          local_2 +
            Math.min(
              Math.max(
                local_3 - this.config.maxFragLookUpTolerance,
                local_3 * (this.couldBacktrack ? 0.5 : 0.125),
              ),
              local_3 * (this.couldBacktrack ? 0.75 : 0.25),
            ),
        );
        if (
          (((local = this.getLevelDetails()) == null
            ? undefined
            : local.fragmentStart) || 0) > local_4
        ) {
          return;
        }
        const local_5 = local_2 === local_979dabf5.MAIN ? null : "audio";
        this.flushMainBuffer(local_4, Number.POSITIVE_INFINITY, local_5);
        this.cleanupBackBuffer();
      }
    }
  }
  cleanupBackBuffer() {
    const { media: local, playlistType: local_2 } = this;
    if (!local) {
      return;
    }
    const local_3 = this.getAppendedFrag(this.playhead);
    if (local_3 && local_3.start > 1) {
      const local = local_2 === local_979dabf5.AUDIO;
      this.flushMainBuffer(
        0,
        local_3.start - (local ? 0 : 1),
        local ? "audio" : null,
      );
    }
  }
  getBufferedFrag(arg) {
    return this.fragmentTracker.getBufferedFrag(arg, this.playlistType);
  }
  followingBufferedFrag(arg) {
    if (arg) {
      return this.getBufferedFrag(arg.end + 0.5);
    }
    return null;
  }
  abortCurrentFrag() {
    const local = this.fragCurrent;
    this.fragCurrent = null;
    if (local) {
      local.abortRequests();
      this.fragmentTracker.removeFragment(local);
    }
    switch (this.state) {
      case local_8170f891.KEY_LOADING:
      case local_8170f891.FRAG_LOADING:
      case local_8170f891.FRAG_LOADING_WAITING_RETRY:
      case local_8170f891.PARSING:
      case local_8170f891.PARSED:
        this.state = local_8170f891.IDLE;
    }
    this.nextLoadPosition = this.playhead;
  }
  checkFragPlaying() {
    const local = this.media;
    let local_2 = null;
    if (local && local.readyState > 1 && local.seeking === false) {
      const local = local.currentTime;
      if (clazz_dc3b02ac.isBuffered(local, local)) {
        local_2 = this.getAppendedFrag(local);
      } else if (clazz_dc3b02ac.isBuffered(local, local + 0.1)) {
        local_2 = this.getAppendedFrag(local + 0.1);
      }
      if (
        local_2 &&
        ((this.backtrackFragment = undefined),
        !fn_e785c5c0(local_2, this.fragPlaying))
      ) {
        this.fragPlaying = local_2;
        return true;
      }
    }
    return false;
  }
  getBufferOutput() {
    return null;
  }
  nextLevelSwitch() {
    const {
      levels: local,
      media: local_2,
      hls: local_3,
      config: local_4,
      playlistType: local_5,
    } = this;
    if (local_2 != null && local_2.readyState && local && local_3 && local_4) {
      const local = this.getBufferOutput();
      const local_2 = this.getFwdBufferInfo(local, local_5);
      if (!local_2) {
        return;
      }
      const local_3 =
        local[
          local_5 === local_979dabf5.AUDIO
            ? local_3.nextAudioTrack
            : local_3.nextLoadLevel
        ];
      const { fetchdelay: local_4, okToFlushForwardBuffer: local_5 } =
        this.calculateOptimalSwitchPoint(local_3, local_2);
      this.scheduleTrackSwitch(local_2, local_4, local_5);
    }
    this.tickImmediate();
  }
}
class clazz_f3ed6f8b {
  constructor(arg) {
    this.tracks = undefined;
    this.queues = {
      video: [],
      audio: [],
      audiovideo: [],
    };
    this.tracks = arg;
  }
  destroy() {
    this.tracks = null;
    this.queues = null;
  }
  append(arg, arg_2, arg_3) {
    if (this.queues === null || this.tracks === null) {
      return;
    }
    const local = this.queues[arg_2];
    local.push(arg);
    if (!(local.length !== 1 || arg_3)) {
      this.executeNext(arg_2);
    }
  }
  appendBlocker(arg) {
    return new Promise((arg) => {
      const local = {
        label: "async-blocker",
        execute: arg,
        onStart: () => {},
        onComplete: () => {},
        onError: () => {},
      };
      this.append(local, arg);
    });
  }
  prependBlocker(arg) {
    return new Promise((arg) => {
      if (this.queues) {
        const local = {
          label: "async-blocker-prepend",
          execute: arg,
          onStart: () => {},
          onComplete: () => {},
          onError: () => {},
        };
        this.queues[arg].unshift(local);
      }
    });
  }
  removeBlockers() {
    if (this.queues !== null) {
      [this.queues.video, this.queues.audio, this.queues.audiovideo].forEach(
        (arg) => {
          var local;
          const local_2 = (local = arg[0]) == null ? undefined : local.label;
          if (
            local_2 === "async-blocker" ||
            local_2 === "async-blocker-prepend"
          ) {
            arg[0].execute();
            arg.splice(0, 1);
          } else if (local_2 === "block-audio") {
            arg.splice(0, 1);
          }
        },
      );
    }
  }
  insertNext(arg, arg_2) {
    if (this.queues !== null) {
      this.queues[arg_2].splice(1, 0, ...arg);
    }
  }
  unblockAudio() {
    let local;
    if (
      this.queues !== null &&
      ((local = this.current("audio")) == null ? undefined : local.label) ===
        "block-audio"
    ) {
      this.shiftAndExecuteNext("audio");
    }
  }
  audioBlocking() {
    return (
      this.queues !== null &&
      this.queues.audio.some((arg) => arg.label === "block-audio")
    );
  }
  executeNext(arg) {
    if (this.queues === null || this.tracks === null) {
      return;
    }
    const local = this.queues[arg];
    if (local.length) {
      const local = local[0];
      try {
        local.execute();
      } catch (error) {
        let local;
        local.onError(error);
        if (this.queues === null || this.tracks === null) {
          return;
        }
        const local_2 =
          (local = this.tracks[arg]) == null ? undefined : local.buffer;
        if (!(local_2 != null && local_2.updating)) {
          this.shiftAndExecuteNext(arg);
        }
      }
    }
  }
  shiftAndExecuteNext(arg) {
    if (this.queues !== null) {
      this.queues[arg].shift();
      this.executeNext(arg);
    }
  }
  current(arg) {
    let local;
    return ((local = this.queues) == null ? undefined : local[arg][0]) || null;
  }
  toString() {
    const { queues: local, tracks: local_2 } = this;
    if (local === null || local_2 === null) {
      return "<destroyed>";
    }
    return `\n${this.list("video")}\n${this.list("audio")}\n${this.list("audiovideo")}}`;
  }
  list(arg) {
    let local;
    let local_2;
    if (
      ((local = this.queues) != null && local[arg]) ||
      ((local_2 = this.tracks) != null && local_2[arg])
    ) {
      return `${arg}: (${this.listSbInfo(arg)}) ${this.listOps(arg)}`;
    }
    return "";
  }
  listSbInfo(arg) {
    let local;
    const local_2 = (local = this.tracks) == null ? undefined : local[arg];
    const local_3 = local_2 == null ? undefined : local_2.buffer;
    if (local_3) {
      return `SourceBuffer${local_3.updating ? " updating" : ""}${local_2.ended ? " ended" : ""}${local_2.ending ? " ending" : ""}`;
    }
    return "none";
  }
  listOps(arg) {
    let local;
    return (
      ((local = this.queues) == null
        ? undefined
        : local[arg].map((arg) => arg.label).join(", ")) || ""
    );
  }
}
const local_c9d308d8 = /(avc[1234]|hvc1|hev1|dvh[1e]|vp09|av01)(?:\.[^.,]+)+/;
const local_cb219976 = "HlsJsTrackRemovedError";
class clazz_0573e838 extends Error {
  constructor(arg) {
    super(arg);
    this.name = local_cb219976;
  }
}
export class clazz_b0005d59 extends clazz_2681b65c {
  constructor(arg, arg_2) {
    var local;
    super("buffer-controller", arg.logger);
    this.hls = undefined;
    this.fragmentTracker = undefined;
    this.fragmentAppendProgress = Object.create(null);
    this.appendsWithoutProgress = Object.create(null);
    this.details = null;
    this._objectUrl = null;
    this.operationQueue = null;
    this.bufferCodecEventsTotal = 0;
    this.media = null;
    this.mediaSource = null;
    this.lastMpegAudioChunk = null;
    this.lastVideoAppendEnd = 0;
    this.appendSource = undefined;
    this.transferData = undefined;
    this.overrides = undefined;
    this.appendErrors = {
      audio: 0,
      video: 0,
      audiovideo: 0,
    };
    this.appendError = undefined;
    this._quotaEvictionPending = {};
    this.tracks = {};
    this.sourceBuffers = [
      [null, null],
      [null, null],
    ];
    this._onEndStreaming = (arg) => {
      var local;
      if (
        this.hls &&
        ((local = this.mediaSource) == null ? undefined : local.readyState) ===
          "open"
      ) {
        this.hls.pauseBuffering();
      }
    };
    this._onStartStreaming = (arg) => {
      if (this.hls) {
        this.hls.resumeBuffering();
      }
    };
    this._onMediaSourceOpen = (arg) => {
      const { media: local, mediaSource: local_2 } = this;
      if (arg) {
        this.log("Media source opened");
      }
      if (local && local_2) {
        fn_658a9be7(local_2, "sourceopen", this._onMediaSourceOpen);
        fn_658a9be7(local, "emptied", this._onMediaEmptied);
        this.updateDuration();
        this.hls.trigger(local_c4934a06.MEDIA_ATTACHED, {
          media: local,
          mediaSource: local_2,
        });
        if (this.mediaSource !== null) {
          this.checkPendingTracks();
        }
      }
    };
    this._onMediaSourceClose = () => {
      this.log("Media source closed");
      if (this.media) {
        const local = this.media.error;
        const { appendError: local_2, appendErrors: local_3 } = this;
        let local_4 = false;
        if (!local_2 && local) {
          local_4 =
            Math.max(++local_3.audio, ++local_3.video, ++local_3.audiovideo) >=
            this.hls.config.appendErrorMaxRetry;
        }
        const local_5 = new Error(
          `MediaSource closed while media attached${fn_93277b2c(local_4, local)}`,
        );
        this.warn(local_5);
        this.hls.trigger(local_c4934a06.ERROR, {
          fatal: local_4,
          ...local_2,
          type: local_60b2d885.MEDIA_ERROR,
          details: local_61de2a22.MEDIA_SOURCE_REQUIRES_RESET,
          error: local_5,
        });
      }
    };
    this._onMediaSourceEnded = () => {
      this.log("Media source ended");
    };
    this._onMediaEmptied = () => {
      const { mediaSrc: local, _objectUrl: local_2 } = this;
      if (local !== local_2) {
        this.error(
          `Media element src was set while attaching MediaSource (${local_2} > ${local})`,
        );
      }
    };
    this._onMediaError = () => {
      const { media: local } = this;
      var local_2;
      var local_3;
      if (local) {
        this.log(
          `Media error (code: ${(local_2 = local.error) == null ? undefined : local_2.code}): ${(local_3 = local.error) == null ? undefined : local_3.message}`,
        );
      }
    };
    this.hls = arg;
    this.fragmentTracker = arg_2;
    this.appendSource =
      ((local = fn_dcb99836(arg.config.preferManagedMediaSource)),
      typeof self !== "undefined" && local === self.ManagedMediaSource);
    this.initTracks();
    this.registerListeners();
  }
  hasSourceTypes() {
    return Object.keys(this.tracks).length > 0;
  }
  destroy() {
    this.unregisterListeners();
    this.details = null;
    this.lastMpegAudioChunk = null;
    this.transferData = undefined;
    this.overrides = undefined;
    if (this.operationQueue) {
      this.operationQueue.destroy();
      this.operationQueue = null;
    }
    this.hls = null;
    this.fragmentTracker = null;
    this._onMediaSourceOpen = null;
    this._onMediaSourceClose = null;
    this._onMediaSourceEnded = null;
    this._onStartStreaming = null;
    this._onEndStreaming = null;
  }
  registerListeners() {
    const { hls: local } = this;
    local.on(local_c4934a06.MEDIA_ATTACHING, this.onMediaAttaching, this);
    local.on(local_c4934a06.MEDIA_DETACHING, this.onMediaDetaching, this);
    local.on(local_c4934a06.MANIFEST_LOADING, this.onManifestLoading, this);
    local.on(local_c4934a06.MANIFEST_PARSED, this.onManifestParsed, this);
    local.on(local_c4934a06.BUFFER_RESET, this.onBufferReset, this);
    local.on(local_c4934a06.BUFFER_APPENDING, this.onBufferAppending, this);
    local.on(local_c4934a06.BUFFER_CODECS, this.onBufferCodecs, this);
    local.on(local_c4934a06.BUFFER_EOS, this.onBufferEos, this);
    local.on(local_c4934a06.BUFFER_FLUSHING, this.onBufferFlushing, this);
    local.on(local_c4934a06.LEVEL_UPDATED, this.onLevelUpdated, this);
    local.on(local_c4934a06.FRAG_PARSED, this.onFragParsed, this);
    local.on(local_c4934a06.FRAG_CHANGED, this.onFragChanged, this);
    local.on(local_c4934a06.ERROR, this.onError, this);
  }
  unregisterListeners() {
    const { hls: local } = this;
    local.off(local_c4934a06.MEDIA_ATTACHING, this.onMediaAttaching, this);
    local.off(local_c4934a06.MEDIA_DETACHING, this.onMediaDetaching, this);
    local.off(local_c4934a06.MANIFEST_LOADING, this.onManifestLoading, this);
    local.off(local_c4934a06.MANIFEST_PARSED, this.onManifestParsed, this);
    local.off(local_c4934a06.BUFFER_RESET, this.onBufferReset, this);
    local.off(local_c4934a06.BUFFER_APPENDING, this.onBufferAppending, this);
    local.off(local_c4934a06.BUFFER_CODECS, this.onBufferCodecs, this);
    local.off(local_c4934a06.BUFFER_EOS, this.onBufferEos, this);
    local.off(local_c4934a06.BUFFER_FLUSHING, this.onBufferFlushing, this);
    local.off(local_c4934a06.LEVEL_UPDATED, this.onLevelUpdated, this);
    local.off(local_c4934a06.FRAG_PARSED, this.onFragParsed, this);
    local.off(local_c4934a06.FRAG_CHANGED, this.onFragChanged, this);
    local.off(local_c4934a06.ERROR, this.onError, this);
  }
  transferMedia() {
    const { media: local, mediaSource: local_2 } = this;
    if (!local) {
      return null;
    }
    const local_3 = {};
    if (this.operationQueue) {
      const local = this.isUpdating();
      if (!local) {
        this.operationQueue.removeBlockers();
      }
      const local_2 = this.isQueued();
      if (local || local_2) {
        this.warn(
          `Transfering MediaSource with${local_2 ? " operations in queue" : ""}${local ? " updating SourceBuffer(s)" : ""} ${this.operationQueue}`,
        );
      }
      this.operationQueue.destroy();
    }
    const local_4 = this.transferData;
    if (local_4 && !this.sourceBufferCount && local_4.mediaSource === local_2) {
      fn_8e948dc5(local_3, local_4.tracks);
    } else {
      this.sourceBuffers.forEach((arg) => {
        const [local] = arg;
        if (local) {
          local_3[local] = {
            ...this.tracks[local],
          };
          this.removeBuffer(local);
        }
        arg[0] = null;
        arg[1] = null;
      });
    }
    return {
      media: local,
      mediaSource: local_2,
      tracks: local_3,
    };
  }
  initTracks() {
    this.resetAppendProgress();
    this.sourceBuffers = [
      [null, null],
      [null, null],
    ];
    this.tracks = {};
    this.resetQueue();
    this.lastMpegAudioChunk = null;
    this.lastVideoAppendEnd = 0;
  }
  onManifestLoading() {
    this.bufferCodecEventsTotal = 0;
    this.details = null;
    this.resetAppendErrors();
    this.resetAppendProgress();
  }
  onManifestParsed(arg, arg_2) {
    let local;
    let local_2 = 2;
    if ((arg_2.audio && !arg_2.video) || !arg_2.altAudio) {
      local_2 = 1;
    }
    this.bufferCodecEventsTotal = local_2;
    this.log(`${local_2} bufferCodec event(s) expected.`);
    if (
      (local = this.transferData) != null &&
      local.mediaSource &&
      this.sourceBufferCount &&
      local_2
    ) {
      this.bufferCreated();
    }
  }
  onMediaAttaching(arg, arg_2) {
    const local = (this.media = arg_2.media);
    this.transferData = undefined;
    this.overrides = undefined;
    const local_2 = fn_dcb99836(this.appendSource);
    if (local_2) {
      const local = !!arg_2.mediaSource;
      if (local || arg_2.overrides) {
        this.transferData = arg_2;
        this.overrides = arg_2.overrides;
      }
      const local_2 = (this.mediaSource = arg_2.mediaSource || new local_2());
      this.assignMediaSource(local_2);
      if (local) {
        this._objectUrl = local.src;
        this.attachTransferred();
      } else {
        const local = (this._objectUrl = self.URL.createObjectURL(local_2));
        if (this.appendSource) {
          try {
            local.removeAttribute("src");
            const local = self.ManagedMediaSource;
            local.disableRemotePlayback =
              local.disableRemotePlayback ||
              (local && local_2 instanceof local);
            fn_76e5fcfc(local);
            (function (arg, arg_2) {
              const local = self.document.createElement("source");
              local.type = "video/mp4";
              local.src = arg_2;
              arg.appendChild(local);
            })(local, local);
            local.load();
          } catch (error) {
            local.src = local;
          }
        } else {
          local.src = local;
        }
      }
      fn_6812a857(local, "emptied", this._onMediaEmptied);
      fn_6812a857(local, "error", this._onMediaError);
    }
  }
  assignMediaSource(arg) {
    let local;
    let local_2;
    this.log(
      `${((local = this.transferData) == null ? undefined : local.mediaSource) === arg ? "transferred" : "created"} media source: ${(local_2 = arg.constructor) == null ? undefined : local_2.name}`,
    );
    fn_6812a857(arg, "sourceopen", this._onMediaSourceOpen);
    fn_6812a857(arg, "sourceended", this._onMediaSourceEnded);
    fn_6812a857(arg, "sourceclose", this._onMediaSourceClose);
    if (this.appendSource) {
      fn_6812a857(arg, "startstreaming", this._onStartStreaming);
      fn_6812a857(arg, "endstreaming", this._onEndStreaming);
    }
  }
  attachTransferred() {
    const local = this.media;
    const local_2 = this.transferData;
    if (!local_2 || !local) {
      return;
    }
    const local_3 = this.tracks;
    const local_4 = local_2.tracks;
    const local_5 = local_4 ? Object.keys(local_4) : null;
    const local_6 = local_5 ? local_5.length : 0;
    const local_7 = () => {
      Promise.resolve().then(() => {
        if (this.media && this.mediaSourceOpenOrEnded) {
          this._onMediaSourceOpen();
        }
      });
    };
    if (local_4 && local_5 && local_6) {
      if (!this.tracksReady) {
        this.hls.config.startFragPrefetch = true;
        return void this.log(
          "attachTransferred: waiting for SourceBuffer track info",
        );
      }
      this.log(
        `attachTransferred: (bufferCodecEventsTotal ${this.bufferCodecEventsTotal})\nrequired tracks: ${local_85bd9a02(
          local_3,
          (arg, arg_2) => {
            if (arg === "initSegment") {
              return undefined;
            }
            return arg_2;
          },
        )};\ntransfer tracks: ${local_85bd9a02(local_4, (arg, arg_2) => {
          if (arg === "initSegment") {
            return undefined;
          }
          return arg_2;
        })}}`,
      );
      if (
        !(function (arg, arg_2) {
          const local = Object.keys(arg);
          const local_2 = Object.keys(arg_2);
          const local_3 = local.length;
          const local_4 = local_2.length;
          return (
            !local_3 ||
            !local_4 ||
            (local_3 === local_4 &&
              !local.some((arg) => -1 === local_2.indexOf(arg)))
          );
        })(local_4, local_3)
      ) {
        local_2.mediaSource = null;
        local_2.tracks = undefined;
        const local = local.currentTime;
        const local_2 = this.details;
        const local_3 = Math.max(
          local,
          (local_2 == null ? undefined : local_2.fragments[0].start) || 0,
        );
        if (local_3 - local > 1) {
          return void this.log(
            `attachTransferred: waiting for playback to reach new tracks start time ${local} -> ${local_3}`,
          );
        }
        return (
          this.warn(
            `attachTransferred: resetting MediaSource for incompatible tracks ("${Object.keys(local_4)}"->"${Object.keys(local_3)}") start time: ${local_3} currentTime: ${local}`,
          ),
          this.onMediaDetaching(local_c4934a06.MEDIA_DETACHING, {}),
          this.onMediaAttaching(local_c4934a06.MEDIA_ATTACHING, local_2),
          void (local.currentTime = local_3)
        );
      }
      this.transferData = undefined;
      local_5.forEach((arg) => {
        const local = arg;
        const local_2 = local_4[local];
        if (local_2) {
          const local = local_2.buffer;
          if (local) {
            const local = this.fragmentTracker;
            const local_2 = local_2.id;
            if (local.hasFragments(local_2) || local.hasParts(local_2)) {
              const local = clazz_dc3b02ac.getBuffered(local);
              local.detectEvictedFragments(
                local,
                local,
                local_2,
                null,
                null,
                true,
              );
            }
            const local_3 = fn_7ea70294(local);
            const local_4 = [local, local];
            this.sourceBuffers[local_3] = local_4;
            if (local.updating && this.operationQueue) {
              this.operationQueue.prependBlocker(local);
            }
            this.trackSourceBuffer(local, local_2);
          }
        }
      });
      local_7();
      this.bufferCreated();
    } else {
      this.log("attachTransferred: MediaSource w/o SourceBuffers");
      local_7();
    }
  }
  get mediaSourceOpenOrEnded() {
    let local;
    const local_2 =
      (local = this.mediaSource) == null ? undefined : local.readyState;
    return local_2 === "open" || local_2 === "ended";
  }
  onMediaDetaching(arg, arg_2) {
    const local = !!arg_2.transferMedia;
    this.transferData = undefined;
    this.overrides = undefined;
    const { media: local_2, mediaSource: local_3, _objectUrl: local_4 } = this;
    if (local_3) {
      this.log(`media source ${local ? "transferring" : "detaching"}`);
      if (local) {
        this.sourceBuffers.forEach(([arg]) => {
          if (arg) {
            this.removeBuffer(arg);
          }
        });
        this.resetQueue();
      } else {
        if (this.mediaSourceOpenOrEnded) {
          const local = local_3.readyState === "open";
          try {
            const local = local_3.sourceBuffers;
            for (let local = local.length; local--;) {
              if (local) {
                local[local].abort();
              }
              local_3.removeSourceBuffer(local[local]);
            }
            if (local) {
              local_3.endOfStream();
            }
          } catch (error) {
            this.warn(
              `onMediaDetaching: ${error.message} while calling endOfStream`,
            );
          }
        }
        if (this.sourceBufferCount) {
          this.onBufferReset();
        }
      }
      fn_658a9be7(local_3, "sourceopen", this._onMediaSourceOpen);
      fn_658a9be7(local_3, "sourceended", this._onMediaSourceEnded);
      fn_658a9be7(local_3, "sourceclose", this._onMediaSourceClose);
      if (this.appendSource) {
        fn_658a9be7(local_3, "startstreaming", this._onStartStreaming);
        fn_658a9be7(local_3, "endstreaming", this._onEndStreaming);
      }
      this.mediaSource = null;
      this._objectUrl = null;
    }
    if (local_2) {
      fn_658a9be7(local_2, "emptied", this._onMediaEmptied);
      fn_658a9be7(local_2, "error", this._onMediaError);
      local ||
        (local_4 && self.URL.revokeObjectURL(local_4),
        this.mediaSrc === local_4
          ? (local_2.removeAttribute("src"),
            this.appendSource && fn_76e5fcfc(local_2),
            local_2.load())
          : this.warn(
              "media|source.src was changed by a third party - skip cleanup",
            ));
      this.media = null;
    }
  }
  onBufferReset() {
    this.sourceBuffers.forEach(([arg]) => {
      if (arg) {
        this.resetBuffer(arg);
      }
    });
    this.initTracks();
  }
  resetBuffer(arg) {
    let local;
    const local_2 =
      (local = this.tracks[arg]) == null ? undefined : local.buffer;
    this.removeBuffer(arg);
    if (local_2) {
      try {
        let local;
        if ((local = this.mediaSource) != null && local.sourceBuffers.length) {
          this.mediaSource.removeSourceBuffer(local_2);
        }
      } catch (error) {
        this.warn(`onBufferReset ${arg}`, error);
      }
    }
    delete this.tracks[arg];
  }
  removeBuffer(arg) {
    this.removeBufferListeners(arg);
    this.sourceBuffers[fn_7ea70294(arg)] = [null, null];
    const local = this.tracks[arg];
    if (local) {
      this.clearBufferAppendTimeoutId(local);
      local.buffer = undefined;
    }
  }
  resetQueue() {
    if (this.operationQueue) {
      this.operationQueue.destroy();
    }
    this.operationQueue = new clazz_f3ed6f8b(this.tracks);
  }
  onBufferCodecs(arg, arg_2) {
    let local;
    const local_2 = this.tracks;
    const local_3 = Object.keys(arg_2);
    this.log(
      `BUFFER_CODECS: "${local_3}" (current SB count ${this.sourceBufferCount})`,
    );
    const local_4 =
      ("audiovideo" in arg_2 && (local_2.audio || local_2.video)) ||
      (local_2.audiovideo && ("audio" in arg_2 || "video" in arg_2));
    const local_5 =
      !local_4 &&
      this.sourceBufferCount &&
      this.media &&
      local_3.some((arg) => !local_2[arg]);
    if (local_4 || local_5) {
      this.warn(
        `Unsupported transition between "${Object.keys(local_2)}" and "${local_3}" SourceBuffers`,
      );
    } else {
      local_3.forEach((arg) => {
        var local;
        var local_2;
        const local_3 = arg_2[arg];
        const {
          id: local_4,
          codec: local_5,
          levelCodec: local_6,
          container: local_7,
          metadata: local_8,
          supplemental: local_9,
        } = local_3;
        let local_10 = local_2[arg];
        const local_11 =
          (local = this.transferData) == null || (local = local.tracks) == null
            ? undefined
            : local[arg];
        const local_12 =
          local_11 != null && local_11.buffer ? local_11 : local_10;
        const local_13 =
          (local_12 == null ? undefined : local_12.pendingCodec) ||
          (local_12 == null ? undefined : local_12.codec);
        const local_14 = local_12 == null ? undefined : local_12.levelCodec;
        if (!local_10) {
          local_10 = local_2[arg] = {
            buffer: undefined,
            listeners: [],
            codec: local_5,
            supplemental: local_9,
            container: local_7,
            levelCodec: local_6,
            metadata: local_8,
            id: local_4,
          };
        }
        const local_15 = fn_21327be7(local_13, local_14);
        const local_16 =
          local_15 == null ? undefined : local_15.replace(local_c9d308d8, "$1");
        let local_17 = fn_21327be7(local_5, local_6);
        const local_18 =
          (local_2 = local_17) == null
            ? undefined
            : local_2.replace(local_c9d308d8, "$1");
        if (local_17 && local_15 && local_16 !== local_18) {
          if (arg.slice(0, 5) === "audio") {
            local_17 = fn_c7734ab6(local_17, this.appendSource);
          }
          this.log(`switching codec ${local_13} to ${local_17}`);
          if (local_17 !== (local_10.pendingCodec || local_10.codec)) {
            local_10.pendingCodec = local_17;
          }
          local_10.container = local_7;
          this.appendChangeType(arg, local_7, local_17);
        }
      });
      if (this.tracksReady || this.sourceBufferCount) {
        arg_2.tracks = this.sourceBufferTracks;
      }
      this.sourceBufferCount ||
        (this.bufferCodecEventsTotal > 1 &&
          !this.tracks.video &&
          !arg_2.video &&
          ((local = arg_2.audio) == null ? undefined : local.id) === "main" &&
          (this.log("Main audio-only"), (this.bufferCodecEventsTotal = 1)),
        this.mediaSourceOpenOrEnded && this.checkPendingTracks());
    }
  }
  get sourceBufferTracks() {
    return Object.keys(this.tracks).reduce((arg, arg_2) => {
      const local = this.tracks[arg_2];
      arg[arg_2] = {
        id: local.id,
        container: local.container,
        codec: local.codec,
        levelCodec: local.levelCodec,
      };
      return arg;
    }, {});
  }
  appendChangeType(arg, arg_2, arg_3) {
    const local = `${arg_2};codecs=${arg_3}`;
    const local_2 = {
      label: `change-type=${local}`,
      execute: () => {
        const local = this.tracks[arg];
        if (local) {
          const local = local.buffer;
          if (local != null && local.changeType) {
            this.log(`changing ${arg} sourceBuffer type to ${local}`);
            local.changeType(local);
            local.codec = arg_3;
            local.container = arg_2;
          }
        }
        this.shiftAndExecuteNext(arg);
      },
      onStart: () => {},
      onComplete: () => {},
      onError: (arg) => {
        this.warn(`Failed to change ${arg} SourceBuffer type`, arg);
      },
    };
    this.append(local_2, arg, this.isPending(this.tracks[arg]));
  }
  blockAudio(arg) {
    let local;
    const local_2 = arg.start;
    const local_3 = local_2 + 0.05 * arg.duration;
    if (
      ((local = this.fragmentTracker.getAppendedFrag(
        local_2,
        local_979dabf5.MAIN,
      )) == null
        ? undefined
        : local.gap) === true
    ) {
      return;
    }
    const local_4 = {
      label: "block-audio",
      execute: () => {
        var local;
        var local_2;
        if (
          this.lastVideoAppendEnd > local_3 ||
          clazz_dc3b02ac.isBuffered(
            (local = this.tracks.video) == null ? undefined : local.buffer,
            local_3,
          ) ||
          ((local_2 = this.fragmentTracker.getAppendedFrag(
            local_3,
            local_979dabf5.MAIN,
          )) == null
            ? undefined
            : local_2.gap) === true
        ) {
          this.unblockAudio();
        }
      },
      onStart: () => {},
      onComplete: () => {},
      onError: (arg) => {
        this.warn("Error executing block-audio operation", arg);
      },
    };
    this.append(local_4, "audio", true);
  }
  unblockAudio() {
    if (this.operationQueue) {
      this.operationQueue.unblockAudio();
    }
  }
  onBufferAppending(arg, arg_2) {
    const { tracks: local } = this;
    const {
      data: local_2,
      type: local_3,
      parent: local_4,
      frag: local_5,
      part: local_6,
      chunkMeta: local_7,
      offset: local_8,
    } = arg_2;
    const local_9 = local_7.buffering[local_3];
    const local_10 =
      fn_359b9722(local_5) &&
      !local_6 &&
      !local_5.gap &&
      !local_7.partial &&
      !local_7.iframe;
    let local_11 = null;
    let local_12 = false;
    const { sn: local_13, cc: local_14 } = local_5;
    const local_15 = self.performance.now();
    local_9.start = local_15;
    const local_16 = local_5.stats.buffering;
    const local_17 = local_6 ? local_6.stats.buffering : null;
    if (local_16.start === 0) {
      local_16.start = local_15;
    }
    if ((local_17 == null ? undefined : local_17.start) === 0) {
      local_17.start = local_15;
    }
    const local_18 = local.audio;
    let local_19 = false;
    if (
      local_3 === "audio" &&
      (local_18 == null ? undefined : local_18.container) === "audio/mpeg"
    ) {
      local_19 =
        !this.lastMpegAudioChunk ||
        local_7.id === 1 ||
        this.lastMpegAudioChunk.sn !== local_7.sn;
      this.lastMpegAudioChunk = local_7;
    }
    const local_20 = local.video;
    const local_21 = local_20 == null ? undefined : local_20.buffer;
    if (local_21 && local_13 !== "initSegment" && local_8 !== undefined) {
      const local = local_18 == null ? undefined : local_18.buffer;
      const local_2 = local_6 || local_5;
      if (
        local_3 === "audio" &&
        local_4 !== "main" &&
        !local_20.ending &&
        !local_20.ended &&
        local &&
        clazz_dc3b02ac.getBuffered(local).length
      ) {
        const local = local_2.start + 0.05 * local_2.duration;
        const local_2 = clazz_dc3b02ac.getBuffered(local_21);
        const local_3 = this.currentOp("video");
        if (local_2.length || local_3) {
          if (
            !clazz_dc3b02ac.isBuffered(local_21, local) &&
            this.lastVideoAppendEnd < local
          ) {
            this.blockAudio(local_2);
          }
        } else {
          this.blockAudio(local_2);
        }
      } else if (local_3 === "video") {
        const local = local_2.end;
        const local_2 = this.lastVideoAppendEnd - local;
        this.lastVideoAppendEnd = local;
        if (local_2 < 0 || local_2 > local_2.duration) {
          this.unblockAudio();
        } else if (this.isAudioBlocked()) {
          this.executeNext("audio");
        }
      }
    }
    const local_22 = (local_6 || local_5).start;
    const local_23 = {
      label: `append-${local_3}`,
      execute: () => {
        var local;
        local_9.executeStart = self.performance.now();
        const local_2 =
          (local = this.tracks[local_3]) == null ? undefined : local.buffer;
        local_2 &&
          (local_10 &&
            ((local_11 = clazz_dc3b02ac.timeRangesToArray(
              clazz_dc3b02ac.getBuffered(local_2),
            )),
            (local_12 = fn_e385c9c8(fn_33c1b557(local_11, local_5), local_5))),
          local_19
            ? this.updateTimestampOffset(
                local_2,
                local_22,
                0.1,
                local_3,
                local_13,
                local_14,
              )
            : local_8 !== undefined &&
              local_2369c5e7(local_8) &&
              this.updateTimestampOffset(
                local_2,
                local_8,
                0.000001,
                local_3,
                local_13,
                local_14,
              ));
        this.appendExecutor(local_2, local_3);
      },
      onStart: () => {},
      onComplete: () => {
        this.clearBufferAppendTimeoutId(this.tracks[local_3]);
        const local = self.performance.now();
        local_9.executeEnd = local;
        local_9.end = local;
        if (local_16.first === 0) {
          local_16.first = local;
        }
        if ((local_17 == null ? undefined : local_17.first) === 0) {
          local_17.first = local;
        }
        const local_2 = {};
        this.sourceBuffers.forEach(([arg, arg_2]) => {
          if (arg) {
            local_2[arg] = clazz_dc3b02ac.getBuffered(arg_2);
          }
        });
        if (local_10) {
          const local = this.getFragmentAppendProgress(local_5);
          const local_2 = local_2[local_3];
          if (local_2 && local_11) {
            const local = fn_33c1b557(
              clazz_dc3b02ac.timeRangesToArray(local_2),
              local_5,
            );
            if (!local.progressed) {
              local.progressed = local - fn_33c1b557(local_11, local_5) > 0.001;
            }
            const local_2 = local_12 && fn_e385c9c8(local, local_5);
            local.fullyBuffered[local_3] =
              (local.fullyBuffered[local_3] === undefined ||
                local.fullyBuffered[local_3]) &&
              local_2;
          }
        }
        this.hls.trigger(local_c4934a06.BUFFER_APPENDED, {
          type: local_3,
          frag: local_5,
          part: local_6,
          chunkMeta: local_7,
          parent: local_4,
          timeRanges: local_2,
        });
      },
      onError: (arg) => {
        var local;
        this.clearBufferAppendTimeoutId(this.tracks[local_3]);
        const local_2 =
          arg.code === DOMException.QUOTA_EXCEEDED_ERR ||
          arg.name == "QuotaExceededError" ||
          "quota" in arg;
        if (local_2 && !this._quotaEvictionPending[local_3]) {
          const local = this.getBackBufferEvictionTarget(
            local_3,
            local_2.byteLength,
            local_5.type,
          );
          if (local > 0) {
            this._quotaEvictionPending[local_3] = true;
            this.log(
              `QuotaExceededError on "${local_3}" append sn: ${local_13} - evicting back buffer to ${local.toFixed(3)}s and retrying`,
            );
            const local = this.getFlushOp(local_3, 0, local);
            const local_2 = this.getClearEvictionPendingOp(local_3);
            return void this.insertNext([local, local_23, local_2], local_3);
          }
          this.warn(
            `QuotaExceededError on "${local_3}" sn: ${local_13} - no back buffer available to evict`,
          );
        }
        if (local_10) {
          this.getFragmentAppendProgress(local_5).errored = true;
        }
        const local_3 = {
          type: local_60b2d885.MEDIA_ERROR,
          parent: local_4,
          details: local_61de2a22.BUFFER_APPEND_ERROR,
          sourceBufferName: local_3,
          frag: local_5,
          part: local_6,
          chunkMeta: local_7,
          error: arg,
          err: arg,
          fatal: false,
        };
        const local_4 = (local = this.media) == null ? undefined : local.error;
        if (
          arg.name !== local_cb219976 ||
          this.sourceBufferCount !== 0 ||
          (this.media && this.pendingTrackCount !== 0)
        ) {
          var local_5;
          if (local_2) {
            local_3.details = local_61de2a22.BUFFER_FULL_ERROR;
          }
          const local = ++this.appendErrors[local_3];
          const local_2 = this.hls.config.appendErrorMaxRetry;
          this.warn(
            `Failed ${local}/${local_2 + 1} times to append segment in "${local_3}" sourceBuffer with error: ${arg.message}`,
          );
          if (local >= local_2) {
            local_3.fatal = !local_2;
          }
          const local_3 =
            (local_5 = this.mediaSource) == null
              ? undefined
              : local_5.readyState;
          if (local_3 === "ended" || local_3 === "closed" || local_4) {
            this.warn(
              `MediaSource readyState "${local_3}" during SourceBuffer${fn_93277b2c(local_3.fatal, local_4)}`,
            );
            local_3.details = local_61de2a22.MEDIA_SOURCE_REQUIRES_RESET;
          }
        } else {
          local_3.errorAction = fn_de504ea8(true);
        }
        this.appendError = local_3;
        this.hls.trigger(local_c4934a06.ERROR, local_3);
        if (local_2 && this.hls) {
          this.trimBuffers(local_5.start, 1);
        }
      },
    };
    this.log(
      `queuing "${local_3}" append sn: ${local_13}${local_6 ? ` p: ${local_6.index}` : ""} of ${local_4} playlist ${local_5.level} cc: ${local_14} offset: ${local_8} bytes: ${local_2.byteLength}`,
    );
    this.append(local_23, local_3, this.isPending(this.tracks[local_3]));
  }
  getClearEvictionPendingOp(arg) {
    return {
      label: "clear",
      execute: () => {
        this._quotaEvictionPending[arg] = false;
        this.shiftAndExecuteNext(arg);
      },
      onStart: () => {},
      onComplete: () => {},
      onError: () => {},
    };
  }
  getFlushOp(arg, arg_2, arg_3) {
    this.log(`queuing "${arg}" remove ${arg_2}-${arg_3}`);
    return {
      label: "remove",
      execute: () => {
        this.removeExecutor(arg, arg_2, arg_3);
      },
      onStart: () => {},
      onComplete: () => {
        var local;
        const local_2 =
          (local = this.tracks[arg]) == null ? undefined : local.buffer;
        this.log(
          `Remove request ${arg_2}-${arg_3} from ${arg} Source Buffer complete > buffer: ${local_2 ? fn_de7a3754(clazz_dc3b02ac.getBuffered(local_2)) : "(detached)"}`,
        );
        this.hls.trigger(local_c4934a06.BUFFER_FLUSHED, {
          type: arg,
          start: arg_2,
          end: arg_3,
        });
      },
      onError: (arg) => {
        this.warn(
          `Failed to remove ${arg_2}-${arg_3} from "${arg}" SourceBuffer`,
          arg,
        );
        this.hls.trigger(local_c4934a06.BUFFER_FLUSHED, {
          type: arg,
          start: 0,
          end: 0,
          error: arg,
        });
      },
    };
  }
  onBufferFlushing(arg, arg_2) {
    const { type: local, startOffset: local_2, endOffset: local_3 } = arg_2;
    if (!(local && local !== "audio")) {
      this.unblockAudio();
    }
    if (local) {
      this.append(this.getFlushOp(local, local_2, local_3), local);
    } else {
      this.sourceBuffers.forEach(([arg]) => {
        if (arg) {
          this.append(this.getFlushOp(arg, local_2, local_3), arg);
        }
      });
    }
  }
  onFragParsed(arg, arg_2) {
    const { frag: local, part: local_2, chunkMeta: local_3 } = arg_2;
    const local_4 = [];
    const local_5 = local_2
      ? local_2.elementaryStreams
      : local.elementaryStreams;
    if (local_5[local_7ff43735.AUDIOVIDEO]) {
      local_4.push("audiovideo");
    } else {
      if (local_5[local_7ff43735.AUDIO]) {
        local_4.push("audio");
      }
      if (local_5[local_7ff43735.VIDEO]) {
        local_4.push("video");
      }
    }
    if (local_4.length === 0) {
      this.log(
        `Fragments must have at least one ElementaryStreamType set. ${local.type} ${local.level} ${local_2 ? `part: ${local_2.index} of ` : ""}sn: ${local.sn}`,
      );
    }
    this.blockBuffers(() => {
      const local = self.performance.now();
      local.stats.buffering.end = local;
      if (local_2) {
        local_2.stats.buffering.end = local;
      }
      const local_2 = local_2 ? local_2.stats : local.stats;
      this.checkAppendProgress(local, local_2, local_3, local_4);
      if (this.hls) {
        this.hls.trigger(local_c4934a06.FRAG_BUFFERED, {
          frag: local,
          part: local_2,
          stats: local_2,
          id: local.type,
          chunkMeta: local_3,
        });
        if (!local_2 && local.gap && local_2.retry) {
          this.log(
            `Nothing buffered for ${local.type} level: ${local.level} sn: ${local.sn} retries ${local_2.retry}`,
          );
        }
      }
    }, local_4).catch((arg) => {
      this.warn(`Fragment buffered callback ${arg.message}`);
      this.stepOperationQueue(this.sourceBufferTypes);
    });
  }
  onFragChanged(arg, arg_2) {
    let local;
    let local_2;
    const local_3 = (local = this.hls) == null ? undefined : local.config;
    if (!local_3) {
      return;
    }
    const { backBufferLength: local_4, frontBufferFlushThreshold: local_5 } =
      local_3;
    this.trimBuffers(local_5, local_4, arg_2.frag, arg_2.previousFrag);
    const local_6 = arg_2.frag.elementaryStreams;
    const { appendErrors: local_7 } = this;
    const local_8 =
      (local_2 = this.appendError) == null
        ? undefined
        : local_2.sourceBufferName;
    Object.keys(local_6).forEach((arg) => {
      if (local_6[arg]) {
        local_7[arg] = 0;
        if (arg === local_8) {
          this.appendError = undefined;
        }
        if (arg === "audio" || arg === "video") {
          local_7.audiovideo = 0;
          if (local_8 === "audiovideo") {
            this.appendError = undefined;
          }
        } else {
          local_7.audio = 0;
          local_7.video = 0;
          if (local_8 !== "audiovideo") {
            this.appendError = undefined;
          }
        }
      }
    });
  }
  get bufferedToEnd() {
    return (
      this.sourceBufferCount > 0 &&
      !this.sourceBuffers.some(([arg]) => {
        if (arg) {
          const local = this.tracks[arg];
          if (local) {
            return !local.ended || local.ending;
          }
        }
        return false;
      })
    );
  }
  onBufferEos(arg, arg_2) {
    let local;
    this.sourceBuffers.forEach(([arg]) => {
      if (arg) {
        const local = this.tracks[arg];
        if (!(arg_2.type && arg_2.type !== arg)) {
          local.ending = true;
          if (!local.ended) {
            local.ended = true;
            this.log(`${arg} buffer reached EOS`);
          }
        }
      }
    });
    const local_2 =
      ((local = this.overrides) == null ? undefined : local.endOfStream) !==
      false;
    if (
      this.sourceBufferCount > 0 &&
      !this.sourceBuffers.some(([arg]) => {
        var local;
        return arg && !((local = this.tracks[arg]) != null && local.ended);
      })
    ) {
      this.unblockAudio();
      if (local_2) {
        this.log("Queueing EOS");
        this.blockUntilOpen(() => {
          this.tracksEnded();
          const { mediaSource: local } = this;
          if ((local == null ? undefined : local.readyState) === "open") {
            this.log("Calling mediaSource.endOfStream()");
            local.endOfStream();
            this.hls.trigger(local_c4934a06.BUFFERED_TO_END, undefined);
          } else if (local) {
            this.log(
              `Could not call mediaSource.endOfStream(). mediaSource.readyState: ${local.readyState}`,
            );
          }
        });
      } else {
        this.tracksEnded();
        this.hls.trigger(local_c4934a06.BUFFERED_TO_END, undefined);
      }
    } else if (arg_2.type === "video") {
      this.unblockAudio();
    }
  }
  tracksEnded() {
    this.sourceBuffers.forEach(([arg]) => {
      if (arg !== null) {
        const local = this.tracks[arg];
        if (local) {
          local.ending = false;
        }
      }
    });
  }
  onLevelUpdated(arg, { details: arg_2 }) {
    if (arg_2.fragments.length) {
      this.details = arg_2;
      this.updateDuration();
    }
  }
  updateDuration() {
    this.blockUntilOpen(() => {
      const local = this.getDurationAndRange();
      if (local) {
        this.updateMediaSource(local);
      }
    });
  }
  onError(arg, arg_2) {
    if (arg_2.details === local_61de2a22.BUFFER_APPEND_ERROR && arg_2.frag) {
      let local;
      const local_2 =
        (local = arg_2.errorAction) == null ? undefined : local.nextAutoLevel;
      if (local_2369c5e7(local_2) && local_2 !== arg_2.frag.level) {
        this.resetAppendErrors();
      }
    }
  }
  getBackBufferEvictionTarget(arg, arg_2, arg_3) {
    const { media: local } = this;
    if (local) {
      return this.fragmentTracker.getBackBufferEvictionEnd(
        local.currentTime,
        arg_3,
        arg_2,
      );
    }
    return 0;
  }
  getFragmentAppendProgress(arg) {
    let local;
    const local_2 = fn_de3daadf(arg);
    let local_3 = this.fragmentAppendProgress[local_2];
    if (((local = local_3) == null ? undefined : local.stats) !== arg.stats) {
      local_3 = {
        stats: arg.stats,
        progressed: false,
        errored: false,
        fullyBuffered: Object.create(null),
      };
      this.fragmentAppendProgress[local_2] = local_3;
    }
    return local_3;
  }
  checkAppendProgress(arg, arg_2, arg_3, arg_4) {
    if (
      arg_2 ||
      !fn_359b9722(arg) ||
      arg.gap ||
      arg_3.iframe ||
      arg_3.partial
    ) {
      return;
    }
    const local = fn_de3daadf(arg);
    const local_2 = this.fragmentAppendProgress[local];
    delete this.fragmentAppendProgress[local];
    const local_3 =
      (local_2 == null ? undefined : local_2.stats) === arg.stats
        ? local_2
        : undefined;
    if (local_3 != null && local_3.errored) {
      return;
    }
    const local_4 =
      arg_4.length > 0 &&
      arg_4.every(
        (arg) =>
          (local_3 == null ? undefined : local_3.fullyBuffered[arg]) === true,
      );
    if ((local_3 != null && local_3.progressed) || local_4) {
      return void delete this.appendsWithoutProgress[local];
    }
    if (!local_3 && arg_4.length === 0) {
      return;
    }
    const local_5 = (this.appendsWithoutProgress[local] || 0) + 1;
    const local_6 = this.hls;
    if (local_5 >= local_6.config.appendErrorMaxRetry) {
      delete this.appendsWithoutProgress[local];
    } else {
      this.appendsWithoutProgress[local] = local_5;
    }
    this.warn(
      `Fragment ${arg.sn} of ${arg.type} playlist ${arg.level} appended ${local_5} time${local_5 > 1 ? "s" : ""} without buffered range growth`,
    );
    local_6.trigger(local_c4934a06.ERROR, {
      type: local_60b2d885.MEDIA_ERROR,
      details: local_61de2a22.BUFFER_APPEND_NO_PROGRESS,
      fatal: false,
      frag: arg,
      chunkMeta: arg_3,
      parent: arg.type,
      appendsWithoutProgress: local_5,
      error: new Error(
        `Fragment append did not increase buffered coverage (${local_5})`,
      ),
    });
  }
  resetAppendProgress() {
    this.fragmentAppendProgress = Object.create(null);
    this.appendsWithoutProgress = Object.create(null);
  }
  resetAppendErrors() {
    this.appendErrors = {
      audio: 0,
      video: 0,
      audiovideo: 0,
    };
    this.appendError = undefined;
  }
  trimBuffers(arg, arg_2, arg_3, arg_4) {
    const { hls: local, details: local_2, media: local_3 } = this;
    if (!local_3 || local_2 === null) {
      return;
    }
    if (!this.sourceBufferCount) {
      return;
    }
    const local_4 = local.config;
    const local_5 = local_3.currentTime;
    const local_6 = local_2.levelTargetDuration;
    arg_2 =
      local_2.live && local_4.liveBackBufferLength !== null
        ? local_4.liveBackBufferLength
        : arg_2;
    let local_7 = -Infinity;
    if (local_2369c5e7(arg_2) && arg_2 >= 0) {
      const local = Math.max(arg_2, local_6);
      local_7 = Math.floor(local_5 / local_6) * local_6 - local;
    }
    if (arg_3) {
      const local = this.getLoopBackBufferFlushEnd(
        arg_3,
        arg_4 != null ? arg_4 : null,
      );
      if (local > 0) {
        local_7 = Math.max(local_7, local);
      }
    }
    if (local_7 > 0) {
      this.flushBackBuffer(local_5, local_6, local_7);
    }
    if (local_2369c5e7(arg) && arg > 0) {
      const local = Math.max(local_4.maxBufferLength, arg);
      const local_2 = Math.max(local, local_6);
      const local_3 = Math.floor(local_5 / local_6) * local_6 + local_2;
      this.flushFrontBuffer(local_5, local_6, local_3);
    }
  }
  getLoopBackBufferFlushEnd(arg, arg_2) {
    let local;
    const { media: local_2 } = this;
    if (
      ((local = this.hls) == null
        ? undefined
        : local.config.loopBackBufferFlush) === false ||
      local_2 == null ||
      !local_2.loop ||
      !arg_2 ||
      arg.level <= arg_2.level
    ) {
      return 0;
    }
    const { video: local_3, audiovideo: local_4 } = arg.elementaryStreams;
    if (
      (local_3 != null && local_3.partial) ||
      (local_4 != null && local_4.partial)
    ) {
      return 0;
    }
    const local_5 = this.getEarliestElementaryStreamStart(arg) - 0.25;
    if (local_5 <= 0) {
      return 0;
    }
    return (
      this.log(
        `Flushing lower quality back buffer for loop: level ${arg.level}, range [0-${local_5.toFixed(3)}]`,
      ),
      local_5
    );
  }
  getEarliestElementaryStreamStart(arg) {
    const {
      audio: local,
      video: local_2,
      audiovideo: local_3,
    } = arg.elementaryStreams;
    let local_4 = arg.start;
    if (local_3) {
      local_4 = Math.min(local_4, local_3.startDTS);
    } else {
      if (local) {
        local_4 = Math.min(local_4, local.startDTS);
      }
      if (local_2) {
        local_4 = Math.min(local_4, local_2.startDTS);
      }
    }
    return local_4;
  }
  flushBackBuffer(arg, arg_2, arg_3) {
    this.sourceBuffers.forEach(([arg, arg_2]) => {
      if (arg_2) {
        const local = clazz_dc3b02ac.getBuffered(arg_2);
        if (local.length > 0 && arg_3 > local.start(0)) {
          var local;
          var local_2;
          var local_3;
          this.hls.trigger(local_c4934a06.BACK_BUFFER_REACHED, {
            bufferEnd: arg_3,
          });
          const local = this.tracks[arg];
          if ((local = this.details) != null && local.live) {
            this.hls.trigger(local_c4934a06.LIVE_BACK_BUFFER_REACHED, {
              bufferEnd: arg_3,
            });
          } else if (
            local != null &&
            local.ended &&
            ((local_2 = this.media) == null ||
              !local_2.loop ||
              ((local_3 = this.hls) == null
                ? undefined
                : local_3.config.loopBackBufferFlush) === false)
          ) {
            return void this.log(
              `Cannot flush ${arg} back buffer while SourceBuffer is in ended state`,
            );
          }
          this.hls.trigger(local_c4934a06.BUFFER_FLUSHING, {
            startOffset: 0,
            endOffset: arg_3,
            type: arg,
          });
        }
      }
    });
  }
  flushFrontBuffer(arg, arg_2, arg_3) {
    this.sourceBuffers.forEach(([arg, arg_2]) => {
      if (arg_2) {
        const local = clazz_dc3b02ac.getBuffered(arg_2);
        const local_2 = local.length;
        if (local_2 < 2) {
          return;
        }
        const local_3 = local.start(local_2 - 1);
        const local_4 = local.end(local_2 - 1);
        if (arg_3 > local_3 || (arg >= local_3 && arg <= local_4)) {
          return;
        }
        this.hls.trigger(local_c4934a06.BUFFER_FLUSHING, {
          startOffset: local_3,
          endOffset: Infinity,
          type: arg,
        });
      }
    });
  }
  getDurationAndRange() {
    let local;
    const { details: local_2, mediaSource: local_3 } = this;
    if (
      !local_2 ||
      !this.media ||
      (local_3 == null ? undefined : local_3.readyState) !== "open"
    ) {
      return null;
    }
    const local_4 = local_2.edge;
    if (local_2.live && this.hls.config.liveDurationInfinity) {
      if (local_2.fragments.length && local_3.setLiveSeekableRange) {
        const local = Math.max(0, local_2.fragmentStart);
        return {
          duration: Infinity,
          start: local,
          end: Math.max(local, local_4),
        };
      }
      return {
        duration: Infinity,
      };
    }
    const local_5 =
      (local = this.overrides) == null ? undefined : local.duration;
    if (local_5) {
      if (local_2369c5e7(local_5)) {
        return {
          duration: local_5,
        };
      }
      return null;
    }
    const local_6 = this.media.duration;
    if (
      (local_4 > (local_2369c5e7(local_3.duration) ? local_3.duration : 0) &&
        local_4 > local_6) ||
      !local_2369c5e7(local_6)
    ) {
      return {
        duration: local_4,
      };
    }
    return null;
  }
  updateMediaSource({ duration: arg, start: arg_2, end: arg_3 }) {
    const local = this.mediaSource;
    local &&
      this.media &&
      local.readyState === "open" &&
      (local.duration !== arg &&
        (local_2369c5e7(arg) &&
          this.log(`Updating MediaSource duration to ${arg.toFixed(3)}`),
        (local.duration = arg)),
      arg_2 !== undefined &&
        arg_3 !== undefined &&
        (this.log(
          `MediaSource duration is set to ${local.duration}. Setting seekable range to ${arg_2}-${arg_3}.`,
        ),
        local.setLiveSeekableRange(arg_2, arg_3)));
  }
  get tracksReady() {
    const local = this.pendingTrackCount;
    return (
      local > 0 &&
      (local >= this.bufferCodecEventsTotal ||
        this.isPending(this.tracks.audiovideo))
    );
  }
  checkPendingTracks() {
    const {
      bufferCodecEventsTotal: local,
      pendingTrackCount: local_2,
      tracks: local_3,
    } = this;
    this.log(
      `checkPendingTracks (pending: ${local_2} codec events expected: ${local}) ${local_85bd9a02(local_3)}`,
    );
    if (this.tracksReady) {
      let local;
      const local_2 =
        (local = this.transferData) == null ? undefined : local.tracks;
      if (local_2 && Object.keys(local_2).length) {
        this.attachTransferred();
      } else {
        this.createSourceBuffers();
      }
    }
  }
  bufferCreated() {
    if (this.sourceBufferCount) {
      const local = {};
      this.sourceBuffers.forEach(([arg, arg_2]) => {
        if (arg) {
          const local = this.tracks[arg];
          local[arg] = {
            buffer: arg_2,
            container: local.container,
            codec: local.codec,
            supplemental: local.supplemental,
            levelCodec: local.levelCodec,
            id: local.id,
            metadata: local.metadata,
          };
        }
      });
      this.hls.trigger(local_c4934a06.BUFFER_CREATED, {
        tracks: local,
      });
      this.log(`SourceBuffers created. Running queue: ${this.operationQueue}`);
      this.sourceBuffers.forEach(([arg]) => {
        this.executeNext(arg);
      });
    } else {
      const local = new Error(
        "could not create source buffer for media codec(s)",
      );
      this.hls.trigger(local_c4934a06.ERROR, {
        type: local_60b2d885.MEDIA_ERROR,
        details: local_61de2a22.BUFFER_INCOMPATIBLE_CODECS_ERROR,
        fatal: true,
        error: local,
        reason: local.message,
      });
    }
  }
  createSourceBuffers() {
    const {
      tracks: local,
      sourceBuffers: local_2,
      mediaSource: local_3,
    } = this;
    if (!local_3) {
      throw new Error("createSourceBuffers called when mediaSource was null");
    }
    for (const local in local) {
      const local = local;
      const local_2 = local[local];
      if (this.isPending(local_2)) {
        const local = this.getTrackCodec(local_2, local);
        const local_2 = `${local_2.container};codecs=${local}`;
        local_2.codec = local;
        this.log(
          `creating sourceBuffer(${local_2})${this.currentOp(local) ? " Queued" : ""} ${local_85bd9a02(local_2)}`,
        );
        try {
          const local = local_3.addSourceBuffer(local_2);
          const local_2 = fn_7ea70294(local);
          const local_3 = [local, local];
          local_2[local_2] = local_3;
          local_2.buffer = local;
        } catch (error) {
          let local;
          this.error(
            `error while trying to add sourceBuffer: ${error.message}`,
          );
          this.shiftAndExecuteNext(local);
          if (!((local = this.operationQueue) == null)) {
            local.removeBlockers();
          }
          delete this.tracks[local];
          return void this.hls.trigger(local_c4934a06.ERROR, {
            type: local_60b2d885.MEDIA_ERROR,
            details: local_61de2a22.BUFFER_ADD_CODEC_ERROR,
            fatal: false,
            error: error,
            sourceBufferName: local,
            mimeType: local_2,
            parent: local_2.id,
          });
        }
        this.trackSourceBuffer(local, local_2);
      }
    }
    this.bufferCreated();
  }
  clearBufferAppendTimeoutId(arg) {
    if (arg) {
      self.clearTimeout(arg.bufferAppendTimeoutId);
      arg.bufferAppendTimeoutId = undefined;
    }
  }
  getTrackCodec(arg, arg_2) {
    const local = arg.supplemental;
    let local_2 = arg.codec;
    if (
      local &&
      (arg_2 === "video" || arg_2 === "audiovideo") &&
      fn_1671aeeb(local, "video")
    ) {
      local_2 = (function (arg, arg_2) {
        const local = [];
        if (arg) {
          const local = arg.split(",");
          for (let local = 0; local < local.length; local++) {
            if (!fn_5d75e399(local[local], "video")) {
              local.push(local[local]);
            }
          }
        }
        if (arg_2) {
          local.push(arg_2);
        }
        return local.join(",");
      })(local_2, local);
    }
    const local_3 = fn_21327be7(local_2, arg.levelCodec);
    if (local_3) {
      if (arg_2.slice(0, 5) === "audio") {
        return fn_c7734ab6(local_3, this.appendSource);
      }
      return local_3;
    }
    return "";
  }
  trackSourceBuffer(arg, arg_2) {
    const local = arg_2.buffer;
    if (!local) {
      return;
    }
    const local_2 = this.getTrackCodec(arg_2, arg);
    this.tracks[arg] = {
      buffer: local,
      codec: local_2,
      container: arg_2.container,
      levelCodec: arg_2.levelCodec,
      supplemental: arg_2.supplemental,
      metadata: arg_2.metadata,
      id: arg_2.id,
      listeners: [],
    };
    this.removeBufferListeners(arg);
    this.addBufferListener(arg, "updatestart", this.onSBUpdateStart);
    this.addBufferListener(arg, "updateend", this.onSBUpdateEnd);
    this.addBufferListener(arg, "error", this.onSBUpdateError);
    if (this.appendSource) {
      this.addBufferListener(arg, "bufferedchange", (arg, arg_2) => {
        const local = arg_2.removedRanges;
        if (local != null && local.length) {
          this.log(`${arg} buffer removed ${fn_de7a3754(local)}`);
          this.hls.trigger(local_c4934a06.BUFFER_FLUSHED, {
            type: arg,
            start: local.start(0),
            end: local.end(local.length - 1),
          });
        }
      });
    }
  }
  get mediaSrc() {
    let local;
    let local_2;
    const local_3 =
      ((local = this.media) == null || (local_2 = local.querySelector) == null
        ? undefined
        : local_2.call(local, "source")) || this.media;
    if (local_3 == null) {
      return undefined;
    }
    return local_3.src;
  }
  onSBUpdateStart(arg) {
    const local = this.currentOp(arg);
    if (local) {
      local.onStart();
    }
  }
  onSBUpdateEnd(arg) {
    let local;
    let local_2;
    if (
      ((local = this.mediaSource) == null ? undefined : local.readyState) ===
      "closed"
    ) {
      return void this.resetBuffer(arg);
    }
    const local_3 = this.currentOp(arg);
    if (!local_3) {
      return;
    }
    local_3.onComplete();
    if (
      (local_2 = this.tracks[arg]) == null || (local_2 = local_2.buffer) == null
        ? undefined
        : local_2.updating
    ) {
      this.log(`${arg} SourceBuffer updating on "updateend"`);
      return void this.blockUntilOpen(() => {
        this.shiftAndExecuteNext(arg);
      });
    }
    this.shiftAndExecuteNext(arg);
  }
  onSBUpdateError(arg, arg_2) {
    let local;
    const local_2 =
      (local = this.mediaSource) == null ? undefined : local.readyState;
    const local_3 = new Error(
      `${arg} SourceBuffer error. MediaSource readyState: ${local_2}`,
    );
    this.error(`${local_3.message}`, arg_2);
    this.hls.trigger(local_c4934a06.ERROR, {
      type: local_60b2d885.MEDIA_ERROR,
      details: local_61de2a22.BUFFER_APPENDING_ERROR,
      sourceBufferName: arg,
      error: local_3,
      fatal: false,
    });
    const local_4 = this.currentOp(arg);
    if (local_4) {
      local_4.onError(local_3);
    }
  }
  updateTimestampOffset(arg, arg_2, arg_3, arg_4, arg_5, arg_6) {
    const local = arg_2 - arg.timestampOffset;
    if (Math.abs(local) >= arg_3) {
      this.log(
        `Updating ${arg_4} SourceBuffer timestampOffset to ${arg_2} (sn: ${arg_5} cc: ${arg_6})`,
      );
      arg.timestampOffset = arg_2;
    }
  }
  removeExecutor(arg, arg_2, arg_3) {
    const { media: local, mediaSource: local_2 } = this;
    const local_3 = this.tracks[arg];
    const local_4 = local_3 == null ? undefined : local_3.buffer;
    if (!local || !local_2 || !local_4) {
      throw new Error(
        `Attempting to remove from the ${arg} SourceBuffer, but it does not exist`,
      );
    }
    const local_5 = local_2369c5e7(local.duration) ? local.duration : Infinity;
    const local_6 = local_2369c5e7(local_2.duration)
      ? local_2.duration
      : Infinity;
    const local_7 = Math.max(0, arg_2);
    let local_8;
    if (local_7 >= local_6) {
      if (!((local_8 = this.currentOp(arg)) == null)) {
        local_8.onComplete();
      }
      return void this.shiftAndExecuteNext(arg);
    }
    const local_9 = Math.min(arg_3, local_5, local_6);
    if (!(local_9 > local_7) || (local_3.ending && !local_3.ended)) {
      throw new Error(
        `Cannot remove ${local_9 <= local_7 ? `invalid range (${local_7} >= ${local_9}) ` : ""}from the ${arg} SourceBuffer${local_3.ending ? " while track ending" : ""}`,
      );
    }
    local_3.ended = false;
    this.log(`Removing [${local_7},${local_9}] from the ${arg} SourceBuffer`);
    local_4.remove(local_7, local_9);
  }
  appendExecutor(arg, arg_2) {
    const local = this.tracks[arg_2];
    const local_2 = local == null ? undefined : local.buffer;
    if (!local_2) {
      throw new clazz_0573e838(
        `Attempting to append to the ${arg_2} SourceBuffer, but it does not exist`,
      );
    }
    local.ending = false;
    local.ended = false;
    if (this.hls.config.appendTimeout !== Infinity) {
      const local = this.calculateAppendTimeoutTime(local_2);
      local.bufferAppendTimeoutId = self.setTimeout(
        () => this.appendTimeoutHandler(arg_2, local_2, local),
        local,
      );
    }
    local_2.appendBuffer(arg);
  }
  appendTimeoutHandler(arg, arg_2, arg_3) {
    this.log(
      `Received timeout after ${arg_3}ms for append on ${arg} source buffer. Aborting and triggering error.`,
    );
    try {
      arg_2.abort();
    } catch (error) {
      this.log(`Failed to abort append on ${arg} source buffer after timeout.`);
    }
    const local = this.currentOp(arg);
    if (local) {
      local.onError(new Error(`${arg}-append-timeout`));
    }
  }
  calculateAppendTimeoutTime(arg) {
    let local = 10;
    if (this.details) {
      local = this.details.levelTargetDuration;
    }
    let local_2 = 2 * local * 1000;
    if (this.media === null) {
      return local_2;
    }
    const local_3 = clazz_dc3b02ac.bufferInfo(arg, this.media.currentTime, 0);
    if (local_3.len) {
      return (
        (local_2 = Math.max(1000 * local_3.len, local_2)),
        Math.max(this.hls.config.appendTimeout, local_2)
      );
    }
    return local_2;
  }
  blockUntilOpen(arg) {
    if (this.isUpdating() || this.isQueued()) {
      this.blockBuffers(arg).catch((arg) => {
        this.warn(`SourceBuffer blocked callback ${arg}`);
        this.stepOperationQueue(this.sourceBufferTypes);
      });
    } else {
      try {
        arg();
      } catch (error) {
        this.warn(
          `Callback run without blocking ${this.operationQueue} ${error}`,
        );
      }
    }
  }
  isUpdating() {
    return this.sourceBuffers.some(([arg, arg_2]) => arg && arg_2.updating);
  }
  isQueued() {
    return this.sourceBuffers.some(([arg]) => arg && !!this.currentOp(arg));
  }
  isPending(arg) {
    return !!arg && !arg.buffer;
  }
  isAudioBlocked() {
    let local;
    return (
      ((local = this.currentOp("audio")) == null ? undefined : local.label) ===
      "block-audio"
    );
  }
  isAudioBlocking() {
    return !!this.operationQueue && this.operationQueue.audioBlocking();
  }
  blockBuffers(arg, arg_2 = this.sourceBufferTypes) {
    if (!arg_2.length) {
      this.log("Blocking operation requested, but no SourceBuffers exist");
      return Promise.resolve().then(arg);
    }
    const { operationQueue: local } = this;
    const local_2 =
      arg_2.length === 2 && this.isAudioBlocking()
        ? [this.appendBlocker("video")]
        : arg_2.map((arg) => this.appendBlocker(arg));
    return Promise.all(local_2).then((arg) => {
      if (local === this.operationQueue) {
        arg();
        this.stepOperationQueue(this.sourceBufferTypes);
      }
    });
  }
  stepOperationQueue(arg) {
    arg.forEach((arg) => {
      var local;
      const local_2 =
        (local = this.tracks[arg]) == null ? undefined : local.buffer;
      if (!(
        !local_2 ||
        local_2.updating ||
        (arg === "audio" && this.isAudioBlocked())
      )) {
        this.shiftAndExecuteNext(arg);
      }
    });
  }
  append(arg, arg_2, arg_3) {
    if (this.operationQueue) {
      this.operationQueue.append(arg, arg_2, arg_3);
    }
  }
  insertNext(arg, arg_2) {
    if (this.operationQueue) {
      this.operationQueue.insertNext(arg, arg_2);
    }
  }
  appendBlocker(arg) {
    if (this.operationQueue) {
      return this.operationQueue.appendBlocker(arg);
    }
  }
  currentOp(arg) {
    if (this.operationQueue) {
      return this.operationQueue.current(arg);
    }
    return null;
  }
  executeNext(arg) {
    if (arg && this.operationQueue) {
      this.operationQueue.executeNext(arg);
    }
  }
  shiftAndExecuteNext(arg) {
    if (this.operationQueue) {
      this.operationQueue.shiftAndExecuteNext(arg);
    }
  }
  get pendingTrackCount() {
    return Object.keys(this.tracks).reduce(
      (arg, arg_2) => arg + (this.isPending(this.tracks[arg_2]) ? 1 : 0),
      0,
    );
  }
  get sourceBufferCount() {
    return this.sourceBuffers.reduce(
      (arg, [arg_2]) => arg + (arg_2 ? 1 : 0),
      0,
    );
  }
  get sourceBufferTypes() {
    return this.sourceBuffers.map(([arg]) => arg).filter((arg) => !!arg);
  }
  addBufferListener(arg, arg_2, arg_3) {
    const local = this.tracks[arg];
    if (!local) {
      return;
    }
    const local_2 = local.buffer;
    if (!local_2) {
      return;
    }
    const local_3 = arg_3.bind(this, arg);
    local.listeners.push({
      event: arg_2,
      listener: local_3,
    });
    fn_6812a857(local_2, arg_2, local_3);
  }
  removeBufferListeners(arg) {
    const local = this.tracks[arg];
    if (!local) {
      return;
    }
    const local_2 = local.buffer;
    if (local_2) {
      local.listeners.forEach((arg) => {
        fn_658a9be7(local_2, arg.event, arg.listener);
      });
      local.listeners.length = 0;
    }
  }
}
function fn_76e5fcfc(arg) {
  const local = arg.querySelectorAll("source");
  Array.prototype.slice.call(local).forEach((arg) => {
    arg.removeChild(arg);
  });
}
function fn_7ea70294(arg) {
  if (arg === "audio") {
    return 1;
  }
  return 0;
}
function fn_93277b2c(arg, arg_2) {
  return `${arg ? "" : " - triggering recovery"}${arg_2 ? ` with HTMLMediaElement Error: ${arg_2.message}` : ""}`;
}
function fn_de3daadf(arg) {
  return `${arg.type}_${arg.sn}_${arg.level}`;
}
function fn_33c1b557(arg, arg_2) {
  const { start: local, end: local_2 } = arg_2;
  let local_3 = 0;
  for (let local = 0; local < arg.length; local++) {
    const local = arg[local];
    if (local.start >= local_2) {
      break;
    }
    const local_2 = Math.max(local, local.start);
    const local_3 = Math.min(local_2, local.end);
    if (local_3 > local_2) {
      local_3 += local_3 - local_2;
    }
  }
  return local_3;
}
function fn_e385c9c8(arg, arg_2) {
  return arg_2.duration - arg <= 0.001;
}
export class clazz_ccfc43e8 {
  constructor(arg) {
    this.hls = null;
    this.autoLevelCapping = undefined;
    this.media = undefined;
    this.restrictedLevels = undefined;
    this.timer = undefined;
    this.observer = undefined;
    this.clientRect = undefined;
    this.streamController = undefined;
    this.hls = arg;
    this.autoLevelCapping = Number.POSITIVE_INFINITY;
    this.media = null;
    this.restrictedLevels = [];
    this.clientRect = null;
    this.registerListeners();
  }
  setStreamController(arg) {
    this.streamController = arg;
  }
  destroy() {
    if (this.hls) {
      this.unregisterListener();
    }
    if (this.timer || this.observer) {
      this.stopCapping();
    }
    this.media = null;
    this.clientRect = null;
    this.hls = null;
    this.streamController = undefined;
  }
  registerListeners() {
    const { hls: local } = this;
    if (local) {
      local.on(
        local_c4934a06.FPS_DROP_LEVEL_CAPPING,
        this.onFpsDropLevelCapping,
        this,
      );
      local.on(local_c4934a06.MEDIA_ATTACHING, this.onMediaAttaching, this);
      local.on(local_c4934a06.MANIFEST_PARSED, this.onManifestParsed, this);
      local.on(local_c4934a06.LEVELS_UPDATED, this.onLevelsUpdated, this);
      local.on(local_c4934a06.BUFFER_CODECS, this.onBufferCodecs, this);
      local.on(local_c4934a06.MEDIA_DETACHING, this.onMediaDetaching, this);
    }
  }
  unregisterListener() {
    const { hls: local } = this;
    if (local) {
      local.off(
        local_c4934a06.FPS_DROP_LEVEL_CAPPING,
        this.onFpsDropLevelCapping,
        this,
      );
      local.off(local_c4934a06.MEDIA_ATTACHING, this.onMediaAttaching, this);
      local.off(local_c4934a06.MANIFEST_PARSED, this.onManifestParsed, this);
      local.off(local_c4934a06.LEVELS_UPDATED, this.onLevelsUpdated, this);
      local.off(local_c4934a06.BUFFER_CODECS, this.onBufferCodecs, this);
      local.off(local_c4934a06.MEDIA_DETACHING, this.onMediaDetaching, this);
    }
  }
  onFpsDropLevelCapping(arg, arg_2) {
    if (!this.hls) {
      return;
    }
    const local = this.hls.levels[arg_2.droppedLevel];
    if (this.isLevelAllowed(local)) {
      this.restrictedLevels.push({
        bitrate: local.bitrate,
        height: local.height,
        width: local.width,
      });
    }
  }
  onMediaAttaching(arg, arg_2) {
    const local = arg_2.media;
    this.clientRect = null;
    this.hls &&
      (local instanceof HTMLVideoElement
        ? ((this.media = local),
          this.hls.config.capLevelToPlayerSize && this.observe())
        : (this.media = null),
      (this.timer || this.observer) &&
        this.hls.levels.length > 1 &&
        this.detectPlayerSize());
  }
  onManifestParsed(arg, arg_2) {
    this.restrictedLevels = [];
    if (arg_2.video) {
      this.startCapping();
    }
  }
  onLevelsUpdated(arg, { levels: arg_2 }) {
    if (
      (this.timer || this.observer) &&
      local_2369c5e7(this.autoLevelCapping)
    ) {
      this.detectPlayerSize();
    } else if (
      this.observer === undefined &&
      this.timer === undefined &&
      arg_2.length > 1 &&
      arg_2.some((arg) => !!arg.videoCodec)
    ) {
      this.startCapping();
    }
  }
  onBufferCodecs(arg, arg_2) {
    if (arg_2.video) {
      this.startCapping();
    }
  }
  onMediaDetaching() {
    this.stopCapping();
    this.media = null;
  }
  detectPlayerSize() {
    if (this.media) {
      if (this.mediaHeight <= 0 || this.mediaWidth <= 0 || !this.hls) {
        return void (this.clientRect = null);
      }
      const local = this.hls.levels;
      if (local.length > 1) {
        const local = this.hls;
        const local_2 = this.getMaxLevel(local.length - 1);
        if (local_2 !== this.autoLevelCapping) {
          local.logger.log(
            `Setting autoLevelCapping to ${local_2}: ${local[local_2].height}p@${local[local_2].bitrate} for media ${this.mediaWidth}x${this.mediaHeight}`,
          );
        }
        local.autoLevelCapping = local_2;
        if (
          local.autoLevelEnabled &&
          local.autoLevelCapping > this.autoLevelCapping &&
          this.streamController
        ) {
          this.streamController.nextLevelSwitch();
        }
        this.autoLevelCapping = local.autoLevelCapping;
      } else {
        if (local.length === 1) {
          this.stopCapping();
        }
      }
    }
  }
  getMaxLevel(arg) {
    if (!this.hls) {
      return -1;
    }
    const local = this.hls.levels;
    if (!local.length) {
      return -1;
    }
    const local_2 = local.filter(
      (arg, arg_2) => this.isLevelAllowed(arg) && arg_2 <= arg,
    );
    if (!this.observer) {
      this.clientRect = null;
    }
    return clazz_ccfc43e8.getMaxLevelByMediaSize(
      local_2,
      this.mediaWidth,
      this.mediaHeight,
    );
  }
  observe() {
    const local = self.ResizeObserver;
    if (local) {
      this.observer = new local((arg) => {
        var local;
        const local_2 =
          (local = arg[0]) == null ? undefined : local.contentRect;
        if (local_2) {
          this.clientRect = local_2;
          this.detectPlayerSize();
        }
      });
    }
    if (this.observer && this.media) {
      this.observer.observe(this.media);
    }
  }
  startCapping() {
    let local;
    if (!(
      this.timer ||
      this.observer ||
      (local = this.hls) == null ||
      !local.config.capLevelToPlayerSize
    )) {
      self.clearInterval(this.timer);
      this.timer = undefined;
      this.autoLevelCapping = Number.POSITIVE_INFINITY;
      this.observe();
      if (!this.observer) {
        this.timer = self.setInterval(this.detectPlayerSize.bind(this), 1000);
      }
      this.detectPlayerSize();
    }
  }
  stopCapping() {
    this.restrictedLevels = [];
    this.autoLevelCapping = Number.POSITIVE_INFINITY;
    if (this.timer) {
      self.clearInterval(this.timer);
      this.timer = undefined;
    }
    if (this.observer) {
      this.observer.disconnect();
      this.observer = undefined;
    }
  }
  getDimensions() {
    if (this.clientRect) {
      return this.clientRect;
    }
    const local = this.media;
    const local_2 = {
      width: 0,
      height: 0,
    };
    if (local) {
      const local = local.getBoundingClientRect();
      local_2.width = local.width;
      local_2.height = local.height;
      if (!(local_2.width || local_2.height)) {
        local_2.width = local.right - local.left || local.width || 0;
        local_2.height = local.bottom - local.top || local.height || 0;
      }
    }
    this.clientRect = local_2;
    return local_2;
  }
  get mediaWidth() {
    return this.getDimensions().width * this.contentScaleFactor;
  }
  get mediaHeight() {
    return this.getDimensions().height * this.contentScaleFactor;
  }
  get contentScaleFactor() {
    let local = 1;
    if (!this.hls) {
      return local;
    }
    const { ignoreDevicePixelRatio: local_2, maxDevicePixelRatio: local_3 } =
      this.hls.config;
    if (!local_2) {
      try {
        local = self.devicePixelRatio;
      } catch (error) {}
    }
    return Math.min(local, local_3);
  }
  isLevelAllowed(arg) {
    return !this.restrictedLevels.some(
      (arg) =>
        arg.bitrate === arg.bitrate &&
        arg.width === arg.width &&
        arg.height === arg.height,
    );
  }
  static getMaxLevelByMediaSize(arg, arg_2, arg_3) {
    if (arg == null || !arg.length) {
      return -1;
    }
    let local = arg.length - 1;
    const local_2 = Math.max(arg_2, arg_3);
    for (let local = 0; local < arg.length; local += 1) {
      const local = arg[local];
      if (
        (local.width >= local_2 || local.height >= local_2) &&
        ((local_3 = local),
        !(local_4 = arg[local + 1]) ||
          local_3.width !== local_4.width ||
          local_3.height !== local_4.height)
      ) {
        local = local;
        break;
      }
    }
    var local_3;
    var local_4;
    return local;
  }
}
export class clazz_17d63b56 extends clazz_2681b65c {
  constructor(arg) {
    super("content-steering", arg.logger);
    this.hls = undefined;
    this.loader = null;
    this.uri = null;
    this.pathwayId = ".";
    this._pathwayPriority = null;
    this.timeToLoad = 300;
    this.reloadTimer = -1;
    this.updated = 0;
    this.started = false;
    this.enabled = true;
    this.levels = null;
    this.audioTracks = null;
    this.subtitleTracks = null;
    this.penalizedPathways = {};
    this.hls = arg;
    this.registerListeners();
  }
  registerListeners() {
    const local = this.hls;
    local.on(local_c4934a06.MANIFEST_LOADING, this.onManifestLoading, this);
    local.on(local_c4934a06.MANIFEST_LOADED, this.onManifestLoaded, this);
    local.on(local_c4934a06.MANIFEST_PARSED, this.onManifestParsed, this);
    local.on(local_c4934a06.ERROR, this.onError, this);
  }
  unregisterListeners() {
    const local = this.hls;
    if (local) {
      local.off(local_c4934a06.MANIFEST_LOADING, this.onManifestLoading, this);
      local.off(local_c4934a06.MANIFEST_LOADED, this.onManifestLoaded, this);
      local.off(local_c4934a06.MANIFEST_PARSED, this.onManifestParsed, this);
      local.off(local_c4934a06.ERROR, this.onError, this);
    }
  }
  pathways() {
    return (this.levels || []).reduce((arg, arg_2) => {
      if (-1 === arg.indexOf(arg_2.pathwayId)) {
        arg.push(arg_2.pathwayId);
      }
      return arg;
    }, []);
  }
  get pathwayPriority() {
    return this._pathwayPriority;
  }
  set pathwayPriority(arg) {
    this.updatePathwayPriority(arg);
  }
  startLoad() {
    this.started = true;
    this.clearTimeout();
    if (this.enabled && this.uri) {
      if (this.updated) {
        const local =
          1000 * this.timeToLoad - (performance.now() - this.updated);
        if (local > 0) {
          return void this.scheduleRefresh(this.uri, local);
        }
      }
      this.loadSteeringManifest(this.uri);
    }
  }
  stopLoad() {
    this.started = false;
    if (this.loader) {
      this.loader.destroy();
      this.loader = null;
    }
    this.clearTimeout();
  }
  clearTimeout() {
    if (-1 !== this.reloadTimer) {
      self.clearTimeout(this.reloadTimer);
      this.reloadTimer = -1;
    }
  }
  destroy() {
    this.unregisterListeners();
    this.stopLoad();
    this.hls = null;
    this.levels = null;
    this.audioTracks = null;
    this.subtitleTracks = null;
  }
  removeLevel(arg) {
    const local = this.levels;
    if (local) {
      this.levels = local.filter((arg) => arg !== arg);
    }
  }
  onManifestLoading() {
    this.stopLoad();
    this.enabled = true;
    this.timeToLoad = 300;
    this.updated = 0;
    this.uri = null;
    this.pathwayId = ".";
    this.levels = null;
    this.audioTracks = null;
    this.subtitleTracks = null;
  }
  onManifestLoaded(arg, arg_2) {
    const { contentSteering: local } = arg_2;
    if (local !== null) {
      this.pathwayId = local.pathwayId;
      this.uri = local.uri;
      if (this.started) {
        this.startLoad();
      }
    }
  }
  onManifestParsed(arg, arg_2) {
    this.audioTracks = arg_2.audioTracks;
    this.subtitleTracks = arg_2.subtitleTracks;
  }
  onError(arg, arg_2) {
    const { errorAction: local } = arg_2;
    if (
      (local == null ? undefined : local.action) ===
        local_58bcf8ef.SendAlternateToPenaltyBox &&
      local.flags & local_58bcf8ef_2.MoveAllAlternatesMatchingHost
    ) {
      const local = this.levels;
      let local_2 = this._pathwayPriority;
      let local_3 = this.pathwayId;
      if (arg_2.context) {
        const {
          groupId: local,
          pathwayId: local_2,
          type: local_3,
        } = arg_2.context;
        if (local && local) {
          local_3 = this.getPathwayForGroupId(local, local_3, local_3);
        } else if (local_2) {
          local_3 = local_2;
        }
      }
      if (!(local_3 in this.penalizedPathways)) {
        this.penalizedPathways[local_3] = performance.now();
      }
      if (!local_2 && local) {
        local_2 = this.pathways();
      }
      if (local_2 && local_2.length > 1) {
        this.updatePathwayPriority(local_2);
        local.resolved = this.pathwayId !== local_3;
        if (!(
          local.resolved ||
          (arg_2.details === local_61de2a22.BUFFER_APPEND_ERROR && !arg_2.fatal)
        )) {
          this.warn(
            `Could not resolve ${arg_2.details} ("${arg_2.error.message}") with content-steering for Pathway: ${local_3} levels: ${local ? local.length : local} priorities: ${local_85bd9a02(local_2)} penalized: ${local_85bd9a02(this.penalizedPathways)}`,
          );
        }
      }
    }
  }
  filterParsedLevels(arg) {
    this.levels = arg;
    let local = this.getLevelsForPathway(this.pathwayId);
    if (local.length === 0) {
      const local = arg[0].pathwayId;
      this.log(
        `No levels found in Pathway ${this.pathwayId}. Setting initial Pathway to "${local}"`,
      );
      local = this.getLevelsForPathway(local);
      this.pathwayId = local;
    }
    if (local.length !== arg.length) {
      this.log(
        `Found ${local.length}/${arg.length} levels in Pathway "${this.pathwayId}"`,
      );
    }
    return local;
  }
  getLevelsForPathway(arg) {
    if (this.levels === null) {
      return [];
    }
    return this.levels.filter((arg) => arg === arg.pathwayId);
  }
  updatePathwayPriority(arg) {
    let local;
    this._pathwayPriority = arg;
    const local_2 = this.penalizedPathways;
    const local_3 = performance.now();
    Object.keys(local_2).forEach((arg) => {
      local_3 - local_2[arg] > 300000 && delete local_2[arg];
    });
    for (let local = 0; local < arg.length; local++) {
      const local = arg[local];
      if (local in local_2) {
        continue;
      }
      if (local === this.pathwayId) {
        return;
      }
      const local_2 = this.hls.nextLoadLevel;
      const local_3 = this.hls.levels[local_2];
      local = this.getLevelsForPathway(local);
      if (local.length > 0) {
        this.log(`Setting Pathway to "${local}"`);
        this.pathwayId = local;
        fn_83ec849a(local);
        this.hls.trigger(local_c4934a06.LEVELS_UPDATED, {
          levels: local,
        });
        const local = this.hls.levels[local_2];
        if (local_3 && local && this.levels) {
          if (
            local.attrs["STABLE-VARIANT-ID"] !==
              local_3.attrs["STABLE-VARIANT-ID"] &&
            local.bitrate !== local_3.bitrate
          ) {
            this.log(
              `Unstable Pathways change from bitrate ${local_3.bitrate} to ${local.bitrate}`,
            );
          }
          this.hls.nextLoadLevel = local_2;
        }
        break;
      }
    }
  }
  getPathwayForGroupId(arg, arg_2, arg_3) {
    const local = this.getLevelsForPathway(arg_3).concat(this.levels || []);
    for (let local = 0; local < local.length; local++) {
      if (
        (arg_2 === local_b4eba26e.AUDIO_TRACK &&
          local[local].hasAudioGroup(arg)) ||
        (arg_2 === local_b4eba26e.SUBTITLE_TRACK &&
          local[local].hasSubtitleGroup(arg))
      ) {
        return local[local].pathwayId;
      }
    }
    return arg_3;
  }
  clonePathways(arg) {
    const local = this.levels;
    if (!local) {
      return;
    }
    const local_2 = {};
    const local_3 = {};
    arg.forEach((arg) => {
      const { ID: local, "BASE-ID": local_2, "URI-REPLACEMENT": local_3 } = arg;
      if (local.some((arg) => arg.pathwayId === local)) {
        return;
      }
      const local_4 = this.getLevelsForPathway(local_2).map((arg) => {
        const local = new clazz_21be8d7f(arg.attrs);
        local["PATHWAY-ID"] = local;
        const local_2 = local.AUDIO && `${local.AUDIO}_clone_${local}`;
        const local_3 = local.SUBTITLES && `${local.SUBTITLES}_clone_${local}`;
        if (local_2) {
          local_2[local.AUDIO] = local_2;
          local.AUDIO = local_2;
        }
        if (local_3) {
          local_3[local.SUBTITLES] = local_3;
          local.SUBTITLES = local_3;
        }
        const local_4 = fn_3f5a5693(
          arg.uri,
          local["STABLE-VARIANT-ID"],
          "PER-VARIANT-URIS",
          local_3,
        );
        const local_5 = new clazz_2a346305({
          attrs: local,
          audioCodec: arg.audioCodec,
          bitrate: arg.bitrate,
          height: arg.height,
          name: arg.name,
          url: local_4,
          videoCodec: arg.videoCodec,
          width: arg.width,
        });
        if (arg.audioGroups) {
          for (let local = 1; local < arg.audioGroups.length; local++) {
            local_5.addGroupId(
              "audio",
              `${arg.audioGroups[local]}_clone_${local}`,
            );
          }
        }
        if (arg.subtitleGroups) {
          for (let local = 1; local < arg.subtitleGroups.length; local++) {
            local_5.addGroupId(
              "text",
              `${arg.subtitleGroups[local]}_clone_${local}`,
            );
          }
        }
        return local_5;
      });
      local.push(...local_4);
      fn_6ff6cba4(this.audioTracks, local_2, local_3, local);
      fn_6ff6cba4(this.subtitleTracks, local_3, local_3, local);
    });
  }
  loadSteeringManifest(arg) {
    const local = this.hls.config;
    const local_2 = local.loader;
    let local_3;
    if (this.loader) {
      this.loader.destroy();
    }
    this.loader = new local_2(local);
    try {
      local_3 = new self.URL(arg);
    } catch (error) {
      this.enabled = false;
      return void this.log(`Failed to parse Steering Manifest URI: ${arg}`);
    }
    if (local_3.protocol !== "data:") {
      const local =
        0 | (this.hls.bandwidthEstimate || local.abrEwmaDefaultEstimate);
      fn_ecbdd831(local_3, "_HLS_pathway", this.pathwayId);
      fn_ecbdd831(local_3, "_HLS_throughput", "" + local);
    }
    const local_4 = {
      type: local_b4eba26e.STEERING_MANIFEST,
      responseType: "json",
      url: local_3.href,
    };
    const local_5 = local.steeringManifestLoadPolicy.default;
    const local_6 = local_5.errorRetry || local_5.timeoutRetry || {};
    const local_7 = {
      loadPolicy: local_5,
      timeout: local_5.maxLoadTimeMs,
      maxRetry: local_6.maxNumRetry || 0,
      retryDelay: local_6.retryDelayMs || 0,
      maxRetryDelay: local_6.maxRetryDelayMs || 0,
    };
    const local_8 = {
      onSuccess: (arg, arg_2, arg_3, arg_4) => {
        this.log(`Loaded steering manifest: "${local_3}"`);
        const local = arg.data;
        if ((local == null ? undefined : local.VERSION) !== 1) {
          return void this.log(
            `Steering VERSION ${local.VERSION} not supported!`,
          );
        }
        this.updated = performance.now();
        this.timeToLoad = local.TTL;
        const {
          "RELOAD-URI": local_2,
          "PATHWAY-CLONES": local_3,
          "PATHWAY-PRIORITY": local_4,
        } = local;
        if (local_2) {
          try {
            this.uri = new self.URL(local_2, local_3).href;
          } catch (error) {
            this.enabled = false;
            return void this.log(
              `Failed to parse Steering Manifest RELOAD-URI: ${local_2}`,
            );
          }
        }
        this.scheduleRefresh(this.uri || arg_3.url);
        if (local_3) {
          this.clonePathways(local_3);
        }
        const local_5 = {
          steeringManifest: local,
          url: local_3.toString(),
        };
        this.hls.trigger(local_c4934a06.STEERING_MANIFEST_LOADED, local_5);
        if (local_4) {
          this.updatePathwayPriority(local_4);
        }
      },
      onError: (arg, arg_2, arg_3, arg_4) => {
        this.log(
          `Error loading steering manifest: ${arg.code} ${arg.text} (${arg_2.url})`,
        );
        this.stopLoad();
        if (arg.code === 410) {
          this.enabled = false;
          return void this.log(
            `Steering manifest ${arg_2.url} no longer available`,
          );
        }
        let local = 1000 * this.timeToLoad;
        if (arg.code !== 429) {
          this.scheduleRefresh(this.uri || arg_2.url, local);
        } else {
          const local = this.loader;
          if (
            typeof (local == null ? undefined : local.getResponseHeader) ===
            "function"
          ) {
            const local = local.getResponseHeader("Retry-After");
            if (local) {
              local = 1000 * parseFloat(local);
            }
          }
          this.log(`Steering manifest ${arg_2.url} rate limited`);
        }
      },
      onTimeout: (arg, arg_2, arg_3) => {
        this.log(`Timeout loading steering manifest (${arg_2.url})`);
        this.scheduleRefresh(this.uri || arg_2.url);
      },
    };
    this.log(`Requesting steering manifest: ${local_3}`);
    this.loader.load(local_4, local_7, local_8);
  }
  scheduleRefresh(arg, arg_2 = 1000 * this.timeToLoad) {
    this.clearTimeout();
    this.reloadTimer = self.setTimeout(() => {
      var local;
      const local_2 = (local = this.hls) == null ? undefined : local.media;
      if (!local_2 || local_2.ended) {
        this.scheduleRefresh(arg, 1000 * this.timeToLoad);
      } else {
        this.loadSteeringManifest(arg);
      }
    }, arg_2);
  }
}
function fn_6ff6cba4(arg, arg_2, arg_3, arg_4) {
  if (arg) {
    Object.keys(arg_2).forEach((arg) => {
      const local = arg
        .filter((arg) => arg.groupId === arg)
        .map((arg) => {
          const local = {
            ...arg,
          };
          local.details = undefined;
          local.attrs = new clazz_21be8d7f(local.attrs);
          local.url = local.attrs.URI = fn_3f5a5693(
            arg.url,
            arg.attrs["STABLE-RENDITION-ID"],
            "PER-RENDITION-URIS",
            arg_3,
          );
          local.groupId = local.attrs["GROUP-ID"] = arg_2[arg];
          local.attrs["PATHWAY-ID"] = arg_4;
          return local;
        });
      arg.push(...local);
    });
  }
}
function fn_3f5a5693(arg, arg_2, arg_3, arg_4) {
  if (arg_2) {
    const { [arg_3]: local } = arg_4;
    if (local) {
      const local = local[arg_2];
      if (local) {
        return local;
      }
    }
  }
  const { HOST: local, PARAMS: local_2 } = arg_4;
  const local_3 = new self.URL(arg);
  if (local) {
    local_3.hostname = local;
  }
  if (local_2) {
    Object.keys(local_2)
      .sort()
      .forEach((arg) => {
        if (arg) {
          fn_ecbdd831(local_3, arg, local_2[arg]);
        }
      });
  }
  return local_3.href;
}
export class clazz_0a824cfe {
  constructor(arg) {
    this.hls = undefined;
    this.isVideoPlaybackQualityAvailable = false;
    this.timer = undefined;
    this.media = null;
    this.lastTime = undefined;
    this.lastDroppedFrames = 0;
    this.lastDecodedFrames = 0;
    this.streamController = undefined;
    this.hls = arg;
    this.registerListeners();
  }
  setStreamController(arg) {
    this.streamController = arg;
  }
  registerListeners() {
    this.hls.on(local_c4934a06.MEDIA_ATTACHING, this.onMediaAttaching, this);
    this.hls.on(local_c4934a06.MEDIA_DETACHING, this.onMediaDetaching, this);
  }
  unregisterListeners() {
    this.hls.off(local_c4934a06.MEDIA_ATTACHING, this.onMediaAttaching, this);
    this.hls.off(local_c4934a06.MEDIA_DETACHING, this.onMediaDetaching, this);
  }
  destroy() {
    if (this.timer) {
      clearInterval(this.timer);
    }
    this.unregisterListeners();
    this.isVideoPlaybackQualityAvailable = false;
    this.media = null;
  }
  onMediaAttaching(arg, arg_2) {
    const local = this.hls.config;
    if (local.capLevelOnFPSDrop) {
      const local =
        arg_2.media instanceof self.HTMLVideoElement ? arg_2.media : null;
      this.media = local;
      if (local && typeof local.getVideoPlaybackQuality === "function") {
        this.isVideoPlaybackQualityAvailable = true;
      }
      self.clearInterval(this.timer);
      this.timer = self.setInterval(
        this.checkFPSInterval.bind(this),
        local.fpsDroppedMonitoringPeriod,
      );
    }
  }
  onMediaDetaching() {
    this.media = null;
  }
  checkFPS(arg, arg_2, arg_3) {
    const local = performance.now();
    if (arg_2) {
      if (this.lastTime) {
        const local = local - this.lastTime;
        const local_2 = arg_3 - this.lastDroppedFrames;
        const local_3 = arg_2 - this.lastDecodedFrames;
        const local_4 = (1000 * local_2) / local;
        const local_5 = this.hls;
        local_5.trigger(local_c4934a06.FPS_DROP, {
          currentDropped: local_2,
          currentDecoded: local_3,
          totalDroppedFrames: arg_3,
        });
        if (
          local_4 > 0 &&
          local_2 > local_5.config.fpsDroppedMonitoringThreshold * local_3
        ) {
          let local = local_5.currentLevel;
          local_5.logger.warn(
            `drop FPS ratio greater than max allowed value for currentLevel: ${local}`,
          );
          if (
            local > 0 &&
            (-1 === local_5.autoLevelCapping ||
              local_5.autoLevelCapping >= local)
          ) {
            local -= 1;
            local_5.trigger(local_c4934a06.FPS_DROP_LEVEL_CAPPING, {
              level: local,
              droppedLevel: local_5.currentLevel,
            });
            local_5.autoLevelCapping = local;
            this.streamController.nextLevelSwitch();
          }
        }
      }
      this.lastTime = local;
      this.lastDroppedFrames = arg_3;
      this.lastDecodedFrames = arg_2;
    }
  }
  checkFPSInterval() {
    const local = this.media;
    if (local) {
      if (this.isVideoPlaybackQualityAvailable) {
        const local = local.getVideoPlaybackQuality();
        this.checkFPS(local, local.totalVideoFrames, local.droppedVideoFrames);
      } else {
        this.checkFPS(
          local,
          local.webkitDecodedFrameCount,
          local.webkitDroppedFrameCount,
        );
      }
    }
  }
}
let local_657db3b7_13;
const local_e3981bba_2 = {
  exports: {},
};
if (!local_657db3b7_13) {
  local_657db3b7_13 = 1;
  (function (arg) {
    const local = Object.prototype.hasOwnProperty;
    let local_2 = "~";
    function fn() {}
    function fn_2(arg, arg_2, arg_3) {
      this.fn = arg;
      this.context = arg_2;
      this.once = arg_3 || false;
    }
    function fn_3(arg, arg_2, arg_3, arg_4, arg_5) {
      if (typeof arg_3 !== "function") {
        throw new TypeError("The listener must be a function");
      }
      const local = new fn_2(arg_3, arg_4 || arg, arg_5);
      const local_2 = local_2 ? local_2 + arg_2 : arg_2;
      if (arg._events[local_2]) {
        if (arg._events[local_2].fn) {
          arg._events[local_2] = [arg._events[local_2], local];
        } else {
          arg._events[local_2].push(local);
        }
      } else {
        arg._events[local_2] = local;
        arg._eventsCount++;
      }
      return arg;
    }
    function fn_4(arg, arg_2) {
      if (--arg._eventsCount == 0) {
        arg._events = new fn();
      } else {
        delete arg._events[arg_2];
      }
    }
    class clazz {
      constructor() {
        this._events = new fn();
        this._eventsCount = 0;
      }
      eventNames() {
        let local;
        let local_2;
        const local_3 = [];
        if (this._eventsCount === 0) {
          return local_3;
        }
        for (local_2 in (local = this._events)) {
          if (local.call(local, local_2)) {
            local_3.push(local_2 ? local_2.slice(1) : local_2);
          }
        }
        if (Object.getOwnPropertySymbols) {
          return local_3.concat(Object.getOwnPropertySymbols(local));
        }
        return local_3;
      }
      listeners(arg) {
        const local = local_2 ? local_2 + arg : arg;
        const local_2 = this._events[local];
        if (!local_2) {
          return [];
        }
        if (local_2.fn) {
          return [local_2.fn];
        }
        for (
          var local_3 = 0,
            local_4 = local_2.length,
            local_5 = new Array(local_4);
          local_3 < local_4;
          local_3++
        ) {
          local_5[local_3] = local_2[local_3].fn;
        }
        return local_5;
      }
      listenerCount(arg) {
        const local = local_2 ? local_2 + arg : arg;
        const local_2 = this._events[local];
        if (local_2) {
          if (local_2.fn) {
            return 1;
          }
          return local_2.length;
        }
        return 0;
      }
      emit(arg, arg_2, arg_3, arg_4, arg_5, arg_6) {
        const local = local_2 ? local_2 + arg : arg;
        if (!this._events[local]) {
          return false;
        }
        let local_2;
        let local_3;
        const local_4 = this._events[local];
        const local_5 = arguments.length;
        if (local_4.fn) {
          if (local_4.once) {
            this.removeListener(arg, local_4.fn, undefined, true);
          }
          switch (local_5) {
            case 1:
              local_4.fn.call(local_4.context);
              return true;
            case 2:
              local_4.fn.call(local_4.context, arg_2);
              return true;
            case 3:
              local_4.fn.call(local_4.context, arg_2, arg_3);
              return true;
            case 4:
              local_4.fn.call(local_4.context, arg_2, arg_3, arg_4);
              return true;
            case 5:
              local_4.fn.call(local_4.context, arg_2, arg_3, arg_4, arg_5);
              return true;
            case 6:
              local_4.fn.call(
                local_4.context,
                arg_2,
                arg_3,
                arg_4,
                arg_5,
                arg_6,
              );
              return true;
          }
          local_3 = 1;
          for (local_2 = new Array(local_5 - 1); local_3 < local_5; local_3++) {
            local_2[local_3 - 1] = arguments[local_3];
          }
          local_4.fn.apply(local_4.context, local_2);
        } else {
          let local;
          const local_2 = local_4.length;
          for (local_3 = 0; local_3 < local_2; local_3++) {
            if (local_4[local_3].once) {
              this.removeListener(arg, local_4[local_3].fn, undefined, true);
            }
            switch (local_5) {
              case 1:
                local_4[local_3].fn.call(local_4[local_3].context);
                break;
              case 2:
                local_4[local_3].fn.call(local_4[local_3].context, arg_2);
                break;
              case 3:
                local_4[local_3].fn.call(
                  local_4[local_3].context,
                  arg_2,
                  arg_3,
                );
                break;
              case 4:
                local_4[local_3].fn.call(
                  local_4[local_3].context,
                  arg_2,
                  arg_3,
                  arg_4,
                );
                break;
              default:
                if (!local_2) {
                  local = 1;
                  for (
                    local_2 = new Array(local_5 - 1);
                    local < local_5;
                    local++
                  ) {
                    local_2[local - 1] = arguments[local];
                  }
                }
                local_4[local_3].fn.apply(local_4[local_3].context, local_2);
            }
          }
        }
        return true;
      }
      on(arg, arg_2, arg_3) {
        return fn_3(this, arg, arg_2, arg_3, false);
      }
      once(arg, arg_2, arg_3) {
        return fn_3(this, arg, arg_2, arg_3, true);
      }
      removeListener(arg, arg_2, arg_3, arg_4) {
        const local = local_2 ? local_2 + arg : arg;
        if (!this._events[local]) {
          return this;
        }
        if (!arg_2) {
          fn_4(this, local);
          return this;
        }
        const local_2 = this._events[local];
        if (local_2.fn) {
          if (!(
            local_2.fn !== arg_2 ||
            (arg_4 && !local_2.once) ||
            (arg_3 && local_2.context !== arg_3)
          )) {
            fn_4(this, local);
          }
        } else {
          const local = [];
          for (
            let local = 0, local_2 = local_2.length;
            local < local_2;
            local++
          ) {
            if (
              local_2[local].fn !== arg_2 ||
              (arg_4 && !local_2[local].once) ||
              (arg_3 && local_2[local].context !== arg_3)
            ) {
              local.push(local_2[local]);
            }
          }
          if (local.length) {
            this._events[local] = local.length === 1 ? local[0] : local;
          } else {
            fn_4(this, local);
          }
        }
        return this;
      }
      removeAllListeners(arg) {
        let local;
        if (arg) {
          local = local_2 ? local_2 + arg : arg;
          if (this._events[local]) {
            fn_4(this, local);
          }
        } else {
          this._events = new fn();
          this._eventsCount = 0;
        }
        return this;
      }
    }
    if (Object.create) {
      fn.prototype = Object.create(null);
      if (!new fn().__proto__) {
        local_2 = false;
      }
    }
    clazz.prototype.off = clazz.prototype.removeListener;
    clazz.prototype.addListener = clazz.prototype.on;
    clazz.prefixed = local_2;
    clazz.EventEmitter = clazz;
    arg.exports = clazz;
  })(local_e3981bba_2);
}
const local_2cae01a0 = local_e3981bba_2.exports;
const local_d95e5548 = fn_92cbbf99(local_2cae01a0);
function fn_23b7bf6e(arg, arg_2) {
  const local = fn_7853fd14(arg.main);
  if (local && local.start <= arg_2) {
    return local;
  }
  const local_2 = fn_7853fd14(arg.audio);
  if (local_2 && local_2.start <= arg_2) {
    return local_2;
  }
  return null;
}
function fn_7853fd14(arg) {
  if (!arg) {
    return null;
  }
  switch (arg.state) {
    case local_8170f891.IDLE:
    case local_8170f891.STOPPED:
    case local_8170f891.ENDED:
    case local_8170f891.ERROR:
      return null;
  }
  return arg.frag;
}
function fn_425fe238(arg, arg_2) {
  return (
    arg_2.getAppendedFrag(arg, local_979dabf5.MAIN) ||
    arg_2.getPartialFragment(arg)
  );
}
function fn_6c616b89(arg, arg_2, arg_3, arg_4) {
  arg_4.latestLevelDetails;
  fn_425fe238(arg_2, arg_3);
  arg_4.config;
}
export let local_d7116d14 = {
  audioId3: "org.id3",
  dateRange: "com.apple.quicktime.HLS",
  emsg: "https://aomedia.org/emsg/ID3",
  misbklv: "urn:misb:KLV:bin:1910.1",
};
function fn_a44e6156(arg, arg_2, arg_3, arg_4) {
  const local = arg.mode;
  if (local === "disabled") {
    arg.mode = "hidden";
  }
  if (arg.cues && arg.cues.length > 0) {
    const local = (function (arg, arg_2, arg_3) {
      const local = [];
      const local_2 = (function (arg, arg_2) {
        if (arg_2 <= arg[0].startTime) {
          return 0;
        }
        const local = arg.length - 1;
        if (arg_2 > arg[local].endTime) {
          return -1;
        }
        let local_2;
        let local_3 = 0;
        let local_4 = local;
        while (local_3 <= local_4) {
          local_2 = Math.floor((local_4 + local_3) / 2);
          if (arg_2 < arg[local_2].startTime) {
            local_4 = local_2 - 1;
          } else {
            if (!(arg_2 > arg[local_2].startTime && local_3 < local)) {
              return local_2;
            }
            local_3 = local_2 + 1;
          }
        }
        if (arg[local_3].startTime - arg_2 < arg_2 - arg[local_4].startTime) {
          return local_3;
        }
        return local_4;
      })(arg, arg_2);
      if (local_2 > -1) {
        for (
          let local = local_2, local_2 = arg.length;
          local < local_2;
          local++
        ) {
          const local = arg[local];
          if (local.startTime >= arg_2 && local.endTime <= arg_3) {
            local.push(local);
          } else if (local.startTime > arg_3) {
            return local;
          }
        }
      }
      return local;
    })(arg.cues, arg_2, arg_3);
    for (let local = 0; local < local.length; local++) {
      if (!(arg_4 && !arg_4(local[local]))) {
        arg.removeCue(local[local]);
      }
    }
  }
  if (local === "disabled") {
    arg.mode = local;
  }
}
function fn_e9cf1b03() {
  if (typeof self !== "undefined") {
    return self.VTTCue || self.TextTrackCue;
  }
}
function fn_8a138e62(arg, arg_2, arg_3, arg_4, arg_5) {
  let local = new arg(arg_2, arg_3, "");
  try {
    local.value = arg_4;
    if (arg_5) {
      local.type = arg_5;
    }
  } catch (error) {
    local = new arg(
      arg_2,
      arg_3,
      local_85bd9a02(
        arg_5
          ? {
              type: arg_5,
              ...arg_4,
            }
          : arg_4,
      ),
    );
  }
  return local;
}
const local_285a861a = (() => {
  const local = fn_e9cf1b03();
  try {
    if (local) {
      new local(0, Number.POSITIVE_INFINITY, "");
    }
  } catch (error) {
    return Number.MAX_VALUE;
  }
  return Number.POSITIVE_INFINITY;
})();
const local_9bf9d305 = "1.7.0";
const local_603ced16_3 = {};
function fn_c8d0ca84(arg, arg_2) {
  return arg[arg_2] === 255 && (246 & arg[arg_2 + 1]) == 240;
}
function fn_2d149200(arg, arg_2) {
  if (1 & arg[arg_2 + 1]) {
    return 7;
  }
  return 9;
}
function fn_c4dc17cc(arg, arg_2) {
  return (
    ((3 & arg[arg_2 + 3]) << 11) |
    (arg[arg_2 + 4] << 3) |
    ((224 & arg[arg_2 + 5]) >>> 5)
  );
}
function fn_b5f56ead(arg, arg_2) {
  return arg_2 + 1 < arg.length && fn_c8d0ca84(arg, arg_2);
}
function fn_da3f1711(arg, arg_2) {
  if (fn_b5f56ead(arg, arg_2)) {
    const local = fn_2d149200(arg, arg_2);
    if (arg_2 + local >= arg.length) {
      return false;
    }
    const local_2 = fn_c4dc17cc(arg, arg_2);
    if (local_2 <= local) {
      return false;
    }
    const local_3 = arg_2 + local_2;
    return local_3 === arg.length || fn_b5f56ead(arg, local_3);
  }
  return false;
}
function fn_0df1a7ad(arg, arg_2, arg_3, arg_4, arg_5) {
  if (!arg.samplerate) {
    const local = (function (arg, arg_2, arg_3, arg_4) {
      const local = arg_2[arg_3 + 2];
      const local_2 = (local >> 2) & 15;
      if (local_2 > 12) {
        const local = new Error(`invalid ADTS sampling index:${local_2}`);
        return void arg.emit(local_c4934a06.ERROR, local_c4934a06.ERROR, {
          type: local_60b2d885.MEDIA_ERROR,
          details: local_61de2a22.FRAG_PARSING_ERROR,
          fatal: true,
          error: local,
          reason: local.message,
        });
      }
      const local_3 = 1 + ((local >> 6) & 3);
      const local_4 = ((arg_2[arg_3 + 3] >> 6) & 3) | ((1 & local) << 2);
      const local_5 = [
        96000, 88200, 64000, 48000, 44100, 32000, 24000, 22050, 16000, 12000,
        11025, 8000, 7350,
      ][local_2];
      let local_6;
      let local_7 = local_2;
      if (!(local_3 !== 5 && local_3 !== 29)) {
        local_7 -= 3;
      }
      const local_8 = (14 & local_7) >> 1;
      const local_9 = ((1 & local_7) << 7) | (local_4 << 3);
      let local_10 = 0;
      if (local_3 === 1 && local_2 >= 6) {
        local_10 = 5;
        const local = local_2 - 3;
        local_6 = [
          (local_10 << 3) | local_8,
          local_9 | ((14 & local) >> 1),
          ((1 & local) << 7) | 8,
          0,
        ];
      } else {
        local_6 = [(local_3 << 3) | local_8, local_9];
      }
      const local_11 = `mp4a.40.${local_10 || local_3}`;
      local_f090a36f.log(
        `manifest codec:${arg_4}, parsed codec:${local_11}, channels:${local_4}, rate:${local_5} (ADTS object type:${local_3} sampling index:${local_2} esds config:[${local_6.join(",")}])`,
      );
      return {
        config: local_6,
        samplerate: local_5,
        channelCount: local_4,
        codec: local_11,
        parsedCodec: local_11,
        manifestCodec: arg_4,
      };
    })(arg_2, arg_3, arg_4, arg_5);
    if (!local) {
      return;
    }
    fn_8e948dc5(arg, local);
  }
}
function fn_bc5ba672(arg) {
  return 92160000 / arg;
}
function fn_459fd737(arg, arg_2, arg_3, arg_4, arg_5) {
  const local = arg_4 + arg_5 * fn_bc5ba672(arg.samplerate);
  const local_2 = (function (arg, arg_2) {
    const local = fn_2d149200(arg, arg_2);
    if (arg_2 + local <= arg.length) {
      const local = fn_c4dc17cc(arg, arg_2) - local;
      if (local > 0) {
        return {
          headerLength: local,
          frameLength: local,
        };
      }
    }
  })(arg_2, arg_3);
  let local_3;
  if (local_2) {
    const { frameLength: local, headerLength: local_2 } = local_2;
    const local_3 = local_2 + local;
    const local_4 = Math.max(0, arg_3 + local_3 - arg_2.length);
    if (local_4) {
      local_3 = new Uint8Array(local_3 - local_2);
      local_3.set(arg_2.subarray(arg_3 + local_2, arg_2.length), 0);
    } else {
      local_3 = arg_2.subarray(arg_3 + local_2, arg_3 + local_3);
    }
    const local_5 = {
      unit: local_3,
      pts: local,
    };
    if (!local_4) {
      arg.samples.push(local_5);
    }
    return {
      sample: local_5,
      length: local_3,
      missing: local_4,
    };
  }
  const local_4 = arg_2.length - arg_3;
  local_3 = new Uint8Array(local_4);
  local_3.set(arg_2.subarray(arg_3, arg_2.length), 0);
  return {
    sample: {
      unit: local_3,
      pts: local,
    },
    length: local_4,
    missing: -1,
  };
}
function fn_d57ee0ed(arg = "", arg_2 = 90000) {
  return {
    type: arg,
    id: -1,
    pid: -1,
    inputTimeScale: arg_2,
    sequenceNumber: -1,
    samples: [],
    dropped: 0,
  };
}
class clazz_5bb98f88 {
  constructor() {
    this._audioTrack = undefined;
    this._id3Track = undefined;
    this.frameIndex = 0;
    this.cachedData = null;
    this.basePTS = null;
    this.initPTS = null;
    this.lastPTS = null;
  }
  resetInitSegment(arg, arg_2, arg_3, arg_4) {
    this._id3Track = {
      type: "id3",
      id: 3,
      pid: -1,
      inputTimeScale: 90000,
      sequenceNumber: 0,
      samples: [],
      dropped: 0,
    };
  }
  resetTimeStamp(arg) {
    this.initPTS = arg;
    this.resetContiguity();
  }
  resetContiguity() {
    this.basePTS = null;
    this.lastPTS = null;
    this.frameIndex = 0;
  }
  canParse(arg, arg_2) {
    return false;
  }
  appendFrame(arg, arg_2, arg_3) {}
  demux(arg, arg_2) {
    if (this.cachedData) {
      arg = fn_71efc4d4(this.cachedData, arg);
      this.cachedData = null;
    }
    let local;
    let local_2 = fn_1f65519b(arg, 0);
    let local_3 = local_2 ? local_2.length : 0;
    const local_4 = this._audioTrack;
    const local_5 = this._id3Track;
    const local_6 = local_2 ? fn_48c0c424(local_2) : undefined;
    const local_7 = arg.length;
    if (
      this.basePTS === null ||
      (this.frameIndex === 0 && local_2369c5e7(local_6))
    ) {
      this.basePTS = local_424e92f2(local_6, arg_2, this.initPTS);
      this.lastPTS = this.basePTS;
    }
    if (this.lastPTS === null) {
      this.lastPTS = this.basePTS;
    }
    if (local_2 && local_2.length > 0) {
      local_5.samples.push({
        pts: this.lastPTS,
        dts: this.lastPTS,
        data: local_2,
        type: local_d7116d14.audioId3,
        duration: Number.POSITIVE_INFINITY,
      });
    }
    while (local_3 < local_7) {
      if (this.canParse(arg, local_3)) {
        const local = this.appendFrame(local_4, arg, local_3);
        if (local) {
          this.frameIndex++;
          this.lastPTS = local.sample.pts;
          local_3 += local.length;
          local = local_3;
        } else {
          local_3 = local_7;
        }
      } else {
        if (fn_467f08c7(arg, local_3)) {
          local_2 = fn_1f65519b(arg, local_3);
          local_5.samples.push({
            pts: this.lastPTS,
            dts: this.lastPTS,
            data: local_2,
            type: local_d7116d14.audioId3,
            duration: Number.POSITIVE_INFINITY,
          });
          local_3 += local_2.length;
          local = local_3;
        } else {
          local_3++;
        }
      }
      if (local_3 === local_7 && local !== local_7) {
        const local = arg.slice(local);
        if (this.cachedData) {
          this.cachedData = fn_71efc4d4(this.cachedData, local);
        } else {
          this.cachedData = local;
        }
      }
    }
    return {
      audioTrack: local_4,
      videoTrack: fn_d57ee0ed(),
      id3Track: local_5,
      textTrack: fn_d57ee0ed(),
    };
  }
  demuxSampleAes(arg, arg_2, arg_3) {
    return Promise.reject(
      new Error(
        `[${this}] This demuxer does not support Sample-AES decryption`,
      ),
    );
  }
  flush(arg) {
    const local = this.cachedData;
    if (local) {
      this.cachedData = null;
      this.demux(local, 0);
    }
    return {
      audioTrack: this._audioTrack,
      videoTrack: fn_d57ee0ed(),
      id3Track: this._id3Track,
      textTrack: fn_d57ee0ed(),
    };
  }
  destroy() {
    this.cachedData = null;
    this._audioTrack = undefined;
    this._id3Track = undefined;
  }
}
const local_424e92f2 = (arg, arg_2, arg_3) => {
  if (local_2369c5e7(arg)) {
    return 90 * arg;
  }
  return (
    90000 * arg_2 + (arg_3 ? (90000 * arg_3.baseTime) / arg_3.timescale : 0)
  );
};
const local_3432dcd3 = [
  32, 64, 96, 128, 160, 192, 224, 256, 288, 320, 352, 384, 416, 448, 32, 48, 56,
  64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 384, 32, 40, 48, 56, 64, 80,
  96, 112, 128, 160, 192, 224, 256, 320, 32, 48, 56, 64, 80, 96, 112, 128, 144,
  160, 176, 192, 224, 256, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144,
  160,
];
const local_762cf565 = [
  44100, 48000, 32000, 22050, 24000, 16000, 11025, 12000, 8000,
];
const local_56ea5e3e = [
  [0, 72, 144, 12],
  [0, 0, 0, 0],
  [0, 72, 144, 12],
  [0, 144, 144, 12],
];
const local_a3e1b3a5 = [0, 1, 1, 4];
function fn_3ae3c5aa(arg, arg_2, arg_3, arg_4, arg_5) {
  if (arg_3 + 24 > arg_2.length) {
    return;
  }
  const local = fn_7d8e7f94(arg_2, arg_3);
  if (local && arg_3 + local.frameLength <= arg_2.length) {
    const local =
      arg_4 + arg_5 * ((90000 * local.samplesPerFrame) / local.sampleRate);
    const local_2 = {
      unit: arg_2.subarray(arg_3, arg_3 + local.frameLength),
      pts: local,
      dts: local,
    };
    arg.config = [];
    arg.channelCount = local.channelCount;
    arg.samplerate = local.sampleRate;
    arg.samples.push(local_2);
    return {
      sample: local_2,
      length: local.frameLength,
      missing: 0,
    };
  }
}
function fn_7d8e7f94(arg, arg_2) {
  const local = (arg[arg_2 + 1] >> 3) & 3;
  const local_2 = (arg[arg_2 + 1] >> 1) & 3;
  const local_3 = (arg[arg_2 + 2] >> 4) & 15;
  const local_4 = (arg[arg_2 + 2] >> 2) & 3;
  if (local !== 1 && local_3 !== 0 && local_3 !== 15 && local_4 !== 3) {
    const local = (arg[arg_2 + 2] >> 1) & 1;
    const local_2 = arg[arg_2 + 3] >> 6;
    const local_3 =
      1000 *
      local_3432dcd3[
        14 * (local === 3 ? 3 - local_2 : local_2 === 3 ? 3 : 4) + local_3 - 1
      ];
    const local_4 =
      local_762cf565[3 * (local === 3 ? 0 : local === 2 ? 1 : 2) + local_4];
    const local_5 = local_2 === 3 ? 1 : 2;
    const local_6 = local_56ea5e3e[local][local_2];
    const local_7 = local_a3e1b3a5[local_2];
    const local_8 = 8 * local_6 * local_7;
    const local_9 = Math.floor((local_6 * local_3) / local_4 + local) * local_7;
    const local_10 = fn_5afc1340();
    if (
      !!local_10 &&
      local_10 <= 87 &&
      local_2 === 2 &&
      local_3 >= 224000 &&
      local_2 === 0
    ) {
      arg[arg_2 + 3] = 128 | arg[arg_2 + 3];
    }
    return {
      sampleRate: local_4,
      channelCount: local_5,
      frameLength: local_9,
      samplesPerFrame: local_8,
    };
  }
}
function fn_9fb672bd(arg, arg_2) {
  return (
    arg[arg_2] === 255 &&
    (224 & arg[arg_2 + 1]) == 224 &&
    (6 & arg[arg_2 + 1]) != 0
  );
}
function fn_b5f56ead_2(arg, arg_2) {
  return arg_2 + 1 < arg.length && fn_9fb672bd(arg, arg_2);
}
function fn_069bfb80(arg, arg_2) {
  if (arg_2 + 1 < arg.length && fn_9fb672bd(arg, arg_2)) {
    const local = 4;
    const local_2 = fn_7d8e7f94(arg, arg_2);
    let local_3 = local;
    if (local_2 != null && local_2.frameLength) {
      local_3 = local_2.frameLength;
    }
    const local_4 = arg_2 + local_3;
    return local_4 === arg.length || fn_b5f56ead_2(arg, local_4);
  }
  return false;
}
class clazz_c7952197 {
  constructor(arg, arg_2, arg_3) {
    this.keyData = undefined;
    this.decrypter = undefined;
    this.keyData = arg_3;
    this.decrypter = new clazz_57659568(arg_2, true);
  }
  decryptBuffer(arg) {
    return this.decrypter.decrypt(
      arg,
      this.keyData.key.buffer,
      this.keyData.iv.buffer,
      local_f06debfc_3,
      {
        start: 0,
        end: arg.byteLength,
      },
    );
  }
  decryptAacSample(arg, arg_2, arg_3) {
    const local = arg[arg_2].unit;
    if (local.length <= 16) {
      return;
    }
    const local_2 = local.subarray(16, local.length - (local.length % 16));
    const local_3 = local_2.buffer.slice(
      local_2.byteOffset,
      local_2.byteOffset + local_2.length,
    );
    this.decryptBuffer(local_3)
      .then((arg) => {
        const local = new Uint8Array(arg);
        local.set(local, 16);
        if (!this.decrypter.isSync()) {
          this.decryptAacSamples(arg, arg_2 + 1, arg_3);
        }
      })
      .catch(arg_3);
  }
  decryptAacSamples(arg, arg_2, arg_3) {
    for (; ; arg_2++) {
      if (arg_2 >= arg.length) {
        return void arg_3();
      }
      if (
        !(arg[arg_2].unit.length < 32) &&
        (this.decryptAacSample(arg, arg_2, arg_3), !this.decrypter.isSync())
      ) {
        return;
      }
    }
  }
  getAvcEncryptedData(arg) {
    const local = 16 * Math.floor((arg.length - 48) / 160) + 16;
    const local_2 = new Int8Array(local);
    let local_3 = 0;
    for (let local = 32; local < arg.length - 16; local += 160, local_3 += 16) {
      local_2.set(arg.subarray(local, local + 16), local_3);
    }
    return local_2;
  }
  getAvcDecryptedUnit(arg, arg_2) {
    const local = new Uint8Array(arg_2);
    let local_2 = 0;
    for (let local = 32; local < arg.length - 16; local += 160, local_2 += 16) {
      arg.set(local.subarray(local_2, local_2 + 16), local);
    }
    return arg;
  }
  decryptAvcSample(arg, arg_2, arg_3, arg_4, arg_5) {
    const local = fn_ca8daa6e(arg_5.data);
    const local_2 = this.getAvcEncryptedData(local);
    this.decryptBuffer(local_2.buffer)
      .then((arg) => {
        arg_5.data = this.getAvcDecryptedUnit(local, arg);
        if (!this.decrypter.isSync()) {
          this.decryptAvcSamples(arg, arg_2, arg_3 + 1, arg_4);
        }
      })
      .catch(arg_4);
  }
  decryptAvcSamples(arg, arg_2, arg_3, arg_4) {
    if (arg instanceof Uint8Array) {
      throw new Error("Cannot decrypt samples of type Uint8Array");
    }
    for (; ; arg_2++, arg_3 = 0) {
      if (arg_2 >= arg.length) {
        return void arg_4();
      }
      const local = arg[arg_2].units;
      for (; !(arg_3 >= local.length); arg_3++) {
        const local = local[arg_3];
        if (!(
          local.data.length <= 48 ||
          (local.type !== 1 && local.type !== 5) ||
          (this.decryptAvcSample(arg, arg_2, arg_3, arg_4, local),
          this.decrypter.isSync())
        )) {
          return;
        }
      }
    }
  }
}
const local_4480a3e8 = /\/emsg[-/]ID3/i;
function fn_b5edb0df(arg, arg_2) {
  if (local_2369c5e7(arg.presentationTime)) {
    return arg.presentationTime / arg.timeScale;
  }
  return arg_2 + arg.presentationTimeDelta / arg.timeScale;
}
class clazz_1c802b89 {
  constructor() {
    this.VideoSample = null;
  }
  createVideoSample(arg, arg_2, arg_3) {
    return {
      key: arg,
      frame: false,
      pts: arg_2,
      dts: arg_3,
      units: [],
      length: 0,
    };
  }
  getLastNalUnit(arg) {
    let local;
    let local_2;
    let local_3 = this.VideoSample;
    if (!(local_3 && local_3.units.length !== 0)) {
      local_3 = arg[arg.length - 1];
    }
    if ((local = local_3) != null && local.units) {
      const local = local_3.units;
      local_2 = local[local.length - 1];
    }
    return local_2;
  }
  pushAccessUnit(arg, arg_2) {
    if (arg.units.length && arg.frame) {
      if (arg.pts === undefined) {
        const local = arg_2.samples;
        const local_2 = local.length;
        if (!local_2) {
          return void arg_2.dropped++;
        }
        {
          const local = local[local_2 - 1];
          arg.pts = local.pts;
          arg.dts = local.dts;
        }
      }
      arg_2.samples.push(arg);
    }
  }
  parseNALu(arg, arg_2, arg_3) {
    const local = arg_2.byteLength;
    if (local === 0) {
      return [];
    }
    const local_2 = arg.naluState || 0;
    const local_3 = -1 === local_2 ? 0 : local_2;
    const local_4 = [];
    let local_5 = 0;
    let local_6 = 0;
    let local_7 = -1;
    let local_8 = 0;
    for (
      -1 === local_2 &&
      ((local_7 = 0), (local_8 = this.getNALuType(arg_2, 0)), (local_6 = 1));
      local_6 < local;
    ) {
      const local = arg_2.indexOf(1, local_6);
      if (-1 === local) {
        break;
      }
      local_6 = local + 1;
      let local_2 = local;
      while (local_2 > 0 && arg_2[local_2 - 1] === 0) {
        local_2--;
      }
      if (!(local - local_2 + (local_2 === 0 ? local_3 : 0) < 2)) {
        if (local_7 >= 0) {
          local_4.push({
            data: arg_2.subarray(local_7, local_2),
            type: local_8,
          });
        } else {
          const local = this.getLastNalUnit(arg.samples);
          if (local) {
            if (local_2 > 0) {
              local.data = fn_71efc4d4(local.data, arg_2.subarray(0, local_2));
            } else if (local_3 > 0) {
              local.data = local.data.subarray(
                0,
                local.data.byteLength - local_3,
              );
            }
            local.state = 0;
          }
        }
        if (!(local_6 < local)) {
          local_5 = -1;
          local_7 = -1;
          break;
        }
        local_7 = local_6;
        local_8 = this.getNALuType(arg_2, local_6);
      }
    }
    if (-1 !== local_5) {
      let local = local;
      while (local > 0 && arg_2[local - 1] === 0) {
        local--;
      }
      local_5 = local - local + (local === 0 ? local_3 : 0);
    }
    if (local_7 >= 0) {
      local_4.push({
        data: arg_2.subarray(local_7),
        type: local_8,
        state: local_5,
      });
    } else if (local_4.length === 0 && -1 !== local_5) {
      const local = this.getLastNalUnit(arg.samples);
      if (local) {
        local.data = fn_71efc4d4(local.data, arg_2);
        local.state = local_5;
      }
    }
    arg.naluState = local_5;
    return local_4;
  }
}
class clazz_f7244536 {
  constructor(arg) {
    this.data = undefined;
    this.bytesAvailable = undefined;
    this.word = undefined;
    this.bitsAvailable = undefined;
    this.data = arg;
    this.bytesAvailable = arg.byteLength;
    this.word = 0;
    this.bitsAvailable = 0;
  }
  loadWord() {
    const local = this.data;
    const local_2 = this.bytesAvailable;
    const local_3 = local.byteLength - local_2;
    const local_4 = new Uint8Array(4);
    const local_5 = Math.min(4, local_2);
    if (local_5 === 0) {
      throw new Error("no bytes available");
    }
    local_4.set(local.subarray(local_3, local_3 + local_5));
    this.word = new DataView(local_4.buffer).getUint32(0);
    this.bitsAvailable = 8 * local_5;
    this.bytesAvailable -= local_5;
  }
  skipBits(arg) {
    let local;
    arg = Math.min(arg, 8 * this.bytesAvailable + this.bitsAvailable);
    if (this.bitsAvailable > arg) {
      this.word <<= arg;
      this.bitsAvailable -= arg;
    } else {
      local = (arg -= this.bitsAvailable) >> 3;
      arg -= local << 3;
      this.bytesAvailable -= local;
      this.loadWord();
      this.word <<= arg;
      this.bitsAvailable -= arg;
    }
  }
  readBits(arg) {
    let local = Math.min(this.bitsAvailable, arg);
    const local_2 = this.word >>> (32 - local);
    if (arg > 32) {
      local_f090a36f.error("Cannot read more than 32 bits at a time");
    }
    this.bitsAvailable -= local;
    if (this.bitsAvailable > 0) {
      this.word <<= local;
    } else {
      if (!(this.bytesAvailable > 0)) {
        throw new Error("no bits available");
      }
      this.loadWord();
    }
    local = arg - local;
    if (local > 0 && this.bitsAvailable) {
      return (local_2 << local) | this.readBits(local);
    }
    return local_2;
  }
  skipLZ() {
    let local;
    for (local = 0; local < this.bitsAvailable; ++local) {
      if ((this.word & (2147483648 >>> local)) != 0) {
        this.word <<= local;
        this.bitsAvailable -= local;
        return local;
      }
    }
    this.loadWord();
    return local + this.skipLZ();
  }
  skipUEG() {
    this.skipBits(1 + this.skipLZ());
  }
  skipEG() {
    this.skipBits(1 + this.skipLZ());
  }
  readUEG() {
    const local = this.skipLZ();
    return this.readBits(local + 1) - 1;
  }
  readEG() {
    const local = this.readUEG();
    if (1 & local) {
      return (1 + local) >>> 1;
    }
    return -1 * (local >>> 1);
  }
  readBoolean() {
    return this.readBits(1) === 1;
  }
  readUByte() {
    return this.readBits(8);
  }
}
class clazz_8c5eb7db extends clazz_1c802b89 {
  parsePES(arg, arg_2, arg_3, arg_4, arg_5) {
    const local = arg_5.iframe;
    const local_2 = this.parseNALu(arg, arg_3.data, arg_4);
    let local_3;
    let local_4 = this.VideoSample;
    let local_5 = false;
    arg_3.data = null;
    if (local_4 && local_2.length && !arg.audFound) {
      this.pushAccessUnit(local_4, arg);
      local_4 = this.VideoSample = this.createVideoSample(
        false,
        arg_3.pts,
        arg_3.dts,
      );
    }
    local_2.forEach((arg) => {
      var local;
      var local_2;
      switch (arg.type) {
        case 1: {
          if (local) {
            break;
          }
          let local = false;
          local_3 = true;
          const local_2 = arg.data;
          if (local_5 && local_2.length > 4) {
            const local = this.readSliceType(local_2);
            if (!(local !== 2 && local !== 4 && local !== 7 && local !== 9)) {
              local = true;
            }
          }
          var local_3;
          if (local) {
            if ((local_3 = local_4) != null && local_3.frame && !local_4.key) {
              this.pushAccessUnit(local_4, arg);
              local_4 = this.VideoSample = null;
            }
          }
          if (!local_4) {
            local_4 = this.VideoSample = this.createVideoSample(
              true,
              arg_3.pts,
              arg_3.dts,
            );
          }
          local_4.frame = true;
          local_4.key = local;
          break;
        }
        case 5:
          local_3 = true;
          if ((local = local_4) != null && local.frame && !local_4.key) {
            this.pushAccessUnit(local_4, arg);
            local_4 = this.VideoSample = null;
          }
          if (!local_4) {
            local_4 = this.VideoSample = this.createVideoSample(
              true,
              arg_3.pts,
              arg_3.dts,
            );
          }
          local_4.key = true;
          local_4.frame = true;
          break;
        case 6:
          if (local) {
            break;
          }
          local_3 = true;
          fn_dfe0cb80(arg.data, 1, arg_3.pts, arg_2.samples);
          break;
        case 7: {
          var local_4;
          var local_5;
          local_3 = true;
          local_5 = true;
          const local = arg.data;
          const local_2 = this.readSPS(local);
          if (
            !arg.sps ||
            arg.width !== local_2.width ||
            arg.height !== local_2.height ||
            ((local_4 = arg.pixelRatio) == null ? undefined : local_4[0]) !==
              local_2.pixelRatio[0] ||
            ((local_5 = arg.pixelRatio) == null ? undefined : local_5[1]) !==
              local_2.pixelRatio[1]
          ) {
            arg.width = local_2.width;
            arg.height = local_2.height;
            arg.pixelRatio = local_2.pixelRatio;
            arg.sps = [local];
            const local = local.subarray(1, 4);
            let local_2 = "avc1.";
            for (let local = 0; local < 3; local++) {
              let local = local[local].toString(16);
              if (local.length < 2) {
                local = `0${local}`;
              }
              local_2 += local;
            }
            arg.codec = local_2;
          }
          break;
        }
        case 8:
          local_3 = true;
          arg.pps = [arg.data];
          break;
        case 9:
          local_3 = true;
          arg.audFound = true;
          if ((local_2 = local_4) != null && local_2.frame) {
            this.pushAccessUnit(local_4, arg);
            local_4 = null;
          }
          if (!local_4) {
            local_4 = this.VideoSample = this.createVideoSample(
              false,
              arg_3.pts,
              arg_3.dts,
            );
          }
          break;
        case 12:
          local_3 = true;
          break;
        default:
          local_3 = false;
      }
      if (local_4 && local_3) {
        local_4.units.push(arg);
      }
    });
    if (arg_4 && local_4) {
      this.pushAccessUnit(local_4, arg);
      this.VideoSample = null;
    }
  }
  getNALuType(arg, arg_2) {
    return 31 & arg[arg_2];
  }
  readSliceType(arg) {
    const local = new clazz_f7244536(arg);
    local.readUByte();
    local.readUEG();
    return local.readUEG();
  }
  skipScalingList(arg, arg_2) {
    let local;
    let local_2 = 8;
    let local_3 = 8;
    for (let local = 0; local < arg; local++) {
      if (local_3 !== 0) {
        local = arg_2.readEG();
        local_3 = (local_2 + local + 256) % 256;
      }
      local_2 = local_3 === 0 ? local_2 : local_3;
    }
  }
  readSPS(arg) {
    const local = new clazz_f7244536(arg);
    let local_2;
    let local_3;
    let local_4;
    let local_5 = 0;
    let local_6 = 0;
    let local_7 = 0;
    let local_8 = 0;
    const local_9 = local.readUByte.bind(local);
    const local_10 = local.readBits.bind(local);
    const local_11 = local.readUEG.bind(local);
    const local_12 = local.readBoolean.bind(local);
    const local_13 = local.skipBits.bind(local);
    const local_14 = local.skipEG.bind(local);
    const local_15 = local.skipUEG.bind(local);
    const local_16 = this.skipScalingList.bind(this);
    local_9();
    const local_17 = local_9();
    local_10(5);
    local_13(3);
    local_9();
    local_15();
    if (
      local_17 === 100 ||
      local_17 === 110 ||
      local_17 === 122 ||
      local_17 === 244 ||
      local_17 === 44 ||
      local_17 === 83 ||
      local_17 === 86 ||
      local_17 === 118 ||
      local_17 === 128
    ) {
      const local = local_11();
      if (local === 3) {
        local_13(1);
      }
      local_15();
      local_15();
      local_13(1);
      if (local_12()) {
        local_3 = local !== 3 ? 8 : 12;
        for (local_4 = 0; local_4 < local_3; local_4++) {
          if (local_12()) {
            local_16(local_4 < 6 ? 16 : 64, local);
          }
        }
      }
    }
    local_15();
    const local_18 = local_11();
    if (local_18 === 0) {
      local_11();
    } else if (local_18 === 1) {
      local_13(1);
      local_14();
      local_14();
      local_2 = local_11();
      for (local_4 = 0; local_4 < local_2; local_4++) {
        local_14();
      }
    }
    local_15();
    local_13(1);
    const local_19 = local_11();
    const local_20 = local_11();
    const local_21 = local_10(1);
    if (local_21 === 0) {
      local_13(1);
    }
    local_13(1);
    if (local_12()) {
      local_5 = local_11();
      local_6 = local_11();
      local_7 = local_11();
      local_8 = local_11();
    }
    let local_22 = [1, 1];
    if (local_12() && local_12()) {
      switch (local_9()) {
        case 1:
          local_22 = [1, 1];
          break;
        case 2:
          local_22 = [12, 11];
          break;
        case 3:
          local_22 = [10, 11];
          break;
        case 4:
          local_22 = [16, 11];
          break;
        case 5:
          local_22 = [40, 33];
          break;
        case 6:
          local_22 = [24, 11];
          break;
        case 7:
          local_22 = [20, 11];
          break;
        case 8:
          local_22 = [32, 11];
          break;
        case 9:
          local_22 = [80, 33];
          break;
        case 10:
          local_22 = [18, 11];
          break;
        case 11:
          local_22 = [15, 11];
          break;
        case 12:
          local_22 = [64, 33];
          break;
        case 13:
          local_22 = [160, 99];
          break;
        case 14:
          local_22 = [4, 3];
          break;
        case 15:
          local_22 = [3, 2];
          break;
        case 16:
          local_22 = [2, 1];
          break;
        case 255:
          local_22 = [
            (local_9() << 8) | local_9(),
            (local_9() << 8) | local_9(),
          ];
      }
    }
    return {
      width: Math.ceil(16 * (local_19 + 1) - 2 * local_5 - 2 * local_6),
      height:
        (2 - local_21) * (local_20 + 1) * 16 -
        (local_21 ? 2 : 4) * (local_7 + local_8),
      pixelRatio: local_22,
    };
  }
}
const local_f06debfc_5 = 188;
class clazz_7b8e34cd {
  constructor(arg, arg_2, arg_3, arg_4) {
    this.logger = undefined;
    this.observer = undefined;
    this.config = undefined;
    this.typeSupported = undefined;
    this.sampleAes = null;
    this.pmtParsed = false;
    this.audioCodec = undefined;
    this.videoCodec = undefined;
    this._pmtId = -1;
    this._videoTrack = undefined;
    this._audioTrack = undefined;
    this._id3Track = undefined;
    this._txtTrack = undefined;
    this._klvPid = -1;
    this.aacOverFlow = null;
    this.remainderData = null;
    this.videoParser = undefined;
    this.videoIntegrityChecker = null;
    this.observer = arg;
    this.config = arg_2;
    this.typeSupported = arg_3;
    this.logger = arg_4;
    this.videoParser = null;
  }
  static probe(arg, arg_2) {
    const local = clazz_7b8e34cd.syncOffset(arg);
    if (local > 0) {
      arg_2.warn(
        `MPEG2-TS detected but first sync word found @ offset ${local}`,
      );
    }
    return -1 !== local;
  }
  static syncOffset(arg) {
    const local = arg.length;
    let local_2 = Math.min(940, local - local_f06debfc_5) + 1;
    let local_3 = 0;
    while (local_3 < local_2) {
      let local = false;
      let local_2 = -1;
      let local_3 = 0;
      for (let local = local_3; local < local; local += local_f06debfc_5) {
        if (
          arg[local] !== 71 ||
          (local - local !== local_f06debfc_5 &&
            arg[local + local_f06debfc_5] !== 71)
        ) {
          if (local_3) {
            return -1;
          }
          break;
        }
        local_3++;
        if (-1 === local_2) {
          local_2 = local;
          if (local_2 !== 0) {
            local_2 =
              Math.min(local_2 + 18612, arg.length - local_f06debfc_5) + 1;
          }
        }
        if (!local) {
          local = fn_d7c93c6f(arg, local) === 0;
        }
        if (
          local &&
          local_3 > 1 &&
          ((local_2 === 0 && local_3 > 2) || local + local_f06debfc_5 > local_2)
        ) {
          return local_2;
        }
      }
      local_3++;
    }
    return -1;
  }
  static createTrack(arg, arg_2) {
    return {
      container: arg === "video" || arg === "audio" ? "video/mp2t" : undefined,
      type: arg,
      id: local_d968b24d[arg],
      pid: -1,
      inputTimeScale: 90000,
      sequenceNumber: 0,
      samples: [],
      dropped: 0,
      duration: arg === "audio" ? arg_2 : undefined,
    };
  }
  resetInitSegment(arg, arg_2, arg_3, arg_4, arg_5, arg_6) {
    this.pmtParsed = false;
    this._pmtId = -1;
    this._videoTrack = clazz_7b8e34cd.createTrack("video");
    this._videoTrack.duration = arg_4;
    this.videoIntegrityChecker =
      this.config.handleMpegTsVideoIntegrityErrors === "skip"
        ? new clazz_0d6d18d0(this.logger)
        : null;
    this._audioTrack = clazz_7b8e34cd.createTrack("audio", arg_4);
    this._id3Track = clazz_7b8e34cd.createTrack("id3");
    this._txtTrack = clazz_7b8e34cd.createTrack("text");
    this._audioTrack.segmentCodec = "aac";
    this.videoParser = null;
    this.aacOverFlow = null;
    this.remainderData = null;
    this.audioCodec = arg_2;
    this.videoCodec = arg_3;
    if (arg) {
      this.demux(
        arg,
        0,
        arg_6,
        (arg_5 == null ? undefined : arg_5.method) === "SAMPLE-AES",
      );
    }
  }
  resetTimeStamp() {}
  resetContiguity() {
    const {
      _audioTrack: local,
      _videoTrack: local_2,
      _id3Track: local_3,
    } = this;
    if (local) {
      local.pesData = null;
    }
    if (local_2) {
      local_2.pesData = null;
    }
    if (local_3) {
      local_3.pesData = null;
    }
    this.aacOverFlow = null;
    this.remainderData = null;
  }
  demux(arg, arg_2, arg_3, arg_4 = false, arg_5 = false) {
    let local;
    if (!arg_4) {
      this.sampleAes = null;
    }
    const local_2 = this._videoTrack;
    const local_3 = this.videoIntegrityChecker;
    const local_4 = this._audioTrack;
    const local_5 = this._id3Track;
    const local_6 = this._txtTrack;
    const local_7 = arg_3.iframe;
    let local_8 = local_2.pid;
    let local_9 = local_2.pesData;
    let local_10 = local_4.pid;
    let local_11 = local_5.pid;
    let local_12 = this._klvPid;
    let local_13 = local_4.pesData;
    let local_14 = local_5.pesData;
    let local_15 = null;
    let local_16 = null;
    let local_17 = this.pmtParsed;
    let local_18 = this._pmtId;
    let local_19 = arg.length;
    if (this.remainderData) {
      local_19 = (arg = fn_71efc4d4(this.remainderData, arg)).length;
      this.remainderData = null;
    }
    if (local_19 < local_f06debfc_5 && !arg_5) {
      this.remainderData = arg;
      return {
        audioTrack: local_4,
        videoTrack: local_2,
        id3Track: local_5,
        textTrack: local_6,
      };
    }
    const local_20 = Math.max(0, clazz_7b8e34cd.syncOffset(arg));
    local_19 -= (local_19 - local_20) % local_f06debfc_5;
    if (local_19 < arg.byteLength && !arg_5) {
      this.remainderData = new Uint8Array(
        arg.buffer,
        local_19,
        arg.buffer.byteLength - local_19,
      );
    }
    let local_21 = 0;
    for (let local = local_20; local < local_19; local += local_f06debfc_5) {
      if (arg[local] === 71) {
        const local = !!(64 & arg[local + 1]);
        const local_2 = fn_d7c93c6f(arg, local);
        let local_3;
        if ((48 & arg[local + 3]) >> 4 > 1) {
          local_3 = local + 5 + arg[local + 4];
          if (local_3 === local + local_f06debfc_5) {
            continue;
          }
        } else {
          local_3 = local + 4;
        }
        switch (local_2) {
          case local_8:
            if (local) {
              if (!(
                !local_9 ||
                (local_3 != null && local_3.isCorrupted) ||
                !(local = fn_e96605b7(local_9, this.logger))
              )) {
                this.readyVideoParser(local_2.segmentCodec);
                if (this.videoParser !== null) {
                  this.videoParser.parsePES(
                    local_2,
                    local_6,
                    local,
                    false,
                    arg_3,
                  );
                }
              }
              local_9 = {
                data: [],
                size: 0,
              };
              if (!(local_3 == null)) {
                local_3.reset(local_8);
              }
            }
            if (!(local_3 == null)) {
              local_3.handlePacket(arg.subarray(local));
            }
            if (local_9) {
              local_9.data.push(
                arg.subarray(local_3, local + local_f06debfc_5),
              );
              local_9.size += local + local_f06debfc_5 - local_3;
            }
            break;
          case local_10:
            if (local_7) {
              break;
            }
            if (local) {
              if (local_13 && (local = fn_e96605b7(local_13, this.logger))) {
                switch (local_4.segmentCodec) {
                  case "aac":
                    this.parseAACPES(local_4, local, arg_3);
                    break;
                  case "mp3":
                    this.parseMPEGPES(local_4, local);
                }
              }
              local_13 = {
                data: [],
                size: 0,
              };
            }
            if (local_13) {
              local_13.data.push(
                arg.subarray(local_3, local + local_f06debfc_5),
              );
              local_13.size += local + local_f06debfc_5 - local_3;
            }
            break;
          case local_11:
            if (local_7) {
              break;
            }
            if (local) {
              if (local_14 && (local = fn_e96605b7(local_14, this.logger))) {
                this.parseID3PES(local_5, local);
              }
              local_14 = {
                data: [],
                size: 0,
              };
            }
            if (local_14) {
              local_14.data.push(
                arg.subarray(local_3, local + local_f06debfc_5),
              );
              local_14.size += local + local_f06debfc_5 - local_3;
            }
            break;
          case local_12:
            if (local_7) {
              break;
            }
            if (local) {
              if (local_15 && (local = fn_e96605b7(local_15, this.logger))) {
                this.parseKlvPES(local_5, local);
              }
              local_15 = {
                data: [],
                size: 0,
              };
            }
            if (local_15) {
              local_15.data.push(
                arg.subarray(local_3, local + local_f06debfc_5),
              );
              local_15.size += local + local_f06debfc_5 - local_3;
            }
            break;
          case 0:
            if (local) {
              local_3 += arg[local_3] + 1;
            }
            local_18 = this._pmtId = fn_1cc0a437(arg, local_3);
            break;
          case local_18: {
            if (local) {
              local_3 += arg[local_3] + 1;
            }
            const local = fn_a36c87b4(
              arg,
              local_3,
              this.typeSupported,
              arg_4,
              this.observer,
              this.logger,
              this.config,
              arg_3,
            );
            local_8 = local.videoPid;
            if (local_8 > 0) {
              local_2.pid = local_8;
              local_2.segmentCodec = local.segmentVideoCodec;
            }
            local_10 = local.audioPid;
            if (local_10 > 0) {
              local_4.pid = local_10;
              local_4.segmentCodec = local.segmentAudioCodec;
            }
            local_11 = local.id3Pid;
            if (local_11 > 0) {
              local_5.pid = local_11;
            }
            local_12 = local.klvPid;
            if (local_12 > 0) {
              this._klvPid = local_12;
            }
            if (!(local_16 === null || local_17)) {
              this.logger.warn(
                `MPEG-TS PMT found at ${local} after unknown PID '${local_16}'. Backtracking to sync byte @${local_20} to parse all TS packets.`,
              );
              local_16 = null;
              local = local_20 - 188;
            }
            local_17 = true;
            this.pmtParsed = true;
            break;
          }
          case 17:
          case 8191:
            break;
          default:
            local_16 = local_2;
        }
      } else {
        local_21++;
      }
    }
    if (local_21 > 0) {
      fn_af754fb9(
        this.observer,
        new Error(`Found ${local_21} TS packet/s that do not start with 0x47`),
        arg_3,
        undefined,
        this.logger,
      );
    }
    local_2.pesData = local_9;
    local_4.pesData = local_13;
    local_5.pesData = local_14;
    const local_22 = {
      audioTrack: local_4,
      videoTrack: local_2,
      id3Track: local_5,
      textTrack: local_6,
    };
    if (arg_5) {
      this.extractRemainingSamples(local_22, arg_3);
    }
    return local_22;
  }
  flush(arg, arg_2) {
    const { remainderData: local } = this;
    let local_2;
    this.remainderData = null;
    local_2 = local
      ? this.demux(local, 0, arg_2, false, true)
      : {
          videoTrack: this._videoTrack,
          audioTrack: this._audioTrack,
          id3Track: this._id3Track,
          textTrack: this._txtTrack,
        };
    this.extractRemainingSamples(local_2, arg_2);
    if (this.sampleAes) {
      return this.decrypt(local_2, this.sampleAes);
    }
    return local_2;
  }
  extractRemainingSamples(arg, arg_2) {
    const {
      audioTrack: local,
      videoTrack: local_2,
      id3Track: local_3,
      textTrack: local_4,
    } = arg;
    const local_5 = local_2.pesData;
    const local_6 = local.pesData;
    const local_7 = local_3.pesData;
    const local_8 = this.videoIntegrityChecker;
    let local_9;
    if (
      !local_5 ||
      (local_8 != null && local_8.isCorrupted) ||
      !(local_9 = fn_e96605b7(local_5, this.logger))
    ) {
      local_2.pesData = local_5;
    } else {
      this.readyVideoParser(local_2.segmentCodec);
      if (this.videoParser !== null) {
        this.videoParser.parsePES(local_2, local_4, local_9, true, arg_2);
        local_2.pesData = null;
      }
    }
    if (local_6 && (local_9 = fn_e96605b7(local_6, this.logger))) {
      switch (local.segmentCodec) {
        case "aac":
          this.parseAACPES(local, local_9, arg_2);
          break;
        case "mp3":
          this.parseMPEGPES(local, local_9);
      }
      local.pesData = null;
    } else {
      if (local_6 != null && local_6.size) {
        this.logger.log(
          "last AAC PES packet truncated,might overlap between fragments",
        );
      }
      local.pesData = local_6;
    }
    if (local_7 && (local_9 = fn_e96605b7(local_7, this.logger))) {
      this.parseID3PES(local_3, local_9);
      local_3.pesData = null;
    } else {
      local_3.pesData = local_7;
    }
  }
  demuxSampleAes(arg, arg_2, arg_3, arg_4) {
    const local = this.demux(arg, arg_3, arg_4, true, !this.config.progressive);
    const local_2 = (this.sampleAes = new clazz_c7952197(
      this.observer,
      this.config,
      arg_2,
    ));
    return this.decrypt(local, local_2);
  }
  readyVideoParser(arg) {
    if (this.videoParser === null && arg === "avc") {
      this.videoParser = new clazz_8c5eb7db();
    }
  }
  decrypt(arg, arg_2) {
    return new Promise((arg) => {
      const { audioTrack: local, videoTrack: local_2 } = arg;
      if (local.samples && local.segmentCodec === "aac") {
        arg_2.decryptAacSamples(local.samples, 0, () => {
          if (local_2.samples) {
            arg_2.decryptAvcSamples(local_2.samples, 0, 0, () => {
              arg(arg);
            });
          } else {
            arg(arg);
          }
        });
      } else if (local_2.samples) {
        arg_2.decryptAvcSamples(local_2.samples, 0, 0, () => {
          arg(arg);
        });
      }
    });
  }
  destroy() {
    if (this.observer) {
      this.observer.removeAllListeners();
    }
    this.config = null;
    this.logger = null;
    this.observer = null;
    this.aacOverFlow = null;
    this.videoParser = null;
    this.remainderData = null;
    this.sampleAes = null;
    this._videoTrack = undefined;
    this._audioTrack = undefined;
    this._id3Track = undefined;
    this._txtTrack = undefined;
    this.videoIntegrityChecker = null;
  }
  parseAACPES(arg, arg_2, arg_3) {
    let local = 0;
    const local_2 = this.aacOverFlow;
    let local_3;
    let local_4;
    let local_5;
    let local_6 = arg_2.data;
    if (local_2) {
      this.aacOverFlow = null;
      const local = local_2.missing;
      const local_2 = local_2.sample.unit.byteLength;
      if (-1 === local) {
        local_6 = fn_71efc4d4(local_2.sample.unit, local_6);
      } else {
        const local = local_2 - local;
        local_2.sample.unit.set(local_6.subarray(0, local), local);
        arg.samples.push(local_2.sample);
        local = local_2.missing;
      }
    }
    local_3 = local;
    for (
      local_4 = local_6.length;
      local_3 < local_4 - 1 && !fn_b5f56ead(local_6, local_3);
      local_3++
    );
    if (local_3 !== local) {
      let local;
      const local_2 = local_3 < local_4 - 1;
      local = local_2
        ? `AAC PES did not start with ADTS header,offset:${local_3}`
        : "No ADTS header found in AAC PES";
      fn_af754fb9(this.observer, new Error(local), arg_3, local_2, this.logger);
      if (!local_2) {
        return;
      }
    }
    fn_0df1a7ad(arg, this.observer, local_6, local_3, this.audioCodec);
    if (arg_2.pts !== undefined) {
      local_5 = arg_2.pts;
    } else {
      if (!local_2) {
        return void this.logger.warn("[tsdemuxer]: AAC PES unknown PTS");
      }
      {
        const local = fn_bc5ba672(arg.samplerate);
        local_5 = local_2.sample.pts + local;
      }
    }
    let local_7;
    let local_8 = 0;
    while (local_3 < local_4) {
      local_7 = fn_459fd737(arg, local_6, local_3, local_5, local_8);
      local_3 += local_7.length;
      if (local_7.missing) {
        this.aacOverFlow = local_7;
        break;
      }
      for (
        local_8++;
        local_3 < local_4 - 1 && !fn_b5f56ead(local_6, local_3);
        local_3++
      );
    }
  }
  parseMPEGPES(arg, arg_2) {
    const local = arg_2.data;
    const local_2 = local.length;
    let local_3 = 0;
    let local_4 = 0;
    const local_5 = arg_2.pts;
    if (local_5 !== undefined) {
      while (local_4 < local_2) {
        if (fn_b5f56ead_2(local, local_4)) {
          const local = fn_3ae3c5aa(arg, local, local_4, local_5, local_3);
          if (!local) {
            break;
          }
          local_4 += local.length;
          local_3++;
        } else {
          local_4++;
        }
      }
    } else {
      this.logger.warn("[tsdemuxer]: MPEG PES unknown PTS");
    }
  }
  parseAC3PES(arg, arg_2) {}
  parseID3PES(arg, arg_2) {
    if (arg_2.pts === undefined) {
      return void this.logger.warn("[tsdemuxer]: ID3 PES unknown PTS");
    }
    const local = {
      ...arg_2,
      type: this._videoTrack ? local_d7116d14.emsg : local_d7116d14.audioId3,
      duration: Number.POSITIVE_INFINITY,
    };
    arg.samples.push(local);
  }
  parseKlvPES(arg, arg_2) {
    let local;
    const local_2 = (local = arg_2.pts) != null ? local : arg_2.dts;
    if (local_2 === undefined) {
      return void this.logger.warn("[tsdemuxer]: KLV PES unknown PTS and DTS");
    }
    const local_3 = arg_2.data;
    if (local_3.length < 16) {
      return void this.logger.warn("[tsdemuxer]: KLV PES payload too short");
    }
    let local_4 = 0;
    while (local_4 < local_3.length) {
      let local;
      if (local_4 + 16 > local_3.length) {
        break;
      }
      const local_2 = local_4;
      local_4 += 16;
      if (local_4 >= local_3.length) {
        break;
      }
      const local_3 = local_3[local_4];
      local_4 += 1;
      let local_4 = 0;
      if (128 & local_3) {
        const local = 127 & local_3;
        if (local === 0 || local > 4 || local_4 + local > local_3.length) {
          this.logger.warn("[tsdemuxer]: Invalid KLV length encoding");
          break;
        }
        for (let local = 0; local < local; local++) {
          local_4 = (local_4 << 8) | local_3[local_4 + local];
        }
        local_4 += local;
      } else {
        local_4 = local_3;
      }
      if (local_4 + local_4 > local_3.length) {
        this.logger.warn("[tsdemuxer]: KLV value extends beyond PES payload");
        break;
      }
      const local_5 = local_4 + local_4;
      const local_6 = local_3.subarray(local_2, local_5);
      const local_7 = {
        data: local_6,
        len: local_6.byteLength,
        pts: local_2,
        dts: (local = arg_2.dts) != null ? local : local_2,
        type: local_d7116d14.misbklv,
        duration: Number.POSITIVE_INFINITY,
      };
      arg.samples.push(local_7);
      local_4 = local_5;
    }
  }
}
function fn_d7c93c6f(arg, arg_2) {
  return ((31 & arg[arg_2 + 1]) << 8) + arg[arg_2 + 2];
}
function fn_1cc0a437(arg, arg_2) {
  return ((31 & arg[arg_2 + 10]) << 8) | arg[arg_2 + 11];
}
function fn_a36c87b4(arg, arg_2, arg_3, arg_4, arg_5, arg_6, arg_7, arg_8) {
  const local = {
    audioPid: -1,
    videoPid: -1,
    id3Pid: -1,
    klvPid: -1,
    segmentVideoCodec: "avc",
    segmentAudioCodec: "aac",
  };
  const local_2 =
    arg_2 + 3 + (((15 & arg[arg_2 + 1]) << 8) | arg[arg_2 + 2]) - 4;
  for (
    arg_2 += 12 + (((15 & arg[arg_2 + 10]) << 8) | arg[arg_2 + 11]);
    arg_2 < local_2;
  ) {
    const local = fn_d7c93c6f(arg, arg_2);
    const local_2 = ((15 & arg[arg_2 + 3]) << 8) | arg[arg_2 + 4];
    switch (arg[arg_2]) {
      case 207:
        if (!arg_4) {
          fn_54f3f4e5("ADTS AAC", arg_6);
          break;
        }
      case 15:
        if (-1 === local.audioPid) {
          local.audioPid = local;
        }
        break;
      case 21:
        if (-1 === local.id3Pid) {
          local.id3Pid = local;
        }
        break;
      case 219:
        if (!arg_4) {
          fn_54f3f4e5("H.264", arg_6);
          break;
        }
      case 27:
        if (-1 === local.videoPid) {
          local.videoPid = local;
        }
        break;
      case 3:
      case 4:
        if (arg_3.mpeg || arg_3.mp3) {
          if (-1 === local.audioPid) {
            local.audioPid = local;
            local.segmentAudioCodec = "mp3";
          }
        } else {
          arg_6.log("MPEG audio found, not supported in this browser");
        }
        break;
      case 193:
        if (!arg_4) {
          fn_54f3f4e5("AC-3", arg_6);
          break;
        }
      case 129:
        arg_6.warn("AC-3 in M2TS support not included in build");
        break;
      case 6:
        if (local_2 > 0) {
          let local = arg_2 + 5;
          let local_2 = local_2;
          while (local_2 > 2) {
            switch (arg[local]) {
              case 106:
                if (-1 === local.audioPid) {
                  arg_6.warn("AC-3 in M2TS support not included in build");
                }
                break;
              case 5:
                if (-1 === local.klvPid && arg_7.enableEmsgKLVMetadata) {
                  local.klvPid = local;
                  arg_6.log(`KLV metadata PID found: ${local}`);
                }
            }
            const local = arg[local + 1] + 2;
            local += local;
            local_2 -= local;
          }
        }
        break;
      case 194:
      case 135:
        fn_af754fb9(
          arg_5,
          new Error("Unsupported EC-3 in M2TS found"),
          arg_8,
          undefined,
          arg_6,
        );
        return local;
      case 36:
        fn_af754fb9(
          arg_5,
          new Error("Unsupported HEVC in M2TS found"),
          arg_8,
          undefined,
          arg_6,
        );
        return local;
    }
    arg_2 += local_2 + 5;
  }
  return local;
}
function fn_af754fb9(arg, arg_2, arg_3, arg_4, arg_5) {
  arg_5.warn(`parsing error: ${arg_2.message}`);
  arg.emit(local_c4934a06.ERROR, local_c4934a06.ERROR, {
    type: local_60b2d885.MEDIA_ERROR,
    details: local_61de2a22.FRAG_PARSING_ERROR,
    fatal: false,
    levelRetry: arg_4,
    chunkMeta: arg_3,
    error: arg_2,
    reason: arg_2.message,
  });
}
function fn_54f3f4e5(arg, arg_2) {
  arg_2.log(`${arg} with AES-128-CBC encryption found in unencrypted stream`);
}
function fn_e96605b7(arg, arg_2) {
  let local;
  let local_2;
  let local_3;
  let local_4;
  let local_5;
  let local_6 = 0;
  const local_7 = arg.data;
  if (!arg || arg.size === 0) {
    return null;
  }
  while (local_7[0].length < 19 && local_7.length > 1) {
    local_7[0] = fn_71efc4d4(local_7[0], local_7[1]);
    local_7.splice(1, 1);
  }
  local = local_7[0];
  if ((local[0] << 16) + (local[1] << 8) + local[2] === 1) {
    local_2 = (local[4] << 8) + local[5];
    if (local_2 && local_2 > arg.size - 6) {
      return null;
    }
    const local = local[7];
    if (192 & local) {
      local_4 =
        536870912 * (14 & local[9]) +
        4194304 * (255 & local[10]) +
        16384 * (254 & local[11]) +
        128 * (255 & local[12]) +
        (254 & local[13]) / 2;
      if (64 & local) {
        local_5 =
          536870912 * (14 & local[14]) +
          4194304 * (255 & local[15]) +
          16384 * (254 & local[16]) +
          128 * (255 & local[17]) +
          (254 & local[18]) / 2;
        if (local_4 - local_5 > 5400000) {
          arg_2.warn(
            `${Math.round((local_4 - local_5) / 90000)}s delta between PTS and DTS, align them`,
          );
          local_4 = local_5;
        }
      } else {
        local_5 = local_4;
      }
    }
    local_3 = local[8];
    let local_2 = local_3 + 9;
    if (arg.size <= local_2) {
      return null;
    }
    arg.size -= local_2;
    const local_3 = new Uint8Array(arg.size);
    for (let local = 0, local_2 = local_7.length; local < local_2; local++) {
      local = local_7[local];
      let local = local.byteLength;
      if (local_2) {
        if (local_2 > local) {
          local_2 -= local;
          continue;
        }
        local = local.subarray(local_2);
        local -= local_2;
        local_2 = 0;
      }
      local_3.set(local, local_6);
      local_6 += local;
    }
    if (local_2) {
      local_2 -= local_3 + 3;
    }
    return {
      data: local_3,
      pts: local_4,
      dts: local_5,
      len: local_2,
    };
  }
  return null;
}
class clazz_0d6d18d0 {
  constructor(arg) {
    this.logger = undefined;
    this.pid = 0;
    this.lastContinuityCounter = -1;
    this.integrityState = "ok";
    this.logger = arg;
  }
  get isCorrupted() {
    return this.integrityState !== "ok";
  }
  reset(arg) {
    this.pid = arg;
    this.lastContinuityCounter = -1;
    this.integrityState = "ok";
  }
  handlePacket(arg) {
    if (arg.byteLength < 4) {
      return;
    }
    const local = fn_d7c93c6f(arg, 0);
    if (local !== this.pid) {
      return void this.logger.debug(
        `Packet PID mismatch, expected ${this.pid} got ${local}`,
      );
    }
    const local_2 = (48 & arg[3]) >> 4;
    if (local_2 === 0) {
      return;
    }
    const local_3 = 15 & arg[3];
    const local_4 = this.lastContinuityCounter;
    this.lastContinuityCounter = local_3;
    const local_5 = (1 & local_2) != 0;
    if ((2 & local_2) != 0 && arg[4] != 0 && (128 & arg[5]) != 0) {
      return;
    }
    if (local_4 < 0) {
      return;
    }
    const local_6 = local_5 ? (local_4 + 1) & 15 : local_4;
    if (local_3 !== local_6) {
      return (
        this.logger.warn(
          `MPEG-TS Continuity Counter check failed for PID='${local}', CC=${local_3}, Expected-CC=${local_6} Last-CC=${local_4}`,
        ),
        void (this.integrityState = "cc-failed")
      );
    }
    if ((128 & arg[1]) != 0) {
      return (
        this.logger.warn(`MPEG-TS Packet had TEI flag set for PID='${local}'`),
        void (this.integrityState = "tei-bit")
      );
    }
  }
}
class clazz_41b52cfd {
  static getSilentFrame(arg, arg_2) {
    if (arg === "mp4a.40.2") {
      if (arg_2 === 1) {
        return new Uint8Array([0, 200, 0, 128, 35, 128]);
      }
      if (arg_2 === 2) {
        return new Uint8Array([33, 0, 73, 144, 2, 25, 0, 35, 128]);
      }
      if (arg_2 === 3) {
        return new Uint8Array([
          0, 200, 0, 128, 32, 132, 1, 38, 64, 8, 100, 0, 142,
        ]);
      }
      if (arg_2 === 4) {
        return new Uint8Array([
          0, 200, 0, 128, 32, 132, 1, 38, 64, 8, 100, 0, 128, 44, 128, 8, 2, 56,
        ]);
      }
      if (arg_2 === 5) {
        return new Uint8Array([
          0, 200, 0, 128, 32, 132, 1, 38, 64, 8, 100, 0, 130, 48, 4, 153, 0, 33,
          144, 2, 56,
        ]);
      }
      if (arg_2 === 6) {
        return new Uint8Array([
          0, 200, 0, 128, 32, 132, 1, 38, 64, 8, 100, 0, 130, 48, 4, 153, 0, 33,
          144, 2, 0, 178, 0, 32, 8, 224,
        ]);
      }
    } else {
      if (arg_2 === 1) {
        return new Uint8Array([
          1, 64, 34, 128, 163, 78, 230, 128, 186, 8, 0, 0, 0, 28, 6, 241, 193,
          10, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90,
          90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90,
          90, 90, 90, 90, 90, 90, 90, 94,
        ]);
      }
      if (arg_2 === 2) {
        return new Uint8Array([
          1, 64, 34, 128, 163, 94, 230, 128, 186, 8, 0, 0, 0, 0, 149, 0, 6, 241,
          161, 10, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90,
          90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90,
          90, 90, 90, 90, 90, 90, 94,
        ]);
      }
      if (arg_2 === 3) {
        return new Uint8Array([
          1, 64, 34, 128, 163, 94, 230, 128, 186, 8, 0, 0, 0, 0, 149, 0, 6, 241,
          161, 10, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90,
          90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90,
          90, 90, 90, 90, 90, 90, 94,
        ]);
      }
    }
  }
}
let local_657db3b7_14;
const local_3fb7f713 = {
  video: new Uint8Array([
    0, 0, 0, 0, 0, 0, 0, 0, 118, 105, 100, 101, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    0, 86, 105, 100, 101, 111, 72, 97, 110, 100, 108, 101, 114, 0,
  ]),
  audio: new Uint8Array([
    0, 0, 0, 0, 0, 0, 0, 0, 115, 111, 117, 110, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    0, 83, 111, 117, 110, 100, 72, 97, 110, 100, 108, 101, 114, 0,
  ]),
};
const local_a3cfd64c = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0]);
const local_3b83c200 = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
const local_3b83c200_2 = new Uint8Array([0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0]);
const local_a3cfd64c_2 = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0]);
const local_a3cfd64c_3 = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 1]);
const local_b790e0a9 = new Uint8Array([105, 115, 111, 109]);
const local_b790e0a9_2 = new Uint8Array([97, 118, 99, 49]);
const local_b790e0a9_3 = new Uint8Array([0, 0, 0, 1]);
class clazz_62f24ad2 {
  static box(arg, ...arg_2) {
    let local = 8;
    let local_2 = arg_2.length;
    const local_3 = local_2;
    while (local_2--) {
      local += arg_2[local_2].byteLength;
    }
    const local_4 = new Uint8Array(local);
    fn_401b8d04(local_4, 0, local);
    fn_401b8d04(local_4, 4, arg);
    local_2 = 0;
    for (local = 8; local_2 < local_3; local_2++) {
      local_4.set(arg_2[local_2], local);
      local += arg_2[local_2].byteLength;
    }
    return local_4;
  }
  static hdlr(arg) {
    return clazz_62f24ad2.box(local_0e80523a.hdlr, local_3fb7f713[arg]);
  }
  static mdat(arg) {
    return clazz_62f24ad2.box(local_0e80523a.mdat, arg);
  }
  static mdhd(arg, arg_2) {
    arg_2 *= arg;
    const local = Math.floor(arg_2 / (local_de28067f + 1));
    const local_2 = Math.floor(arg_2 % (local_de28067f + 1));
    return clazz_62f24ad2.box(
      local_0e80523a.mdhd,
      new Uint8Array([
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        2,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        3,
        (arg >> 24) & 255,
        (arg >> 16) & 255,
        (arg >> 8) & 255,
        255 & arg,
        local >> 24,
        (local >> 16) & 255,
        (local >> 8) & 255,
        255 & local,
        local_2 >> 24,
        (local_2 >> 16) & 255,
        (local_2 >> 8) & 255,
        255 & local_2,
        85,
        196,
        0,
        0,
      ]),
    );
  }
  static mdia(arg) {
    return clazz_62f24ad2.box(
      local_0e80523a.mdia,
      clazz_62f24ad2.mdhd(arg.timescale || 0, arg.duration || 0),
      clazz_62f24ad2.hdlr(arg.type),
      clazz_62f24ad2.minf(arg),
    );
  }
  static mfhd(arg) {
    return clazz_62f24ad2.box(
      local_0e80523a.mfhd,
      new Uint8Array([
        0,
        0,
        0,
        0,
        arg >> 24,
        (arg >> 16) & 255,
        (arg >> 8) & 255,
        255 & arg,
      ]),
    );
  }
  static minf(arg) {
    if (arg.type === "audio") {
      return clazz_62f24ad2.box(
        local_0e80523a.minf,
        clazz_62f24ad2.box(local_0e80523a.smhd, local_a3cfd64c_2),
        clazz_62f24ad2.DINF,
        clazz_62f24ad2.stbl(arg),
      );
    }
    return clazz_62f24ad2.box(
      local_0e80523a.minf,
      clazz_62f24ad2.box(local_0e80523a.vmhd, local_3b83c200_2),
      clazz_62f24ad2.DINF,
      clazz_62f24ad2.stbl(arg),
    );
  }
  static moof(arg, arg_2, arg_3) {
    return clazz_62f24ad2.box(
      local_0e80523a.moof,
      clazz_62f24ad2.mfhd(arg),
      clazz_62f24ad2.traf(arg_3, arg_2),
    );
  }
  static moov(arg) {
    let local = arg.length;
    const local_2 = [];
    while (local--) {
      local_2[local] = clazz_62f24ad2.trak(arg[local]);
    }
    return clazz_62f24ad2.box.apply(
      null,
      [
        local_0e80523a.moov,
        clazz_62f24ad2.mvhd(arg[0].timescale || 0, arg[0].duration || 0),
      ]
        .concat(local_2)
        .concat(clazz_62f24ad2.mvex(arg)),
    );
  }
  static mvex(arg) {
    let local = arg.length;
    const local_2 = [];
    while (local--) {
      local_2[local] = clazz_62f24ad2.trex(arg[local]);
    }
    return clazz_62f24ad2.box.apply(null, [local_0e80523a.mvex, ...local_2]);
  }
  static mvhd(arg, arg_2) {
    arg_2 *= arg;
    const local = Math.floor(arg_2 / (local_de28067f + 1));
    const local_2 = Math.floor(arg_2 % (local_de28067f + 1));
    const local_3 = new Uint8Array([
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      3,
      (arg >> 24) & 255,
      (arg >> 16) & 255,
      (arg >> 8) & 255,
      255 & arg,
      local >> 24,
      (local >> 16) & 255,
      (local >> 8) & 255,
      255 & local,
      local_2 >> 24,
      (local_2 >> 16) & 255,
      (local_2 >> 8) & 255,
      255 & local_2,
      0,
      1,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      64,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      255,
      255,
      255,
      255,
    ]);
    return clazz_62f24ad2.box(local_0e80523a.mvhd, local_3);
  }
  static sdtp(arg) {
    const local = arg.samples || [];
    const local_2 = new Uint8Array(4 + local.length);
    let local_3;
    let local_4;
    for (local_3 = 0; local_3 < local.length; local_3++) {
      local_4 = local[local_3].flags;
      local_2[local_3 + 4] =
        (local_4.dependsOn << 4) |
        (local_4.isDependedOn << 2) |
        local_4.hasRedundancy;
    }
    return clazz_62f24ad2.box(local_0e80523a.sdtp, local_2);
  }
  static stbl(arg) {
    return clazz_62f24ad2.box(
      local_0e80523a.stbl,
      clazz_62f24ad2.stsd(arg),
      clazz_62f24ad2.box(local_0e80523a.stts, local_a3cfd64c),
      clazz_62f24ad2.box(local_0e80523a.stsc, local_a3cfd64c),
      clazz_62f24ad2.box(local_0e80523a.stsz, local_3b83c200),
      clazz_62f24ad2.box(local_0e80523a.stco, local_a3cfd64c),
    );
  }
  static avc1(arg) {
    let local;
    let local_2;
    let local_3;
    let local_4 = [];
    let local_5 = [];
    for (local = 0; local < arg.sps.length; local++) {
      local_2 = arg.sps[local];
      local_3 = local_2.byteLength;
      local_4.push((local_3 >>> 8) & 255);
      local_4.push(255 & local_3);
      local_4 = local_4.concat(Array.prototype.slice.call(local_2));
    }
    for (local = 0; local < arg.pps.length; local++) {
      local_2 = arg.pps[local];
      local_3 = local_2.byteLength;
      local_5.push((local_3 >>> 8) & 255);
      local_5.push(255 & local_3);
      local_5 = local_5.concat(Array.prototype.slice.call(local_2));
    }
    const local_6 = clazz_62f24ad2.box(
      local_0e80523a.avcC,
      new Uint8Array(
        [1, local_4[3], local_4[4], local_4[5], 255, 224 | arg.sps.length]
          .concat(local_4)
          .concat([arg.pps.length])
          .concat(local_5),
      ),
    );
    const local_7 = arg.width;
    const local_8 = arg.height;
    const local_9 = arg.pixelRatio[0];
    const local_10 = arg.pixelRatio[1];
    return clazz_62f24ad2.box(
      local_0e80523a.avc1,
      new Uint8Array([
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        (local_7 >> 8) & 255,
        255 & local_7,
        (local_8 >> 8) & 255,
        255 & local_8,
        0,
        72,
        0,
        0,
        0,
        72,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        18,
        100,
        97,
        105,
        108,
        121,
        109,
        111,
        116,
        105,
        111,
        110,
        47,
        104,
        108,
        115,
        46,
        106,
        115,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        24,
        17,
        17,
      ]),
      local_6,
      clazz_62f24ad2.box(
        local_0e80523a.btrt,
        new Uint8Array([0, 28, 156, 128, 0, 45, 198, 192, 0, 45, 198, 192]),
      ),
      clazz_62f24ad2.box(
        local_0e80523a.pasp,
        new Uint8Array([
          local_9 >> 24,
          (local_9 >> 16) & 255,
          (local_9 >> 8) & 255,
          255 & local_9,
          local_10 >> 24,
          (local_10 >> 16) & 255,
          (local_10 >> 8) & 255,
          255 & local_10,
        ]),
      ),
    );
  }
  static esds(arg) {
    const local = arg.config;
    const local_2 = local.length;
    return new Uint8Array([
      0,
      0,
      0,
      0,
      3,
      23 + local_2,
      0,
      1,
      0,
      4,
      15 + local_2,
      64,
      21,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      5,
      local_2,
      ...local,
      6,
      1,
      2,
    ]);
  }
  static audioStsd(arg) {
    const local = arg.samplerate || 0;
    return new Uint8Array([
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      arg.channelCount || 0,
      0,
      16,
      0,
      0,
      0,
      0,
      (local >> 8) & 255,
      255 & local,
      0,
      0,
    ]);
  }
  static mp4a(arg) {
    return clazz_62f24ad2.box(
      local_0e80523a.mp4a,
      clazz_62f24ad2.audioStsd(arg),
      clazz_62f24ad2.box(local_0e80523a.esds, clazz_62f24ad2.esds(arg)),
    );
  }
  static mp3(arg) {
    return clazz_62f24ad2.box(
      local_0e80523a[".mp3"],
      clazz_62f24ad2.audioStsd(arg),
    );
  }
  static ac3(arg) {
    return clazz_62f24ad2.box(
      local_0e80523a["ac-3"],
      clazz_62f24ad2.audioStsd(arg),
      clazz_62f24ad2.box(local_0e80523a.dac3, arg.config),
    );
  }
  static stsd(arg) {
    const { segmentCodec: local } = arg;
    if (arg.type === "audio") {
      if (local === "aac") {
        return clazz_62f24ad2.box(
          local_0e80523a.stsd,
          local_a3cfd64c_3,
          clazz_62f24ad2.mp4a(arg),
        );
      }
      if (local === "mp3" && arg.codec === "mp3") {
        return clazz_62f24ad2.box(
          local_0e80523a.stsd,
          local_a3cfd64c_3,
          clazz_62f24ad2.mp3(arg),
        );
      }
    } else {
      if (!arg.pps || !arg.sps) {
        throw new Error("video track missing pps or sps");
      }
      if (local === "avc") {
        return clazz_62f24ad2.box(
          local_0e80523a.stsd,
          local_a3cfd64c_3,
          clazz_62f24ad2.avc1(arg),
        );
      }
    }
    throw new Error(
      `unsupported ${arg.type} segment codec (${local}/${arg.codec})`,
    );
  }
  static tkhd(arg) {
    const local = arg.id;
    const local_2 = (arg.duration || 0) * (arg.timescale || 0);
    const local_3 = arg.width || 0;
    const local_4 = arg.height || 0;
    const local_5 = Math.floor(local_2 / (local_de28067f + 1));
    const local_6 = Math.floor(local_2 % (local_de28067f + 1));
    return clazz_62f24ad2.box(
      local_0e80523a.tkhd,
      new Uint8Array([
        1,
        0,
        0,
        7,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        2,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        3,
        (local >> 24) & 255,
        (local >> 16) & 255,
        (local >> 8) & 255,
        255 & local,
        0,
        0,
        0,
        0,
        local_5 >> 24,
        (local_5 >> 16) & 255,
        (local_5 >> 8) & 255,
        255 & local_5,
        local_6 >> 24,
        (local_6 >> 16) & 255,
        (local_6 >> 8) & 255,
        255 & local_6,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        64,
        0,
        0,
        0,
        (local_3 >> 8) & 255,
        255 & local_3,
        0,
        0,
        (local_4 >> 8) & 255,
        255 & local_4,
        0,
        0,
      ]),
    );
  }
  static traf(arg, arg_2) {
    const local = clazz_62f24ad2.sdtp(arg);
    const local_2 = arg.id;
    const local_3 = Math.floor(arg_2 / (local_de28067f + 1));
    const local_4 = Math.floor(arg_2 % (local_de28067f + 1));
    return clazz_62f24ad2.box(
      local_0e80523a.traf,
      clazz_62f24ad2.box(
        local_0e80523a.tfhd,
        new Uint8Array([
          0,
          0,
          0,
          0,
          local_2 >> 24,
          (local_2 >> 16) & 255,
          (local_2 >> 8) & 255,
          255 & local_2,
        ]),
      ),
      clazz_62f24ad2.box(
        local_0e80523a.tfdt,
        new Uint8Array([
          1,
          0,
          0,
          0,
          local_3 >> 24,
          (local_3 >> 16) & 255,
          (local_3 >> 8) & 255,
          255 & local_3,
          local_4 >> 24,
          (local_4 >> 16) & 255,
          (local_4 >> 8) & 255,
          255 & local_4,
        ]),
      ),
      clazz_62f24ad2.trun(arg, local.length + 16 + 20 + 8 + 16 + 8 + 8),
      local,
    );
  }
  static trak(arg) {
    arg.duration = arg.duration || 4294967295;
    return clazz_62f24ad2.box(
      local_0e80523a.trak,
      clazz_62f24ad2.tkhd(arg),
      clazz_62f24ad2.mdia(arg),
    );
  }
  static trex(arg) {
    const local = arg.id;
    return clazz_62f24ad2.box(
      local_0e80523a.trex,
      new Uint8Array([
        0,
        0,
        0,
        0,
        local >> 24,
        (local >> 16) & 255,
        (local >> 8) & 255,
        255 & local,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        0,
        1,
      ]),
    );
  }
  static trun(arg, arg_2) {
    const local = arg.samples || [];
    const local_2 = local.length;
    const local_3 = 12 + 16 * local_2;
    const local_4 = new Uint8Array(local_3);
    let local_5;
    let local_6;
    let local_7;
    let local_8;
    let local_9;
    let local_10;
    arg_2 += 8 + local_3;
    local_4.set(
      [
        arg.type === "video" ? 1 : 0,
        0,
        15,
        1,
        (local_2 >>> 24) & 255,
        (local_2 >>> 16) & 255,
        (local_2 >>> 8) & 255,
        255 & local_2,
        (arg_2 >>> 24) & 255,
        (arg_2 >>> 16) & 255,
        (arg_2 >>> 8) & 255,
        255 & arg_2,
      ],
      0,
    );
    for (local_5 = 0; local_5 < local_2; local_5++) {
      local_6 = local[local_5];
      local_7 = local_6.duration;
      local_8 = local_6.size;
      local_9 = local_6.flags;
      local_10 = local_6.cts;
      local_4.set(
        [
          (local_7 >>> 24) & 255,
          (local_7 >>> 16) & 255,
          (local_7 >>> 8) & 255,
          255 & local_7,
          (local_8 >>> 24) & 255,
          (local_8 >>> 16) & 255,
          (local_8 >>> 8) & 255,
          255 & local_8,
          (local_9.isLeading << 2) | local_9.dependsOn,
          (local_9.isDependedOn << 6) |
            (local_9.hasRedundancy << 4) |
            (local_9.paddingValue << 1) |
            local_9.isNonSync,
          61440 & local_9.degradPrio,
          15 & local_9.degradPrio,
          (local_10 >>> 24) & 255,
          (local_10 >>> 16) & 255,
          (local_10 >>> 8) & 255,
          255 & local_10,
        ],
        12 + 16 * local_5,
      );
    }
    return clazz_62f24ad2.box(local_0e80523a.trun, local_4);
  }
  static initSegment(arg) {
    const local = clazz_62f24ad2.moov(arg);
    return fn_71efc4d4(clazz_62f24ad2.FTYP, local);
  }
  static hvc1(arg) {
    return new Uint8Array();
  }
}
local_657db3b7_14 = clazz_62f24ad2;
clazz_62f24ad2.FTYP = local_657db3b7_14.box(
  local_0e80523a.ftyp,
  local_b790e0a9,
  local_b790e0a9_3,
  local_b790e0a9,
  local_b790e0a9_2,
);
clazz_62f24ad2.DINF = local_657db3b7_14.box(
  local_0e80523a.dinf,
  local_657db3b7_14.box(
    local_0e80523a.dref,
    new Uint8Array([
      0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 12, 117, 114, 108, 32, 0, 0, 0, 1,
    ]),
  ),
);
function fn_003d4156(arg, arg_2 = false) {
  return (function (arg, arg_2, arg_3 = 1, arg_4 = false) {
    const local = arg * arg_2 * arg_3;
    if (arg_4) {
      return Math.round(local);
    }
    return local;
  })(arg, 1000, 1 / 90000, arg_2);
}
function fn_cdf0c249(arg) {
  const { baseTime: local, timescale: local_2, trackId: local_3 } = arg;
  return `${local / local_2} (${local}/${local_2}) trackId: ${local_3}`;
}
const local_f06debfc_6 = 8589934592;
function fn_9196f831(arg, arg_2, arg_3, arg_4) {
  return {
    duration: arg_2,
    size: arg_3,
    cts: arg_4,
    flags: {
      isLeading: 0,
      isDependedOn: 0,
      hasRedundancy: 0,
      degradPrio: 0,
      dependsOn: arg ? 2 : 1,
      isNonSync: arg ? 0 : 1,
      paddingValue: 0,
    },
  };
}
class clazz_b1789675 extends clazz_2681b65c {
  constructor(arg, arg_2, arg_3, arg_4) {
    super("mp4-remuxer", arg_4);
    this.observer = undefined;
    this.config = undefined;
    this.typeSupported = undefined;
    this.ISGenerated = false;
    this._initPTS = null;
    this._initDTS = null;
    this.nextVideoTs = null;
    this.nextAudioTs = null;
    this.videoSampleDuration = null;
    this.isAudioContiguous = false;
    this.isVideoContiguous = false;
    this.videoTrackConfig = undefined;
    this.observer = arg;
    this.config = arg_2;
    this.typeSupported = arg_3;
    this.ISGenerated = false;
  }
  destroy() {
    this.config = null;
    this.videoTrackConfig = null;
    this._initPTS = null;
    this._initDTS = null;
  }
  resetTimeStamp(arg) {
    const local = this._initPTS;
    if (!(
      local &&
      arg &&
      arg.trackId === local.trackId &&
      arg.baseTime === local.baseTime &&
      arg.timescale === local.timescale
    )) {
      this.log(
        `Reset initPTS: ${local ? fn_cdf0c249(local) : local} > ${arg ? fn_cdf0c249(arg) : arg}`,
      );
    }
    this._initPTS = arg;
    this._initDTS = arg;
  }
  resetNextTimestamp() {
    this.log("reset next timestamp");
    this.isVideoContiguous = false;
    this.isAudioContiguous = false;
  }
  resetInitSegment() {
    this.log("ISGenerated flag reset");
    this.ISGenerated = false;
    this.videoTrackConfig = undefined;
  }
  getVideoStartPts(arg) {
    let local = false;
    const local_2 = arg[0].pts;
    const local_3 = arg.reduce((arg, arg_2) => {
      let local = arg_2.pts;
      let local_2 = local - arg;
      if (local_2 < -4294967296) {
        local = true;
        local = fn_238109d6(local, local_2);
        local_2 = local - arg;
      }
      if (local_2 > 0) {
        return arg;
      }
      return local;
    }, local_2);
    if (local) {
      this.debug("PTS rollover detected");
    }
    return local_3;
  }
  remux(arg, arg_2, arg_3, arg_4, arg_5, arg_6, arg_7, arg_8, arg_9) {
    let local;
    let local_2;
    let local_3;
    let local_4;
    let local_5;
    let local_6;
    let local_7 = arg_5;
    let local_8 = arg_5;
    const local_9 = !arg_9.iframe && arg.pid > -1;
    const local_10 = arg_2.pid > -1;
    const local_11 = arg_2.samples.length;
    const local_12 = arg.samples.length > 0;
    const local_13 = (arg_7 && local_11 > 0) || local_11 > 1;
    if (
      ((!local_9 || local_12) && (!local_10 || local_13)) ||
      this.ISGenerated ||
      arg_7
    ) {
      if (this.ISGenerated) {
        let local;
        let local_2;
        let local_3;
        let local_4;
        const local_5 = this.videoTrackConfig;
        if (
          (local_5 &&
            (arg_2.width !== local_5.width ||
              arg_2.height !== local_5.height ||
              ((local = arg_2.pixelRatio) == null ? undefined : local[0]) !==
                ((local_2 = local_5.pixelRatio) == null
                  ? undefined
                  : local_2[0]) ||
              ((local_3 = arg_2.pixelRatio) == null
                ? undefined
                : local_3[1]) !==
                ((local_4 = local_5.pixelRatio) == null
                  ? undefined
                  : local_4[1]))) ||
          (!local_5 && local_13) ||
          (this.nextAudioTs === null && local_12)
        ) {
          this.resetInitSegment();
        }
      }
      if (!this.ISGenerated) {
        local_3 = this.generateIS(arg, arg_2, arg_5, arg_6);
      }
      const local = this.isVideoContiguous;
      let local_2;
      let local_3 = -1;
      if (
        local_13 &&
        ((local_3 = (function (arg) {
          for (let local = 0; local < arg.length; local++) {
            if (arg[local].key) {
              return local;
            }
          }
          return -1;
        })(arg_2.samples)),
        !local && this.config.forceKeyFrameOnDiscontinuity)
      ) {
        local_6 = true;
        if (local_3 > 0) {
          this.warn(
            `Dropped ${local_3} out of ${local_11} video samples due to a missing keyframe`,
          );
          const local = this.getVideoStartPts(arg_2.samples);
          arg_2.samples = arg_2.samples.slice(local_3);
          arg_2.dropped += local_3;
          local_8 += (arg_2.samples[0].pts - local) / arg_2.inputTimeScale;
          local_2 = local_8;
        } else {
          if (-1 === local_3) {
            this.warn(`No keyframe found out of ${local_11} video samples`);
            local_6 = false;
          }
        }
      }
      if (this.ISGenerated) {
        if (local_12 && local_13 && arg_5) {
          const local = this.getVideoStartPts(arg_2.samples);
          const local_2 =
            (fn_238109d6(arg.samples[0].pts, local) - local) /
            arg_2.inputTimeScale;
          local_7 += Math.max(0, local_2);
          local_8 += Math.max(0, -local_2);
        }
        if (local_12) {
          if (!arg.samplerate) {
            this.warn("regenerate InitSegment as audio detected");
            local_3 = this.generateIS(arg, arg_2, arg_5, arg_6);
          }
          local_2 = this.remuxAudio(
            arg,
            local_7,
            this.isAudioContiguous,
            arg_6,
            local_10 || local_13 || arg_8 === local_979dabf5.AUDIO
              ? local_8
              : undefined,
            arg_9,
          );
          if (local_13) {
            const local = local_2 ? local_2.endPTS - local_2.startPTS : 0;
            if (!arg_2.inputTimeScale) {
              this.warn("regenerate InitSegment as video detected");
              local_3 = this.generateIS(arg, arg_2, arg_5, arg_6);
            }
            local = this.remuxVideo(arg_2, local_8, local, local, arg_9);
          }
        } else {
          if (local_13) {
            local = this.remuxVideo(arg_2, local_8, local, 0, arg_9);
          }
        }
        if (local) {
          local.firstKeyFrame = local_3;
          local.independent = -1 !== local_3;
          local.firstKeyFramePTS = local_2;
        }
      }
    }
    this.ISGenerated &&
      this._initPTS &&
      this._initDTS &&
      (arg_3.samples.length &&
        (local_5 = fn_e31dd652(arg_3, arg_5, this._initPTS, this._initDTS)),
      arg_4.samples.length &&
        (local_4 = fn_d1b9411b(arg_4, arg_5, this._initPTS)));
    return {
      audio: local_2,
      video: local,
      initSegment: local_3,
      independent: local_6,
      text: local_4,
      id3: local_5,
    };
  }
  computeInitPts(arg, arg_2, arg_3, arg_4) {
    const local = Math.round(arg_3 * arg_2);
    let local_2 = fn_238109d6(arg, local);
    if (local_2 < local) {
      for (
        this.log(
          `Adjusting PTS for rollover in timeline near ${(local - local_2) / arg_2} ${arg_4}`,
        );
        local_2 < local;
      ) {
        local_2 += local_f06debfc_6;
      }
    }
    return local_2 - local;
  }
  generateIS(arg, arg_2, arg_3, arg_4) {
    const local = arg.samples;
    const local_2 = arg_2.samples;
    const local_3 = this.typeSupported;
    const local_4 = {};
    const local_5 = this._initPTS;
    const local_6 = !local_5 || arg_4;
    let local_7;
    let local_8;
    let local_9;
    let local_10 = "audio/mp4";
    let local_11 = -1;
    if (local_6) {
      local_7 = local_8 = Infinity;
    }
    if (arg.config && local.length) {
      arg.timescale = arg.samplerate;
      switch (arg.segmentCodec) {
        case "mp3":
          if (local_3.mpeg) {
            local_10 = "audio/mpeg";
            arg.codec = "";
          } else if (local_3.mp3) {
            arg.codec = "mp3";
          }
          break;
        case "ac3":
          arg.codec = "ac-3";
      }
      local_4.audio = {
        id: "audio",
        container: local_10,
        codec: arg.codec,
        initSegment:
          arg.segmentCodec === "mp3" && local_3.mpeg
            ? new Uint8Array(0)
            : clazz_62f24ad2.initSegment([arg]),
        metadata: {
          channelCount: arg.channelCount,
        },
      };
      if (local_6) {
        local_11 = arg.id;
        local_9 = arg.inputTimeScale;
        const local = this.computeInitPts(
          local[0].pts,
          local_9,
          arg_3,
          "audio",
        );
        if (
          !local_5 ||
          local_9 !== local_5.timescale ||
          (arg_3 === 0 && local < local_5.baseTime)
        ) {
          local_7 = local_8 = local;
        }
      }
    }
    if (arg_2.sps && arg_2.pps && local_2.length) {
      arg_2.timescale = arg_2.inputTimeScale;
      local_4.video = {
        id: "main",
        container: "video/mp4",
        codec: arg_2.codec,
        initSegment: clazz_62f24ad2.initSegment([arg_2]),
        metadata: {
          width: arg_2.width,
          height: arg_2.height,
        },
      };
      if (local_6) {
        local_11 = arg_2.id;
        local_9 = arg_2.inputTimeScale;
        const local = this.getVideoStartPts(local_2);
        const local_2 = fn_238109d6(local_2[0].dts, local);
        const local_3 = this.computeInitPts(local_2, local_9, arg_3, "video");
        const local_4 = this.computeInitPts(local, local_9, arg_3, "video");
        if (
          !local_5 ||
          local_9 !== local_5.timescale ||
          local_2369c5e7(local_7) ||
          (arg_3 === 0 && local_4 < local_5.baseTime)
        ) {
          local_8 = Math.min(local_8, local_3);
          local_7 = Math.min(local_7, local_3);
        }
      }
      this.videoTrackConfig = {
        width: arg_2.width,
        height: arg_2.height,
        pixelRatio: arg_2.pixelRatio,
      };
    }
    if (Object.keys(local_4).length) {
      this.ISGenerated = true;
      if (local_6 && local_2369c5e7(local_7)) {
        if (local_5) {
          this.warn(
            `Timestamps at playlist time: ${arg_4 ? "" : "~"}${arg_3} ${local_7 / local_9} != initPTS: ${local_5.baseTime / local_5.timescale} (${local_5.baseTime}/${local_5.timescale}) trackId: ${local_5.trackId}`,
          );
        }
        this.log(
          `Found initPTS at playlist time: ${arg_3} offset: ${local_7 / local_9} (${local_7}/${local_9}) trackId: ${local_11}`,
        );
        this._initPTS = {
          baseTime: local_7,
          timescale: local_9,
          trackId: local_11,
        };
        this._initDTS = {
          baseTime: local_8,
          timescale: local_9,
          trackId: local_11,
        };
      } else {
        local_7 = local_9 = undefined;
      }
      return {
        tracks: local_4,
        initPTS: local_7,
        timescale: local_9,
        trackId: local_11,
      };
    }
  }
  remuxVideo(arg, arg_2, arg_3, arg_4, arg_5) {
    const local = arg.inputTimeScale;
    const local_2 = arg.samples;
    const local_3 = [];
    const local_4 = local_2.length;
    const local_5 = this._initPTS;
    const local_6 = (local_5.baseTime * local) / local_5.timescale;
    let local_7;
    let local_8;
    let local_9 = this.nextVideoTs;
    let local_10 = 8;
    let local_11 = this.videoSampleDuration;
    let local_12 = Number.POSITIVE_INFINITY;
    let local_13 = Number.NEGATIVE_INFINITY;
    let local_14 = false;
    if (!arg_3 || local_9 === null) {
      const local = local_6 + arg_2 * local;
      const local_2 =
        local_2[0].pts - fn_238109d6(local_2[0].dts, local_2[0].pts);
      if (
        fn_5afc1340() &&
        local_9 !== null &&
        Math.abs(local - local_2 - (local_9 + local_6)) < 15000
      ) {
        arg_3 = true;
      } else {
        local_9 = local - local_2 - local_6;
      }
    }
    const local_15 = local_9 + local_6;
    for (let local = 0; local < local_4; local++) {
      const local = local_2[local];
      local.pts = fn_238109d6(local.pts, local_15);
      local.dts = fn_238109d6(local.dts, local_15);
      if (local.dts < local_2[local > 0 ? local - 1 : local].dts) {
        local_14 = true;
      }
    }
    if (local_14) {
      local_2.sort(function (arg, arg_2) {
        const local = arg.dts - arg_2.dts;
        const local_2 = arg.pts - arg_2.pts;
        return local || local_2;
      });
    }
    local_7 = local_2[0].dts;
    local_8 = local_2[local_2.length - 1].dts;
    const local_16 = local_8 - local_7;
    const local_17 = local_16
      ? Math.round(local_16 / (local_4 - 1))
      : local_11 || arg.inputTimeScale / 30;
    if (arg_3) {
      const local = local_7 - local_15;
      const local_2 = local > local_17;
      const local_3 = local < -1;
      if (
        (local_2 || local_3) &&
        (local_2
          ? this.warn(
              `${(arg.segmentCodec || "").toUpperCase()}: ${fn_003d4156(local, true)} ms (${local}dts) hole between fragments detected at ${arg_2.toFixed(3)}`,
            )
          : this.warn(
              `${(arg.segmentCodec || "").toUpperCase()}: ${fn_003d4156(-local, true)} ms (${local}dts) overlapping between fragments detected at ${arg_2.toFixed(3)}`,
            ),
        !local_3 || local_15 >= local_2[0].pts || fn_5afc1340())
      ) {
        local_7 = local_15;
        const local = local_2[0].pts - local;
        if (local_2) {
          local_2[0].dts = local_7;
          local_2[0].pts = local;
        } else {
          let local = true;
          for (
            let local = 0;
            local < local_2.length && !(local_2[local].dts > local && local);
            local++
          ) {
            const local = local_2[local].pts;
            local_2[local].dts -= local;
            local_2[local].pts -= local;
            if (local < local_2.length - 1) {
              const local = local_2[local + 1].pts;
              local = local <= local_2[local].pts == local <= local;
            }
          }
        }
        this.log(
          `Video: Initial PTS/DTS adjusted: ${fn_003d4156(local, true)}/${fn_003d4156(local_7, true)}, delta: ${fn_003d4156(local, true)} ms`,
        );
      }
    }
    local_7 = Math.max(0, local_7);
    let local_18 = 0;
    let local_19 = 0;
    let local_20 = local_7;
    for (let local = 0; local < local_4; local++) {
      const local = local_2[local];
      const local_2 = local.units;
      const local_3 = local_2.length;
      let local_4 = 0;
      for (let local = 0; local < local_3; local++) {
        local_4 += local_2[local].data.length;
      }
      local_19 += local_4;
      local_18 += local_3;
      local.length = local_4;
      if (local.dts < local_20) {
        local.dts = local_20;
        local_20 += (local_17 / 4) | 0 || 1;
      } else {
        local_20 = local.dts;
      }
      local_12 = Math.min(local.pts, local_12);
      local_13 = Math.max(local.pts, local_13);
    }
    local_8 = local_2[local_4 - 1].dts;
    const local_21 = local_19 + 4 * local_18 + 8;
    let local_22;
    try {
      local_22 = new Uint8Array(local_21);
    } catch (error) {
      return void this.observer.emit(
        local_c4934a06.ERROR,
        local_c4934a06.ERROR,
        {
          type: local_60b2d885.MUX_ERROR,
          details: local_61de2a22.REMUX_ALLOC_ERROR,
          fatal: false,
          chunkMeta: arg_5,
          error: error,
          bytes: local_21,
          reason: `fail allocating video mdat ${local_21}`,
        },
      );
    }
    fn_401b8d04(local_22, 0, local_21);
    fn_401b8d04(local_22, 4, local_0e80523a.mdat);
    let local_23 = false;
    let local_24 = Number.POSITIVE_INFINITY;
    let local_25 = Number.POSITIVE_INFINITY;
    let local_26 = Number.NEGATIVE_INFINITY;
    let local_27 = Number.NEGATIVE_INFINITY;
    for (let local = 0; local < local_4; local++) {
      const local = local_2[local];
      const local_2 = local.units;
      let local_3;
      let local_4 = 0;
      for (let local = 0, local_2 = local_2.length; local < local_2; local++) {
        const local = local_2[local];
        const local_2 = local.data;
        const local_3 = local.data.byteLength;
        fn_401b8d04(local_22, local_10, local_3);
        local_10 += 4;
        local_22.set(local_2, local_10);
        local_10 += local_3;
        local_4 += 4 + local_3;
      }
      if (local < local_4 - 1) {
        local_11 = local_2[local + 1].dts - local.dts;
        local_3 = local_2[local + 1].pts - local.pts;
      } else {
        const local = this.config;
        const local_2 =
          local > 0 ? local.dts - local_2[local - 1].dts : local_17;
        local_3 = local > 0 ? local.pts - local_2[local - 1].pts : local_17;
        if (local.stretchShortVideoTrack && this.nextAudioTs !== null) {
          const local = Math.floor(local.maxBufferHole * local);
          const local_2 =
            (arg_4 ? local_12 + arg_4 * local : this.nextAudioTs + local_6) -
            local.pts;
          if (local_2 > local) {
            local_11 = local_2 - local_2;
            if (local_11 < 0) {
              local_11 = local_2;
            } else {
              local_23 = true;
            }
            this.log(
              `It is approximately ${local_2 / 90} ms to the next segment; using duration ${local_11 / 90} ms for the last video frame.`,
            );
          } else {
            local_11 = local_2;
          }
        } else {
          local_11 = local_2;
        }
      }
      let local_5 = Math.round(local.pts - local.dts);
      local_24 = Math.min(local_24, local_11);
      local_26 = Math.max(local_26, local_11);
      local_25 = Math.min(local_25, local_3);
      local_27 = Math.max(local_27, local_3);
      if (!arg_3 && local === 0 && local_5 > local_11) {
        const local = Math.round(local_5 / local_17) * local_17;
        if (local - local_5 == 1) {
          this.log(`pad first CTS ${local_5} -> ${local} of sn: ${arg_5.sn}`);
          local_5 = local;
        }
      }
      local_3.push(fn_9196f831(local.key, local_11, local_4, local_5));
    }
    if (local_3.length) {
      const local = fn_5afc1340();
      if (local) {
        if (local < 70) {
          const local = local_3[0].flags;
          local.dependsOn = 2;
          local.isNonSync = 0;
        }
      } else if (
        (function () {
          if (local_657db3b7_12 === undefined) {
            const local = local_95a4cb72.match(/Safari\/(\d+)/i);
            local_657db3b7_12 = local ? parseInt(local[1]) : 0;
          }
          return local_657db3b7_12;
        })() &&
        local_27 - local_25 < local_26 - local_24 &&
        local_17 / local_26 < 0.025 &&
        local_3[0].cts === 0
      ) {
        this.warn(
          "Found irregular gaps in sample duration. Using PTS instead of DTS to determine MP4 sample duration.",
        );
        let local = local_7;
        for (
          let local = 0, local_2 = local_3.length;
          local < local_2;
          local++
        ) {
          const local = local + local_3[local].duration;
          const local_2 = local + local_3[local].cts;
          if (local < local_2 - 1) {
            const local = local + local_3[local + 1].cts;
            local_3[local].duration = local - local_2;
          } else {
            local_3[local].duration = local
              ? local_3[local - 1].duration
              : local_17;
          }
          local_3[local].cts = 0;
          local = local;
        }
      }
    }
    local_11 = local_23 || !local_11 ? local_17 : local_11;
    const local_28 = local_8 + local_11;
    this.nextVideoTs = local_9 = local_28 - local_6;
    this.videoSampleDuration = local_11;
    this.isVideoContiguous = true;
    const local_29 = {
      data1: clazz_62f24ad2.moof(
        arg_5.sn,
        local_7,
        fn_8e948dc5(arg, {
          samples: local_3,
        }),
      ),
      data2: local_22,
      startPTS: (local_12 - local_6) / local,
      endPTS: (local_13 + local_11 - local_6) / local,
      startDTS: (local_7 - local_6) / local,
      endDTS: local_9 / local,
      type: "video",
      hasAudio: false,
      hasVideo: true,
      nb: local_3.length,
      dropped: arg.dropped,
    };
    arg.samples = [];
    arg.dropped = 0;
    return local_29;
  }
  getSamplesPerFrame(arg) {
    switch (arg.segmentCodec) {
      case "mp3":
        return 1152;
      case "ac3":
        return 1536;
      default:
        return 1024;
    }
  }
  remuxAudio(arg, arg_2, arg_3, arg_4, arg_5, arg_6) {
    const local = arg.inputTimeScale;
    const local_2 = local / (arg.samplerate ? arg.samplerate : local);
    const local_3 = this.getSamplesPerFrame(arg);
    const local_4 = local_3 * local_2;
    const local_5 = this._initPTS;
    const local_6 = arg.segmentCodec === "mp3" && this.typeSupported.mpeg;
    const local_7 = [];
    const local_8 = arg_5 !== undefined;
    let local_9 = arg.samples;
    let local_10 = local_6 ? 0 : 8;
    let local_11 = this.nextAudioTs || -1;
    const local_12 = (local_5.baseTime * local) / local_5.timescale;
    const local_13 = local_12 + arg_2 * local;
    this.isAudioContiguous = arg_3 =
      arg_3 ||
      (local_9.length &&
        local_11 > 0 &&
        ((arg_4 && Math.abs(local_13 - (local_11 + local_12)) < 9000) ||
          Math.abs(
            fn_238109d6(local_9[0].pts, local_13) - (local_11 + local_12),
          ) <
            20 * local_4));
    local_9.forEach(function (arg) {
      arg.pts = fn_238109d6(arg.pts, local_13);
    });
    if (!arg_3 || local_11 < 0) {
      const local = local_9.length;
      local_9 = local_9.filter((arg) => arg.pts >= 0);
      if (local !== local_9.length) {
        this.warn(
          `Removed ${local_9.length - local} of ${local} samples (initPTS ${local_12} / ${local})`,
        );
      }
      if (!local_9.length) {
        return;
      }
      local_11 =
        arg_5 === 0
          ? 0
          : arg_4 && !local_8
            ? Math.max(0, local_13 - local_12)
            : local_9[0].pts - local_12;
    }
    if (arg.segmentCodec === "aac") {
      const local = this.config.maxAudioFramesDrift;
      for (
        let local = 0, local_2 = local_11 + local_12;
        local < local_9.length;
        local++
      ) {
        const local = local_9[local];
        const local_2 = local.pts;
        const local_3 = local_2 - local_2;
        const local_4 = Math.abs((1000 * local_3) / local);
        if (local_3 <= -local * local_4 && local_8) {
          if (local === 0) {
            this.warn(
              `Audio frame @ ${(local_2 / local).toFixed(3)}s overlaps marker by ${Math.round((1000 * local_3) / local)} ms.`,
            );
            this.nextAudioTs = local_11 = local_2 - local_12;
            local_2 = local_2;
          }
        } else if (local_3 >= local * local_4 && local_4 < 10000 && local_8) {
          let local = Math.round(local_3 / local_4);
          for (
            local_2 = local_2 - local * local_4;
            local_2 < 0 && local && local_4;
          ) {
            local--;
            local_2 += local_4;
          }
          if (local === 0) {
            this.nextAudioTs = local_11 = local_2 - local_12;
          }
          this.warn(
            `Injecting ${local} audio frames @ ${((local_2 - local_12) / local).toFixed(3)}s due to ${Math.round((1000 * local_3) / local)} ms gap.`,
          );
          for (let local = 0; local < local; local++) {
            let local = clazz_41b52cfd.getSilentFrame(
              arg.parsedCodec || arg.manifestCodec || arg.codec,
              arg.channelCount,
            );
            if (!local) {
              this.log(
                "Unable to get silent frame for given audio codec; duplicating last frame instead.",
              );
              local = local.unit.subarray();
            }
            local_9.splice(local, 0, {
              unit: local,
              pts: local_2,
            });
            local_2 += local_4;
            local++;
          }
        }
        local.pts = local_2;
        local_2 += local_4;
      }
    }
    let local_14;
    let local_15 = null;
    let local_16 = null;
    let local_17 = 0;
    let local_18 = local_9.length;
    while (local_18--) {
      local_17 += local_9[local_18].unit.byteLength;
    }
    for (let local = 0, local_2 = local_9.length; local < local_2; local++) {
      const local = local_9[local];
      const local_2 = local.unit;
      let local_3 = local.pts;
      if (local_16 !== null) {
        local_7[local - 1].duration = Math.round(
          (local_3 - local_16) / local_2,
        );
      } else {
        if (arg_3 && arg.segmentCodec === "aac") {
          local_3 = local_11 + local_12;
        }
        local_15 = local_3;
        if (!(local_17 > 0)) {
          return;
        }
        local_17 += local_10;
        try {
          local_14 = new Uint8Array(local_17);
        } catch (error) {
          return void this.observer.emit(
            local_c4934a06.ERROR,
            local_c4934a06.ERROR,
            {
              type: local_60b2d885.MUX_ERROR,
              details: local_61de2a22.REMUX_ALLOC_ERROR,
              fatal: false,
              chunkMeta: arg_6,
              error: error,
              bytes: local_17,
              reason: `fail allocating audio mdat ${local_17}`,
            },
          );
        }
        if (!local_6) {
          fn_401b8d04(local_14, 0, local_17);
          fn_401b8d04(local_14, 4, local_0e80523a.mdat);
        }
      }
      if (local_14) {
        local_14.set(local_2, local_10);
      }
      const local_4 = local_2.byteLength;
      local_10 += local_4;
      local_7.push(fn_9196f831(true, local_3, local_4, 0));
      local_16 = local_3;
    }
    const local_19 = local_7.length;
    if (!local_19) {
      return;
    }
    const local_20 = local_7[local_7.length - 1];
    local_11 = local_16 - local_12;
    this.nextAudioTs = local_11 + local_2 * local_20.duration;
    const local_21 = local_6
      ? new Uint8Array(0)
      : clazz_62f24ad2.moof(arg.sequenceNumber++, local_15 / local_2, {
          ...arg,
          samples: local_7,
        });
    arg.samples = [];
    const local_22 = (local_15 - local_12) / local;
    const local_23 = this.nextAudioTs / local;
    const local_24 = {
      data1: local_21,
      data2: local_14,
      startPTS: local_22,
      endPTS: local_23,
      startDTS: local_22,
      endDTS: local_23,
      type: "audio",
      hasAudio: true,
      hasVideo: false,
      nb: local_19,
    };
    this.isAudioContiguous = true;
    return local_24;
  }
}
function fn_238109d6(arg, arg_2) {
  let local;
  if (arg_2 === null) {
    return arg;
  }
  for (
    local = arg_2 < arg ? -local_f06debfc_6 : local_f06debfc_6;
    Math.abs(arg - arg_2) > 4294967296;
  ) {
    arg += local;
  }
  return arg;
}
function fn_e31dd652(arg, arg_2, arg_3, arg_4) {
  const local = arg.samples.length;
  if (!local) {
    return;
  }
  const local_2 = arg.inputTimeScale;
  for (let local = 0; local < local; local++) {
    const local = arg.samples[local];
    local.pts =
      fn_238109d6(
        local.pts - (arg_3.baseTime * local_2) / arg_3.timescale,
        arg_2 * local_2,
      ) / local_2;
    local.dts =
      fn_238109d6(
        local.dts - (arg_4.baseTime * local_2) / arg_4.timescale,
        arg_2 * local_2,
      ) / local_2;
  }
  const local_3 = arg.samples;
  arg.samples = [];
  return {
    samples: local_3,
  };
}
function fn_d1b9411b(arg, arg_2, arg_3) {
  const local = arg.samples.length;
  if (!local) {
    return;
  }
  const local_2 = arg.inputTimeScale;
  for (let local = 0; local < local; local++) {
    const local = arg.samples[local];
    local.pts =
      fn_238109d6(
        local.pts - (arg_3.baseTime * local_2) / arg_3.timescale,
        arg_2 * local_2,
      ) / local_2;
  }
  arg.samples.sort((arg, arg_2) => arg.pts - arg_2.pts);
  const local_3 = arg.samples;
  arg.samples = [];
  return {
    samples: local_3,
  };
}
function fn_9c6414ad(arg, arg_2, arg_3 = false) {
  if ((arg == null ? undefined : arg.start) !== undefined) {
    return (arg.start + (arg_3 ? arg.duration : 0)) / arg.timescale;
  }
  return arg_2;
}
function fn_53cfca23(arg, arg_2, arg_3) {
  const local = arg.codec;
  if (local && local.length > 4) {
    return local;
  }
  if (arg_2 === local_7ff43735.AUDIO) {
    if (local === "ec-3" || local === "ac-3" || local === "alac") {
      return local;
    }
    if (local === "fLaC" || local === "Opus") {
      return fn_c7734ab6(local, false);
    }
    arg_3.warn(`Unhandled audio codec "${local}" in mp4 MAP`);
    return local || "mp4a";
  }
  if (local === "mjpg") {
    return local;
  }
  return (
    arg_3.warn(`Unhandled video codec "${local}" in mp4 MAP`),
    local || "avc1"
  );
}
let local_657db3b7_15;
try {
  local_657db3b7_15 = self.performance.now.bind(self.performance);
} catch (error) {
  local_657db3b7_15 = Date.now;
}
const local_17befa2a = [
  {
    demux: class {
      constructor(arg, arg_2, arg_3, arg_4 = local_f090a36f) {
        this.remainderData = null;
        this.timeOffset = 0;
        this.config = undefined;
        this.videoTrack = undefined;
        this.audioTrack = undefined;
        this.id3Track = undefined;
        this.txtTrack = undefined;
        this.initData = undefined;
        this.logger = undefined;
        this.config = arg_2;
        this.logger = arg_4;
      }
      resetTimeStamp() {}
      resetInitSegment(arg, arg_2, arg_3, arg_4) {
        const local = (this.videoTrack = fn_d57ee0ed("video", 1));
        const local_2 = (this.audioTrack = fn_d57ee0ed("audio", 1));
        const local_3 = (this.txtTrack = fn_d57ee0ed("text", 1));
        this.id3Track = fn_d57ee0ed("id3", 1);
        this.initData = undefined;
        this.timeOffset = 0;
        if (arg == null || !arg.byteLength) {
          return;
        }
        const local_4 = (this.initData = fn_5a0a6441(arg));
        if (local_4.video) {
          const {
            id: local,
            timescale: local_2,
            codec: local_3,
            supplemental: local_4,
          } = local_4.video;
          local.id = local;
          local.timescale = local_2;
          local_3.timescale = local_2;
          local.codec = local_3;
          local.supplemental = local_4;
        }
        if (local_4.audio) {
          const {
            id: local,
            timescale: local_2,
            codec: local_3,
          } = local_4.audio;
          local_2.id = local;
          local_2.timescale = local_2;
          local_2.codec = local_3;
        }
        local_3.id = local_d968b24d.text;
        local.sampleDuration = 0;
        local.duration = arg_4;
        local_2.duration = arg_4;
      }
      resetContiguity() {
        this.remainderData = null;
      }
      static probe(arg) {
        return (function (arg, arg_2) {
          const local = arg.byteLength;
          for (let local = 0; local < local;) {
            const local = fn_2b007cab(arg, local);
            if (
              local > 8 &&
              fn_2b007cab(arg, local + 4) === local_0e80523a[arg_2]
            ) {
              return true;
            }
            local = local > 1 ? local + local : local;
          }
          return false;
        })(arg, "moof");
      }
      demux(arg, arg_2, arg_3) {
        this.timeOffset = arg_2;
        let local = arg;
        const local_2 = this.videoTrack;
        const local_3 = this.txtTrack;
        if (this.config.progressive) {
          if (this.remainderData) {
            local = fn_71efc4d4(this.remainderData, arg);
          }
          const local = (function (arg) {
            const local = {
              valid: null,
              remainder: null,
            };
            const local_2 = fn_2b158022(arg, ["moof"]);
            if (local_2.length < 2) {
              local.remainder = arg;
              return local;
            }
            const local_3 = local_2[local_2.length - 1];
            local.valid = arg.slice(0, local_3.byteOffset - 8);
            local.remainder = arg.slice(local_3.byteOffset - 8);
            return local;
          })(local);
          this.remainderData = local.remainder;
          local_2.samples = local.valid || new Uint8Array();
        } else {
          local_2.samples = local;
        }
        const local_4 = this.extractID3Track(local_2, arg_2);
        const local_5 = this.parseFragment(local_2, local_3, arg_2, arg_3);
        return {
          videoTrack: local_2,
          audioTrack: this.audioTrack,
          id3Track: local_4,
          textTrack: this.txtTrack,
          initData: this.initData,
          sampleData: local_5,
        };
      }
      flush(arg, arg_2) {
        const local = this.timeOffset;
        const local_2 = this.videoTrack;
        const local_3 = this.txtTrack;
        local_2.samples = this.remainderData || new Uint8Array();
        this.remainderData = null;
        const local_4 = this.extractID3Track(local_2, this.timeOffset);
        const local_5 = this.parseFragment(local_2, local_3, local, arg_2);
        return {
          videoTrack: local_2,
          audioTrack: fn_d57ee0ed(),
          id3Track: local_4,
          textTrack: fn_d57ee0ed(),
          initData: this.initData,
          sampleData: local_5,
        };
      }
      parseFragment(arg, arg_2, arg_3, arg_4) {
        const local = this.initData;
        if (local && arg_4) {
          const { samples: local, sampleData: local_2 } = (function (
            arg,
            arg_2,
            arg_3,
            arg_4,
            arg_5 = false,
          ) {
            const local = [];
            return {
              samples: local,
              sampleData: {
                includeSampleDetails: arg_5,
                tracks: fn_e2c729ea(arg_2.samples, arg_3, arg_4, arg_5, {
                  isHEVCFlavor: fn_64e0bf0a(arg_2.codec),
                  samples: local,
                  timeOffset: arg,
                  timescale: arg_2.timescale,
                  trackId: arg_2.id,
                }),
              },
            };
          })(arg_3, arg, local, this.logger, false);
          arg_2.samples = local;
          return local_2;
        }
        arg_2.samples = (function (arg, arg_2) {
          const local = [];
          const local_2 = arg_2.samples;
          const local_3 = arg_2.timescale;
          const local_4 = arg_2.id;
          let local_5 = false;
          fn_2b158022(local_2, ["moof"]).map((arg) => {
            const local = arg.byteOffset - 8;
            fn_2b158022(arg, ["traf"]).map((arg) => {
              const local = fn_2b158022(arg, ["tfdt"]).map((arg) => {
                const local = arg[0];
                let local_2 = fn_2b007cab(arg, 4);
                if (local === 1) {
                  local_2 *= 2 ** 32;
                  local_2 += fn_2b007cab(arg, 8);
                }
                return local_2 / local_3;
              })[0];
              if (local !== undefined) {
                arg = local;
              }
              return fn_2b158022(arg, ["tfhd"]).map((arg) => {
                const local = fn_2b007cab(arg, 4);
                const local_2 = 16777215 & fn_2b007cab(arg, 0);
                const local_3 = (1 & local_2) != 0;
                let local_4 = 0;
                const local_5 = (2 & local_2) != 0;
                const local_6 = (8 & local_2) != 0;
                let local_7 = 0;
                const local_8 = (16 & local_2) != 0;
                let local_9 = 0;
                const local_10 = (32 & local_2) != 0;
                const local_11 = !local_3 && (131072 & local_2) != 0;
                let local_12 = 8;
                if (local === local_4) {
                  if (local_3) {
                    local_4 = fn_2b007cab(arg, local_12);
                    local_12 += 4;
                    local_4 *= 2 ** 32;
                    local_4 += fn_2b007cab(arg, local_12);
                    local_12 += 4;
                  } else if (local_11) {
                    local_4 = local;
                  }
                  if (local_5) {
                    local_12 += 4;
                  }
                  if (local_6) {
                    local_7 = fn_2b007cab(arg, local_12);
                    local_12 += 4;
                  }
                  if (local_8) {
                    local_9 = fn_2b007cab(arg, local_12);
                    local_12 += 4;
                  }
                  if (local_10) {
                    local_12 += 4;
                  }
                  if (arg_2.type === "video") {
                    local_5 = fn_64e0bf0a(arg_2.codec);
                  }
                  fn_2b158022(arg, ["trun"]).map((arg) => {
                    const local = arg[0];
                    const local_2 = 16777215 & fn_2b007cab(arg, 0);
                    const local_3 = (1 & local_2) != 0;
                    let local_4 = 0;
                    const local_5 = (4 & local_2) != 0;
                    const local_6 = (256 & local_2) != 0;
                    let local_7 = 0;
                    const local_8 = (512 & local_2) != 0;
                    let local_9 = 0;
                    const local_10 = (1024 & local_2) != 0;
                    const local_11 = (2048 & local_2) != 0;
                    let local_12 = 0;
                    const local_13 = fn_2b007cab(arg, 4);
                    let local_14 = 8;
                    if (local_3) {
                      local_4 = fn_2b007cab(arg, local_14);
                      local_14 += 4;
                    }
                    if (local_5) {
                      local_14 += 4;
                    }
                    let local_15 = local_4 + local_4;
                    for (let local = 0; local < local_13; local++) {
                      if (local_6) {
                        local_7 = fn_2b007cab(arg, local_14);
                        local_14 += 4;
                      } else {
                        local_7 = local_7;
                      }
                      if (local_8) {
                        local_9 = fn_2b007cab(arg, local_14);
                        local_14 += 4;
                      } else {
                        local_9 = local_9;
                      }
                      if (local_10) {
                        local_14 += 4;
                      }
                      if (local_11) {
                        local_12 =
                          local === 0
                            ? fn_2b007cab(arg, local_14)
                            : fn_e26ab495(arg, local_14);
                        local_14 += 4;
                      }
                      if (arg_2.type === local_7ff43735.VIDEO) {
                        let local = 0;
                        while (local < local_9) {
                          const local = fn_2b007cab(local_2, local_15);
                          local_15 += 4;
                          if (fn_a71bc2ef(local_5, local_2[local_15])) {
                            fn_dfe0cb80(
                              local_2.subarray(local_15, local_15 + local),
                              local_5 ? 2 : 1,
                              arg + local_12 / local_3,
                              local,
                            );
                          }
                          local_15 += local;
                          local += local + 4;
                        }
                      }
                      arg += local_7 / local_3;
                    }
                  });
                }
              });
            });
          });
          return local;
        })(arg_3, arg);
      }
      extractID3Track(arg, arg_2) {
        const local = this.id3Track;
        if (arg.samples.length) {
          const local = fn_2b158022(arg.samples, ["emsg"]);
          if (local) {
            local.forEach((arg) => {
              const local = (function (arg) {
                const local = arg[0];
                let local_2;
                let local_3 = "";
                let local_4 = "";
                let local_5 = 0;
                let local_6 = 0;
                let local_7 = 0;
                let local_8 = 0;
                let local_9 = 4;
                if (local === 0) {
                  const local = fn_e7517d09(arg, local_9);
                  const local_2 =
                    local !== null
                      ? fn_e7517d09(arg, local_9 + local.length)
                      : null;
                  if (local !== null && local_2 !== null) {
                    local_3 = local;
                    local_4 = local_2;
                    local_9 += local.length + local_2.length;
                    local_5 = fn_2b007cab(arg, local_9);
                    local_9 += 4;
                    local_6 = fn_2b007cab(arg, local_9);
                    local_9 += 4;
                    local_7 = fn_2b007cab(arg, local_9);
                    local_9 += 4;
                    local_8 = fn_2b007cab(arg, local_9);
                    local_9 += 4;
                  } else {
                    local_f090a36f.warn(
                      `Unterminated ${local === null ? "scheme_id_uri" : "value"} in parsing emsg box: version 0 box ends inside a string, dropping all of its fields`,
                    );
                    local_9 = arg.length;
                  }
                } else if (local === 1) {
                  local_5 = fn_2b007cab(arg, local_9);
                  local_9 += 4;
                  const local = fn_2b007cab(arg, local_9);
                  local_9 += 4;
                  const local_2 = fn_2b007cab(arg, local_9);
                  local_9 += 4;
                  local_2 = 2 ** 32 * local + local_2;
                  if (!local_a7c4f0dd(local_2)) {
                    local_2 = Number.MAX_SAFE_INTEGER;
                    local_f090a36f.warn(
                      "Presentation time exceeds safe integer limit and wrapped to max safe integer in parsing emsg box",
                    );
                  }
                  local_7 = fn_2b007cab(arg, local_9);
                  local_9 += 4;
                  local_8 = fn_2b007cab(arg, local_9);
                  local_9 += 4;
                  const local_3 = fn_e7517d09(arg, local_9);
                  const local_4 =
                    local_3 !== null
                      ? fn_e7517d09(arg, local_9 + local_3.length)
                      : null;
                  if (local_3 !== null) {
                    local_3 = local_3;
                    local_9 += local_3.length;
                  }
                  if (local_4 !== null) {
                    local_4 = local_4;
                    local_9 += local_4.length;
                  } else {
                    local_f090a36f.warn(
                      `Unterminated ${local_3 === null ? "scheme_id_uri" : "value"} in parsing emsg box: version 1 box ends inside a string, dropping its ${local_3 === null ? "strings and payload" : "value and payload"}`,
                    );
                    local_9 = arg.length;
                  }
                }
                return {
                  schemeIdUri: local_3,
                  value: local_4,
                  timeScale: local_5,
                  presentationTime: local_2,
                  presentationTimeDelta: local_6,
                  eventDuration: local_7,
                  id: local_8,
                  payload: arg.subarray(local_9, arg.byteLength),
                };
              })(arg);
              if (local_4480a3e8.test(local.schemeIdUri)) {
                const local = fn_b5edb0df(local, arg_2);
                let local_2 =
                  local.eventDuration === 4294967295
                    ? Number.POSITIVE_INFINITY
                    : local.eventDuration / local.timeScale;
                if (local_2 <= 0.001) {
                  local_2 = Number.POSITIVE_INFINITY;
                }
                const local_3 = local.payload;
                local.samples.push({
                  data: local_3,
                  len: local_3.byteLength,
                  dts: local,
                  pts: local,
                  type: local_d7116d14.emsg,
                  duration: local_2,
                });
              } else if (this.config.enableEmsgKLVMetadata) {
                const local =
                  this.config.emsgKLVSchemaUri || local_d7116d14.misbklv;
                if (local.schemeIdUri.startsWith(local)) {
                  const local = fn_b5edb0df(local, arg_2);
                  local.samples.push({
                    data: local.payload,
                    len: local.payload.byteLength,
                    dts: local,
                    pts: local,
                    type: local_d7116d14.misbklv,
                    duration: Number.POSITIVE_INFINITY,
                  });
                }
              }
            });
          }
        }
        return local;
      }
      demuxSampleAes(arg, arg_2, arg_3) {
        return Promise.reject(
          new Error("The MP4 demuxer does not support SAMPLE-AES decryption"),
        );
      }
      destroy() {
        this.config = null;
        this.remainderData = null;
        this.videoTrack = undefined;
        this.audioTrack = undefined;
        this.id3Track = undefined;
        this.txtTrack = undefined;
        this.initData = undefined;
      }
    },
    remux: class extends clazz_2681b65c {
      constructor(arg, arg_2, arg_3, arg_4) {
        super("passthrough-remuxer", arg_4);
        this.observer = undefined;
        this.emitInitSegment = false;
        this.audioCodec = undefined;
        this.videoCodec = undefined;
        this.initData = undefined;
        this.initPTS = null;
        this.initTracks = undefined;
        this.lastEndTime = null;
        this.isVideoContiguous = false;
        this.videoOnlyRemux = false;
        this.decryptdata = null;
        this.pendingInitSegment = undefined;
        this.observer = arg;
      }
      destroy() {
        if (this.observer) {
          this.observer.removeAllListeners();
        }
        this.observer = null;
      }
      resetTimeStamp(arg) {
        this.lastEndTime = null;
        const local = this.initPTS;
        if (!(
          local &&
          arg &&
          local.baseTime === arg.baseTime &&
          local.timescale === arg.timescale
        )) {
          this.initPTS = arg;
        }
      }
      resetNextTimestamp() {
        this.isVideoContiguous = false;
        this.lastEndTime = null;
      }
      resetInitSegment(arg, arg_2, arg_3, arg_4) {
        this.audioCodec = arg_2;
        this.videoCodec = arg_3;
        this.decryptdata = arg_4;
        this.pendingInitSegment = arg;
        this.videoOnlyRemux = false;
        this.initTracks = undefined;
        this.initData = undefined;
        this.emitInitSegment = true;
      }
      generateInitSegment(arg, arg_2, arg_3) {
        this.videoOnlyRemux = false;
        let { audioCodec: local, videoCodec: local_2 } = this;
        if (arg == null || !arg.byteLength) {
          this.initTracks = undefined;
          return void (this.initData = undefined);
        }
        const { audio: local_3, video: local_4 } = (this.initData =
          arg_3 || fn_5a0a6441(arg));
        if (arg_2) {
          !(function (arg, arg_2) {
            if (!arg || !arg_2) {
              return;
            }
            const local = arg_2.keyId;
            if (
              (local == null ? undefined : local.byteLength) === 16 &&
              arg_2.isCommonEncryption
            ) {
              fn_f60c76fe(arg, (arg, arg_2) => {
                const local = arg.subarray(8, 24);
                if (!local.some((arg) => arg !== 0)) {
                  local_f090a36f.log(
                    `[eme] Patching keyId in 'enc${arg_2 ? "a" : "v"}>sinf>>tenc' box: ${fn_cd6cc822(local)} -> ${fn_cd6cc822(local)}`,
                  );
                  arg.set(local, 8);
                }
              });
            }
          })(arg, arg_2);
        } else {
          const local = local_3 || local_4;
          if (local != null && local.encrypted) {
            this.warn(
              `Init segment with encrypted track with has no key ("${local.codec}")!`,
            );
          }
        }
        if (local_3) {
          local = fn_53cfca23(local_3, local_7ff43735.AUDIO, this);
        }
        if (local_4) {
          local_2 = fn_53cfca23(local_4, local_7ff43735.VIDEO, this);
        }
        const local_5 = {};
        if (local_3 && local_4) {
          local_5.audiovideo = {
            container: "video/mp4",
            codec: `${local},${local_2}`,
            supplemental: local_4.supplemental,
            encrypted: local_4.encrypted,
            initSegment: arg,
            id: "main",
          };
        } else if (local_3) {
          local_5.audio = {
            container: "audio/mp4",
            codec: local,
            encrypted: local_3.encrypted,
            initSegment: arg,
            id: "audio",
          };
        } else if (local_4) {
          local_5.video = {
            container: "video/mp4",
            codec: local_2,
            supplemental: local_4.supplemental,
            encrypted: local_4.encrypted,
            initSegment: arg,
            id: "main",
          };
        } else {
          this.warn("initSegment does not contain moov or trak boxes.");
        }
        this.initTracks = local_5;
      }
      remux(
        arg,
        arg_2,
        arg_3,
        arg_4,
        arg_5,
        arg_6,
        arg_7,
        arg_8,
        arg_9,
        arg_10,
        arg_11,
      ) {
        let local;
        let local_2;
        let { initPTS: local_3, lastEndTime: local_4 } = this;
        const local_5 = {
          audio: undefined,
          video: undefined,
          text: undefined,
          id3: arg_3,
          initSegment: undefined,
        };
        if (!local_2369c5e7(local_4)) {
          local_4 = this.lastEndTime = arg_5 || 0;
        }
        const local_6 = arg_2.samples;
        if (!local_6.length) {
          return local_5;
        }
        const local_7 = this.pendingInitSegment;
        if (local_7) {
          this.pendingInitSegment = undefined;
          this.generateInitSegment(local_7, this.decryptdata, arg_10);
        }
        const local_8 = {
          initPTS: undefined,
          timescale: undefined,
          trackId: undefined,
        };
        let local_9 = this.initData;
        if (!((local = local_9) != null && local.length)) {
          this.generateInitSegment(local_6);
          local_9 = this.initData;
        }
        if ((local_2 = local_9) == null || !local_2.length) {
          this.warn("Failed to generate initSegment.");
          return local_5;
        }
        if (this.emitInitSegment) {
          local_8.tracks = this.initTracks;
          local_5.initSegment = local_8;
          this.emitInitSegment = false;
        }
        const local_10 = arg_11
          ? arg_11.tracks
          : (function (arg, arg_2, arg_3, arg_4, arg_5 = true) {
              return fn_e2c729ea(arg, arg_2, arg_4, arg_5);
            })(local_6, local_9, 0, this, false);
        const local_11 = local_9.audio ? local_10[local_9.audio.id] : null;
        const local_12 = local_9.video ? local_10[local_9.video.id] : null;
        const local_13 = !!local_9.audio;
        const local_14 = !!local_9.video;
        let local_15 = "";
        if (local_13) {
          local_15 += "audio";
        }
        if (local_14) {
          local_15 += "video";
        }
        const local_16 = fn_9c6414ad(local_12, Infinity);
        const local_17 = fn_9c6414ad(local_11, Infinity);
        const local_18 = fn_9c6414ad(local_12, 0, true);
        const local_19 = fn_9c6414ad(local_11, 0, true);
        let local_20 = arg_5;
        let local_21 = 0;
        if (
          local_12 &&
          local_11 &&
          local_9.audio &&
          (local_17 > local_18 || local_16 > local_19)
        ) {
          this.warn(
            `audio and video track sample timestamps do not overlap. v: ${local_16}-${local_18} a: ${local_17}-${local_19}}`,
            local_12,
            local_11,
          );
        }
        const local_22 =
          !!local_11 &&
          (!local_12 ||
            (!local_3 && local_17 < local_16) ||
            (!!local_3 && local_3.trackId === local_9.audio.id));
        const local_23 = local_22 ? local_11 : local_12;
        if (!local_23) {
          this.log(
            `No media samples found in ${arg_8} ${arg_9.level} ${-1 === arg_9.part ? "" : `part: ${arg_9.part} of`} sn: ${arg_9.sn} at playlist time: ${arg_5}`,
          );
          return local_5;
        }
        let local_24 = local_6;
        local_21 = local_22 ? local_19 - local_17 : local_18 - local_16;
        const local_25 = local_23.timescale;
        const local_26 = local_23.start - arg_5 * local_25;
        const local_27 = local_22 ? local_9.audio.id : local_9.video.id;
        local_20 = local_23.start / local_25;
        if (
          (arg_6 || !local_3) &&
          ((function (arg, arg_2, arg_3, arg_4) {
            if (arg === null) {
              return true;
            }
            const local = Math.max(arg_4, 1);
            const local_2 = arg_2 - arg.baseTime / arg.timescale;
            return Math.abs(local_2 - arg_3) >= local;
          })(local_3, local_20, arg_5, local_21) ||
            local_25 !== local_3.timescale)
        ) {
          let local = false;
          const local_2 = local_22 ? "audio" : "video";
          if (local_3) {
            const local = arg_5 !== 0 ? local_20 / arg_5 : 1 + local_20 / 1;
            local = local_20 >= 0 && Math.abs(1 - local) < 0.001;
            this.log(
              `${local_2} timestamps in track ${local_27} at playlist time: ${arg_6 ? "" : "~"}${arg_5} maps to ${local_20} with initPTS: ${local_3.baseTime / local_3.timescale} (${local_26 / local_25 - local_3.baseTime / local_3.timescale}s diff) (${local_15}) drift estimate: ${local} ${local ? "(ignoring drift)" : "remapping timestamps (initPTS)"}`,
            );
          }
          if (!local) {
            this.log(
              `Found initPTS in ${local_2} track ${local_27} at playlist time: ${arg_5} offset: ${local_20 - arg_5} (${local_26}/${local_25})`,
            );
            local_3 = null;
            local_8.initPTS = local_26;
            local_8.timescale = local_25;
            local_8.trackId = local_27;
          }
        }
        if (local_3) {
          local_8.initPTS = local_3.baseTime;
          local_8.timescale = local_3.timescale;
          local_8.trackId = local_3.trackId;
        } else {
          if (!(
            local_8.timescale &&
            local_8.trackId !== undefined &&
            local_8.initPTS !== undefined
          )) {
            this.warn("Could not set initPTS");
            local_8.initPTS = local_20;
            local_8.timescale = 1;
            local_8.trackId = -1;
          }
          this.initPTS = local_3 = {
            baseTime: local_8.initPTS,
            timescale: local_8.timescale,
            trackId: local_8.trackId,
          };
        }
        const local_28 = local_20 - local_3.baseTime / local_3.timescale;
        const local_29 = local_28 + local_21;
        const local_30 =
          local_14 &&
          (local_23 == null ? undefined : local_23.ptsMin) !== undefined
            ? local_23.ptsMin / local_23.timescale -
              local_3.baseTime / local_3.timescale
            : local_28;
        const local_31 =
          local_14 && local_23 != null && local_23.ptsMax
            ? local_23.ptsMax / local_23.timescale -
              local_3.baseTime / local_3.timescale
            : local_29;
        if (local_21 > 0) {
          this.lastEndTime = local_29;
        } else {
          this.warn("Duration parsed from mp4 should be greater than zero");
          this.resetNextTimestamp();
        }
        const local_32 = {
          data1: local_24,
          data2: undefined,
          startPTS: local_30,
          startDTS: local_28,
          endPTS: local_31,
          endDTS: local_29,
          type: local_15,
          hasAudio: local_13,
          hasVideo: local_14,
          nb: 1,
          dropped: 0,
          encrypted:
            (!!local_9.audio && local_9.audio.encrypted) ||
            (!!local_9.video && local_9.video.encrypted),
        };
        local_5.audio = local_13 && !local_14 ? local_32 : undefined;
        local_5.video = local_14 ? local_32 : undefined;
        const local_33 = this.isVideoContiguous;
        const local_34 = local_12 == null ? undefined : local_12.sampleCount;
        if (local_34) {
          const local = local_12.keyFrameIndex;
          const local_2 = -1 !== local;
          local_32.nb = local_34;
          local_32.dropped =
            local === 0 || local_33 ? 0 : local_2 ? local : local_34;
          local_32.independent = local_2;
          local_32.firstKeyFrame = local;
          if (local_2 && local_12.keyFrameStart) {
            local_32.firstKeyFramePTS =
              (local_12.keyFrameStart - local_3.baseTime) / local_3.timescale;
          }
          if (!local_33) {
            local_5.independent = local_2;
          }
          if (!this.isVideoContiguous) {
            this.isVideoContiguous = local_2;
          }
          if (local_32.dropped) {
            this.warn(
              `fmp4 does not start with IDR: firstIDR ${local}/${local_34} dropped: ${local_32.dropped} start: ${local_32.firstKeyFramePTS || "NA"}`,
            );
          }
        }
        local_5.initSegment = local_8;
        local_5.id3 = fn_e31dd652(arg_3, arg_5, local_3, local_3);
        if (arg_4.samples.length) {
          local_5.text = fn_d1b9411b(arg_4, arg_5, local_3);
        }
        return local_5;
      }
    },
  },
  {
    demux: clazz_7b8e34cd,
    remux: clazz_b1789675,
  },
  {
    demux: class extends clazz_5bb98f88 {
      constructor(arg, arg_2) {
        super();
        this.observer = undefined;
        this.config = undefined;
        this.sampleAes = null;
        this.observer = arg;
        this.config = arg_2;
      }
      resetInitSegment(arg, arg_2, arg_3, arg_4) {
        super.resetInitSegment(arg, arg_2, arg_3, arg_4);
        this._audioTrack = {
          container: "audio/adts",
          type: "audio",
          id: 2,
          pid: -1,
          sequenceNumber: 0,
          segmentCodec: "aac",
          samples: [],
          manifestCodec: arg_2,
          duration: arg_4,
          inputTimeScale: 90000,
          dropped: 0,
        };
      }
      static probe(arg, arg_2) {
        if (!arg) {
          return false;
        }
        const local = fn_1f65519b(arg, 0);
        let local_2 = (local == null ? undefined : local.length) || 0;
        if (fn_069bfb80(arg, local_2)) {
          return false;
        }
        for (let local = arg.length; local_2 < local; local_2++) {
          if (fn_da3f1711(arg, local_2)) {
            arg_2.log("ADTS sync word found !");
            return true;
          }
        }
        return false;
      }
      canParse(arg, arg_2) {
        return (function (arg, arg_2) {
          return (
            (function (arg, arg_2) {
              return arg_2 + 5 < arg.length;
            })(arg, arg_2) &&
            fn_c8d0ca84(arg, arg_2) &&
            fn_c4dc17cc(arg, arg_2) <= arg.length - arg_2
          );
        })(arg, arg_2);
      }
      appendFrame(arg, arg_2, arg_3) {
        fn_0df1a7ad(arg, this.observer, arg_2, arg_3, arg.manifestCodec);
        const local = fn_459fd737(
          arg,
          arg_2,
          arg_3,
          this.basePTS,
          this.frameIndex,
        );
        if ((local == null ? undefined : local.missing) === 0) {
          return local;
        }
      }
      demuxSampleAes(arg, arg_2, arg_3) {
        const local = this.demux(arg, arg_3);
        const local_2 = (this.sampleAes = new clazz_c7952197(
          this.observer,
          this.config,
          arg_2,
        ));
        return new Promise((arg) => {
          local_2.decryptAacSamples(local.audioTrack.samples, 0, () => {
            arg(local);
          });
        });
      }
    },
    remux: clazz_b1789675,
  },
  {
    demux: class extends clazz_5bb98f88 {
      resetInitSegment(arg, arg_2, arg_3, arg_4) {
        super.resetInitSegment(arg, arg_2, arg_3, arg_4);
        this._audioTrack = {
          container: "audio/mpeg",
          type: "audio",
          id: 2,
          pid: -1,
          sequenceNumber: 0,
          segmentCodec: "mp3",
          samples: [],
          manifestCodec: arg_2,
          duration: arg_4,
          inputTimeScale: 90000,
          dropped: 0,
        };
      }
      static probe(arg) {
        if (!arg) {
          return false;
        }
        const local = fn_1f65519b(arg, 0);
        let local_2 = (local == null ? undefined : local.length) || 0;
        if (
          local &&
          arg[local_2] === 11 &&
          arg[local_2 + 1] === 119 &&
          fn_48c0c424(local) !== undefined &&
          ((arg, arg_2) => {
            let local = 0;
            let local_2 = 5;
            arg_2 += local_2;
            const local_3 = new Uint32Array(1);
            const local_4 = new Uint32Array(1);
            const local_5 = new Uint8Array(1);
            while (local_2 > 0) {
              local_5[0] = arg[arg_2];
              const local = Math.min(local_2, 8);
              const local_2 = 8 - local;
              local_4[0] = (4278190080 >>> (24 + local_2)) << local_2;
              local_3[0] = (local_5[0] & local_4[0]) >> local_2;
              local = local ? (local << local) | local_3[0] : local_3[0];
              arg_2 += 1;
              local_2 -= local;
            }
            return local;
          })(arg, local_2) <= 16
        ) {
          return false;
        }
        for (let local = arg.length; local_2 < local; local_2++) {
          if (fn_069bfb80(arg, local_2)) {
            local_f090a36f.log("MPEG Audio sync word found !");
            return true;
          }
        }
        return false;
      }
      canParse(arg, arg_2) {
        return (function (arg, arg_2) {
          return fn_9fb672bd(arg, arg_2) && arg.length - arg_2 >= 4;
        })(arg, arg_2);
      }
      appendFrame(arg, arg_2, arg_3) {
        if (this.basePTS !== null) {
          return fn_3ae3c5aa(arg, arg_2, arg_3, this.basePTS, this.frameIndex);
        }
      }
    },
    remux: clazz_b1789675,
  },
];
class clazz_c3bc9389 {
  constructor(arg, arg_2, arg_3, arg_4, arg_5, arg_6) {
    this.asyncResult = false;
    this.logger = undefined;
    this.observer = undefined;
    this.typeSupported = undefined;
    this.config = undefined;
    this.id = undefined;
    this.demuxer = undefined;
    this.remuxer = undefined;
    this.decrypter = undefined;
    this.probe = undefined;
    this.decryptionPromise = null;
    this.transmuxConfig = undefined;
    this.currentTransmuxState = undefined;
    this.observer = arg;
    this.typeSupported = arg_2;
    this.config = arg_3;
    this.id = arg_5;
    this.logger = arg_6;
  }
  configure(arg) {
    this.transmuxConfig = arg;
    if (this.decrypter) {
      this.decrypter.reset();
    }
  }
  push(arg, arg_2, arg_3, arg_4) {
    if (!this.observer) {
      return local_8f2545f7(arg_3);
    }
    const local = arg_3.transmuxing;
    local.executeStart = local_657db3b7_15();
    const local_2 = new Uint8Array(arg);
    const { currentTransmuxState: local_3, transmuxConfig: local_4 } = this;
    if (arg_4) {
      this.currentTransmuxState = arg_4;
    }
    const {
      contiguous: local_5,
      discontinuity: local_6,
      trackSwitch: local_7,
      accurateTimeOffset: local_8,
      timeOffset: local_9,
      initSegmentChange: local_10,
    } = arg_4 || local_3;
    const {
      audioCodec: local_11,
      videoCodec: local_12,
      defaultInitPts: local_13,
      duration: local_14,
      initSegmentData: local_15,
    } = local_4;
    const local_16 = (function (arg, arg_2) {
      let local = null;
      if (
        arg.byteLength > 0 &&
        (arg_2 == null ? undefined : arg_2.key) != null &&
        arg_2.iv !== null &&
        arg_2.method != null
      ) {
        local = arg_2;
      }
      return local;
    })(local_2, arg_2);
    if (local_16 && fn_4a8b0e8d(local_16.method)) {
      const local = this.getDecrypter();
      const local_2 = fn_15e4ac11(local_16.method);
      this.asyncResult = true;
      this.decryptionPromise = local
        .decrypt(
          local_2,
          local_16.key.buffer,
          local_16.iv.buffer,
          local_2,
          arg_3.decryptRange,
        )
        .then((arg) => {
          const local = this.push(arg, null, arg_3);
          this.decryptionPromise = null;
          return local;
        });
      return this.decryptionPromise;
    }
    const local_17 = this.needsProbing(local_6, local_7);
    if (local_17) {
      const local =
        arg_3.iframe && local_15 && clazz_7b8e34cd.probe(local_15, this.logger)
          ? local_15
          : local_2;
      const local_2 = this.configureTransmuxer(local);
      if (local_2) {
        this.logger.warn(`[transmuxer] ${local_2.message}`);
        this.observer.emit(local_c4934a06.ERROR, local_c4934a06.ERROR, {
          type: local_60b2d885.MEDIA_ERROR,
          details: local_61de2a22.FRAG_PARSING_ERROR,
          fatal: false,
          error: local_2,
          reason: local_2.message,
        });
        local.executeEnd = local_657db3b7_15();
        return local_8f2545f7(arg_3);
      }
    }
    if (local_6 || local_7 || local_10 || local_17) {
      this.resetInitSegment(
        local_15,
        local_11,
        local_12,
        local_14,
        arg_2,
        arg_3,
      );
    }
    if (local_6 || local_10 || local_17) {
      this.resetInitialTimestamp(local_13);
    }
    if (!local_5) {
      this.resetContiguity();
    }
    const local_18 = this.transmux(local_2, local_16, local_9, local_8, arg_3);
    this.asyncResult = fn_fbcb0f04(local_18);
    const local_19 = this.currentTransmuxState;
    local_19.contiguous = true;
    local_19.discontinuity = false;
    local_19.trackSwitch = false;
    local.executeEnd = local_657db3b7_15();
    return local_18;
  }
  flush(arg) {
    const local = arg.transmuxing;
    local.executeStart = local_657db3b7_15();
    const {
      decrypter: local_2,
      currentTransmuxState: local_3,
      decryptionPromise: local_4,
    } = this;
    if (local_4) {
      this.asyncResult = true;
      return local_4.then(() => this.flush(arg));
    }
    const local_5 = [];
    const { timeOffset: local_6 } = local_3;
    if (local_2) {
      const local = local_2.flush();
      if (local) {
        local_5.push(this.push(local.buffer, null, arg));
      }
    }
    const { demuxer: local_7, remuxer: local_8 } = this;
    if (!local_7 || !local_8) {
      local.executeEnd = local_657db3b7_15();
      const local = [local_8f2545f7(arg)];
      if (this.asyncResult) {
        return Promise.resolve(local);
      }
      return local;
    }
    const local_9 = local_7.flush(local_6, arg);
    if (fn_fbcb0f04(local_9)) {
      return (
        (this.asyncResult = true),
        local_9.then((arg) => {
          this.flushRemux(local_5, arg, arg);
          return local_5;
        })
      );
    }
    return (
      this.flushRemux(local_5, local_9, arg),
      this.asyncResult ? Promise.resolve(local_5) : local_5
    );
  }
  flushRemux(arg, arg_2, arg_3) {
    if (!this.remuxer) {
      return;
    }
    const {
      audioTrack: local,
      videoTrack: local_2,
      id3Track: local_3,
      textTrack: local_4,
    } = arg_2;
    const { accurateTimeOffset: local_5, timeOffset: local_6 } =
      this.currentTransmuxState;
    this.logger.log(
      `[transmuxer.ts]: Flushed ${this.id} sn: ${arg_3.sn}${arg_3.part > -1 ? ` part: ${arg_3.part}` : ""} of ${this.id} playlist ${arg_3.level}`,
    );
    const local_7 = this.remuxer.remux(
      local,
      local_2,
      local_3,
      local_4,
      local_6,
      local_5,
      true,
      this.id,
      arg_3,
      arg_2.initData,
      arg_2.sampleData,
    );
    arg.push({
      remuxResult: local_7,
      chunkMeta: arg_3,
    });
    arg_3.transmuxing.executeEnd = local_657db3b7_15();
  }
  resetInitialTimestamp(arg) {
    const { demuxer: local, remuxer: local_2 } = this;
    if (local && local_2) {
      local.resetTimeStamp(arg);
      local_2.resetTimeStamp(arg);
    }
  }
  resetContiguity() {
    const { demuxer: local, remuxer: local_2 } = this;
    if (local && local_2) {
      local.resetContiguity();
      local_2.resetNextTimestamp();
    }
  }
  resetInitSegment(arg, arg_2, arg_3, arg_4, arg_5, arg_6) {
    const { demuxer: local, remuxer: local_2 } = this;
    if (local && local_2) {
      local.resetInitSegment(arg, arg_2, arg_3, arg_4, arg_5, arg_6);
      local_2.resetInitSegment(arg, arg_2, arg_3, arg_5);
    }
  }
  destroy() {
    if (this.demuxer) {
      this.demuxer.destroy();
      this.demuxer = undefined;
    }
    if (this.remuxer) {
      this.remuxer.destroy();
      this.remuxer = undefined;
    }
    if (this.observer) {
      this.observer.removeAllListeners();
    }
    this.decryptionPromise = null;
    this.decrypter = undefined;
    this.observer = undefined;
    this.logger = undefined;
    this.config = undefined;
    this.probe = undefined;
  }
  transmux(arg, arg_2, arg_3, arg_4, arg_5) {
    let local;
    local =
      (arg_2 == null ? undefined : arg_2.method) === "SAMPLE-AES"
        ? this.transmuxSampleAes(arg, arg_2, arg_3, arg_4, arg_5)
        : this.transmuxUnencrypted(arg, arg_3, arg_4, arg_5);
    return local;
  }
  transmuxUnencrypted(arg, arg_2, arg_3, arg_4) {
    const { demuxer: local, remuxer: local_2 } = this;
    if (!local || !local_2) {
      return local_8f2545f7(arg_4);
    }
    const local_3 = local.demux(
      arg,
      arg_2,
      arg_4,
      false,
      !this.config.progressive,
    );
    const {
      audioTrack: local_4,
      videoTrack: local_5,
      id3Track: local_6,
      textTrack: local_7,
    } = local_3;
    return {
      remuxResult: local_2.remux(
        local_4,
        local_5,
        local_6,
        local_7,
        arg_2,
        arg_3,
        false,
        this.id,
        arg_4,
        local_3.initData,
        local_3.sampleData,
      ),
      chunkMeta: arg_4,
    };
  }
  transmuxSampleAes(arg, arg_2, arg_3, arg_4, arg_5) {
    if (this.demuxer) {
      return this.demuxer
        .demuxSampleAes(arg, arg_2, arg_3, arg_5)
        .then((arg) => ({
          remuxResult: this.remuxer.remux(
            arg.audioTrack,
            arg.videoTrack,
            arg.id3Track,
            arg.textTrack,
            arg_3,
            arg_4,
            false,
            this.id,
            arg_5,
            arg.initData,
            arg.sampleData,
          ),
          chunkMeta: arg_5,
        }));
    }
    return Promise.reject(new Error("no demuxer"));
  }
  configureTransmuxer(arg) {
    const { config: local, observer: local_2, typeSupported: local_3 } = this;
    if (!local_2) {
      return;
    }
    let local_4;
    try {
      for (
        let local = 0, local_2 = local_17befa2a.length;
        local < local_2;
        local++
      ) {
        let local;
        if (
          (local = local_17befa2a[local].demux) != null &&
          local.probe(arg, this.logger)
        ) {
          local_4 = local_17befa2a[local];
          break;
        }
      }
    } catch (error) {
      return error;
    }
    if (!local_4) {
      return new Error("Failed to find demuxer by probing fragment data");
    }
    const local_5 = this.demuxer;
    const local_6 = this.remuxer;
    const local_7 = local_4.demux;
    const local_8 = local_4.remux;
    if (!(local_5 && local_5 instanceof local_7)) {
      this.logger.log(`Using ${local_7.name}`);
      this.demuxer = new local_7(local_2, local, local_3, this.logger);
      this.probe = local_7.probe;
    }
    if (!(local_6 && local_6 instanceof local_8)) {
      this.logger.log(`Using ${local_8.name}`);
      this.remuxer = new local_8(local_2, local, local_3, this.logger);
    }
  }
  needsProbing(arg, arg_2) {
    return !this.demuxer || !this.remuxer || arg || arg_2;
  }
  getDecrypter() {
    let local = this.decrypter;
    if (!local) {
      local = this.decrypter = new clazz_57659568(this.config);
    }
    return local;
  }
}
const local_8f2545f7 = (arg) => ({
  remuxResult: {},
  chunkMeta: arg,
});
function fn_fbcb0f04(arg) {
  return "then" in arg && arg.then instanceof Function;
}
class clazz_234d994a {
  constructor(arg, arg_2, arg_3, arg_4, arg_5) {
    this.audioCodec = undefined;
    this.videoCodec = undefined;
    this.initSegmentData = undefined;
    this.duration = undefined;
    this.defaultInitPts = undefined;
    this.audioCodec = arg;
    this.videoCodec = arg_2;
    this.initSegmentData = arg_3;
    this.duration = arg_4;
    this.defaultInitPts = arg_5 || null;
  }
}
class clazz_83a3f5fe {
  constructor(arg, arg_2, arg_3, arg_4, arg_5, arg_6) {
    this.discontinuity = undefined;
    this.contiguous = undefined;
    this.accurateTimeOffset = undefined;
    this.trackSwitch = undefined;
    this.timeOffset = undefined;
    this.initSegmentChange = undefined;
    this.discontinuity = arg;
    this.contiguous = arg_2;
    this.accurateTimeOffset = arg_3;
    this.trackSwitch = arg_4;
    this.timeOffset = arg_5;
    this.initSegmentChange = arg_6;
  }
}
let local_f06debfc_7 = 0;
class clazz_1a485b2d {
  constructor(arg, arg_2, arg_3, arg_4) {
    this.error = null;
    this.hls = undefined;
    this.id = undefined;
    this.instanceNo = local_f06debfc_7++;
    this.observer = undefined;
    this.frag = null;
    this.part = null;
    this.useWorker = undefined;
    this.workerContext = null;
    this.transmuxer = null;
    this.onTransmuxComplete = undefined;
    this.onFlush = undefined;
    this.onWorkerMessage = (arg) => {
      const local = arg.data;
      const local_2 = this.hls;
      if (
        local_2 &&
        local != null &&
        local.event &&
        local.instanceNo === this.instanceNo
      ) {
        switch (local.event) {
          case "init": {
            var local_3;
            const local =
              (local_3 = this.workerContext) == null
                ? undefined
                : local_3.objectURL;
            if (local) {
              self.URL.revokeObjectURL(local);
            }
            break;
          }
          case "transmuxComplete":
            this.handleTransmuxComplete(local.data);
            break;
          case "flush":
            this.onFlush(local.data);
            break;
          case "workerLog":
            if (local_2.logger[local.data.logType]) {
              local_2.logger[local.data.logType](local.data.message);
            }
            break;
          default:
            local.data = local.data || {};
            local.data.frag = this.frag;
            local.data.part = this.part;
            local.data.id = this.id;
            local_2.trigger(local.event, local.data);
        }
      }
    };
    this.onWorkerError = (arg) => {
      if (!this.hls) {
        return;
      }
      const local = new Error(
        `${arg.message}  (${arg.filename}:${arg.lineno})`,
      );
      this.hls.config.enableWorker = false;
      this.hls.logger.warn(
        `Error in "${this.id}" Web Worker, fallback to inline`,
      );
      this.hls.trigger(local_c4934a06.ERROR, {
        type: local_60b2d885.OTHER_ERROR,
        details: local_61de2a22.INTERNAL_EXCEPTION,
        fatal: false,
        event: "demuxerWorker",
        error: local,
      });
    };
    const local = arg.config;
    this.hls = arg;
    this.id = arg_2;
    this.useWorker = !!local.enableWorker;
    this.onTransmuxComplete = arg_3;
    this.onFlush = arg_4;
    const local_2 = (arg, arg_2) => {
      arg_2 = arg_2 || {};
      arg_2.frag = this.frag || undefined;
      if (arg === local_c4934a06.ERROR) {
        arg_2.parent = this.id;
        arg_2.part = this.part;
        this.error = arg_2.error;
      }
      this.hls.trigger(arg, arg_2);
    };
    this.observer = new local_d95e5548();
    this.observer.on(local_c4934a06.FRAG_DECRYPTED, local_2);
    this.observer.on(local_c4934a06.ERROR, local_2);
    const local_3 = fn_2078d991(local.preferManagedMediaSource);
    if (this.useWorker && typeof Worker !== "undefined") {
      const local = this.hls.logger;
      if (local.workerPath || typeof __HLS_WORKER_BUNDLE__ === "function") {
        try {
          if (local.workerPath) {
            local.log(`loading Web Worker ${local.workerPath} for "${arg_2}"`);
            this.workerContext = (function (arg) {
              const local = local_603ced16_3[arg];
              if (local) {
                local.clientCount++;
                return local;
              }
              const local_2 = new self.URL(arg, self.location.href).href;
              const local_3 = {
                worker: new self.Worker(local_2),
                scriptURL: local_2,
                clientCount: 1,
              };
              local_603ced16_3[arg] = local_3;
              return local_3;
            })(local.workerPath);
          } else {
            local.log(`injecting Web Worker for "${arg_2}"`);
            this.workerContext = (function () {
              const local = local_603ced16_3[local_9bf9d305];
              if (local) {
                local.clientCount++;
                return local;
              }
              const local_2 = new self.Blob(
                [
                  `var exports={};var module={exports:exports};function define(f){f()};define.amd=true;(${__HLS_WORKER_BUNDLE__.toString()})(true);`,
                ],
                {
                  type: "text/javascript",
                },
              );
              const local_3 = self.URL.createObjectURL(local_2);
              const local_4 = {
                worker: new self.Worker(local_3),
                objectURL: local_3,
                clientCount: 1,
              };
              local_603ced16_3[local_9bf9d305] = local_4;
              return local_4;
            })();
          }
          const { worker: local } = this.workerContext;
          local.addEventListener("message", this.onWorkerMessage);
          local.addEventListener("error", this.onWorkerError);
          local.postMessage({
            instanceNo: this.instanceNo,
            cmd: "init",
            typeSupported: local_3,
            id: arg_2,
            config: local_85bd9a02(local),
          });
        } catch (error) {
          local.warn(
            `Error setting up "${arg_2}" Web Worker, fallback to inline`,
            error,
          );
          this.terminateWorker();
          this.error = null;
          this.transmuxer = new clazz_c3bc9389(
            this.observer,
            local_3,
            local,
            "",
            arg_2,
            arg.logger,
          );
        }
        return;
      }
    }
    this.transmuxer = new clazz_c3bc9389(
      this.observer,
      local_3,
      local,
      "",
      arg_2,
      arg.logger,
    );
  }
  reset() {
    this.frag = null;
    this.part = null;
    if (this.workerContext) {
      const local = this.instanceNo;
      this.instanceNo = local_f06debfc_7++;
      const local_2 = this.hls.config;
      const local_3 = fn_2078d991(local_2.preferManagedMediaSource);
      this.workerContext.worker.postMessage({
        instanceNo: this.instanceNo,
        cmd: "reset",
        resetNo: local,
        typeSupported: local_3,
        id: this.id,
        config: local_85bd9a02(local_2),
      });
    }
  }
  terminateWorker() {
    if (this.workerContext) {
      const { worker: local } = this.workerContext;
      this.workerContext = null;
      local.removeEventListener("message", this.onWorkerMessage);
      local.removeEventListener("error", this.onWorkerError);
      (function (arg) {
        const local = local_603ced16_3[arg || local_9bf9d305];
        if (local && local.clientCount-- == 1) {
          const { worker: local, objectURL: local_2 } = local;
          delete local_603ced16_3[arg || local_9bf9d305];
          if (local_2) {
            self.URL.revokeObjectURL(local_2);
          }
          local.terminate();
        }
      })(this.hls.config.workerPath);
    }
  }
  destroy() {
    if (this.workerContext) {
      this.terminateWorker();
      this.onWorkerMessage = null;
      this.onWorkerError = null;
    } else {
      const local = this.transmuxer;
      if (local) {
        local.destroy();
        this.transmuxer = null;
      }
    }
    const local = this.observer;
    if (local) {
      local.removeAllListeners();
    }
    this.frag = null;
    this.part = null;
    this.observer = null;
    this.hls = null;
  }
  push(arg, arg_2, arg_3, arg_4, arg_5, arg_6, arg_7, arg_8, arg_9, arg_10) {
    let local;
    let local_2;
    arg_9.transmuxing.start = self.performance.now();
    const { instanceNo: local_3, transmuxer: local_4 } = this;
    const local_5 = arg_6 ? arg_6.start : arg_5.start;
    const local_6 = arg_5.decryptdata;
    const local_7 = this.frag;
    const local_8 = !local_7 || arg_5.cc !== local_7.cc;
    const local_9 = !local_7 || arg_9.level !== local_7.level;
    const local_10 = local_7 ? arg_9.sn - local_7.sn : -1;
    const local_11 = this.part ? arg_9.part - this.part.index : -1;
    const local_12 =
      local_10 === 0 &&
      arg_9.id > 1 &&
      arg_9.id === (local_7 == null ? undefined : local_7.stats.chunkCount);
    const local_13 =
      !local_9 &&
      (local_10 === 1 ||
        (local_10 === 0 && (local_11 === 1 || (local_12 && local_11 <= 0))));
    const local_14 = self.performance.now();
    if (local_9 || local_10 || arg_5.stats.parsing.start === 0) {
      arg_5.stats.parsing.start = local_14;
    }
    if (!(!arg_6 || (!local_11 && local_13))) {
      arg_6.stats.parsing.start = local_14;
    }
    const local_15 = !(
      local_7 &&
      ((local = arg_5.initSegment) == null ? undefined : local.url) ===
        ((local_2 = local_7.initSegment) == null ? undefined : local_2.url)
    );
    const local_16 = new clazz_83a3f5fe(
      local_8,
      local_13,
      arg_8,
      local_9,
      local_5,
      local_15,
    );
    if (!local_13 || local_8 || local_15) {
      this.hls.logger.log(
        `[transmuxer-interface]: Starting new transmux session for ${arg_5.type} sn: ${arg_9.sn}${arg_9.part > -1 ? ` part: ${arg_9.part}` : ""} ${this.id} playlist: ${arg_9.level} id: ${arg_9.id}\n        discontinuity: ${local_8}\n        trackSwitch: ${local_9}\n        contiguous: ${local_13}\n        accurateTimeOffset: ${arg_8}\n        timeOffset: ${local_5}\n        initSegmentChange: ${local_15}`,
      );
      const local = new clazz_234d994a(arg_3, arg_4, arg_2, arg_7, arg_10);
      this.configureTransmuxer(local);
    }
    this.frag = arg_5;
    this.part = arg_6;
    if (this.workerContext) {
      this.workerContext.worker.postMessage(
        {
          instanceNo: local_3,
          cmd: "demux",
          data: arg,
          decryptdata: local_6,
          chunkMeta: arg_9,
          state: local_16,
        },
        arg instanceof ArrayBuffer ? [arg] : [],
      );
    } else if (local_4) {
      const local = local_4.push(arg, local_6, arg_9, local_16);
      if (fn_fbcb0f04(local)) {
        local
          .then((arg) => {
            this.handleTransmuxComplete(arg);
          })
          .catch((arg) => {
            this.transmuxerError(arg, arg_9, "transmuxer-interface push error");
          });
      } else {
        this.handleTransmuxComplete(local);
      }
    }
  }
  flush(arg) {
    arg.transmuxing.start = self.performance.now();
    const { instanceNo: local, transmuxer: local_2 } = this;
    if (this.workerContext) {
      this.workerContext.worker.postMessage({
        instanceNo: local,
        cmd: "flush",
        chunkMeta: arg,
      });
    } else if (local_2) {
      const local = local_2.flush(arg);
      if (fn_fbcb0f04(local)) {
        local
          .then((arg) => {
            this.handleFlushResult(arg, arg);
          })
          .catch((arg) => {
            this.transmuxerError(arg, arg, "transmuxer-interface flush error");
          });
      } else {
        this.handleFlushResult(local, arg);
      }
    }
  }
  transmuxerError(arg, arg_2, arg_3) {
    if (this.hls) {
      this.error = arg;
      this.hls.trigger(local_c4934a06.ERROR, {
        type: local_60b2d885.MEDIA_ERROR,
        details: local_61de2a22.FRAG_PARSING_ERROR,
        chunkMeta: arg_2,
        frag: this.frag || undefined,
        part: this.part || undefined,
        fatal: false,
        error: arg,
        err: arg,
        reason: arg_3,
      });
    }
  }
  handleFlushResult(arg, arg_2) {
    arg.forEach((arg) => {
      this.handleTransmuxComplete(arg);
    });
    this.onFlush(arg_2);
  }
  configureTransmuxer(arg) {
    const { instanceNo: local, transmuxer: local_2 } = this;
    if (this.workerContext) {
      this.workerContext.worker.postMessage({
        instanceNo: local,
        cmd: "configure",
        config: arg,
      });
    } else if (local_2) {
      local_2.configure(arg);
    }
  }
  handleTransmuxComplete(arg) {
    arg.chunkMeta.transmuxing.end = self.performance.now();
    this.onTransmuxComplete(arg);
  }
}
function fn_23347fcc() {
  return self.SourceBuffer || self.WebKitSourceBuffer;
}
export function fn_ffcd067b() {
  if (!fn_dcb99836()) {
    return false;
  }
  const local = fn_23347fcc();
  return (
    !local ||
    (local.prototype &&
      typeof local.prototype.appendBuffer === "function" &&
      typeof local.prototype.remove === "function")
  );
}
export function fn_40bcc334() {
  if (!fn_ffcd067b()) {
    return false;
  }
  const local = fn_dcb99836();
  return (
    typeof (local == null ? undefined : local.isTypeSupported) === "function" &&
    (["avc1.42E01E,mp4a.40.2", "av01.0.01M.08", "vp09.00.50.08"].some((arg) =>
      local.isTypeSupported(fn_36e77b74(arg, "video")),
    ) ||
      ["mp4a.40.2", "fLaC"].some((arg) =>
        local.isTypeSupported(fn_36e77b74(arg, "audio")),
      ))
  );
}
const local_f06debfc_8 = 0;
const local_f06debfc_9 = 1;
const local_f06debfc_10 = 2;
export class clazz_e9870a18 {
  constructor() {
    this.requestTimeout = undefined;
    this.retryTimeout = undefined;
    this.retryDelay = 0;
    this.config = null;
    this.callbacks = null;
    this.context = null;
    this.stats = new clazz_b61feaaa();
  }
  destroy() {
    this.callbacks = null;
    this.context = null;
    this.config = null;
    this.abortInternal();
    this.stats = null;
  }
  load(arg, arg_2, arg_3) {
    const local = this.stats;
    if (local.loading.start) {
      throw new Error("Loader can only be used once.");
    }
    local.loading.start = self.performance.now();
    this.context = arg;
    this.config = arg_2;
    this.callbacks = arg_3;
    this.loadInternal();
  }
  abort() {
    let local;
    this.abortInternal();
    if ((local = this.callbacks) != null && local.onAbort) {
      this.callbacks.onAbort(
        this.stats,
        this.context,
        this.getNetworkDetails(),
      );
    }
  }
  loadtimeout() {
    if (!this.config) {
      return;
    }
    const local = this.config.loadPolicy.timeoutRetry;
    if (fn_a88bceb8(local, this.stats.retry, true)) {
      this.retry(local);
    } else {
      let local;
      local_f090a36f.warn(
        `timeout while loading ${(local = this.context) == null ? undefined : local.url}`,
      );
      const local_2 = this.callbacks;
      if (local_2) {
        this.abortInternal();
        local_2.onTimeout(this.stats, this.context, this.getNetworkDetails());
      }
    }
  }
  retry(arg) {
    const { context: local, stats: local_2 } = this;
    this.retryDelay = fn_4638aa0c(arg, local_2.retry);
    local_2.retry++;
    local_f090a36f.warn(
      `${status ? `HTTP Status ${status}` : "Timeout"} while loading ${local == null ? undefined : local.url}, retrying ${local_2.retry}/${arg.maxNumRetry} in ${this.retryDelay}ms`,
    );
    this.abortInternal();
    this.resetInternalLoader();
    self.clearTimeout(this.retryTimeout);
    this.retryTimeout = self.setTimeout(
      () => this.loadInternal(),
      this.retryDelay,
    );
  }
}
class clazz_251d06e4 {
  constructor() {
    this.chunks = [];
    this.dataLength = 0;
  }
  push(arg) {
    this.chunks.push(arg);
    this.dataLength += arg.length;
  }
  flush() {
    const { chunks: local, dataLength: local_2 } = this;
    let local_3;
    if (local.length) {
      return (
        (local_3 =
          local.length === 1
            ? local[0]
            : (function (arg, arg_2) {
                const local = new Uint8Array(arg_2);
                let local_2 = 0;
                for (let local = 0; local < arg.length; local++) {
                  const local = arg[local];
                  local.set(local, local_2);
                  local_2 += local.length;
                }
                return local;
              })(local, local_2)),
        this.reset(),
        local_3
      );
    }
    return new Uint8Array(0);
  }
  reset() {
    this.chunks.length = 0;
    this.dataLength = 0;
  }
}
export function fn_0c62d08e() {
  if (
    self.fetch &&
    self.AbortController &&
    self.ReadableStream &&
    self.Request
  ) {
    try {
      new self.ReadableStream({});
      return true;
    } catch (error) {}
  }
  return false;
}
const local_474f456c = /(\d+)-(\d+)\/(\d+)/;
export class clazz_63499d14 extends clazz_e9870a18 {
  constructor(arg) {
    super();
    this.fetchSetup = undefined;
    this.request = null;
    this.response = null;
    this.controller = null;
    this.fetchSetup = arg.fetchSetup || fn_f47ecdb9;
  }
  destroy() {
    this.request = null;
    super.destroy();
    this.response = null;
    this.controller = null;
    this.fetchSetup = null;
  }
  abortInternal() {
    self.clearTimeout(this.retryTimeout);
    if (this.controller && !this.stats.loading.end) {
      this.stats.aborted = true;
      this.controller.abort();
    }
  }
  getNetworkDetails() {
    return this.response;
  }
  resetInternalLoader() {
    this.response = null;
  }
  loadInternal() {
    const { config: local, context: local_2, stats: local_3 } = this;
    if (!local || !local_2) {
      return;
    }
    local_3.loading.first = 0;
    local_3.loaded = 0;
    local_3.aborted = false;
    this.controller = new self.AbortController();
    const local_4 = (function (arg, arg_2) {
      const local = {
        method: "GET",
        mode: "cors",
        credentials: "same-origin",
        signal: arg_2,
        headers: new self.Headers({
          ...arg.headers,
        }),
      };
      if (arg.rangeEnd) {
        local.headers.set(
          "Range",
          `bytes=${arg.rangeStart}-${String(arg.rangeEnd - 1)}`,
        );
      }
      return local;
    })(local_2, this.controller.signal);
    const local_5 = local_2.responseType === "arraybuffer";
    const local_6 = local_5 ? "byteLength" : "length";
    const { maxTimeToFirstByteMs: local_7, maxLoadTimeMs: local_8 } =
      local.loadPolicy;
    this.request = this.fetchSetup(local_2, local_4);
    self.clearTimeout(this.requestTimeout);
    local.timeout = local_7 && local_2369c5e7(local_7) ? local_7 : local_8;
    this.requestTimeout = self.setTimeout(() => {
      this.loadtimeout();
    }, local.timeout);
    (fn_fbcb0f04(this.request)
      ? this.request.then(self.fetch)
      : self.fetch(this.request)
    )
      .then((arg) => {
        var local;
        this.response = arg;
        const local_2 = Math.max(self.performance.now(), local_3.loading.start);
        self.clearTimeout(this.requestTimeout);
        local.timeout = local_8;
        this.requestTimeout = self.setTimeout(
          () => {
            this.loadtimeout();
          },
          local_8 - (local_2 - local_3.loading.start),
        );
        if (!arg.ok) {
          const { status: local, statusText: local_2 } = arg;
          throw new clazz_6158507c(
            local_2 || "fetch, bad network response",
            local,
            arg,
          );
        }
        local_3.loading.first = local_2;
        local_3.total =
          (function (arg) {
            const local = arg.get("Content-Range");
            if (local) {
              const local = (function (arg) {
                const local = local_474f456c.exec(arg);
                if (local) {
                  return parseInt(local[2]) - parseInt(local[1]) + 1;
                }
              })(local);
              if (local_2369c5e7(local)) {
                return local;
              }
            }
            const local_2 = arg.get("Content-Length");
            if (local_2) {
              return parseInt(local_2);
            }
          })(arg.headers) || local_3.total;
        const local_3 =
          (local = this.callbacks) == null ? undefined : local.onProgress;
        if (local_3 && local_2369c5e7(local.highWaterMark)) {
          return this.loadProgressively(
            arg,
            local_3,
            local_2,
            local.highWaterMark,
            local_3,
          );
        }
        if (local_5) {
          return arg.arrayBuffer();
        }
        if (local_2.responseType === "json") {
          return arg.json();
        }
        return arg.text();
      })
      .then((arg) => {
        var local;
        var local_2;
        const local_3 = this.response;
        if (!local_3) {
          throw new Error("loader destroyed");
        }
        self.clearTimeout(this.requestTimeout);
        local_3.loading.end = Math.max(
          self.performance.now(),
          local_3.loading.first,
        );
        const local_4 = arg[local_6];
        if (local_4) {
          local_3.loaded = local_3.total = local_4;
        }
        const local_5 = {
          url: local_3.url,
          data: arg,
          code: local_3.status,
        };
        const local_6 =
          (local = this.callbacks) == null ? undefined : local.onProgress;
        if (local_6 && !local_2369c5e7(local.highWaterMark)) {
          local_6(local_3, local_2, arg, local_3);
        }
        if (!((local_2 = this.callbacks) == null)) {
          local_2.onSuccess(local_5, local_3, local_2, local_3);
        }
      })
      .catch((arg) => {
        self.clearTimeout(this.requestTimeout);
        if (local_3.aborted) {
          return;
        }
        const local = (arg && arg.code) || 0;
        const local_2 = arg ? arg.message : null;
        const local_3 = local.loadPolicy.errorRetry;
        var local_4;
        if (
          fn_a88bceb8(local_3, local_3.retry, false, {
            url: local_2.url,
            data: undefined,
            code: local,
          })
        ) {
          this.retry(local_3);
        } else {
          local_f090a36f.error(`${local} while loading ${local_2.url}`);
          if (!((local_4 = this.callbacks) == null)) {
            local_4.onError(
              {
                code: local,
                text: local_2,
              },
              local_2,
              arg ? arg.details : null,
              local_3,
            );
          }
        }
      });
  }
  getCacheAge() {
    let local = null;
    if (this.response) {
      const local = this.response.headers.get("age");
      local = local ? parseFloat(local) : null;
    }
    return local;
  }
  getResponseHeader(arg) {
    if (this.response) {
      return this.response.headers.get(arg);
    }
    return null;
  }
  loadProgressively(arg, arg_2, arg_3, arg_4 = 0, arg_5) {
    const local = new clazz_251d06e4();
    const local_2 = arg.body.getReader();
    const local_3 = () =>
      local_2
        .read()
        .then((arg) => {
          if (arg.done) {
            if (local.dataLength) {
              arg_5(arg_2, arg_3, local.flush().buffer, arg);
            }
            return Promise.resolve(new ArrayBuffer(0));
          }
          const local = arg.value;
          const local_2 = local.length;
          arg_2.loaded += local_2;
          if (local_2 < arg_4 || local.dataLength) {
            local.push(local);
            if (local.dataLength >= arg_4) {
              arg_5(arg_2, arg_3, local.flush().buffer, arg);
            }
          } else {
            arg_5(arg_2, arg_3, local.buffer, arg);
          }
          return local_3();
        })
        .catch(() => Promise.reject());
    return local_3();
  }
}
function fn_f47ecdb9(arg, arg_2) {
  return new self.Request(arg.url, arg_2);
}
class clazz_6158507c extends Error {
  constructor(arg, arg_2, arg_3) {
    super(arg);
    this.code = undefined;
    this.details = undefined;
    this.code = arg_2;
    this.details = arg_3;
  }
}
const local_f4a3194c = /^age:\s*[\d.]+\s*$/im;
export class clazz_9cec46ec extends clazz_e9870a18 {
  constructor(arg) {
    super();
    this.xhrSetup = undefined;
    this.loader = null;
    this.xhrSetup = arg.xhrSetup || null;
  }
  destroy() {
    super.destroy();
    this.loader = null;
    this.xhrSetup = null;
  }
  abortInternal() {
    const local = this.loader;
    self.clearTimeout(this.requestTimeout);
    self.clearTimeout(this.retryTimeout);
    if (local) {
      local.onreadystatechange = null;
      local.onprogress = null;
      if (local.readyState !== 4) {
        this.stats.aborted = true;
        local.abort();
      }
    }
  }
  getNetworkDetails() {
    return this.loader;
  }
  resetInternalLoader() {
    this.loader = null;
  }
  loadInternal() {
    const { config: local, context: local_2 } = this;
    if (!local || !local_2) {
      return;
    }
    const local_3 = (this.loader = new self.XMLHttpRequest());
    const local_4 = this.stats;
    local_4.loading.first = 0;
    local_4.loaded = 0;
    local_4.aborted = false;
    const local_5 = this.xhrSetup;
    if (local_5) {
      Promise.resolve()
        .then(() => {
          if (this.loader === local_3 && !this.stats.aborted) {
            return local_5.call(this, local_3, local_2.url, local_2);
          }
        })
        .catch((arg) => {
          if (this.loader === local_3 && !this.stats.aborted) {
            local_3.open("GET", local_2.url, true);
            return local_5.call(this, local_3, local_2.url, local_2);
          }
        })
        .then(() => {
          if (!(this.loader !== local_3 || this.stats.aborted)) {
            this.openAndSendXhr(local_3, local_2, local);
          }
        })
        .catch((arg) => {
          var local;
          if (!((local = this.callbacks) == null)) {
            local.onError(
              {
                code: local_3.status,
                text: arg.message,
              },
              local_2,
              local_3,
              local_4,
            );
          }
        });
    } else {
      this.openAndSendXhr(local_3, local_2, local);
    }
  }
  openAndSendXhr(arg, arg_2, arg_3) {
    if (!arg.readyState) {
      arg.open("GET", arg_2.url, true);
    }
    const local = arg_2.headers;
    const { maxTimeToFirstByteMs: local_2, maxLoadTimeMs: local_3 } =
      arg_3.loadPolicy;
    if (local) {
      for (const local in local) {
        arg.setRequestHeader(local, local[local]);
      }
    }
    if (arg_2.rangeEnd) {
      arg.setRequestHeader(
        "Range",
        `bytes=${arg_2.rangeStart}-${arg_2.rangeEnd - 1}`,
      );
    }
    arg.onreadystatechange = this.readystatechange.bind(this);
    arg.onprogress = this.loadprogress.bind(this);
    arg.responseType = arg_2.responseType;
    self.clearTimeout(this.requestTimeout);
    arg_3.timeout = local_2 && local_2369c5e7(local_2) ? local_2 : local_3;
    this.requestTimeout = self.setTimeout(
      this.loadtimeout.bind(this),
      arg_3.timeout,
    );
    arg.send();
  }
  readystatechange() {
    const { context: local, loader: local_2, stats: local_3 } = this;
    if (!local || !local_2) {
      return;
    }
    const local_4 = local_2.readyState;
    const local_5 = this.config;
    if (
      !local_3.aborted &&
      local_4 >= 2 &&
      (local_3.loading.first === 0 &&
        ((local_3.loading.first = Math.max(
          self.performance.now(),
          local_3.loading.start,
        )),
        local_5.timeout !== local_5.loadPolicy.maxLoadTimeMs &&
          (self.clearTimeout(this.requestTimeout),
          (local_5.timeout = local_5.loadPolicy.maxLoadTimeMs),
          (this.requestTimeout = self.setTimeout(
            this.loadtimeout.bind(this),
            local_5.loadPolicy.maxLoadTimeMs -
              (local_3.loading.first - local_3.loading.start),
          )))),
      local_4 === 4)
    ) {
      self.clearTimeout(this.requestTimeout);
      local_2.onreadystatechange = null;
      local_2.onprogress = null;
      const local = local_2.status;
      const local_2 =
        local_2.responseType === "text" ? local_2.responseText : null;
      if (local >= 200 && local < 300) {
        const local = local_2 != null ? local_2 : local_2.response;
        if (local != null) {
          let local;
          let local_2;
          local_3.loading.end = Math.max(
            self.performance.now(),
            local_3.loading.first,
          );
          const local_3 =
            local_2.responseType === "arraybuffer"
              ? local.byteLength
              : local.length;
          local_3.loaded = local_3;
          local_3.total = local_3;
          local_3.bwEstimate =
            (8000 * local_3.total) /
            (local_3.loading.end - local_3.loading.first);
          const local_4 =
            (local = this.callbacks) == null ? undefined : local.onProgress;
          if (local_4) {
            local_4(local_3, local, local, local_2);
          }
          const local_5 = {
            url: local_2.responseURL,
            data: local,
            code: local,
          };
          if (local.rangeEnd && local_3 !== local.rangeEnd - local.rangeStart) {
            local_f090a36f.warn(
              `Payload length ${local_3} does not match requested Range: bytes=${local.rangeStart}-${local.rangeEnd - 1}`,
            );
          }
          return void (
            (local_2 = this.callbacks) == null ||
            local_2.onSuccess(local_5, local_3, local, local_2)
          );
        }
      }
      const local_3 = local_5.loadPolicy.errorRetry;
      let local_4;
      if (
        fn_a88bceb8(local_3, local_3.retry, false, {
          url: local.url,
          data: undefined,
          code: local,
        })
      ) {
        this.retry(local_3);
      } else {
        local_f090a36f.error(`${local} while loading ${local.url}`);
        if (!((local_4 = this.callbacks) == null)) {
          local_4.onError(
            {
              code: local,
              text: local_2.statusText,
            },
            local,
            local_2,
            local_3,
          );
        }
      }
    }
  }
  loadprogress(arg) {
    const local = this.stats;
    local.loaded = arg.loaded;
    if (arg.lengthComputable) {
      local.total = arg.total;
    }
  }
  getCacheAge() {
    let local = null;
    if (
      this.loader &&
      local_f4a3194c.test(this.loader.getAllResponseHeaders())
    ) {
      const local = this.loader.getResponseHeader("age");
      local = local ? parseFloat(local) : null;
    }
    return local;
  }
  getResponseHeader(arg) {
    if (
      this.loader &&
      new RegExp(`^${arg}:\\s*[\\d.]+\\s*$`, "im").test(
        this.loader.getAllResponseHeaders(),
      )
    ) {
      return this.loader.getResponseHeader(arg);
    }
    return null;
  }
}
const local_84d57663 = {
  maxTimeToFirstByteMs: 8000,
  maxLoadTimeMs: 20000,
  timeoutRetry: null,
  errorRetry: null,
};
const local_b9a7efd2 = {
  autoStartLoad: true,
  startPosition: -1,
  defaultAudioCodec: undefined,
  debug: false,
  capLevelOnFPSDrop: false,
  capLevelToPlayerSize: false,
  ignoreDevicePixelRatio: false,
  maxDevicePixelRatio: Number.POSITIVE_INFINITY,
  preferManagedMediaSource: true,
  initialLiveManifestSize: 1,
  maxBufferLength: 30,
  backBufferLength: Infinity,
  frontBufferFlushThreshold: Infinity,
  loopBackBufferFlush: undefined,
  startOnSegmentBoundary: false,
  nextAudioTrackBufferFlushForwardOffset: 0.25,
  maxBufferSize: 60000000,
  maxFragLookUpTolerance: 0.25,
  maxBufferHole: 0.1,
  detectStallWithCurrentTimeMs: 1250,
  highBufferWatchdogPeriod: 2,
  nudgeOffset: 0.1,
  nudgeMaxRetry: 3,
  nudgeOnVideoHole: true,
  skipBufferHolePadding: 0.1,
  liveSyncMode: "edge",
  liveSyncDurationCount: 3,
  liveSyncOnStallIncrease: 1,
  liveMaxLatencyDurationCount: Infinity,
  liveMaxUnchangedPlaylistRefresh: Infinity,
  liveSyncDuration: undefined,
  liveMaxLatencyDuration: undefined,
  maxLiveSyncPlaybackRate: 1,
  liveDurationInfinity: false,
  liveBackBufferLength: null,
  maxMaxBufferLength: 600,
  enableWorker: true,
  workerPath: null,
  enableSoftwareAES: true,
  startLevel: undefined,
  startFragPrefetch: false,
  fpsDroppedMonitoringPeriod: 5000,
  fpsDroppedMonitoringThreshold: 0.2,
  appendErrorMaxRetry: 3,
  appendTimeout: Infinity,
  ignorePlaylistParsingErrors: false,
  loader: clazz_9cec46ec,
  fLoader: undefined,
  pLoader: undefined,
  xhrSetup: undefined,
  licenseXhrSetup: undefined,
  licenseResponseCallback: undefined,
  stretchShortVideoTrack: false,
  maxAudioFramesDrift: 1,
  forceKeyFrameOnDiscontinuity: true,
  handleMpegTsVideoIntegrityErrors: "process",
  abrEwmaFastLive: 3,
  abrEwmaSlowLive: 9,
  abrEwmaFastVoD: 3,
  abrEwmaSlowVoD: 9,
  abrEwmaDefaultEstimate: 500000,
  abrEwmaDefaultEstimateMax: 5000000,
  abrBandWidthFactor: 0.95,
  abrBandWidthUpFactor: 0.7,
  abrMaxWithRealBitrate: false,
  abrSwitchInterval: 0,
  maxStarvationDelay: 4,
  maxLoadingDelay: 4,
  minAutoBitrate: 0,
  emeEnabled: false,
  widevineLicenseUrl: undefined,
  drmSystems: {},
  drmSystemOptions: {},
  requestMediaKeySystemAccessFunc: null,
  requireKeySystemAccessOnStart: false,
  testBandwidth: true,
  progressive: false,
  lowLatencyMode: true,
  cmcd: undefined,
  enableDateRangeMetadataCues: true,
  enableEmsgMetadataCues: true,
  enableEmsgKLVMetadata: false,
  enableID3MetadataCues: true,
  emsgKLVSchemaUri: undefined,
  enableInterstitialPlayback: false,
  interstitialAppendInPlace: true,
  interstitialLiveLookAhead: 10,
  iframeCacheLimit: 2097152,
  useMediaCapabilities: false,
  preserveManualLevelOnError: false,
  errorPenaltyExpireMs: 0,
  certLoadPolicy: {
    default: local_84d57663,
  },
  keyLoadPolicy: {
    default: {
      maxTimeToFirstByteMs: 8000,
      maxLoadTimeMs: 20000,
      timeoutRetry: {
        maxNumRetry: 1,
        retryDelayMs: 1000,
        maxRetryDelayMs: 20000,
        backoff: "linear",
      },
      errorRetry: {
        maxNumRetry: 8,
        retryDelayMs: 1000,
        maxRetryDelayMs: 20000,
        backoff: "linear",
      },
    },
  },
  manifestLoadPolicy: {
    default: {
      maxTimeToFirstByteMs: Infinity,
      maxLoadTimeMs: 20000,
      timeoutRetry: {
        maxNumRetry: 2,
        retryDelayMs: 0,
        maxRetryDelayMs: 0,
      },
      errorRetry: {
        maxNumRetry: 1,
        retryDelayMs: 1000,
        maxRetryDelayMs: 8000,
      },
    },
  },
  playlistLoadPolicy: {
    default: {
      maxTimeToFirstByteMs: 10000,
      maxLoadTimeMs: 20000,
      timeoutRetry: {
        maxNumRetry: 2,
        retryDelayMs: 0,
        maxRetryDelayMs: 0,
      },
      errorRetry: {
        maxNumRetry: 2,
        retryDelayMs: 1000,
        maxRetryDelayMs: 8000,
      },
    },
  },
  fragLoadPolicy: {
    default: {
      maxTimeToFirstByteMs: 10000,
      maxLoadTimeMs: 120000,
      timeoutRetry: {
        maxNumRetry: 4,
        retryDelayMs: 0,
        maxRetryDelayMs: 0,
      },
      errorRetry: {
        maxNumRetry: 6,
        retryDelayMs: 1000,
        maxRetryDelayMs: 8000,
      },
    },
  },
  steeringManifestLoadPolicy: {
    default: {
      maxTimeToFirstByteMs: 10000,
      maxLoadTimeMs: 20000,
      timeoutRetry: {
        maxNumRetry: 2,
        retryDelayMs: 0,
        maxRetryDelayMs: 0,
      },
      errorRetry: {
        maxNumRetry: 1,
        retryDelayMs: 1000,
        maxRetryDelayMs: 8000,
      },
    },
  },
  interstitialAssetListLoadPolicy: {
    default: local_84d57663,
  },
  manifestLoadingTimeOut: 10000,
  manifestLoadingMaxRetry: 1,
  manifestLoadingRetryDelay: 1000,
  manifestLoadingMaxRetryTimeout: 64000,
  levelLoadingTimeOut: 10000,
  levelLoadingMaxRetry: 4,
  levelLoadingRetryDelay: 1000,
  levelLoadingMaxRetryTimeout: 64000,
  fragLoadingTimeOut: 20000,
  fragLoadingMaxRetry: 6,
  fragLoadingRetryDelay: 1000,
  fragLoadingMaxRetryTimeout: 64000,
  streamController: class extends clazz_e9034b49 {
    constructor(arg, arg_2, arg_3) {
      super(arg, arg_2, arg_3, "stream-controller", local_979dabf5.MAIN);
      this.audioCodecSwap = false;
      this.level = -1;
      this._forceStartLoad = false;
      this._hasEnoughToStart = false;
      this.altAudio = local_f06debfc_8;
      this.audioOnly = false;
      this._couldBacktrack = false;
      this._backtrackFragment = undefined;
      this.audioCodecSwitch = false;
      this.videoBuffer = null;
      this.onMediaPlaying = () => {
        this.tick();
      };
      this.onMediaSeeked = () => {
        const local = this.media;
        const local_2 = local ? local.currentTime : null;
        if (local_2 === null || !local_2369c5e7(local_2)) {
          return;
        }
        this.log(`Media seeked to ${local_2}`);
        if (!this.getBufferedFrag(local_2)) {
          return;
        }
        const local_3 = this.getFwdBufferInfoAtPos(
          local,
          local_2,
          local_979dabf5.MAIN,
          0,
        );
        if (local_3 && local_3.len !== 0) {
          this.tick();
        } else {
          this.log(
            `Main buffer empty at ${local_2} on "seeked" event: ${local_3 ? local_3.len : local_3}`,
          );
        }
      };
      this.registerListeners();
    }
    registerListeners() {
      super.registerListeners();
      const { hls: local } = this;
      local.on(local_c4934a06.MANIFEST_PARSED, this.onManifestParsed, this);
      local.on(local_c4934a06.LEVEL_LOADING, this.onLevelLoading, this);
      local.on(local_c4934a06.LEVEL_LOADED, this.onLevelLoaded, this);
      local.on(
        local_c4934a06.FRAG_LOAD_EMERGENCY_ABORTED,
        this.onFragLoadEmergencyAborted,
        this,
      );
      local.on(
        local_c4934a06.AUDIO_TRACK_SWITCHING,
        this.onAudioTrackSwitching,
        this,
      );
      local.on(
        local_c4934a06.AUDIO_TRACK_SWITCHED,
        this.onAudioTrackSwitched,
        this,
      );
      local.on(local_c4934a06.BUFFER_CREATED, this.onBufferCreated, this);
      local.on(local_c4934a06.BUFFER_FLUSHED, this.onBufferFlushed, this);
      local.on(local_c4934a06.LEVELS_UPDATED, this.onLevelsUpdated, this);
      local.on(local_c4934a06.FRAG_BUFFERED, this.onFragBuffered, this);
    }
    unregisterListeners() {
      super.unregisterListeners();
      const { hls: local } = this;
      local.off(local_c4934a06.MANIFEST_PARSED, this.onManifestParsed, this);
      local.off(local_c4934a06.LEVEL_LOADED, this.onLevelLoaded, this);
      local.off(
        local_c4934a06.FRAG_LOAD_EMERGENCY_ABORTED,
        this.onFragLoadEmergencyAborted,
        this,
      );
      local.off(
        local_c4934a06.AUDIO_TRACK_SWITCHING,
        this.onAudioTrackSwitching,
        this,
      );
      local.off(
        local_c4934a06.AUDIO_TRACK_SWITCHED,
        this.onAudioTrackSwitched,
        this,
      );
      local.off(local_c4934a06.BUFFER_CREATED, this.onBufferCreated, this);
      local.off(local_c4934a06.BUFFER_FLUSHED, this.onBufferFlushed, this);
      local.off(local_c4934a06.LEVELS_UPDATED, this.onLevelsUpdated, this);
      local.off(local_c4934a06.FRAG_BUFFERED, this.onFragBuffered, this);
    }
    onHandlerDestroying() {
      this.onMediaPlaying = null;
      this.onMediaSeeked = null;
      this.unregisterListeners();
      super.onHandlerDestroying();
    }
    startLoad(arg, arg_2) {
      if (this.levels) {
        const { lastCurrentTime: local, hls: local_2 } = this;
        this.stopLoad();
        this.setInterval(100);
        this.level = -1;
        if (!this.startFragRequested) {
          let local = local_2.startLevel;
          -1 === local &&
            (local_2.config.testBandwidth && this.levels.length > 1
              ? ((local = 0), (this.bitrateTest = true))
              : (local = local_2.firstAutoLevel));
          local_2.nextLoadLevel = local;
          this.level = local_2.loadLevel;
          this._hasEnoughToStart = !!arg_2;
        }
        if (local > 0 && -1 === arg && !arg_2 && this.initPTS.length) {
          this.log(`Override startPosition with lastCurrentTime @${local}`);
          arg = local;
        }
        this.state = local_8170f891.IDLE;
        this.nextLoadPosition = this.lastCurrentTime =
          arg + this.timelineOffset;
        this.startPosition = arg_2 ? -1 : arg;
        if (!(arg_2 || this.fragmentTracker.hasFragments(this.playlistType))) {
          this._hasEnoughToStart = this.startFragRequested = false;
        }
        this.tick();
      } else {
        this._forceStartLoad = true;
        this.state = local_8170f891.STOPPED;
      }
    }
    stopLoad() {
      this._forceStartLoad = false;
      super.stopLoad();
    }
    doTick() {
      switch (this.state) {
        case local_8170f891.WAITING_LEVEL: {
          const { levels: local, level: local_2 } = this;
          const local_3 = local == null ? undefined : local[local_2];
          const local_4 = local_3 == null ? undefined : local_3.details;
          if (
            local_4 &&
            (!local_4.live ||
              (this.levelLastLoaded === local_3 && !this.waitForLive(local_3)))
          ) {
            if (this.waitForCdnTuneIn(local_4)) {
              break;
            }
            this.state = local_8170f891.IDLE;
            break;
          }
          if (this.hls.nextLoadLevel !== this.level) {
            this.state = local_8170f891.IDLE;
            break;
          }
          break;
        }
        case local_8170f891.FRAG_LOADING_WAITING_RETRY:
          this.checkRetryDate();
      }
      if (this.state === local_8170f891.IDLE) {
        this.doTickIdle();
      }
      this.onTickEnd();
    }
    onTickEnd() {
      let local;
      super.onTickEnd();
      if (
        (local = this.media) != null &&
        local.readyState &&
        this.media.seeking === false
      ) {
        this.lastCurrentTime = this.media.currentTime;
      }
      this.checkFragmentChanged();
    }
    doTickIdle() {
      const {
        hls: local,
        levelLastLoaded: local_2,
        levels: local_3,
        media: local_4,
      } = this;
      if (
        local_2 === null ||
        (!local_4 &&
          !this.primaryPrefetch &&
          (this.startFragRequested || !local.config.startFragPrefetch))
      ) {
        return;
      }
      if (this.altAudio && this.audioOnly) {
        return;
      }
      const local_5 = this.buffering ? local.nextLoadLevel : local.loadLevel;
      if (local_3 == null || !local_3[local_5]) {
        return;
      }
      const local_6 = local_3[local_5];
      const local_7 = this.getMainFwdBufferInfo();
      if (local_7 === null) {
        return;
      }
      const local_8 = this.getLevelDetails();
      if (local_8 && this._streamEnded(local_7, local_8)) {
        const local = {
          type: this.targetBufferType(),
        };
        this.hls.trigger(local_c4934a06.BUFFER_EOS, local);
        return void (this.state = local_8170f891.ENDED);
      }
      if (!this.buffering) {
        return;
      }
      if (local.loadLevel !== local_5 && -1 === local.manualLevel) {
        this.log(`Adapting to level ${local_5} from level ${this.level}`);
      }
      this.level = local_5;
      local.nextLoadLevel = local_5;
      const local_9 = local_6.details;
      if (
        !local_9 ||
        this.state === local_8170f891.WAITING_LEVEL ||
        this.waitForLive(local_6)
      ) {
        this.level = local_5;
        this.state = local_8170f891.WAITING_LEVEL;
        return void (this.startFragRequested = false);
      }
      const local_10 = local_7.len;
      const local_11 = this.getMaxBufferLength(local_6.maxBitrate);
      if (local_10 >= local_11) {
        return;
      }
      if (
        this.backtrackFragment &&
        this.backtrackFragment.start > local_7.end
      ) {
        this.backtrackFragment = undefined;
      }
      const local_12 = this.backtrackFragment
        ? this.backtrackFragment.start
        : local_7.end;
      let local_13 = this.getNextFragment(local_12, local_9);
      if (
        this.couldBacktrack &&
        !this.fragPrevious &&
        local_13 &&
        fn_359b9722(local_13) &&
        this.fragmentTracker.getState(local_13) !== local_24136921
      ) {
        let local;
        const local_2 =
          ((local = this.backtrackFragment) != null ? local : local_13).sn -
          local_9.startSN;
        const local_3 = local_9.fragments[local_2 - 1];
        if (local_3 && local_13.cc === local_3.cc) {
          local_13 = local_3;
          this.fragmentTracker.removeFragment(local_3);
        }
      } else {
        if (this.backtrackFragment && local_7.len) {
          this.backtrackFragment = undefined;
        }
      }
      if (local_13 && this.isLoopLoading(local_13, local_12)) {
        if (!local_13.gap) {
          const local =
            this.audioOnly && !this.altAudio
              ? local_7ff43735.AUDIO
              : local_7ff43735.VIDEO;
          const local_2 =
            (local === local_7ff43735.VIDEO
              ? this.videoBuffer
              : this.mediaBuffer) || this.media;
          if (local_2) {
            this.afterBufferFlushed(local_2, local);
          }
        }
        local_13 = this.getNextFragmentLoopLoading(
          local_13,
          local_9,
          local_7,
          local_979dabf5.MAIN,
          local_11,
        );
      }
      local_13 &&
        (this.exceedsMaxBuffer(local_7, local_11, local_13) ||
          this.loadFragment(local_13, local_6, local_12));
    }
    loadFragment(arg, arg_2, arg_3) {
      const local = this.fragmentTracker.getState(arg);
      if (local === local_df652731 || local === local_8383df62) {
        if (this.bitrateTest) {
          this.log(
            `Fragment ${arg.sn} of level ${arg.level} is being downloaded to test bitrate and will not be buffered`,
          );
          this._loadBitrateTestFrag(arg, arg_2);
        } else {
          super.loadFragment(arg, arg_2, arg_3);
        }
      } else {
        this.clearTrackerIfNeeded(arg);
      }
    }
    immediateLevelSwitch() {
      this.abortCurrentFrag();
      this.flushMainBuffer(0, Number.POSITIVE_INFINITY);
      if (this.altAudio !== local_f06debfc_8) {
        let local;
        if (
          (((local = this.getLevelDetails()) == null
            ? undefined
            : local.fragmentStart) || 0) > this.lastCurrentTime
        ) {
          super.flushMainBuffer(0, Number.POSITIVE_INFINITY, "audio");
        }
      }
    }
    getBufferOutput() {
      if (this.mediaBuffer && this.altAudio === local_f06debfc_10) {
        return this.mediaBuffer;
      }
      return this.media;
    }
    checkFragmentChanged() {
      const local = this.fragPlaying;
      if (!this.checkFragPlaying()) {
        return false;
      }
      const local_2 = this.fragPlaying;
      if (local_2) {
        const local = local_2.level;
        this.hls.trigger(local_c4934a06.FRAG_CHANGED, {
          frag: local_2,
          previousFrag: local,
        });
        if ((local == null ? undefined : local.level) !== local) {
          this.hls.trigger(local_c4934a06.LEVEL_SWITCHED, {
            level: local,
          });
        }
      }
      return true;
    }
    get backtrackFragment() {
      return this._backtrackFragment;
    }
    set backtrackFragment(arg) {
      this._backtrackFragment = arg;
    }
    get couldBacktrack() {
      return this._couldBacktrack;
    }
    set couldBacktrack(arg) {
      this._couldBacktrack = arg;
    }
    abortCurrentFrag() {
      this.backtrackFragment = undefined;
      super.abortCurrentFrag();
    }
    flushMainBuffer(arg, arg_2) {
      super.flushMainBuffer(arg, arg_2, this.targetBufferType());
    }
    targetBufferType() {
      if (this.altAudio !== local_f06debfc_10 || this.audioOnly) {
        return null;
      }
      return "video";
    }
    onMediaAttached(arg, arg_2) {
      super.onMediaAttached(arg, arg_2);
      const local = arg_2.media;
      fn_6812a857(local, "playing", this.onMediaPlaying);
      fn_6812a857(local, "seeked", this.onMediaSeeked);
    }
    onMediaDetaching(arg, arg_2) {
      const { media: local } = this;
      if (local) {
        fn_658a9be7(local, "playing", this.onMediaPlaying);
        fn_658a9be7(local, "seeked", this.onMediaSeeked);
      }
      this.videoBuffer = null;
      super.onMediaDetaching(arg, arg_2);
      if (!arg_2.transferMedia) {
        this._hasEnoughToStart = false;
      }
    }
    onManifestLoading() {
      super.onManifestLoading();
      this.log("Trigger BUFFER_RESET");
      this.hls.trigger(local_c4934a06.BUFFER_RESET, undefined);
      this.couldBacktrack = false;
      this.backtrackFragment = undefined;
      this.altAudio = local_f06debfc_8;
      this.audioOnly = false;
    }
    onManifestParsed(arg, arg_2) {
      let local = false;
      let local_2 = false;
      for (let local = 0; local < arg_2.levels.length; local++) {
        const local = arg_2.levels[local].audioCodec;
        if (local) {
          local = local || -1 !== local.indexOf("mp4a.40.2");
          local_2 = local_2 || -1 !== local.indexOf("mp4a.40.5");
        }
      }
      this.audioCodecSwitch =
        local &&
        local_2 &&
        !(function () {
          let local;
          const local_2 = fn_23347fcc();
          return (
            typeof (local_2 == null || (local = local_2.prototype) == null
              ? undefined
              : local.changeType) === "function"
          );
        })();
      if (this.audioCodecSwitch) {
        this.log(
          "Both AAC/HE-AAC audio found in levels; declaring level codec as HE-AAC",
        );
      }
      this.levels = arg_2.levels;
      this.startFragRequested = false;
    }
    onLevelLoading(arg, arg_2) {
      const { levels: local } = this;
      if (!local || this.state !== local_8170f891.IDLE) {
        return;
      }
      const local_2 = arg_2.levelInfo;
      if (
        !local_2.details ||
        (local_2.details.live &&
          (this.levelLastLoaded !== local_2 || local_2.details.expired)) ||
        this.waitForCdnTuneIn(local_2.details)
      ) {
        this.state = local_8170f891.WAITING_LEVEL;
      }
    }
    onLevelLoaded(arg, arg_2) {
      let local;
      const { levels: local_2, startFragRequested: local_3 } = this;
      const local_4 = arg_2.level;
      const local_5 = arg_2.details;
      const local_6 = local_5.totalduration;
      if (!local_2) {
        return void this.warn(
          `Levels were reset while loading level ${local_4}`,
        );
      }
      this.log(
        `Level ${local_4} loaded [${local_5.startSN},${local_5.endSN}]${local_5.lastPartSn ? `[part-${local_5.lastPartSn}-${local_5.lastPartIndex}]` : ""}, cc [${local_5.startCC}, ${local_5.endCC}] duration:${local_6}`,
      );
      const local_7 = arg_2.levelInfo;
      const local_8 = this.fragCurrent;
      !local_8 ||
        (this.state !== local_8170f891.FRAG_LOADING &&
          this.state !== local_8170f891.FRAG_LOADING_WAITING_RETRY) ||
        (local_8.level !== arg_2.level &&
          local_8.loader &&
          this.abortCurrentFrag());
      let local_9 = 0;
      if (local_5.live || ((local = local_7.details) != null && local.live)) {
        let local;
        this.checkLiveUpdate(local_5);
        if (local_5.deltaUpdateFailed) {
          return;
        }
        local_9 = this.alignPlaylists(
          local_5,
          local_7.details,
          (local = this.levelLastLoaded) == null ? undefined : local.details,
        );
      }
      local_7.details = local_5;
      this.levelLastLoaded = local_7;
      if (!local_3) {
        this.setStartPosition(local_5, local_9);
      }
      this.hls.trigger(local_c4934a06.LEVEL_UPDATED, {
        details: local_5,
        level: local_4,
      });
      if (this.state === local_8170f891.WAITING_LEVEL) {
        if (this.waitForCdnTuneIn(local_5)) {
          return;
        }
        this.state = local_8170f891.IDLE;
      }
      if (local_3 && local_5.live) {
        this.synchronizeToLiveEdge(local_5);
      }
      this.initPTS.some((arg, arg_2) => {
        if (arg_2 >= local_5.startCC) {
          return true;
        }
        delete this.initPTS[arg_2];
      });
      this.tick();
    }
    synchronizeToLiveEdge(arg) {
      const { config: local, media: local_2 } = this;
      if (!local_2) {
        return;
      }
      const local_3 = this.hls.liveSyncPosition;
      const local_4 = this.playhead;
      const local_5 = arg.fragmentStart;
      const local_6 = arg.edge;
      const local_7 =
        local_4 >= local_5 - local.maxFragLookUpTolerance && local_4 <= local_6;
      if (
        local_3 !== null &&
        local_2.duration > local_3 &&
        (local_4 < local_3 || !local_7)
      ) {
        const local =
          local.liveMaxLatencyDuration !== undefined
            ? local.liveMaxLatencyDuration
            : local.liveMaxLatencyDurationCount * arg.targetduration;
        if (
          ((!local_7 && local_2.readyState < 4) || local_4 < local_6 - local) &&
          (this._hasEnoughToStart || (this.nextLoadPosition = local_3),
          local_2.readyState)
        ) {
          this.warn(
            `Playback: ${local_4} is located too far from the end of live sliding playlist: ${local_6}, reset currentTime to : ${local_3}`,
          );
          if (this.config.liveSyncMode === "buffered") {
            let local;
            const local_2 = clazz_dc3b02ac.bufferInfo(local_2, local_3, 0);
            if ((local = local_2.buffered) == null || !local.length) {
              return void (local_2.currentTime = local_3);
            }
            if (local_2.start <= local_4) {
              return void (local_2.currentTime = local_3);
            }
            const { nextStart: local_3 } = clazz_dc3b02ac.bufferedInfo(
              local_2.buffered,
              local_4,
              0,
            );
            if (local_3) {
              local_2.currentTime = local_3;
            }
          } else {
            local_2.currentTime = local_3;
          }
        }
      }
    }
    _handleFragmentLoadProgress(arg) {
      let local;
      const local_2 = arg.frag;
      const { part: local_3, payload: local_4 } = arg;
      const { levels: local_5 } = this;
      if (!local_5) {
        return void this.warn(
          `Levels were reset while fragment load was in progress. Fragment ${local_2.sn} of level ${local_2.level} will not be buffered`,
        );
      }
      const local_6 = local_5[local_2.level];
      if (!local_6) {
        return void this.warn(`Level ${local_2.level} not found on progress`);
      }
      const local_7 = local_6.details;
      if (!local_7) {
        this.warn(
          `Dropping fragment ${local_2.sn} of level ${local_2.level} after level details were reset`,
        );
        return void this.fragmentTracker.removeFragment(local_2);
      }
      const local_8 = local_6.videoCodec;
      const local_9 = local_7.PTSKnown || !local_7.live;
      const local_10 =
        (local = local_2.initSegment) == null ? undefined : local.data;
      const local_11 = this._getAudioCodec(local_6);
      const local_12 = (this.transmuxer =
        this.transmuxer ||
        new clazz_1a485b2d(
          this.hls,
          local_979dabf5.MAIN,
          this._handleTransmuxComplete.bind(this),
          this._handleTransmuxerFlush.bind(this),
        ));
      const local_13 = local_3 ? local_3.index : -1;
      const local_14 = -1 !== local_13;
      const { decryptRange: local_15, byteRange: local_16 } = fn_b8b28fe1(
        local_2,
        local_3,
        this.iframesOnly,
      );
      const local_17 = new clazz_08ddb702(
        local_2.level,
        local_2.sn,
        local_2.stats.chunkCount,
        local_16 ? local_16.end - local_16.start : local_4.byteLength,
        local_13,
        local_14,
        local_2.duration,
        this.iframesOnly,
        local_15,
      );
      const local_18 = this.initPTS[local_2.cc];
      local_12.push(
        local_4,
        local_10,
        local_11,
        local_8,
        local_2,
        local_3,
        local_7.totalduration,
        local_9,
        local_17,
        local_18,
      );
    }
    onAudioTrackSwitching(arg, arg_2) {
      const local = this.hls;
      const local_2 = this.altAudio !== local_f06debfc_8;
      if (fn_294ea532(arg_2.url, local)) {
        this.altAudio = local_f06debfc_9;
      } else {
        if (this.mediaBuffer !== this.media) {
          this.log(
            "Switching on main audio, use media.buffered to schedule main fragment loading",
          );
          this.mediaBuffer = this.media;
          const local = this.fragCurrent;
          if (local) {
            this.log(
              "Switching to main audio track, cancel main fragment load",
            );
            local.abortRequests();
            this.fragmentTracker.removeFragment(local);
          }
          this.resetTransmuxer();
          this.resetLoadingState();
        } else {
          if (this.audioOnly) {
            this.resetTransmuxer();
          }
        }
        if (local_2) {
          this.altAudio = local_f06debfc_8;
          this.fragmentTracker.removeAllFragments();
          local.once(local_c4934a06.BUFFER_FLUSHED, () => {
            if (this.hls) {
              this.hls.trigger(local_c4934a06.AUDIO_TRACK_SWITCHED, arg_2);
            }
          });
          return void local.trigger(local_c4934a06.BUFFER_FLUSHING, {
            startOffset: 0,
            endOffset: Number.POSITIVE_INFINITY,
            type: null,
          });
        }
        local.trigger(local_c4934a06.AUDIO_TRACK_SWITCHED, arg_2);
      }
    }
    onAudioTrackSwitched(arg, arg_2) {
      const local = fn_294ea532(arg_2.url, this.hls);
      if (local) {
        const local = this.videoBuffer;
        if (local && this.mediaBuffer !== local) {
          this.log(
            "Switching on alternate audio, use video.buffered to schedule main fragment loading",
          );
          this.mediaBuffer = local;
        }
      }
      this.altAudio = local ? local_f06debfc_10 : local_f06debfc_8;
      this.tick();
    }
    onBufferCreated(arg, arg_2) {
      const local = arg_2.tracks;
      let local_2;
      let local_3;
      let local_4 = false;
      for (const local in local) {
        const local = local[local];
        if (local.id === "main") {
          local_3 = local;
          local_2 = local;
          if (local === "video") {
            const local = local[local];
            if (local) {
              this.videoBuffer = local.buffer;
            }
          }
        } else {
          local_4 = true;
        }
      }
      if (local_4 && local_2) {
        this.log(
          `Alternate track found, use ${local_3}.buffered to schedule main fragment loading`,
        );
        this.mediaBuffer = local_2.buffer;
      } else {
        this.mediaBuffer = this.media;
      }
    }
    onFragBuffered(arg, arg_2) {
      const { frag: local, part: local_2 } = arg_2;
      const local_3 = local.type === local_979dabf5.MAIN;
      if (local_3) {
        if (this.fragContextChanged(local)) {
          this.warn(
            `Fragment ${local.sn}${local_2 ? ` p: ${local_2.index}` : ""} of level ${local.level} finished buffering, but was aborted. state: ${this.state}`,
          );
          return void (
            this.state === local_8170f891.PARSED &&
            (this.state = local_8170f891.IDLE)
          );
        }
        let local = false;
        if (fn_359b9722(local)) {
          local = !!local.gap && !local.tagList.some((arg) => arg[0] === "GAP");
        }
        this.fragBufferedComplete(local, local_2);
        if (local) {
          let local;
          local.stats.retry++;
          const local_2 =
            (local = this.levels) == null ? undefined : local[local.level];
          local_2 && local_2.fragmentError++;
        }
      }
      const local_4 = this.media;
      local_4 &&
        (!this._hasEnoughToStart &&
          clazz_dc3b02ac.getBuffered(local_4).length &&
          ((this._hasEnoughToStart = true), this.seekToStartPos()),
        local_3 && this.tick());
    }
    get hasEnoughToStart() {
      return this._hasEnoughToStart;
    }
    onError(arg, arg_2) {
      let local;
      if (arg_2.fatal) {
        this.state = local_8170f891.ERROR;
      } else {
        switch (arg_2.details) {
          case local_61de2a22.FRAG_GAP:
          case local_61de2a22.FRAG_PARSING_ERROR:
          case local_61de2a22.FRAG_DECRYPT_ERROR:
          case local_61de2a22.FRAG_LOAD_ERROR:
          case local_61de2a22.FRAG_LOAD_TIMEOUT:
          case local_61de2a22.KEY_LOAD_ERROR:
          case local_61de2a22.KEY_LOAD_TIMEOUT:
            this.onFragmentOrKeyLoadError(local_979dabf5.MAIN, arg_2);
            break;
          case local_61de2a22.LEVEL_LOAD_ERROR:
          case local_61de2a22.LEVEL_LOAD_TIMEOUT:
          case local_61de2a22.LEVEL_PARSING_ERROR:
            if (!(
              arg_2.levelRetry ||
              this.state !== local_8170f891.WAITING_LEVEL ||
              ((local = arg_2.context) == null ? undefined : local.type) !==
                local_b4eba26e.LEVEL
            )) {
              this.state = local_8170f891.IDLE;
            }
            break;
          case local_61de2a22.BUFFER_APPEND_NO_PROGRESS:
            if (arg_2.parent !== "main") {
              return;
            }
            if (
              arg_2.frag &&
              (arg_2.appendsWithoutProgress || 0) >=
                this.config.appendErrorMaxRetry
            ) {
              this.warn(
                `Marking fragment ${arg_2.frag.sn} of level ${arg_2.frag.level} as a gap after ${arg_2.appendsWithoutProgress} appends without buffered range growth, to prevent loop loading`,
              );
              this.fragmentTracker.addAsGap(arg_2.frag);
            }
            break;
          case local_61de2a22.BUFFER_ADD_CODEC_ERROR:
          case local_61de2a22.BUFFER_APPEND_ERROR:
            if (arg_2.parent !== "main") {
              return;
            }
            if (this.reduceLengthAndFlushBuffer(arg_2)) {
              this.resetLoadingState();
            }
            break;
          case local_61de2a22.BUFFER_FULL_ERROR:
            if (arg_2.parent !== "main") {
              return;
            }
            if (this.reduceLengthAndFlushBuffer(arg_2)) {
              if (
                !this.config.interstitialsController &&
                this.config.assetPlayerId
              ) {
                this._hasEnoughToStart = true;
              } else {
                this.flushMainBuffer(0, Number.POSITIVE_INFINITY);
              }
            }
            break;
          case local_61de2a22.INTERNAL_EXCEPTION:
            this.recoverWorkerError(arg_2);
        }
      }
    }
    onFragLoadEmergencyAborted() {
      this.state = local_8170f891.IDLE;
      if (!this._hasEnoughToStart) {
        this.startFragRequested = false;
        this.nextLoadPosition = this.lastCurrentTime;
      }
      this.tickImmediate();
    }
    onBufferFlushed(arg, { type: arg_2 }) {
      if (arg_2 !== local_7ff43735.AUDIO || !this.altAudio) {
        const local =
          (arg_2 === local_7ff43735.VIDEO
            ? this.videoBuffer
            : this.mediaBuffer) || this.media;
        if (local) {
          this.afterBufferFlushed(local, arg_2);
          this.tick();
        }
      }
    }
    onLevelsUpdated(arg, arg_2) {
      if (this.level > -1 && this.fragCurrent) {
        this.level = this.fragCurrent.level;
        if (-1 === this.level) {
          this.resetWhenMissingContext(this.fragCurrent);
        }
      }
      this.levels = arg_2.levels;
    }
    swapAudioCodec() {
      this.audioCodecSwap = !this.audioCodecSwap;
    }
    seekToStartPos() {
      const { media: local } = this;
      if (!local) {
        return;
      }
      const local_2 = local.currentTime;
      let local_3 = this.startPosition;
      if (local_3 >= 0 && local_2 < local_3) {
        if (local.seeking) {
          return void this.log(
            `could not seek to ${local_3}, already seeking at ${local_2}`,
          );
        }
        const local = this.timelineOffset;
        if (local && local_3) {
          local_3 += local;
        }
        const local_2 = this.getLevelDetails();
        const local_3 = clazz_dc3b02ac.getBuffered(local);
        const local_4 = local_3.length ? local_3.start(0) : 0;
        const local_5 = local_4 - local_3;
        const local_6 = Math.max(
          this.config.maxBufferHole,
          this.config.maxFragLookUpTolerance,
        );
        if (
          this.config.startOnSegmentBoundary ||
          (local_5 > 0 &&
            (local_5 < local_6 ||
              (this.loadingParts &&
                local_5 <
                  2 *
                    ((local_2 == null ? undefined : local_2.partTarget) || 0))))
        ) {
          this.log(
            `adjusting start position by ${local_5} to match buffer start`,
          );
          local_3 += local_5;
          this.startPosition = local_3;
        }
        if (local_2 < local_3) {
          this.log(
            `seek to target start position ${local_3} from current time ${local_2} buffer start ${local_4}`,
          );
          local.currentTime = local_3;
        }
      }
    }
    _getAudioCodec(arg) {
      let local = this.config.defaultAudioCodec || arg.audioCodec;
      if (this.audioCodecSwap && local) {
        this.log("Swapping audio codec");
        local = -1 !== local.indexOf("mp4a.40.5") ? "mp4a.40.2" : "mp4a.40.5";
      }
      return local;
    }
    _loadBitrateTestFrag(arg, arg_2) {
      arg.bitrateTest = true;
      this._doFragLoad(arg, arg_2)
        .then((arg) => {
          const { hls: local } = this;
          const local_2 = arg == null ? undefined : arg.frag;
          if (!local_2 || this.fragContextChanged(local_2)) {
            return;
          }
          arg_2.fragmentError = 0;
          this.state = local_8170f891.IDLE;
          this.startFragRequested = false;
          this.bitrateTest = false;
          const local_3 = local_2.stats;
          local_3.parsing.start =
            local_3.parsing.end =
            local_3.buffering.start =
            local_3.buffering.end =
              self.performance.now();
          local.trigger(local_c4934a06.FRAG_LOADED, arg);
          local_2.bitrateTest = false;
        })
        .catch((arg) => {
          if (
            this.state !== local_8170f891.STOPPED &&
            this.state !== local_8170f891.ERROR
          ) {
            this.warn(arg);
            this.resetFragmentLoading(arg);
          }
        });
    }
    _handleTransmuxComplete(arg) {
      const local = this.playlistType;
      const { hls: local_2 } = this;
      const { remuxResult: local_3, chunkMeta: local_4 } = arg;
      const local_5 = this.getCurrentContext(local_4);
      if (!local_5) {
        return void this.resetWhenMissingContext(local_4);
      }
      const { frag: local_6, part: local_7, level: local_8 } = local_5;
      const {
        video: local_9,
        text: local_10,
        id3: local_11,
        initSegment: local_12,
      } = local_3;
      const { details: local_13 } = local_8;
      const local_14 = this.altAudio ? undefined : local_3.audio;
      if (this.fragContextChanged(local_6)) {
        this.fragmentTracker.removeFragment(local_6);
      } else {
        this.state = local_8170f891.PARSING;
        if (local_12) {
          const local = local_12.tracks;
          if (local) {
            const local = local_6.initSegment || local_6;
            if (this.unhandledEncryptionError(local_12, local_6)) {
              return;
            }
            this._bufferInitSegment(local_8, local, local, local_4);
            local_2.trigger(local_c4934a06.FRAG_PARSING_INIT_SEGMENT, {
              frag: local,
              id: local,
              tracks: local,
            });
          }
          const local_2 = local_12.initPTS;
          const local_3 = local_12.timescale;
          const local_4 = this.initPTS[local_6.cc];
          if (
            local_2369c5e7(local_2) &&
            (!local_4 ||
              local_4.baseTime !== local_2 ||
              local_4.timescale !== local_3)
          ) {
            const local = local_12.trackId;
            this.initPTS[local_6.cc] = {
              baseTime: local_2,
              timescale: local_3,
              trackId: local,
            };
            const local_2 = this.initPTS.slice(0);
            local_2.trigger(local_c4934a06.INIT_PTS_FOUND, {
              timestampOffsets: local_2,
              frag: local_6,
              id: local,
              initPTS: local_2,
              timescale: local_3,
              trackId: local,
            });
          }
        }
        if (local_9 && local_13) {
          if (local_14 && local_9.type === "audiovideo") {
            this.logMuxedErr(local_6);
          }
          const local = local_13.fragments[local_6.sn - 1 - local_13.startSN];
          const local_2 = local_6.sn === local_13.startSN;
          const local_3 = !local || local_6.cc > local.cc;
          if (local_3.independent !== false) {
            const {
              startPTS: local,
              endPTS: local_2,
              startDTS: local_3,
              endDTS: local_4,
            } = local_9;
            if (local_7) {
              local_7.elementaryStreams[local_9.type] = {
                startPTS: local,
                endPTS: local_2,
                startDTS: local_3,
                endDTS: local_4,
              };
            } else {
              if (
                local_9.firstKeyFrame &&
                local_9.independent &&
                local_4.id === 1 &&
                !local_3
              ) {
                this.couldBacktrack = true;
              }
              if (local_9.dropped && local_9.independent) {
                const local = this.getMainFwdBufferInfo();
                const local_2 =
                  (local ? local.end : this.getLoadPosition()) +
                  this.config.maxBufferHole;
                const local_3 = local_9.firstKeyFramePTS
                  ? local_9.firstKeyFramePTS
                  : local;
                if (
                  !local_2 &&
                  local_2 < local_3 - this.config.maxBufferHole &&
                  !local_3
                ) {
                  return void this.backtrack(local_6);
                }
                if (local_3) {
                  local_6.gap = true;
                }
                local_6.setElementaryStreamInfo(
                  local_9.type,
                  local_6.start,
                  local_2,
                  local_6.start,
                  local_4,
                  true,
                );
              } else {
                if (
                  local_2 &&
                  local - (local_13.appliedTimelineOffset || 0) > 2
                ) {
                  local_6.gap = true;
                }
              }
            }
            local_6.setElementaryStreamInfo(
              local_9.type,
              local,
              local_2,
              local_3,
              local_4,
            );
            if (this.backtrackFragment) {
              this.backtrackFragment = local_6;
            }
            this.bufferFragmentData(
              local_9,
              local_6,
              local_7,
              local_4,
              local_2 || local_3,
            );
          } else {
            if (!local_2 && !local_3) {
              return void this.backtrack(local_6);
            }
            local_6.gap = true;
          }
        }
        if (local_14) {
          const {
            startPTS: local,
            endPTS: local_2,
            startDTS: local_3,
            endDTS: local_4,
          } = local_14;
          if (local_7) {
            local_7.elementaryStreams[local_7ff43735.AUDIO] = {
              startPTS: local,
              endPTS: local_2,
              startDTS: local_3,
              endDTS: local_4,
            };
          }
          local_6.setElementaryStreamInfo(
            local_7ff43735.AUDIO,
            local,
            local_2,
            local_3,
            local_4,
          );
          this.bufferFragmentData(local_14, local_6, local_7, local_4);
        }
        if (local_13 && local_11 != null && local_11.samples.length) {
          const local = {
            id: local,
            frag: local_6,
            details: local_13,
            samples: local_11.samples,
          };
          local_2.trigger(local_c4934a06.FRAG_PARSING_METADATA, local);
        }
        if (local_13 && local_10) {
          const local = {
            id: local,
            frag: local_6,
            details: local_13,
            samples: local_10.samples,
          };
          local_2.trigger(local_c4934a06.FRAG_PARSING_USERDATA, local);
        }
      }
    }
    logMuxedErr(arg) {
      this.warn(
        `${fn_359b9722(arg) ? "Media" : "Init"} segment with muxed audiovideo where only video expected: ${arg.url}`,
      );
    }
    _bufferInitSegment(arg, arg_2, arg_3, arg_4) {
      if (this.state !== local_8170f891.PARSING) {
        return;
      }
      this.audioOnly = !!arg_2.audio && !arg_2.video;
      this.altAudio &&
        !this.audioOnly &&
        (delete arg_2.audio, arg_2.audiovideo && this.logMuxedErr(arg_3));
      const { audio: local, video: local_2, audiovideo: local_3 } = arg_2;
      if (local) {
        const local = arg.audioCodec;
        let local_2 = fn_21327be7(local.codec, local);
        if (local_2 === "mp4a") {
          local_2 = "mp4a.40.5";
        }
        if (this.audioCodecSwitch) {
          if (local_2) {
            local_2 =
              -1 !== local_2.indexOf("mp4a.40.5") ? "mp4a.40.2" : "mp4a.40.5";
          }
          const local = local.metadata;
          if (
            local &&
            "channelCount" in local &&
            (local.channelCount || 1) !== 1 &&
            !(function () {
              if (local_657db3b7_11 === undefined) {
                const local = local_95a4cb72.match(/Firefox\/(\d+)/i);
                local_657db3b7_11 = local ? parseInt(local[1]) : 0;
              }
              return local_657db3b7_11;
            })()
          ) {
            local_2 = "mp4a.40.5";
          }
        }
        if (
          local_2 &&
          -1 !== local_2.indexOf("mp4a.40.5") &&
          /Android/.test(local_95a4cb72) &&
          local.container !== "audio/mpeg"
        ) {
          local_2 = "mp4a.40.2";
          this.log(`Android: force audio codec to ${local_2}`);
        }
        if (local && local !== local_2) {
          this.log(`Swapping manifest audio codec "${local}" for "${local_2}"`);
        }
        local.levelCodec = local_2;
        local.id = local_979dabf5.MAIN;
        this.log(
          `Init audio buffer, container:${local.container}, codecs[selected/level/parsed]=[${local_2 || ""}/${local || ""}/${local.codec}]`,
        );
        delete arg_2.audiovideo;
      }
      if (local_2) {
        local_2.levelCodec = arg.videoCodec;
        local_2.id = local_979dabf5.MAIN;
        const local = local_2.codec;
        if ((local == null ? undefined : local.length) === 4) {
          switch (local) {
            case "hvc1":
            case "hev1":
              local_2.codec = "hvc1.1.6.L120.90";
              break;
            case "av01":
              local_2.codec = "av01.0.04M.08";
              break;
            case "avc1":
              local_2.codec = "avc1.42e01e";
          }
        }
        this.log(
          `Init video buffer, container:${local_2.container}, codecs[level/parsed]=[${arg.videoCodec || ""}/${local}]${local_2.codec !== local ? ` parsed-corrected=${local_2.codec}` : ""}${local_2.supplemental ? ` supplemental=${local_2.supplemental}` : ""}`,
        );
        delete arg_2.audiovideo;
      }
      if (local_3) {
        if (this.iframesOnly) {
          this.logMuxedErr(arg_3);
        }
        this.log(
          `Init audiovideo buffer, container:${local_3.container}, codecs[level/parsed]=[${arg.codecs}/${local_3.codec}]`,
        );
        delete arg_2.video;
        delete arg_2.audio;
      }
      const local_4 = Object.keys(arg_2);
      if (local_4.length) {
        this.hls.trigger(local_c4934a06.BUFFER_CODECS, arg_2);
        if (!this.hls) {
          return;
        }
        local_4.forEach((arg) => {
          const local = arg_2[arg].initSegment;
          if (local != null && local.byteLength) {
            this.hls.trigger(local_c4934a06.BUFFER_APPENDING, {
              type: arg,
              data: local,
              frag: arg_3,
              part: null,
              chunkMeta: arg_4,
              parent: arg_3.type,
            });
          }
        });
      }
      this.tickImmediate();
    }
    getMainFwdBufferInfo() {
      const local = this.getBufferOutput();
      return this.getFwdBufferInfo(local, local_979dabf5.MAIN);
    }
    get maxBufferLength() {
      const { levels: local, level: local_2 } = this;
      const local_3 = local == null ? undefined : local[local_2];
      if (local_3) {
        return this.getMaxBufferLength(local_3.maxBitrate);
      }
      return this.config.maxBufferLength;
    }
    backtrack(arg) {
      this.couldBacktrack = true;
      this.backtrackFragment = arg;
      this.resetTransmuxer();
      this.flushBufferGap(arg);
      this.fragmentTracker.removeFragment(arg);
      this.fragPrevious = null;
      this.nextLoadPosition = arg.start;
      this.state = local_8170f891.IDLE;
    }
    get nextLevel() {
      const local = this.nextBufferedFrag;
      if (local) {
        return local.level;
      }
      return -1;
    }
    get currentFrag() {
      let local;
      if (this.fragPlaying) {
        return this.fragPlaying;
      }
      const local_2 =
        ((local = this.media) == null ? undefined : local.currentTime) ||
        this.lastCurrentTime;
      if (local_2369c5e7(local_2)) {
        return this.getAppendedFrag(local_2);
      }
      return null;
    }
    get currentProgramDateTime() {
      let local;
      const local_2 =
        ((local = this.media) == null ? undefined : local.currentTime) ||
        this.lastCurrentTime;
      if (local_2369c5e7(local_2)) {
        const local = this.getLevelDetails();
        const local_2 =
          this.currentFrag ||
          (local ? fn_42482687(null, local.fragments, local_2) : null);
        if (local_2) {
          const local = local_2.programDateTime;
          if (local !== null) {
            const local = local + 1000 * (local_2 - local_2.start);
            return new Date(local);
          }
        }
      }
      return null;
    }
    get currentLevel() {
      const local = this.currentFrag;
      if (local) {
        return local.level;
      }
      return -1;
    }
    get nextBufferedFrag() {
      const local = this.currentFrag;
      if (local) {
        return this.followingBufferedFrag(local);
      }
      return null;
    }
    get forceStartLoad() {
      return this._forceStartLoad;
    }
  },
  abrController: clazz_6ad37ba1,
  bufferController: clazz_b0005d59,
  capLevelController: clazz_ccfc43e8,
  errorController: clazz_be9ada35,
  fpsController: clazz_0a824cfe,
  id3TrackController: class {
    constructor(arg) {
      this.hls = undefined;
      this.id3Track = null;
      this.media = null;
      this.dateRangeCuesAppended = {};
      this.removeCues = true;
      this.assetCue = undefined;
      this.onEventCueEnter = () => {
        if (this.hls) {
          this.hls.trigger(local_c4934a06.EVENT_CUE_ENTER, {});
        }
      };
      this.hls = arg;
      this._registerListeners();
    }
    destroy() {
      this._unregisterListeners();
      this.id3Track = null;
      this.media = null;
      this.dateRangeCuesAppended = {};
      this.hls = null;
      this.onEventCueEnter = null;
    }
    _registerListeners() {
      const { hls: local } = this;
      if (local) {
        local.on(local_c4934a06.MEDIA_ATTACHING, this.onMediaAttaching, this);
        local.on(local_c4934a06.MEDIA_ATTACHED, this.onMediaAttached, this);
        local.on(local_c4934a06.MEDIA_DETACHING, this.onMediaDetaching, this);
        local.on(local_c4934a06.MANIFEST_LOADING, this.onManifestLoading, this);
        local.on(
          local_c4934a06.FRAG_PARSING_METADATA,
          this.onFragParsingMetadata,
          this,
        );
        local.on(local_c4934a06.BUFFER_FLUSHING, this.onBufferFlushing, this);
        local.on(local_c4934a06.LEVEL_UPDATED, this.onLevelUpdated, this);
        local.on(
          local_c4934a06.LEVEL_PTS_UPDATED,
          this.onLevelPtsUpdated,
          this,
        );
      }
    }
    _unregisterListeners() {
      const { hls: local } = this;
      if (local) {
        local.off(local_c4934a06.MEDIA_ATTACHING, this.onMediaAttaching, this);
        local.off(local_c4934a06.MEDIA_ATTACHED, this.onMediaAttached, this);
        local.off(local_c4934a06.MEDIA_DETACHING, this.onMediaDetaching, this);
        local.off(
          local_c4934a06.MANIFEST_LOADING,
          this.onManifestLoading,
          this,
        );
        local.off(
          local_c4934a06.FRAG_PARSING_METADATA,
          this.onFragParsingMetadata,
          this,
        );
        local.off(local_c4934a06.BUFFER_FLUSHING, this.onBufferFlushing, this);
        local.off(local_c4934a06.LEVEL_UPDATED, this.onLevelUpdated, this);
        local.off(
          local_c4934a06.LEVEL_PTS_UPDATED,
          this.onLevelPtsUpdated,
          this,
        );
      }
    }
    onMediaAttaching(arg, arg_2) {
      this.media = arg_2.media;
    }
    onMediaAttached() {
      let local;
      const local_2 =
        (local = this.hls) == null ? undefined : local.latestLevelDetails;
      if (local_2) {
        this.updateDateRangeCues(local_2);
      }
    }
    onMediaDetaching(arg, arg_2) {
      this.media = null;
      if (!arg_2.transferMedia) {
        if (this.id3Track) {
          this.id3Track.remove();
          this.id3Track = null;
        }
        this.dateRangeCuesAppended = {};
      }
    }
    onManifestLoading() {
      this.dateRangeCuesAppended = {};
    }
    createTrack(arg) {
      return (function (arg, arg_2, arg_3, arg_4 = "", arg_5 = "disabled") {
        const local = arg.ownerDocument.createElement("track");
        local.kind = arg_2;
        local.label = arg_3;
        if (arg_4) {
          local.srclang = arg_4;
        }
        local.src = "data:,WEBVTT";
        local.track.mode = arg_5;
        arg.appendChild(local);
        return local;
      })(arg, "metadata", "id3", "", "hidden");
    }
    onFragParsingMetadata(arg, arg_2) {
      if (!this.media || !this.hls) {
        return;
      }
      const { enableEmsgMetadataCues: local, enableID3MetadataCues: local_2 } =
        this.hls.config;
      if (!local && !local_2) {
        return;
      }
      const { samples: local_3 } = arg_2;
      if (!this.id3Track) {
        this.id3Track = this.createTrack(this.media);
      }
      const local_4 = fn_e9cf1b03();
      if (local_4) {
        for (let local = 0; local < local_3.length; local++) {
          const local = local_3[local].type;
          if ((local === local_d7116d14.emsg && !local) || !local_2) {
            continue;
          }
          const local_2 = fn_7d939cf1(local_3[local].data);
          const local_3 = local_3[local].pts;
          let local_4 = local_3 + local_3[local].duration;
          if (local_4 > local_285a861a) {
            local_4 = local_285a861a;
          }
          if (local_4 - local_3 <= 0) {
            local_4 = local_3 + 0.25;
          }
          for (let local = 0; local < local_2.length; local++) {
            const local = local_2[local];
            if (!fn_659addb8(local)) {
              this.updateId3CueEnds(local_3, local);
              const local = fn_8a138e62(
                local_4,
                local_3,
                local_4,
                local,
                local,
              );
              if (local) {
                this.id3Track.track.addCue(local);
              }
            }
          }
        }
      }
    }
    updateId3CueEnds(arg, arg_2) {
      let local;
      const local_2 =
        (local = this.id3Track) == null ? undefined : local.track.cues;
      if (local_2) {
        for (let local = local_2.length; local--;) {
          const local = local_2[local];
          if (
            local.type === arg_2 &&
            local.startTime < arg &&
            local.endTime === local_285a861a
          ) {
            local.endTime = arg;
          }
        }
      }
    }
    onBufferFlushing(
      arg,
      { startOffset: arg_2, endOffset: arg_3, type: arg_4 },
    ) {
      const { id3Track: local, hls: local_2 } = this;
      if (!local_2) {
        return;
      }
      const {
        config: {
          enableEmsgMetadataCues: local_3,
          enableID3MetadataCues: local_4,
        },
      } = local_2;
      if (local && (local_3 || local_4)) {
        let local;
        local =
          arg_4 === "audio"
            ? (arg) => arg.type === local_d7116d14.audioId3 && local_4
            : arg_4 === "video"
              ? (arg) => arg.type === local_d7116d14.emsg && local_3
              : (arg) =>
                  (arg.type === local_d7116d14.audioId3 && local_4) ||
                  (arg.type === local_d7116d14.emsg && local_3);
        fn_a44e6156(local.track, arg_2, arg_3, local);
      }
    }
    onLevelUpdated(arg, { details: arg_2 }) {
      this.updateDateRangeCues(arg_2, true);
    }
    onLevelPtsUpdated(arg, arg_2) {
      if (Math.abs(arg_2.drift) > 0.01) {
        this.updateDateRangeCues(arg_2.details);
      }
    }
    updateDateRangeCues(arg, arg_2) {
      if (!this.hls || !this.media) {
        return;
      }
      const {
        assetPlayerId: local,
        timelineOffset: local_2,
        enableDateRangeMetadataCues: local_3,
        interstitialsController: local_4,
      } = this.hls.config;
      if (!local_3) {
        return;
      }
      const local_5 = fn_e9cf1b03();
      if (!arg.hasProgramDateTime) {
        return;
      }
      const { id3Track: local_6 } = this;
      const { dateRanges: local_7 } = arg;
      const local_8 = Object.keys(local_7);
      let local_9 = this.dateRangeCuesAppended;
      let local_10;
      if (local_6 && arg_2) {
        if ((local_10 = local_6.track.cues) != null && local_10.length) {
          const local = Object.keys(local_9).filter(
            (arg) => -1 === local_8.indexOf(arg),
          );
          for (let local = local.length; local--;) {
            let local;
            const local_2 = local[local];
            const local_3 =
              (local = local_9[local_2]) == null ? undefined : local.cues;
            delete local_9[local_2];
            if (local_3) {
              Object.keys(local_3).forEach((arg) => {
                const local = local_3[arg];
                if (local) {
                  local.removeEventListener("enter", this.onEventCueEnter);
                  try {
                    local_6.track.removeCue(local);
                  } catch (error) {}
                }
              });
            }
          }
        } else {
          local_9 = this.dateRangeCuesAppended = {};
        }
      }
      const local_11 = arg.fragments[arg.fragments.length - 1];
      if (
        local_8.length !== 0 &&
        local_2369c5e7(local_11 == null ? undefined : local_11.programDateTime)
      ) {
        if (!this.id3Track) {
          this.id3Track = this.createTrack(this.media);
        }
        for (let local = 0; local < local_8.length; local++) {
          const local = local_8[local];
          const local_2 = local_7[local];
          const local_3 = local_2.startTime;
          const local_4 = local_9[local];
          const local_5 = (local_4 == null ? undefined : local_4.cues) || {};
          let local_6 =
            (local_4 == null ? undefined : local_4.durationKnown) || false;
          let local_7 = local_285a861a;
          const { duration: local_8, endDate: local_9 } = local_2;
          if (local_9 && local_8 !== null) {
            local_7 = local_3 + local_8;
            local_6 = true;
          } else if (local_2.endOnNext && !local_6) {
            const local = local_8.reduce((arg, arg_2) => {
              if (arg_2 !== local_2.id) {
                const local = local_7[arg_2];
                if (
                  local.class === local_2.class &&
                  local.startDate > local_2.startDate &&
                  (!arg || local_2.startDate < arg.startDate)
                ) {
                  return local;
                }
              }
              return arg;
            }, null);
            if (local) {
              local_7 = local.startTime;
              local_6 = true;
            }
          }
          const local_10 = Object.keys(local_2.attr);
          for (let local = 0; local < local_10.length; local++) {
            const local = local_10[local];
            if (
              (local_12 = local) === "ID" ||
              local_12 === "CLASS" ||
              local_12 === "CUE" ||
              local_12 === "START-DATE" ||
              local_12 === "DURATION" ||
              local_12 === "END-DATE" ||
              local_12 === "END-ON-NEXT"
            ) {
              continue;
            }
            const local_2 = local_5[local];
            if (local_2) {
              if (!local_6 || (local_4 != null && local_4.durationKnown)) {
                if (Math.abs(local_2.startTime - local_3) > 0.01) {
                  local_2.startTime = local_3;
                  local_2.endTime = local_7;
                }
              } else {
                local_2.endTime = local_7;
              }
            } else if (local_5) {
              let local = local_2.attr[local];
              if (fn_543b9278(local)) {
                local = fn_5ac1fec2(local);
              }
              const local_2 = fn_8a138e62(
                local_5,
                local_3,
                local_7,
                {
                  key: local,
                  data: local,
                },
                local_d7116d14.dateRange,
              );
              if (local_2) {
                local_2.id = local;
                this.id3Track.track.addCue(local_2);
                local_5[local] = local_2;
              }
            }
          }
          local_9[local] = {
            cues: local_5,
            dateRange: local_2,
            durationKnown: local_6,
          };
        }
        var local_12;
      }
    }
  },
  gapController: class extends clazz_db073cbc {
    constructor(arg, arg_2) {
      super("gap-controller", arg.logger);
      this.hls = undefined;
      this.fragmentTracker = undefined;
      this.media = null;
      this.mediaSource = undefined;
      this.nudgeRetry = 0;
      this.skipRetry = 0;
      this.stallReported = false;
      this.stalled = null;
      this.moved = false;
      this.seeking = false;
      this.buffered = {};
      this.lastCurrentTime = undefined;
      this.ended = 0;
      this.waiting = 0;
      this.onMediaPlaying = () => {
        this.ended = 0;
        this.waiting = 0;
      };
      this.onMediaWaiting = () => {
        var local;
        if (!((local = this.media) != null && local.seeking)) {
          this.waiting = self.performance.now();
          this.tick();
        }
      };
      this.onMediaEnded = () => {
        var local;
        if (this.hls) {
          this.ended =
            ((local = this.media) == null ? undefined : local.currentTime) || 1;
          this.hls.trigger(local_c4934a06.MEDIA_ENDED, {
            stalled: false,
          });
        }
      };
      this.hls = arg;
      this.fragmentTracker = arg_2;
      this.lastCurrentTime = this.getCurrentTime();
      this.registerListeners();
    }
    registerListeners() {
      const { hls: local } = this;
      if (local) {
        local.on(local_c4934a06.MEDIA_ATTACHED, this.onMediaAttached, this);
        local.on(local_c4934a06.MEDIA_DETACHING, this.onMediaDetaching, this);
        local.on(local_c4934a06.BUFFER_APPENDED, this.onBufferAppended, this);
      }
    }
    unregisterListeners() {
      const { hls: local } = this;
      if (local) {
        local.off(local_c4934a06.MEDIA_ATTACHED, this.onMediaAttached, this);
        local.off(local_c4934a06.MEDIA_DETACHING, this.onMediaDetaching, this);
        local.off(local_c4934a06.BUFFER_APPENDED, this.onBufferAppended, this);
      }
    }
    destroy() {
      super.destroy();
      this.unregisterListeners();
      this.media = null;
      this.hls = null;
      this.fragmentTracker = null;
      this.mediaSource = undefined;
    }
    onMediaAttached(arg, arg_2) {
      this.setInterval(100);
      this.mediaSource = arg_2.mediaSource;
      const local = (this.media = arg_2.media);
      fn_6812a857(local, "playing", this.onMediaPlaying);
      fn_6812a857(local, "waiting", this.onMediaWaiting);
      fn_6812a857(local, "ended", this.onMediaEnded);
    }
    onMediaDetaching(arg, arg_2) {
      this.clearInterval();
      const { media: local } = this;
      if (local) {
        fn_658a9be7(local, "playing", this.onMediaPlaying);
        fn_658a9be7(local, "waiting", this.onMediaWaiting);
        fn_658a9be7(local, "ended", this.onMediaEnded);
        this.media = null;
      }
      this.mediaSource = undefined;
    }
    onBufferAppended(arg, arg_2) {
      this.buffered = arg_2.timeRanges;
    }
    get hasBuffered() {
      return Object.keys(this.buffered).length > 0;
    }
    getCurrentTime() {
      let local;
      const local_2 =
        ((local = this.hls) == null
          ? undefined
          : local.config.timelineOffset) || 0;
      if (this.media) {
        return Math.max(this.media.currentTime, local_2);
      }
      return local_2;
    }
    tick() {
      let local;
      if (
        (local = this.media) == null ||
        !local.readyState ||
        !this.hasBuffered
      ) {
        return;
      }
      const local_2 = this.getCurrentTime();
      if (!(this.media.currentTime < local_2)) {
        this.poll(local_2, this.lastCurrentTime);
        this.lastCurrentTime = local_2;
      }
    }
    poll(arg, arg_2) {
      let local;
      let local_2;
      const local_3 = (local = this.hls) == null ? undefined : local.config;
      if (!local_3) {
        return;
      }
      const local_4 = this.media;
      if (!local_4) {
        return;
      }
      const { seeking: local_5 } = local_4;
      const local_6 = this.seeking && !local_5;
      const local_7 = !this.seeking && local_5;
      const local_8 =
        (local_4.paused && !local_5) ||
        local_4.ended ||
        local_4.playbackRate === 0;
      this.seeking = local_5;
      if (arg !== arg_2) {
        if (arg_2) {
          this.ended = 0;
        }
        this.moved = true;
        if (!local_5) {
          this.skipRetry = this.nudgeRetry = 0;
          if (local_3.nudgeOnVideoHole && !local_8 && arg > arg_2) {
            this.nudgeOnVideoHole(arg, arg_2);
          }
        }
        return void (this.waiting === 0 && this.stallResolved(arg));
      }
      if (local_7 || local_6) {
        return void (local_6 && this.stallResolved(arg));
      }
      if (local_8) {
        this.skipRetry = 0;
        this.nudgeRetry = 0;
        this.stallResolved(arg);
        return void (
          !this.ended &&
          local_4.ended &&
          this.hls &&
          ((this.ended = arg || 1),
          this.hls.trigger(local_c4934a06.MEDIA_ENDED, {
            stalled: false,
          }))
        );
      }
      if (!clazz_dc3b02ac.getBuffered(local_4).length) {
        return void (this.skipRetry = this.nudgeRetry = 0);
      }
      const local_9 = clazz_dc3b02ac.bufferInfo(local_4, arg, 0);
      const local_10 = this.fragmentTracker;
      if (local_10 && this.hls) {
        fn_6c616b89(local_9, arg, local_10, this.hls);
      }
      const local_11 = local_9.nextStart || 0;
      if (local_5 && local_10 && this.hls) {
        const local = fn_23b7bf6e(this.hls.inFlightFragments, arg);
        const local_2 = local_9.len > 2;
        const local_3 =
          !local_11 ||
          local ||
          (local_11 - arg > 2 && !local_10.getPartialFragment(arg));
        if (local_2 || local_3) {
          return;
        }
        this.moved = false;
      }
      const local_12 =
        (local_2 = this.hls) == null ? undefined : local_2.latestLevelDetails;
      if (!this.moved && this.stalled !== null && local_10) {
        if (!(local_9.len > 0) && !local_11) {
          return;
        }
        const local = Math.max(local_11, local_9.start || 0) - arg;
        const local_2 = !(local_12 == null || !local_12.live)
          ? 2 * local_12.targetduration
          : 2;
        const local_3 = fn_425fe238(arg, local_10);
        if (local > 0 && (local <= local_2 || local_3)) {
          return void (local_4.paused || this._trySkipBufferHole(local_3));
        }
      }
      const local_13 = local_3.detectStallWithCurrentTimeMs;
      const local_14 = self.performance.now();
      const local_15 = this.waiting;
      let local_16 = this.stalled;
      if (local_16 === null) {
        if (!(local_15 > 0 && local_14 - local_15 < local_13)) {
          return void (this.stalled = local_14);
        }
        local_16 = local_15;
        this.stalled = local_15;
      }
      const local_17 = local_14 - local_16;
      if (
        !local_5 &&
        (local_17 >= local_13 || (local_15 && this.moved)) &&
        this.hls
      ) {
        let local;
        if (
          ((local = this.mediaSource) == null
            ? undefined
            : local.readyState) === "ended" &&
          (local_12 == null || !local_12.live) &&
          Math.abs(
            arg - ((local_12 == null ? undefined : local_12.edge) || 0),
          ) < 1
        ) {
          if (this.ended) {
            return;
          }
          this.ended = arg || 1;
          return void this.hls.trigger(local_c4934a06.MEDIA_ENDED, {
            stalled: true,
          });
        }
        this._reportStall(local_9);
        if (!this.media || !this.hls) {
          return;
        }
        if (local_4.currentTime !== arg) {
          const local = arg;
          arg = local_4.currentTime;
          this.moved = true;
          return void this.log(`currentTime changed ${local} > ${arg}`);
        }
      }
      const local_18 = clazz_dc3b02ac.bufferInfo(
        local_4,
        arg,
        local_3.maxBufferHole,
      );
      this._tryFixBufferStall(local_18, local_17, arg);
    }
    stallResolved(arg) {
      const local = this.stalled;
      if (local && this.hls && ((this.stalled = null), this.stallReported)) {
        const local = self.performance.now() - local;
        this.log(
          `playback not stuck anymore @${arg}, after ${Math.round(local)}ms`,
        );
        this.stallReported = false;
        this.waiting = 0;
        this.hls.trigger(local_c4934a06.STALL_RESOLVED, {});
      }
    }
    nudgeOnVideoHole(arg, arg_2) {
      let local;
      const local_2 = this.buffered.video;
      if (
        this.hls &&
        this.media &&
        this.fragmentTracker &&
        (local = this.buffered.audio) != null &&
        local.length &&
        local_2 &&
        local_2.length > 1 &&
        arg > local_2.end(0)
      ) {
        const local = clazz_dc3b02ac.bufferedInfo(
          clazz_dc3b02ac.timeRangesToArray(this.buffered.audio),
          arg,
          0,
        );
        if (local.len > 1 && arg_2 >= local.start) {
          const local = clazz_dc3b02ac.timeRangesToArray(local_2);
          const local_2 = clazz_dc3b02ac.bufferedInfo(
            local,
            arg_2,
            0,
          ).bufferedIndex;
          if (local_2 > -1 && local_2 < local.length - 1) {
            const local = clazz_dc3b02ac.bufferedInfo(
              local,
              arg,
              0,
            ).bufferedIndex;
            const local_2 = local[local_2].end;
            const local_3 = local[local_2 + 1].start;
            if (
              (-1 === local || local > local_2) &&
              local_3 - local_2 < 1 &&
              arg - local_2 < 2
            ) {
              const local = new Error(
                `nudging playhead to flush pipeline after video hole. currentTime: ${arg} hole: ${local_2} -> ${local_3} buffered index: ${local}`,
              );
              this.warn(local.message);
              this.media.currentTime += 0.000001;
              let local_2 = fn_425fe238(arg, this.fragmentTracker);
              if (local_2 && "fragment" in local_2) {
                local_2 = local_2.fragment;
              } else if (!local_2) {
                local_2 = undefined;
              }
              const local_3 = clazz_dc3b02ac.bufferInfo(this.media, arg, 0);
              this.hls.trigger(local_c4934a06.ERROR, {
                type: local_60b2d885.MEDIA_ERROR,
                details: local_61de2a22.BUFFER_SEEK_OVER_HOLE,
                fatal: false,
                error: local,
                reason: local.message,
                frag: local_2,
                buffer: local_3.len,
                bufferInfo: local_3,
              });
            }
          }
        }
      }
    }
    _tryFixBufferStall(arg, arg_2, arg_3) {
      let local;
      let local_2;
      const { fragmentTracker: local_3, media: local_4 } = this;
      const local_5 = (local = this.hls) == null ? undefined : local.config;
      if (!local_4 || !local_3 || !local_5) {
        return;
      }
      const local_6 =
        (local_2 = this.hls) == null ? undefined : local_2.latestLevelDetails;
      const local_7 = fn_425fe238(arg_3, local_3);
      if (
        local_7 ||
        (local_6 != null && local_6.live && arg_3 < local_6.fragmentStart)
      ) {
        if (this._trySkipBufferHole(local_7) || !this.media) {
          return;
        }
      }
      const local_8 = arg.buffered;
      const local_9 = this.adjacentTraversal(arg, arg_3);
      if (
        ((local_8 && local_8.length > 1 && arg.len > local_5.maxBufferHole) ||
          (arg.nextStart &&
            (arg.nextStart - arg_3 < local_5.maxBufferHole || local_9))) &&
        (arg_2 > 1000 * local_5.highBufferWatchdogPeriod || this.waiting)
      ) {
        this.warn("Trying to nudge playhead over buffer-hole");
        this._tryNudgeBuffer(arg);
      }
    }
    adjacentTraversal(arg, arg_2) {
      const local = this.fragmentTracker;
      const local_2 = arg.nextStart;
      if (local && local_2) {
        const local = local.getFragAtPos(arg_2, local_979dabf5.MAIN);
        const local_2 = local.getFragAtPos(local_2, local_979dabf5.MAIN);
        if (local && local_2) {
          return local_2.sn - local.sn < 2;
        }
      }
      return false;
    }
    _reportStall(arg) {
      const {
        hls: local,
        media: local_2,
        stallReported: local_3,
        stalled: local_4,
      } = this;
      if (!local_3 && local_4 !== null && local_2 && local) {
        this.stallReported = true;
        const local = new Error(
          `Playback stalling at @${local_2.currentTime} due to low buffer (${local_85bd9a02(arg)})`,
        );
        this.warn(local.message);
        local.trigger(local_c4934a06.ERROR, {
          type: local_60b2d885.MEDIA_ERROR,
          details: local_61de2a22.BUFFER_STALLED_ERROR,
          fatal: false,
          error: local,
          buffer: arg.len,
          bufferInfo: arg,
          stalled: {
            start: local_4,
          },
        });
      }
    }
    _trySkipBufferHole(arg) {
      const { fragmentTracker: local, media: local_2, hls: local_3 } = this;
      const local_4 = local_3 == null ? undefined : local_3.config;
      if (!local_2 || !local || !local_4) {
        return 0;
      }
      const local_5 = local_2.currentTime;
      const local_6 = clazz_dc3b02ac.bufferInfo(local_2, local_5, 0);
      fn_6c616b89(local_6, local_5, local, local_3);
      const local_7 =
        local_5 < local_6.start ? local_6.start : local_6.nextStart;
      if (local_7) {
        const local = local_6.len <= local_4.maxBufferHole;
        const local_2 =
          local_6.len > 0 && local_6.len < 1 && local_2.readyState < 3;
        const local_3 = local_7 - local_5;
        if (local_3 > 0 && (local || local_2)) {
          if (local_3 > local_4.maxBufferHole) {
            let local = false;
            if (local_5 === 0) {
              const local = local.getAppendedFrag(0, local_979dabf5.MAIN);
              if (local && local_7 < local.end) {
                local = true;
              }
            }
            if (!local && arg) {
              let local;
              if ((local = local_3.loadLevelObj) == null || !local.details) {
                return 0;
              }
              if (fn_23b7bf6e(local_3.inFlightFragments, local_7)) {
                return 0;
              }
              let local_2 = false;
              let local_3 = arg.end;
              while (local_3 < local_7) {
                const local = fn_425fe238(local_3, local);
                const local_2 = local ? local.duration : 0;
                if (!(local_2 > 0)) {
                  local_2 = true;
                  break;
                }
                local_3 += local_2;
              }
              if (local_2) {
                return 0;
              }
            }
          }
          const { nudgeMaxRetry: local, skipBufferHolePadding: local_2 } =
            local_4;
          const local_3 = ++this.skipRetry > local;
          const local_4 = Math.max(local_7, local_5) + local_2;
          if (!local_3) {
            this.warn(
              `skipping hole, adjusting currentTime from ${local_5} to ${local_4}`,
            );
            this.moved = true;
            local_2.currentTime = local_4;
          }
          if (arg == null || !arg.gap || local_3) {
            const local = new Error(
              local_3
                ? `Playhead still not moving after seeking over buffer hole from ${local_5} to ${local_4} after ${local_4.nudgeMaxRetry} attempts.`
                : `fragment loaded with buffer holes, seeking from ${local_5} to ${local_4}`,
            );
            const local_2 = {
              type: local_60b2d885.MEDIA_ERROR,
              details: local_61de2a22.BUFFER_SEEK_OVER_HOLE,
              fatal: local_3,
              error: local,
              reason: local.message,
              buffer: local_6.len,
              bufferInfo: local_6,
            };
            arg &&
              ("fragment" in arg ? (local_2.part = arg) : (local_2.frag = arg));
            local_3.trigger(local_c4934a06.ERROR, local_2);
          }
          return local_4;
        }
      }
      return 0;
    }
    _tryNudgeBuffer(arg) {
      const { hls: local, media: local_2, nudgeRetry: local_3 } = this;
      const local_4 = local == null ? undefined : local.config;
      if (!local_2 || !local_4) {
        return 0;
      }
      const local_5 = local_2.currentTime;
      this.nudgeRetry++;
      if (local_3 < local_4.nudgeMaxRetry) {
        const local = local_5 + (local_3 + 1) * local_4.nudgeOffset;
        const local_2 = new Error(
          `Nudging 'currentTime' from ${local_5} to ${local}`,
        );
        this.warn(local_2.message);
        local_2.currentTime = local;
        local.trigger(local_c4934a06.ERROR, {
          type: local_60b2d885.MEDIA_ERROR,
          details: local_61de2a22.BUFFER_NUDGE_ON_STALL,
          error: local_2,
          fatal: false,
          buffer: arg.len,
          bufferInfo: arg,
        });
      } else {
        const local = new Error(
          `Playhead still not moving while enough data buffered @${local_5} after ${local_4.nudgeMaxRetry} nudges`,
        );
        this.error(local.message);
        local.trigger(local_c4934a06.ERROR, {
          type: local_60b2d885.MEDIA_ERROR,
          details: local_61de2a22.BUFFER_STALLED_ERROR,
          error: local,
          fatal: true,
          buffer: arg.len,
          bufferInfo: arg,
        });
      }
    }
  },
  latencyController: class {
    constructor(arg) {
      this.hls = undefined;
      this.config = undefined;
      this.media = null;
      this.currentTime = 0;
      this.stallCount = 0;
      this._latency = null;
      this._targetLatencyUpdated = false;
      this.onTimeupdate = () => {
        const { media: local } = this;
        const local_2 = this.levelDetails;
        if (!local || !local_2) {
          return;
        }
        this.currentTime = local.currentTime;
        const local_3 = this.computeLatency();
        if (local_3 === null) {
          return;
        }
        this._latency = local_3;
        const { lowLatencyMode: local_4, maxLiveSyncPlaybackRate: local_5 } =
          this.config;
        if (!local_4 || local_5 === 1 || !local_2.live) {
          return;
        }
        const local_6 = this.targetLatency;
        if (local_6 === null) {
          return;
        }
        const local_7 = local_3 - local_6;
        if (
          local_7 <
            Math.min(this.maxLatency, local_6 + local_2.targetduration) &&
          local_7 > 0.05 &&
          this.forwardBufferLength > 1
        ) {
          const local = Math.min(2, Math.max(1, local_5));
          const local_2 =
            Math.round(
              (2 / (1 + Math.exp(-0.75 * local_7 - this.edgeStalled))) * 20,
            ) / 20;
          const local_3 = Math.min(local, Math.max(1, local_2));
          this.changeMediaPlaybackRate(local, local_3);
        } else {
          if (local.playbackRate !== 1 && local.playbackRate !== 0) {
            this.changeMediaPlaybackRate(local, 1);
          }
        }
      };
      this.hls = arg;
      this.config = arg.config;
      this.registerListeners();
    }
    get levelDetails() {
      let local;
      return (
        ((local = this.hls) == null ? undefined : local.latestLevelDetails) ||
        null
      );
    }
    get latency() {
      return this._latency || 0;
    }
    get maxLatency() {
      const { config: local } = this;
      if (local.liveMaxLatencyDuration !== undefined) {
        return local.liveMaxLatencyDuration;
      }
      const local_2 = this.levelDetails;
      if (local_2) {
        return local.liveMaxLatencyDurationCount * local_2.targetduration;
      }
      return 0;
    }
    get targetLatency() {
      const local = this.levelDetails;
      if (local === null || this.hls === null) {
        return null;
      }
      const {
        holdBack: local_2,
        partHoldBack: local_3,
        targetduration: local_4,
      } = local;
      const {
        liveSyncDuration: local_5,
        liveSyncDurationCount: local_6,
        lowLatencyMode: local_7,
      } = this.config;
      const local_8 = this.hls.userConfig;
      let local_9 = (local_7 && local_3) || local_2;
      if (
        this._targetLatencyUpdated ||
        local_8.liveSyncDuration ||
        local_8.liveSyncDurationCount ||
        local_9 === 0
      ) {
        local_9 = local_5 !== undefined ? local_5 : local_6 * local_4;
      }
      const local_10 = local_4;
      return (
        local_9 +
        Math.min(
          this.stallCount * this.config.liveSyncOnStallIncrease,
          local_10,
        )
      );
    }
    set targetLatency(arg) {
      this.stallCount = 0;
      this.config.liveSyncDuration = arg;
      this._targetLatencyUpdated = true;
    }
    get liveSyncPosition() {
      const local = this.estimateLiveEdge();
      const local_2 = this.targetLatency;
      if (local === null || local_2 === null) {
        return null;
      }
      const local_3 = this.levelDetails;
      if (local_3 === null) {
        return null;
      }
      const local_4 = local_3.edge;
      const local_5 = local - local_2 - this.edgeStalled;
      const local_6 = local_4 - local_3.totalduration;
      const local_7 =
        local_4 -
        ((this.config.lowLatencyMode && local_3.partTarget) ||
          local_3.targetduration);
      return Math.min(Math.max(local_6, local_5), local_7);
    }
    get drift() {
      const local = this.levelDetails;
      if (local === null) {
        return 1;
      }
      return local.drift;
    }
    get edgeStalled() {
      const local = this.levelDetails;
      if (local === null) {
        return 0;
      }
      const local_2 =
        3 *
        ((this.config.lowLatencyMode && local.partTarget) ||
          local.targetduration);
      return Math.max(local.age - local_2, 0);
    }
    get forwardBufferLength() {
      const { media: local } = this;
      const local_2 = this.levelDetails;
      if (!local || !local_2) {
        return 0;
      }
      const local_3 = local.buffered.length;
      return (
        (local_3 ? local.buffered.end(local_3 - 1) : local_2.edge) -
        this.currentTime
      );
    }
    destroy() {
      this.unregisterListeners();
      this.onMediaDetaching();
      this.hls = null;
    }
    registerListeners() {
      const { hls: local } = this;
      if (local) {
        local.on(local_c4934a06.MEDIA_ATTACHED, this.onMediaAttached, this);
        local.on(local_c4934a06.MEDIA_DETACHING, this.onMediaDetaching, this);
        local.on(local_c4934a06.MANIFEST_LOADING, this.onManifestLoading, this);
        local.on(local_c4934a06.LEVEL_UPDATED, this.onLevelUpdated, this);
        local.on(local_c4934a06.ERROR, this.onError, this);
      }
    }
    unregisterListeners() {
      const { hls: local } = this;
      if (local) {
        local.off(local_c4934a06.MEDIA_ATTACHED, this.onMediaAttached, this);
        local.off(local_c4934a06.MEDIA_DETACHING, this.onMediaDetaching, this);
        local.off(
          local_c4934a06.MANIFEST_LOADING,
          this.onManifestLoading,
          this,
        );
        local.off(local_c4934a06.LEVEL_UPDATED, this.onLevelUpdated, this);
        local.off(local_c4934a06.ERROR, this.onError, this);
      }
    }
    onMediaAttached(arg, arg_2) {
      this.media = arg_2.media;
      this.media.addEventListener("timeupdate", this.onTimeupdate);
    }
    onMediaDetaching() {
      if (this.media) {
        this.media.removeEventListener("timeupdate", this.onTimeupdate);
        this.media = null;
      }
    }
    onManifestLoading() {
      this._latency = null;
      this.stallCount = 0;
    }
    onLevelUpdated(arg, { details: arg_2 }) {
      if (arg_2.advanced) {
        this.onTimeupdate();
      }
      if (!arg_2.live && this.media) {
        this.media.removeEventListener("timeupdate", this.onTimeupdate);
      }
    }
    onError(arg, arg_2) {
      let local;
      arg_2.details === local_61de2a22.BUFFER_STALLED_ERROR &&
        (this.stallCount++,
        this.hls &&
          (local = this.levelDetails) != null &&
          local.live &&
          this.hls.logger.warn(
            "[latency-controller]: Stall detected, adjusting target latency",
          ));
    }
    changeMediaPlaybackRate(arg, arg_2) {
      let local;
      let local_2;
      if (arg.playbackRate !== arg_2) {
        if (!((local = this.hls) == null)) {
          local.logger.debug(
            `[latency-controller]: latency=${this.latency.toFixed(3)}, targetLatency=${(local_2 = this.targetLatency) == null ? undefined : local_2.toFixed(3)}, forwardBufferLength=${this.forwardBufferLength.toFixed(3)}: adjusting playback rate from ${arg.playbackRate} to ${arg_2}`,
          );
        }
        arg.playbackRate = arg_2;
      }
    }
    estimateLiveEdge() {
      const local = this.levelDetails;
      if (local === null) {
        return null;
      }
      return local.edge + local.age;
    }
    computeLatency() {
      const local = this.estimateLiveEdge();
      if (local === null) {
        return null;
      }
      return local - this.currentTime;
    }
  },
  cueHandler: AudioTrackController,
  enableWebVTT: false,
  enableIMSC1: false,
  enableCEA708Captions: false,
  captionsTextTrack1Label: "English",
  captionsTextTrack1LanguageCode: "en",
  captionsTextTrack2Label: "Spanish",
  captionsTextTrack2LanguageCode: "es",
  captionsTextTrack3Label: "Unknown CC",
  captionsTextTrack3LanguageCode: "",
  captionsTextTrack4Label: "Unknown CC",
  captionsTextTrack4LanguageCode: "",
  renderTextTracksNatively: true,
  subtitleStreamController: undefined,
  subtitleTrackController: undefined,
  timelineController: undefined,
  audioStreamController: undefined,
  audioTrackController: undefined,
  emeController: undefined,
  cmcdController: undefined,
  contentSteeringController: clazz_17d63b56,
  iframeController: undefined,
  interstitialsController: undefined,
};
function fn_216ff629(arg, arg_2, arg_3) {
  if (
    (arg_2.liveSyncDurationCount || arg_2.liveMaxLatencyDurationCount) &&
    (arg_2.liveSyncDuration || arg_2.liveMaxLatencyDuration)
  ) {
    throw new Error(
      "Illegal hls.js config: don't mix up liveSyncDurationCount/liveMaxLatencyDurationCount and liveSyncDuration/liveMaxLatencyDuration",
    );
  }
  if (
    arg_2.liveMaxLatencyDurationCount !== undefined &&
    (arg_2.liveSyncDurationCount === undefined ||
      arg_2.liveMaxLatencyDurationCount <= arg_2.liveSyncDurationCount)
  ) {
    throw new Error(
      'Illegal hls.js config: "liveMaxLatencyDurationCount" must be greater than "liveSyncDurationCount"',
    );
  }
  if (
    arg_2.liveMaxLatencyDuration !== undefined &&
    (arg_2.liveSyncDuration === undefined ||
      arg_2.liveMaxLatencyDuration <= arg_2.liveSyncDuration)
  ) {
    throw new Error(
      'Illegal hls.js config: "liveMaxLatencyDuration" must be greater than "liveSyncDuration"',
    );
  }
  if (arg_2.liveMaxUnchangedPlaylistRefresh !== undefined) {
    const local = arg_2.liveMaxUnchangedPlaylistRefresh;
    local = local;
    local_2 = 2;
    local_3 = Infinity;
    const local_2 = Math.max(local_2, Math.min(local, local_3));
    if (local_2 !== local) {
      arg_3.warn(
        `hls.js config: "liveMaxUnchangedPlaylistRefresh" clamped from ${local} to ${local_2}.`,
      );
    }
    arg_2.liveMaxUnchangedPlaylistRefresh = local_2;
  }
  var local;
  var local_2;
  var local_3;
  const local_4 = fn_06a409f0(arg);
  const local_5 = ["TimeOut", "MaxRetry", "RetryDelay", "MaxRetryTimeout"];
  ["manifest", "level", "frag"].forEach((arg) => {
    const local = `${arg === "level" ? "playlist" : arg}LoadPolicy`;
    const local_2 = arg_2[local] === undefined;
    const local_3 = [];
    local_5.forEach((arg) => {
      const local = `${arg}Loading${arg}`;
      const local_2 = arg_2[local];
      if (local_2 !== undefined && local_2) {
        local_3.push(local);
        const local = local_4[local].default;
        arg_2[local] = {
          default: local,
        };
        switch (arg) {
          case "TimeOut":
            local.maxLoadTimeMs = local_2;
            local.maxTimeToFirstByteMs = local_2;
            break;
          case "MaxRetry":
            local.errorRetry.maxNumRetry = local_2;
            local.timeoutRetry.maxNumRetry = local_2;
            break;
          case "RetryDelay":
            local.errorRetry.retryDelayMs = local_2;
            local.timeoutRetry.retryDelayMs = local_2;
            break;
          case "MaxRetryTimeout":
            local.errorRetry.maxRetryDelayMs = local_2;
            local.timeoutRetry.maxRetryDelayMs = local_2;
        }
      }
    });
    if (local_3.length) {
      arg_3.warn(
        `hls.js config: "${local_3.join('", "')}" setting(s) are deprecated, use "${local}": ${local_85bd9a02(arg_2[local])}`,
      );
    }
  });
  return {
    ...local_4,
    ...arg_2,
  };
}
function fn_06a409f0(arg) {
  if (arg && typeof arg === "object") {
    if (Array.isArray(arg)) {
      return arg.map(fn_06a409f0);
    }
    return Object.keys(arg).reduce((arg, arg_2) => {
      arg[arg_2] = fn_06a409f0(arg[arg_2]);
      return arg;
    }, {});
  }
  return arg;
}
class clazz_c4315075 extends clazz_18fd5a78 {
  constructor(arg, arg_2) {
    super(arg, "level-controller");
    this._levels = [];
    this._firstLevel = -1;
    this._maxAutoLevel = -1;
    this._startLevel = undefined;
    this.currentLevel = null;
    this.currentLevelIndex = -1;
    this.manualLevelIndex = -1;
    this.steering = undefined;
    this.lastABRSwitchTime = -1;
    this._iframeVariants = [];
    this.onParsedComplete = undefined;
    this.steering = arg_2;
    this._registerListeners();
  }
  _registerListeners() {
    const { hls: local } = this;
    local.on(local_c4934a06.MANIFEST_LOADING, this.onManifestLoading, this);
    local.on(local_c4934a06.MANIFEST_LOADED, this.onManifestLoaded, this);
    local.on(local_c4934a06.LEVEL_LOADED, this.onLevelLoaded, this);
    local.on(local_c4934a06.LEVELS_UPDATED, this.onLevelsUpdated, this);
    local.on(local_c4934a06.FRAG_BUFFERED, this.onFragBuffered, this);
    local.on(local_c4934a06.ERROR, this.onError, this);
  }
  _unregisterListeners() {
    const { hls: local } = this;
    local.off(local_c4934a06.MANIFEST_LOADING, this.onManifestLoading, this);
    local.off(local_c4934a06.MANIFEST_LOADED, this.onManifestLoaded, this);
    local.off(local_c4934a06.LEVEL_LOADED, this.onLevelLoaded, this);
    local.off(local_c4934a06.LEVELS_UPDATED, this.onLevelsUpdated, this);
    local.off(local_c4934a06.FRAG_BUFFERED, this.onFragBuffered, this);
    local.off(local_c4934a06.ERROR, this.onError, this);
  }
  destroy() {
    this._unregisterListeners();
    this.steering = null;
    this.resetLevels();
    super.destroy();
  }
  stopLoad() {
    this._levels.forEach((arg) => {
      arg.loadError = 0;
      arg.fragmentError = 0;
    });
    super.stopLoad();
  }
  resetLevels() {
    this._startLevel = undefined;
    this.manualLevelIndex = -1;
    this.currentLevelIndex = -1;
    this.currentLevel = null;
    this._levels = [];
    this._maxAutoLevel = -1;
    this._iframeVariants = [];
  }
  onManifestLoading(arg, arg_2) {
    this.resetLevels();
  }
  onManifestLoaded(arg, arg_2) {
    const local = this.hls.config.preferManagedMediaSource;
    const local_2 = [];
    const local_3 = {};
    const local_4 = {};
    let local_5 = false;
    let local_6 = false;
    let local_7 = false;
    let local_8 = false;
    arg_2.levels.forEach((arg) => {
      const local = arg.attrs;
      const local_2 = fn_6b0c05e2(arg, local);
      const {
        audioCodec: local_3,
        videoCodec: local_4,
        imageCodec: local_5,
        width: local_6,
        height: local_7,
      } = arg;
      if (!local_2) {
        return void this.log(
          `Some or all CODECS not supported "${local.CODECS}"`,
        );
      }
      if (!local_5) {
        local_5 = !(!local_6 || !local_7);
      }
      if (!local_6) {
        local_6 = !!local_4;
      }
      if (!local_7) {
        local_7 = !!local_3;
      }
      if (!local_8) {
        local_8 = !!local_5;
      }
      const {
        CODECS: local_8,
        "FRAME-RATE": local_9,
        "HDCP-LEVEL": local_10,
        "PATHWAY-ID": local_11,
        RESOLUTION: local_12,
        "VIDEO-RANGE": local_13,
      } = local;
      const local_14 = `${`${local_11 || "."}-`}${arg.bitrate}-${local_12}-${local_9}-${local_8}-${local_13}-${local_10}`;
      if (local_3[local_14]) {
        if (local_3[local_14].uri === arg.url || arg.attrs["PATHWAY-ID"]) {
          if (!arg.iframes) {
            local_3[local_14].addGroupId("audio", local.AUDIO);
            local_3[local_14].addGroupId("text", local.SUBTITLES);
          }
        } else {
          const local = (local_4[local_14] += 1);
          arg.attrs["PATHWAY-ID"] = new Array(local + 1).join(".");
          const local_2 = this.createLevel(arg);
          local_3[local_14] = local_2;
          local_2.push(local_2);
        }
      } else {
        const local = this.createLevel(arg);
        local_3[local_14] = local;
        local_4[local_14] = 1;
        local_2.push(local);
      }
    });
    this.filterAndSortMediaOptions(
      local_2,
      arg_2,
      local_5,
      local_6,
      local_7,
      local_8,
    );
  }
  createLevel(arg) {
    const local = new clazz_2a346305(arg);
    const local_2 = arg.supplemental;
    if (
      local_2 != null &&
      local_2.videoCodec &&
      !fn_fd146a7b(local_2.videoCodec, this.hls.config.preferManagedMediaSource)
    ) {
      const local = new Error(
        `SUPPLEMENTAL-CODECS not supported "${local_2.videoCodec}"`,
      );
      this.log(local.message);
      local.supportedResult = local_924673d6.getUnsupportedResult(local, []);
    }
    return local;
  }
  filterAndSortMediaOptions(arg, arg_2, arg_3, arg_4, arg_5, arg_6) {
    let local;
    let local_2 = [];
    let local_3 = [];
    let local_4 = arg;
    const local_5 =
      ((local = arg_2.stats) == null ? undefined : local.parsing) || {};
    const local_6 = this.hls.config.preferManagedMediaSource;
    if ((arg_3 || arg_4) && arg_5) {
      local_4 = local_4.filter(
        ({
          videoCodec: arg,
          videoRange: arg_2,
          width: arg_3,
          height: arg_4,
        }) => {
          return (
            (!!arg || !(!arg_3 || !arg_4)) &&
            !!(local = arg_2) &&
            local_9cf186bf.indexOf(local) > -1
          );
          var local;
        },
      );
    }
    if (arg_4 && arg_6) {
      local_4 = local_4.filter((arg) => !arg.imageCodec);
    }
    if (local_4.length === 0) {
      Promise.resolve().then(() => {
        if (this.hls) {
          let local = "no level with compatible codecs found in manifest";
          let local_2 = local;
          if (arg_2.levels.length) {
            local_2 = `one or more CODECS in variant not supported: ${local_85bd9a02(arg_2.levels.map((arg) => arg.attrs.CODECS).filter((arg, arg_2, arg_3) => arg_3.indexOf(arg) === arg_2))}`;
            this.warn(local_2);
            local += ` (${local_2})`;
          }
          const local_3 = new Error(local);
          this.hls.trigger(local_c4934a06.ERROR, {
            type: local_60b2d885.MEDIA_ERROR,
            details: local_61de2a22.MANIFEST_INCOMPATIBLE_CODECS_ERROR,
            fatal: true,
            url: arg_2.url,
            error: local_3,
            reason: local_2,
          });
        }
      });
      return void (local_5.end = performance.now());
    }
    if (arg_2.audioTracks) {
      local_2 = arg_2.audioTracks.filter(
        (arg) => !arg.audioCodec || fn_1858692f(arg.audioCodec, local_6),
      );
      fn_ff788ba5(local_2);
    }
    if (arg_2.subtitles) {
      local_3 = arg_2.subtitles;
      fn_ff788ba5(local_3);
    }
    const local_7 = local_4.slice(0);
    local_4.sort((arg, arg_2) => {
      if (arg.attrs["HDCP-LEVEL"] !== arg_2.attrs["HDCP-LEVEL"]) {
        if (
          (arg.attrs["HDCP-LEVEL"] || "") > (arg_2.attrs["HDCP-LEVEL"] || "")
        ) {
          return 1;
        }
        return -1;
      }
      if (arg_3 && arg.height !== arg_2.height) {
        return arg.height - arg_2.height;
      }
      if (arg.frameRate !== arg_2.frameRate) {
        return arg.frameRate - arg_2.frameRate;
      }
      if (arg.videoRange !== arg_2.videoRange) {
        return (
          local_9cf186bf.indexOf(arg.videoRange) -
          local_9cf186bf.indexOf(arg_2.videoRange)
        );
      }
      if (arg.videoCodec !== arg_2.videoCodec) {
        const local = fn_cb79484b(arg.videoCodec);
        const local_2 = fn_cb79484b(arg_2.videoCodec);
        if (local !== local_2) {
          return local_2 - local;
        }
      }
      if (arg.uri === arg_2.uri && arg.codecSet !== arg_2.codecSet) {
        const local = fn_b801d13c(arg.codecSet);
        const local_2 = fn_b801d13c(arg_2.codecSet);
        if (local !== local_2) {
          return local_2 - local;
        }
      }
      if (arg.averageBitrate !== arg_2.averageBitrate) {
        return arg.averageBitrate - arg_2.averageBitrate;
      }
      return 0;
    });
    let local_8 = local_7[0];
    if (
      this.steering &&
      ((local_4 = this.steering.filterParsedLevels(local_4)),
      local_4.length !== local_7.length)
    ) {
      for (let local = 0; local < local_7.length; local++) {
        if (local_7[local].pathwayId === local_4[0].pathwayId) {
          local_8 = local_7[local];
          break;
        }
      }
    }
    this._levels = local_4;
    for (let local = 0; local < local_4.length; local++) {
      if (local_4[local] === local_8) {
        let local;
        this._firstLevel = local;
        const local_2 = local_8.bitrate;
        const local_3 = this.hls.bandwidthEstimate;
        this.log(
          `manifest loaded, ${local_4.length} level(s) found, first bitrate: ${local_2}`,
        );
        if (
          ((local = this.hls.userConfig) == null
            ? undefined
            : local.abrEwmaDefaultEstimate) === undefined
        ) {
          const local = Math.min(
            local_2,
            this.hls.config.abrEwmaDefaultEstimateMax,
          );
          if (local > local_3 && local_3 === this.hls.abrEwmaDefaultEstimate) {
            this.hls.bandwidthEstimate = local;
          }
        }
        break;
      }
    }
    const local_9 = arg_2.iframeVariants.filter((arg) =>
      fn_6b0c05e2(arg, local_6),
    );
    this._iframeVariants = local_9;
    const local_10 = arg_5 && !arg_4;
    const local_11 = this.hls.config;
    const local_12 = !(
      !local_11.audioStreamController || !local_11.audioTrackController
    );
    const local_13 = {
      levels: local_4,
      audioTracks: local_2,
      subtitleTracks: local_3,
      iframeVariants: local_9,
      sessionData: arg_2.sessionData,
      sessionKeys: arg_2.sessionKeys,
      firstLevel: this._firstLevel,
      stats: arg_2.stats,
      audio: arg_5,
      video: arg_4,
      altAudio: local_12 && !local_10 && local_2.some((arg) => !!arg.url),
    };
    local_5.end = performance.now();
    this.hls.trigger(local_c4934a06.MANIFEST_PARSED, local_13);
  }
  get iframeVariants() {
    if (this._iframeVariants.length === 0) {
      return null;
    }
    return this._iframeVariants;
  }
  get levels() {
    if (this._levels.length === 0) {
      return null;
    }
    return this._levels;
  }
  get loadLevelObj() {
    return this.currentLevel;
  }
  get level() {
    return this.currentLevelIndex;
  }
  set level(arg) {
    const local = this._levels;
    if (local.length === 0) {
      return;
    }
    if (arg < 0 || arg >= local.length) {
      const local = new Error("invalid level idx");
      const local_2 = arg < 0;
      this.hls.trigger(local_c4934a06.ERROR, {
        type: local_60b2d885.OTHER_ERROR,
        details: local_61de2a22.LEVEL_SWITCH_ERROR,
        level: arg,
        fatal: local_2,
        error: local,
        reason: local.message,
      });
      if (local_2) {
        return;
      }
      arg = Math.min(arg, local.length - 1);
    }
    const local_2 = this.currentLevelIndex;
    const local_3 = this.currentLevel;
    const local_4 = local_3 ? local_3.attrs["PATHWAY-ID"] : undefined;
    const local_5 = local[arg];
    const local_6 = local_5.attrs["PATHWAY-ID"];
    this.currentLevelIndex = arg;
    this.currentLevel = local_5;
    if (local_2 === arg && local_3 && local_4 === local_6) {
      return;
    }
    this.log(
      `Switching to level ${arg} (${local_5.height ? `${local_5.height}p ` : ""}${local_5.videoRange ? `${local_5.videoRange} ` : ""}${local_5.codecSet ? `${local_5.codecSet} ` : ""}@${local_5.bitrate})${local_6 ? ` with Pathway ${local_6}` : ""} from level ${local_2}${local_4 ? ` with Pathway ${local_4}` : ""}`,
    );
    const local_7 = {
      level: arg,
      attrs: local_5.attrs,
      details: local_5.details,
      bitrate: local_5.bitrate,
      averageBitrate: local_5.averageBitrate,
      maxBitrate: local_5.maxBitrate,
      realBitrate: local_5.realBitrate,
      width: local_5.width,
      height: local_5.height,
      codecSet: local_5.codecSet,
      audioCodec: local_5.audioCodec,
      videoCodec: local_5.videoCodec,
      audioGroups: local_5.audioGroups,
      subtitleGroups: local_5.subtitleGroups,
      loaded: local_5.loaded,
      loadError: local_5.loadError,
      fragmentError: local_5.fragmentError,
      name: local_5.name,
      id: local_5.id,
      uri: local_5.uri,
      url: local_5.url,
      urlId: 0,
      audioGroupIds: local_5.audioGroupIds,
      textGroupIds: local_5.textGroupIds,
    };
    this.hls.trigger(local_c4934a06.LEVEL_SWITCHING, local_7);
    const local_8 = local_5.details;
    if (!local_8 || local_8.live) {
      const local = this.switchParams(
        local_5.uri,
        local_3 == null ? undefined : local_3.details,
        local_8,
      );
      this.loadPlaylist(local);
    }
  }
  get manualLevel() {
    return this.manualLevelIndex;
  }
  set manualLevel(arg) {
    this.manualLevelIndex = arg;
    if (this._startLevel === undefined) {
      this._startLevel = arg;
    }
    if (-1 !== arg) {
      this.level = arg;
    }
  }
  get firstLevel() {
    return this._firstLevel;
  }
  set firstLevel(arg) {
    this._firstLevel = arg;
  }
  get startLevel() {
    if (this._startLevel === undefined) {
      const local = this.hls.config.startLevel;
      if (local !== undefined) {
        return local;
      }
      return this.hls.firstAutoLevel;
    }
    return this._startLevel;
  }
  set startLevel(arg) {
    this._startLevel = arg;
  }
  get pathways() {
    if (this.steering) {
      return this.steering.pathways();
    }
    return [];
  }
  get pathwayPriority() {
    if (this.steering) {
      return this.steering.pathwayPriority;
    }
    return null;
  }
  set pathwayPriority(arg) {
    if (this.steering) {
      const local = this.steering.pathways();
      const local_2 = arg.filter((arg) => -1 !== local.indexOf(arg));
      if (arg.length < 1) {
        return void this.warn(
          `pathwayPriority ${arg} should contain at least one pathway from list: ${local}`,
        );
      }
      this.steering.pathwayPriority = local_2;
    }
  }
  onError(arg, arg_2) {
    if (
      !arg_2.fatal &&
      arg_2.context &&
      arg_2.context.type === local_b4eba26e.LEVEL &&
      arg_2.context.level === this.level
    ) {
      this.checkRetry(arg_2);
    }
  }
  onFragBuffered(arg, { frag: arg_2 }) {
    if (arg_2.type === local_979dabf5.MAIN) {
      const local = arg_2.elementaryStreams;
      if (!Object.keys(local).some((arg) => !!local[arg])) {
        return;
      }
      const local_2 = this._levels[arg_2.level];
      if (local_2 != null && local_2.loadError) {
        this.log(
          `Resetting level error count of ${local_2.loadError} on frag buffered`,
        );
        local_2.loadError = 0;
      }
    }
  }
  onLevelLoaded(arg, arg_2) {
    let local;
    const { level: local_2, details: local_3 } = arg_2;
    const local_4 = arg_2.levelInfo;
    let local_5;
    if (!local_4) {
      this.warn(`Invalid level index ${local_2}`);
      return void (
        (local_5 = arg_2.deliveryDirectives) != null &&
        local_5.skip &&
        (local_3.deltaUpdateFailed = true)
      );
    }
    if (local_4 === this.currentLevel || arg_2.withoutMultiVariant) {
      if (local_4.fragmentError === 0) {
        local_4.loadError = 0;
      }
      let local = local_4.details;
      if (local === arg_2.details && local.advanced) {
        local = undefined;
      }
      this.playlistLoaded(local_2, arg_2, local);
    } else {
      if ((local = arg_2.deliveryDirectives) != null && local.skip) {
        local_3.deltaUpdateFailed = true;
      }
    }
  }
  loadPlaylist(arg) {
    super.loadPlaylist();
    if (this.shouldLoadPlaylist(this.currentLevel)) {
      this.scheduleLoading(this.currentLevel, arg);
    }
  }
  loadingPlaylist(arg, arg_2) {
    super.loadingPlaylist(arg, arg_2);
    const local = this.getUrlWithDirectives(arg.uri, arg_2);
    const local_2 = this.currentLevelIndex;
    const local_3 = arg.attrs["PATHWAY-ID"];
    const local_4 = arg.details;
    const local_5 = local_4 == null ? undefined : local_4.age;
    this.log(
      `Loading level index ${local_2}${(arg_2 == null ? undefined : arg_2.msn) !== undefined ? ` at sn ${arg_2.msn} part ${arg_2.part}` : ""}${local_3 ? ` Pathway ${local_3}` : ""}${local_5 && local_4.live ? ` age ${local_5.toFixed(1)}${(local_4.type && ` ${local_4.type}`) || ""}` : ""} ${local}`,
    );
    this.hls.trigger(local_c4934a06.LEVEL_LOADING, {
      url: local,
      level: local_2,
      levelInfo: arg,
      pathwayId: arg.attrs["PATHWAY-ID"],
      id: 0,
      deliveryDirectives: arg_2 || null,
    });
  }
  get nextLoadLevel() {
    if (-1 !== this.manualLevelIndex) {
      return this.manualLevelIndex;
    }
    return this.hls.nextAutoLevel;
  }
  set nextLoadLevel(arg) {
    const local = this.currentLevelIndex;
    if (-1 === this.manualLevelIndex && arg !== local && -1 !== arg) {
      const local = this.hls.config.abrSwitchInterval;
      if (local > 0) {
        const local = performance.now();
        const local_2 = local - this.lastABRSwitchTime;
        const local_3 = 1000 * local;
        if (this.lastABRSwitchTime > -1 && local_2 < local_3) {
          return void this.warn(
            `Preventing ABR level switch: ${local} -> ${arg} (${Math.round(local_2)}ms < ${local_3}ms / ${local}s)`,
          );
        }
        this.lastABRSwitchTime = local;
        this.log(
          `Allowing ABR level switch: ${local} -> ${arg} (${Math.round(local_2)}ms >= ${local_3}ms / ${local}s)`,
        );
      }
    }
    this.level = arg;
    if (-1 === this.manualLevelIndex) {
      this.hls.nextAutoLevel = arg;
    }
  }
  removeLevel(arg) {
    let local;
    if (this._levels.length === 1) {
      return;
    }
    const local_2 = this._levels.filter(
      (arg, arg_2) =>
        arg_2 !== arg ||
        (this.steering && this.steering.removeLevel(arg),
        arg === this.currentLevel &&
          ((this.currentLevel = null),
          (this.currentLevelIndex = -1),
          arg.details &&
            arg.details.fragments.forEach((arg) => (arg.level = -1))),
        false),
    );
    fn_83ec849a(local_2);
    this._levels = local_2;
    if (
      this.currentLevelIndex > -1 &&
      (local = this.currentLevel) != null &&
      local.details
    ) {
      this.currentLevelIndex = this.currentLevel.details.fragments[0].level;
    }
    if (this.manualLevelIndex > -1) {
      this.manualLevelIndex = this.currentLevelIndex;
    }
    const local_3 = local_2.length - 1;
    this._firstLevel = Math.min(this._firstLevel, local_3);
    if (this._startLevel) {
      this._startLevel = Math.min(this._startLevel, local_3);
    }
    this.hls.trigger(local_c4934a06.LEVELS_UPDATED, {
      levels: local_2,
    });
  }
  onLevelsUpdated(arg, { levels: arg_2 }) {
    this._levels = arg_2;
  }
  checkMaxAutoUpdated() {
    const {
      autoLevelCapping: local,
      maxAutoLevel: local_2,
      maxHdcpLevel: local_3,
    } = this.hls;
    if (this._maxAutoLevel !== local_2) {
      this._maxAutoLevel = local_2;
      this.hls.trigger(local_c4934a06.MAX_AUTO_LEVEL_UPDATED, {
        autoLevelCapping: local,
        levels: this.levels,
        maxAutoLevel: local_2,
        minAutoLevel: this.hls.minAutoLevel,
        maxHdcpLevel: local_3,
      });
    }
  }
}
function fn_1858692f(arg, arg_2) {
  return fn_1671aeeb(arg, "audio", arg_2);
}
function fn_fd146a7b(arg, arg_2) {
  return fn_1671aeeb(arg, "video", arg_2);
}
function fn_6b0c05e2(arg, arg_2) {
  let { audioCodec: local, videoCodec: local_2 } = arg;
  if (local) {
    arg.audioCodec = local = fn_c7734ab6(local, arg_2) || undefined;
  }
  if (local_2) {
    local_2 = arg.videoCodec = (function (arg) {
      const local = arg.split(",");
      for (let local = 0; local < local.length; local++) {
        const local = local[local].split(".");
        if (local.length > 2 && local[0] === "avc1") {
          local[local] =
            `avc1.${parseInt(local[1]).toString(16)}${`000${parseInt(local[2]).toString(16)}`.slice(-4)}`;
        }
      }
      return local.join(",");
    })(local_2);
  }
  const { unknownCodecs: local_3 } = arg;
  return !(
    (local_3 == null ? undefined : local_3.length) ||
    0 ||
    (local && !fn_1858692f(local, arg_2)) ||
    (local_2 && !fn_fd146a7b(local_2, arg_2))
  );
}
function fn_ff788ba5(arg) {
  const local = {};
  arg.forEach((arg) => {
    const local = arg.groupId || "";
    arg.id = local[local] = local[local] || 0;
    local[local]++;
  });
}
class clazz_63ac2a9d extends clazz_2681b65c {
  constructor(arg, arg_2) {
    super("key-loader", arg_2);
    this.config = undefined;
    this.keyLoaderInfo = {};
    this.emeController = null;
    this.config = arg;
  }
  abort(arg) {
    for (const local in this.keyLoaderInfo) {
      const local = this.keyLoaderInfo[local].loader;
      if (local) {
        let local;
        if (
          arg &&
          arg !==
            ((local = local.context) == null ? undefined : local.frag.type)
        ) {
          return;
        }
        local.abort();
      }
    }
  }
  destroy() {
    for (const local in this.keyLoaderInfo) {
      const local = this.keyLoaderInfo[local].loader;
      if (local) {
        local.destroy();
      }
    }
    this.emeController = null;
    this.keyLoaderInfo = {};
  }
  loadClear(arg, arg_2, arg_3) {
    if (this.emeController) {
      return this.emeController.loadClear(arg, arg_2, arg_3);
    }
    return null;
  }
  load(arg, arg_2) {
    if (
      !arg.decryptdata &&
      arg.encrypted &&
      this.emeController &&
      this.config.emeEnabled
    ) {
      return this.emeController
        .selectKeySystemFormat(arg)
        .then((arg) => this.loadInternal(arg, arg_2, arg));
    }
    return this.loadInternal(arg, arg_2);
  }
  loadInternal(arg, arg_2, arg_3) {
    const local = arg.decryptdata;
    if (!local) {
      const local = new Error(
        arg_3
          ? `Expected frag.decryptdata to be defined after setting format ${arg_3}`
          : `Missing decryption data on fragment in onKeyLoading (emeEnabled with controller: ${this.emeController && this.config.emeEnabled})`,
      );
      return Promise.reject(
        fn_11c6d13e(arg, local_61de2a22.KEY_LOAD_ERROR, local),
      );
    }
    const local_2 = arg;
    switch (local.method) {
      case "SAMPLE-AES":
      case "SAMPLE-AES-CENC":
      case "SAMPLE-AES-CTR":
        if (local.keyFormat === "identity") {
          return this.loadKeyHTTP(local_2);
        }
        if (arg_2) {
          return arg_2.then(() => this.loadKeyEME(local_2));
        }
        return this.loadKeyEME(local_2);
      case "AES-128":
      case "AES-256":
      case "AES-256-CTR":
        return this.loadKeyHTTP(local_2);
      default:
        return Promise.reject(
          fn_11c6d13e(
            arg,
            local_61de2a22.KEY_LOAD_ERROR,
            new Error(
              `Key supplied with unsupported METHOD: "${local.method}"`,
            ),
          ),
        );
    }
  }
  loadKeyEME(arg) {
    if (this.emeController && this.config.emeEnabled) {
      let local;
      if (
        !arg.decryptdata.keyId &&
        (local = arg.initSegment) != null &&
        local.data
      ) {
        const local = (function (arg) {
          const local = [];
          fn_f60c76fe(arg, (arg) => local.push(arg.subarray(8, 24)));
          return local;
        })(arg.initSegment.data);
        if (local.length) {
          let local = local[0];
          const local_2 = arg.decryptdata.uri;
          if (local.some((arg) => arg !== 0)) {
            this.log(
              `Using keyId found in init segment ${fn_cd6cc822(local)} keyUri: ${local_2}`,
            );
            clazz_74eb85ca.setKeyIdForUri(local_2, local);
          } else {
            const local = clazz_74eb85ca.addKeyIdForUri(local_2);
            this.log(
              `Patching empty keyId with ${fn_cd6cc822(local)} keyUri: ${local_2}`,
            );
            local = local;
          }
          arg.decryptdata.keyId = local;
        }
      }
      return this.emeController.loadKey(arg).then(() => ({
        frag: arg,
        keyInfo: {
          decryptdata: arg.decryptdata,
        },
      }));
    }
    return Promise.reject(
      fn_11c6d13e(
        arg,
        local_61de2a22.KEY_LOAD_ERROR,
        new Error(
          `emeEnabled with controller: ${this.emeController && this.config.emeEnabled})`,
        ),
      ),
    );
  }
  loadKeyHTTP(arg) {
    const local = arg.decryptdata;
    const local_2 = local.uri;
    if (!local_2) {
      return Promise.reject(
        fn_11c6d13e(
          arg,
          local_61de2a22.KEY_LOAD_ERROR,
          new Error(`Invalid key URI: "${local_2}"`),
        ),
      );
    }
    const local_3 = this.keyLoaderInfo[local_2];
    if (local_3) {
      if (local_3.decryptdata.key) {
        local.key = local_3.decryptdata.key;
        local_3.keyLoadPromise = null;
        return Promise.resolve({
          frag: arg,
          keyInfo: local_3,
        });
      }
      if (local_3.keyLoadPromise) {
        return local_3.keyLoadPromise.then((arg) => {
          local.key = local_3.decryptdata.key;
          return {
            ...arg,
            frag: arg,
          };
        });
      }
    }
    this.log(
      `Loading${local.keyId ? ` keyId: ${fn_cd6cc822(local.keyId)}` : ""} URI: ${local.uri} from ${arg.type} ${arg.level}`,
    );
    const local_4 = this.config;
    const local_5 = new (0, local_4.loader)(local_4);
    arg.keyLoader = local_5;
    const local_6 = (this.keyLoaderInfo[local_2] = {
      decryptdata: local,
      keyLoadPromise: null,
      loader: local_5,
    });
    return (local_6.keyLoadPromise = new Promise((arg, arg_2) => {
      const local = {
        type: local_b4eba26e.KEY,
        keyInfo: local_6,
        frag: arg,
        responseType: "arraybuffer",
        url: local_2,
      };
      const local_2 = local_4.keyLoadPolicy.default;
      const local_3 = {
        loadPolicy: local_2,
        timeout: local_2.maxLoadTimeMs,
        maxRetry: 0,
        retryDelay: 0,
        maxRetryDelay: 0,
      };
      const local_4 = {
        onSuccess: (arg, arg_2, arg_3, arg_4) => {
          const { frag: local, keyInfo: local_2, url: local_3 } = arg_3;
          if (!local.decryptdata || local_2 !== this.keyLoaderInfo[local_3]) {
            return arg_2(
              fn_11c6d13e(
                local,
                local_61de2a22.KEY_LOAD_ERROR,
                new Error("after key load, decryptdata unset or changed"),
                arg_4,
              ),
            );
          }
          local_2.decryptdata.key = local.decryptdata.key = new Uint8Array(
            arg.data,
          );
          local.keyLoader = null;
          local_2.loader = null;
          local_2.keyLoadPromise = null;
          arg({
            frag: local,
            keyInfo: local_2,
          });
        },
        onError: (arg, arg_2, arg_3, arg_4) => {
          this.resetLoader(arg_2);
          arg_2(
            fn_11c6d13e(
              arg,
              local_61de2a22.KEY_LOAD_ERROR,
              new Error(`HTTP Error ${arg.code} loading key ${arg.text}`),
              arg_3,
              {
                url: local_2,
                data: undefined,
                ...arg,
              },
            ),
          );
        },
        onTimeout: (arg, arg_2, arg_3) => {
          this.resetLoader(arg_2);
          arg_2(
            fn_11c6d13e(
              arg,
              local_61de2a22.KEY_LOAD_TIMEOUT,
              new Error("key loading timed out"),
              arg_3,
            ),
          );
        },
        onAbort: (arg, arg_2, arg_3) => {
          this.resetLoader(arg_2);
          arg_2(
            fn_11c6d13e(
              arg,
              local_61de2a22.INTERNAL_ABORTED,
              new Error("key loading aborted"),
              arg_3,
            ),
          );
        },
      };
      local_5.load(local, local_3, local_4);
    }));
  }
  resetLoader(arg) {
    const { frag: local, keyInfo: local_2, url: local_3 } = arg;
    const local_4 = local_2.loader;
    if (local.keyLoader === local_4) {
      local.keyLoader = local_2.loader = local_2.keyLoadPromise = null;
    }
    delete this.keyLoaderInfo[local_3];
    if (local_4) {
      local_4.destroy();
    }
  }
}
function fn_11c6d13e(
  arg,
  arg_2 = local_61de2a22.KEY_LOAD_ERROR,
  arg_3,
  arg_4,
  arg_5,
) {
  return new clazz_cef96d9c({
    type: local_60b2d885.NETWORK_ERROR,
    details: arg_2,
    fatal: false,
    frag: arg,
    response: arg_5,
    error: arg_3,
    networkDetails: arg_4 || null,
  });
}
function fn_ffb3b5fe(arg) {
  const { type: local } = arg;
  switch (local) {
    case local_b4eba26e.AUDIO_TRACK:
      return local_979dabf5.AUDIO;
    case local_b4eba26e.SUBTITLE_TRACK:
      return local_979dabf5.SUBTITLE;
    default:
      return local_979dabf5.MAIN;
  }
}
function fn_c4401475(arg, arg_2) {
  let local = arg.url;
  if (!(local !== undefined && local.indexOf("data:") !== 0)) {
    local = arg_2.url;
  }
  return local;
}
class clazz_e3061192 {
  constructor(arg) {
    this.hls = undefined;
    this.loaders = Object.create(null);
    this.variableList = null;
    this.onManifestLoaded = this.checkAutostartLoad;
    this.hls = arg;
    this.registerListeners();
  }
  startLoad(arg) {}
  stopLoad() {
    this.destroyInternalLoaders();
  }
  registerListeners() {
    const { hls: local } = this;
    local.on(local_c4934a06.MANIFEST_LOADING, this.onManifestLoading, this);
    local.on(local_c4934a06.LEVEL_LOADING, this.onLevelLoading, this);
    local.on(
      local_c4934a06.AUDIO_TRACK_LOADING,
      this.onAudioTrackLoading,
      this,
    );
    local.on(
      local_c4934a06.SUBTITLE_TRACK_LOADING,
      this.onSubtitleTrackLoading,
      this,
    );
    local.on(local_c4934a06.LEVELS_UPDATED, this.onLevelsUpdated, this);
  }
  unregisterListeners() {
    const { hls: local } = this;
    local.off(local_c4934a06.MANIFEST_LOADING, this.onManifestLoading, this);
    local.off(local_c4934a06.LEVEL_LOADING, this.onLevelLoading, this);
    local.off(
      local_c4934a06.AUDIO_TRACK_LOADING,
      this.onAudioTrackLoading,
      this,
    );
    local.off(
      local_c4934a06.SUBTITLE_TRACK_LOADING,
      this.onSubtitleTrackLoading,
      this,
    );
    local.off(local_c4934a06.LEVELS_UPDATED, this.onLevelsUpdated, this);
  }
  createInternalLoader(arg) {
    const local = this.hls.config;
    const local_2 = local.pLoader;
    const local_3 = local.loader;
    const local_4 = new (local_2 || local_3)(local);
    this.loaders[arg.type] = local_4;
    return local_4;
  }
  getInternalLoader(arg) {
    return this.loaders[arg.type];
  }
  resetInternalLoader(arg) {
    this.loaders[arg] && delete this.loaders[arg];
  }
  destroyInternalLoaders() {
    for (const local in this.loaders) {
      const local = this.loaders[local];
      if (local) {
        local.destroy();
      }
      this.resetInternalLoader(local);
    }
  }
  destroy() {
    this.variableList = null;
    this.unregisterListeners();
    this.destroyInternalLoaders();
  }
  onManifestLoading(arg, arg_2) {
    const { url: local } = arg_2;
    this.variableList = null;
    this.load({
      id: null,
      level: 0,
      responseType: "text",
      type: local_b4eba26e.MANIFEST,
      url: local,
      deliveryDirectives: null,
      levelOrTrack: null,
    });
  }
  onLevelLoading(arg, arg_2) {
    const {
      id: local,
      level: local_2,
      pathwayId: local_3,
      url: local_4,
      deliveryDirectives: local_5,
      levelInfo: local_6,
    } = arg_2;
    this.load({
      id: local,
      level: local_2,
      pathwayId: local_3,
      responseType: "text",
      type: local_b4eba26e.LEVEL,
      url: local_4,
      deliveryDirectives: local_5,
      levelOrTrack: local_6,
    });
  }
  onAudioTrackLoading(arg, arg_2) {
    const {
      id: local,
      groupId: local_2,
      url: local_3,
      deliveryDirectives: local_4,
      track: local_5,
    } = arg_2;
    this.load({
      id: local,
      groupId: local_2,
      level: null,
      responseType: "text",
      type: local_b4eba26e.AUDIO_TRACK,
      url: local_3,
      deliveryDirectives: local_4,
      levelOrTrack: local_5,
    });
  }
  onSubtitleTrackLoading(arg, arg_2) {
    const {
      id: local,
      groupId: local_2,
      url: local_3,
      deliveryDirectives: local_4,
      track: local_5,
    } = arg_2;
    this.load({
      id: local,
      groupId: local_2,
      level: null,
      responseType: "text",
      type: local_b4eba26e.SUBTITLE_TRACK,
      url: local_3,
      deliveryDirectives: local_4,
      levelOrTrack: local_5,
    });
  }
  onLevelsUpdated(arg, arg_2) {
    const local = this.loaders[local_b4eba26e.LEVEL];
    if (local) {
      const local = local.context;
      if (local && !arg_2.levels.some((arg) => arg === local.levelOrTrack)) {
        local.abort();
        delete this.loaders[local_b4eba26e.LEVEL];
      }
    }
  }
  load(arg) {
    let local;
    const local_2 = this.hls.config;
    let local_3;
    let local_4 = this.getInternalLoader(arg);
    if (local_4) {
      const local = this.hls.logger;
      const local_2 = local_4.context;
      if (
        (local_2 == null ? undefined : local_2.levelOrTrack) ===
          arg.levelOrTrack &&
        (local_2.url === arg.url ||
          (local_2.deliveryDirectives && !arg.deliveryDirectives))
      ) {
        return void (local_2.url === arg.url
          ? local.log(`[playlist-loader]: ignore ${arg.url} ongoing request`)
          : local.log(
              `[playlist-loader]: ignore ${arg.url} in favor of ${local_2.url}`,
            ));
      }
      local.log(
        `[playlist-loader]: aborting previous loader for type: ${arg.type}`,
      );
      local_4.abort();
    }
    local_3 =
      arg.type === local_b4eba26e.MANIFEST
        ? local_2.manifestLoadPolicy.default
        : {
            ...local_2.playlistLoadPolicy.default,
            timeoutRetry: null,
            errorRetry: null,
          };
    local_4 = this.createInternalLoader(arg);
    if (
      local_2369c5e7(
        (local = arg.deliveryDirectives) == null ? undefined : local.part,
      )
    ) {
      let local;
      if (arg.type === local_b4eba26e.LEVEL && arg.level !== null) {
        local = this.hls.levels[arg.level].details;
      } else if (arg.type === local_b4eba26e.AUDIO_TRACK && arg.id !== null) {
        local = this.hls.audioTracks[arg.id].details;
      } else if (
        arg.type === local_b4eba26e.SUBTITLE_TRACK &&
        arg.id !== null
      ) {
        local = this.hls.subtitleTracks[arg.id].details;
      }
      if (local) {
        const local = local.partTarget;
        const local_2 = local.targetduration;
        if (local && local_2) {
          const local = 1000 * Math.max(3 * local, 0.8 * local_2);
          local_3 = {
            ...local_3,
            maxTimeToFirstByteMs: Math.min(local, local_3.maxTimeToFirstByteMs),
            maxLoadTimeMs: Math.min(local, local_3.maxTimeToFirstByteMs),
          };
        }
      }
    }
    const local_5 = local_3.errorRetry || local_3.timeoutRetry || {};
    const local_6 = {
      loadPolicy: local_3,
      timeout: local_3.maxLoadTimeMs,
      maxRetry: local_5.maxNumRetry || 0,
      retryDelay: local_5.retryDelayMs || 0,
      maxRetryDelay: local_5.maxRetryDelayMs || 0,
    };
    const local_7 = {
      onSuccess: (arg, arg_2, arg_3, arg_4) => {
        const local = this.getInternalLoader(arg_3);
        this.resetInternalLoader(arg_3.type);
        const local_2 = arg.data;
        arg_2.parsing.start = performance.now();
        if (
          clazz_0bc92673.isMediaPlaylist(local_2) ||
          arg_3.type !== local_b4eba26e.MANIFEST
        ) {
          this.handleTrackOrLevelPlaylist(
            arg,
            arg_2,
            arg_3,
            arg_4 || null,
            local,
          );
        } else {
          this.handleMasterPlaylist(arg, arg_2, arg_3, arg_4);
        }
      },
      onError: (arg, arg_2, arg_3, arg_4) => {
        this.handleNetworkError(arg_2, arg_3, false, arg, arg_4);
      },
      onTimeout: (arg, arg_2, arg_3) => {
        this.handleNetworkError(arg_2, arg_3, true, undefined, arg);
      },
    };
    local_4.load(arg, local_6, local_7);
  }
  checkAutostartLoad() {
    if (!this.hls) {
      return;
    }
    const {
      config: { autoStartLoad: local, startPosition: local_2 },
      forceStartLoad: local_3,
    } = this.hls;
    if (local || local_3) {
      this.hls.logger.log(
        `${local ? "auto" : "force"} startLoad with configured startPosition ${local_2}`,
      );
      this.hls.startLoad(local_2);
    }
  }
  handleMasterPlaylist(arg, arg_2, arg_3, arg_4) {
    const local = this.hls;
    const local_2 = arg.data;
    const local_3 = fn_c4401475(arg, arg_3);
    const local_4 = clazz_0bc92673.parseMasterPlaylist(local_2, local_3);
    if (local_4.playlistParsingError) {
      arg_2.parsing.end = performance.now();
      return void this.handleManifestParsingError(
        arg,
        arg_3,
        local_4.playlistParsingError,
        arg_4,
        arg_2,
      );
    }
    const {
      contentSteering: local_5,
      levels: local_6,
      iframeVariants: local_7,
      sessionData: local_8,
      sessionKeys: local_9,
      startTimeOffset: local_10,
      variableList: local_11,
    } = local_4;
    this.variableList = local_11;
    local_6.forEach((arg) => {
      const { unknownCodecs: local } = arg;
      if (local) {
        const { preferManagedMediaSource: local } = this.hls.config;
        let { audioCodec: local_2, videoCodec: local_3 } = arg;
        for (let local = local.length; local--;) {
          const local = local[local];
          if (fn_1671aeeb(local, "audio", local)) {
            arg.audioCodec = local_2 = local_2 ? `${local_2},${local}` : local;
            local_623b8e89.audio[local_2.substring(0, 4)] = 2;
            local.splice(local, 1);
          } else if (fn_1671aeeb(local, "video", local)) {
            arg.videoCodec = local_3 = local_3 ? `${local_3},${local}` : local;
            local_623b8e89.video[local_3.substring(0, 4)] = 2;
            local.splice(local, 1);
          }
        }
      }
    });
    const {
      AUDIO: local_12 = [],
      SUBTITLES: local_13,
      "CLOSED-CAPTIONS": local_14,
    } = clazz_0bc92673.parseMasterPlaylistMedia(local_2, local_3, local_4);
    if (local_12.length) {
      if (!(
        local_12.some((arg) => !arg.url) ||
        !local_6[0].audioCodec ||
        local_6[0].attrs.AUDIO
      )) {
        this.hls.logger.log(
          "[playlist-loader]: audio codec signaled in quality level, but no embedded audio track signaled, create one",
        );
        local_12.unshift({
          type: "main",
          name: "main",
          groupId: "main",
          default: false,
          autoselect: false,
          forced: false,
          id: -1,
          attrs: new clazz_21be8d7f({}),
          bitrate: 0,
          url: "",
        });
      }
    }
    local.trigger(local_c4934a06.MANIFEST_LOADED, {
      levels: local_6,
      audioTracks: local_12,
      subtitles: local_13,
      iframeVariants: local_7,
      captions: local_14,
      contentSteering: local_5,
      url: local_3,
      stats: arg_2,
      networkDetails: arg_4,
      sessionData: local_8,
      sessionKeys: local_9,
      startTimeOffset: local_10,
      variableList: local_11,
    });
  }
  handleTrackOrLevelPlaylist(arg, arg_2, arg_3, arg_4, arg_5) {
    const local = this.hls;
    const { id: local_2, level: local_3, type: local_4 } = arg_3;
    const local_5 = fn_c4401475(arg, arg_3);
    const local_6 = local_2369c5e7(local_3)
      ? local_3
      : local_2369c5e7(local_2)
        ? local_2
        : 0;
    const local_7 = fn_ffb3b5fe(arg_3);
    const local_8 = clazz_0bc92673.parseLevelPlaylist(
      arg.data,
      local_5,
      local_6,
      local_7,
      0,
      this.variableList,
    );
    if (local_4 === local_b4eba26e.MANIFEST) {
      const local = {
        attrs: new clazz_21be8d7f({}),
        bitrate: 0,
        details: local_8,
        name: "",
        url: local_5,
      };
      local_8.requestScheduled = arg_2.loading.start + fn_ce9c4b9d(local_8, 0);
      local.trigger(local_c4934a06.MANIFEST_LOADED, {
        levels: [local],
        audioTracks: [],
        iframeVariants: [],
        url: local_5,
        stats: arg_2,
        networkDetails: arg_4,
        sessionData: null,
        sessionKeys: null,
        contentSteering: null,
        startTimeOffset: null,
        variableList: null,
      });
    }
    arg_2.parsing.end = performance.now();
    arg_3.levelDetails = local_8;
    this.handlePlaylistLoaded(local_8, arg, arg_2, arg_3, arg_4, arg_5);
  }
  handleManifestParsingError(arg, arg_2, arg_3, arg_4, arg_5) {
    this.hls.trigger(local_c4934a06.ERROR, {
      type: local_60b2d885.NETWORK_ERROR,
      details: local_61de2a22.MANIFEST_PARSING_ERROR,
      fatal: arg_2.type === local_b4eba26e.MANIFEST,
      url: arg.url,
      err: arg_3,
      error: arg_3,
      reason: arg_3.message,
      response: arg,
      context: arg_2,
      networkDetails: arg_4,
      stats: arg_5,
    });
  }
  handleNetworkError(arg, arg_2, arg_3 = false, arg_4, arg_5) {
    let local = `A network ${arg_3 ? "timeout" : `error${arg_4 ? ` (status ${arg_4.code})` : ""}`} occurred while loading ${arg.type}`;
    if (arg.type === local_b4eba26e.LEVEL) {
      local += `: ${arg.level} id: ${arg.id}`;
    } else if (!(
      arg.type !== local_b4eba26e.AUDIO_TRACK &&
      arg.type !== local_b4eba26e.SUBTITLE_TRACK
    )) {
      local += ` id: ${arg.id} group-id: "${arg.groupId}"`;
    }
    const local_2 = new Error(local);
    this.hls.logger.warn(`[playlist-loader]: ${local}`);
    let local_3 = local_61de2a22.UNKNOWN;
    let local_4 = false;
    const local_5 = this.getInternalLoader(arg);
    switch (arg.type) {
      case local_b4eba26e.MANIFEST:
        local_3 = arg_3
          ? local_61de2a22.MANIFEST_LOAD_TIMEOUT
          : local_61de2a22.MANIFEST_LOAD_ERROR;
        local_4 = true;
        break;
      case local_b4eba26e.LEVEL:
        local_3 = arg_3
          ? local_61de2a22.LEVEL_LOAD_TIMEOUT
          : local_61de2a22.LEVEL_LOAD_ERROR;
        local_4 = false;
        break;
      case local_b4eba26e.AUDIO_TRACK:
        local_3 = arg_3
          ? local_61de2a22.AUDIO_TRACK_LOAD_TIMEOUT
          : local_61de2a22.AUDIO_TRACK_LOAD_ERROR;
        local_4 = false;
        break;
      case local_b4eba26e.SUBTITLE_TRACK:
        local_3 = arg_3
          ? local_61de2a22.SUBTITLE_TRACK_LOAD_TIMEOUT
          : local_61de2a22.SUBTITLE_LOAD_ERROR;
        local_4 = false;
    }
    if (local_5) {
      this.resetInternalLoader(arg.type);
    }
    const local_6 = {
      type: local_60b2d885.NETWORK_ERROR,
      details: local_3,
      fatal: local_4,
      url: arg.url,
      loader: local_5,
      context: arg,
      error: local_2,
      networkDetails: arg_2,
      stats: arg_5,
    };
    if (arg_4) {
      let local = arg.url;
      if (arg_2 && "url" in arg_2) {
        local = arg_2.url;
      }
      local_6.response = {
        url: local,
        data: undefined,
        ...arg_4,
      };
    }
    this.hls.trigger(local_c4934a06.ERROR, local_6);
  }
  handlePlaylistLoaded(arg, arg_2, arg_3, arg_4, arg_5, arg_6) {
    const local = this.hls;
    const {
      type: local_2,
      level: local_3,
      levelOrTrack: local_4,
      id: local_5,
      groupId: local_6,
      deliveryDirectives: local_7,
    } = arg_4;
    const local_8 = fn_c4401475(arg_2, arg_4);
    const local_9 = fn_ffb3b5fe(arg_4);
    let local_10 =
      typeof arg_4.level === "number" && local_9 === local_979dabf5.MAIN
        ? local_3
        : undefined;
    const local_11 = arg.playlistParsingError;
    if (local_11) {
      this.hls.logger.warn(`${local_11} ${arg.url}`);
      if (!local.config.ignorePlaylistParsingErrors) {
        return void local.trigger(local_c4934a06.ERROR, {
          type: local_60b2d885.NETWORK_ERROR,
          details: local_61de2a22.LEVEL_PARSING_ERROR,
          fatal: false,
          url: local_8,
          error: local_11,
          reason: local_11.message,
          response: arg_2,
          context: arg_4,
          level: local_10,
          parent: local_9,
          networkDetails: arg_5,
          stats: arg_3,
        });
      }
      arg.playlistParsingError = null;
    }
    if (arg.fragments.length) {
      arg.live &&
        arg_6 &&
        (arg_6.getCacheAge && (arg.ageHeader = arg_6.getCacheAge() || 0),
        (arg_6.getCacheAge && !isNaN(arg.ageHeader)) || (arg.ageHeader = 0));
      switch (local_2) {
        case local_b4eba26e.MANIFEST:
        case local_b4eba26e.LEVEL:
          if (local_10) {
            if (local_4) {
              if (local_4 !== local.levels[local_10]) {
                const local = local.levels.indexOf(local_4);
                if (local > -1) {
                  local_10 = local;
                }
              }
            } else {
              local_10 = 0;
            }
          }
          local.trigger(local_c4934a06.LEVEL_LOADED, {
            details: arg,
            levelInfo: local_4 || local.levels[0],
            level: local_10 || 0,
            id: local_5 || 0,
            stats: arg_3,
            networkDetails: arg_5,
            deliveryDirectives: local_7,
            withoutMultiVariant: local_2 === local_b4eba26e.MANIFEST,
            context: arg_4,
          });
          break;
        case local_b4eba26e.AUDIO_TRACK:
          local.trigger(local_c4934a06.AUDIO_TRACK_LOADED, {
            details: arg,
            track: local_4,
            id: local_5 || 0,
            groupId: local_6 || "",
            stats: arg_3,
            networkDetails: arg_5,
            deliveryDirectives: local_7,
            context: arg_4,
          });
          break;
        case local_b4eba26e.SUBTITLE_TRACK:
          local.trigger(local_c4934a06.SUBTITLE_TRACK_LOADED, {
            details: arg,
            track: local_4,
            id: local_5 || 0,
            groupId: local_6 || "",
            stats: arg_3,
            networkDetails: arg_5,
            deliveryDirectives: local_7,
            context: arg_4,
          });
      }
    } else {
      const local = (arg.playlistParsingError = new Error(
        "No Segments found in Playlist",
      ));
      local.trigger(local_c4934a06.ERROR, {
        type: local_60b2d885.NETWORK_ERROR,
        details: local_61de2a22.LEVEL_EMPTY_ERROR,
        fatal: false,
        url: local_8,
        error: local,
        reason: local.message,
        response: arg_2,
        context: arg_4,
        level: local_10,
        parent: local_9,
        networkDetails: arg_5,
        stats: arg_3,
      });
    }
  }
}
export class clazz_71700f3a {
  static get version() {
    return local_9bf9d305;
  }
  static isMSESupported() {
    return fn_ffcd067b();
  }
  static isSupported() {
    return fn_40bcc334();
  }
  static getMediaSource() {
    return fn_dcb99836();
  }
  static get Events() {
    return local_c4934a06;
  }
  static get MetadataSchema() {
    return local_d7116d14;
  }
  static get ErrorTypes() {
    return local_60b2d885;
  }
  static get ErrorDetails() {
    return local_61de2a22;
  }
  static get DefaultConfig() {
    if (clazz_71700f3a.defaultConfig) {
      return clazz_71700f3a.defaultConfig;
    }
    return local_b9a7efd2;
  }
  static set DefaultConfig(arg) {
    clazz_71700f3a.defaultConfig = arg;
  }
  constructor(arg = {}) {
    this.config = undefined;
    this.userConfig = undefined;
    this.logger = undefined;
    this._url = null;
    this.streamController = undefined;
    this.coreComponents = undefined;
    this.networkControllers = undefined;
    this._emitter = new local_d95e5548();
    this._autoLevelCapping = -1;
    this._maxHdcpLevel = null;
    this.abrController = undefined;
    this.bufferController = undefined;
    this.capLevelController = undefined;
    this.latencyController = undefined;
    this.levelController = undefined;
    this.audioStreamController = undefined;
    this.subtititleStreamController = undefined;
    this.audioTrackController = undefined;
    this.subtitleTrackController = undefined;
    this.interstitialsController = undefined;
    this.iframeController = undefined;
    this.gapController = undefined;
    this.emeController = undefined;
    this.cmcdController = undefined;
    this._media = null;
    this._sessionId = undefined;
    this.triggeringException = undefined;
    this.started = false;
    const local = (this.logger = (function (arg, arg_2, arg_3) {
      const local = fn_596e62e6();
      if (
        (typeof console === "object" && arg === true) ||
        typeof arg === "object"
      ) {
        const local = ["debug", "log", "info", "warn", "error"];
        local.forEach((arg) => {
          local[arg] = fn_ffa2e76c(arg, arg, arg_3);
        });
        try {
          local.log(
            `Debug logs enabled for "${arg_2}" in hls.js version 1.7.0`,
          );
        } catch (error) {
          return fn_596e62e6();
        }
        local.forEach((arg) => {
          local_ce9f9c1f[arg] = fn_ffa2e76c(arg, arg);
        });
      } else {
        fn_8e948dc5(local_ce9f9c1f, local);
      }
      return local;
    })(arg.debug || false, "Hls instance", arg.loggerId || arg.assetPlayerId));
    const local_2 = (this.config = fn_216ff629(
      clazz_71700f3a.DefaultConfig,
      arg,
      local,
    ));
    this.userConfig = arg;
    if (local_2.progressive) {
      (function (arg, arg_2) {
        const local = arg.loader;
        if (local !== clazz_63499d14 && local !== clazz_9cec46ec) {
          arg_2.log(
            "[config]: Custom loader detected, cannot enable progressive streaming",
          );
          arg.progressive = false;
        } else if (fn_0c62d08e()) {
          arg.loader = clazz_63499d14;
          arg.progressive = true;
          arg.enableSoftwareAES = true;
          arg_2.log(
            "[config]: Progressive streaming enabled, using FetchLoader",
          );
        }
      })(local_2, local);
    }
    const {
      streamController: local_3,
      abrController: local_4,
      bufferController: local_5,
      capLevelController: local_6,
      errorController: local_7,
      fpsController: local_8,
      id3TrackController: local_9,
      iframeController: local_10,
      gapController: local_11,
    } = local_2;
    const local_12 = new local_7(this);
    const local_13 = (this.abrController = new local_4(this));
    const local_14 = new clazz_7663da7e(this);
    const local_15 = local_2.interstitialsController;
    const local_16 = local_15
      ? (this.interstitialsController = new local_15(this, clazz_71700f3a))
      : null;
    const local_17 = local_5
      ? (this.bufferController = new local_5(this, local_14))
      : null;
    const local_18 = local_6
      ? (this.capLevelController = new local_6(this))
      : null;
    const local_19 = local_8 ? new local_8(this) : null;
    const local_20 = local_2.cmcdController;
    const local_21 = local_20
      ? (this.cmcdController = new local_20(this))
      : null;
    const local_22 = new clazz_e3061192(this);
    const local_23 = local_2.contentSteeringController;
    const local_24 = local_23 ? new local_23(this) : null;
    const local_25 = (this.levelController = new clazz_c4315075(
      this,
      local_24,
    ));
    const local_26 = local_9 ? new local_9(this) : undefined;
    const local_27 = new clazz_63ac2a9d(this.config, this.logger);
    const local_28 = (this.streamController = new local_3(
      this,
      local_14,
      local_27,
    ));
    const local_29 = (this.gapController = local_11
      ? new local_11(this, local_14)
      : undefined);
    if (local_18) {
      local_18.setStreamController(local_28);
    }
    const local_30 = [local_22, local_25, local_28];
    if (local_16) {
      local_30.splice(1, 0, local_16);
    }
    if (local_24) {
      local_30.splice(1, 0, local_24);
    }
    this.networkControllers = local_30;
    const local_31 = [local_13];
    if (local_17) {
      local_31.push(local_17);
    }
    if (local_29) {
      local_31.push(local_29);
    }
    if (local_18) {
      local_31.push(local_18);
    }
    if (local_19) {
      local_19.setStreamController(local_28);
      local_31.push(local_19);
    }
    if (local_26) {
      local_31.push(local_26);
    }
    local_31.push(local_14);
    this.audioTrackController = this.createController(
      local_2.audioTrackController,
      local_30,
    );
    const local_32 = local_2.audioStreamController;
    if (local_32) {
      local_30.push(
        (this.audioStreamController = new local_32(this, local_14, local_27)),
      );
    }
    this.subtitleTrackController = this.createController(
      local_2.subtitleTrackController,
      local_30,
    );
    const local_33 = local_2.subtitleStreamController;
    if (local_33) {
      local_30.push(
        (this.subtititleStreamController = new local_33(
          this,
          local_14,
          local_27,
        )),
      );
    }
    this.createController(local_2.timelineController, local_31);
    local_27.emeController = this.emeController = this.createController(
      local_2.emeController,
      local_31,
    );
    if (local_21) {
      local_31.push(local_21);
    }
    this.latencyController = this.createController(
      local_2.latencyController,
      local_31,
    );
    this.coreComponents = local_31;
    this.iframeController = local_10
      ? new local_10(this, clazz_71700f3a)
      : undefined;
    local_30.push(local_12);
    const local_34 = local_12.onErrorOut;
    if (typeof local_34 === "function") {
      this.on(local_c4934a06.ERROR, local_34, local_12);
    }
    this.on(
      local_c4934a06.MANIFEST_LOADED,
      local_22.onManifestLoaded,
      local_22,
    );
  }
  createController(arg, arg_2) {
    if (arg) {
      const local = new arg(this);
      if (arg_2) {
        arg_2.push(local);
      }
      return local;
    }
    return null;
  }
  on(arg, arg_2, arg_3 = this) {
    this._emitter.on(arg, arg_2, arg_3);
  }
  once(arg, arg_2, arg_3 = this) {
    this._emitter.once(arg, arg_2, arg_3);
  }
  removeAllListeners(arg) {
    this._emitter.removeAllListeners(arg);
  }
  off(arg, arg_2, arg_3 = this, arg_4) {
    this._emitter.off(arg, arg_2, arg_3, arg_4);
  }
  listeners(arg) {
    return this._emitter.listeners(arg);
  }
  emit(arg, arg_2, arg_3) {
    return this._emitter.emit(arg, arg_2, arg_3);
  }
  trigger(arg, arg_2) {
    if (this.config.debug) {
      return this.emit(arg, arg, arg_2);
    }
    try {
      return this.emit(arg, arg, arg_2);
    } catch (error) {
      this.logger.error(
        `An internal error happened while handling event ${arg}. Error message: "${error.message}". Here is a stacktrace:`,
        error,
      );
      if (!this.triggeringException) {
        this.triggeringException = true;
        const local = arg === local_c4934a06.ERROR;
        this.trigger(local_c4934a06.ERROR, {
          type: local_60b2d885.OTHER_ERROR,
          details: local_61de2a22.INTERNAL_EXCEPTION,
          fatal: local,
          event: arg,
          error: error,
        });
        this.triggeringException = false;
      }
    }
    return false;
  }
  listenerCount(arg) {
    return this._emitter.listenerCount(arg);
  }
  destroy() {
    this.logger.log("destroy");
    this.trigger(local_c4934a06.DESTROYING, undefined);
    this.detachMedia();
    this.removeAllListeners();
    this._autoLevelCapping = -1;
    this._url = null;
    this.networkControllers.forEach((arg) => arg.destroy());
    this.networkControllers.length = 0;
    this.coreComponents.forEach((arg) => arg.destroy());
    this.coreComponents.length = 0;
    this.iframeController = undefined;
    const local = this.config;
    local.xhrSetup = undefined;
    local.fetchSetup = undefined;
    this.userConfig = null;
  }
  attachMedia(arg) {
    if (!arg || ("media" in arg && !arg.media)) {
      const local = new Error(`attachMedia failed: invalid argument (${arg})`);
      return void this.trigger(local_c4934a06.ERROR, {
        type: local_60b2d885.OTHER_ERROR,
        details: local_61de2a22.ATTACH_MEDIA_ERROR,
        fatal: true,
        error: local,
      });
    }
    this.logger.log("attachMedia");
    if (this._media) {
      this.logger.warn("media must be detached before attaching");
      this.detachMedia();
    }
    const local = "media" in arg;
    const local_2 = local ? arg.media : arg;
    const local_3 = local
      ? arg
      : {
          media: local_2,
        };
    this._media = local_2;
    this.trigger(local_c4934a06.MEDIA_ATTACHING, local_3);
  }
  detachMedia() {
    this.logger.log("detachMedia");
    const local = {};
    this.trigger(local_c4934a06.MEDIA_DETACHING, local);
    this._media = null;
    this.trigger(local_c4934a06.MEDIA_DETACHED, local);
  }
  transferMedia() {
    let local;
    this._media = null;
    const local_2 =
      ((local = this.bufferController) == null
        ? undefined
        : local.transferMedia()) || null;
    const local_3 = {
      transferMedia: local_2,
    };
    this.trigger(local_c4934a06.MEDIA_DETACHING, local_3);
    this.trigger(local_c4934a06.MEDIA_DETACHED, local_3);
    return local_2;
  }
  loadSource(arg) {
    let local;
    this.stopLoad();
    const local_2 = this.media;
    const local_3 = this._url;
    const local_4 = (this._url = local_6aea6aaa.buildAbsoluteURL(
      self.location.href,
      arg,
      {
        alwaysNormalize: true,
      },
    ));
    this._autoLevelCapping = -1;
    this._maxHdcpLevel = null;
    this.logger.log(`loadSource:${local_4}`);
    if (
      local_2 &&
      local_3 &&
      (local_3 !== local_4 ||
        ((local = this.bufferController) != null && local.hasSourceTypes()))
    ) {
      this.detachMedia();
      this.attachMedia(local_2);
    }
    this.trigger(local_c4934a06.MANIFEST_LOADING, {
      url: arg,
    });
  }
  get url() {
    return this._url;
  }
  get hasEnoughToStart() {
    return this.streamController.hasEnoughToStart;
  }
  get startPosition() {
    return this.streamController.startPositionValue;
  }
  startLoad(arg = -1, arg_2) {
    this.logger.log(
      `startLoad(${arg + (arg_2 ? ", <skip seek to start>" : "")})`,
    );
    this.started = true;
    this.resumeBuffering();
    for (
      let local = 0;
      local < this.networkControllers.length &&
      (this.networkControllers[local].startLoad(arg, arg_2),
      this.started && this.networkControllers);
      local++
    );
  }
  stopLoad() {
    this.logger.log("stopLoad");
    this.started = false;
    for (
      let local = 0;
      local < this.networkControllers.length &&
      (this.networkControllers[local].stopLoad(),
      !this.started && this.networkControllers);
      local++
    );
  }
  get loadingEnabled() {
    return (
      this.started && this.streamController.state !== local_8170f891.STOPPED
    );
  }
  get bufferingEnabled() {
    return this.streamController.bufferingEnabled;
  }
  resumeBuffering() {
    if (!this.bufferingEnabled) {
      this.logger.log("resume buffering");
      this.networkControllers.forEach((arg) => {
        if (arg.resumeBuffering) {
          arg.resumeBuffering();
        }
      });
    }
  }
  pauseBuffering() {
    if (this.bufferingEnabled) {
      this.logger.log("pause buffering");
      this.networkControllers.forEach((arg) => {
        if (arg.pauseBuffering) {
          arg.pauseBuffering();
        }
      });
    }
  }
  get inFlightFragments() {
    const local = {
      [local_979dabf5.MAIN]: this.streamController.inFlightFrag,
    };
    if (this.audioStreamController) {
      local[local_979dabf5.AUDIO] = this.audioStreamController.inFlightFrag;
    }
    if (this.subtititleStreamController) {
      local[local_979dabf5.SUBTITLE] =
        this.subtititleStreamController.inFlightFrag;
    }
    return local;
  }
  swapAudioCodec() {
    this.logger.log("swapAudioCodec");
    this.streamController.swapAudioCodec();
  }
  recoverMediaError() {
    this.logger.log("recoverMediaError");
    const local = this._media;
    const local_2 = this.started;
    const local_3 = local == null ? undefined : local.currentTime;
    this.detachMedia();
    if (local) {
      this.attachMedia(local);
      local_2 &&
        (local_3
          ? this.startLoad(local_3)
          : this.config.autoStartLoad || this.startLoad());
    }
  }
  removeLevel(arg) {
    this.levelController.removeLevel(arg);
  }
  get sessionId() {
    let local = this._sessionId;
    if (!local) {
      local = this._sessionId = (function () {
        try {
          return crypto.randomUUID();
        } catch (error) {
          try {
            const local = URL.createObjectURL(new Blob());
            const local_2 = local.toString();
            URL.revokeObjectURL(local);
            return local_2.slice(local_2.lastIndexOf("/") + 1);
          } catch (error) {
            let local = new Date().getTime();
            return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(
              /[xy]/g,
              (arg) => {
                const local = ((local + 16 * Math.random()) % 16) | 0;
                local = Math.floor(local / 16);
                return (arg == "x" ? local : (3 & local) | 8).toString(16);
              },
            );
          }
        }
      })();
    }
    return local;
  }
  get levels() {
    const local = this.levelController.levels;
    return local || [];
  }
  get latestLevelDetails() {
    return this.streamController.getLevelDetails() || null;
  }
  get loadLevelObj() {
    return this.levelController.loadLevelObj;
  }
  get currentLevel() {
    return this.streamController.currentLevel;
  }
  set currentLevel(arg) {
    this.logger.log(`set currentLevel:${arg}`);
    this.levelController.manualLevel = arg;
    this.streamController.immediateLevelSwitch();
  }
  get nextLevel() {
    return this.streamController.nextLevel;
  }
  set nextLevel(arg) {
    this.logger.log(`set nextLevel:${arg}`);
    this.levelController.manualLevel = arg;
    this.streamController.nextLevelSwitch();
  }
  get loadLevel() {
    return this.levelController.level;
  }
  set loadLevel(arg) {
    this.logger.log(`set loadLevel:${arg}`);
    this.levelController.manualLevel = arg;
  }
  get nextLoadLevel() {
    return this.levelController.nextLoadLevel;
  }
  set nextLoadLevel(arg) {
    this.levelController.nextLoadLevel = arg;
  }
  get firstLevel() {
    return Math.max(this.levelController.firstLevel, this.minAutoLevel);
  }
  set firstLevel(arg) {
    this.logger.log(`set firstLevel:${arg}`);
    this.levelController.firstLevel = arg;
  }
  get startLevel() {
    const local = this.levelController.startLevel;
    if (-1 === local && this.abrController.forcedAutoLevel > -1) {
      return this.abrController.forcedAutoLevel;
    }
    return local;
  }
  set startLevel(arg) {
    this.logger.log(`set startLevel:${arg}`);
    if (-1 !== arg) {
      arg = Math.max(arg, this.minAutoLevel);
    }
    this.levelController.startLevel = arg;
  }
  get capLevelToPlayerSize() {
    return this.config.capLevelToPlayerSize;
  }
  set capLevelToPlayerSize(arg) {
    const local = this.capLevelController;
    const local_2 = !!arg;
    if (local && local_2 !== this.config.capLevelToPlayerSize) {
      if (local_2) {
        local.startCapping();
      } else {
        local.stopCapping();
        this.autoLevelCapping = -1;
        this.streamController.nextLevelSwitch();
      }
      this.config.capLevelToPlayerSize = local_2;
    }
  }
  get autoLevelCapping() {
    return this._autoLevelCapping;
  }
  get bandwidthEstimate() {
    const { bwEstimator: local } = this.abrController;
    if (local) {
      return local.getEstimate();
    }
    return NaN;
  }
  set bandwidthEstimate(arg) {
    this.abrController.resetEstimator(arg);
  }
  get abrEwmaDefaultEstimate() {
    const { bwEstimator: local } = this.abrController;
    if (local) {
      return local.defaultEstimate;
    }
    return NaN;
  }
  get ttfbEstimate() {
    const { bwEstimator: local } = this.abrController;
    if (local) {
      return local.getEstimateTTFB();
    }
    return NaN;
  }
  set autoLevelCapping(arg) {
    if (this._autoLevelCapping !== arg) {
      this.logger.log(`set autoLevelCapping:${arg}`);
      this._autoLevelCapping = arg;
      this.levelController.checkMaxAutoUpdated();
    }
  }
  get maxHdcpLevel() {
    return this._maxHdcpLevel;
  }
  set maxHdcpLevel(arg) {
    if (
      (function (arg) {
        return local_49611780.indexOf(arg) > -1;
      })(arg) &&
      this._maxHdcpLevel !== arg
    ) {
      this._maxHdcpLevel = arg;
      this.levelController.checkMaxAutoUpdated();
    }
  }
  get autoLevelEnabled() {
    return -1 === this.levelController.manualLevel;
  }
  get manualLevel() {
    return this.levelController.manualLevel;
  }
  get minAutoLevel() {
    const {
      levels: local,
      config: { minAutoBitrate: local_2 },
    } = this;
    if (!local) {
      return 0;
    }
    const local_3 = local.length;
    for (let local = 0; local < local_3; local++) {
      if (local[local].maxBitrate >= local_2) {
        return local;
      }
    }
    return 0;
  }
  get maxAutoLevel() {
    const {
      levels: local,
      autoLevelCapping: local_2,
      maxHdcpLevel: local_3,
    } = this;
    let local_4;
    local_4 =
      -1 === local_2 && local != null && local.length
        ? local.length - 1
        : local_2;
    if (local_3) {
      for (let local = local_4; local--;) {
        const local = local[local].attrs["HDCP-LEVEL"];
        if (local && local <= local_3) {
          return local;
        }
      }
    }
    return local_4;
  }
  get firstAutoLevel() {
    return this.abrController.firstAutoLevel;
  }
  get nextAutoLevel() {
    return this.abrController.nextAutoLevel;
  }
  set nextAutoLevel(arg) {
    this.abrController.nextAutoLevel = arg;
  }
  get playingDate() {
    return this.streamController.currentProgramDateTime;
  }
  get mainForwardBufferInfo() {
    return this.streamController.getMainFwdBufferInfo();
  }
  get audioForwardBufferInfo() {
    let local;
    return (
      ((local = this.audioStreamController) == null
        ? undefined
        : local.getFwdBufferInfo()) || null
    );
  }
  get maxBufferLength() {
    return this.streamController.maxBufferLength;
  }
  setAudioOption(arg) {
    let local;
    return (
      ((local = this.audioTrackController) == null
        ? undefined
        : local.setAudioOption(arg)) || null
    );
  }
  setSubtitleOption(arg) {
    let local;
    return (
      ((local = this.subtitleTrackController) == null
        ? undefined
        : local.setSubtitleOption(arg)) || null
    );
  }
  get allAudioTracks() {
    const local = this.audioTrackController;
    if (local) {
      return local.allAudioTracks;
    }
    return [];
  }
  get audioTracks() {
    const local = this.audioTrackController;
    if (local) {
      return local.audioTracks;
    }
    return [];
  }
  get audioTrack() {
    const local = this.audioTrackController;
    if (local) {
      return local.audioTrack;
    }
    return -1;
  }
  set audioTrack(arg) {
    const local = this.audioTrackController;
    if (local) {
      local.audioTrack = arg;
    }
  }
  get nextAudioTrack() {
    let local;
    let local_2;
    if (
      (local =
        (local_2 = this.audioStreamController) == null
          ? undefined
          : local_2.nextAudioTrack) != null
    ) {
      return local;
    }
    return -1;
  }
  set nextAudioTrack(arg) {
    const { audioTrackController: local } = this;
    if (local) {
      local.nextAudioTrack = arg;
    }
  }
  get allSubtitleTracks() {
    const local = this.subtitleTrackController;
    if (local) {
      return local.allSubtitleTracks;
    }
    return [];
  }
  get subtitleTracks() {
    const local = this.subtitleTrackController;
    if (local) {
      return local.subtitleTracks;
    }
    return [];
  }
  get subtitleTrack() {
    const local = this.subtitleTrackController;
    if (local) {
      return local.subtitleTrack;
    }
    return -1;
  }
  get media() {
    return this._media;
  }
  set subtitleTrack(arg) {
    const local = this.subtitleTrackController;
    if (local) {
      local.subtitleTrack = arg;
    }
  }
  get subtitleDisplay() {
    const local = this.subtitleTrackController;
    return !!local && local.subtitleDisplay;
  }
  set subtitleDisplay(arg) {
    const local = this.subtitleTrackController;
    if (local) {
      local.subtitleDisplay = arg;
    }
  }
  get lowLatencyMode() {
    return this.config.lowLatencyMode;
  }
  set lowLatencyMode(arg) {
    this.config.lowLatencyMode = arg;
  }
  get liveSyncPosition() {
    let local;
    let local_2;
    if (
      (local =
        (local_2 = this.latencyController) == null
          ? undefined
          : local_2.liveSyncPosition) != null
    ) {
      return local;
    }
    return null;
  }
  get latency() {
    let local;
    return (
      ((local = this.latencyController) == null ? undefined : local.latency) ||
      0
    );
  }
  get maxLatency() {
    let local;
    return (
      ((local = this.latencyController) == null
        ? undefined
        : local.maxLatency) || 0
    );
  }
  get targetLatency() {
    let local;
    return (
      ((local = this.latencyController) == null
        ? undefined
        : local.targetLatency) || null
    );
  }
  set targetLatency(arg) {
    if (this.latencyController) {
      this.latencyController.targetLatency = arg;
    }
  }
  get drift() {
    let local;
    return (
      ((local = this.latencyController) == null ? undefined : local.drift) ||
      null
    );
  }
  get forceStartLoad() {
    return this.streamController.forceStartLoad;
  }
  get pathways() {
    return this.levelController.pathways;
  }
  get pathwayPriority() {
    return this.levelController.pathwayPriority;
  }
  set pathwayPriority(arg) {
    this.levelController.pathwayPriority = arg;
  }
  get bufferedToEnd() {
    let local;
    return !((local = this.bufferController) == null || !local.bufferedToEnd);
  }
  get interstitialsManager() {
    return null;
  }
  get iframeVariants() {
    const local = this.levelController.iframeVariants;
    return local || [];
  }
  createIFramePlayer(arg) {
    return null;
  }
  createImageIFramePlayer(arg) {
    return null;
  }
  getMediaDecodingInfo(arg, arg_2 = this.allAudioTracks) {
    const local = fn_315e13c2(arg_2);
    return local_924673d6.getMediaDecodingInfoPromise(
      arg,
      local,
      navigator.mediaCapabilities,
    );
  }
}
clazz_71700f3a.defaultConfig = undefined;
export var local_2cae01a0_2 = local_924673d6.KeySystemFormats;
export var local_2cae01a0_3 = local_924673d6.KeySystems;
export var local_2cae01a0_4 = local_924673d6.SubtitleStreamController;
export var local_2cae01a0_5 = local_924673d6.TimelineController;
export var local_2cae01a0_6 = local_924673d6.requestMediaKeySystemAccess;
export {
  AudioTrackController,
  AudioTrackController as CMCDController,
  AudioTrackController as Cues,
  AudioTrackController as EMEController,
  AudioTrackController as SubtitleTrackController,
  clazz_71700f3a as default,
};
