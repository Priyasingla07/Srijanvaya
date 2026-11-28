# Crochet Boutique — MERN starter

A responsive handmade crochet gift storefront starter built with React + Vite, Express, MongoDB and optional Razorpay checkout.

## 1. Requirements
- Node.js 20+
- MongoDB Atlas account (or local MongoDB)
- VS Code

## 2. Run locally
Open two terminals in VS Code.

### Backend
```bash
cd server
cp .env.example .env
npm install
npm run dev
```
Fill in `MONGO_URI`. Razorpay keys are optional until you enable online payments.

### Frontend
```bash
cd client
cp .env.example .env
npm install
npm run dev
```
Open the Vite URL shown in the terminal (usually http://localhost:5173).

## 3. Add products
The shop initially uses sample products so the design works immediately. To add real products, use the backend API:
`POST /api/products` with JSON fields `name, category, description, price, image, featured`.
For a real public store, protect product creation with an admin login before launch. Do not leave a public product-write endpoint enabled.

## 4. Razorpay setup
1. Create a Razorpay account and complete merchant verification.
2. In the Razorpay Dashboard, generate **Test Mode** API keys.
3. Put the Key ID and Key Secret in `server/.env` only.
4. Put the public Key ID in `client/.env` as `VITE_RAZORPAY_KEY_ID`.
5. Test checkout end-to-end. The server creates the Razorpay order and verifies the returned HMAC signature.
6. Before accepting real payments, finish KYC/activation, switch to Live Mode, use live keys, configure webhooks and confirm captured payments from the server/dashboard.
Never put `RAZORPAY_KEY_SECRET` in the React app or commit `.env` files.

## 5. Important launch checklist
- Replace brand name, Instagram handle, WhatsApp number, email, product photos and sample prices.
- Add an admin authentication system before allowing product edits.
- Add shipping rates, delivery timelines, cancellation/return/refund policy, privacy policy and terms.
- Test on mobile and with real devices.
- For made-to-order crochet, clearly state production time and collect customisation details.
- Razorpay fees and taxes may apply; payment gateway and domain are not automatically free.

## 6. Deployment (starter/free tiers)
- MongoDB Atlas: create a Free cluster and copy its connection string.
- Backend: deploy `server` as a Node web service on Render. Build command: `npm install`; start command: `npm start`. Add all `.env` values in the service's Environment settings.
- Frontend: deploy `client` as a static site on a host whose terms allow your commercial store, or use a paid commercial plan. Build command: `npm run build`; output directory: `dist`. Set `VITE_API_URL` to your deployed backend URL.
- Update backend `CLIENT_URL` to your deployed frontend URL.
Free backend instances may sleep when idle, causing a delay on the first visit. Free tiers and commercial-use rules can change, so check current provider terms before launch.

This is a starter, not a fully audited production store. Add admin security, order notifications, webhook reconciliation and operational policies before taking customer orders at scale.
