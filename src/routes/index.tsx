import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Blank Website" }] }),
  component: Index,
});

function Index() {
  return <main className="min-h-screen bg-background" />;
}
