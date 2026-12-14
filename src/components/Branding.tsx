const base = import.meta.env.BASE_URL;

function Download({ file, dark = false }: { file: string; dark?: boolean }) {
  return (
    <a
      href={`${base}branding/${file}`}
      download={file}
      className={`text-[0.8125rem] font-medium underline-offset-4 hover:underline ${
        dark ? "text-paper/80 hover:text-paper" : "text-ink/70 hover:text-ink"
      }`}
    >
      Download SVG
    </a>
  );
}

function Tile({
  dark = false,
  label,
  file,
  children,
}: {
  dark?: boolean;
  label: string;
  file: string;
  children: React.ReactNode;
}) {
  return (
    <figure className={dark ? "bg-ink text-paper" : "border border-border bg-paper text-ink"}>
      <div className="flex min-h-56 items-center justify-center px-8 py-14">{children}</div>
      <figcaption
        className={`flex items-center justify-between gap-4 px-6 py-4 text-[0.8125rem] ${
          dark ? "border-t border-paper/15 text-paper/70" : "border-t border-border text-ink/60"
        }`}
      >
        <span>{label}</span>
        <Download file={file} dark={dark} />
      </figcaption>
    </figure>
  );
}

function Wordmark({ est = false }: { est?: boolean }) {
  return (
    <span className="inline-flex flex-col items-center leading-none">
      <span className="font-logo text-4xl font-semibold tracking-[0.2em] pl-[0.2em] md:text-5xl">
        COMMODVS
      </span>
      {est && (
        <span className="mt-3 text-[0.625rem] tracking-[0.42em] pl-[0.42em]">EST. MMXXIII</span>
      )}
    </span>
  );
}

const shortForms = [
  {
    name: "Option A. CDMS horizontal",
    note: "Letterspaced, for chest marks, labels, packaging and wide spaces.",
    file: "cdms-horizontal",
    mark: (
      <span className="font-logo text-6xl font-semibold tracking-[0.28em] pl-[0.28em]">CDMS</span>
    ),
  },
  {
    name: "Option B. CDMS stacked",
    note: "Reads at favicon and avatar size, now the site favicon.",
    file: "cdms-stacked",
    recommended: true,
    mark: (
      <span className="flex h-44 w-44 flex-col items-center justify-center border border-current">
        <span className="font-logo text-5xl font-semibold leading-[1.05] tracking-[0.12em] pl-[0.12em]">
          CD
        </span>
        <span className="font-logo text-5xl font-semibold leading-[1.05] tracking-[0.12em] pl-[0.12em]">
          MS
        </span>
      </span>
    ),
  },
  {
    name: "Option C. CDMS in a circle",
    note: "For seals, buttons, hangtags and stamps.",
    file: "cdms-circle",
    mark: (
      <span className="flex h-44 w-44 items-center justify-center rounded-full border border-current">
        <span className="font-logo text-3xl font-semibold tracking-[0.18em] pl-[0.18em]">CDMS</span>
      </span>
    ),
  },
  {
    name: "Option D. CDMS with rule",
    note: "For documents, receipts and quiet sign-offs.",
    file: "cdms-rule",
    mark: (
      <span className="inline-flex flex-col items-center">
        <span className="font-logo text-6xl font-semibold tracking-[0.28em] pl-[0.28em]">CDMS</span>
        <span className="mt-4 h-px w-40 bg-current" />
      </span>
    ),
  },
];

export function BrandingPage() {
  return (
    <section className="mx-auto max-w-[1600px] px-6 py-16 md:px-16 md:py-24">
      <p className="eyebrow text-muted-foreground">The House of COMMODVS</p>
      <h1 className="display mt-5 text-5xl md:text-6xl">Branding</h1>
      <p className="body-copy mt-7 max-w-2xl text-muted-foreground">
        The house marks, in black and in white. The Cinzel wordmark is final and is never redrawn,
        stretched or recoloured. CDMS is the short form, for places the full name cannot go.
      </p>

      <h2 className="display mt-20 text-3xl">Primary wordmark</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Tile label="COMMODVS, black on white" file="commodvs-black.svg">
          <Wordmark />
        </Tile>
        <Tile dark label="COMMODVS, white on black" file="commodvs-white.svg">
          <Wordmark />
        </Tile>
      </div>

      <h2 className="display mt-20 text-3xl">Wordmark with EST. MMXXIII</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Tile label="Lockup, black on white" file="commodvs-est-black.svg">
          <Wordmark est />
        </Tile>
        <Tile dark label="Lockup, white on black" file="commodvs-est-white.svg">
          <Wordmark est />
        </Tile>
      </div>

      <h2 className="display mt-20 text-3xl">Short form: CDMS</h2>
      <p className="body-copy mt-4 max-w-2xl text-muted-foreground">
        Four options in the same Cinzel lettering. Option B, the stacked mark, is the
        recommendation: it stays legible at sixteen pixels, so it is now the site favicon.
        Option A is the companion for wide spaces.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {shortForms.map((option) => (
          <div key={option.file}>
            <div className="grid gap-6 sm:grid-cols-2">
              <Tile label={`${option.name}, black`} file={`${option.file}-black.svg`}>
                {option.mark}
              </Tile>
              <Tile dark label={`${option.name}, white`} file={`${option.file}-white.svg`}>
                {option.mark}
              </Tile>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {option.recommended && (
                <span className="font-medium text-ink">Recommended. </span>
              )}
              {option.note}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-20 grid gap-12 md:grid-cols-3">
        <section>
          <h2 className="display text-3xl">Colour</h2>
          <div className="mt-6 flex gap-4">
            <div>
              <div className="h-20 w-20 border border-border bg-ink" />
              <p className="mt-3 text-sm">House Black</p>
              <p className="text-sm text-muted-foreground">#111111</p>
            </div>
            <div>
              <div className="h-20 w-20 border border-border bg-paper" />
              <p className="mt-3 text-sm">House White</p>
              <p className="text-sm text-muted-foreground">#FFFFFF</p>
            </div>
          </div>
          <p className="body-copy mt-5 text-muted-foreground">
            Black and white only. The shadow wordmark in the footer is white at twenty percent on
            black, and that is the one exception.
          </p>
        </section>
        <section>
          <h2 className="display text-3xl">Type</h2>
          <p className="font-logo mt-6 text-3xl font-semibold tracking-[0.14em]">Cinzel</p>
          <p className="body-copy mt-2 text-muted-foreground">Wordmark and CDMS only.</p>
          <p className="mt-6 text-3xl font-light">Poppins</p>
          <p className="body-copy mt-2 text-muted-foreground">
            Everything else: headlines light, body regular, labels medium.
          </p>
        </section>
        <section>
          <h2 className="display text-3xl">Usage</h2>
          <ul className="body-copy mt-6 list-disc space-y-3 pl-5 text-muted-foreground">
            <li>Clear space around every mark: the height of the C, on all sides.</li>
            <li>Never stretch, outline, shadow or recolour a mark.</li>
            <li>Black on light, white on dark. No other pairing.</li>
            <li>Full wordmark first. CDMS only where space demands it.</li>
            <li>No patch, no bulky logo on the garment. The cut is the logo.</li>
          </ul>
        </section>
      </div>
    </section>
  );
}
