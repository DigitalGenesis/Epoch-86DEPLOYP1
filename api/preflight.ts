export default function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body ?? {});
  const target = String(body.target ?? "").trim();
  const repository = String(body.repository ?? "").trim();
  const branch = String(body.branch ?? "").trim();
  const provider = String(body.provider ?? "").trim();
  const errors: string[] = [];
  if (!/^[A-Za-z0-9][A-Za-z0-9._-]{1,62}$/.test(target)) errors.push("Enter a target name using 2–63 letters, numbers, dots, underscores, or hyphens.");
  if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repository)) errors.push("Enter a GitHub repository in owner/name format.");
  if (!branch) errors.push("Enter a source branch.");
  if (!["vercel", "railway"].includes(provider)) errors.push("Select a supported provider.");
  const plan = {
    status: errors.length ? "needs_input" : "ready_for_review",
    target: target || null,
    source: repository ? { provider: "github", repository, branch } : null,
    deploymentProvider: provider || null,
    checks: {
      targetName: errors.some(x => x.startsWith("Enter a target")) ? "failed" : "passed",
      sourceRepository: errors.some(x => x.startsWith("Enter a GitHub")) ? "failed" : "passed",
      branch: errors.some(x => x.startsWith("Enter a source")) ? "failed" : "passed",
      provider: errors.some(x => x.startsWith("Select a supported")) ? "failed" : "passed"
    },
    errors,
    nextSteps: errors.length ? ["Correct the fields marked by the validation errors.", "Run preflight again."] : [
      "Review the target and source repository.",
      "Approve provider execution separately.",
      provider === "railway" ? "Only after approval, provision the single application service; leave database and worker disabled." : "After approval, connect the source and trigger a production deployment.",
      "Verify the live application and health endpoint."
    ],
    execution: "not_started",
    resourceChanges: "none"
  };
  return res.status(errors.length ? 422 : 200).json(plan);
}