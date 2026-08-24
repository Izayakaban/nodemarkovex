// Command-line tool to generate Markov text. 

const fs = require("fs/promises")
const axios = require("axios")
const { MarkovMachine } = require("./markov")

const USAGE = "Usage: node makeText.js (file|url) <path-or-url> [numWords]"

// Read a local file; return its contents as text. 

async function readFile(path) {
  try {
    return await fs.readFile(path, "utf8")
  } catch (err) {
    throw new Error(`Cannot read file: ${path}\n  ${err.message}`)
  }
}


// Fetch a URL; return the response body as text. 

async function readURL(url) {
  try {
    const resp = await axios.get(url)
    return typeof resp.data === "string" ? resp.data : JSON.stringify(resp.data)
  } catch (err) {
    throw new Error(`Cannot read URL: ${url}\n  ${err.message}`)
  }
}


// Get source text from whichever kind of source was requested. 

async function getText(method, source) {
  if (method === "file") return readFile(source)
  if (method === "url") return readURL(source)
  throw new Error(`Unknown method: ${method}\n${USAGE}`)
}


async function main(argv) {
  const [method, source, numWords] = argv

  if (!method || !source) throw new Error(USAGE)

  const text = await getText(method, source)
  const mm = new MarkovMachine(text)

  console.log(mm.makeText(numWords ? Number(numWords) : undefined))
}


main(process.argv.slice(2)).catch(err => {
  console.error(err.message)
  process.exit(1)
})