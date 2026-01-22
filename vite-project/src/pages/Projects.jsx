import { motion } from "framer-motion";

const Projects = () => {
  const projects = [
    {
      title: "ToDo App",
      desc: "A simple and efficient task management app built using Flutter. Add and monitor daily tasks.",
      tech: ["Flutter","Java"],
    },
    {
      title: "E-commerce App",
      desc: "Full-stack e-commerce application with authentication. Responsive design and cart functionality included.",
      tech: ["MongoDB", "Express", "React", "Node"],
    },
    {
      title: "Car Damage Estimation",
      desc: "AI-based damage detection system using YOLOv8 to detect dents on the car's outer surface.",
      tech: ["Python", "YOLOv8", "OpenCV"],
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-600 text-white flex justify-center pt-24 px-4 sm:px-6 md:px-8 ">
      <div className="w-full max-w-6xl ">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mb-10 md:mb-12"
        >
          My <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-orange-400">Projects</span>
        </motion.h2>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="p-5 sm:p-6 bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-200 flex flex-col justify-between"
            >
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800">{project.title}</h3>
              <p className="text-gray-600 mt-3 text-sm sm:text-base md:text-base leading-relaxed">{project.desc}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tech.map((tech, i) => (
                  <span key={i} className="text-xs sm:text-sm md:text-sm px-2 sm:px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 font-medium">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
