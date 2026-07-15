import SectionHeading from "./common/SectionHeading";

function About() {
  return (
    <section
      id="about"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-8">

        {/* <SectionHeading
          subtitle="ABOUT ME"
          title="Passionate About Building AI Solutions"
          description="A quick overview of my academic journey, technical expertise, leadership experience, and passion for Artificial Intelligence."
        /> */}

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left Side */}

          <div>

            <h3 className="text-3xl font-bold text-slate-900">
              Who am I?
            </h3>
            <p className="text-gray-600 leading-8 mt-6">
             I'm <strong>Dharmaram Saritha</strong>, a B.Tech student
             specializing in
             <strong> Artificial Intelligence & Data Science</strong>.
            </p>

            <p className="text-gray-600 leading-8 mt-5">
             Currently studying at
             <strong> Velammal Institute of Technology</strong>,
             Chennai, and maintaining a
             <strong> CGPA of 9.1</strong>.
            </p>

            <p className="text-gray-600 leading-8 mt-5">
              I enjoy developing AI-powered applications using Python,
              Machine Learning, and Data Science. My interests include
              solving real-world problems, participating in internships,
              exploring emerging technologies, and continuously improving
              my technical skills.
            </p>

            <p className="text-gray-600 leading-8 mt-5">
              Along with technical knowledge, I have developed leadership,
              teamwork, and communication skills by serving as a
              <strong> Class Representative</strong> and being an active
              <strong> IEEE Computational Intelligence Society (CIS)</strong>
              member.
            </p>

          </div>

          {/* Right Side */}

          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8">

            <h3 className="text-3xl font-bold text-slate-900 mb-8">
              What I Bring
            </h3>

            <div className="space-y-6">

              <div className="flex items-start gap-4">
                <span className="text-3xl">🤖</span>
                <div>
                  <h4 className="font-semibold text-slate-900">
                    Artificial Intelligence
                  </h4>
                  <p className="text-slate-600">
                    Passionate about building AI-powered applications and intelligent systems.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-3xl">💡</span>
                <div>
                  <h4 className="font-semibold text-slate-900">
                    Problem Solving
                  </h4>
                  <p className="text-slate-600">
                    Enjoy solving real-world challenges using data-driven approaches.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-3xl">👥</span>
                <div>
                  <h4 className="font-semibold text-slate-900">
                    Leadership
                  </h4>
                  <p className="text-slate-600">
                    Class Representative and active IEEE CIS member with teamwork experience.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-3xl">🚀</span>
                <div>
                  <h4 className="font-semibold text-slate-900">
                    Hands-on Projects
                  </h4>
                  <p className="text-slate-600">
                    Built multiple AI, Machine Learning, and Computer Vision projects.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-3xl">📚</span>
                <div>
                  <h4 className="font-semibold text-slate-900">
                    Continuous Learning
                  </h4>
                  <p className="text-slate-600">
                    Continuously learning emerging technologies and improving technical expertise.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;