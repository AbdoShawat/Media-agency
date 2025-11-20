export interface CaseStudy {
  id: number;
  client: string;
  title: string;
  image: string;
  category: string;
}

export interface SocialPostResult {
  platform: 'twitter' | 'instagram' | 'linkedin';
  content: string;
}

export interface Client {
  name: string;
  role: string;
  description: string;
  icon: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
}

export interface StatItem {
  value: string;
  label: string;
}

export enum CopyTone {
  FUNNY = 'Funny',
  SERIOUS = 'Serious',
  UNHINGED = 'Unhinged',
  PROFESSIONAL = 'Professional'
}