import { motion } from "framer-motion";
import { ExternalLink, Github, CheckCircle2 } from "lucide-react";

const project = {
  title: "SmartSEO – Website Auditing Tool",
  description:
    "A web application that analyzes live websites, evaluates SEO performance, and provides actionable recommendations to improve search engine visibility.",

  tags: [
    "React",
    "JavaScript",
    "Tailwind CSS",
    "SEO",
    "Netlify",
  ],

  live: "https://smartseo.netlify.app/",
  github: "https://github.com/AkshayG2004/SMARTSEO-PROJECT",
};

const features = [
  "Performs real-time SEO analysis for live websites.",
  "Evaluates on-page SEO elements including metadata, headings, and content structure.",
  "Generates optimization suggestions to improve search visibility.",
  "Responsive interface built with React and Tailwind CSS.",
  "Deployed on Netlify for easy access and testing.",
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 md:py-32 px-6">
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
            Project
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Featured Project
          </h2>
        </motion.div>

        {/* Main Layout */}

        <div className="grid lg:grid-cols-[1.2fr_0.9fr] gap-14 items-start">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-10"
          >

            <div>
              <h3 className="text-2xl font-semibold mb-5">
                Project Overview
              </h3>

              <p className="text-muted-foreground leading-8">
                SmartSEO is a website auditing platform developed to simplify SEO
                analysis by providing an intuitive way to evaluate live websites.
                It helps identify optimization opportunities by analyzing important
                on-page SEO elements and presenting practical recommendations to
                improve website visibility and search engine performance.
              </p>
            </div>

            <div>

              <h3 className="text-2xl font-semibold mb-6">
                Key Features
              </h3>

              <div className="space-y-5">

                {features.map((feature) => (
                  <div
                    key={feature}
                    className="flex gap-3 items-start"
                  >
                    <CheckCircle2
                      className="text-primary mt-1"
                      size={18}
                    />

                    <p className="text-muted-foreground leading-7">
                      {feature}
                    </p>

                  </div>
                ))}

              </div>

            </div>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -5 }}
            className="rounded-2xl border border-border bg-card/40 backdrop-blur-sm p-8"
          >

            <div className="flex justify-between items-start mb-6">

              <h3 className="text-2xl font-semibold leading-snug max-w-[85%]">
                {project.title}
              </h3>

              <div className="flex gap-3">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <Github size={20} />
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <ExternalLink size={20} />
                </a>

              </div>

            </div>

            <p className="text-muted-foreground leading-8 mb-8">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">

              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm"
                >
                  {tag}
                </span>
              ))}

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Projects;