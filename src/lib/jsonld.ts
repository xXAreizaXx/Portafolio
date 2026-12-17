import { isPending } from './pending';

interface PersonInput {
  name: string;
  jobTitle: string;
  description: string;
  url: string;
  location: string;
  github: string;
  linkedin: string;
  email: string;
  employer: string;
  image?: string;
}

/** JSON-LD tipo `Person`. Omite los campos que aún son `{{...}}`. */
export function buildPersonJsonLd(input: PersonInput): Record<string, unknown> {
  const sameAs = [input.github, input.linkedin].filter((u) => u && !isPending(u));
  const [city, country] = input.location.split(',').map((s) => s.trim());
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: input.name,
    jobTitle: input.jobTitle,
    description: input.description,
    url: input.url,
    ...(input.image ? { image: input.image } : {}),
    ...(!isPending(input.email) ? { email: input.email } : {}),
    address: { '@type': 'PostalAddress', addressLocality: city, addressCountry: country },
    worksFor: { '@type': 'Organization', name: input.employer },
    knowsLanguage: ['es', 'en'],
    ...(sameAs.length ? { sameAs } : {}),
  };
}
