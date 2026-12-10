import React from "react";
import { PageHero, Reveal, tiltHandlers } from "../components/ui.jsx";
import { IMG, WHY_CORE, MILESTONES } from "../data.js";
import { useSEO } from "../hooks/useSEO.js";

export default function AboutUs() {
  useSEO({
    title: "About Us",
    description: "Core Support Care has been supporting people with disability in Greater Sydney since 2018. Learn about our story, values and why families choose us.",
    path: "/about-us",
  });

  return (
    <>
      <PageHero eyebrow="Our Story" title="About Core Support Care" img={IMG.about} color="var(--sky)">
        <p>Proudly serving our participants across the states.</p>
      </PageHero>

      <section className="cdc-section">
        <div className="cdc-shell">
          <Reveal className="cdc-section-head">
            <h2>Our Story – Core Support Care</h2>
          </Reveal>
          <Reveal style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: 760, margin: "0 auto" }}>
            <p style={{ color: "var(--ink-soft)", fontSize: "1.05rem" }}>
              Every meaningful journey begins with a vision, and ours began with a passion for making a difference in people’s lives.
            </p>
            <p style={{ color: "var(--ink-soft)", fontSize: "1.05rem" }}>
              Our journey in the care and disability support sector started many years ago, built on a shared vision, strong partnerships and a genuine commitment to helping people live with dignity, independence and choice.
            </p>
            <p style={{ color: "var(--ink-soft)", fontSize: "1.05rem" }}>
              With determination, experience, resilience and passion that inspired us from the beginning, Core Support Care was born.
            </p>
            <p style={{ color: "var(--ink-soft)", fontSize: "1.05rem" }}>
              We believe that everyone deserves the opportunity to live a meaningful life, make their own choices and reach their full potential, regardless of their abilities or circumstances.
            </p>
            <p style={{ color: "var(--ink-soft)", fontSize: "1.05rem" }}>
              At Core Support Care, we are committed to providing compassionate, person-centred support that recognises every individual as unique. We work alongside participants, families and their support networks to understand their needs, respect their choices and develop support that reflects their personal goals and aspirations.
            </p>
            <p style={{ color: "var(--ink-soft)", fontSize: "1.05rem" }}>
              Our services are designed to promote independence, build confidence, encourage participation and create opportunities for people to enjoy life on their own terms.
            </p>
            <p style={{ color: "var(--ink-soft)", fontSize: "1.05rem" }}>
              We are more than just a support provider. We are a team driven by compassion, understanding and the belief that even the smallest support can make a meaningful difference.
            </p>
            <p style={{ color: "var(--ink-soft)", fontSize: "1.05rem" }}>
              Our journey has taught us that setbacks do not define us; our determination to keep moving forward does.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="cdc-section">
        <div className="cdc-shell" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "center" }}>
          <Reveal>
            <img src={IMG.aboutStory} alt="Core Support Care participants and staff together" style={{ borderRadius: "1.3rem", width: "100%", height: 380, objectFit: "cover" }} />
          </Reveal>
          <Reveal style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <p style={{ color: "var(--ink-soft)", fontSize: "1.02rem" }}>
              We are an NDIS provider dedicated to offering a range of
              services tailored to meet the diverse needs of our participants.
            </p>
            <p style={{ color: "var(--ink-soft)", fontSize: "1.02rem" }}>
              Honesty and integrity are at the core of Core Support Care's
              operations and values. We are committed to transparency and building
              trust with every participant and their families.
            </p>
            <p style={{ color: "var(--ink-soft)", fontSize: "1.02rem" }}>
              Our approach ensures that all interactions are genuine and respectful,
              fostering a community of trust and reliability. Our commitment to
              delighting our participants is unwavering.
            </p>
            <p style={{ color: "var(--ink-soft)", fontSize: "1.02rem" }}>
              We strive to exceed expectations by providing service with a smile
              and going the extra mile to ensure satisfaction, and we listen to
              feedback to continuously improve our services.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="cdc-section">
        <div className="cdc-shell">
          <Reveal className="cdc-section-head" style={{ maxWidth: 760 }}>
            <span className="cdc-script">Our Journey</span>
            <h2><span style={{ color: "var(--purple)" }}>Compassionate care, Meaningful Support.</span><br /><span style={{ color: "var(--sky)" }}>Empowering lives</span></h2>
            <p>Delivering person-centred support across Greater Sydney from day one</p>
          </Reveal>
          <div className="cdc-timeline">
            {MILESTONES.map((m, i) => (
              <div className="cdc-timeline-item" key={m.label}>
                <Reveal as="div" className="cdc-timeline-card" style={{ transitionDelay: `${i * 60}ms` }}>
                  <span className="cdc-timeline-year">{m.label}</span>
                  <h3>{m.title}</h3>
                  <p>{m.desc}</p>
                </Reveal>
                <div className="cdc-timeline-dot" />
                <div className="cdc-timeline-spacer" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cdc-section" style={{ background: "var(--graybg)" }}>
        <div className="cdc-shell">
          <Reveal className="cdc-section-head">
            <span className="cdc-script">Why Core</span>
            <h2>Why families choose us</h2>
          </Reveal>
          <div className="cdc-feature-grid">
            {WHY_CORE.map((f) => (
              <Reveal as="div" className="cdc-feature-card" key={f.title} {...tiltHandlers(5)}>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
