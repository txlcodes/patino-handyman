import type { Metadata } from "next";
import Image from "next/image";
import { ShieldCheck, Store, Handshake, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import { site, reasons } from "@/lib/site";

export const metadata: Metadata = {
  title: site.pageMeta.about.title,
  description: site.pageMeta.about.description,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About us"
        title="Reliable. Honest. Local."
        desc="Patiño Handyman Services is a family-run handyman company led by Arcenio Patiño, serving the Permian Basin with honest, one-on-one service."
      />

      <section className="container-x py-16 md:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="kicker">Who we are</span>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              One handyman, every trade, no runaround.
            </h2>
            <p className="mt-5 leading-relaxed text-bark">
              Patiño Handyman Services is owned and run by Arcenio Patiño — a local, family
              business built on being reliable, honest and local. Instead of juggling five
              different contractors for five different repairs, one call covers plumbing,
              electrical, drywall, painting, flooring, doors, windows and trim work.
            </p>
            <p className="mt-4 leading-relaxed text-bark">
              Every estimate is free and every job is handled personally — no call center, no
              rotating crew of strangers. Supporting this business supports a family right here
              in the community. Se habla español.
            </p>
            <ul className="mt-7 space-y-3.5">
              {[
                { icon: ShieldCheck, text: "Reliable, honest, local" },
                { icon: Store, text: "Free estimates, no pressure" },
                { icon: Handshake, text: "Personal, one-on-one service" },
                { icon: MapPin, text: site.address },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 font-semibold text-char">
                  <span className="bg-grad grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white">
                    <Icon size={16} />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <div className="grid gap-5">
              <div className="relative h-64 overflow-hidden rounded-lg">
                <Image
                  src="/images/ceiling-repair.jpg"
                  alt="Drywall and ceiling repair job"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div className="relative h-44 overflow-hidden rounded-lg">
                  <Image
                    src="/images/door-trim-work.jpg"
                    alt="Doors, windows and trim work"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-44 overflow-hidden rounded-lg">
                  <Image
                    src="/images/painting-supplies.jpg"
                    alt="Painting supplies for an interior job"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <div className="container-x">
          <Reveal>
            <span className="kicker">Our promise</span>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold md:text-4xl">
              What every customer can count on.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 90}>
                <div className="h-full rounded-lg border border-sand bg-linen p-6">
                  <h3 className="text-lg font-bold">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-bark">{r.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
