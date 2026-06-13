import FadeIn from "./FadeIn";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">About The Event</h2>
            <div className="h-1 w-16 bg-[var(--color-primary)] mx-auto rounded-full"></div>
          </div>
        </FadeIn>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <FadeIn delay={200}>
            <div className="text-lg text-[var(--text-muted)] space-y-6">
              <p>
                ACM TechTalk 2026 is the premier flagship event hosted by the Association for Computing Machinery (ACM) Student Chapter at AJCE. Our mission is to bridge the gap between academic learning and industry innovation.
              </p>
              <p>
                Over two action-packed days, attendees will experience groundbreaking keynotes, interactive technical workshops, and unparalleled networking opportunities with leading software engineers, researchers, and tech pioneers.
              </p>
            </div>
          </FadeIn>
          
          <div className="grid grid-cols-2 gap-6">
            <FadeIn delay={300}>
              <div className="h-full bg-[var(--card-bg)] border border-[var(--border-color)] p-8 rounded-2xl shadow-[var(--card-shadow)] text-center transition-transform hover:-translate-y-2">
                <h3 className="text-5xl font-extrabold text-[var(--color-primary)] mb-2">500+</h3>
                <p className="font-semibold text-[var(--text-muted)] text-lg">Attendees</p>
              </div>
            </FadeIn>
            <FadeIn delay={400}>
              <div className="h-full bg-[var(--card-bg)] border border-[var(--border-color)] p-8 rounded-2xl shadow-[var(--card-shadow)] text-center transition-transform hover:-translate-y-2">
                <h3 className="text-5xl font-extrabold text-[var(--color-primary)] mb-2">10+</h3>
                <p className="font-semibold text-[var(--text-muted)] text-lg">Tech Sessions</p>
              </div>
            </FadeIn>
            <FadeIn delay={500}>
              <div className="bg-[var(--card-bg)] border border-[var(--border-color)] p-8 rounded-2xl shadow-[var(--card-shadow)] text-center transition-transform hover:-translate-y-2 col-span-2">
                <h3 className="text-5xl font-extrabold text-[var(--color-primary)] mb-2">3</h3>
                <p className="font-semibold text-[var(--text-muted)] text-lg">Keynote Speakers</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
