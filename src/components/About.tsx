import { motion } from "framer-motion";
import { User, Code, Coffee } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-display text-sm tracking-[0.3em] uppercase mb-3">
            About
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-8">
            A bit about me
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5 text-muted-foreground leading-relaxed font-body"
          >
            <p>
              I'm a Computer Science Engineering student with hands-on experience
              in software integration and Meter Data Management Systems. I enjoy
              building reliable applications and working closely with systems
              that handle real-world data.
            </p>
            <p>
              I actively explore emerging technologies, work on practical
              projects, and continuously enhance my problem-solving and
              development skills.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 gap-4"
          >
            {[
              { icon: User, label: "Experience", value: "1+" },
              { icon: Code, label: "Projects Completed", value: "2" },
              
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-4 p-4 rounded-lg bg-card border border-border"
              >
                <div className="p-2 rounded-md bg-primary/10">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;