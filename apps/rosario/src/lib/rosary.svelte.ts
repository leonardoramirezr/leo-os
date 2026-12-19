// The rosary under way: which mysteries, and which prayers the leader has ticked. Each tick is its own,
// so ticking the third Avemaría leaves the first two as they were.
//
// It is kept on the device, as Caminadora's run is: iOS may close the app in the background, and
// opening it again has to find the rosary where it was, not in the account of every other phone.
import { local } from '@leo-os/shared';
import { isSetId, setOfDay, type SetId } from './mysteries';
import { TOTAL } from './prayers';

/** Untouched this long, it was another rosary: the app opens on a new one, with the day's mysteries. */
const STALE = 6 * 60 * 60 * 1000;

interface Saved {
	/** Picked by hand, or the day's once the first prayer was ticked; null follows the day. */
	set: SetId | null;
	/** The ids of the prayers ticked, from `prayers.ts`. */
	done: string[];
	/** Epoch milliseconds of the last change. */
	at: number;
}

const FRESH: Saved = { set: null, done: [], at: 0 };

const saved = local<Saved>('rosario:rosary', FRESH);

/** As stored by whatever version of the app, or tampered with: anything unknown is dropped. */
function read(value: unknown): Saved {
	if (!value || typeof value !== 'object') return FRESH;
	const { set, done, at } = value as Partial<Saved>;
	return {
		set: isSetId(set) ? set : null,
		done: Array.isArray(done) ? done.filter((id): id is string => typeof id === 'string') : [],
		at: typeof at === 'number' && Number.isFinite(at) ? at : 0
	};
}

class Rosary {
	/** The day's mysteries, as of when the app opened or the rosary was last started over. */
	#today = $state(setOfDay());

	#state = $derived(read(saved.value));

	set: SetId = $derived(this.#state.set ?? this.#today);
	done = $derived(new Set(this.#state.done));
	count = $derived(this.done.size);
	finished = $derived(this.count >= TOTAL);
	/** Whether there is anything to start over: a tick, or mysteries other than the day's. */
	started = $derived(this.count > 0 || this.#state.set !== null);

	/** Opening the app: a rosary left untouched for hours was prayed, or given up, long ago. */
	restore() {
		this.#today = setOfDay();
		if (Date.now() - this.#state.at > STALE) saved.value = FRESH;
	}

	toggle(id: string) {
		const done = this.done.has(id) ? this.#state.done.filter((other) => other !== id) : [...this.#state.done, id];
		// The mysteries begun with stay, even if midnight comes halfway through.
		saved.value = { set: this.set, done, at: Date.now() };
	}

	/** Another set of mysteries: the ticks stay, since the prayers are the same ones. */
	pick(set: SetId) {
		saved.value = { ...this.#state, set, at: Date.now() };
	}

	restart() {
		this.#today = setOfDay();
		saved.value = FRESH;
	}
}

export const rosary = new Rosary();
