import type { AdminState } from './adminTypes'

// Données initiales : reprennent ce qui est affiché aujourd'hui sur le site public.
export function createAdminSeed(): AdminState {
  return {
    profile: {
      fullName: 'Brice Jordan Tchuengwe Ndengwe',
      role: 'Ingénieur Logiciel Full-Stack',
      photo: '/hero/photo-2.jpg',
      email: 'ndengbrice@gmail.com',
      phone: '(+237) 673349218',
      location: 'Douala, Cameroun',
      description: 'Ingénieur logiciel full-stack basé à Douala, orienté backend Spring Boot et architecture web. Objectif : devenir CTO d\'ici 3 ans.',
      cv: '/cv.pdf',
      socials: [
        {
          id: 's1',
          network: 'GitHub',
          url: 'https://github.com/eulgen'
        },
        {
          id: 's2',
          network: 'LinkedIn',
          url: 'https://www.linkedin.com/in/brice-tchuengwe-b55150215'
        }
      ]
    },
    skillCategories: [
      {
        id: 'c1',
        title: 'Backend & Langages',
        description: 'Conception d\'APIs robustes, microservices et logique serveur',
        icon: 'i-lucide-server',
        skills: [
          {
            id: 'c1s1',
            name: 'Java',
            icon: 'i-simple-icons-openjdk',
            highlight: true
          },
          {
            id: 'c1s2',
            name: 'Spring Boot',
            icon: 'i-simple-icons-spring',
            highlight: true
          },
          {
            id: 'c1s3',
            name: 'Python',
            icon: 'i-simple-icons-python',
            highlight: false
          },
          {
            id: 'c1s4',
            name: 'FastAPI',
            icon: 'i-simple-icons-fastapi',
            highlight: false
          },
          {
            id: 'c1s5',
            name: 'Node.js',
            icon: 'i-simple-icons-nodedotjs',
            highlight: false
          },
          {
            id: 'c1s6',
            name: 'Express.js',
            icon: 'i-simple-icons-express',
            highlight: false
          }
        ]
      },
      {
        id: 'c2',
        title: 'Frontend & Web UI',
        description: 'Interfaces réactives, modernes et optimisées pour le SEO',
        icon: 'i-lucide-layout-template',
        skills: [
          {
            id: 'c2s1',
            name: 'Nuxt.js',
            icon: 'i-simple-icons-nuxtdotjs',
            highlight: true
          },
          {
            id: 'c2s2',
            name: 'Vue.js',
            icon: 'i-simple-icons-vuedotjs',
            highlight: true
          },
          {
            id: 'c2s3',
            name: 'TypeScript',
            icon: 'i-simple-icons-typescript',
            highlight: true
          },
          {
            id: 'c2s4',
            name: 'React',
            icon: 'i-simple-icons-react',
            highlight: false
          },
          {
            id: 'c2s5',
            name: 'Next.js',
            icon: 'i-simple-icons-nextdotjs',
            highlight: false
          }
        ]
      },
      {
        id: 'c3',
        title: 'Bases de Données & Persistance',
        description: 'Modélisation, schémas versionnés et requêtes optimisées',
        icon: 'i-lucide-database',
        skills: [
          {
            id: 'c3s1',
            name: 'MySQL',
            icon: 'i-simple-icons-mysql',
            highlight: true
          },
          {
            id: 'c3s2',
            name: 'Spring Data JPA',
            icon: 'i-lucide-database',
            highlight: true
          },
          {
            id: 'c3s3',
            name: 'Flyway',
            icon: 'i-lucide-file-code-2',
            highlight: true
          },
          {
            id: 'c3s4',
            name: 'MongoDB',
            icon: 'i-simple-icons-mongodb',
            highlight: false
          },
          {
            id: 'c3s5',
            name: 'MariaDB',
            icon: 'i-simple-icons-mariadb',
            highlight: false
          }
        ]
      },
      {
        id: 'c4',
        title: 'DevOps & Qualité',
        description: 'Conteneurisation, documentation API et suite de tests unitaires',
        icon: 'i-lucide-box',
        skills: [
          {
            id: 'c4s1',
            name: 'Docker',
            icon: 'i-simple-icons-docker',
            highlight: true
          },
          {
            id: 'c4s2',
            name: 'Git & GitHub',
            icon: 'i-simple-icons-github',
            highlight: true
          },
          {
            id: 'c4s3',
            name: 'Swagger / OpenAPI',
            icon: 'i-simple-icons-swagger',
            highlight: false
          },
          {
            id: 'c4s4',
            name: 'JUnit 5 & Mockito',
            icon: 'i-lucide-check-circle-2',
            highlight: false
          }
        ]
      }
    ],
    experiences: [
      {
        id: 'e1',
        position: 'Développeur Web Fullstack (Stage professionnel)',
        company: 'Digital House International',
        url: '#',
        logo: '/companies/digital_house_international_logo.jpeg',
        color: '#6366F1',
        start: '2026-07',
        end: '',
        current: false
      },
      {
        id: 'e2',
        position: 'Développeur Web',
        company: 'Descriptor',
        url: '#',
        logo: '/companies/descriptor.jpeg',
        color: '#F97316',
        start: '2025-10',
        end: '',
        current: false
      },
      {
        id: 'e3',
        position: 'Développeur',
        company: 'Marisa Cameroun SARL',
        url: '#',
        logo: '/companies/marisa_cameroun.jpg',
        color: '#10B981',
        start: '2025-01',
        end: '',
        current: false
      },
      {
        id: 'e4',
        position: 'Stagiaire Technicien Réseau / Développement Web',
        company: 'Marisa Cameroun',
        url: '#',
        logo: '/companies/marisa_cameroun.jpg',
        color: '#059669',
        start: '2024-07',
        end: '',
        current: false
      },
      {
        id: 'e5',
        position: 'Stagiaire en Développement Web',
        company: 'Beyond Technologies SARL',
        url: '#',
        logo: '/companies/beyond_technologiesllc_logo.jpeg',
        color: '#EAB308',
        start: '2023-05',
        end: '',
        current: false
      },
      {
        id: 'e6',
        position: 'Stagiaire en Systèmes Embarqués',
        company: 'Tronics4 SARL',
        url: '#',
        logo: '/companies/tronics4.jpeg',
        color: '#EC4899',
        start: '2021-10',
        end: '',
        current: false
      }
    ],
    projects: [
      {
        id: 'p1',
        title: 'Blog personnel',
        description: 'Blog bilingue (FR/EN) : routage optimisé pour le référencement, fil d\'Ariane généré automatiquement, et résumés audio des articles générés par IA.',
        image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=1200&auto=format&fit=crop',
        category: 'Web / Frontend',
        tags: [
          'Nuxt.js',
          'SEO',
          'IA'
        ],
        github: 'https://github.com/eulgen/blog-personnel',
        demo: 'https://blog-five-phi-j4j2cf82x7.vercel.app',
        platform: 'Vercel',
        start: '2024-06',
        end: '2024-06'
      },
      {
        id: 'p2',
        title: 'Find Me — Backend API',
        description: 'Backend de la plateforme Find Me. Relations one-to-many (Utilisateur–Adresse) avec Spring Data JPA, authentification par session (Spring Security), gestion centralisée des exceptions et documentation Swagger UI. Projet en cours.',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop',
        category: 'Backend / API',
        tags: [
          'Spring Boot',
          'MySQL',
          'Docker',
          'Spring Security',
          'Swagger'
        ],
        github: 'https://github.com/eulgen/findme-backend',
        demo: 'https://find-me-iota.vercel.app',
        platform: 'Vercel',
        start: '2025-06',
        end: '2025-06'
      },
      {
        id: 'p3',
        title: 'Find Me — Frontend',
        description: 'Plateforme de gestion d\'adresses urbaines et périurbaines : carte interactive, géolocalisation, création d\'adresses, export PDF, partage par QR code et tableau de bord utilisateur. Routage optimisé pour le référencement.',
        image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1200&auto=format&fit=crop',
        category: 'Web / Frontend',
        tags: [
          'Nuxt.js',
          'Leaflet',
          'Géolocalisation',
          'SEO'
        ],
        github: 'https://github.com/eulgen/findme-frontend',
        demo: 'https://find-me-iota.vercel.app',
        platform: 'Vercel',
        start: '2025-01',
        end: '2025-01'
      },
      {
        id: 'p4',
        title: 'IT Ticket Manager',
        description: 'Système de gestion de tickets en console, avec une séparation claire des responsabilités et le pattern Strategy pour le stockage (CSV ou mémoire cache). Tests unitaires avec JUnit 5 et Mockito.',
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop',
        category: 'Backend / API',
        tags: [
          'Java',
          'Design Patterns',
          'JUnit 5',
          'Mockito'
        ],
        github: 'https://github.com/eulgen/IT-Ticket-Manager',
        demo: '',
        platform: '',
        start: '2024-01',
        end: '2024-01'
      },
      {
        id: 'p5',
        title: 'Online Bookstore API',
        description: 'API REST pour une plateforme de vente de livres : 8 endpoints, opérations CRUD complètes, authentification OAuth 2.0 via Google, et pagination.',
        image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1200&auto=format&fit=crop',
        category: 'Backend / API',
        tags: [
          'FastAPI',
          'MongoDB',
          'OAuth 2.0'
        ],
        github: 'https://github.com/eulgen/online-bookstore-api',
        demo: '',
        platform: '',
        start: '2023-06',
        end: '2023-06'
      },
      {
        id: 'p6',
        title: 'Workspace Booking Platform',
        description: 'Plateforme de réservation d\'espaces de coworking, avec un tableau de bord admin (occupation, revenus) et un flux de réservation complet côté utilisateur.',
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop',
        category: 'Web / Frontend',
        tags: [
          'Nuxt.js',
          'Dashboard',
          'Réservation'
        ],
        github: 'https://github.com/eulgen/work-space-reservation',
        demo: '',
        platform: '',
        start: '2024-01',
        end: '2024-01'
      },
      {
        id: 'p7',
        title: 'World Capitals Quiz API',
        description: 'API REST pour un jeu de quiz sur les capitales du monde, avec logique de génération de questions et suivi de score.',
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop',
        category: 'Backend / API',
        tags: [
          'Node.js',
          'Express'
        ],
        github: 'https://github.com/eulgen/world-capitals-quiz',
        demo: '',
        platform: '',
        start: '2023-01',
        end: '2023-01'
      }
    ]
  }
}
