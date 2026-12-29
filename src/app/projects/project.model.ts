export interface Project {
  /** What was made, not which course it was for. */
  title: string;
  /** What sort of work it is, and the course when there was one. */
  kind: string;
  description: string;
  /** Drawn by scripts/coursework_art.py. */
  image: string;
  url: string;
  languages: string[];
}

/** One chapter of a product page: a heading, a lead sentence, prose, and optional structured content. */
export interface Chapter {
  id: 'idea' | 'build' | 'next';
  heading: string;
  lead: string;
  body: string[];
  /** Spec rows for the build chapter: a label and its value. */
  facts?: { label: string; text: string }[];
  /** Roadmap entries for the next chapter. */
  items?: { title: string; text: string }[];
}

/** Which drawn, animated illustration a product is shown with (see product-art). */
export type ProductArt = 'bambi' | 'filming' | 'climate' | 'quadnty';

export interface ProductLink {
  label: string;
  url: string;
  /** Button text that says what the link is, when the domain alone doesn't. Defaults to the label. */
  text?: string;
}

export interface SocialLink extends ProductLink {
  /** Font Awesome brand class, e.g. "fab fa-instagram". */
  icon: string;
}

export interface PersonalProject {
  id: string;
  title: string;
  /** One line under the name, in the product's own voice. */
  tagline: string;
  logo: string;
  /** Sits beside the text in the project list and at the top of the product page. */
  art: ProductArt;
  /** The first link is the live product and gets the gold button. With none, the button is locked and says Soon. */
  links: ProductLink[];
  socials: SocialLink[];
  chapters: Chapter[];
}
