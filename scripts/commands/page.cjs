const path = require('path')
const { toPascal, writeFile, parseList } = require('../utils/index.cjs')
const { pageTpl, loadingTpl } = require('../templates/page.cjs')

module.exports = (program) => {
    program
        .command('page <names>')
        .description('Generate page(s) inside app/(dashboard)')
        .option('-f, --force', 'Overwrite existing files')
        .action((names, opts) => {
            const pages = parseList(names)
            console.log(`\nGenerating ${pages.length} page(s)...\n`)

            pages.forEach((name) => {
                const dir = path.join(process.cwd(), 'app/(dashboard)', name)
                writeFile(path.join(dir, 'page.tsx'), pageTpl(name), opts.force)
                writeFile(path.join(dir, 'loading.tsx'), loadingTpl(name), opts.force)
            })

            console.log('\nDone!\n')
        })
}
