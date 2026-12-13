import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { HomepageContent } from "@/components/Homepage";

/**
 * Font sample: the exact current homepage, header and footer included,
 * set in Poppins instead of Lexend Deca. The Cinzel logo is unchanged.
 * The body class is removed on unmount, so every other page stays in
 * Lexend Deca. Linked discreetly from the footer for comparison.
 */
export const Route = createFileRoute("/sample-quicksand")({
  head: () => ({
    meta: [
      { title: "Sample Homepage (Poppins) | COMMODVS" },
      {
        name: "description",
        content: "The COMMODVS homepage set in Poppins, for type comparison.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SamplePoppins,
});

function SamplePoppins() {
  useEffect(() => {
    document.body.classList.add("font-sample-poppins");
    return () => {
      document.body.classList.remove("font-sample-poppins");
    };
  }, []);

  return (
    <>
      <HomepageContent />
      <p className="fixed bottom-4 left-4 z-50 bg-ink px-3 py-2 text-xs text-paper shadow-lg">
        Sample homepage · Poppins ·{" "}
        <Link to="/" className="underline underline-offset-4">
          Compare with Lexend Deca
        </Link>
      </p>
    </>
  );
}
