# Azure Starter — Full-Stack Todo App

A minimal full-stack project for learning how to deploy real apps to Azure.
No frameworks, no build step — just enough to get something live and then
layer on Azure services one at a time.

```
azure-starter/
├── backend/          Express API (Node.js)
├── frontend/          Plain HTML/CSS/JS static site
└── .github/workflows/  CI/CD pipelines for both
```

## 1. Run it locally first

**Backend:**
```bash
cd backend
npm install
npm start
# API running at http://localhost:3000/api/todos
```

**Frontend:** just open `frontend/index.html` in your browser (or run a tiny
static server, e.g. `npx serve frontend`). It talks to `http://localhost:3000`
by default.

## 2. Deploy the backend to Azure App Service

1. Install the Azure CLI, then log in: `az login`
2. Create a resource group and an App Service plan + web app:
   ```bash
   az group create --name azure-starter-rg --location eastus
   az appservice plan create --name azure-starter-plan --resource-group azure-starter-rg --sku B1 --is-linux
   az webapp create --resource-group azure-starter-rg --plan azure-starter-plan \
     --name your-app-name --runtime "NODE:18-lts"
   ```
3. Deploy manually the first time to check everything works:
   ```bash
   cd backend
   az webapp up --name your-app-name --resource-group azure-starter-rg
   ```
4. Visit `https://your-app-name.azurewebsites.net/api/health` — you should see
   `{"status":"ok", ...}`.

## 3. Deploy the frontend to Azure Static Web Apps

Easiest path: in the Azure Portal, create a **Static Web App** resource and
connect it directly to your GitHub repo, pointing the app location at
`frontend`. Azure will generate its own GitHub Actions workflow file and a
matching secret automatically — you can delete
`.github/workflows/azure-deploy-frontend.yml` from this repo if you let Azure
generate its own, or keep this one and just paste in the token it gives you.

Once deployed, update `API_BASE` in `frontend/app.js` (or set
`window.API_BASE` before the script runs) to point at your live backend URL
instead of `localhost`.

## 4. Turn on CI/CD

For the backend workflow (`.github/workflows/azure-deploy-backend.yml`):
1. In the Azure Portal, go to your App Service → **Overview** → **Get publish profile** (downloads an XML file).
2. In your GitHub repo: **Settings → Secrets and variables → Actions → New repository secret**, name it `AZURE_WEBAPP_PUBLISH_PROFILE`, and paste in the file contents.
3. Edit `AZURE_WEBAPP_NAME` in the workflow file to match your app's name.
4. Push to `main` — the workflow deploys automatically.

## 5. Where to go next (matches the 6-week roadmap)

- **Week 3:** Swap the in-memory `todos` array in `backend/index.js` for
  Azure Database for PostgreSQL or Azure SQL Database. Add Azure Blob Storage
  if you want file uploads.
- **Week 4:** You already have this — the GitHub Actions workflows above.
- **Week 5:** Try converting one endpoint into a standalone Azure Function,
  and/or add a `Dockerfile` to the backend and deploy via Azure Container Apps.
- **Week 6:** Add Application Insights (one line of SDK setup) and move any
  secrets (DB connection strings, API keys) into Azure Key Vault instead of
  environment variables.
