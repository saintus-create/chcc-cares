import { Link } from "wouter";

const footerNav = [
  {
    heading: "Pages",
    links: [
      { label: "Safety Data", href: "/" },
      { label: "Research Studies", href: "/studies" },
      { label: "Abuse Potential", href: "/abuse-potential" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Data Sources",
    links: [
      { label: "FDA FAERS Q1 2024", href: "https://www.fda.gov/drugs/questions-and-answers-fdas-adverse-event-reporting-system-faers", external: true },
      { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/", external: true },
      { label: "ClinicalTrials.gov", href: "https://clinicaltrials.gov/", external: true },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Disclaimer", href: "#" },
      { label: "Accessibility", href: "#" },
      { label: "Privacy", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer
      className="border-t border-white/8"
      role="contentinfo"
      style={{ background: "linear-gradient(180deg, #0d0d0d 0%, #080808 100%)" }}
    >
      <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-10 md:py-14">
        {/* Top row */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 mb-10 md:mb-14">
          {/* Brand */}
          <div className="sm:col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1 h-5 bg-[#005ea2]" aria-hidden="true" />
              <span className="text-white font-bold text-sm tracking-wide">ADHD Safety Hub</span>
            </div>
            <p className="text-xs t-muted leading-relaxed max-w-xs">
              An independent clearinghouse presenting FDA FAERS adverse event data and
              peer-reviewed research on stimulant medication safety.
            </p>
            <p className="text-[10px] t-ghost mt-3 leading-relaxed">
              Not a substitute for medical advice. Data sourced from FDA FAERS Q1 2024.
            </p>
          </div>

          {/* Nav columns */}
          {footerNav.map((col) => (
            <div key={col.heading}>
              <h3 className="text-[10px] font-semibold tracking-widest uppercase t-muted mb-3">
                {col.heading}
              </h3>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {"external" in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs t-sub hover:text-white transition-colors no-underline"
                      >
                        {link.label} ↗
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-xs t-sub hover:text-white transition-colors no-underline"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/6 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-[11px] t-ghost">
            © 2024 ADHD Safety Hub. Data: FDA FAERS Q1 2024 · 169,640 reports · 18,048 drugs.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="https://www.fda.gov/drugs/questions-and-answers-fdas-adverse-event-reporting-system-faers"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] uppercase tracking-widest border border-[#005ea2]/40 text-[#73b3e7] px-2 py-0.5 no-underline hover:border-[#005ea2] transition-colors"
            >
              FDA
            </a>
            <span className="text-[11px] t-ghost">Public domain data</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
