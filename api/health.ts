export default function handler(_req: any, res: any) {
  res.status(200).json({
    status: "ok",
    service: "epoch-deploy-console",
    worker: "disabled",
    database: "not_provisioned",
    providerExecution: "approval_gated"
  });
}