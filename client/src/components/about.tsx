import { useState } from "react";

const hobbyData = [
  { name: "Cricket", icon: "🏏" },
  { name: "Cooking", icon: "🍳" },
  { name: "Traveling", icon: "✈️" },
  { name: "Problem Solving", icon: "🧩" },
  { name: "Learning New Technologies", icon: "💻" },
];

export default function About() {
  const [likes, setLikes] = useState<Record<string, number>>({});
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [burst, setBurst] = useState<Record<string, boolean>>({});

  const handleLike = (hobby: string) => {
    const isLiked = liked[hobby];
    setLiked((prev) => ({ ...prev, [hobby]: !isLiked }));
    setLikes((prev) => ({
      ...prev,
      [hobby]: (prev[hobby] || 0) + (isLiked ? -1 : 1),
    }));
    if (!isLiked) {
      setBurst((prev) => ({ ...prev, [hobby]: true }));
      setTimeout(() => setBurst((prev) => ({ ...prev, [hobby]: false })), 500);
    }
  };

  return (
    <section id="about" className="py-20 bg-background dark:bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get to know more about my background, education, and passion for technology
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground">Professional Background</h3>
            <p className="text-muted-foreground leading-relaxed">
              An enthusiastic Computer Science student with a strong interest in Full Stack Development and problem solving. 
              Passionate about building user-centric web applications and writing clean, efficient code. Seeking an opportunity 
              to contribute to innovative projects while expanding my technical expertise and collaborative skills.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <i className="fas fa-graduation-cap text-primary-600 dark:text-primary-500"></i>
                <span className="text-foreground">Bachelor of Engineering (Graduate)</span>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fas fa-calendar text-primary-600 dark:text-primary-500"></i>
                <span className="text-foreground">Graduation Year: 2026</span>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fas fa-map-marker-alt text-primary-600 dark:text-primary-500"></i>
                <span className="text-foreground">Chandigarh, Mohali</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground">Education</h3>
            
            <div className="space-y-4">
              <div className="bg-muted p-6 rounded-lg">
                <h4 className="font-semibold text-foreground">B.E. in Computer Science</h4>
                <p className="text-primary-600 dark:text-primary-500">Chandigarh University</p>
                <p className="text-muted-foreground">2022 – 2026 | CGPA: 7.1</p>
              </div>
              
              <div className="bg-muted p-6 rounded-lg">
                <h4 className="font-semibold text-foreground">Senior Secondary (XII)</h4>
                <p className="text-primary-600 dark:text-primary-500">Karpoori Thakur Inter College (BSEB)</p>
                <p className="text-muted-foreground">2020 – 2022 | Percentage: 75.4%</p>
              </div>
              
              <div className="bg-muted p-6 rounded-lg">
                <h4 className="font-semibold text-foreground">Secondary (X)</h4>
                <p className="text-primary-600 dark:text-primary-500">Shantiniketan Jubilee School (CBSE)</p>
                <p className="text-muted-foreground">2019 – 2020 | Percentage: 71.8%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Hobbies & Interests */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold gradient-text mb-2">Hobbies & Interests</h3>
          <p className="text-muted-foreground mb-8 text-sm">Like what you see? Hit the heart! ❤️</p>
          <div className="flex flex-wrap justify-center gap-5">
            {hobbyData.map(({ name, icon }) => {
              const isLiked = liked[name];
              const count = likes[name] || 0;
              const popping = burst[name];
              return (
                <div
                  key={name}
                  className={`glass-card rounded-2xl px-6 py-4 flex flex-col items-center gap-3 hover:scale-105 transform transition-all duration-300 hover:shadow-2xl group cursor-default min-w-[140px] ${
                    isLiked ? "border border-pink-400/60 shadow-lg shadow-pink-200/40 dark:shadow-pink-900/30" : ""
                  }`}
                  data-testid={`hobby-${name.toLowerCase().replace(/ /g, '-')}`}
                >
                  <span className="text-3xl group-hover:scale-110 transition-transform duration-300">{icon}</span>
                  <span className={`font-semibold text-sm text-center leading-tight ${isLiked ? "gradient-text" : "text-foreground"}`}>
                    {name}
                  </span>
                  <button
                    onClick={() => handleLike(name)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-300 select-none
                      ${isLiked
                        ? "bg-pink-100 dark:bg-pink-900/40 text-pink-600 dark:text-pink-300 shadow-md"
                        : "bg-muted text-muted-foreground hover:bg-pink-50 dark:hover:bg-pink-900/20 hover:text-pink-500"
                      }
                      ${popping ? "scale-125" : "scale-100"}
                    `}
                    data-testid={`like-${name.toLowerCase().replace(/ /g, '-')}`}
                  >
                    <span className={`text-base leading-none transition-transform duration-300 ${popping ? "scale-150" : ""}`}>
                      {isLiked ? "❤️" : "🤍"}
                    </span>
                    <span>{count > 0 ? count : "Like"}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
