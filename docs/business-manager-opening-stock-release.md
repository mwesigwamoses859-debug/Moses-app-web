# Business Manager opening stock: deployment and rollback

## Data compatibility
New opening inventory is stored as a normal positive stock record with `opening: true`, historical total value, `paid: 0`, empty payment method/reference/person, and zero cost-of-goods-sold at entry. The compatible reader maps that row to the distinct "Opening stock" transaction type throughout UI, totals, PDF and CSV. It also supports the earlier explicit `type: 'opening'` preview shape; neither prior records nor reversals are rewritten. Older readers treat tagged records as stock, but still get quantity, historical value, later sale cost/profit and cash movement right. They may include tagged opening value in a generic stock total instead of a separate report line. Do not deliberately roll back to an incompatible reader.

## Release sequence
1. Review and test the preview using fictional data. Preview/demo has no authenticated account and always allows opening entries in memory. No records persist.
2. Keep Cloudflare Pages production runtime environment variable `BM_OPENING_STOCK_WRITES` absent (or any value other than the exact string `enabled`). The server exposes a boolean feature state on authenticated account load; the UI hides both opening-entry buttons unless this flag is true. The backend independently rejects new opening writes even if a stale client or direct API caller asks for them. Ordinary stock, sales, reporting and reversals continue.
3. With Moses's approval, deploy this compatible build with the flag off. Verify the deployed build and access to existing records without writing real customer data. Keep a reference to this verified deployment for rollback. No production database migration is required.
4. Verify authenticated persistence against an isolated staging D1 binding/test account before enablement if available. The automated test uses isolated in-memory SQLite around the actual API handler and SQL as a prerequisite. It does not establish production Cloudflare credentials or real D1 behavior.
5. Only after review and explicit release approval, set the production runtime flag to the exact string `enabled` and deploy if necessary for the platform to apply it. Recheck the runtime flag response and UI, using approved test data only. Do not alter the D1 binding, existing account plans, or the original ledger.

## Safe fallback
If opening writes need to stop, unset `BM_OPENING_STOCK_WRITES` (or set it to `disabled`) and redeploy the **same compatible build** with the flag off. For a code fault, use the last verified compatible deployment that includes both accepted opening row formats and a server write gate; confirm the flag is off on that deployment. Old/spoofed UI writes must return `openingDisabled` and preserve row/version state. Existing tagged/explicit opening entries must continue to display and calculate correctly, allow normal tracked sales and allow last-entry reversals within the existing branch/plan/version permissions. Never delete, rewrite, or convert customer data to perform a rollback.

Do not roll back to a pre-feature build once opening records have been saved. Although tagged records remain financially readable by legacy code, legacy reports cannot distinguish opening value separately; any earlier explicit opening records are not understood by that code. Always retain the compatible reader/reporting build and its opening-write disable switch.

## Reproducible checks
```sh
node tests/business-manager-opening-stock.test.mjs
node tests/business-manager-opening-api.test.mjs
```
Node 24+ with `node:sqlite` is required for the isolated API test; no credentials, network, or live data are used. The fictional example: 10 notebooks × UGX10,000, one sale for UGX15,000 -> 9 units, UGX90,000 remaining value, UGX5,000 profit, UGX15,000 money in, zero money out, separate UGX100,000 opening value. A real UGX100,000 new purchase continues to show that paid outflow. Test mixed normal and opening rows, duplicate checks, stale versions, branch isolation, reversals, and blocked writes after disabling.
