// A screen that stays on while the rosary is led from it: the leader reads aloud and only touches the
// phone to tick a prayer, and a phone that locks halfway through a Padre nuestro leaves them with
// nothing to read. Reloj's, as it is there.

let awake: WakeLockSentinel | undefined;
let wanted = false;

async function acquire() {
	try {
		const lock = await navigator.wakeLock?.request('screen');
		// Let go of while the lock was on its way.
		if (wanted) awake = lock;
		else await lock?.release();
	} catch {
		// Refused (a page in the background, a battery saver): the screen may lock, nothing else is lost.
	}
}

/** The lock goes when the page is hidden, and does not come back by itself. */
function onvisibility() {
	if (wanted && document.visibilityState === 'visible' && (!awake || awake.released)) acquire();
}

export function keepAwake() {
	if (wanted) return;
	wanted = true;
	acquire();
	document.addEventListener('visibilitychange', onvisibility);
}

export function letSleep() {
	if (!wanted) return;
	wanted = false;
	document.removeEventListener('visibilitychange', onvisibility);
	awake?.release().catch(() => {});
	awake = undefined;
}
