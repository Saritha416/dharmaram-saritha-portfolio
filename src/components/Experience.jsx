import experience from "../data/experience";
import SectionHeading from "./common/SectionHeading";
import TimelineItem from "./common/TimelineItem";

function Experience() {
  return (
    <section
      id="experience"
      className="py-24 bg-gradient-to-b from-slate-50 to-white"
    >
      <div className="max-w-6xl mx-auto px-8">

        <SectionHeading
          subtitle="EXPERIENCE"
          title="Internship Experience"
          description="Practical industry experience gained through internships, AI projects, and continuous learning."
        />

        <div className="relative">

          {experience.map((item) => (
            <TimelineItem
              key={item.company}
              title={item.role}
              company={item.company}
              duration={item.duration}
              description={item.description}
            />
          ))}

        </div>

      </div>
    </section>
  );
}

export default Experience;