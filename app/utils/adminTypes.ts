export interface SocialLink { id: string, network: string, url: string }

export interface AdminProfile {
  fullName: string
  role: string
  photo: string
  email: string
  phone: string
  location: string
  description: string
  cv: string
  socials: SocialLink[]
}

export interface Skill { id: string, name: string, icon: string, highlight: boolean }

export interface SkillCategory {
  id: string
  title: string
  description: string
  icon: string
  skills: Skill[]
}

export interface Experience {
  id: string
  position: string
  company: string
  url: string
  logo: string
  color: string
  /** Format AAAA-MM */
  start: string
  /** Format AAAA-MM, vide si poste en cours */
  end: string
  current: boolean
}

export interface Project {
  id: string
  title: string
  description: string
  image: string
  category: string
  tags: string[]
  github: string
  demo: string
  platform: string
  /** Format AAAA-MM */
  start: string
  /** Format AAAA-MM, vide si projet en cours */
  end: string
}

export interface AdminState {
  profile: AdminProfile
  skillCategories: SkillCategory[]
  experiences: Experience[]
  projects: Project[]
}

export const SOCIAL_NETWORKS = ['GitHub', 'LinkedIn', 'GitLab', 'X (Twitter)', 'Facebook', 'Instagram', 'YouTube', 'Medium', 'Dev.to', 'Stack Overflow', 'Autre']

export const SOCIAL_ICONS: Record<string, string> = {
  'GitHub': 'i-simple-icons-github',
  'LinkedIn': 'i-simple-icons-linkedin',
  'GitLab': 'i-simple-icons-gitlab',
  'X (Twitter)': 'i-simple-icons-x',
  'Facebook': 'i-simple-icons-facebook',
  'Instagram': 'i-simple-icons-instagram',
  'YouTube': 'i-simple-icons-youtube',
  'Medium': 'i-simple-icons-medium',
  'Dev.to': 'i-simple-icons-devdotto',
  'Stack Overflow': 'i-simple-icons-stackoverflow',
  'Autre': 'i-lucide-link'
}

export const DEPLOY_PLATFORMS = ['Vercel', 'Render', 'Netlify', 'Railway', 'Fly.io', 'Heroku', 'Cloudflare Pages', 'GitHub Pages', 'Autre']

export const PROJECT_CATEGORIES = ['Backend / API', 'Web / Frontend', 'Mobile', 'DevOps', 'Data / IA', 'Autre']
