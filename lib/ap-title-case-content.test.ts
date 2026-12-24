import { describe, expect, test } from "vitest"

import { AP_INFINITIVE, AP_TITLE_EXAMPLES } from "./ap-title-case-content"
import { convert } from "./converters"
import { AP_TITLE_CAPITALIZATION_BASICS_ARTICLE } from "./style-guide-articles/ap-title-capitalization-basics"

describe("AP title case examples", () => {
  test.each(AP_TITLE_EXAMPLES.map((example) => example.title))("the converter returns %s in AP", (title) => {
    expect(convert(title.toLowerCase(), "title", { titleStyle: "ap" })).toBe(title)
    expect(convert(title, "title", { titleStyle: "ap" })).toBe(title)
  })

  test("only AP capitalizes the infinitive", () => {
    expect(convert(AP_INFINITIVE.input, "title", { titleStyle: "ap" })).toBe(AP_INFINITIVE.ap)
    for (const titleStyle of ["apa", "chicago", "mla"] as const) {
      expect(convert(AP_INFINITIVE.input, "title", { titleStyle })).toBe(AP_INFINITIVE.others)
    }
  })

  test("each word the page explains is spelled as in its title", () => {
    for (const { title, why } of AP_TITLE_EXAMPLES) {
      const words = title.split(" ")
      for (const [, quoted] of why.matchAll(/\*(\w+)\*/g)) expect(words, title).toContain(quoted)
    }
  })

  test("FAQ answers carry no inline markup", () => {
    for (const { answer } of AP_TITLE_CAPITALIZATION_BASICS_ARTICLE.faqItems) expect(answer).not.toMatch(/[*[\]]/)
  })
})
