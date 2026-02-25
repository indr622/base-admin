const path = require('path')
const { toPascal, writeFile, parseList } = require('../utils/index.cjs')
const { storeTpl } = require('../templates/store.cjs')

module.exports = (program) => {
    program
        .command('store <names>')
        .alias('s')
        .description('Generate Zustand store(s) inside stores/')
        .option('-f, --force', 'Overwrite existing files')
        .action((names, opts) => {
            const items = parseList(names)
            console.log(`\nGenerating ${items.length} store(s)...\n`)

            items.forEach((name) => {
                const filePath = path.join(process.cwd(), 'stores', `${name}.ts`)
                writeFile(filePath, storeTpl(name), opts.force)
            })

            console.log('\nDone!\n')
        })
}
