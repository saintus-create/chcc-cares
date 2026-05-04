import { Layout } from "@/components/layout";
import { Container } from "@/components/container";
import {
  FlaskConical,
  AlertTriangle,
  ShieldCheck,
  Users,
  BarChart3,
  Info,
  TrendingDown,
  Activity,
} from "lucide-react";

const comparatorTable = [
  {
    class: "Amphetamine Prodrug",
    compound: "Lisdexamfetamine (LDX)",
    schedule: "CII",
    role: "Test Compound",
    strength: "Attenuated (therapeutic); Equivalent (supratherapeutic)",
    strengthColor: "text-[#73b3e7]",
  },
  {
    class: "Prescription Amphetamine",
    compound: "D-Amphetamine (IR)",
    schedule: "CII",
    role: "Positive Control",
    strength: "Baseline Reinforcer (High Liability)",
    strengthColor: "t-body",
  },
  {
    class: "Illicit Methamphetamine",
    compound: 'Methamphetamine, "Crank"',
    schedule: "CII",
    role: "Indirect Comparator",
    strength: "Greater Reinforcing Strength",
    strengthColor: "t-sub",
  },
  {
    class: "Illicit Cocaine",
    compound: "Cocaine",
    schedule: "CII",
    role: "Indirect Comparator",
    strength: "Equal or Greater Reinforcing Strength",
    strengthColor: "t-sub",
  },
  {
    class: "Lower-Risk Rx Stimulant",
    compound: "Diethylpropion",
    schedule: "CIV",
    role: "Low-Liability Comparator",
    strength: "Lower Liking Score Benchmark",
    strengthColor: "t-muted",
  },
];

const keyTakeaways = [
  {
    icon: TrendingDown,
    title: "Therapeutic dose — attenuated signal",
    desc: "LDX 100 mg produced subjective liking scores not statistically different from diethylpropion (Schedule IV) and significantly lower than D-amphetamine 40 mg in the HAP study.",
  },
  {
    icon: Activity,
    title: "Supratherapeutic dose — dose ceiling identified",
    desc: "At 150 mg (50% above therapeutic equivalent), liking scores converged with D-amphetamine 40 mg. This dose-response ceiling is used to set scheduling and risk management boundaries.",
  },
  {
    icon: ShieldCheck,
    title: "LDX ≠ meth or cocaine in HAP context",
    desc: "LDX is benchmarked against D-amphetamine, not methamphetamine or cocaine. D-amphetamine itself demonstrates lower self-administration rates than meth or cocaine in preclinical models.",
  },
  {
    icon: Users,
    title: "Treatment for stimulant dependence",
    desc: "LDX has been investigated as a treatment for both cocaine and methamphetamine dependence — underscoring its lower intrinsic abuse potential relative to those illicit targets.",
  },
];

const realWorldStats = [
  {
    metric: "1.73 – 4.55",
    label: "Odds ratio for dosing deviation",
    desc: "LDX patients had consistently lower odds of deviating from the recommended once-daily dosing regimen compared to other long-acting ADHD stimulants",
    favorable: true,
  },
  {
    metric: "Comparable",
    label: "Discontinuation rates — ADHD+SUD patients",
    desc: "ADHD patients with a history of Substance Use Disorder on LDX showed comparable discontinuation and adverse event profiles to those without SUD",
    favorable: true,
  },
  {
    metric: "~25%",
    label: "Patient misuse upper bound",
    desc: "Up to a quarter of ADHD patients may misuse medications, often linked to high sensation-seeking or comorbid recreational substance use",
    favorable: false,
  },
];

export default function AbusePotential() {
  return (
    <Layout>
      {/* Page header */}
      <div className="hero-depth border-b border-white/10">
        <Container className="py-12 md:py-20">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block border border-white/15 px-3 py-1 mb-3">
              <span className="t-body text-xs font-semibold tracking-wide">
                Human Abuse Potential (HAP) Study Analysis
              </span>
            </div>
            <h1 className="text-2xl md:text-4xl font-bold text-white">
              LDX Abuse Potential: Dose-Dependent Risk Profile
            </h1>
            <p className="mt-3 text-sm md:text-base t-sub leading-relaxed">
              Rigorous double-blind, randomized crossover HAP studies place lisdexamfetamine (LDX /
              Vyvanse) in context against D-amphetamine, illicit stimulants, and real-world
              patient behavior. The findings reveal a critical dose-dependent distinction between
              therapeutic and supratherapeutic abuse liability.
            </p>
          </div>
        </Container>
      </div>

      {/* Dose dependency */}
      <section className="border-b border-white/8" aria-labelledby="dose-heading">
        <Container className="py-8 md:py-14">
          <div className="mb-6 md:mb-8 text-center">
            <div className="inline-block border border-white/15 px-3 py-1 mb-3 md:mb-4">
              <span className="t-sub text-xs font-semibold tracking-wide">
                Dose-Dependent Findings
              </span>
            </div>
            <h2 id="dose-heading" className="text-2xl md:text-3xl font-bold text-white">
              Attenuation at Therapeutic / Equivalence at Supratherapeutic Dose
            </h2>
            <p className="mt-2 md:mt-3 text-sm md:text-base t-sub max-w-2xl leading-relaxed mx-auto">
              HAP studies used the Drug Rating Questionnaire-Subject Liking Scale in a cohort with
              history of stimulant abuse. Findings diverge sharply by dose.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-px bg-white/5">
            {/* 100mg panel */}
            <div className="compare-panel-depth p-5 md:p-8">
              <div className="flex items-center gap-3 mb-5 md:mb-6">
                <div className="w-2 h-10 bg-[#005ea2] shrink-0" style={{ boxShadow: "0 0 8px rgba(0,94,162,0.6)" }} aria-hidden="true" />
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-white">LDX 100 mg</h3>
                  <p className="text-xs t-muted tracking-wide">Therapeutic-equivalent dose</p>
                </div>
              </div>

              <div className="space-y-3 md:space-y-4 mb-5 md:mb-6">
                <div className="flex items-start gap-3 border border-[#005ea2]/30 bg-[#005ea2]/5 p-3.5 md:p-4" style={{ boxShadow: "inset 0 1px 0 rgba(0,94,162,0.15)" }}>
                  <ShieldCheck className="w-4 h-4 text-[#73b3e7] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-white mb-1">
                      Significantly lower than D-amphetamine 40 mg
                    </p>
                    <p className="text-xs t-sub leading-relaxed">
                      Subjects significantly favored D-amphetamine 40 mg over LDX 100 mg on the Subject Liking Scale.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border border-[#005ea2]/30 bg-[#005ea2]/5 p-3.5 md:p-4" style={{ boxShadow: "inset 0 1px 0 rgba(0,94,162,0.15)" }}>
                  <ShieldCheck className="w-4 h-4 text-[#73b3e7] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-white mb-1">
                      Statistically similar to diethylpropion (Schedule IV)
                    </p>
                    <p className="text-xs t-sub leading-relaxed">
                      LDX 100 mg liking scores were not statistically different from diethylpropion HCl — a Schedule IV low-liability stimulant.
                    </p>
                  </div>
                </div>
              </div>

              {/* Visual bar */}
              <div className="space-y-2 text-xs t-muted">
                {[
                  { label: "LDX 100 mg",    pct: 38, barClass: "bar-blue-glow bg-[#005ea2]", valClass: "t-sub" },
                  { label: "Diethylpropion", pct: 35, barClass: "bg-[#005ea2]/60",           valClass: "t-sub" },
                  { label: "D-AMP 40 mg",   pct: 72, barClass: "bg-white/30",               valClass: "t-body" },
                ].map((b) => (
                  <div key={b.label} className="flex items-center gap-2">
                    <span className="w-24 md:w-28 shrink-0 text-[11px]">{b.label}</span>
                    <div className="flex-1 h-3 bg-black/40 overflow-hidden" style={{ boxShadow: "inset 0 1px 3px rgba(0,0,0,0.6)" }}>
                      <div className={`h-full ${b.barClass}`} style={{ width: `${b.pct}%` }} />
                    </div>
                    <span className={`w-10 text-right tabular-nums text-[11px] ${b.valClass}`}>~{b.pct}%</span>
                  </div>
                ))}
              </div>
              <p className="mt-2 text-[10px] t-ghost italic">
                Illustrative relative liking scores — not exact published VAS values
              </p>
            </div>

            {/* 150mg panel */}
            <div className="compare-panel-depth p-5 md:p-8" style={{ background: "linear-gradient(160deg, #0e0e0e 0%, #0b0b0b 100%)" }}>
              <div className="flex items-center gap-3 mb-5 md:mb-6">
                <div className="w-2 h-10 bg-white/25 shrink-0" aria-hidden="true" />
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-white">LDX 150 mg</h3>
                  <p className="text-xs t-muted tracking-wide">Supratherapeutic dose (+50% above equivalent)</p>
                </div>
              </div>

              <div className="space-y-3 md:space-y-4 mb-5 md:mb-6">
                <div className="flex items-start gap-3 border border-white/10 bg-white/3 p-3.5 md:p-4" style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)" }}>
                  <AlertTriangle className="w-4 h-4 t-sub shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-white mb-1">
                      Liking scores statistically equivalent to D-amphetamine 40 mg
                    </p>
                    <p className="text-xs t-sub leading-relaxed">
                      The protective attenuation breaks down at 150 mg. Abuse-related liking scores converged with the Schedule II positive control.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border border-white/10 bg-white/3 p-3.5 md:p-4" style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)" }}>
                  <AlertTriangle className="w-4 h-4 t-sub shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-white mb-1">
                      Significantly higher than placebo — confirms potent abuse signal
                    </p>
                    <p className="text-xs t-sub leading-relaxed">
                      This supratherapeutic ceiling is used to establish scheduling and risk management strategy, not to characterize ordinary therapeutic use.
                    </p>
                  </div>
                </div>
              </div>

              {/* Visual bar */}
              <div className="space-y-2 text-xs t-muted">
                {[
                  { label: "LDX 150 mg",  pct: 70, barClass: "bg-white/30", valClass: "t-body" },
                  { label: "D-AMP 40 mg", pct: 72, barClass: "bg-white/30", valClass: "t-body" },
                  { label: "Placebo",     pct: 12, barClass: "bg-white/10", valClass: "t-muted" },
                ].map((b) => (
                  <div key={b.label} className="flex items-center gap-2">
                    <span className="w-24 md:w-28 shrink-0 text-[11px]">{b.label}</span>
                    <div className="flex-1 h-3 bg-black/40 overflow-hidden" style={{ boxShadow: "inset 0 1px 3px rgba(0,0,0,0.6)" }}>
                      <div className={`h-full ${b.barClass}`} style={{ width: `${b.pct}%` }} />
                    </div>
                    <span className={`w-10 text-right tabular-nums text-[11px] ${b.valClass}`}>~{b.pct}%</span>
                  </div>
                ))}
              </div>
              <p className="mt-2 text-[10px] t-ghost italic">
                Illustrative relative liking scores — not exact published VAS values
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2 max-w-4xl">
            <Info className="w-4 h-4 t-muted shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs t-muted leading-relaxed">
              HAP studies use subjects with a history of polysubstance or stimulant abuse — this
              is methodologically required. Results represent <em>maximum theoretical abuse liability</em>{" "}
              under conditions designed to maximize misuse potential, not ordinary clinical use.
            </p>
          </div>
        </Container>
      </section>

      {/* Comparator table */}
      <section className="bg-[#0d0d0d] border-b border-white/8" aria-labelledby="table-heading">
        <Container className="py-8 md:py-14">
          <div className="mb-6 md:mb-8 text-center">
            <div className="inline-block border border-white/15 px-3 py-1 mb-3 md:mb-4">
              <span className="t-sub text-xs font-semibold tracking-wide">
                Methodological Grouping
              </span>
            </div>
            <h2 id="table-heading" className="text-2xl md:text-3xl font-bold text-white">
              LDX vs. Prototypic and Illicit Stimulants
            </h2>
            <p className="mt-2 md:mt-3 text-sm md:text-base t-sub max-w-2xl leading-relaxed mx-auto">
              LDX's metrics are benchmarked against D-amphetamine — not methamphetamine or cocaine
              directly. D-amphetamine itself shows lower reinforcing strength than those illicit
              substances in preclinical models.
            </p>
          </div>

          {/* Mobile: card list. Desktop: table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm border-collapse" aria-label="Stimulant comparator table">
              <thead>
                <tr className="border-b border-white/10">
                  {["Stimulant Class", "Compound(s)", "Schedule", "HAP Role", "Reinforcing Strength vs. D-AMP"].map((h) => (
                    <th key={h} className="text-left py-3 px-4 text-xs font-semibold tracking-wide t-muted">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparatorTable.map((row, i) => (
                  <tr
                    key={row.compound}
                    className={`border-b border-white/5 ${i === 0 ? "bg-[#005ea2]/8" : "hover:bg-white/2"}`}
                  >
                    <td className="py-3.5 px-4 t-sub text-xs">{row.class}</td>
                    <td className="py-3.5 px-4 font-semibold text-white">{row.compound}</td>
                    <td className="py-3.5 px-4">
                      <span className="border border-white/15 px-2 py-0.5 text-xs font-mono t-body">
                        {row.schedule}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 t-sub text-xs">{row.role}</td>
                    <td className={`py-3.5 px-4 text-xs ${row.strengthColor}`}>{row.strength}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile card list */}
          <div className="md:hidden space-y-2">
            {comparatorTable.map((row, i) => (
              <div
                key={row.compound}
                className={`card-row-depth border border-white/5 p-4 ${i === 0 ? "border-[#005ea2]/30" : ""}`}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <p className="text-sm font-semibold text-white">{row.compound}</p>
                    <p className="text-[11px] t-sub mt-0.5">{row.class}</p>
                  </div>
                  <span className="border border-white/15 px-2 py-0.5 text-xs font-mono t-body shrink-0">
                    {row.schedule}
                  </span>
                </div>
                <p className="text-[11px] t-muted mb-1">{row.role}</p>
                <p className={`text-xs font-medium ${row.strengthColor}`}>{row.strength}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-start gap-2 max-w-4xl">
            <Info className="w-4 h-4 t-muted shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs t-muted leading-relaxed">
              Even at the highest tested dose (LDX 150 mg), abuse potential is established only as
              equivalent to D-amphetamine 40 mg — which itself shows meaningfully lower self-administration
              rates than methamphetamine or cocaine in preclinical research.
            </p>
          </div>
        </Container>
      </section>

      {/* Real-world population data */}
      <section className="border-b border-white/8" aria-labelledby="realworld-heading">
        <Container className="py-8 md:py-14">
          <div className="mb-6 md:mb-8 text-center">
            <div className="inline-block border border-white/15 px-3 py-1 mb-3 md:mb-4">
              <span className="t-sub text-xs font-semibold tracking-wide">
                Therapeutic vs. Abusing Population
              </span>
            </div>
            <h2 id="realworld-heading" className="text-2xl md:text-3xl font-bold text-white">
              HAP Lab Findings vs. Clinical Reality
            </h2>
            <p className="mt-2 md:mt-3 text-sm md:text-base t-sub max-w-2xl leading-relaxed mx-auto">
              HAP studies detect the theoretical maximum signal using the most vulnerable cohort.
              Administrative claims data from the real therapeutic population shows a markedly
              different picture.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-px bg-white/5 mb-6 md:mb-8">
            {realWorldStats.map((stat) => (
              <div key={stat.label} className="stat-card-depth p-4 md:p-6">
                <div className={`flex items-center gap-2 mb-1.5 ${stat.favorable ? "" : "opacity-70"}`}>
                  {stat.favorable ? (
                    <ShieldCheck className="w-4 h-4 text-[#73b3e7] shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 t-sub shrink-0" aria-hidden="true" />
                  )}
                  <span className="text-xl md:text-2xl font-bold text-white tabular-nums">{stat.metric}</span>
                </div>
                <p className="text-xs md:text-sm font-semibold text-[#e0e0e0] mb-1.5 md:mb-2">{stat.label}</p>
                <p className="text-[11px] md:text-xs t-muted leading-relaxed">{stat.desc}</p>
              </div>
            ))}
          </div>

          <div className="card-row-depth border border-white/8 p-4 md:p-6 max-w-4xl">
            <div className="flex items-start gap-3">
              <BarChart3 className="w-5 h-5 t-sub shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-sm md:text-base font-semibold text-white mb-2">
                  Why dosing deviation data matters
                </h3>
                <p className="text-sm t-sub leading-relaxed">
                  Administrative claims analyses comparing LDX against other long-acting stimulants (OROS
                  methylphenidate, long-acting amphetamine/dextroamphetamine) consistently found that LDX
                  patients had lower odds of taking multiple pills in quick succession to achieve a high C
                  <sub>max</sub>. This is direct evidence that the abuse-deterrent formulation strategy works
                  in practice: the absence of a rapid psychoactive rush removes the behavioral incentive for
                  dose escalation among patients.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Key takeaways */}
      <section className="bg-[#0d0d0d] border-b border-white/8" aria-labelledby="takeaway-heading">
        <Container className="py-8 md:py-14">
          <div className="mb-6 md:mb-8 text-center">
            <div className="inline-block border border-white/15 px-3 py-1 mb-3 md:mb-4">
              <span className="t-sub text-xs font-semibold tracking-wide">
                Evidence Summary
              </span>
            </div>
            <h2 id="takeaway-heading" className="text-2xl md:text-3xl font-bold text-white">
              What the HAP data establishes
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-px bg-white/5">
            {keyTakeaways.map((pt) => (
              <div key={pt.title} className="compare-panel-depth p-5 md:p-8">
                <div className="icon-box-depth w-8 h-8 border border-white/10 flex items-center justify-center mb-3 md:mb-4">
                  <pt.icon className="w-4 h-4 t-sub" aria-hidden="true" />
                </div>
                <h3 className="text-sm md:text-base font-semibold text-white mb-2">{pt.title}</h3>
                <p className="text-sm t-sub leading-relaxed">{pt.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Methodology note */}
      <section className="card-row-depth border-t border-white/8" aria-labelledby="method-heading">
        <Container className="py-8 md:py-10">
          <h2 id="method-heading" className="text-xs font-semibold tracking-wide t-muted mb-4">
            Methodology Note
          </h2>
          <div className="grid sm:grid-cols-3 gap-5 md:gap-4">
            {[
              {
                icon: FlaskConical,
                title: "Study design",
                desc: "Double-blind, randomized crossover. Subjects: history of polysubstance or stimulant abuse. Primary measure: Drug Rating Questionnaire-Subject Liking Scale.",
              },
              {
                icon: Users,
                title: "Why abuser cohorts?",
                desc: "Drug-naïve subjects cannot accurately discriminate subtle abuse-related effects. The experienced-user cohort is scientifically mandated to establish the theoretical maximum abuse signal.",
              },
              {
                icon: Info,
                title: "Interpretation",
                desc: "HAP findings guide scheduling decisions and risk management — they are not predictions of behavior in ordinary therapeutic populations, where different behavioral dynamics apply.",
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <div className="icon-box-depth w-7 h-7 border border-white/8 flex items-center justify-center shrink-0 mt-0.5">
                  <item.icon className="w-3.5 h-3.5 t-muted" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold t-body mb-1">{item.title}</p>
                  <p className="text-xs t-muted leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </Layout>
  );
}
