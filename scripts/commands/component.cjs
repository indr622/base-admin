const path = require('path')
const { toPascal, writeFile, parseList } = require('../utils/index.cjs')
const { componentTpl } = require('../templates/component.cjs')

module.exports = (program) => {
    program
        .command('component <names>')
        .alias('c')
        .description('Generate component(s) inside components/')
        .option('-d, --dir <dir>', 'Sub-directory inside components/', 'ui')
        .option('-f, --force', 'Overwrite existing files')
        .action((names, opts) => {
            const items = parseList(names)
            console.log(`\nGenerating ${items.length} component(s)...\n`)

            items.forEach((name) => {
                const filePath = path.join(process.cwd(), 'components', opts.dir, `${toPascal(name)}.tsx`)
                writeFile(filePath, componentTpl(name), opts.force)
            })

            console.log('\nDone!\n')
        })
}
