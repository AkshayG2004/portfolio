import { motion } from "framer-motion";

const skillGroups = [
  {
    category: "Programming & Web",
    skills: [
      "Java",
      "Python",
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
    ],
  },
  {
    category: "Frameworks & Libraries",
    skills: [
      "React.js",
      "Tailwind CSS",
      "Framer Motion",
    ],
  },
  {
    category: "Databases",
    skills: [
      "SQL",
      "MySQL",
      "MongoDB",
    ],
  },
  {
    category: "Tools & Platforms",
    skills: [
      "Git",
      "GitHub",
      "Visual Studio Code",
      "Eclipse",
      "PyCharm",
      "Jupyter Notebook",
      "Postman",
      "Netlify",
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 md:py-32 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-display text-sm tracking-[0.3em] uppercase mb-3">
            Expertise
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-12">
            Skills & Technologies
          </h2>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-xl bg-card border border-border"
            >
              <h3 className="font-display text-lg font-semibold text-primary mb-5">
                {group.category}
              </h3>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm font-body px-4 py-2 rounded-lg bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;