const { MarkovMachine } = require("./markov")


describe("makeChains", () => {
  test("builds the chains from the handout example", () => {
    const mm = new MarkovMachine("the cat in the hat")

    expect(mm.chains.get("the")).toEqual(["cat", "hat"])
    expect(mm.chains.get("cat")).toEqual(["in"])
    expect(mm.chains.get("in")).toEqual(["the"])
    expect(mm.chains.get("hat")).toEqual([null])
  });

  test("records a repeated word's every follower", () => {
    const mm = new MarkovMachine("the cat in the hat is in the hat")

    expect(mm.chains.get("the")).toEqual(["cat", "hat", "hat"])
    expect(mm.chains.get("in")).toEqual(["the", "the"])
    expect(mm.chains.get("hat")).toEqual(["is", null])
  })

  test("splits on newlines and collapses extra whitespace", () => {
    const mm = new MarkovMachine("the cat\n\nin   the\r\nhat")

    expect(mm.words).toEqual(["the", "cat", "in", "the", "hat"])
  })
})


describe("makeText", () => {
  const text = "the cat in the hat is in the hat";
  const mm = new MarkovMachine(text)
  const vocabulary = new Set(mm.words)

  test("never returns more than numWords words", () => {
    for (let i = 0; i < 50; i++) {
      const words = mm.makeText(5).split(" ");
      expect(words.length).toBeLessThanOrEqual(5)
    }
  })

  test("only uses words from the source text", () => {
    for (let i = 0; i < 50; i++) {
      for (const word of mm.makeText(20).split(" ")) {
        expect(vocabulary.has(word)).toBe(true)
      }
    }
  })

  test("every adjacent pair is a real transition in the source", () => {
    for (let i = 0; i < 50; i++) {
      const words = mm.makeText(20).split(" ")
      for (let j = 0; j < words.length - 1; j++) {
        expect(mm.chains.get(words[j])).toContain(words[j + 1])
      }
    }
  })

  test("stops early only at a word that can end the text", () => {
    for (let i = 0; i < 50; i++) {
      const words = mm.makeText(100).split(" ")
      if (words.length < 100) {
        expect(mm.chains.get(words[words.length - 1])).toContain(null)
      }
    }
  })

  test("never emits the string 'null'", () => {
    for (let i = 0; i < 50; i++) {
      expect(mm.makeText(20)).not.toMatch(/\bnull\b/)
    }
  })

  test("handles empty source text", () => {
    expect(new MarkovMachine("").makeText()).toBe("")
  })
})