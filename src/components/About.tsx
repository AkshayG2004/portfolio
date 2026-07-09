import { motion } from "framer-motion";
import {
  GraduationCap,
  MapPin,
  Palette,
  Trophy,
  Languages,
} from "lucide-react";

const cards = [
  {
    icon: GraduationCap,
    title: "Education",
    content: "B.E. Computer Science & Engineering",
  },
  {
    icon: MapPin,
    title: "Location",
    content: "Chennai, Tamil Nadu",
  },
  {
    icon: Palette,
    title: "Creative",
    content: "Sketching & UI/UX Design",
  },
  {
    icon: Trophy,
    title: "Beyond Tech",
    content: "Outdoor Sports • Teamwork • Continuous Learning",
  },
];

const languages = [
  "English",
  "Malayalam",
  "Tamil",
  "Kannada",
  "Hindi",
];

const About = () => {
  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-primary uppercase tracking-[0.35em] text-sm font-semibold mb-3">
            About
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            A bit about me
          </h2>
        </motion.div>

        {/* Main Layout */}

        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-16 items-start">
          {/* Left */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <p className="text-lg leading-9 text-muted-foreground">
              I'm a Computer Science and Engineering student passionate about
              building software that solves real-world problems. I enjoy turning
              ideas into practical applications by combining problem-solving,
              thoughtful design, and continuous learning. Whether exploring
              modern technologies or improving existing solutions, I strive to
              create software that is intuitive, reliable, and scalable.
            </p>

            <p className="text-lg leading-9 text-muted-foreground">
              Beyond coding, I enjoy sketching and exploring UI/UX design,
              which have sharpened my creativity and attention to detail. I'm
              also passionate about outdoor sports, especially football, where
              I've learned the importance of teamwork, discipline, and making
              quick decisions under pressure. I believe these experiences shape
              not only how I work but also how I approach building meaningful
              software.
            </p>
          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="-mt-20 space-y-4 lg:-mt-28"
          >
            {/* Top Cards */}

            <div className="grid grid-cols-2 gap-5">
              {cards.map((card, index) => {
                const Icon = card.icon;

                return (
                  <motion.div
                    key={index}
                    whileHover={{
                      y: -6,
                      borderColor: "rgba(234,179,8,.4)",
                    }}
                    transition={{ duration: 0.25 }}
                    className="
                      rounded-2xl
                      border
                      border-border
                      bg-card/40
                      backdrop-blur-sm
                      p-5
                      min-h-[165px]
                      flex
                      flex-col
                      justify-between
                    "
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Icon className="text-primary" size={20} />
                    </div>

                    <div>
                      <h3 className="font-semibold text-[17px] text-foreground mb-2">
                        {card.title}
                      </h3>

                      <p className="text-sm leading-6 text-muted-foreground">
                        {card.content}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Languages */}

            <motion.div
              whileHover={{
                y: -4,
                borderColor: "rgba(234,179,8,.4)",
              }}
              transition={{ duration: 0.25 }}
              className="
                rounded-2xl
                border
                border-border
                bg-card/40
                backdrop-blur-sm
                p-5
              "
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Languages className="text-primary" size={20} />
                </div>

                <div>
                  <h3 className="font-semibold text-[17px] text-foreground">
                    Languages Known
                  </h3>

                  <p className="text-sm text-muted-foreground">
                    Communication
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {languages.map((language) => (
                  <span
                    key={language}
                    className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm"
                  >
                    {language}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;