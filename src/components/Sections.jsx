import { motion } from "framer-motion";

export default function Section({ id, title, children }) {
  return (
    <section id={id} className="py-20">
      <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }} viewport={{ once: true }} className="max-w-6xl mx-auto px-6 lg:px-12" >
        {title && (
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12"> {title} </h2>
        )}
        {children}
      </motion.div>
    </section>
  );
}