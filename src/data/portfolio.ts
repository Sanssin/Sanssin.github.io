export const portfolioData = {
  hero: {
    greeting: "Hi, I'm Nur Ihsanudin",
    headline: "Accidentally entered the nuclear field. Stayed because it turned out to be fun.",
    subline: "Electronics & Nuclear Instrumentation student at Poltek Nuklir (BRIN), tinkers with sensors, code, papers, and ML models.",
    roles: ["Instrumentation Enthusiast", "Web Developer", "Accidental Nuclear Person", "ML Tinkerer"]
  },
  about: {
    story: "I entered my major somewhat by accident, but quickly discovered a passion for making things work. My interests span across nuclear instrumentation, web development, and machine learning. My core theme is simple: building things that don't work at first, debugging them relentlessly at 2 AM, and eventually making them work perfectly.",
    quickFacts: [
      "D4 Electronics & Nuclear Instrumentation, Poltek Nuklir (BRIN) — 6th Semester, GPA 3.84",
      "Focus: Nuclear Instrumentation, Embedded Systems, Web Dev, ML",
      "Currently learning: Git, GitHub, Python, Bash",
      "Incoming Intern at PTCS (AI-PSG Division), July 2026 – January 2027",
      "Bilingual: Indonesian & English"
    ]
  },
  projects: [
    {
      id: "inite",
      title: "INITE (Indonesia Nuclear Interactive Website)",
      category: "Web Development",
      description: "Interactive nuclear science literacy platform. This is my flagship project aimed at making nuclear concepts accessible and engaging.",
      tech: ["React.js", "Python", "FastAPI", "Vanilla CSS"],
      link: "https://github.com/sanssin/inite",
      demoLink: "https://inite-polteknuklir.site",
      featured: true,
      whatWentWrong: "Debugging the interactive visualization took longer than learning the actual physics behind it."
    },
    {
      id: "pkm-simulator",
      title: "Radiation Dose Rate Simulation",
      category: "Web Development",
      description: "A React + Python simulator for nuclear power plant scenarios (PLTN).",
      tech: ["React", "Python", "WebSockets"],
      link: "#",
      featured: false,
      whatWentWrong: "Tried to sync React state with Python backend. The reactor 'melted' in the UI multiple times."
    },
    {
      id: "reactor-lstm",
      title: "Reactor Data Prediction Model",
      category: "Machine Learning",
      description: "Predicting reactor power parameters using Long Short-Term Memory (LSTM) neural networks.",
      tech: ["Python", "TensorFlow/Keras", "Pandas"],
      link: "https://github.com/sanssin/kartini-reactor-power-prediction",
      featured: true,
      whatWentWrong: "Spent 3 days fixing RMSE spikes, turns out I forgot to normalize the validation set."
    },
    {
      id: "fire-warning",
      title: "Fire Early Warning System",
      category: "Embedded & IoT",
      description: "A Raspberry Pi-based system using DHT22, MQ135, and flame sensors with Telegram alerts.",
      tech: ["Raspberry Pi", "Python", "Sensors"],
      link: "#",
      featured: false,
      whatWentWrong: "The flame sensor was too sensitive. It triggered an alarm when someone lit a stove 10 meters away."
    },
    {
      id: "adc-timing",
      title: "ADC Timing Debug on ADS1115",
      category: "Embedded & IoT",
      description: "Rewritten data logger using smbus2 for direct I2C access after finding timing issues.",
      tech: ["I2C", "smbus2", "Python"],
      link: "#",
      featured: false,
      whatWentWrong: "Lost hair over I2C timing mismatch until I read the 40-page datasheet at 3 AM."
    }
  ],
  papers: [
    {
      title: "INITE evaluation using Wilcoxon Signed-Rank Test",
      type: "AIP Conference Proceedings",
      summary: "Statistical evaluation of the INITE platform's effectiveness in improving nuclear literacy among students.",
      pdfLink: "/docs/inite-paper.pdf",
      doi: "10.1063/x.xxxxxxx"
    },
    {
      title: "HTGR Follow-Up Training Course (BRIN-JAEA)",
      type: "Reflective Post",
      summary: "A comprehensive reflection on the high-temperature gas-cooled reactor training course, discussing technical insights and potential applications.",
      pdfLink: "#"
    },
    {
      title: "Studi Lebar Window Spektroskopi",
      type: "Scientific Paper",
      summary: "Studi mengenai pengaruh penyesuaian lebar window pada sistem pengukuran spektroskopi nuklir.",
      pdfLink: "/docs/Studi-lebar-window-spektroskopi.pdf"
    }
  ],
  experience: [
    {
      role: "Incoming Intern, AI-PSG Division",
      company: "PT Control Systems Arena Para Nusa (PTCS)",
      period: "July 2026 – January 2027"
    },
    {
      role: "Freelance ML Trainer",
      company: "Self-Employed",
      period: "2024 - Present"
    }
  ],
  certifications: [
    {
      name: "HTGR Follow-Up Training Course",
      issuer: "KSTE A. Baiquni, Yogyakarta",
      date: "May 2026"
    },
    {
      name: "IAEA Basic Training on Safeguards",
      issuer: "IAEA",
      date: "January 2026"
    }
  ],
  skills: {
    instrumentation: ["Raspberry Pi", "Arduino", "ESP32", "Sensor Interfacing (I2C, ADC)"],
    web: ["JavaScript", "React", "Next.js", "Laravel", "PHP"],
    dataML: ["Python", "ML Fundamentals", "Pandas", "TensorFlow"],
    learning: ["Git", "GitHub", "Bash"]
  }
};
