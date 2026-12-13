import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { HomepageContent } from "@/components/Homepage";

/**
 * Font sample: the exact current homepage, header and footer included,
 * set in Quicksand instead of Lexend Deca. The Cinzel logo is unchanged.
 * The body class is removed on unmount, so every other page stays in
 * Lexend Deca. Linked discreetly from the footer for comparison.
 */
export const Route = createFileRoute("/sample-quicksand")({
  head: () => ({
    meta: [
      { title: "Sample Homepage (Quicksand) | COMMODVS" },
      {
        name: "description",
        content: "The COMMODVS homepage set in Quicksand, for type comparison.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SampleQuicksand,
});

function SampleQuicksand() {
  useEffect(() => {
    document.body.classList.add("font-sample-quicksand");
    return () => {
      document.body.classList.remove("font-sample-quicksand");
    };
  }, []);

  return (
    <>
      <HomepageContent />
      <p className="fixed bottom-4 left-4 z-50 bg-ink px-3 py-2 text-xs text-paper shadow-lg">
        Sample homepage · Quicksand ·{" "}
        <Link to="/" className="underline underline-offset-4">
          Compare with Lexend Deca
        </Link>
      </p>
    </>
  );
}
