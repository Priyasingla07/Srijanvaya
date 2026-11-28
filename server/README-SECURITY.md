# Before going live
1. Do not expose product create/update/delete endpoints without admin authentication.
2. Recalculate all prices on the server from Product documents; never trust browser-supplied prices or totals.
3. Add Razorpay webhooks with raw-body signature verification and reconcile captured/refunded/failed states. A checkout callback alone is not your complete fulfilment workflow.
4. Add rate limiting, input validation, logging, HTTPS, privacy/retention controls and order notifications.
5. Do not expose customer orders through public GET endpoints.
