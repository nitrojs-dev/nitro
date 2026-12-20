import { describe, expect, it, vi } from "vitest";
import { QueryClient, createQueryKeys } from "./data-fetching";

describe("QueryClient", () => {
  it("stores and retrieves query data", () => {
    const client = new QueryClient();
    const key = ["posts", 1] as const;

    client.setQueryData(key, { title: "Hello" });

    expect(client.getQueryData<{ title: string }>(key)).toEqual({ title: "Hello" });
  });

  it("invalidates a matching query", () => {
    const client = new QueryClient();
    const key = ["posts", "list"] as const;

    client.setQueryData(key, "cached");
    client.invalidateQueries(key);

    expect(client.getQueryData(key)).toBe("cached");
  });

  it("evicts the least recently used entry when the cache is full", () => {
    const client = new QueryClient({ cache: { maxSize: 2 } });

    client.setQueryData(["first"], 1);
    client.setQueryData(["second"], 2);
    client.getQueryData(["first"]);
    client.setQueryData(["third"], 3);

    expect(client.getQueryData(["first"])).toBe(1);
    expect(client.getQueryData(["second"])).toBeUndefined();
    expect(client.getQueryData(["third"])).toBe(3);
  });

  it("expires entries after the configured TTL", async () => {
    vi.useFakeTimers();
    try {
      const client = new QueryClient({ cache: { ttl: 100 } });
      client.setQueryData(["temporary"], "cached");

      await vi.advanceTimersByTimeAsync(101);

      expect(client.getQueryData(["temporary"])).toBeUndefined();
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("createQueryKeys", () => {
  it("creates predictable resource keys", () => {
    const posts = createQueryKeys("posts");

    expect(posts.all).toEqual(["posts"]);
    expect(posts.lists()).toEqual(["posts", "list"]);
    expect(posts.detail(42)).toEqual(["posts", "detail", 42]);
  });
});
