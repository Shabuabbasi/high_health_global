import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <Link href="/" aria-label="High Health Global home">
        <Logo />
      </Link>
      <p className="eyebrow mt-10">Error 404</p>
      <h1 className="mt-2 text-3xl">Page not found</h1>
      <p className="mt-3 max-w-md text-muted">
        The page you requested does not exist or has been moved.
      </p>
      <div className="mt-6 flex gap-3">
        <ButtonLink href="/products">Explore Catalogue</ButtonLink>
        <ButtonLink href="/" variant="outline">
          Home
        </ButtonLink>
      </div>
    </div>
  );
}
