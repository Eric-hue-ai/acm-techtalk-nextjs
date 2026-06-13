import Image from "next/image";

interface SpeakerCardProps {
  name: string;
  designation: string;
  bio: string;
  imageUrl: string;
}

export default function SpeakerCard({ name, designation, bio, imageUrl }: SpeakerCardProps) {
  return (
    <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-2xl overflow-hidden shadow-[var(--card-shadow)] text-center transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:shadow-sky-500/10 hover:border-[var(--color-primary)]">
      <div className="w-36 h-36 mx-auto mt-8 mb-4 rounded-full overflow-hidden border-4 border-[var(--bg-alt)]">
        <Image 
          src={imageUrl} 
          alt={name} 
          width={150} 
          height={150} 
          className="w-full h-full object-cover"
          unoptimized // using external unoptimized UI Avatars for demo
        />
      </div>
      <div className="px-8 pb-8">
        <h3 className="text-2xl font-bold mb-1">{name}</h3>
        <p className="text-[var(--color-primary)] font-semibold text-sm mb-4">{designation}</p>
        <p className="text-[var(--text-muted)] text-sm">{bio}</p>
      </div>
    </div>
  );
}
