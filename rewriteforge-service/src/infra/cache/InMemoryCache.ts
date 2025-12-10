export interface Cache<Key, Value> {
  get(key: Key): Value | undefined;
  set(key: Key, value: Value): void;
}

// I keep this cache tiny and in-memory because a real cache layer (Redis, etc.) would be overkill here.
export class InMemoryCache<Key, Value> implements Cache<Key, Value> {
  private readonly store = new Map<Key, Value>();

  get(key: Key): Value | undefined {
    return this.store.get(key);
  }

  set(key: Key, value: Value): void {
    this.store.set(key, value);
  }
}


