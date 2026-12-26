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
      "B.A.Sc in Electronics Instrumentation, Polytechnic Institute of Nuclear Technology — 7th Semester, GPA 3.83",
      "Focus Areas: Nuclear Instrumentation, Embedded Systems, Web Dev, ML",
      "Current Obsessions: Advanced React Patterns, Deep Learning architectures",
      "Intern at PTCS (AI-PSG Division), July 2026 – January 2027",
      "Languages: Fluent in Indonesian, English, and Python tracebacks"
    ]
  },
  projects: [
    {
      id: "inite",
      title: "INITE (Indonesia Nuclear Interactive Website)",
      period: "Dec 2024 – Present",
      category: "Web Development",
      description: "Interactive nuclear science literacy platform. This is my flagship project aimed at making nuclear concepts accessible and engaging.",
      tech: ["React.js", "Python", "FastAPI", "Vanilla CSS"],
      link: "https://github.com/sanssin/inite",
      demoLink: "", // server subscription ended; set the URL to bring back the Live Demo button
      featured: true,
      whatWentWrong: "Debugging the interactive visualization took longer than learning the actual physics behind it."
    },
    {
      id: "reactor-lstm",
      title: "Kartini Reactor Power Prediction using LSTM",
      period: "Feb 2026 – Present",
      category: "Machine Learning",
      description: "Stacked LSTM surrogate model that predicts TRIGA Mark II power from control rod movements, using reactivity features built from the reactor's rod-worth calibration curve. Benchmarked against Linear Regression, Random Forest, SimpleRNN, and GRU. On one startup test session it held 1.1 kW RMSE over a 15-minute closed-loop run; GRU did better on longer step-up/step-down maneuvers. Includes a Streamlit what-if simulator.",
      tech: ["Python", "TensorFlow", "Scikit-learn", "Pandas", "Streamlit"],
      link: "https://github.com/Sanssin/kartini-reactor-power-prediction-using-LSTM",
      featured: true,
      whatWentWrong: "The model initially got lazy and only predicted steady-states. Had to aggressively downsample the steady-state data to force it to learn actual reactor transients."
    },

    {
      id: "pwr-simulation",
      title: "Pressurized Water Reactor Simulator",
      period: "Oct 2025 – Jul 2026",
      category: "Embedded & IoT",
      description: "A hardware-integrated Pressurized Water Reactor simulator using a single Raspberry Pi 4. Features a multi-process architecture handling touchscreen HMI, Auto-SCRAM thermodynamics, and direct GPIO control for servos, pumps, and steam generators.",
      tech: ["Raspberry Pi 4", "Python", "Hardware I/O"],
      link: "https://github.com/sanssin/pkm-simulator-PLTN",
      featured: true,
      whatWentWrong: "Simulating reactor cooling flow realistically with tiny water pumps caused a minor flood on my desk."
    },
    {
      id: "fire-warning",
      title: "Fire Early Warning System",
      period: "May 2026 – Jun 2026",
      category: "Embedded & IoT",
      description: "A Raspberry Pi-based system using DHT22, MQ135, and flame sensors with Telegram alerts.",
      tech: ["Raspberry Pi", "Python", "Sensors"],
      link: "#",
      featured: false,
      whatWentWrong: "The flame sensor was too sensitive. It triggered an alarm when someone lit a stove 10 meters away."
    },
    {
      id: "esp32-oscilloscope",
      title: "ESP32 Oscilloscope",
      period: "Dec 2025",
      category: "Embedded & IoT",
      description: "A PC-based oscilloscope for 0-10V signals. An ESP32 samples the input through I2S DMA and sends it over serial to a PyQt5 GUI with trigger modes, frequency, and peak-to-peak readouts.",
      tech: ["ESP32", "C++", "Python", "PyQt5"],
      link: "https://github.com/Sanssin/esp32-oscilloscope",
      featured: false,
      whatWentWrong: "ESP32 pins tolerate 3.3V and I wanted to measure 10V. Two resistors are all that stand between this project and a dead chip."
    },
    {
      id: "radioactive-decay",
      title: "Radioactive Decay Activity Calculator",
      period: "May 2024 – Jun 2024",
      category: "Web Development",
      description: "A web-based application to calculate radioactive activity and visualize decay curves based on half-life.",
      tech: ["HTML/CSS", "JavaScript", "Chart.js"],
      link: "#",
      featured: false,
      whatWentWrong: "Calculating exponential decay over billions of years resulted in JavaScript floating-point math errors."
    },
    {
      id: "smart-irrigation",
      title: "Smart Irrigation System",
      period: "Oct 2024 – Nov 2024",
      category: "Embedded & IoT",
      description: "A time-based automated irrigation system integrating an RTC module to control pump activation.",
      tech: ["Arduino", "RTC", "Relays"],
      link: "https://github.com/Sanssin/Smart-Irrigation-System-based-Time-using-Arduino-and-RTC",
      featured: false,
      whatWentWrong: "Wired the relay backwards. The pump watered the plants when it was supposed to be off."
    },
    {
      id: "parking-spot",
      title: "Parking Spot Detection System",
      period: "Nov 2024",
      category: "Machine Learning",
      description: "Automated parking availability detection system using computer vision and Raspberry Pi camera.",
      tech: ["Raspberry Pi Camera", "Python", "OpenCV"],
      link: "#",
      featured: false,
      whatWentWrong: "The computer vision model mistook a stray cat for a parked motorcycle."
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
      role: "Intern, AI-PSG Division",
      company: "PT Control Systems Arena Para Nusa (PTCS)",
      period: "July 2026 – January 2027",
      highlights: [
        "PLTU Nagan Raya steam power plant retrofit",
        "PLTGU Sengkang combined-cycle power plant retrofit",
        "MPS procurement for Sintong, Pertamina Hulu Rokan"
      ]
    },
    {
      role: "Head of Research and Technology Division",
      company: "Student Association of Instrumentation Electronics",
      period: "Jan 2025 – Dec 2025"
    },
    {
      role: "Student Worker – Nuclear Instrumentation Laboratory",
      company: "Polytechnic Institute of Nuclear Technology",
      period: "Feb 2025 – Mar 2025"
    },
    {
      role: "Student Worker – Computer and Technical Design Laboratory",
      company: "Polytechnic Institute of Nuclear Technology",
      period: "May 2024 – Jun 2024"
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
    },
    {
      name: "Gemini Certified Student University",
      issuer: "Google for Education",
      date: "2025",
      description: "Certification demonstrating proficiency in applying generative AI and Google Gemini for academic and educational workflows."
    },
    {
      name: "Data Visualization & Python Programming Fundamentals",
      issuer: "Dicoding Indonesia",
      date: "2024",
      description: "Foundational certifications in data manipulation, visualization, and Python logic."
    },
    {
      name: "Introduction to Javascript",
      issuer: "Sololearn",
      date: "2024",
      description: "Core JavaScript programming concepts and DOM manipulation."
    }
  ],
  skills: {
    instrumentation: ["Raspberry Pi", "Arduino", "ESP32", "C++", "Sensor Interfacing (I2C, ADC)"],
    web: ["JavaScript", "React", "Next.js", "FastAPI", "Laravel", "PHP"],
    dataML: ["Python", "ML Fundamentals", "Pandas", "Scikit-learn", "TensorFlow", "Streamlit"],
    learning: ["Git", "GitHub", "Bash"]
  }
};
