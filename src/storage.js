/**
 * Keeping the tank between visits.
 *
 * A save goes into this browser at once. When the page runs inside Claude it
 * also goes into the viewer's own private storage there, so the same tank
 * opens on another device. A record is `{ at, data }`: when it was written
 * (epoch milliseconds) and the simulation's save.
 */

const KEY = 'reef-tank';
const CLOUD_DOCUMENT = 'reef-tank';
/** If a cloud write hangs, stop waiting for it after this long. */
const SEND_TIMEOUT = 15000;

export function createStorage() {
  let cloudRow = null;
  let sending = false;

  function loadLocal() {
    try {
      return JSON.parse(localStorage.getItem(KEY));
    } catch {
      return null;
    }
  }

  function save(data) {
    const record = { at: Date.now(), data };
    try {
      localStorage.setItem(KEY, JSON.stringify(record));
    } catch {
      // Private browsing or a full disk: the tank still runs, it just forgets.
    }

    if (!cloudRow || sending) return;
    sending = true;
    const giveUp = setTimeout(() => (sending = false), SEND_TIMEOUT);
    cloudRow
      .set({ at: record.at, json: JSON.stringify(data) })
      .catch((error) => console.warn('reef-tank: cloud save failed', error))
      .finally(() => {
        clearTimeout(giveUp);
        sending = false;
      });
  }

  /**
   * Finds the viewer's private row, if the host offers one. Resolves with the
   * record stored there, or null. Later saves go there as well.
   */
  async function connectCloud() {
    if (!window.claude?.use) return null;
    try {
      const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
      const id = db && user ? await user.id() : null;
      if (!id) return null;

      const row = db.doc(`data/users/${id}/${CLOUD_DOCUMENT}`);
      let snapshot = await row.get();
      // A cached answer may be stale; wait briefly for the server's.
      for (let attempt = 0; attempt < 3 && snapshot.metadata?.fromCache; attempt++) {
        await new Promise((resolve) => setTimeout(resolve, 4000));
        snapshot = await row.get();
      }
      if (snapshot.metadata?.fromCache) return null;

      cloudRow = row;
      if (!snapshot.exists) return null;
      const { at, json } = snapshot.data();
      return { at, data: JSON.parse(json) };
    } catch (error) {
      console.warn('reef-tank: cloud storage unavailable', error);
      return null;
    }
  }

  return { loadLocal, save, connectCloud };
}
