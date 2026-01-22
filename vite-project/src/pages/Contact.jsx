import { motion } from "framer-motion";
import { Mail } from "lucide-react";

const Contact = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-600 text-white flex items-center justify-center pt-24 px-4 sm:px-6 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="w-full max-w-md sm:max-w-lg bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl p-6 sm:p-8 md:p-10 text-center"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4">
          Get in{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-orange-400">
            Touch
          </span>
        </h2>

        <p className="text-gray-600 text-sm sm:text-base md:text-lg mb-8 leading-relaxed">
          Have a project idea, collaboration, or just want to say hi? I’d love to hear from you.
        </p>

        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="mailto:yourmail@gmail.com"
          className="inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-lg hover:shadow-xl transition text-sm sm:text-base md:text-lg"
        >
          <Mail className="w-4 h-4 sm:w-5 sm:h-5 md:w-5 md:h-5" />
          Send Email
        </motion.a>

        <div className="my-6 sm:my-8 flex items-center justify-center">
          <span className="h-px w-12 sm:w-16 bg-gray-300"></span>
          <span className="mx-2 sm:mx-3 text-gray-400 text-xs sm:text-sm">OR</span>
          <span className="h-px w-12 sm:w-16 bg-gray-300"></span>
        </div>

        <p className="text-gray-700 text-sm sm:text-base md:text-lg font-medium">
          Email:
          <span className="block text-indigo-600 mt-1 text-sm sm:text-base md:text-lg">
            yourmail@gmail.com
          </span>
        </p>
      </motion.div>
    </section>
  );
};

export default Contact;
