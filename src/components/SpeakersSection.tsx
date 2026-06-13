import SpeakerCard from "./SpeakerCard";
import FadeIn from "./FadeIn";

export default function SpeakersSection() {
  const speakers = [
    {
      name: "Sarah Chen",
      designation: "Senior AI Researcher, Google",
      bio: "Specializes in large language models and ethical AI development.",
      imageUrl: "https://ui-avatars.com/api/?name=Sarah+Chen&background=0D8ABC&color=fff&size=200",
    },
    {
      name: "David Kim",
      designation: "VP of Engineering, Vercel",
      bio: "Leading modern web architecture and performance optimization.",
      imageUrl: "https://ui-avatars.com/api/?name=David+Kim&background=2E7D32&color=fff&size=200",
    },
    {
      name: "Priya Sharma",
      designation: "Chief Cybersecurity Officer, CrowdStrike",
      bio: "Expert in cloud security and zero-trust architectures.",
      imageUrl: "https://ui-avatars.com/api/?name=Priya+Sharma&background=C62828&color=fff&size=200",
    },
  ];

  return (
    <section id="speakers" className="py-24 bg-[var(--bg-alt)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Meet Our Speakers</h2>
            <div className="h-1 w-16 bg-[var(--color-primary)] mx-auto rounded-full"></div>
          </div>
        </FadeIn>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {speakers.map((speaker, index) => (
            <FadeIn key={index} delay={index * 200}>
              <SpeakerCard {...speaker} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
