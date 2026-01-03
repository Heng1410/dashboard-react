import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase";
import useTheme from "../../hooks/useTheme";

function Portfolio() {
  const { theme, setTheme } = useTheme();

  const [user, setUser] = useState([]);
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const [skillsSnap, projectsSnap, usersSnap] = await Promise.all([
        getDocs(collection(db, "skills")),
        getDocs(collection(db, "projects")),
        getDocs(collection(db, "users")),
      ]);

      setSkills(skillsSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
      setProjects(projectsSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
      setUser(usersSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
      setLoading(false);
    };

    load();
  }, []);

  if (loading) {
    return (
      <div className="vh-100 d-flex justify-content-center align-items-center">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  const profile = user?.[0];

  return (
    <>
      {/* Navbar */}
      <nav className="navbar fixed-top bg-body border-bottom shadow-sm">
        <div className="container d-flex justify-content-between">
          <span className="navbar-brand fw-bold">Portfolio</span>
          <button
            className="btn btn-sm btn-outline-secondary"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? "🌞" : "🌙"}
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-vh-100 d-flex align-items-center text-center">
        <div className="container mt-5 pt-5">
          <motion.img
            src={profile?.image}
            alt={profile?.name}
            width={220}
            height={220}
            className="rounded-circle shadow mb-4"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          />

          <motion.h1
            className="fw-bold display-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Hi, I’m <span className="text-primary">{profile?.name}</span>
          </motion.h1>
          <motion.p
            className="text-secondary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {profile?.quote}
          </motion.p>

          <p className="text-secondary mt-3 fs-5">React • Firebase • UI/UX</p>
        </div>
      </section>

      {/* Skills */}
      <section className="py-5">
        <div className="container">
          <h2 className="fw-bold text-center mb-4">Skills</h2>

          <div className="d-flex gap-3 overflow-auto pb-3">
            {skills.map((skill) => (
              <motion.div
                key={skill.id}
                whileHover={{ y: -5 }}
                className="flex-shrink-0"
                style={{ width: 140 }}
              >
                <div className="card h-100 text-center shadow-sm border-0 rounded-4">
                  <div className="card-body d-flex flex-column align-items-center justify-content-center">
                    <img
                      src={skill.image}
                      alt={skill.title}
                      width={48}
                      height={48}
                    />
                    <p className="fw-semibold mt-2 mb-0">{skill.title}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-5 bg-body-tertiary">
        <div className="container">
          <h2 className="fw-bold text-center mb-4">Projects</h2>

          <div className="d-flex gap-4 overflow-auto pb-3">
            {projects.map((project) => (
              <motion.div
                key={project.id}
                style={{ width: 320 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex-shrink-0"
              >
                <div className="card h-100 border-0 shadow rounded-4 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="card-img-top"
                    style={{ height: 180, objectFit: "cover" }}
                  />

                  <div className="card-body d-flex flex-column">
                    <h5 className="fw-semibold">{project.title}</h5>
                    <p className="text-secondary flex-grow-1">{project.des}</p>
                    <button className="btn btn-outline-primary btn-sm align-self-start">
                      View Project
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Portfolio;
