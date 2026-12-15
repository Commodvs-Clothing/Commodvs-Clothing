const base = import.meta.env.BASE_URL;

function Download({ file, dark = false }: { file: string; dark?: boolean }) {
  const pngFile = file.replace(/\.svg$/, ".png");
  const linkClass = `font-medium underline-offset-4 hover:underline ${
    dark ? "text-paper/80 hover:text-paper" : "text-ink/70 hover:text-ink"
  }`;
  return (
    <span className="flex shrink-0 items-center gap-2 text-[0.8125rem]">
      <span>Download</span>
      <a href={`${base}branding/${file}`} download={file} className={linkClass}>
        SVG
      </a>
      <a href={`${base}branding/${pngFile}`} download={pngFile} className={linkClass}>
        PNG
      </a>
    </span>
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

const cinzel = "Cinzel, 'Trajan Pro', serif";

function InterlockMark() {
  return (
    <svg viewBox="0 0 340 190" className="h-36 w-auto" role="img" aria-label="CMDS interlock mark">
      <g transform="skewX(-7)" fill="currentColor" fontFamily={cinzel} fontWeight="600">
        <text x="18" y="132" fontSize="118">C</text>
        <text x="82" y="118" fontSize="118">M</text>
        <text x="178" y="132" fontSize="118">D</text>
        <text x="252" y="118" fontSize="118">S</text>
      </g>
    </svg>
  );
}

function VMark() {
  return (
    <svg viewBox="0 0 240 200" className="h-40 w-auto" role="img" aria-label="V mark with nested C">
      <g stroke="currentColor" strokeWidth="3">
        <line x1="28" y1="22" x2="28" y2="178" />
        <line x1="212" y1="22" x2="212" y2="178" />
      </g>
      <g fill="currentColor" fontFamily={cinzel} fontWeight="600" textAnchor="middle">
        <text x="120" y="178" fontSize="176">V</text>
        <text x="120" y="92" fontSize="58">C</text>
      </g>
    </svg>
  );
}

function ColumnStackMark() {
  return (
    <svg viewBox="0 0 200 360" className="h-56 w-auto" role="img" aria-label="CMDS column stack mark">
      <g stroke="currentColor" strokeWidth="3">
        <line x1="35" y1="18" x2="165" y2="18" />
        <line x1="35" y1="30" x2="165" y2="30" />
        <line x1="35" y1="330" x2="165" y2="330" />
        <line x1="35" y1="342" x2="165" y2="342" />
      </g>
      <g fill="currentColor" fontFamily={cinzel} fontWeight="600" textAnchor="middle" fontSize="62">
        <text x="100" y="102">C</text>
        <text x="100" y="172">M</text>
        <text x="100" y="242">D</text>
        <text x="100" y="312">S</text>
      </g>
    </svg>
  );
}

function MirroredMMark() {
  return (
    <svg viewBox="0 0 360 200" className="h-36 w-auto" role="img" aria-label="Mirrored M mark with C and S">
      <g fill="currentColor" fontFamily={cinzel} fontWeight="600" textAnchor="middle">
        <text x="42" y="140" fontSize="76">C</text>
        <text x="318" y="140" fontSize="76">S</text>
        <text x="148" y="152" fontSize="132">M</text>
        <text x="212" y="152" fontSize="132" transform="translate(424 0) scale(-1 1)">M</text>
      </g>
    </svg>
  );
}

const cmdsForms = [
  {
    name: "Option E. CMDS interlock",
    note: "Letters overlapped into one mark with a slight slant, recognised before it is read. The recommended primary short form: chest mark, patch, button, zip pull.",
    file: "cmds-interlock",
    recommended: true,
    mark: <InterlockMark />,
  },
  {
    name: "Option F. The V mark",
    note: "The Roman V from the name, C nested inside, column lines at the sides. The ultra-short form for favicon and hardware, paired with the interlock.",
    file: "cmds-v-mark",
    recommended: true,
    mark: <VMark />,
  },
  {
    name: "Option G. CMDS column stack",
    note: "Letters carved down a column, rules for capital and base. For labels, packaging and hangtags.",
    file: "cmds-column-stack",
    mark: <ColumnStackMark />,
  },
  {
    name: "Option H. Mirrored M",
    note: "Two M forms back to back as an arch, C and S as the curves at the sides. The most decorative direction.",
    file: "cmds-mirrored-m",
    mark: <MirroredMMark />,
  },
];

const shortForms = [
  {
    name: "Option A. CMDS horizontal",
    note: "Letterspaced, for chest marks, labels, packaging and wide spaces.",
    file: "cmds-horizontal",
    mark: (
      <span className="font-logo text-6xl font-semibold tracking-[0.28em] pl-[0.28em]">CMDS</span>
    ),
  },
  {
    name: "Option B. CMDS stacked",
    note: "Reads at favicon and avatar size. This stacked CMDS design, CM over DS, is the site favicon.",
    file: "cmds-stacked",
    recommended: false,
    mark: (
      <span className="flex h-44 w-44 flex-col items-center justify-center border border-current">
        <span className="font-logo text-5xl font-semibold leading-[1.05] tracking-[0.12em] pl-[0.12em]">
          CM
        </span>
        <span className="font-logo text-5xl font-semibold leading-[1.05] tracking-[0.12em] pl-[0.12em]">
          DS
        </span>
      </span>
    ),
  },
  {
    name: "Option C. CMDS in a circle",
    note: "For seals, buttons, hangtags and stamps.",
    file: "cmds-circle",
    mark: (
      <span className="flex h-44 w-44 items-center justify-center rounded-full border border-current">
        <span className="font-logo text-3xl font-semibold tracking-[0.18em] pl-[0.18em]">CMDS</span>
      </span>
    ),
  },
  {
    name: "Option D. CMDS with rule",
    note: "For documents, receipts and quiet sign-offs.",
    file: "cmds-rule",
    mark: (
      <span className="inline-flex flex-col items-center">
        <span className="font-logo text-6xl font-semibold tracking-[0.28em] pl-[0.28em]">CMDS</span>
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
        stretched or recoloured. The short form is CMDS, the consonants of COMMODVS in order, for
        places the full name cannot go. All options stay below for comparison until the house settles the mark.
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

      <h2 className="display mt-20 text-3xl">Short form: CMDS explorations</h2>
      <p className="body-copy mt-4 max-w-2xl text-muted-foreground">
        Four directions built as marks, not typed letters. The recommendation is the pairing:
        Option E, the interlock, as the primary short form, with Option F, the V mark, as the
        ultra-short form for favicon and hardware. The site favicon is the stacked design in
        CMDS, CM over DS, until the house gives its verdict on the mark.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {cmdsForms.map((option) => (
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

      <h2 className="display mt-20 text-3xl">Earlier options: CMDS</h2>
      <p className="body-copy mt-4 max-w-2xl text-muted-foreground">
        The first four options, kept for comparison and removed once the mark is settled.
        Option B, the stacked design, is the site favicon, rearranged to CMDS: CM over DS.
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
          <p className="body-copy mt-2 text-muted-foreground">Wordmark and short-form marks only.</p>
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
            <li>Full wordmark first. The short form only where space demands it.</li>
            <li>No patch, no bulky logo on the garment. The cut is the logo.</li>
          </ul>
        </section>
      </div>
    </section>
  );
}
