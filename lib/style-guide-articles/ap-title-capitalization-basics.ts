import { AP_INFINITIVE, AP_SOURCES, AP_TITLE_EXAMPLES } from "@/lib/ap-title-case-content"
import type { WritingTipsArticle } from "@/lib/writing-tips-article-data"

export const AP_TITLE_CAPITALIZATION_BASICS_ARTICLE: WritingTipsArticle = {
  slug: "ap-title-capitalization-basics",
  converterLink: {
    anchor: "AP title case converter",
    before: "To check a title of your own, paste it into the ",
    after: " with AP selected. It shows the rule behind every word.",
  },
  tags: ["AP Style", "Journalism", "Capitalization"],
  ctaWord: "ap title case",
  ctaText: "Paste a title and pick AP – the free converter applies the four-letter rule and explains every word it changed.",
  relatedSlugs: ["to-capitalized-in-title-case", "sentence-vs-title-case", "apa-7-title-case-guide", "is-president-capitalized"],
  faqHeading: "Questions about AP capitalization",
  faqItems: [
    {
      question: "Are AP headlines in title case or sentence case?",
      answer:
        "Sentence case. AP capitalizes the first word, proper nouns and the first word after a colon in a news headline. Title case is its rule for the titles of books, films, songs and other works.",
    },
    {
      question: "Is \"with\" capitalized in a title in AP style?",
      answer: "Yes. AP capitalizes prepositions of four or more letters, so the film is \"Gone With the Wind\".",
    },
    {
      question: "Is \"to\" capitalized in a title in AP style?",
      answer:
        "Before a verb, yes: \"How To Write a Headline\". As a preposition, no: \"Mission to Moscow\". APA, Chicago and MLA keep it lowercase in both.",
    },
    {
      question: "Is AP title case the same as APA title case?",
      answer:
        "Nearly. Both capitalize words of four or more letters and lowercase short articles, conjunctions and prepositions. They differ on \"to\" before a verb, which AP capitalizes and APA does not, and on a short preposition at the end of a title: \"The World We Live In\" in AP, \"The World We Live in\" in APA.",
    },
    {
      question: "Are job titles capitalized in AP style?",
      answer:
        "Only a formal title directly before a name: \"Mayor Wei Chen\", but \"Wei Chen, the mayor\". Job descriptions such as astronaut stay lowercase in both positions.",
    },
  ],
  sections: [
    {
      id: "intro",
      blocks: [
        {
          type: "paragraph",
          text: "AP style has two capitalization rules, and the text you are writing decides which one applies. A news headline takes sentence case: *City council approves transit funding*. The title of a book, film, song or other work takes title case: *Gone With the Wind*.",
        },
        {
          type: "paragraph",
          text: "AP title case capitalizes the first word, the last word, every major word, and any preposition or conjunction of four or more letters. It also capitalizes *to* before a verb, which APA, Chicago and MLA do not.",
        },
      ],
    },
    {
      id: "headlines",
      heading: "AP news headlines use sentence case",
      tocLabel: "News headlines",
      blocks: [
        {
          type: "paragraph",
          text: `AP's [headline guidance](${AP_SOURCES.headlines}) is short: "Only the first word and proper nouns are capitalized." The one exception is the first word after a colon, which always takes a capital.`,
        },
        {
          type: "table",
          headers: ["Text", "AP style"],
          rows: [
            ["News headline", "City council approves transit funding"],
            ["Headline with a colon", "Transit vote: What riders should know"],
            ["Title of a report or a book", "City Council Approves Transit Funding"],
          ],
        },
        {
          type: "paragraph",
          text: `You can still choose title case for your own headlines. Asked about *Building Community Through Sports*, [AP's editor](${AP_SOURCES.askTheEditor}) gave both forms: sentence case as the AP headline, title case if you treat it as a composition title. Pick one and keep it across the publication; the [batch checker](/batch-checker) tests a whole list at once, and [Title Case vs Sentence Case](/blog/sentence-vs-title-case) helps with the choice.`,
        },
      ],
    },
    {
      id: "the-rule",
      heading: "Which words are capitalized in AP title case?",
      tocLabel: "AP title case rules",
      blocks: [
        {
          type: "paragraph",
          text: `Nouns, pronouns, verbs, adjectives and adverbs are capitalized at any length, so *Is*, *It* and *Not* take capitals. The rules below cover the small words. They come from AP's composition titles entry, as reproduced by [NC State](${AP_SOURCES.compositionTitles}) and [Missouri State](${AP_SOURCES.compositionUpdate}).`,
        },
        { type: "heading", level: 3, text: "Prepositions and conjunctions of four or more letters" },
        {
          type: "paragraph",
          text: "Four letters is the line. *With*, *From*, *Over* and *Because* are capitalized; *for*, *of*, *on*, *and* and *but* are not. The articles *a*, *an* and *the* are always lowercase inside a title.",
        },
        {
          type: "styleGuideMatrix",
          rowHeader: "Word",
          rows: [
            { label: "in (2 letters)", guides: { ap: false, apa: false, chicago: false, mla: false } },
            { label: "for (3 letters)", guides: { ap: false, apa: false, chicago: false, mla: false } },
            { label: "with (4 letters)", guides: { ap: true, apa: true, chicago: false, mla: false } },
            { label: "over (4 letters)", guides: { ap: true, apa: true, chicago: false, mla: false } },
            { label: "into (4 letters)", guides: { ap: true, apa: true, chicago: false, mla: false } },
            { label: "after (5 letters)", guides: { ap: true, apa: true, chicago: true, mla: false } },
            { label: "through (7 letters)", guides: { ap: true, apa: true, chicago: true, mla: false } },
          ],
        },
        { type: "heading", level: 3, text: "\"To\" before a verb" },
        {
          type: "paragraph",
          text: `AP capitalizes *to* in an infinitive: *${AP_INFINITIVE.ap}*. The other three guides write *${AP_INFINITIVE.others}*. As a preposition, *to* is lowercase in all four: *Mission to Moscow*. More cases are in [Is "To" Capitalized in Title Case?](/blog/to-capitalized-in-title-case)`,
        },
        { type: "heading", level: 3, text: "Both parts of a phrasal verb" },
        {
          type: "paragraph",
          text: "A short word that belongs to the verb is capitalized with it: *What To Look For in a Mate*. The same word before a noun is a preposition again: *A Life of Eating Chocolate for Stamina*. The converter knows the common phrasal verbs, so check a rare one by hand.",
        },
        { type: "heading", level: 3, text: "The first and the last word" },
        {
          type: "paragraph",
          text: "Position outranks everything else. An article or a two-letter preposition is capitalized when it opens or closes the title: *The World We Live In*.",
        },
      ],
    },
    {
      id: "examples",
      heading: "AP title case examples",
      tocLabel: "Examples",
      blocks: [
        { type: "paragraph", text: "Each title below is the converter's output with AP selected." },
        {
          type: "table",
          headers: ["AP title case", "What decides it"],
          rows: AP_TITLE_EXAMPLES.map(({ title, why }) => [title, why]),
        },
        {
          type: "paragraph",
          text: "The [capitalization rules guide](/capitalization-rules-guide?mode=title&style=ap) sets AP beside APA, Chicago and MLA.",
        },
      ],
    },
    {
      id: "composition-titles",
      heading: "Titles of books, films and songs take quotation marks",
      tocLabel: "Quotation marks",
      blocks: [
        {
          type: "paragraph",
          text: "AP puts the title of a work in quotation marks, where academic guides often use italics: the novel \"Beloved\", the film \"Gone With the Wind\". This covers books, films, plays, poems, albums, songs, TV programs, lectures and works of art.",
        },
        {
          type: "paragraph",
          text: "Some titles take no quotation marks: the Bible and other holy books, reference works such as dictionaries, and the names of software, apps and games.",
        },
      ],
    },
    {
      id: "job-titles",
      heading: "Job titles in AP style",
      tocLabel: "Job titles",
      blocks: [
        {
          type: "paragraph",
          text: `Job titles follow a separate rule that has nothing to do with word length. AP capitalizes a formal title only directly before a name. A job description is, in AP's words, ["Always lowercase."](${AP_SOURCES.jobTitles})`,
        },
        {
          type: "table",
          headers: ["AP style", "Why"],
          rows: [
            ["Mayor Wei Chen announced the plan", "Formal title before the name"],
            ["Wei Chen, the mayor, announced the plan", "Title after the name"],
            ["The mayor announced the plan", "No name"],
            ["astronaut Sally Ride", "Job description, not a formal title"],
          ],
        },
        {
          type: "paragraph",
          text: "Two titles have pages of their own: [Is \"President\" Capitalized?](/blog/is-president-capitalized) and [Is \"Professor\" Capitalized?](/blog/is-professor-capitalized)",
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources",
      hideFromToc: true,
      blocks: [
        {
          type: "list",
          items: [
            `[@APStylebook: headline guidance](${AP_SOURCES.headlines}), July 23, 2018`,
            `[AP Stylebook, Ask the Editor](${AP_SOURCES.askTheEditor}), answer of November 13, 2019 (archived)`,
            `[NC State: composition titles](${AP_SOURCES.compositionTitles}), based on the AP entry; it departs from AP on italics`,
            `[Missouri State: Associated Press style updates](${AP_SOURCES.compositionUpdate}), April 25, 2019`,
            `[Poynter: common AP style mistakes](${AP_SOURCES.jobTitles}), 2026`,
          ],
        },
      ],
    },
  ],
}
