/**
 * Shared selection data for the work section: which projects are featured,
 * and which project titles have a case-study page.
 */
import { caseStudies } from "./caseStudies";

/** Curated order — the strongest, most current work first. */
export const FEATURED_TITLES = [
  "PALnxt",
  "Agentic layer at SpeeHive",
  "Scentence",
  "Stock Salt",
];

export const CASE_STUDY_SLUGS: Record<string, string> = Object.fromEntries(
  Object.values(caseStudies).map((study) => [study.title, study.slug]),
);
