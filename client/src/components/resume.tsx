export default function Resume() {
  const skills = {
    "Languages": ["Java", "C/C++", "JavaScript", "SQL"],
    "Web Technologies": ["HTML", "CSS", "Bootstrap", "REST APIs"],
    "Databases": ["MySQL", "SQL Server", "MongoDB"],
    "Tools & Concepts": ["Git", "GitHub", "Postman", "VS Code", "OOP", "DBMS", "DSA"],
  };

  const projects = [
    {
      title: "Library Management System",
      tech: "Java & SQL",
      points: [
        "Developed a desktop-based Library Management System using Java and SQL",
        "Implemented features for book issue, return, search, and student record management",
        "Connected SQL database for storing and retrieving library data efficiently",
        "Performed input validation and tested application functionality for accurate data handling",
      ],
    },
    {
      title: "Spotify Clone",
      tech: "HTML, CSS, JavaScript",
      points: [
        "Developed a responsive music streaming UI with playlist and playback functionality",
        "Implemented interactive features including play/pause controls and navigation",
      ],
    },
    {
      title: "Travel Tourism Management System",
      tech: "Java Swing",
      points: [
        "Designed and implemented a GUI-based application for hotel booking and travel package management",
        "Validated user inputs and tested database connectivity for smooth operations",
      ],
    },
    {
      title: "AI-Based Mental Health Monitoring",
      tech: "Data Analysis",
      points: [
        "Built an AI-based application to analyze emotional patterns and stress indicators from user input",
        "Focused on mental health awareness and early stress detection using data analysis logic",
      ],
    },
  ];

  const certifications = [
    "Blockchain Technology using Ethereum & Polygon — Chandigarh University Metacrafters (2024)",
    "Java Full Stack Developer Specialization — Coursera",
    "Google Data Analytics Professional Certificate — Coursera",
  ];

  const achievements = [
    "Built 5+ academic and software development projects",
    "Completed Wipro .NET Full Stack Developer Training Program",
    "Participated in JPMorgan Chase Software Engineering Virtual Experience Program",
    "Hands-on practice with REST APIs, SQL, and backend integration",
    "Developed responsive applications using Java and web technologies",
  ];

  return (
    <section id="resume" className="py-20 bg-background dark:bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold gradient-text mb-4">My Resume</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A complete overview of my education, experience, skills, and achievements.
          </p>
          <div className="flex justify-center gap-4 mt-6">
            <a
              href="/Tuntun_Kumar_Resume.pdf"
              download="Tuntun_Kumar_Resume.pdf"
              className="modern-button group"
              data-testid="download-resume"
            >
              <span className="flex items-center gap-2">
                <i className="fas fa-download group-hover:animate-bounce"></i>
                Download PDF
              </span>
            </a>
            <a
              href="/Tuntun_Kumar_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card px-6 py-3 rounded-2xl border border-primary-500/40 hover:border-primary-400 transition-all duration-300 hover:scale-105"
              data-testid="view-resume"
            >
              <span className="flex items-center gap-2 gradient-text font-semibold">
                <i className="fas fa-eye"></i>
                View Online
              </span>
            </a>
          </div>
        </div>

        <div className="space-y-8">

          {/* Professional Summary */}
          <div className="glass-card rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300">
            <h3 className="text-xl font-bold gradient-text mb-3 flex items-center gap-2">
              <i className="fas fa-user-tie text-lg"></i> Professional Summary
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Computer Science Engineering graduate with hands-on experience in Java, SQL, REST APIs, and software
              development concepts. Skilled in API testing, database management, backend integration, and problem solving through
              academic projects and training programs. Seeking an entry-level Software Engineer or Graduate Engineer Trainee role
              to apply technical skills and contribute to real-world software development.
            </p>
          </div>

          {/* Education */}
          <div className="glass-card rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300">
            <h3 className="text-xl font-bold gradient-text mb-4 flex items-center gap-2">
              <i className="fas fa-graduation-cap text-lg"></i> Education
            </h3>
            <div className="space-y-4">
              {[
                { degree: "B.E. in Computer Science Engineering", institute: "Chandigarh University", period: "2022 – 2026", score: "CGPA: 7.1" },
                { degree: "Senior Secondary (XII)", institute: "Karpoori Thakur Inter College (BSEB)", period: "2020 – 2022", score: "75.4%" },
                { degree: "Secondary (X)", institute: "Shantiniketan Jubilee School (CBSE)", period: "2019 – 2020", score: "71.8%" },
              ].map((edu) => (
                <div key={edu.degree} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 bg-muted/40 rounded-xl hover:bg-muted/60 transition-colors duration-200">
                  <div>
                    <p className="font-semibold text-foreground">{edu.degree}</p>
                    <p className="text-primary-600 dark:text-primary-400 text-sm">{edu.institute}</p>
                  </div>
                  <div className="sm:text-right mt-1 sm:mt-0">
                    <p className="text-sm text-muted-foreground">{edu.period}</p>
                    <p className="text-sm font-semibold gradient-text">{edu.score}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Internships & Training */}
          <div className="glass-card rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300">
            <h3 className="text-xl font-bold gradient-text mb-4 flex items-center gap-2">
              <i className="fas fa-briefcase text-lg"></i> Internships & Training
            </h3>
            <div className="space-y-5">
              <div className="border-l-2 border-primary-500/50 pl-4">
                <div className="flex flex-col sm:flex-row sm:justify-between">
                  <p className="font-semibold text-foreground">.NET Full Stack Developer Training – Wipro</p>
                  <span className="text-sm text-muted-foreground">Aug 2025 – Oct 2025</span>
                </div>
                <ul className="mt-2 space-y-1">
                  {["Developed 5+ CRUD modules using ASP.NET, C#, and SQL Server","Tested and validated REST API endpoints using Postman","Worked on backend integration, database operations, and form validation","Improved understanding of full stack development lifecycle and API handling"].map((p) => (
                    <li key={p} className="text-sm text-muted-foreground flex items-start gap-2"><span className="text-primary-500 mt-1">•</span>{p}</li>
                  ))}
                </ul>
              </div>
              <div className="border-l-2 border-primary-500/50 pl-4">
                <div className="flex flex-col sm:flex-row sm:justify-between">
                  <p className="font-semibold text-foreground">Software Engineering Job Simulation – JPMorgan Chase & Co (Forage)</p>
                  <span className="text-sm text-muted-foreground">Oct 2025</span>
                </div>
                <ul className="mt-2 space-y-1">
                  {["Worked on REST API development and system integration tasks","Practiced project setup, Kafka integration, and API workflows","Understood software development lifecycle and deployment processes"].map((p) => (
                    <li key={p} className="text-sm text-muted-foreground flex items-start gap-2"><span className="text-primary-500 mt-1">•</span>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="glass-card rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300">
            <h3 className="text-xl font-bold gradient-text mb-4 flex items-center gap-2">
              <i className="fas fa-code text-lg"></i> Technical Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category}>
                  <p className="text-sm font-semibold text-foreground mb-2">{category}</p>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span key={skill} className="px-3 py-1 text-xs font-medium rounded-xl glass-card border border-primary-500/30 text-primary-600 dark:text-primary-400 hover:scale-105 transition-transform duration-200">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div className="glass-card rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300">
            <h3 className="text-xl font-bold gradient-text mb-4 flex items-center gap-2">
              <i className="fas fa-folder-open text-lg"></i> Projects
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map((proj) => (
                <div key={proj.title} className="p-4 bg-muted/40 rounded-xl hover:bg-muted/60 transition-colors duration-200">
                  <div className="flex items-start justify-between mb-2">
                    <p className="font-semibold text-foreground text-sm leading-tight">{proj.title}</p>
                    <span className="text-xs text-primary-600 dark:text-primary-400 ml-2 shrink-0 font-medium">{proj.tech}</span>
                  </div>
                  <ul className="space-y-1">
                    {proj.points.map((pt) => (
                      <li key={pt} className="text-xs text-muted-foreground flex items-start gap-1.5">
                        <span className="text-primary-500 mt-0.5">•</span>{pt}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & Achievements side by side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300">
              <h3 className="text-xl font-bold gradient-text mb-4 flex items-center gap-2">
                <i className="fas fa-certificate text-lg"></i> Certifications
              </h3>
              <ul className="space-y-3">
                {certifications.map((cert) => (
                  <li key={cert} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-lg gradient-primary flex items-center justify-center shrink-0 mt-0.5">
                      <i className="fas fa-check text-white text-xs"></i>
                    </span>
                    <span className="text-sm text-muted-foreground leading-snug">{cert}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300">
              <h3 className="text-xl font-bold gradient-text mb-4 flex items-center gap-2">
                <i className="fas fa-trophy text-lg"></i> Achievements
              </h3>
              <ul className="space-y-3">
                {achievements.map((ach) => (
                  <li key={ach} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-lg gradient-secondary flex items-center justify-center shrink-0 mt-0.5">
                      <i className="fas fa-star text-white text-xs"></i>
                    </span>
                    <span className="text-sm text-muted-foreground leading-snug">{ach}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
