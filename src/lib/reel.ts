import { getContent, transitionName, type Locale } from './i18n';

/**
 * How each project looks: `tint` colours the glows while the project is on
 * screen, `focus` is where the subject sits in the photo (x and y, in
 * percent), so tight crops keep it in view, and `ems` is how wide the
 * client name sets in the display type (Inter Tight 500, -0.055em), so case
 * titles can fill the width exactly.
 */
interface Look {
  tint: string;
  focus: [number, number];
  ems: number;
}

const looks: Record<string, Look> = {
  'ostra-bank': { tint: '#6fe0d0', focus: [58, 78], ems: 4.3 },
  'musee-lumen': { tint: '#ffb054', focus: [47, 58], ems: 5.63 },
  fernhollow: { tint: '#d4ff3f', focus: [34, 72], ems: 4.26 },
  nordfjell: { tint: '#3d9dff', focus: [50, 52], ems: 3.16 },
  'vexa-motion': { tint: '#a98bff', focus: [46, 48], ems: 4.85 },
  copperline: { tint: '#ff8158', focus: [42, 62], ems: 4.25 },
};

/** The look of one project; unknown projects get lime and a size estimate. */
export function lookFor(slug: string, name = ''): Look {
  return looks[slug] ?? { tint: '#d4ff3f', focus: [50, 50], ems: name.length * 0.5 };
}

/** One shot per case study, in the order of work.json. */
export function getShots(locale: Locale) {
  const { work } = getContent(locale);
  return work.projects.map((project) => ({
    ...lookFor(project.slug, project.client),
    client: project.client,
    industry: work.industries[project.industry as keyof typeof work.industries],
    year: project.year,
    image: project.image,
    href: `/${locale}/work/${project.slug}/`,
    vtName: transitionName('work', project.slug),
  }));
}
