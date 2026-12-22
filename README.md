# EPOCH Deploy

EPOCH Deploy is the deployment control plane for independent target projects.

## Current hosting
- Console: Vercel
- Source: DigitalGenesis/Epoch-86DEPLOYP1
- Production branch: main
- API: /api/health and /api/preflight

## Phase 1 boundaries
- Project intake and deployment preflight are available in the web console.
- Provider execution is approval-gated.
- Railway resources, PostgreSQL, persistent storage, and the worker remain unprovisioned/disabled.
- The first target profile is EPOCH-86; connect its current GitHub source in the console before creating a deployment plan.

## Local development
The console is static HTML with Vercel serverless API handlers. No frontend package installation is required.
