export const portfolioData = {
  hero: {
    greeting: "Hi, I'm Nur Ihsanudin",
    headline: "Accidentally entered the nuclear field. Stayed because it turned out to be fun.",
    subline: "Electronics Instrumentation student at Polytechnic Institute of Nuclear Technology. I build hardware that doesn't melt, write code that compiles (eventually), and train ML models that occasionally predict the right things.",
    roles: ["Instrumentation Enthusiast", "Web Developer", "Accidental Nuclear Person", "ML Tinkerer"]
  },
  about: {
    story: "I didn't plan to be a nuclear guy. I just wanted to build cool electronics. But somewhere between learning sensor protocols and calibrating radiation detectors, I realized that making complex hardware talk to modern web interfaces is incredibly fun.\n\nNow, my world revolves around a three-part loop: building an embedded system, training a machine learning model to understand its data, and creating a sleek web app to visualize it. I thrive on solving the kind of bugs that require reading 40-page datasheets at 2 AM.",
    quickFacts: [
      "B.A.Sc in Electronics Instrumentation, Polytechnic Institute of Nuclear Technology — 6th Semester, GPA 3.84",
      "Focus Areas: Nuclear Instrumentation, Embedded Systems, Web Dev, ML",
      "Current Obsessions: Advanced React Patterns, Deep Learning architectures",
      "Incoming Intern at PTCS (AI-PSG Division), July 2026 – January 2027",
      "Languages: Fluent in Indonesian, English, and Python tracebacks"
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
      id: "fire-warning",
      title: "Fire Early Warning System",
      category: "Embedded & IoT",
      description: "A Raspberry Pi-based system using DHT22, MQ135, and flame sensors with Telegram alerts.",
      tech: ["Raspberry Pi", "Python", "Sensors"],
      link: "#",
      featured: false,
      whatWentWrong: "The flame sensor was too sensitive. It triggered an alarm when someone lit a stove 10 meters away."
    }
  ],
  papers: [
    {
      title: "Evaluating INITE: A Gamified Nuclear Education Website For Improving Public Understanding And Perception",
      type: "Conference Proceeding (Under Review)",
      language: "English",
      summary: "A mixed-methods pre-experimental study showing that the INITE platform significantly improves users' conceptual understanding of nuclear physics (N-Gain 83.33%) and shifts public perception from fear-based associations to positive, understanding-based views.",
      pdfLink: "/docs/inite-paper.pdf"
    },
    {
      title: "Study of the Effect of Energy Window Width on Spectrum of Gamma Radiation Sources Using Nuclear Instrumentation Module System and NaI(Tl) Detector",
      type: "Scientific Paper",
      language: "Indonesian",
      summary: "Gamma spectroscopy experiment analyzing the effect of Upper Level Discriminator (ULD) and Lower Level Discriminator (LLD) parameter variations on a Timing Single Channel Analyzer (TSCA). The study concluded that a window width configuration of 0.4 V provides the optimal resolution for the Co-60 spectrum.",
      pdfLink: "/docs/Studi-lebar-window-spektroskopi.pdf"
    },
    {
      title: "A Review of the Utilization of Simulation Websites for Education and Enhancing Public Understanding of Nuclear Energy",
      type: "Scientific Paper",
      language: "Indonesian",
      summary: "A Systematic Literature Review (SLR) and case study evaluating the effectiveness of web-based simulation media in improving public understanding of nuclear energy. The study highlights that interactive simulations effectively convey complex information and have significant potential to reduce radiophobia and improve public acceptance of nuclear power plants.",
      pdfLink: "/docs/kti-sem4.pdf"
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
      name: "HTGR Follow-Up Training Course (BRIN-JAEA)",
      issuer: "KSTE A. Baiquni, Yogyakarta",
      date: "May 2026",
      description: "A comprehensive training course on the High-Temperature Gas-cooled Reactor (HTGR), focusing on technical insights, safety mechanisms, and potential applications in advanced nuclear systems."
    },
    {
      name: "IAEA Basic Training on Safeguards",
      issuer: "IAEA",
      date: "January 2026",
      description: "Fundamental training on international nuclear safeguards and non-proliferation, covering the verification processes for the peaceful use of nuclear materials and facilities."
    }
  ],
  skills: {
    instrumentation: ["Raspberry Pi", "Arduino", "ESP32", "Sensor Interfacing (I2C, ADC)"],
    web: ["JavaScript", "React", "Next.js", "Laravel", "PHP"],
    dataML: ["Python", "ML Fundamentals", "Pandas", "TensorFlow"],
    learning: ["Git", "GitHub", "Bash"]
  }
};
