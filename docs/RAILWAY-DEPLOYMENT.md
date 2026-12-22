# Railway deployment configuration

This repository is prepared for a later Railway deployment. These files do not create a Railway project, service, database, volume, build, or deployment.

## Current deployment target

- Repository: `DigitalGenesis/Epoch-86DEPLOYP1`
- Branch: `phase-1/scaffold`
- Service: `epoch-api` (single application service)
- Build method: Dockerfile at the repository root
- Runtime: Node.js 22
- Container port: Railway-provided `PORT` (application fallback: 3000)
- Health check: `GET /health`
- Start command: `npm start`
- Worker: inactive placeholder; do not create a worker service yet
- Database: optional for this scaffold; no database service is included

## Configuration file

Railway reads the root `railway.toml` file for the Dockerfile builder, start command, health check, and restart policy.

The Dockerfile sets `HOST=0.0.0.0` so the API can accept traffic inside the container. Railway supplies the runtime `PORT`.

## Environment variables

| Variable | Initial value / handling |
| --- | --- |
| `NODE_ENV` | Set to `production` in the service |
| `HOST` | Set by the Dockerfile to `0.0.0.0` |
| `PORT` | Supplied by Railway; do not hard-code a production port |
| `DATABASE_URL` | Leave unset until a database is deliberately approved and provisioned |

Do not paste secrets into this repository. Add credentials later through Railway's service variables interface.

## Later manual setup (not performed)

1. Create or select the Railway project only when explicitly approved.
2. Add one service from this GitHub repository.
3. Select branch `phase-1/scaffold` and repository root as the service root.
4. Confirm Railway uses the root `railway.toml` and Dockerfile.
5. Review the service variables. Do not add `DATABASE_URL` until database provisioning is separately approved.
6. Review estimated resource usage and deployment settings before initiating the first deployment.
7. Only then, with explicit approval, trigger the initial deployment and verify `/health`.

## Resource boundary

Preparing or committing these source files does not launch anything on Railway. Do not provision PostgreSQL, create volumes, activate the worker, or trigger a deployment as part of this configuration step.
