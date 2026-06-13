import FadeIn from "./FadeIn";

export default function ScheduleSection() {
  const schedule = [
    {
      time: "09:00 AM",
      title: "Registration & Breakfast",
      description: "Check in, grab your badge, and enjoy some coffee before the keynote.",
    },
    {
      time: "10:00 AM",
      title: "Opening Keynote: The AI Revolution",
      description: "Speaker: Sarah Chen",
    },
    {
      time: "12:30 PM",
      title: "Networking Lunch",
      description: "Connect with peers and industry professionals.",
    },
    {
      time: "02:00 PM",
      title: "Workshop: Building Fast Web Apps",
      description: "Speaker: David Kim",
    },
    {
      time: "04:30 PM",
      title: "Closing Ceremony",
      description: "Awards, certificates, and final remarks.",
    },
  ];

  return (
    <section id="schedule" className="py-24 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Event Schedule</h2>
            <div className="h-1 w-16 bg-[var(--color-primary)] mx-auto rounded-full"></div>
          </div>
        </FadeIn>
        
        <div className="relative border-l-2 border-[var(--border-color)] ml-4 md:ml-0">
          {schedule.map((item, index) => (
            <FadeIn key={index} delay={index * 150}>
              <div className="mb-12 relative pl-8 md:pl-12 last:mb-0">
                {/* Timeline Dot */}
                <div className="absolute w-4 h-4 rounded-full bg-[var(--color-primary)] border-4 border-[var(--background)] -left-[9px] top-1"></div>
                
                <div className="text-xl font-bold text-[var(--color-primary)] mb-2">
                  {item.time}
                </div>
                <div className="bg-[var(--card-bg)] border border-[var(--border-color)] p-6 rounded-xl shadow-[var(--card-shadow)]">
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-[var(--text-muted)]">{item.description}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
