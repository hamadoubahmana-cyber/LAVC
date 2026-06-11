import { readFile } from 'node:fs/promises'
const files = ['index.html', 'src/main.js', 'src/styles.css']
for (const file of files) {
  const content = await readFile(file, 'utf8')
  if (!content.trim()) throw new Error(`${file} is empty`)
}
const html = await readFile('index.html', 'utf8')
const js = await readFile('src/main.js', 'utf8')
if (!html.includes('lang="fr"')) throw new Error('Missing French language declaration')
if (!html.includes('name="viewport"')) throw new Error('Missing viewport meta')
if (!js.includes('Laboratoire d’Anthropologie')) throw new Error('Missing primary site content')
console.log('Static checks passed')
