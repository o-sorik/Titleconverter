import { APA_SOURCES, APA_TITLE_EXAMPLES, GUIDE_COMPARISON } from "@/lib/apa-title-case-content"
import type { WritingTipsArticle } from "@/lib/writing-tips-article-data"

export const APA_7_TITLE_CASE_GUIDE_ARTICLE: WritingTipsArticle = {
  slug: "apa-7-title-case-guide",
  converterLink: {
    anchor: "APA title case converter",
    before: "To check a title of your own, paste it into the ",
    after: " with APA selected. It shows the rule behind every word.",
  },
  tags: ["APA Style", "Academic Writing", "Capitalization"],
  ctaWord: "apa title case",
  ctaText: "Paste a title or a heading and pick APA – the free converter applies the four-letter rule and explains every word it changed.",
  relatedSlugs: ["apa-citing-titles", "apa-heading-levels", "mla-vs-apa-headlines", "ap-title-capitalization-basics"],
  faqHeading: "Questions about APA title case",
  faqItems: [
    {
      question: "Does APA use title case or sentence case?",
      answer:
        "Both. Title case is for the title of your paper, all five heading levels, table and figure titles, and works named in your text. Sentence case is for the titles of articles, books and reports in the reference list.",
    },
    {
      question: "Is \"with\" capitalized in an APA title?",
      answer: "Yes. APA capitalizes every word of four letters or more, prepositions included, so \"With\", \"From\" and \"Between\" take capitals.",
    },
    {
      question: "Is \"is\" capitalized in an APA title?",
      answer: "Yes. \"Is\" is a verb, and verbs are major words at any length. The same goes for \"Be\", \"Are\" and \"Do\".",
    },
    {
      question: "Is \"to\" capitalized in an APA title?",
      answer: "Only as the first word, or right after a colon, an em dash or end punctuation. APA writes \"How to Write a Headline\", while AP writes \"How To Write a Headline\".",
    },
    {
      question: "Is the last word capitalized in an APA title?",
      answer:
        "Usually, because it is usually a noun or another major word. APA has no rule for the last word itself, so a preposition of three letters or fewer stays lowercase there. AP, Chicago and MLA capitalize it.",
    },
  ],
  sections: [
    {
      id: "intro",
      blocks: [
        {
          type: "paragraph",
          text: "APA title case capitalizes every word of four letters or more, and every noun, verb, pronoun, adjective and adverb at any length. Articles, short conjunctions and short prepositions stay lowercase, unless they open the title or a new part of it.",
        },
        {
          type: "paragraph",
          text: "APA 7 uses title case for the title of a paper and its headings. In the reference list, the titles of articles and books take sentence case instead. A table below shows which is which.",
        },
      ],
    },
    {
      id: "the-rule",
      heading: "Which words are capitalized in APA title case?",
      tocLabel: "APA title case rules",
      blocks: [
        {
          type: "paragraph",
          text: `The rules below come from [APA's title case page](${APA_SOURCES.titleCase}) and section 6.17 of the *Publication Manual*, 7th edition.`,
        },
        { type: "heading", level: 3, text: "Words of four letters or more" },
        {
          type: "paragraph",
          text: "Length alone is enough: *With*, *From*, *Between* and *Because* are capitalized although they are prepositions and a conjunction.",
        },
        {
          type: "styleGuideMatrix",
          rowHeader: "Word",
          rows: [
            { label: "the (3 letters)", guides: { ap: false, apa: false, chicago: false, mla: false } },
            { label: "and (3 letters)", guides: { ap: false, apa: false, chicago: false, mla: false } },
            { label: "of (2 letters)", guides: { ap: false, apa: false, chicago: false, mla: false } },
            { label: "with (4 letters)", guides: { ap: true, apa: true, chicago: false, mla: false } },
            { label: "from (4 letters)", guides: { ap: true, apa: true, chicago: false, mla: false } },
            { label: "about (5 letters)", guides: { ap: true, apa: true, chicago: true, mla: false } },
            { label: "between (7 letters)", guides: { ap: true, apa: true, chicago: true, mla: false } },
          ],
        },
        { type: "heading", level: 3, text: "Short nouns, verbs, pronouns, adjectives and adverbs" },
        {
          type: "paragraph",
          text: "These are major words however short they are, so *Is*, *Be*, *It*, *We* and *Not* take capitals. Lowercasing *is* in a heading is a common mistake.",
        },
        { type: "heading", level: 3, text: "Short words that stay lowercase" },
        { type: "paragraph", text: "Only words of three letters or fewer from these three groups are lowercase:" },
        {
          type: "list",
          items: [
            "**Articles** – *a*, *an*, *the*",
            "**Short conjunctions** – *and*, *as*, *but*, *for*, *if*, *nor*, *or*, *so*, *yet*",
            "**Short prepositions** – *as*, *at*, *by*, *for*, *in*, *of*, *off*, *on*, *per*, *to*, *up*, *via*",
          ],
        },
        { type: "heading", level: 3, text: "Both parts of a hyphenated word" },
        {
          type: "paragraph",
          text: "APA capitalizes the second part of a hyphenated major word: *Self-Report*, not *Self-report*. A minor word inside the compound stays lowercase, as in *Step-by-Step*.",
        },
        { type: "heading", level: 3, text: "The first word after a colon, an em dash or a question mark" },
        {
          type: "paragraph",
          text: "A break starts the title again, so even an article is capitalized after it: *Does It Work? A Review of the Evidence*. APA names the colon, the em dash and end punctuation. [Do You Capitalize After a Colon?](/blog/do-you-capitalize-after-a-colon) covers running text, where the rule is different.",
        },
        { type: "heading", level: 3, text: "The last word has no rule of its own" },
        {
          type: "paragraph",
          text: "AP, Chicago and MLA capitalize the last word whatever it is. APA makes exceptions for the first word and for the word after a break, and does not mention the last one. By that rule a short preposition stays lowercase even there: *The World We Live in*. If the word belongs to the verb, it is an adverb and takes a capital: *How to Log In*.",
        },
      ],
    },
    {
      id: "examples",
      heading: "APA title case examples",
      tocLabel: "Examples",
      blocks: [
        {
          type: "paragraph",
          text: `Each title is the converter's output with APA selected. The first three are printed by APA itself, on its [title case page](${APA_SOURCES.titleCase}) and in its [sample papers](${APA_SOURCES.samplePapers}).`,
        },
        {
          type: "table",
          headers: ["APA title case", "What decides it"],
          rows: APA_TITLE_EXAMPLES.map(({ title, why }) => [title, why]),
        },
        {
          type: "paragraph",
          text: "Check two things by hand. Type acronyms in capitals (*BDNF*), because a converter cannot recognize every one in lowercase. And keep the second part of a species name lowercase: *Drosophila melanogaster*.",
        },
      ],
    },
    {
      id: "where-it-applies",
      heading: "Where APA uses title case and where sentence case",
      tocLabel: "Title or sentence case",
      blocks: [
        {
          type: "table",
          headers: ["Element", "Case", "Example"],
          rows: [
            ["Title of your paper", "Title case", "The Effects of Sleep Loss on Working Memory"],
            ["Headings, levels 1–5", "Title case", "Participants and Procedure"],
            ["Table and figure titles", "Title case", "Mean Reaction Times by Condition"],
            ["Works named in your text", "Title case", "“Turning Frowns (and Smiles) Upside Down”"],
            ["Journal names, everywhere", "Title case", "Journal of Latinx Psychology"],
            ["Articles, books and reports in the reference list", "Sentence case", "The effects of sleep loss on working memory"],
          ],
        },
        {
          type: "paragraph",
          text: "The same article title therefore appears in title case in your text and in sentence case in the reference list. [Citing Titles in APA](/blog/apa-citing-titles) goes through the source types, and [APA heading levels](/blog/apa-heading-levels) shows the layout of all five levels.",
        },
      ],
    },
    {
      id: "apa-vs-others",
      heading: "How APA differs from AP, Chicago and MLA",
      tocLabel: "APA vs other guides",
      blocks: [
        {
          type: "table",
          headers: ["Where they differ", "APA", "AP", "Chicago", "MLA"],
          rows: GUIDE_COMPARISON.map(({ point, apa, ap, chicago, mla }) => [point, apa, ap, chicago, mla]),
        },
        {
          type: "paragraph",
          text: "For a paper that could follow either guide, [MLA vs APA](/blog/mla-vs-apa-headlines) compares the two. The [capitalization rules guide](/capitalization-rules-guide?mode=title&style=apa) covers all four.",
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
            `[APA Style: title case capitalization](${APA_SOURCES.titleCase}); *Publication Manual*, 7th ed., section 6.17`,
            `[APA Style: sentence case capitalization](${APA_SOURCES.sentenceCase})`,
            `[APA Style: headings](${APA_SOURCES.headings}) and [sample papers](${APA_SOURCES.samplePapers})`,
          ],
        },
      ],
    },
  ],
}
