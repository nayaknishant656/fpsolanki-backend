import express from "express";

const router = express.Router();

const TEST_USERS = [
  { username: "nishant", gmail: "nishant.nayak@gmail.com", password: "Nishant@123" },
  { username: "admin", gmail: "admin.user@gmail.com", password: "Admin#2026" },
  { username: "testuser", gmail: "test.account@gmail.com", password: "TestPass!99" },
];

const ENDPOINTS = [
  {
    id: "health",
    group: "Health",
    method: "GET",
    path: "/",
    summary: "Health & database connectivity check",
    description: "Runs SELECT 1 against PostgreSQL and returns connection status.",
    params: [],
    body: null,
  },
  {
    id: "auth-check",
    group: "Auth",
    method: "POST",
    path: "/api/auth/check",
    summary: "Verify user Gmail & password",
    description:
      "Validates Gmail format and password policy, then checks credentials against public.users. Accepts body { gmail, password } or x-user-email / x-user-password headers.",
    params: [],
    useAuthInBody: true,
    body: {
      gmail: "nishant.nayak@gmail.com",
      password: "Password@123",
    },
  },
  {
    id: "form-create",
    group: "Form",
    method: "POST",
    path: "/api/form/create",
    summary: "Create a new request",
    description:
      "Inserts a new request into public.requests. Priority must be low, medium, or high.",
    params: [],
    body: {
      title: "Sample Request",
      details: "Detailed description of the request.",
      priority: "medium",
    },
  },
  {
    id: "users-list",
    group: "Users",
    method: "GET",
    path: "/api/users",
    summary: "List all users",
    description: "Returns user_id and username for all users ordered by user_id ASC.",
    params: [],
    body: null,
  },
  {
    id: "users-by-id",
    group: "Users",
    method: "GET",
    path: "/api/users/:id",
    summary: "Get requests by user ID",
    description:
      "Fetches all rows from public.requests matching the given user_id.",
    params: [{ name: "id", example: "1", description: "User ID (positive integer)" }],
    body: null,
  },
  {
    id: "logs-all",
    group: "Logs",
    method: "GET",
    path: "/api/logs/all",
    summary: "Get all activity logs",
    description: "Returns all activity logs from the database.",
    params: [],
    body: null,
  },
  {
    id: "rbac-me",
    group: "RBAC",
    method: "GET",
    path: "/api/rbac/me",
    summary: "Get current user's role",
    description: "Requires role: user, manager, or admin.",
    params: [],
    body: null,
  },
  {
    id: "rbac-roles",
    group: "RBAC",
    method: "GET",
    path: "/api/rbac/roles",
    summary: "Get all available roles",
    description: "Requires role: admin.",
    params: [],
    body: null,
  },
  {
    id: "rbac-users",
    group: "RBAC",
    method: "GET",
    path: "/api/rbac/users",
    summary: "Get all users with roles",
    description: "Requires role: admin.",
    params: [],
    body: null,
  },
  {
    id: "rbac-update",
    group: "RBAC",
    method: "PATCH",
    path: "/api/rbac/update/:userId",
    summary: "Update a user's role",
    description: "Requires role: admin. role_id must be 1, 2, or 3.",
    params: [
      { name: "userId", example: "1", description: "Target user ID (positive integer)" },
    ],
    body: {
      role_id: 2,
    },
  },
];

router.get("/spec.json", (_req, res) => {
  res.json({
    title: "FPSolanki Backend API",
    totalEndpoints: ENDPOINTS.length,
    endpoints: ENDPOINTS,
  });
});

router.get("/", (_req, res) => {
  const endpointsJson = JSON.stringify(ENDPOINTS);
  const testUsersJson = JSON.stringify(TEST_USERS);

  res.type("html").send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>FPSolanki API Docs</title>
  <style>
    :root {
      color-scheme: dark;
      --bg: #0f172a;
      --card: #1e293b;
      --border: #334155;
      --text: #f8fafc;
      --muted: #94a3b8;
      --accent: #38bdf8;
      --get: #22c55e;
      --post: #3b82f6;
      --patch: #f59e0b;
      --err: #ef4444;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.5;
    }
    header {
      position: sticky;
      top: 0;
      z-index: 10;
      background: rgba(15, 23, 42, 0.95);
      backdrop-filter: blur(8px);
      border-bottom: 1px solid var(--border);
      padding: 16px 24px;
    }
    .container { max-width: 1040px; margin: 0 auto; }
    .header-top {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      margin-bottom: 12px;
    }
    h1 { margin: 0; font-size: 1.25rem; }
    .subtitle { color: var(--muted); font-size: 0.875rem; }
    .auth-bar {
      display: grid;
      grid-template-columns: 1fr 1fr auto;
      gap: 10px;
      align-items: end;
    }
    @media (max-width: 720px) {
      .auth-bar { grid-template-columns: 1fr; }
    }
    label {
      display: block;
      font-size: 0.75rem;
      color: var(--muted);
      margin-bottom: 4px;
    }
    input, textarea {
      width: 100%;
      background: #0b1220;
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 8px 10px;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 0.85rem;
    }
    textarea { min-height: 92px; resize: vertical; }
    button {
      background: var(--accent);
      color: #082f49;
      border: 0;
      border-radius: 8px;
      padding: 9px 14px;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
    }
    button:hover { opacity: 0.92; }
    button:disabled { opacity: 0.6; cursor: wait; }
    .auth-status {
      margin-top: 8px;
      font-size: 0.8rem;
      color: var(--muted);
    }
    .test-users {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 10px;
      align-items: center;
    }
    .test-user-pill {
      background: #0b1220;
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 5px 10px;
      font-size: 0.78rem;
      font-weight: 500;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    }
    .test-user-pill:hover {
      border-color: var(--accent);
    }
    main { padding: 24px; }
    .group-title {
      margin: 24px 0 10px;
      font-size: 0.85rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--muted);
    }
    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 16px;
      margin-bottom: 14px;
    }
    .card-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .route-info { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    .badge {
      font-size: 0.72rem;
      font-weight: 700;
      padding: 3px 8px;
      border-radius: 6px;
      color: #081018;
    }
    .GET { background: var(--get); }
    .POST { background: var(--post); color: #fff; }
    .PATCH { background: var(--patch); }
    .path { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-weight: 600; }
    .desc { color: var(--muted); font-size: 0.875rem; margin: 8px 0 12px; }
    .params-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 10px;
      margin-bottom: 10px;
    }
    .res-box {
      margin-top: 12px;
      background: #0b1220;
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 10px 12px;
      display: none;
    }
    .res-box.visible { display: block; }
    .res-meta {
      font-size: 0.78rem;
      margin-bottom: 6px;
      color: var(--muted);
    }
    .res-meta .ok { color: var(--get); font-weight: 700; }
    .res-meta .fail { color: var(--err); font-weight: 700; }
    pre {
      margin: 0;
      overflow-x: auto;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 0.8rem;
      white-space: pre-wrap;
      word-break: break-word;
    }
  </style>
</head>
<body>
  <header>
    <div class="container">
      <div class="header-top">
        <div>
          <h1>FPSolanki Backend API Docs</h1>
          <div class="subtitle">Interactive endpoint tester — sends <code>x-user-email</code> &amp; <code>x-user-password</code> with requests</div>
        </div>
        <div class="subtitle"><a href="/docs/spec.json" style="color: var(--accent);">/docs/spec.json</a></div>
      </div>
      <div class="auth-bar">
        <div>
          <label for="auth-gmail">User Gmail (x-user-email)</label>
          <input id="auth-gmail" type="email" placeholder="user@gmail.com" autocomplete="email" />
        </div>
        <div>
          <label for="auth-password">Password (x-user-password)</label>
          <input id="auth-password" type="password" placeholder="Enter password" autocomplete="current-password" />
        </div>
        <button id="test-auth-btn" type="button">Test Auth</button>
      </div>
      <div id="auth-status" class="auth-status">Enter Gmail &amp; password above to include credentials on every request.</div>
      <div id="test-users" class="test-users"></div>
    </div>
  </header>

  <main class="container" id="endpoints-root"></main>

  <script>
    const ENDPOINTS = ${endpointsJson};
    const TEST_USERS = ${testUsersJson};
    const root = document.getElementById("endpoints-root");
    const testUsersRoot = document.getElementById("test-users");
    const gmailInput = document.getElementById("auth-gmail");
    const passwordInput = document.getElementById("auth-password");
    const authStatus = document.getElementById("auth-status");
    const testAuthBtn = document.getElementById("test-auth-btn");

    // Restore saved credentials in sessionStorage for convenience
    gmailInput.value = sessionStorage.getItem("docs_gmail") || "";
    passwordInput.value = sessionStorage.getItem("docs_password") || "";

    const saveCreds = () => {
      sessionStorage.setItem("docs_gmail", gmailInput.value.trim());
      sessionStorage.setItem("docs_password", passwordInput.value);
    };
    gmailInput.addEventListener("input", saveCreds);
    passwordInput.addEventListener("input", saveCreds);

    const testUsersLabel = document.createElement("span");
    testUsersLabel.className = "subtitle";
    testUsersLabel.textContent = "Test accounts (click to fill):";
    testUsersRoot.appendChild(testUsersLabel);

    for (const u of TEST_USERS) {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "test-user-pill";
      pill.textContent = u.username + ": " + u.gmail + " / " + u.password;
      pill.addEventListener("click", () => {
        gmailInput.value = u.gmail;
        passwordInput.value = u.password;
        saveCreds();
        authStatus.textContent = "Filled credentials for " + u.username + " (" + u.gmail + ").";
        authStatus.style.color = "#94a3b8";
      });
      testUsersRoot.appendChild(pill);
    }

    async function sendRequest(ep, paramInputs, bodyInput, resBox, resMeta, resPre, btn) {
      let targetPath = ep.path;
      for (const p of ep.params) {
        const val = encodeURIComponent((paramInputs[p.name]?.value || "").trim());
        targetPath = targetPath.replace(":" + p.name, val);
      }

      const headers = {};
      const gmail = gmailInput.value.trim();
      const password = passwordInput.value;
      if (gmail) headers["x-user-email"] = gmail;
      if (password) headers["x-user-password"] = password;

      const options = { method: ep.method, headers };

      if (ep.body !== null) {
        headers["Content-Type"] = "application/json";
        if (ep.useAuthInBody && gmail && password) {
          try {
            const parsed = JSON.parse(bodyInput.value || "{}");
            parsed.gmail = gmail;
            parsed.password = password;
            bodyInput.value = JSON.stringify(parsed, null, 2);
          } catch {}
        }
        options.body = bodyInput.value;
      }

      btn.disabled = true;
      const started = performance.now();
      try {
        const response = await fetch(targetPath, options);
        const ms = Math.round(performance.now() - started);
        const text = await response.text();
        let formatted = text;
        try {
          formatted = JSON.stringify(JSON.parse(text), null, 2);
        } catch {}

        resBox.classList.add("visible");
        resMeta.innerHTML = "";
        const statusSpan = document.createElement("span");
        statusSpan.className = response.ok ? "ok" : "fail";
        statusSpan.textContent = "HTTP " + response.status + " " + response.statusText;
        resMeta.appendChild(statusSpan);
        resMeta.appendChild(document.createTextNode(" • " + ms + " ms • " + ep.method + " " + targetPath));
        resPre.textContent = formatted;
      } catch (err) {
        resBox.classList.add("visible");
        resMeta.textContent = "Request failed";
        resPre.textContent = err.message;
      } finally {
        btn.disabled = false;
      }
    }

    testAuthBtn.addEventListener("click", async () => {
      const gmail = gmailInput.value.trim();
      const password = passwordInput.value;
      testAuthBtn.disabled = true;
      authStatus.textContent = "Checking credentials...";
      try {
        const res = await fetch("/api/auth/check", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(gmail ? { "x-user-email": gmail } : {}),
            ...(password ? { "x-user-password": password } : {}),
          },
          body: JSON.stringify({ gmail, password }),
        });
        const data = await res.json();
        if (res.ok) {
          authStatus.textContent = "Authenticated as " + (data.user?.email || gmail) + " (user_id: " + (data.user?.user_id ?? "?") + ")";
          authStatus.style.color = "#22c55e";
        } else {
          authStatus.textContent = "Auth failed (" + res.status + "): " + (data.message || "Invalid credentials");
          authStatus.style.color = "#ef4444";
        }
      } catch (err) {
        authStatus.textContent = "Auth error: " + err.message;
        authStatus.style.color = "#ef4444";
      } finally {
        testAuthBtn.disabled = false;
      }
    });

    const groups = [...new Set(ENDPOINTS.map((e) => e.group))];
    for (const group of groups) {
      const heading = document.createElement("h2");
      heading.className = "group-title";
      heading.textContent = group;
      root.appendChild(heading);

      for (const ep of ENDPOINTS.filter((e) => e.group === group)) {
        const card = document.createElement("section");
        card.className = "card";

        const head = document.createElement("div");
        head.className = "card-head";

        const info = document.createElement("div");
        info.className = "route-info";

        const badge = document.createElement("span");
        badge.className = "badge " + ep.method;
        badge.textContent = ep.method;

        const pathEl = document.createElement("span");
        pathEl.className = "path";
        pathEl.textContent = ep.path;

        const summaryEl = document.createElement("span");
        summaryEl.textContent = ep.summary;

        info.append(badge, pathEl, summaryEl);

        const sendBtn = document.createElement("button");
        sendBtn.type = "button";
        sendBtn.textContent = "Send Request";

        head.append(info, sendBtn);
        card.appendChild(head);

        const desc = document.createElement("p");
        desc.className = "desc";
        desc.textContent = ep.description;
        card.appendChild(desc);

        const paramInputs = {};
        if (ep.params.length > 0) {
          const grid = document.createElement("div");
          grid.className = "params-grid";
          for (const p of ep.params) {
            const wrap = document.createElement("div");
            const lbl = document.createElement("label");
            lbl.textContent = ":" + p.name + " — " + p.description;
            const inp = document.createElement("input");
            inp.value = p.example;
            paramInputs[p.name] = inp;
            wrap.append(lbl, inp);
            grid.appendChild(wrap);
          }
          card.appendChild(grid);
        }

        let bodyInput = null;
        if (ep.body !== null) {
          const lbl = document.createElement("label");
          lbl.textContent = "Request Body (JSON)";
          bodyInput = document.createElement("textarea");
          bodyInput.value = JSON.stringify(ep.body, null, 2);
          card.append(lbl, bodyInput);
        }

        const resBox = document.createElement("div");
        resBox.className = "res-box";
        const resMeta = document.createElement("div");
        resMeta.className = "res-meta";
        const resPre = document.createElement("pre");
        resBox.append(resMeta, resPre);
        card.appendChild(resBox);

        sendBtn.addEventListener("click", () =>
          sendRequest(ep, paramInputs, bodyInput, resBox, resMeta, resPre, sendBtn)
        );

        root.appendChild(card);
      }
    }
  </script>
</body>
</html>`);
});

export default router;
