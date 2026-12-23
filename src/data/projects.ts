export interface Project {
  title: string;
  category: string;
  description: string;
  cover: 'paper' | 'orbit';
  image?: { src: string; alt: string };
  href?: string;
}

// Replace these entries with your own work. A card becomes a link when it has an href.
export const projects: Project[] = [
  {
    title: 'Your first case study',
    category: 'Project placeholder',
    description: 'Tell the story of what you built, who it was for, and one decision that mattered.',
    cover: 'paper',
  },
  {
    title: 'Your favorite experiment',
    category: 'Experiment placeholder',
    description: 'Share a small idea, explain what you tried, and show what came out of it.',
    cover: 'orbit',
  },
];
