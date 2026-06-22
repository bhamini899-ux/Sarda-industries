# Deployment Guide — GitHub + Netlify

## Part A: Push to GitHub

### 1. Create `.gitignore`

Make sure the project root has:
```
node_modules/
dist/
.env
.env.local
.env.production
```

### 2. Initialize Git and push

```bash
cd /path/to/dispatch-pro

git init
git add .
git commit -m "Initial commit — DispatchPro v1.0"

# Create a new repo at github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/dispatch-pro.git
git branch -M main
git push -u origin main
```

---

## Part B: Deploy on Netlify

### Option 1 — Connect via GitHub (recommended)

1. Log in at https://app.netlify.com
2. Click **Add new site → Import an existing project**
3. Choose **GitHub** and authorize Netlify
4. Select your `dispatch-pro` repository
5. Netlify auto-detects Vite. Confirm these settings:

| Setting | Value |
|---|---|
| Branch | `main` |
| Build command | `npm run build` |
| Publish directory | `dist` |
| Node version | `18` or `22` |

6. Click **Deploy site**

Netlify builds and gives you a URL like `https://amazing-name-123.netlify.app`.

---

### Option 2 — Drag-and-Drop

```bash
npm run build          # creates /dist
```

Then drag the `/dist` folder onto https://app.netlify.com/drop.

---

## Part C: Fix Client-Side Routing

React Router needs all paths to serve `index.html`.
Create this file in the project root:

**`public/_redirects`**
```
/*    /index.html   200
```

Or add to `netlify.toml` in the project root:
```toml
[[redirects]]
  from   = "/*"
  to     = "/index.html"
  status = 200
```

Commit and push — Netlify will redeploy automatically.

---

## Part D: Add Environment Variables (if using Firebase)

1. In Netlify dashboard: **Site settings → Environment variables**
2. Add each variable:

```
VITE_FIREBASE_API_KEY         = AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN     = project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID      = your-project-id
VITE_FIREBASE_STORAGE_BUCKET  = your-project.appspot.com
VITE_FIREBASE_MESSAGING_ID    = 123456789
VITE_FIREBASE_APP_ID          = 1:123:web:abc
```

3. Trigger a new deploy: **Deploys → Trigger deploy**

---

## Part E: Custom Domain (optional)

1. In Netlify: **Domain management → Add custom domain**
2. Enter your domain (e.g. `dispatch.yourbusiness.com`)
3. Follow the DNS instructions to point a CNAME to Netlify
4. Netlify provisions SSL automatically (Let's Encrypt)

---

## Ongoing Deploys

Every `git push` to `main` triggers an automatic redeploy on Netlify.
No manual steps needed after initial setup.

```bash
# Typical deploy workflow after changes:
git add .
git commit -m "feat: add new report type"
git push
# Netlify picks it up automatically in ~45 seconds
```

---

## Local Development

```bash
npm install       # first time only
npm run dev       # starts at http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview production build locally
```
