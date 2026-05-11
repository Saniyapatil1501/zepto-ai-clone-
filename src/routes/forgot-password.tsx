import { createFileRoute } from "@tanstack/react-router";
import { AuthShell } from "@/components/AuthShell";
export const Route = createFileRoute("/forgot-password")({ component: () => <AuthShell mode="forgot" /> });
