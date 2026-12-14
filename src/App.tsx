
import { useEffect, useState } from "react";

type Project = {
  id: number;
  name: string;
  description: string;
  image: string;
  link: string;
};

const initialProjects: Project[] = [
  {
    id: 1,
    name: "Gangstar Game",
    description: "React দিয়ে বানানো গেম",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=600",
    link: "#",
  },
  {
    id: 2,
    name: "Shop Website",
    description: "অনলাইন দোকানের ওয়েবসাইট",
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600",
    link: "#",
  },
  {
    id: 3,
    name: "Calculator App",
    description: "আমার বানানো ক্যালকুলেটর",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600",
    link: "#",
  },
];

function App() {
  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      const saved = localStorage.getItem("nexora-projects");
      return saved ? JSON.parse(saved) : initialProjects;
    } catch {
      return initialProjects;
    }
  });

  const [admin, setAdmin] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [link, setLink] = useState("");

  useEffect(() => {
    localStorage.setItem("nexora-projects", JSON.stringify(projects));
  }, [projects]);

  const cardStyle = {
    background: "#191919",
    padding: "20px",
    borderRadius: "18px",
    width: "280px",
    textAlign: "left" as const,
    border: "1px solid #292929",
  };

  const buttonStyle = {
    background: "#a855f7",
    color: "white",
    border: "none",
    padding: "11px 20px",
    borderRadius: "9px",
    cursor: "pointer",
    fontWeight: "bold" as const,
  };

  const inputStyle = {
    width: "100%",
    boxSizing: "border-box" as const,
    padding: "13px",
    marginBottom: "12px",
    background: "#252525",
    border: "1px solid #444",
    borderRadius: "9px",
    color: "white",
    outline: "none",
  };

  function handleLogin() {
    // Demo PIN. Real authentication will be added with a backend.
    if (password === "1234") {
      setAdmin(true);
      setLoginOpen(false);
      setPassword("");
    } else {
      alert("Wrong password!");
    }
  }

  function openAddForm() {
    setEditingId(null);
    setName("");
    setDescription("");
    setImage("");
    setLink("");
    setFormOpen(true);
  }

  function openEditForm(project: Project) {
    setEditingId(project.id);
    setName(project.name);
    setDescription(project.description);
    setImage(project.image);
    setLink(project.link);
    setFormOpen(true);
  }

  function saveProject() {
    if (!name.trim() || !description.trim()) {
      alert("Project name and description are required!");
      return;
    }

    if (editingId !== null) {
      setProjects((old) =>
        old.map((p) =>
          p.id === editingId
            ? { ...p, name, description, image, link }
            : p
        )
      );
    } else {
      const newProject: Project = {
        id: Date.now(),
        name,
        description,
        image,
        link,
      };

      setProjects((old) => [...old, newProject]);
    }

    setFormOpen(false);
  }

  function deleteProject(id: number) {
    if (window.confirm("Are you sure you want to delete this project?")) {
      setProjects((old) => old.filter((p) => p.id !== id));
    }
  }

  return (
    <div
      style={{
        background: "#0a0a0a",
        color: "white",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* NAVBAR */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 6%",
          background: "#111",
          position: "sticky",
          top: 0,
          zIndex: 10,
          flexWrap: "wrap",
          gap: "15px",
        }}
      >
        <b style={{ color: "#a855f7", fontSize: "25px" }}>
          NEXORA ✨
        </b>

        <div style={{ display: "flex", gap: "18px", flexWrap: "wrap" }}>
          {["Home", "Services", "Projects", "Contact"].map((item) => (
            <a
              key={item}
              href={"#" + item.toLowerCase()}
              style={{ color: "white", textDecoration: "none" }}
            >
              {item}
            </a>
          ))}

          <button
            style={{ ...buttonStyle, padding: "7px 13px" }}
            onClick={() => admin ? setAdmin(false) : setLoginOpen(true)}
          >
            {admin ? "Logout" : "Admin Login"}
          </button>
        </div>
      </nav>

      {/* HOME */}
      <section
        id="home"
        style={{ textAlign: "center", padding: "90px 20px" }}
      >
        <p style={{ color: "#a855f7" }}>
          👋 Welcome to Nexora Agency
        </p>

        <h1 style={{ fontSize: "clamp(35px, 6vw, 60px)", lineHeight: 1.2 }}>
          We Build Amazing
          <br />
          <span style={{ color: "#a855f7" }}>
            Websites & Brands
          </span>
        </h1>

        <p style={{ color: "#aaa", lineHeight: 1.8 }}>
          আমরা সুন্দর ওয়েবসাইট, লোগো আর ডিজাইন বানাই।
          <br />
          কিশোরগঞ্জ থেকে সারা বাংলাদেশের জন্য কাজ করি।
        </p>

        <a href="#projects">
          <button style={buttonStyle}>আমাদের কাজ দেখো</button>
        </a>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        style={{ padding: "60px 20px", textAlign: "center" }}
      >
        <h2>Our Services</h2>

        <div
          style={{
            display: "flex",
            gap: "20px",
            justifyContent: "center",
            flexWrap: "wrap",
            marginTop: "30px",
          }}
        >
          {[
            ["🌐 Web Design", "সুন্দর ওয়েবসাইট বানাই"],
            ["🎨 Logo Design", "ব্র্যান্ডের জন্য লোগো"],
            ["📱 App Design", "মোবাইল অ্যাপ ডিজাইন"],
          ].map(([title, desc]) => (
            <div key={title} style={cardStyle}>
              <h3>{title}</h3>
              <p style={{ color: "#aaa" }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECT GALLERY */}
      <section
        id="projects"
        style={{ padding: "70px 5%", textAlign: "center" }}
      >
        <p style={{ color: "#a855f7" }}>MY PORTFOLIO</p>
        <h2 style={{ fontSize: "32px" }}>Our Projects</h2>

        <p style={{ color: "#999" }}>
          Explore my latest creative projects.
        </p>

        {admin && (
          <div style={{ margin: "30px 0" }}>
            <button style={buttonStyle} onClick={openAddForm}>
              + Add New Project
            </button>
          </div>
        )}

        <div
          style={{
            display: "flex",
            gap: "25px",
            justifyContent: "center",
            flexWrap: "wrap",
            marginTop: "35px",
          }}
        >
          {projects.map((project) => (
            <div key={project.id} style={cardStyle}>
              <img
                src={
                  project.image ||
                  "https://placehold.co/600x350/191919/ffffff?text=NEXORA"
                }
                alt={project.name}
                style={{
                  width: "100%",
                  height: "165px",
                  objectFit: "cover",
                  borderRadius: "12px",
                  background: "#252525",
                }}
              />

              <h3 style={{ fontSize: "21px" }}>{project.name}</h3>

              <p style={{ color: "#aaa", minHeight: "40px" }}>
                {project.description}
              </p>

              {project.link && project.link !== "#" && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: "none" }}
                >
                  <button style={buttonStyle}>Live Demo ↗</button>
                </a>
              )}

              {admin && (
                <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
                  <button
                    style={{ ...buttonStyle, flex: 1 }}
                    onClick={() => openEditForm(project)}
                  >
                    Edit
                  </button>

                  <button
                    style={{
                      ...buttonStyle,
                      flex: 1,
                      background: "#dc2626",
                    }}
                    onClick={() => deleteProject(project.id)}
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {projects.length === 0 && (
          <p style={{ color: "#aaa" }}>No projects added yet.</p>
        )}
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        style={{
          padding: "60px 20px",
          textAlign: "center",
          background: "#111",
        }}
      >
        <h2>Contact Us</h2>
        <p style={{ color: "#aaa", lineHeight: 2 }}>
          📱 WhatsApp: 01913266964
          <br />
          📘 Facebook: Nexora Agency
          <br />
          📧 Email: nexora@gmail.com
        </p>
      </section>

      <footer style={{ textAlign: "center", padding: "20px", color: "#888" }}>
        © 2026 Nexora Agency - কিশোরগঞ্জ ❤️
      </footer>

      {/* ADMIN LOGIN MODAL */}
      {loginOpen && (
        <div style={modalStyle}>
          <div style={modalBoxStyle}>
            <h2 style={{ color: "#a855f7" }}>Admin Login 🔐</h2>

            <input
              type="password"
              placeholder="Enter Admin PIN"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              style={inputStyle}
            />

            <button style={buttonStyle} onClick={handleLogin}>
              Login
            </button>

            <button
              style={{
                ...buttonStyle,
                background: "#333",
                marginLeft: "10px",
              }}
              onClick={() => setLoginOpen(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* ADD / EDIT PROJECT MODAL */}
      {formOpen && admin && (
        <div style={modalStyle}>
          <div style={{ ...modalBoxStyle, width: "min(420px, 85vw)" }}>
            <h2 style={{ color: "#a855f7" }}>
              {editingId !== null ? "Edit Project" : "Add New Project"}
            </h2>

            <input
              style={inputStyle}
              placeholder="Project Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <textarea
              style={{ ...inputStyle, minHeight: "90px" }}
              placeholder="Project Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <input
              style={inputStyle}
              placeholder="Project Image URL"
              value={image}
              onChange={(e) => setImage(e.target.value)}
            />

            <input
              style={inputStyle}
              placeholder="Project Website / Live Demo URL"
              value={link}
              onChange={(e) => setLink(e.target.value)}
            />

            <button style={buttonStyle} onClick={saveProject}>
              {editingId !== null ? "Save Changes" : "Add Project"}
            </button>

            <button
              style={{
                ...buttonStyle,
                background: "#333",
                marginLeft: "10px",
              }}
              onClick={() => setFormOpen(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const modalStyle = {
  position: "fixed" as const,
  inset: 0,
  background: "rgba(0,0,0,0.85)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 100,
  padding: "15px",
};

const modalBoxStyle = {
  background: "#191919",
  border: "1px solid #444",
  padding: "30px",
  borderRadius: "18px",
  width: "min(380px, 85vw)",
  textAlign: "center" as const,
};

export default App;
