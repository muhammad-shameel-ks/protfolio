/**
 * Pipeline step definitions — single source of truth for the
 * homelab deploy run shown in InfraFlow.
 */

export type LogStatus = "success" | "info" | "highlight";

export interface PipelineStep {
  id: string;
  title: string;
  subtitle: string;
  /** Wall-clock time shown for the job, in seconds (what a real run takes). */
  seconds: number;
  /** How long the on-page replay spends on this job, in ms. */
  replayMs: number;
  command: string;
  logs: { text: string; status?: LogStatus }[];
}

export const PIPELINE_STEPS: PipelineStep[] = [
  {
    id: "push",
    title: "Push",
    subtitle: "git push origin main",
    seconds: 2,
    replayMs: 1100,
    command: 'git commit -m "feat: optimize pipeline" && git push origin main',
    logs: [
      { text: "Counting objects: 8, done.", status: "info" },
      { text: "Writing objects: 100% (8/8), 2.41 KiB | 2.41 MiB/s", status: "info" },
      { text: "Pushed to origin/main (8e3f91a)", status: "success" },
      { text: "Webhook dispatched to GitHub Actions", status: "highlight" },
    ],
  },
  {
    id: "build",
    title: "Build & test",
    subtitle: "GitHub Actions",
    seconds: 48,
    replayMs: 2200,
    command: "docker buildx build -t ghcr.io/shameel/app:8e3f91a --push .",
    logs: [
      { text: "Lint + typecheck: 0 errors", status: "success" },
      { text: "Building multi-stage production image", status: "info" },
      { text: "Compressing layers, generating SBOM", status: "info" },
      { text: "Pushed ghcr.io/shameel/app:8e3f91a", status: "success" },
    ],
  },
  {
    id: "connect",
    title: "Connect",
    subtitle: "Tailscale / WireGuard",
    seconds: 1,
    replayMs: 1000,
    command: "tailscale up --authkey=$TS_EPHEMERAL && tailscale ping node-vaio",
    logs: [
      { text: "Ephemeral runner joined the tailnet", status: "info" },
      { text: "node-vaio reachable via DERP (blr)", status: "info" },
      { text: "Through CGNAT with zero public ports open", status: "success" },
      { text: "pong from node-vaio in 18ms", status: "success" },
    ],
  },
  {
    id: "deploy",
    title: "Deploy",
    subtitle: "K3s rolling update",
    seconds: 14,
    replayMs: 1700,
    command: "kubectl -n prod set image deploy/app app=ghcr.io/shameel/app:8e3f91a",
    logs: [
      { text: "Rolling update on node-vaio", status: "info" },
      { text: "New pod passed readiness probe", status: "info" },
      { text: "Old pod drained, 0 failed requests", status: "success" },
      { text: "deployment \"app\" successfully rolled out", status: "highlight" },
    ],
  },
];

export const TOTAL_SECONDS = PIPELINE_STEPS.reduce((s, x) => s + x.seconds, 0);
