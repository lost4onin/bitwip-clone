import { getContent, transitionName, type Locale } from './i18n';

/**
 * How each project looks in the reel: `tint` colours the hero's glow while
 * the project is on screen, `focus` is where the subject sits in the photo
 * (x and y, in percent), so tight crops keep it in view.
 */
const looks: Record<string, { tint: string; focus: [number, number] }> = {
  'ostra-bank': { tint: '#6fe0d0', focus: [58, 78] },
  'musee-lumen': { tint: '#ffb054', focus: [47, 58] },
  fernhollow: { tint: '#d4ff3f', focus: [34, 72] },
  nordfjell: { tint: '#3d9dff', focus: [50, 52] },
  'vexa-motion': { tint: '#a98bff', focus: [46, 48] },
  copperline: { tint: '#ff8158', focus: [42, 62] },
};
const defaultLook: (typeof looks)[string] = { tint: '#d4ff3f', focus: [50, 50] };

/** One shot per case study, in the order of work.json. */
export function getShots(locale: Locale) {
  const { work } = getContent(locale);
  return work.projects.map((project) => ({
    ...(looks[project.slug] ?? defaultLook),
    client: project.client,
    industry: work.industries[project.industry as keyof typeof work.industries],
    year: project.year,
    image: project.image,
    href: `/${locale}/work/${project.slug}/`,
    vtName: transitionName('work', project.slug),
  }));
}
