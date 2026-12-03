# API implementation target

The frontend is currently static. Before live sales, add server-side endpoints for:

- `POST /api/checkout/create-order`
- `POST /api/checkout/verify-payment`
- `GET /api/download/:token`

The endpoints must verify Razorpay signatures, validate product and price server-side, create signed download tokens, and stream private files.
