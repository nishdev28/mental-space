import { ExternalLink } from "./Icons";

export function Footer() {
  return (
    <footer
      id="footer"
      className="border-t border-cream/20 bg-plum px-4 pb-[calc(7rem+env(safe-area-inset-bottom))] pt-12 text-cream sm:px-6 sm:pb-10 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_.7fr_.7fr_1fr]">
          <div>
            <p className="feature-heading text-cream">Thought Pudding</p>
            <p className="mt-3 max-w-xs text-sm leading-6">
              Online therapy across India.
            </p>
          </div>
          <nav aria-label="Legal">
            <p className="text-sm font-bold">Legal</p>
            <div className="mt-3 grid text-sm">
              <a
                className="flex min-h-11 items-center hover:underline"
                href="#top"
              >
                Privacy Policy
              </a>
              <a
                className="flex min-h-11 items-center hover:underline"
                href="#top"
              >
                Terms and Conditions
              </a>
              <a
                className="flex min-h-11 items-center hover:underline"
                href="#top"
              >
                Cookie Policy
              </a>
            </div>
          </nav>
          <nav aria-label="Social">
            <p className="text-sm font-bold">Connect</p>
            <div className="mt-3 grid text-sm">
              <a
                className="flex min-h-11 items-center hover:underline"
                href="mailto:hello@thoughtpudding.com"
              >
                Contact
              </a>
              <a
                className="flex min-h-11 items-center hover:underline"
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
              <a
                className="flex min-h-11 items-center gap-1 hover:underline"
                href="https://substack.com"
                target="_blank"
                rel="noreferrer"
              >
                Substack{" "}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </nav>
          <div className="border-l border-cream/25 pl-5">
            <p className="text-sm font-bold">Crisis support</p>
            <p className="mt-3 text-sm leading-6">
              <strong>Tele-MANAS: <a href="tel:14416" className="underline">14416</a></strong>
              <br />
              For mental health support in India. If you are in immediate danger, call emergency services.
            </p>
          </div>
        </div>
        <p className="mt-10 border-t border-cream/20 pt-5 text-xs">
          © 2026 Thought Pudding. Online therapy across India.
        </p>
      </div>
    </footer>
  );
}
