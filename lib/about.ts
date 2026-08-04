/**
 * About-page content. Short, fixed copy → typed strings (promote `lede`/`body`
 * to an MDX file later if the bio grows into rich multi-paragraph text).
 *
 * `lede` is the opening claim, set large in serif italic; `body` is the rest of
 * the same paragraph at reading size.
 */

export type About = {
  lede: string;
  body: string;
};

export const about: About = {
  lede:
    "I'm a technical content writer with over three years of experience, and I make complex, technical subject matter into writing people actually want to read.",
  body:
    "I started in real estate and brand building, and that's where I learned to write for an audience that doesn't share your background, and make something unfamiliar worth paying attention to. I bring that same instinct into B2B writing today. Long-form blogs, white papers, case studies, newsletters, and thought leadership pieces for founders and CEOs. I write about cloud infrastructure, cybersecurity, SaaS, and enterprise tech, the areas where getting it wrong is easy, and getting it right actually matters. I work closely with product and engineering teams, and I know good technical writing starts with asking the right questions before writing a single line. That's what I do. That's what I'm good at.",
};
