/**
 * Engine-checked examples for /blog/ap-title-capitalization-basics.
 *
 * Titles are literals so a reader sees what the page claims;
 * `ap-title-case-content.test.ts` asserts each one against the engine.
 */

/** Pages the AP rules are quoted from. The Stylebook itself is behind a paywall. */
export const AP_SOURCES = {
  headlines: "https://x.com/APStylebook/status/1021397036808265729",
  askTheEditor: "https://web.archive.org/web/20191118123458/https://apstylebook.com/ask_the_editors/last_seven_days",
  compositionTitles: "https://brand.ncsu.edu/editorial-style/composition-titles/",
  compositionUpdate: "https://blogs.missouristate.edu/brand/2019/04/25/associated-press-style-updates/",
  jobTitles: "https://www.poynter.org/reporting-editing/2026/common-ap-style-mistakes-ren-laforme-rants/",
} as const

/** AP and Chicago output for one title that shows the infinitive rule. */
export const AP_INFINITIVE = {
  input: "how to write a headline",
  ap: "How To Write a Headline",
  others: "How to Write a Headline",
}

export interface ApExample {
  title: string
  why: string
}

export const AP_TITLE_EXAMPLES: ApExample[] = [
  { title: "Gone With the Wind", why: "*With* has four letters, *the* is an article" },
  { title: "What I Want To Be When I Grow Up", why: "*To* comes before a verb; *Up* belongs to *grow up*" },
  { title: "Mission to Moscow", why: "*to* is a preposition here" },
  { title: "What To Look For in a Mate", why: "*For* belongs to *look for*; *in* is a preposition" },
  { title: "A Life of Eating Chocolate for Stamina", why: "*for* is a preposition here" },
  { title: "What To Do if It Rains", why: "*if* is a conjunction of two letters" },
  { title: "Life After College", why: "*After* has five letters" },
  { title: "The World We Live In", why: "the last word is always capitalized" },
]
