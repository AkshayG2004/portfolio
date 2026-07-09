import { motion } from "framer-motion";
import {
  Building2,
  CalendarDays,
  MapPin,
} from "lucide-react";

const experiences = [
  {
    role: "Technical Intern",
    company: "GridStar LLP",
    location: "Remote • Pune, Maharashtra",
    duration: "Nov 2024 – Jun 2025",
    points: [
      "Supported development activities related to the Advanced Metering Infrastructure (AMI) ecosystem.",
      "Contributed to product management activities including requirements gathering, documentation, and stakeholder coordination.",
      "Supported frontend and backend teams in Head-End System (HES) development and system integration.",
      "Designed technical and visual content for LinkedIn and other digital platforms.",
      "Contributed to the development of a company website for Google Cloud Startups credits.",
    ],
  },
  {
    role: "Diploma Engineer",
    company: "Sinewaves Solutions India Pvt. Ltd.",
    location: "Chennai, Tamil Nadu",
    duration: "Jun 2023 – Jul 2024",
    points: [
      "Collaborated on software integration and system-level implementation supporting enterprise applications.",
      "Supported enterprise data handling and validation processes.",
      "Maintained NABL laboratory documentation and technical records.",
      "Worked with the TANGEDCO IT team for implementation and support of the Automatic Meter Reading (AMR) project.",
    ],
  },
  {
    role: "Intern",
    company: "Sinewaves Solutions India Pvt. Ltd.",
    location: "Chennai, Tamil Nadu",
    duration: "Feb 2023 – Jun 2023",
    points: [
      "Monitored and maintained Meter Data Management System (MDMS) operations.",
      "Participated in testing and documentation of system processes.",
      "Collaborated with engineering teams to ensure timely project execution.",
      "Gained practical exposure to GPRS modem communication, AMR systems, and smart energy metering technologies.",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 md:py-32 px-6">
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
            Experience
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Professional Experience
          </h2>
        </motion.div>

        {/* Cards */}

        <div className="space-y-8">

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-border bg-card/40 backdrop-blur-sm p-8 transition-all duration-300 hover:border-primary/30"
            >
              {/* Header */}

              <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-6 mb-6">

                <div>

                  <h3 className="text-2xl font-semibold text-foreground mb-2">
                    {exp.role}
                  </h3>

                  <div className="flex items-center gap-2 text-primary font-medium">
                    <Building2 size={18} />
                    <span>{exp.company}</span>
                  </div>

                </div>

                <div className="space-y-2 text-sm text-muted-foreground">

                  <div className="flex items-center gap-2">
                    <CalendarDays size={16} />
                    <span>{exp.duration}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    <span>{exp.location}</span>
                  </div>

                </div>

              </div>

              {/* Points */}

              <ul className="space-y-3 text-muted-foreground leading-8">

                {exp.points.map((point, i) => (
                  <li
                    key={i}
                    className="flex gap-3"
                  >
                    <span className="text-primary mt-[9px] text-xs">
                      ●
                    </span>

                    <span>{point}</span>

                  </li>
                ))}

              </ul>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Experience;