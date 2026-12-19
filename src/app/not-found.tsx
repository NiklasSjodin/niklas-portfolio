import type { Metadata } from "next";
import { Home } from "lucide-react";
import { Button } from "@/components/Button";
import { NotFoundContent } from "@/components/NotFoundContent";
import { siteSeason } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  const seasonal = siteSeason === "christmas";

  return (
    <NotFoundContent
      headingId="not-found-heading"
      title={
        seasonal ? (
          <>
            <span className="seasonal">This page is out delivering presents.</span>
            <span className="unseasonal">That page isn&rsquo;t here.</span>
          </>
        ) : (
          <>That page isn&rsquo;t here.</>
        )
      }
      description="The link may be wrong, or the page may have moved. Try the home page, or pick a project below."
      actions={
        <>
          <Button href="/">
            Home
            <Home aria-hidden size={16} />
          </Button>
          <Button href="/projects" variant="secondary">
            Projects
          </Button>
        </>
      }
    />
  );
}
