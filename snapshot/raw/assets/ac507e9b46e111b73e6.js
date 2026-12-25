import{ar as E,d as M,h as k,as as L,at as _,au as N,av as P,aw as d,ax as x,ay as C,az as D,aA as U}from"./acd6c615252e26f5ceb.js";const {usePeerProfile:K,subscribePeerProfilePoll}=((canSeePeerPresence,maskPeerPresence,subscribePresencePrivacy,subscribePresenceUpdates,useEffect,useState,useAuthProfile,profileApi,captureMessengerSession,isMessengerSessionCurrent,registerMessengerAuthCleanup,publishPeerProfileRefresh)=>{
const peers = new Map();
const FALLBACK_REFRESH_MS = 35_000;
const PRESENCE_RECHECK_GRACE_MS = 600;
const polls = new Map();
registerMessengerAuthCleanup(() => {
    for (const peer of peers.values())
        peer.stopLive?.();
    peers.clear();
    for (const { timer } of polls.values())
        clearTimeout(timer);
    polls.clear();
});
const isVisible = () => typeof document === 'undefined' || document.visibilityState === 'visible';
function runProfilePoll(poll) {
    clearTimeout(poll.timer);
    if (isVisible())
        poll.callbacks.forEach(refresh => refresh());
    if (poll.callbacks.size)
        poll.timer = setTimeout(() => runProfilePoll(poll), FALLBACK_REFRESH_MS);
}
function subscribePeerProfilePoll(ownerId, peerId, callback) {
    const key = `${captureMessengerSession()}:${ownerId}:${peerId}`;
    let poll = polls.get(key);
    if (!poll) {
        poll = { callbacks: new Set() };
        const current = poll;
        poll.timer = setTimeout(() => runProfilePoll(current), FALLBACK_REFRESH_MS);
        polls.set(key, poll);
    }
    const current = poll;
    current.callbacks.add(callback);
    return () => {
        current.callbacks.delete(callback);
        if (!current.callbacks.size) {
            clearTimeout(current.timer);
            if (polls.get(key) === current)
                polls.delete(key);
        }
    };
}
function usePeerProfile(peerId, enabled = true, live = true) {
    const owner = useAuthProfile()?.id;
    const epoch = captureMessengerSession();
    const key = owner && peerId ? `${epoch}:${owner}:${peerId}` : '';
    const [, render] = useState(0);
    useEffect(() => {
        if (!owner || !peerId || !enabled)
            return;
        let current = peers.get(key);
        if (!current) {
            if (peers.size >= 20)
                for (const [oldKey, old] of peers) {
                    if (!old.listeners.size) {
                        peers.delete(oldKey);
                        break;
                    }
                }
            current = { profile: null, updatedAt: 0, revision: 0, listeners: new Set(), liveCount: 0 };
            peers.set(key, current);
        }
        const peer = current;
        const changed = () => render(n => n + 1);
        peer.listeners.add(changed);
        const notify = () => peer.listeners.forEach(listener => listener());
        const isCurrent = () => isMessengerSessionCurrent(epoch) && peers.get(key) === peer;
        const mask = () => {
            if (!peer.profile)
                return;
            const masked = maskPeerPresence(peer.profile, false);
            if (masked.online !== peer.profile.online || masked.lastSeen?.unit !== peer.profile.lastSeen?.unit) {
                peer.profile = masked;
                notify();
            }
        };
        const refresh = (force = false) => {
            if (!isCurrent() || peer.pending || !isVisible() || (!force && Date.now() - peer.updatedAt <= 60_000))
                return;
            const revision = peer.revision;
            peer.pending = profileApi.getProfileByUsername(peerId, { force: true, silent: true }).then(profile => {
                if (!isCurrent() || peer.revision !== revision)
                    return;
                peer.profile = maskPeerPresence(profile);
                peer.updatedAt = Date.now();
                if (peerId !== owner && profile.displayName) {
                    publishPeerProfileRefresh({ ownerId: owner, peerId, displayName: profile.displayName, session: epoch });
                }
                notify();
            }).catch(() => {
                if (isCurrent() && peer.revision === revision)
                    mask();
            }).finally(() => {
                peer.pending = undefined;
                if (isCurrent() && peer.liveCount && peer.revision !== revision)
                    refresh(true);
            });
        };
        const invalidate = () => {
            peer.revision++;
            peer.updatedAt = 0;
            mask();
            refresh(true);
        };
        if (live && ++peer.liveCount === 1) {
            const stopPrivacy = subscribePresencePrivacy(invalidate);
            let recheck;
            const stopPresence = subscribePresenceUpdates((id, observation) => {
                if (id && id !== peerId)
                    return;
                peer.revision++;
                peer.updatedAt = 0;
                const noKnownChange = observation && (observation.previousOnline === observation.online ||
                    (observation.previousOnline === undefined && peer.profile && Boolean(peer.profile.online) === observation.online));
                if (!noKnownChange || !isVisible()) {
                    clearTimeout(recheck);
                    recheck = undefined;
                    mask();
                }
                else if (recheck === undefined) {
                    // A repeated offline frame may still signal new privacy settings.
                    // Recheck immediately, with a short deadline for keeping old text.
                    recheck = setTimeout(() => {
                        recheck = undefined;
                        if (isCurrent() && !peer.updatedAt)
                            mask();
                    }, PRESENCE_RECHECK_GRACE_MS);
                }
                const poll = polls.get(key);
                if (poll)
                    runProfilePoll(poll);
            });
            const visible = () => { if (isVisible())
                invalidate(); };
            const stopPoll = subscribePeerProfilePoll(owner, peerId, () => refresh(true));
            if (typeof document !== 'undefined')
                document.addEventListener('visibilitychange', visible);
            peer.stopLive = () => {
                stopPrivacy();
                stopPresence();
                stopPoll();
                clearTimeout(recheck);
                if (typeof document !== 'undefined')
                    document.removeEventListener('visibilitychange', visible);
            };
            invalidate();
        }
        else
            refresh();
        changed();
        return () => {
            peer.listeners.delete(changed);
            if (live && --peer.liveCount === 0) {
                peer.stopLive?.();
                peer.stopLive = undefined;
                peer.revision++;
                mask();
            }
        };
    }, [key, owner, peerId, enabled, epoch, live]);
    const current = key && enabled ? peers.get(key) : undefined;
    return current?.profile
        ? maskPeerPresence(current.profile, canSeePeerPresence() && current.liveCount > 0)
        : null;
}

return {usePeerProfile,subscribePeerProfilePoll};})(D,d,_,N,k,M,E,x,L,P,U,C);function R(t,n){return`${n==="male"?"был":n==="female"?"была":"был(а)"} ${j(t)??"недавно"}`}function w(t,n,s,a){const u=Math.abs(t),r=u%10,f=u%100;return f>=11&&f<=19?a:r===1?n:r>=2&&r<=4?s:a}function j(t){if(!t)return null;switch(t.unit){case"just_now":return"только что";case"minutes":{const n=t.value??1,s=w(n,"минуту","минуты","минут");return`${n} ${s} назад`}case"hours":{const n=t.value??1,s=w(n,"час","часа","часов");return`${n} ${s} назад`}case"recently":return"недавно";case"this_week":return"на этой неделе";case"this_month":return"в этом месяце";case"long_ago":return"давно";default:return null}}export{R as a,j as f,K as u,subscribePeerProfilePoll};
