import { useState } from "react";
import { emailSchema, subscribeToNewsletter } from "@/lib/newsletter";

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
    <section className="bg-stone/50 px-6 py-20 text-center md:py-28">
      <h2 className="eyebrow">Letters from the House</h2>
      <p className="mx-auto mt-5 max-w-md font-serif text-2xl font-light md:text-3xl">Discover new collections, considered pieces and stories from COMMODVS.</p>
      <form onSubmit={submit} noValidate className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row">
        <label htmlFor="nl-email" className="sr-only">Email address</label>
        <input id="nl-email" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setState("idle"); }}
          placeholder="Email address" aria-invalid={state === "error"} aria-describedby="nl-msg"
          className="min-h-12 flex-1 border border-ink bg-transparent px-4 text-sm outline-none placeholder:text-muted-foreground" />
        <button className="btn btn-solid">Subscribe</button>
      </form>
      <p id="nl-msg" role="status" className="mt-4 min-h-5 text-xs">
        {state === "error" && <span className="text-destructive">Please enter a valid email address.</span>}
        {state === "demo" && <span className="text-muted-foreground">Thank you. This is a preview — no mailing list is connected yet, so your email was not saved.</span>}
      </p>
    </section>
  );
}
