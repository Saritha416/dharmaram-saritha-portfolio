import projects from "../data/projects";
import SectionHeading from "./common/SectionHeading";
import ProjectCard from "./common/ProjectCard";

function Projects() {
  const featuredProjects = projects.filter(
    (project) => project.featured
  );

  const otherProjects = projects.filter(
    (project) => !project.featured
  );

  return (
    <section
      id="projects"
      className="py-24 bg-gradient-to-b from-slate-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-8">

        <SectionHeading
          subtitle="PROJECTS"
          title="Projects"
          description="A collection of Artificial Intelligence, Machine Learning, Data Science, and Computer Vision projects showcasing my technical skills and practical experience."
        />

        {/* Featured */}

        <h3 className="text-3xl font-bold text-slate-900 mb-8">
          ⭐ Featured Projects
        </h3>

        <div className="grid lg:grid-cols-3 gap-8 mb-20">

          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
            />
          ))}

        </div>

        {/* Other */}

        <h3 className="text-3xl font-bold text-slate-900 mb-8">
          Other Projects
        </h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {otherProjects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
            />
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;