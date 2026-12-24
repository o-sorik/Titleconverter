import { describe, expect, test } from "vitest"

import { APA_TITLE_EXAMPLES, GUIDE_COMPARISON } from "./apa-title-case-content"
import { convert } from "./converters"
import { APA_7_TITLE_CASE_GUIDE_ARTICLE } from "./style-guide-articles/apa-7-title-case-guide"

describe("APA title case page", () => {
  test.each(APA_TITLE_EXAMPLES.map((example) => example.title))("the converter returns %s in APA", (title) => {
    expect(convert(title.toLowerCase(), "title", { titleStyle: "apa" })).toBe(title)
    expect(convert(title, "title", { titleStyle: "apa" })).toBe(title)
  })

  test("each word the page explains is spelled as in its title", () => {
    for (const { title, why } of APA_TITLE_EXAMPLES) {
      const words = title.split(/[^\p{L}-]+/u)
      for (const [, quoted] of why.matchAll(/\*([\w-]+)\*/g)) expect(words, title).toContain(quoted)
    }
  })

  test("the comparison table is the converter's output in every guide", () => {
    for (const row of GUIDE_COMPARISON) {
      for (const titleStyle of ["apa", "ap", "chicago", "mla"] as const) {
        expect(convert(row.input, "title", { titleStyle }), `${row.point} / ${titleStyle}`).toBe(row[titleStyle])
      }
    }
  })

  test("FAQ answers carry no inline markup", () => {
    for (const { answer } of APA_7_TITLE_CASE_GUIDE_ARTICLE.faqItems) expect(answer).not.toMatch(/[*[\]]/)
  })
})
