// Personal information and portfolio data with image configuration
export const personalInfo = {
  name: 'Sadique Hasan',
  title: 'Software Engineer',
  summary: 'Graduate Engineer Trainee at Wipro and backend-focused Software Engineer.',
  description:
    'I build reliable backend systems and REST APIs using Java, Spring Boot, SQL, Kafka, Redis, Docker, and Kubernetes. I also bring Agile testing experience, a strong problem-solving foundation, and practical experience validating distributed services under real workloads.',
  email: 'sadiquehasan03@gmail.com',
  location: 'Noida, Uttar Pradesh, India',
  images: {
    profile: {
      src: '/images/profile/perfil.png',
      alt: 'Sadique Hasan - Software Engineer',
      fallback: '/images/placeholders/user-placeholder.svg'
    },
    about: {
      src: '/images/profile/about.jpg',
      alt: 'About Sadique Hasan',
      fallback: '/images/placeholders/user-placeholder.svg'
    }
  },
  socialLinks: {
    linkedin: 'https://www.linkedin.com/in/sadique-hasan/',
    github: 'https://www.github.com/SadiqueHasan03',
    leetcode: 'https://leetcode.com/u/Sadique_Hasan/'
  }
}

// Skills data grouped by the kind of work they support
export const skillsData = {
  frontend: {
    title: 'Frontend Development',
    description: 'Building clear, responsive interfaces for the web.',
    icon: 'uil-brackets-curly',
    skills: [
      { name: 'HTML', icon: '/images/skills/html5.svg', fallbackIcon: 'uil-code' },
      { name: 'CSS', icon: '/images/skills/css3.svg', fallbackIcon: 'uil-brush-alt' },
      { name: 'JavaScript', icon: '/images/skills/javascript.svg', fallbackIcon: 'uil-brackets-curly' },
      { name: 'React', icon: '/images/skills/react.svg', fallbackIcon: 'uil-react' }
    ]
  },
  backend: {
    title: 'Backend & Frameworks',
    description: 'Designing services, APIs, and resilient backend systems.',
    icon: 'uil-server-network',
    skills: [
      { name: 'Java', icon: '/images/skills/java.svg', fallbackIcon: 'uil-java-script' },
      { name: 'Spring Boot', icon: '/images/skills/springboot.svg', fallbackIcon: 'uil-server-network' },
      { name: 'Spring Security', fallbackIcon: 'uil-shield-check' },
      { name: 'Spring Data JPA', fallbackIcon: 'uil-database' },
      { name: 'Spring Cloud', fallbackIcon: 'uil-cloud' },
      { name: 'Resilience4j', fallbackIcon: 'uil-heartbeat' },
      { name: 'JWT', fallbackIcon: 'uil-key-skeleton' },
      { name: 'REST APIs', fallbackIcon: 'uil-brackets-curly' },
      { name: 'Microservices', fallbackIcon: 'uil-server-network' }
    ]
  },
  data: {
    title: 'Databases & Messaging',
    description: 'Working with relational, in-memory, and event-streaming systems.',
    icon: 'uil-database',
    skills: [
      { name: 'SQL', fallbackIcon: 'uil-database' },
      { name: 'PostgreSQL', fallbackIcon: 'uil-database' },
      { name: 'Redis', fallbackIcon: 'uil-bolt-alt' },
      { name: 'Apache Kafka', fallbackIcon: 'uil-exchange' }
    ]
  },
  devops: {
    title: 'DevOps & Observability',
    description: 'Container workflows, monitoring, and performance testing.',
    icon: 'uil-cloud-computing',
    skills: [
      { name: 'Docker', fallbackIcon: 'uil-cube' },
      { name: 'Kubernetes', fallbackIcon: 'uil-layer-group' },
      { name: 'Prometheus', fallbackIcon: 'uil-chart-line' },
      { name: 'Grafana', fallbackIcon: 'uil-dashboard' },
      { name: 'Zipkin', fallbackIcon: 'uil-analysis' },
      { name: 'Apache JMeter', fallbackIcon: 'uil-tachometer-fast' }
    ]
  },
  tools: {
    title: 'Developer Tools',
    description: 'Version control, build tools, IDEs, and testing frameworks.',
    icon: 'uil-wrench',
    skills: [
      { name: 'Git', fallbackIcon: 'uil-github' },
      { name: 'GitHub', fallbackIcon: 'uil-github-alt' },
      { name: 'Maven', fallbackIcon: 'uil-package' },
      { name: 'JUnit', fallbackIcon: 'uil-check-circle' },
      { name: 'IntelliJ IDEA', fallbackIcon: 'uil-brackets-curly' },
      { name: 'Eclipse', fallbackIcon: 'uil-sun' },
      { name: 'VS Code', fallbackIcon: 'uil-code-branch' }
    ]
  },
  problemSolving: {
    title: 'Core Problem Solving',
    description: 'Foundational computer science skills for solving practical problems.',
    icon: 'uil-brain',
    skills: [
      { name: 'Data Structures', fallbackIcon: 'uil-sitemap' },
      { name: 'Algorithms', fallbackIcon: 'uil-brain' },
      { name: 'OOP', fallbackIcon: 'uil-cubes' },
      { name: 'Debugging', fallbackIcon: 'uil-bug' }
    ]
  }
}

// Service areas based on the experience and projects documented in the résumé
export const servicesData = [
  {
    id: 'backend-api-development',
    title: 'Backend & API Development',
    icon: 'uil-server-network',
    description: 'Build Java backend services and REST APIs with authentication and structured data access.',
    features: ['Java', 'Spring Boot', 'REST APIs', 'Spring Security', 'JWT', 'Spring Data JPA', 'DTO Pattern']
  },
  {
    id: 'distributed-backend-systems',
    title: 'Distributed Backend Systems',
    icon: 'uil-server-network-alt',
    description: 'Connect backend services with event messaging, caching, resilience patterns, and container orchestration.',
    features: ['Microservices', 'Apache Kafka', 'Redis', 'PostgreSQL', 'Resilience4j', 'Docker', 'Kubernetes', 'Spring Cloud']
  },
  {
    id: 'backend-testing-observability',
    title: 'Backend Testing & Observability',
    icon: 'uil-chart-line',
    description: 'Verify backend behavior with manual and automated tests, database checks, load testing, and service monitoring.',
    features: ['Manual & Integration Testing', 'SQL Validation', 'JUnit', 'Apache JMeter', 'Prometheus', 'Grafana', 'Zipkin']
  }
]

// Education and experience data
export const qualificationData = {
  education: [
    {
      title: 'B.Tech in Computer Science & Engineering',
      subtitle: 'United College of Engineering and Research',
      period: '2021 - 2025',
      type: 'Degree',
      icon: 'uil-graduation-cap'
    }
  ],
  experience: [
    {
      title: 'Graduate Engineer Trainee',
      subtitle: 'Wipro',
      period: 'Feb 2026 - Present',
      location: 'Noida, Uttar Pradesh',
      type: 'Work experience',
      icon: 'uil-briefcase-alt',
      highlights: [
        'Work in an Agile Scrum environment, testing sprint features and delivering feedback on builds according to sprint timelines.',
        'Collaborate with a cross-functional team of developers and testers to support delivery and timely defect resolution.',
        'Discuss requirements and defects with development and testing teams, verify fixes, and re-test resolved issues.',
        'Implement integration, regression, and sanity testing after builds and patches to keep application workflows stable.'
      ],
      technologies: ['Agile / Scrum', 'Integration Testing', 'Regression Testing', 'Sanity Testing']
    },
    {
      title: 'Razorpay Clone',
      subtitle: 'Distributed payment processing system',
      period: '2026',
      type: 'Featured project',
      icon: 'uil-credit-card',
      highlights: [
        'Built a distributed payment processing system with seven Kubernetes-native microservices.',
        'Implemented idempotency, the transactional outbox pattern, and distributed locking for exactly-once processing under concurrent load.',
        'Designed and validated a capacity plan for 10,000 TPS sustained throughput with database sharding, connection pooling, and multi-broker Kafka sizing.',
        'Used Prometheus and Grafana to investigate production-style performance issues across five services, databases, Redis, and Kafka.'
      ],
      technologies: ['Java', 'Spring Boot', 'Apache Kafka', 'Redis', 'PostgreSQL', 'Kubernetes']
    },
    {
      title: 'Fitness Tracker API',
      subtitle: 'Secure REST API for fitness tracking',
      period: '2025',
      type: 'Backend project',
      icon: 'uil-heartbeat',
      highlights: [
        'Built a RESTful Spring Boot service for logging and querying workouts and fitness activities.',
        'Implemented stateless authentication and role-based route protection with Spring Security and JWT.',
        'Used DTOs and Spring Data JPA to structure payloads and map PostgreSQL schemas.',
        'Containerized the service with Docker and deployed it on Render with a Neon PostgreSQL database.'
      ],
      technologies: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'PostgreSQL', 'Docker']
    }
  ]
}

// Project portfolio data with enhanced image configuration
export const projectsData = [
  {
    id: 'distributed-razorpay-project',
    title: 'Razorpay Clone',
    description: 'A Kubernetes-native distributed payment system with seven microservices, idempotency, transactional outbox, distributed locking, 10,000 TPS capacity planning, and Prometheus/Grafana observability.',
    technologies: ['Java', 'Spring Boot', 'Apache Kafka', 'Redis', 'PostgreSQL', 'Kubernetes'],
    image: '/images/projects/razorpay-clone.svg',
    imageConfig: {
      alt: 'Illustrated distributed payment processing dashboard for the Razorpay Clone',
      fallback: '/images/placeholders/project-placeholder.svg',
      placeholder: '/images/placeholders/loading.svg'
    },
    githubUrl: 'https://github.com/SadiqueHasan03/distributed-razorpay-project',
    featured: true
  },
  {
    id: 'fitness-monolith',
    title: 'Fitness Tracker API',
    description: 'A RESTful backend for tracking workouts and fitness activities, with JWT authentication, role-based access, DTO-based payloads, and a Docker deployment connected to Neon PostgreSQL.',
    technologies: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'PostgreSQL', 'Docker'],
    image: '/images/projects/fitness-tracker-api.svg',
    imageConfig: {
      alt: 'Illustrated fitness activity dashboard for the Fitness Tracker API',
      fallback: '/images/placeholders/project-placeholder.svg',
      placeholder: '/images/placeholders/loading.svg'
    },
    githubUrl: 'https://github.com/SadiqueHasan03/fitness-monolith',
    featured: true
  },
  {
    id: 'honey-website',
    title: 'Honey Selling Website',
    description: 'A clean e-commerce-inspired site built to present and sell honey products with a responsive, user-friendly experience.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
    image: '/images/projects/honey-website.svg',
    imageConfig: {
      alt: 'Illustrated golden honey jar for the honey selling website',
      fallback: '/images/placeholders/project-placeholder.svg',
      placeholder: '/images/placeholders/loading.svg'
    },
    liveUrl: 'https://github.com/SadiqueHasan03',
    githubUrl: 'https://github.com/SadiqueHasan03',
    featured: true
  },
  {
    id: 'sorting-visualizer',
    title: 'Sorting Visualizer',
    description: 'An interactive visualization tool that explains sorting algorithms with dynamic animations and adjustable controls.',
    technologies: ['React', 'JavaScript', 'CSS3', 'Algorithms'],
    image: '/images/projects/sorting-visualizer.svg',
    imageConfig: {
      alt: 'Illustrated animated bars for the Sorting Visualizer',
      fallback: '/images/placeholders/project-placeholder.svg',
      placeholder: '/images/placeholders/loading.svg'
    },
    liveUrl: 'https://github.com/SadiqueHasan03',
    githubUrl: 'https://github.com/SadiqueHasan03',
    featured: true
  },
  {
    id: 'simon-game',
    title: 'The Simon Game',
    description: 'A fun memory game with progressive difficulty, sound effects, and interactive gameplay built in JavaScript.',
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'Web Audio API'],
    image: '/images/projects/simon-game.svg',
    imageConfig: {
      alt: 'Illustrated colorful four-button Simon memory game',
      fallback: '/images/placeholders/project-placeholder.svg',
      placeholder: '/images/placeholders/loading.svg'
    },
    liveUrl: 'https://github.com/SadiqueHasan03',
    githubUrl: 'https://github.com/SadiqueHasan03',
    featured: false
  }
]

// Navigation menu items
export const navigationItems = [
  { id: 'home', label: 'Home', icon: 'uil-estate', href: '#home' },
  { id: 'about', label: 'About', icon: 'uil-user', href: '#about' },
  { id: 'skills', label: 'Skills', icon: 'uil-file-alt', href: '#skills' },
  { id: 'services', label: 'Services', icon: 'uil-briefcase', href: '#services' },
  { id: 'qualification', label: 'Qualification', icon: 'uil-graduation-cap', href: '#qualification' },
  { id: 'resume', label: 'Resume', icon: 'uil-file-alt', href: '/resume' },
  { id: 'contact', label: 'Contact', icon: 'uil-message', href: '#contact' }
]