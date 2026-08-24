// Textual markov chain generator 


// Return a random element of an array. 

function choice(items) {
  return items[Math.floor(Math.random() * items.length)]
}


class MarkovMachine {

  //build markov machine; read in text.

  constructor(text) {
    let words = text.split(/[ \r\n]+/)
    this.words = words.filter(c => c !== "")
    this.makeChains()
  }

  /** set markov chains:
   *
   *  for text of "the cat in the hat", chains will be
   *  {"the": ["cat", "hat"], "cat": ["in"], "in": ["the"], "hat": [null]} */

  makeChains() {
    const chains = new Map();

    for (let i = 0; i < this.words.length; i++) {
      const word = this.words[i]
      const nextWord = this.words[i + 1] ?? null

      if (chains.has(word)) chains.get(word).push(nextWord)
      else chains.set(word, [nextWord])
    }

    this.chains = chains
  }


  // return random text from chains 

  makeText(numWords = 100) {
    if (this.chains.size === 0) return ""

    // start at a random word from the source text
    let key = choice([...this.chains.keys()])
    const out = []

    // walk the chain until we hit the end (null) or run out of room
    while (out.length < numWords && key !== null) {
      out.push(key)
      key = choice(this.chains.get(key))
    }

    return out.join(" ")
  }
}


module.exports = { MarkovMachine, choice }