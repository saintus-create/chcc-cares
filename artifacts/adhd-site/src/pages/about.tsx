import { Layout } from "@/components/layout";
import { Container } from "@/components/container";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Info, Globe, Lightbulb, Heart } from "lucide-react";

const teamMembers = [
  { name: "Janette Lynch", title: "Senior Director", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?&fit=crop&w=280", initials: "JL" },
  { name: "Marcell Ziemann", title: "Designer", avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?&fit=crop&w=280", initials: "MZ" },
  { name: "Robert Palmer", title: "Software Engineer", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?&fit=crop&w=280", initials: "RP" },
];

const values = [
  { icon: Globe, title: "Global Perspective", desc: "We bring diverse international viewpoints to every project, ensuring our solutions work for everyone." },
  { icon: Lightbulb, title: "Innovation First", desc: "We constantly explore new technologies and approaches to stay ahead of the curve." },
  { icon: Heart, title: "Community Driven", desc: "Our open-source roots mean we give back and collaborate with the wider developer community." },
];

export default function About() {
  return (
    <Layout>
      {/* Page header */}
      <div className="bg-[#0d0d0d] border-b border-white/10">
        <Container className="py-10">
          <div className="inline-block border border-white/15 px-3 py-1 mb-3">
            <span className="t-body text-xs font-semibold uppercase tracking-widest">Our Story</span>
          </div>
          <h1 className="text-4xl font-bold text-white">About</h1>
          <p className="mt-2 t-sub text-base">We are a small passionate team.</p>
        </Container>
      </div>

      <div className="bg-[#121212]">
        <Container className="py-12">
          {/* Mission callout */}
          <div className="border-l-4 border-l-[#005ea2] bg-[#1a1a1a] border border-white/10 p-4 mb-12 flex items-start gap-3">
            <Info className="w-4 h-4 t-sub shrink-0 mt-0.5" />
            <p className="text-sm t-body leading-relaxed">
              Astroship is committed to open-source accessibility. All components follow{" "}
              <strong className="text-white">USWDS standards</strong> and{" "}
              <strong className="text-white">WCAG 2.1 AA accessibility guidelines</strong>.
            </p>
          </div>

          {/* Mission */}
          <div className="max-w-3xl mb-14">
            <h2 className="text-2xl font-bold text-white mb-3">
              Empowering the world with Astro.
            </h2>
            <p className="text-base t-sub leading-relaxed">
              We&apos;re a multi-cultural team from around the world! We come from
              diverse backgrounds, bringing different personalities, experiences
              and skills to the job. This is what makes our team so special.
            </p>
          </div>

          {/* Values */}
          <section aria-labelledby="values-heading" className="mb-14">
            <h2 id="values-heading" className="text-xs font-semibold uppercase tracking-widest t-muted mb-5">
              Our Values
            </h2>
            <div className="grid md:grid-cols-3 gap-px bg-white/5 border border-white/5">
              {values.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="bg-[#121212] p-6 hover:bg-[#1a1a1a] transition-colors"
                  data-testid={`card-value-${title.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <div className="w-8 h-8 bg-[#1e1e1e] border border-white/10 flex items-center justify-center mb-4">
                    <Icon className="w-4 h-4 t-body" aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-white text-base mb-2">{title}</h3>
                  <p className="text-sm t-sub leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="border-t border-white/10 mb-14" />

          {/* Team */}
          <section aria-labelledby="team-heading" className="pb-16 max-w-3xl">
            <div className="flex items-center justify-between mb-8">
              <h2 id="team-heading" className="text-2xl font-bold text-white">Meet the team</h2>
              <div className="border border-white/15 px-3 py-1">
                <span className="t-body text-xs font-semibold uppercase tracking-widest">
                  {teamMembers.length} Members
                </span>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {teamMembers.map((member) => (
                <div
                  key={member.name}
                  className="group"
                  data-testid={`card-team-${member.name.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <div className="border-2 border-white/10 group-hover:border-[#565c65] transition-colors mb-4 overflow-hidden w-36 h-36">
                    <Avatar className="w-36 h-36 rounded-none">
                      <AvatarImage
                        src={member.avatar}
                        alt={`Photo of ${member.name}`}
                        className="object-cover object-center rounded-none"
                      />
                      <AvatarFallback className="text-2xl font-bold bg-[#1e1e1e] t-body rounded-none">
                        {member.initials}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <h3 className="text-base font-semibold text-white">{member.name}</h3>
                  <p className="text-sm t-sub mt-0.5">{member.title}</p>
                  <div className="mt-2">
                    <span className="text-[10px] font-semibold uppercase tracking-widest t-sub border border-white/10 px-2 py-0.5">
                      Team Member
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Container>
      </div>
    </Layout>
  );
}
