# HEX INDIA FASTENERS - Web Portal Migration

This repository contains the complete migration of the **Hex India Fasteners** website from its legacy PHP, HTML, CSS, and jQuery codebase into a modern, highly performant full-stack application.

---

## 🛠️ Tech Stack & Architecture

The application has been split into a dedicated frontend client and backend API server:

1. **Frontend (`/client`):**
   - **Vite + React (SPA):** Offers fast HMR, optimized assets compilation, and client-side routing.
   - **React Router (`react-router-dom`):** Seamless page transitions without browser page reloads.
   - **React Helmet Async (`react-helmet-async`):** Manages dynamic `<title>` and `<meta name="description">` tags on every page, maintaining 100% SEO parity.
   - **Tailwind CSS v4.0:** Configured and ready for modern utility styling, working alongside the legacy custom themes.

2. **Backend API (`/server`):**
   - **Node.js + Express:** A lightweight, secure API server handling request validation, security procedures, and email dispatch.
   - **Nodemailer:** Handles SMTP email dispatch, replacing the custom PHP `mail()` function.
   - **SVG Captcha (`svg-captcha`):** Generates secure visual captchas state-of-the-art stateless style, eliminating PHP sessions.

---

## 📂 Directory Layout

```
public_html/
├── client/                      # Vite + React Frontend
│   ├── public/                  # Static assets and legacy resources
│   │   ├── css/                 # Legacy stylesheets (style.css, bootstrap, etc.)
│   │   ├── js/                  # Legacy JavaScript (jQuery, sliders, carousels)
│   │   ├── images/              # Logo, slide images, product photos
│   │   └── fonts/               # Web font files
│   ├── src/
│   │   ├── components/          # Reusable components (Header, Footer, Layout, SidebarContactForm)
│   │   ├── data/                # Dynamic page contents (extracted from original HTML)
│   │   │   ├── materialsData.js # Text, grades, and applications for 18 material pages
│   │   │   ├── productsData.js  # Descriptions and specifications for product categories
│   │   │   └── standardsData.js # ASME, DIN, SAE, ISO, BS, BIS standard listings
│   │   ├── pages/               # React page components (Home, AboutUs, FactoryTour, Contact, etc.)
│   │   ├── App.jsx              # Main routing entries
│   │   ├── index.css            # Tailwind CSS & responsive text override styles
│   │   └── main.jsx             # React entry point
│   ├── vite.config.js           # Vite configurations (proxies and Tailwind plugins)
│   └── package.json
├── server/                      # Node.js Express Backend
│   ├── logs/                    # Folder containing offline email submission logs
│   ├── server.js                # Captcha cookie signing & Nodemailer endpoint
│   └── package.json
├── .gitignore                   # Workspace files exclusion rules
└── README.md                    # Project breakdown and guides (this file)
```

---

## ✨ Responsive Text & Display Compatibility

To ensure the website remains clean and usable across all viewport sizes, custom fluid typography rules have been written in the frontend root stylesheet (`/client/src/index.css`):
- **Desktop (1024px+):** Keeps the original premium styling exactly as designed.
- **Tablets (768px - 1024px):** Font sizes automatically scale down to `13.5px` base; headings scale to fit smaller screens.
- **Mobile Devices (up to 480px):** Typography scales down to `12.5px` base to prevent horizontal overflow. Table columns, maps, and hexagon images resize dynamically to prevent layout breaks.

---

## 🛡️ Stateless Signed-Cookie Captcha

The PHP session-based captcha has been replaced with a stateless, secure captcha validation mechanism:
1. When a user requests GET `/api/captcha`, the Express backend generates an SVG captcha using `svg-captcha`.
2. The captcha code and an expiration timestamp (5 mins) are signed with a server secret (`crypto.createHmac('sha256')`).
3. This signature, expiration, and text are set as an `httpOnly`, secure browser cookie (`captcha`).
4. Upon contact form submission, the backend parses the cookie, verifies the cryptographical integrity of the signature, checks for expiration, and validates the user input code.

---

## ✉️ Email Submission Logs Fallback

For local testing or development environments where SMTP details are not yet active:
- Nodemailer is configured to check for SMTP credentials in environment variables (`SMTP_HOST`, `SMTP_USER`, etc.).
- If SMTP credentials are missing, the server will **automatically log** the submission to a local log file: `/server/logs/emails.log`.
- The log entry will output the full HTML preview table structure matching the original design, so you can inspect email content offline.

---

## 🚀 Getting Started

To run this application locally, you will need **Node.js** installed on your system.

### 1. Initialize and Start the Backend Server
```bash
cd server
npm install
npm run dev
```
*The Express server runs on `http://localhost:5000`.*

### 2. Initialize and Start the Vite React Server
Open a new terminal session, navigate to the `client/` folder, and run:
```bash
cd client
npm install
npm run dev
```
*Vite launches the hot dev server. Any API request routes are automatically proxied to `http://localhost:5000`.*

---

## 📦 Production Builds & Deployment

To build the client assets for production:
1. Navigate to the `client/` folder.
2. Run `npm run build`.
3. The output will be compiled into the `client/dist/` directory, which can be served by a CDN or your production web server.

### SMTP Environment Configuration
Configure your production environment variables in a `.env` file within the `server/` directory:
```env
PORT=5000
JWT_SECRET=your_jwt_secret_hash
EMAIL_TO=amit@ecosteels.com
EMAIL_BCC=nuwebwave@gmail.com
SMTP_HOST=smtp.yourprovider.com
SMTP_PORT=587
SMTP_USER=user@yourprovider.com
SMTP_PASS=yoursmtppassword
```

---

## ⚠️ Notes on the Legacy `hexindiafasteners` Directory

We have successfully migrated all resources (CSS, JS, Fonts, and Image Assets) into the React app folder (`/client/public`). 

- **Do we require this folder?** No, the new application is fully independent and does not require this folder to build or run.
- **Can we delete it?** Yes, you can delete it. However, as a senior development best practice, **do not delete it permanently right away**. We recommend compressing it (`hexindiafasteners.zip`) or moving it to a backup directory outside the workspace until the new Vite/React deployment is fully validated in production.
