const path = require('path')
const { toPascal, writeFile, parseList } = require('../utils/index.cjs')
const { hookTpl } = require('../templates/hook.cjs')

module.exports = (program) => {
    program
        .command('hook <names>')
        .alias('h')
        .description('Generate custom hook(s) inside hooks/')
        .option('-f, --force', 'Overwrite existing files')
        .action((names, opts) => {
            const items = parseList(names)
            console.log(`\nGenerating ${items.length} hook(s)...\n`)

            items.forEach((name) => {
                const hookName = name.startsWith('use') ? name : `use${toPascal(name)}`
                const filePath = path.join(process.cwd(), 'hooks', `${hookName}.ts`)
                writeFile(filePath, hookTpl(hookName), opts.force)
            })

            console.log('\nDone!\n')
        })
}
