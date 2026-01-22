import { motion } from "framer-motion";

const Home = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-600 text-white flex items-center pt-24 px-4 sm:px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">


        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center md:text-left"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
            Hi, I'm{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-orange-400">
              Joy Jinolin
            </span>
            <br />
            Frontend Developer
          </h1>

          <p className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-gray-200 max-w-lg mx-auto md:mx-0">
            I design and build modern, responsive, and user-friendly web
            applications using React, Tailwind CSS, and smooth animations.
          </p>

          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="/projects"
              className="px-6 py-3 rounded-full bg-white text-indigo-700 font-semibold hover:scale-105 transition transform"
            >
              View Projects
            </a>

            <a
              href="/contact"
              className="px-6 py-3 rounded-full border border-white/40 hover:bg-white/10 transition"
            >
              Contact Me
            </a>
          </div>
        </motion.div>

    
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mt-8 md:mt-0"
        >
          <div className="w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 
                rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 
                flex items-center justify-center shadow-2xl
                -translate-y-6 sm:-translate-y-8 md:translate-y-0">
  <span className="text-6xl sm:text-7xl md:text-8xl">🎓</span>
</div>

        </motion.div>

      </div>
    </section>
  );
};

export default Home;
