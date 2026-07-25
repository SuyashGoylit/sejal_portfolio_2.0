export default function SkillCloud({ skills }: { skills: string[] }) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {skills.map((skill, i) => (
        <span
          key={skill}
          className={`px-4 py-2 text-sm font-medium ${
            i % 2 === 0
              ? "bg-pink text-navy"
              : "bg-navy-muted text-pink-light"
          }`}
        >
          {skill}
        </span>
      ))}
    </div>
  );
}
