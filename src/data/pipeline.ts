/**
 * Pipeline step definitions — single source of truth for the
 * infrastructure visualization.
 */

export interface PipelineLog {
  text: string;
  status?: "success" | "info" | "highlight";
}

export interface PipelineStep {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  command: string;
  logs: PipelineLog[];
  description: string;
  duration: string;
}

export const PIPELINE_STEPS: PipelineStep[] = [
  {
    id: "git",
    number: "01",
    title: "Git push",
    subtitle: "Trigger · GitHub",
    command: 'git commit -m "feat: ship portfolio" && git push origin main',
    logs: [
      { text: "Enumerating objects: 8, done.", status: "info" },
      { text: "Writing objects: 100% (8/8), 2.41 KiB", status: "info" },
      { text: "Pushed to origin/main — 8e3f91a", status: "success" },
      { text: "Webhook dispatched to GitHub Actions", status: "highlight" },
    ],
    description:
      "A push to main starts the workflow. No manual build step, no separate release checklist.",
    duration: "0.6s",
  },
  {
    id: "build",
    number: "02",
    title: "Build & test",
    subtitle: "GitHub Actions",
    command:
      "docker buildx build --platform linux/amd64,linux/arm64 -t ghcr.io/shameel/app:8e3f91a .",
    logs: [
      { text: "Typecheck and lint — 0 errors", status: "info" },
      { text: "Test suite — 42 passed", status: "info" },
      { text: "Multi-arch image pushed to GHCR", status: "success" },
      { text: "Release SBOM generated", status: "highlight" },
    ],
    description:
      "Actions validates the code, runs the tests, and publishes a container image for both architectures.",
    duration: "1.8s",
  },
  {
    id: "tunnel",
    number: "03",
    title: "Open the tunnel",
    subtitle: "Tailscale · WireGuard",
    command: "tailscale ping node-vaio",
    logs: [
      { text: "Joining tailnet with an ephemeral runner key", status: "info" },
      { text: "Resolving node-vaio — 100.84.192.12", status: "info" },
      { text: "WireGuard tunnel established — 18 ms", status: "success" },
      { text: "No public ports exposed", status: "highlight" },
    ],
    description:
      "The runner reaches the home cluster over an encrypted peer-to-peer tunnel, so nothing has to be exposed to the public internet.",
    duration: "0.9s",
  },
  {
    id: "k8s",
    number: "04",
    title: "Roll out",
    subtitle: "K3s · node-vaio",
    command: "kubectl rollout status deployment/portfolio -n prod",
    logs: [
      { text: "Rolling update started — 1 replica", status: "info" },
      { text: "Readiness probe passed", status: "info" },
      { text: "Traffic shifted — 0 s downtime", status: "success" },
      { text: "Deployment live on node-vaio", status: "highlight" },
    ],
    description:
      "K3s replaces the pod and waits for health checks before routing traffic. If the probe fails, the rollout stops.",
    duration: "2.1s",
  },
];

export const PIPELINE_TOTAL_DURATION = "5.4s";
