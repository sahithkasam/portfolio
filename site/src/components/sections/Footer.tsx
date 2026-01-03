import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <Container className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Sahith Kasam. Built with Next.js.
        </p>
        <p className="text-xs text-muted-foreground">
          Dark-first · Glass UI · Performance mindset
        </p>
      </Container>
    </footer>
  );
}
