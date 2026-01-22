import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-600 text-white flex justify-center items-start pt-24 px-4 md:px-8 lg:px-16">
      <div className="w-full max-w-5xl">


        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mb-10 md:mb-12"
        >
          About <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-orange-400">
              Me
            </span>
        </motion.h2>

  
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white/70 rounded-3xl shadow-xl p-6 sm:p-8 md:p-12 backdrop-blur-2xl"
        >
  
          <div className="space-y-4">
            <p className="text-gray-700 text-base sm:text-lg md:text-lg leading-relaxed">
              I'm a passionate{" "}
              <span className="font-semibold text-indigo-600">
                Frontend Developer
              </span>{" "}
              with hands-on experience in building modern, responsive web
              applications. I enjoy turning ideas into visually appealing and
              interactive user interfaces.
            </p>

            <p className="text-gray-700 text-base sm:text-lg md:text-lg leading-relaxed">
              I have practical knowledge of{" "}
              <span className="font-semibold">
                React, Tailwind CSS
              </span>{" "}
              and modern UI development practices. Along with frontend
              development, I have practiced{" "}
              <span className="font-semibold text-indigo-600">
                Java
              </span>{" "}
              for problem-solving and logical thinking.
            </p>

            <p className="text-gray-700 text-base sm:text-lg md:text-lg leading-relaxed">
              I love creating clean designs, smooth animations, and user-friendly
              experiences that feel intuitive and engaging.
            </p>
          </div>

 
          <div className="mt-8">
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-4 text-gray-800">
              Skills & Tools
            </h3>

            <div className="flex flex-wrap gap-2 sm:gap-3 md:gap-4">
              {[
                "React",
                "Tailwind CSS",
                "JavaScript",
                "HTML",
                "CSS",
                "Java",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-3 sm:px-4 py-1 sm:py-2 rounded-full bg-indigo-50 text-indigo-700 font-medium text-xs sm:text-sm md:text-base"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
