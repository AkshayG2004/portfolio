import { motion } from "framer-motion";

const Experience = () => {
  return (
    <section id="experience" className="py-24 md:py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-display text-sm tracking-[0.3em] uppercase mb-3">
            Experience
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-12">
            Professional Experience
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="p-6 rounded-xl bg-card border border-border space-y-6"
        >
          {/* Company */}
          <h3 className="font-display text-xl font-semibold text-foreground">
            Sinewaves Solutions India Private Limited
          </h3>

          {/* INTERN */}
          <div className="space-y-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <p className="text-primary font-body font-medium">
                Intern
              </p>
              <span className="text-sm text-muted-foreground font-body">
                Feb 2023 – Jun 2023
              </span>
            </div>

            <ul className="list-disc list-inside text-muted-foreground font-body leading-relaxed space-y-2">
              <li>
                Contributed to Meter Data Management System (MDMS) operations and
                support activities.
              </li>
              <li>
                Assisted in software integration tasks and system-level
                implementations.
              </li>
              <li>
                Gained hands-on experience in enterprise data handling and
                validation processes.
              </li>
            </ul>
          </div>

          {/* DIPLOMA ENGINEER */}
          <div className="space-y-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <p className="text-primary font-body font-medium">
                Diploma Engineer
              </p>
              <span className="text-sm text-muted-foreground font-body">
                Jun 2023 – Jul 2024
              </span>
            </div>

            <ul className="list-disc list-inside text-muted-foreground font-body leading-relaxed space-y-2">
              <li>
                Supported Meter Data Management System (MDMS) operations in a
                production environment.
              </li>
              <li>
                Worked on software integration and system-level implementation
                tasks.
              </li>
              <li>
                Collaborated with internal teams to ensure smooth execution of
                project deliverables.
              </li>
              <li>
                Assisted in data validation, monitoring, and issue resolution
                within enterprise systems.
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;