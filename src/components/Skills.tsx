import { motion } from "framer-motion";
import {
  Code2,
  Monitor,
  Database,
  Wrench,
  Cloud,
  Users,
} from "lucide-react";

const skillGroups = [
  {
    icon: Code2,
    title: "Programming",
    skills: ["Java", "Python", "JavaScript", "HTML5", "CSS3"],
  },
  {
    icon: Monitor,
    title: "Frontend",
    skills: [
      "React.js",
      "Tailwind CSS",
      "Framer Motion",
      "Responsive Design",
    ],
  },
  {
    icon: Database,
    title: "Backend & Database",
    skills: [
      "SQL",
      "MySQL",
      "MongoDB",
      "REST APIs",
    ],
  },
  {
    icon: Wrench,
    title: "Tools",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Eclipse",
      "PyCharm",
      "Jupyter Notebook",
    ],
  },
  {
    icon: Cloud,
    title: "Operating Systems",
    skills: [
      "Windows",
      "Linux",
    ],
  },
  {
    icon: Users,
    title: "Professional",
    skills: [
      "Problem Solving",
      "Teamwork",
      "Communication",
      "Continuous Learning",
      "Agile",
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-primary uppercase tracking-[0.35em] text-sm font-semibold mb-3">
            Expertise
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Skills & Technologies
          </h2>
        </motion.div>

        {/* Grid */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -5,
                }}
                className="rounded-2xl border border-border bg-card/40 backdrop-blur-sm p-6 transition-all hover:border-primary/30"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <Icon className="text-primary" size={22} />
                </div>

                <h3 className="text-xl font-semibold mb-5">
                  {group.title}
                </h3>

                <div className="flex flex-wrap gap-2">

                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm"
                    >
                      {skill}
                    </span>
                  ))}

                </div>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default Skills;