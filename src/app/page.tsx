import { ArrowRight, Calendar, MapPin, Users, Target, Trophy, Clock, Globe } from "lucide-react";
import { Button, Section, Rule, Container, MouseSound } from "@/components/ui/core";
import { cn } from "@/lib/cn";

export default function Home() {
  return (
    <main className="min-h-screen">
      <MouseSound />
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-background/80 backdrop-blur-sm border-b border-foreground px-6 py-4 flex justify-between items-center">
        <span className="font-serif text-xl font-medium tracking-tighter uppercase">Founders & Capital</span>
        <div className="hidden md:flex gap-8 items-center text-xs uppercase tracking-widest font-medium">
          <a href="#thesis" className="hover:underline">The Thesis</a>
          <a href="#pitch" className="hover:underline">Pitching</a>
          <a href="#agenda" className="hover:underline">Agenda</a>
          <a href="#pricing" className="hover:underline">Tickets</a>
          <Button variant="primary" className="py-2 px-4 text-xs">Apply</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <Section className="pt-48 pb-24 flex flex-col items-start min-h-screen justify-center">
        <Container>
          <div className="relative">
            <div className="absolute -top-12 left-0 w-12 h-12 border-2 border-foreground flex items-center justify-center">
              <div className="w-4 h-4 bg-foreground" />
            </div>
            <h1 className="text-7xl md:text-8xl lg:text-[10rem] leading-[0.85] font-serif tracking-tighter mb-8">
              FOUNDERS<br />& CAPITAL
            </h1>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mt-12">
            <p className="text-xl md:text-2xl max-w-xl font-serif-body leading-relaxed">
              Where the most ambitious founders meet decisive capital.
              An intimate, high-signal gathering for the next generation of builders.
            </p>

            <div className="flex flex-col gap-4 text-sm font-mono tracking-tight">
              <div className="flex items-center gap-2">
                <Calendar size={16} strokeWidth={1.5} />
                <span>NOVEMBER 18–19, 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} strokeWidth={1.5} />
                <span>THE GREAT HALL, MUMBAI</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mt-16">
            <Button variant="primary">Apply to Pitch</Button>
            <Button variant="secondary">Get Invited</Button>
          </div>
        </Container>
        <div className="absolute bottom-0 left-0 w-full">
          <Rule weight="ultra" />
        </div>
      </Section>

      {/* The Thesis */}
      <Section id="thesis" className="bg-muted/30">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] block mb-8">01 / THE THESIS</span>
              <h2 className="text-5xl md:text-6xl font-serif leading-tight mb-12">
                The signal is in the room. Not on the screen.
              </h2>
            </div>
            <div className="space-y-8 text-lg font-serif-body leading-relaxed text-muted-foreground">
              <p>
                In an era of endless digital noise, the most significant deployments of capital still happen across a table. Founders & Capital was built on the belief that real momentum is born from physical proximity and unscripted conversation.
              </p>
              <p>
                We have stripped away the startup-bro theater of traditional conferences. No bean bags. No buzzwords. Only high-conviction founders and investors who understand that the future is built by those who show up.
              </p>
              <div className="pt-8 border-l-4 border-foreground pl-8 italic text-foreground text-2xl">
                &ldquo;Selectivity is our only metric. We don&apos;t want the most people; we want the right people.&rdquo;
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Rule weight="thick" />

      {/* Highlights */}
      <Section>
        <Container>
          <span className="text-xs font-mono uppercase tracking-[0.2em] block mb-16 text-center">02 / CORE EXPERIENCE</span>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-foreground">
            {[
              { title: "Curated Pitches", desc: "20 hand-selected startups pitching to a closed room of 80 pre-qualified investors.", icon: Target },
              { title: "Closed-Door Matchmaking", desc: "Private sessions facilitated by our team to ensure the right conversations happen.", icon: Users },
              { title: "Mastermind Dinners", desc: "Deep-dining networking where the real deals are discussed over long tables.", icon: Globe },
              { title: "Fireside Strategy", desc: "No fluff keynotes. Only raw strategy sessions with those who have scaled to 100M+.", icon: Clock },
              { title: "High-Signal Network", desc: "180 founders. 80 investors. Zero noise. Pure focus on capital and growth.", icon: Trophy },
              { title: "Capital Deployment", desc: "Our goal is simple: $50M+ in committed capital discussions by the end of Day 2.", icon: ArrowRight },
            ].map((item, i) => (
              <div key={i} className="group p-12 border-r border-b border-foreground hover:bg-foreground hover:text-background transition-colors duration-100">
                <item.icon size={32} strokeWidth={1} className="mb-8" />
                <h3 className="text-2xl font-serif mb-4 uppercase tracking-tight">{item.title}</h3>
                <p className="font-serif-body text-muted-foreground group-hover:text-background/80 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Stats / Inverted Section */}
      <Section inverted className="texture-inverted-lines">
        <Container className="text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-24">
            <div>
              <span className="text-8xl md:text-9xl font-serif block mb-4 italic">180</span>
              <span className="text-xs font-mono uppercase tracking-widest opacity-60">Selected Founders</span>
            </div>
            <div>
              <span className="text-8xl md:text-9xl font-serif block mb-4 italic">80</span>
              <span className="text-xs font-mono uppercase tracking-widest opacity-60">Qualified Investors</span>
            </div>
            <div>
              <span className="text-8xl md:text-9xl font-serif block mb-4 italic">$50M+</span>
              <span className="text-xs font-mono uppercase tracking-widest opacity-60">Target Deployment</span>
            </div>
          </div>
        </Container>
      </Section>

      {/* Speakers */}
      <Section id="speakers">
        <Container>
          <span className="text-xs font-mono uppercase tracking-[0.2em] block mb-16">03 / VOICES OF CAPITAL</span>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Siddharth Verma", role: "Partner, Sequoia India", img: "SV" },
              { name: "Ananya Nair", role: "MD, Peak XV", img: "AN" },
              { name: "Vikram Sethi", role: "Founding Partner, Accel", img: "VS" },
              { name: "Rohan Kapoor", role: "CEO, Matrix Partners", img: "RK" },
              { name: "Meera Joshi", role: "General Partner, Elevation", img: "MJ" },
              { name: "Arjun Das", role: "MD, Lightspeed India", img: "AD" },
              { name: "Sanya Gupta", role: "Partner, Nexus Venture", img: "SG" },
              { name: "Kabir Singh", role: "CEO, Blume Ventures", img: "KS" },
            ].map((speaker, i) => (
              <div key={i} className="group">
                <div className="aspect-[3/4] bg-muted mb-6 border border-foreground grayscale hover:grayscale-0 transition-all duration-300 flex items-center justify-center relative overflow-hidden">
                  <span className="text-6xl font-serif opacity-20 group-hover:scale-110 transition-transform duration-300">{speaker.img}</span>
                  <div className="absolute inset-0 border-0 group-hover:border-[8px] border-foreground transition-all duration-100" />
                </div>
                <h4 className="text-xl font-serif uppercase">{speaker.name}</h4>
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mt-1">{speaker.role}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Rule weight="ultra" />

      {/* Pitching Section */}
      <Section id="pitch" className="bg-muted/10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative aspect-square border-2 border-foreground p-12 flex flex-col justify-between">
              <div className="text-xs font-mono uppercase tracking-widest">Application Open</div>
              <div className="text-[15rem] leading-none font-serif absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 italic">P</div>
              <div className="space-y-6 relative z-10">
                <h3 className="text-4xl font-serif leading-tight">THE ARENA</h3>
                <p className="font-serif-body text-lg text-muted-foreground">
                  20 minutes. 10 slides. One room of the most decisive capital in the country. This isn&apos;t a demo day. It&apos;s a boardroom pitch.
                </p>
                <ul className="space-y-4 font-mono text-xs uppercase tracking-wider">
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-foreground" /> Series A to Series C focus</li>
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-foreground" /> Pre-qualified cap tables only</li>
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-foreground" /> Full deck review required</li>
                </ul>
              </div>
              <Button variant="primary" className="w-full">Submit Your Pitch Deck</Button>
            </div>
            <div className="space-y-12">
              <span className="text-xs font-mono uppercase tracking-[0.2em] block">04 / THE PROCESS</span>
              <h2 className="text-5xl font-serif leading-tight">Rigorous selection.<br />Compounded value.</h2>
              <div className="space-y-8">
                {[
                  { step: "01", title: "Review", desc: "Our investment committee reviews every deck for traction, team, and thesis." },
                  { step: "02", title: "Interview", desc: "Shortlisted founders undergo a 30-minute deep dive with our curators." },
                  { step: "03", title: "Selection", desc: "20 founders are invited to the main stage. 160 are invited as VIP attendees." },
                ].map((item, i) => (
                  <div key={i} className="flex gap-8 items-start">
                    <span className="text-4xl font-serif italic text-muted-foreground/30">{item.step}</span>
                    <div>
                      <h4 className="text-xl font-serif uppercase mb-2">{item.title}</h4>
                      <p className="font-serif-body text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Testimonials */}
      <Section className="border-y-2 border-foreground">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-6xl font-serif text-muted-foreground/20 block mb-8">“</span>
            <blockquote className="text-3xl md:text-4xl lg:text-5xl font-serif italic leading-tight mb-12">
              The density of high-signal conversations was unlike anything I&apos;ve experienced in Mumbai. We closed our Series B lead within three weeks of the event.
            </blockquote>
            <cite className="not-italic flex flex-col items-center gap-2">
              <span className="text-xl font-serif uppercase">Rohan Malhotra</span>
              <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Founder, NexaScale</span>
            </cite>
          </div>
        </Container>
      </Section>

      {/* Pricing */}
      <Section id="pricing">
        <Container>
          <div className="text-center mb-24">
            <span className="text-xs font-mono uppercase tracking-[0.2em] block mb-4">05 / JOIN THE CONCLAVE</span>
            <h2 className="text-6xl font-serif italic">The Invitation</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-foreground">
            {[
              { type: "Founder Pass", price: "₹45,000", features: ["2 Day Access", "Matchmaking App", "Networking Lunch", "Selected Sessions"] },
              { type: "Investor Pass", price: "₹1,20,000", features: ["Full Access", "Investor Lounge", "Private Dealbook", "Mastermind Dinner"], featured: true },
              { type: "Pitch Slot", price: "₹2,50,000", features: ["20min Stage Pitch", "Private Boardroom", "Founder Concierge", "Full Media Kit"] },
            ].map((tier, i) => (
              <div
                key={i}
                className={cn(
                  "p-12 flex flex-col items-start transition-all duration-100 border-r border-foreground last:border-r-0",
                  tier.featured ? "bg-foreground text-background" : "bg-background text-foreground hover:bg-foreground hover:text-background"
                )}
              >
                <h3 className="text-xs font-mono uppercase tracking-widest mb-8">{tier.type}</h3>
                <span className="text-5xl font-serif mb-12">{tier.price}</span>
                <ul className="space-y-4 mb-16 flex-grow">
                  {tier.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm font-serif-body">
                      <div className={cn("w-1 h-1", tier.featured ? "bg-background" : "bg-foreground group-hover:bg-background")} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={tier.featured ? "secondary" : "primary"}
                  className={cn("w-full", tier.featured && "border-background text-background hover:bg-background hover:text-foreground")}
                >
                  Request Invite
                </Button>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Final CTA */}
      <Section inverted className="texture-grid text-center">
        <Container>
          <h2 className="text-7xl md:text-9xl font-serif italic mb-12 tracking-tighter">BUILD THE FUTURE.</h2>
          <p className="text-xl md:text-2xl font-serif-body max-w-2xl mx-auto mb-16 opacity-80">
            Applications close October 15, 2026. <br />Limited to 260 total participants.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-6">
            <Button variant="secondary" className="border-background text-background hover:bg-background hover:text-foreground">Apply to Pitch</Button>
            <Button variant="secondary" className="border-background text-background hover:bg-background hover:text-foreground">Get Investor Invite</Button>
          </div>
        </Container>
      </Section>

      {/* Footer */}
      <footer className="py-12 px-6 md:px-12 border-t border-foreground flex flex-col md:flex-row justify-between items-center gap-8 text-xs font-mono uppercase tracking-widest">
        <span>&copy; 2026 Founders & Capital</span>
        <div className="flex gap-12">
          <a href="#" className="hover:underline">Privacy</a>
          <a href="#" className="hover:underline">Terms</a>
          <a href="#" className="hover:underline">Contact</a>
        </div>
        <div className="flex gap-4">
          <a href="#" className="hover:underline italic font-serif text-lg lowercase tracking-normal">Instagram</a>
          <a href="#" className="hover:underline italic font-serif text-lg lowercase tracking-normal">X</a>
        </div>
      </footer>
    </main>
  );
}
