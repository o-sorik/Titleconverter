/**
 * Engine-checked examples for /blog/apa-7-title-case-guide.
 *
 * Titles are literals so a reader sees what the page claims;
 * `apa-title-case-content.test.ts` asserts each one against the engine.
 */

export const APA_SOURCES = {
  titleCase: "https://apastyle.apa.org/style-grammar-guidelines/capitalization/title-case",
  sentenceCase: "https://apastyle.apa.org/style-grammar-guidelines/capitalization/sentence-case",
  headings: "https://apastyle.apa.org/style-grammar-guidelines/paper-format/headings",
  samplePapers: "https://apastyle.apa.org/style-grammar-guidelines/paper-format/sample-papers",
} as const

export interface ApaExample {
  title: string
  why: string
}

/** The first three are titles APA prints itself: on its title case page and in its sample papers. */
export const APA_TITLE_EXAMPLES: ApaExample[] = [
  {
    title: "Train Your Mind for Peak Performance: A Science-Based Approach for Achieving Your Goals",
    why: "*for* has three letters; *A* follows a colon; both parts of *Science-Based* are capitalized",
  },
  {
    title: "Comparison of Student Evaluations of Teaching With Online and Paper-Based Administration",
    why: "*With* has four letters; *of* and *and* are short",
  },
  {
    title: "Guided Imagery and Progressive Muscle Relaxation in Group Psychotherapy",
    why: "*and* and *in* are the only minor words",
  },
  { title: "What Is It Like to Be a Bat?", why: "*Is*, *It* and *Be* are major words; *Like* has four letters" },
  { title: "Life as We Know It", why: "*as* is a short conjunction; *We* and *It* are pronouns" },
  { title: "Does It Work? A Review of the Evidence", why: "*A* follows a question mark" },
  { title: "Sleep and Cognition—An Updated Model", why: "*An* follows an em dash" },
  { title: "The World We Live in", why: "*in* is a short preposition, and the last word gets no exception" },
]

/** One title in the four guides, for each point where they part. `input` is what the converter gets. */
export interface GuideComparison {
  point: string
  input: string
  apa: string
  ap: string
  chicago: string
  mla: string
}

export const GUIDE_COMPARISON: GuideComparison[] = [
  {
    point: "Four-letter preposition",
    input: "learning from failure",
    apa: "Learning From Failure",
    ap: "Learning From Failure",
    chicago: "Learning from Failure",
    mla: "Learning from Failure",
  },
  {
    point: "Longer preposition",
    input: "the space between us",
    apa: "The Space Between Us",
    ap: "The Space Between Us",
    chicago: "The Space Between Us",
    mla: "The Space between Us",
  },
  {
    point: "\"To\" before a verb",
    input: "how to write a headline",
    apa: "How to Write a Headline",
    ap: "How To Write a Headline",
    chicago: "How to Write a Headline",
    mla: "How to Write a Headline",
  },
  {
    point: "Short last word",
    input: "the world we live in",
    apa: "The World We Live in",
    ap: "The World We Live In",
    chicago: "The World We Live In",
    mla: "The World We Live In",
  },
]
