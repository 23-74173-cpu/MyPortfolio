import { ComponentProps } from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';

type IconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

export type Skill = {
  name: string;
  icon: IconName;
  color: string;
  category: string;
};

export const skillCategories = [
  'Languages',
  'Frameworks',
  'Databases',
  'DevOps & Hosting',
  'Operating Systems',
  'Hardware',
  'Special',
] as const;

export const skills: Skill[] = [
  { name: 'HTML', icon: 'language-html5', color: '#E44D26', category: 'Languages' },
  { name: 'CSS', icon: 'language-css3', color: '#264DE4', category: 'Languages' },
  { name: 'JavaScript', icon: 'language-javascript', color: '#F7DF1E', category: 'Languages' },
  { name: 'TypeScript', icon: 'language-typescript', color: '#3178C6', category: 'Languages' },
  { name: 'Java', icon: 'language-java', color: '#ED8B00', category: 'Languages' },
  { name: 'C++', icon: 'language-cpp', color: '#00599C', category: 'Languages' },
  { name: 'C#', icon: 'language-csharp', color: '#68217A', category: 'Languages' },

  { name: 'React', icon: 'react', color: '#61DAFB', category: 'Frameworks' },
  { name: 'React Native', icon: 'cellphone-link', color: '#61DAFB', category: 'Frameworks' },
  { name: 'Next.js', icon: 'triangle', color: '#000000', category: 'Frameworks' },
  { name: 'Tailwind CSS', icon: 'tailwind', color: '#06B6D4', category: 'Frameworks' },
  { name: 'Bootstrap 5', icon: 'bootstrap', color: '#7952B3', category: 'Frameworks' },
  { name: 'Laravel', icon: 'language-php', color: '#FF2D20', category: 'Frameworks' },
  { name: 'Node.js', icon: 'nodejs', color: '#339933', category: 'Frameworks' },

  { name: 'Supabase', icon: 'database', color: '#3ECF8E', category: 'Databases' },
  { name: 'PostgreSQL', icon: 'database', color: '#4169E1', category: 'Databases' },
  { name: 'MySQL', icon: 'database', color: '#4479A1', category: 'Databases' },
  { name: 'SQLite', icon: 'database', color: '#003B57', category: 'Databases' },

  { name: 'Docker', icon: 'docker', color: '#2496ED', category: 'DevOps & Hosting' },
  { name: 'Git', icon: 'git', color: '#F05032', category: 'DevOps & Hosting' },
  { name: 'Vercel', icon: 'triangle-outline', color: '#000000', category: 'DevOps & Hosting' },
  { name: 'Railway', icon: 'train', color: '#0B0D0E', category: 'DevOps & Hosting' },
  { name: 'Hostinger', icon: 'server', color: '#673DE6', category: 'DevOps & Hosting' },

  { name: 'Ubuntu', icon: 'ubuntu', color: '#E95420', category: 'Operating Systems' },
  { name: 'Raspberry Pi OS', icon: 'raspberry-pi', color: '#C51A4A', category: 'Operating Systems' },
  { name: 'Mint', icon: 'linux', color: '#87C540', category: 'Operating Systems' },
  { name: 'Windows', icon: 'microsoft-windows', color: '#00A4EF', category: 'Operating Systems' },

  { name: 'Arduino', icon: 'chip', color: '#00979D', category: 'Hardware' },
  { name: 'Raspberry Pi', icon: 'raspberry-pi', color: '#C51A4A', category: 'Hardware' },

  { name: 'Plantito', icon: 'flower', color: '#16A34A', category: 'Special' },
  { name: 'Bird Lover', icon: 'bird', color: '#0EA5E9', category: 'Special' },
  { name: 'Diwata Pares', icon: 'food', color: '#F59E0B', category: 'Special' },
  { name: 'Kanto Fried Chicken', icon: 'food-variant', color: '#DC2626', category: 'Special' },
  { name: 'Tokwang Sisig', icon: 'food', color: '#EA580C', category: 'Special' },
  { name: 'Dubai Chewie Cookie', icon: 'cookie', color: '#D97706', category: 'Special' },
];
