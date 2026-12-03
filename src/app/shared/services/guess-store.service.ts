import { Injectable } from '@angular/core';

/** [x, y], relative to the photo (0..1), rounded to 3 decimals. */
export type StoredGuess = [number, number];

/** The only thing stored per player: a 5-digit user id and the guesses. */
export interface StoredEntry {
  /** 5-digit numeric id, kept as a string, e.g. "48213" */
  userId: string;
  guesses: StoredGuess[];
}

/** game key (offerId, or "simulation:<offerId>") -> entries, in submission order */
type GuessDb = Record<string, StoredEntry[]>;

const STORAGE_KEY = 'cheaply.guesses';

/**
 * Tiny localStorage "database" for game guesses - stands in for the backend in this frontend-only demo.
 * Data minimisation: no names, emails, timestamps or derived values (distances, ranks) are stored.
 */
@Injectable({ providedIn: 'root' })
export class GuessStoreService {

  entries(gameKey: string): StoredEntry[] {
    // Entries from earlier demo builds (non-numeric ids) are ignored.
    return (this._read()[gameKey] ?? []).filter(e => isUserId(e.userId));
  }

  /**
   * Saves one round's guess. Round 0 starts a fresh entry (playing the same game again overwrites the old guesses).
   * An entry keeps its original position in the list, which is the submission order used as the last tie-breaker.
   */
  saveGuess(gameKey: string, userId: string, roundIndex: number, x: number, y: number) {
    const db = this._read();
    const list = (db[gameKey] ?? []).filter(e => isUserId(e.userId));
    let entry = list.find(e => e.userId === userId);
    if (!entry) {
      entry = { userId, guesses: [] };
      list.push(entry);
    }
    if (roundIndex === 0) {
      entry.guesses = [];
    }
    entry.guesses[roundIndex] = [round3(x), round3(y)];
    db[gameKey] = list;
    this._write(db);
  }

  clear() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // storage unavailable - nothing to clear
    }
  }

  private _read(): GuessDb {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') as GuessDb;
    } catch {
      return {};
    }
  }

  private _write(db: GuessDb) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch {
      // storage full / unavailable - the demo keeps working without persistence
    }
  }

}

export const isUserId = (id: unknown): id is string => typeof id === 'string' && /^\d{5}$/.test(id);

export const round3 = (n: number) => Math.round(n * 1000) / 1000;
