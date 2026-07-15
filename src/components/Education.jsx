import education from "../data/education";
import SectionHeading from "./common/SectionHeading";
import TimelineItem from "./common/TimelineItem";

function Education() {
  return (
    <section
      id="education"
      className="py-24 bg-white"
    >
      <div className="max-w-6xl mx-auto px-8">

        <SectionHeading
          subtitle="EDUCATION"
          title="Academic Journey"
          description="My educational background and academic achievements that have built a strong foundation in Artificial Intelligence and Data Science."
        />

        <div className="relative">

          {education.map((item) => (
            <TimelineItem
              key={item.institute}
              title={item.degree}
              company={item.institute}
              location={item.location}
              score={item.score}
              duration={item.duration}
            />
          ))}

        </div>

      </div>
    </section>
  );
}

export default Education;