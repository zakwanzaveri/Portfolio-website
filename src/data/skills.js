import {
  Code, Terminal, GitBranch, Database, Globe, Layers,
  Paintbrush, PenTool, Palette, Layout, Component,
  CheckCircle, TestTube, Bug, Zap,
  Server, Container, Cloud,
} from 'lucide-react';

export const skills = [
  {
    category: 'Frontend',
    icon: Code,
    items: [
      { name: 'React', icon: Component },
      { name: 'TypeScript', icon: Code },
      { name: 'Next.js', icon: Globe },
      { name: 'Tailwind CSS', icon: Layout },
      { name: 'Framer Motion', icon: Zap },
      { name: 'CSS Animations', icon: Layers },
    ],
  },
  {
    category: 'Tools & Workflow',
    icon: Terminal,
    items: [
      { name: 'Git', icon: GitBranch },
      { name: 'Vite', icon: Zap },
      { name: 'ESLint', icon: CheckCircle },
      { name: 'Prettier', icon: PenTool },
      { name: 'Storybook', icon: Component },
      { name: 'Chrome DevTools', icon: Bug },
    ],
  },
  {
    category: 'Design & UI',
    icon: Paintbrush,
    items: [
      { name: 'Figma', icon: Paintbrush },
      { name: 'Design Systems', icon: Palette },
      { name: 'Prototyping', icon: PenTool },
      { name: 'Accessibility (a11y)', icon: Layout },
      { name: 'Responsive Design', icon: Globe },
      { name: 'Motion Design', icon: Zap },
    ],
  },
  {
    category: 'Testing & Quality',
    icon: TestTube,
    items: [
      { name: 'Vitest', icon: TestTube },
      { name: 'React Testing Library', icon: CheckCircle },
      { name: 'Playwright', icon: Globe },
      { name: 'Chromatic', icon: Component },
      { name: 'Performance Auditing', icon: Zap },
      { name: 'CI/CD Pipelines', icon: Server },
    ],
  },
];

export const allSkills = skills.flatMap((cat) =>
  cat.items.map((item) => ({ ...item, category: cat.category }))
);