import type { MetadataRoute } from 'next';
import { buildRobots } from '@webcraft/seo';
import { site } from '../content/site.config';

export default function robots(): MetadataRoute.Robots {
  return buildRobots(site);
}
