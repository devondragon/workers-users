// @cloudflare/vitest-plugin (formerly vitest-pool-workers) does not expose the "cloudflare:test"
// ambient module via its package.json "types" field. This type reference resolves
// through normal node_modules lookup, so it works regardless of hoist layout.
/// <reference types="@cloudflare/vitest-plugin/types/cloudflare-test" />
