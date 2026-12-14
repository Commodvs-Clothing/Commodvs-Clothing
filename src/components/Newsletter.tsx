import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { emailSchema, subscribeToNewsletter } from "@/lib/newsletter";

/** Footer newsletter. No mailing list is connected yet; say so honestly. */
export function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "demo">("idle");
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailSchema.safeParse(email).success) return setState("error");
    await subscribeToNewsletter(email);
    setState("demo");
  };
  return (
    <div>
      <h3 className="text-[0.9375rem] font-medium">Letters from the House</h3>
      <p className="mt-3 max-w-sm text-[0.8125rem] leading-relaxed text-paper/70">
        New silhouettes, Imperial releases and the thinking behind the cut. Occasionally, never
        loudly.
      </p>
      <form onSubmit={submit} noValidate className="mt-6 flex max-w-md items-stretch">
        <label htmlFor="nl-email" className="sr-only">
          Email address
        </label>
        <input
          id="nl-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setState("idle");
          }}
          placeholder="Email address"
          aria-invalid={state === "error"}
          aria-describedby="nl-msg"
          className="min-h-12 flex-1 border-b border-paper/50 bg-transparent px-1 text-[0.8125rem] text-paper outline-none placeholder:text-paper/50 focus:border-paper"
        />
        <button
          type="submit"
          aria-label="Subscribe"
          className="flex w-12 items-center justify-center bg-paper text-ink transition-colors hover:bg-stone"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.25} />
        </button>
      </form>
      <p id="nl-msg" role="status" className="mt-3 min-h-5 text-xs text-paper/70">
        {state === "error" && "Please enter a valid email address."}
        {state === "demo" &&
          "Thank you. This is a preview, no mailing list is connected yet, so your email was not saved."}
      </p>
    </div>
  );
}
