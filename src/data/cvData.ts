import profileJson from '../content/profile.json';
import experienceJson from '../content/experience.json';
import educationJson from '../content/education.json';
import skillsJson from '../content/skills.json';
import projectsJson from '../content/projects.json';
import contactsJson from '../content/contacts.json';

export interface ExperienceItem {
  id: string;
  period: string;
  location: string;
  role: string;
  company: string;
  summary: string;
  highlights: string[];
  current?: boolean;
  sector: string;
}

export type FormationCategory =
  | 'funeraria'
  | 'gestao-digital'
  | 'seguranca-qualidade'
  | 'base';

export interface FormationItem {
  id: string;
  year: string;
  title: string;
  institution: string;
  hours?: string;
  level?: string;
  category: FormationCategory;
  featured?: boolean;
  modules?: string[];
}

export interface LanguageSkill {
  language: string;
  isNative?: boolean;
  listening: string;
  reading: string;
  spokenInteraction: string;
  spokenProduction: string;
  writing: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  year?: string;
  category?: string;
  summary: string;
  image?: string;
  highlights?: string[];
  link?: string;
}

export interface EmailEntry {
  address: string;
  label: string;
  primary?: boolean;
}

export function resolvePublicAssetUrl(assetPath?: string): string {
  if (!assetPath) return '';
  const trimmed = assetPath.trim();
  if (!trimmed) return '';
  if (/^(https?:|data:|blob:)/i.test(trimmed)) return trimmed;
  const cleaned = trimmed.replace(/^(\.\/)?public\//, '/').replace(/^\/+/, '/');
  return cleaned;
}

export const personalInfo = {
  fullName: profileJson.fullName,
  shortName: profileJson.shortName,
  profession: profileJson.profession,
  kicker: profileJson.kicker,
  heroSummary: profileJson.heroSummary,
  birthDate: profileJson.birthDate,
  nationality: profileJson.nationality,
  address: contactsJson.address,
  regionSummary: profileJson.regionSummary,
  phoneDisplay: contactsJson.phoneDisplay,
  phoneRaw: contactsJson.phoneRaw,
  emails: contactsJson.emails as EmailEntry[],
  portraitUrl: resolvePublicAssetUrl(profileJson.portraitUrl),
  pdfUrl: resolvePublicAssetUrl(contactsJson.pdfUrl),
};

export const heroMetrics = profileJson.heroMetrics;

export const aboutSectionCopy = profileJson.about;

export const experienceSectionCopy = {
  kicker: experienceJson.kicker,
  heading: experienceJson.heading,
  subtitle: experienceJson.subtitle,
};

export const experiences: ExperienceItem[] = experienceJson.items as ExperienceItem[];

export const educationSectionCopy = {
  kicker: educationJson.kicker,
  heading: educationJson.heading,
  subtitle: educationJson.subtitle,
};

export const formations: FormationItem[] = educationJson.items as FormationItem[];

export const formationCategories: {
  id: 'todas' | FormationCategory;
  label: string;
}[] = [
  { id: 'todas', label: `Todas (${formations.length})` },
  { id: 'funeraria', label: 'Serviços Funerários & Luto' },
  { id: 'gestao-digital', label: 'Gestão, Marketing & Digital' },
  { id: 'seguranca-qualidade', label: 'Segurança, Qualidade & Saúde' },
  { id: 'base', label: 'Base & Formação Pedagógica' },
];

export const skillsSectionCopy = {
  kicker: skillsJson.kicker,
  heading: skillsJson.heading,
  subtitle: skillsJson.subtitle,
};

export const digitalSkills: string[] = skillsJson.digitalSkills;

export const languageSkills: LanguageSkill[] = skillsJson.languages as LanguageSkill[];

export const drivingCategories: string[] = skillsJson.drivingCategories;

export const leadershipAndCivic = profileJson.leadershipAndCivic;

export const projectsSectionCopy = {
  kicker: projectsJson.kicker,
  heading: projectsJson.heading,
  subtitle: projectsJson.subtitle,
};

export const projects: ProjectItem[] = (projectsJson.items as ProjectItem[]).map((item) => ({
  ...item,
  image: item.image ? resolvePublicAssetUrl(item.image) : undefined,
}));

export const contactSectionCopy = {
  kicker: contactsJson.kicker,
  heading: contactsJson.heading,
  description: contactsJson.description,
};
