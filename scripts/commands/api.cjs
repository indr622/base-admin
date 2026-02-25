const path = require('path')
const { writeFile, parseList } = require('../utils/index.cjs')
const { apiTpl } = require('../templates/api.cjs')

module.exports = (program) => {
    program
        .command('api <names>')
        .description('Generate API route(s) inside app/api/')
        .option('-f, --force', 'Overwrite existing files')
        .action((names, opts) => {
            const items = parseList(names)
            console.log(`\nGenerating ${items.length} API route(s)...\n`)

            items.forEach((name) => {
                const filePath = path.join(process.cwd(), 'app/api', name, 'route.ts')
                writeFile(filePath, apiTpl(name), opts.force)
            })

            console.log('\nDone!\n')
        })
}
