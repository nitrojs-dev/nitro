import { describe, expect, it } from "vitest";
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
});

describe("createQueryKeys", () => {
  it("creates predictable resource keys", () => {
    const posts = createQueryKeys("posts");

    expect(posts.all).toEqual(["posts"]);
    expect(posts.lists()).toEqual(["posts", "list"]);
    expect(posts.detail(42)).toEqual(["posts", "detail", 42]);
  });
});
