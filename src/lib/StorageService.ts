export interface StorageDriver {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export interface StorageSetOptions {
  ttlMs?: number;
}

interface StoredRecord {
  value: string;
  expiresAt: number | null;
}

class MemoryStorageDriver implements StorageDriver {
  private readonly map = new Map<string, string>();

  public getItem(key: string): string | null {
    return this.map.get(key) ?? null;
  }

  public setItem(key: string, value: string): void {
    this.map.set(key, value);
  }

  public removeItem(key: string): void {
    this.map.delete(key);
  }
}

export class StorageService {
  private readonly driver: StorageDriver;

  constructor(driver?: StorageDriver) {
    this.driver = driver ?? StorageService.resolveDefaultDriver();
  }

  public set(key: string, value: string, options: StorageSetOptions = {}): void {
    const record: StoredRecord = {
      value,
      expiresAt: typeof options.ttlMs === "number" ? Date.now() + options.ttlMs : null,
    };
    this.driver.setItem(key, JSON.stringify(record));
  }

  public get(key: string): string | null {
    const raw = this.driver.getItem(key);
    if (!raw) {
      return null;
    }

    const parsedRecord = this.parseRecord(raw);
    if (!parsedRecord) {
      return null;
    }

    if (typeof parsedRecord.expiresAt === "number" && parsedRecord.expiresAt < Date.now()) {
      this.remove(key);
      return null;
    }

    return parsedRecord.value;
  }

  public remove(key: string): void {
    this.driver.removeItem(key);
  }

  private parseRecord(raw: string): StoredRecord | null {
    try {
      const parsed = JSON.parse(raw) as Partial<StoredRecord>;
      if (typeof parsed.value === "string") {
        return {
          value: parsed.value,
          expiresAt: typeof parsed.expiresAt === "number" ? parsed.expiresAt : null,
        };
      }
      return null;
    } catch {
      return {
        value: raw,
        expiresAt: null,
      };
    }
  }

  private static resolveDefaultDriver(): StorageDriver {
    try {
      const probeKey = "__gads_storage_probe__";
      window.localStorage.setItem(probeKey, "ok");
      window.localStorage.removeItem(probeKey);
      return window.localStorage;
    } catch {
      return new MemoryStorageDriver();
    }
  }
}
