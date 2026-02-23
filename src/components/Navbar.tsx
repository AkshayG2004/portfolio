import { motion } from "framer-motion";

const navItems = ["About", "Projects", "Skills", "Contact"];

const Navbar = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 backdrop-blur-md bg-background/70 border-b border-border/50"
    >
      <span className="font-display text-xl font-bold text-gradient cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        Portfolio
      </span>
      <ul className="hidden md:flex gap-8">
        {navItems.map((item) => (
          <li key={item}>
            <button
              onClick={() => scrollTo(item)}
              className="font-display text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              {item}
            </button>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
};

export default Navbar;
