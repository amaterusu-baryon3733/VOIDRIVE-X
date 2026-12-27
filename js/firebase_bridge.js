import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth, signInAnonymously, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore, doc, setDoc, collection, onSnapshot, query, where } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

const FB_APP_ID = 'mirage-city-v6';
const firebaseConfig = {
  apiKey: "AIzaSyApyMGavwxDkAusArdpCxTm5gpSI6Utu4w",
  authDomain: "nnnnnn-91740.firebaseapp.com",
  projectId: "nnnnnn-91740",
  storageBucket: "nnnnnn-91740.firebasestorage.app",
  messagingSenderId: "871635991291",
  appId: "1:871635991291:web:00dbcbc4ce3086be43ce5e",
  measurementId: "G-XR3ESC8BC6"
};

let db = null, auth = null, user = null;
let unsubMsgs = null, unsubMode = null, unsubPresence = null;
let activeRoom = 'GENERAL';
const seenMsgIds = new Set();
let lastModeTs = Date.now();

const bridge = {
  ready: false,
  uid: null,
  room: 'GENERAL',
  onMessage: null,
  onModeEvent: null,
  onPresenceCount: null,
  onStatus: null,
  subscribeRoom(roomCode) {
    activeRoom = (roomCode || 'GENERAL').toUpperCase();
    bridge.room = activeRoom;
    if (!db) return;
    if (unsubMsgs) { try { unsubMsgs(); } catch (e) {} }
    if (unsubMode) { try { unsubMode(); } catch (e) {} }
    seenMsgIds.clear();
    const colMsgs = collection(db, 'artifacts', FB_APP_ID, 'public', 'data', 'messages');
    const q = query(colMsgs, where('roomCode', '==', activeRoom));
    unsubMsgs = onSnapshot(q, (snap) => {
      const list = snap.docs.map(d => ({ id: d.id, ...d.data() }))
        .sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0))
        .slice(-50);
      list.forEach(m => {
        if (!seenMsgIds.has(m.id)) {
          seenMsgIds.add(m.id);
          if (bridge.onMessage) bridge.onMessage(m);
        }
      });
    }, err => console.warn('FB msg read err:', err));

    const modeRef = doc(db, 'artifacts', FB_APP_ID, 'public', 'data', 'mode_events', activeRoom);
    unsubMode = onSnapshot(modeRef, (snap) => {
      if (!snap.exists()) return;
      const ev = snap.data();
      if (!ev || !ev.ts || ev.ts <= lastModeTs) return;
      if (ev.senderUid && ev.senderUid === bridge.uid) return;
      lastModeTs = ev.ts;
      if (bridge.onModeEvent) bridge.onModeEvent(ev);
    }, err => console.warn('FB mode read err:', err));
  },
  async sendChat(name, text) {
    if (!db || !user) return false;
    const msgId = `m_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    seenMsgIds.add(msgId);
    try {
      await setDoc(doc(db, 'artifacts', FB_APP_ID, 'public', 'data', 'messages', msgId), {
        id: msgId,
        roomCode: activeRoom,
        senderUid: user.uid,
        senderName: name || 'Kairos',
        text: String(text || '').slice(0, 180),
        timestamp: Date.now()
      });
      return true;
    } catch (e) {
      console.warn('FB send err:', e);
      return false;
    }
  },
  async pushModeEvent(kind, payload, senderName) {
    if (!db || !user) return;
    const ts = Date.now();
    lastModeTs = ts;
    try {
      await setDoc(doc(db, 'artifacts', FB_APP_ID, 'public', 'data', 'mode_events', activeRoom), {
        kind, payload: payload || {}, senderUid: user.uid, senderName: senderName || 'Kairos', ts
      });
    } catch (e) { console.warn('FB mode err:', e); }
  },
  async pingPresence(name) {
    if (!db || !user) return;
    try {
      await setDoc(doc(db, 'artifacts', FB_APP_ID, 'public', 'data', 'presence', user.uid), {
        uid: user.uid, name: name || 'Kairos', room: activeRoom, lastSeen: Date.now()
      });
    } catch (e) {}
  }
};

window.FirebaseMP = bridge;

try {
  const app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  signInAnonymously(auth).catch(e => {
    if (bridge.onStatus) bridge.onStatus('err', 'خطأ مصادقة');
  });
  onAuthStateChanged(auth, (u) => {
    if (!u) return;
    user = u;
    bridge.uid = u.uid;
    bridge.ready = true;
    if (bridge.onStatus) bridge.onStatus('ok', '☁️ Firebase متصل ✓');
    bridge.subscribeRoom(activeRoom);
    bridge.pingPresence('Kairos');
    setInterval(() => bridge.pingPresence(window._mpMyName || 'Kairos'), 30000);
    const colPres = collection(db, 'artifacts', FB_APP_ID, 'public', 'data', 'presence');
    unsubPresence = onSnapshot(colPres, snap => {
      const now = Date.now();
      let active = 0;
      snap.forEach(d => {
        const dt = d.data();
        if (dt && now - (dt.lastSeen || 0) < 90000) active++;
      });
      if (bridge.onPresenceCount) bridge.onPresenceCount(Math.max(1, active));
    }, () => {});
  });
} catch (err) {
  if (bridge.onStatus) bridge.onStatus('err', '☁️ Firebase غير متاح');
}
