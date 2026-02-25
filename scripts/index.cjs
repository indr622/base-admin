const { Command } = require('commander')
const pkg = require('../package.json')

const program = new Command()

program
    .name('dev')
    .description('CLI tools for development')
    .version(pkg.version ?? '0.1.0')

// ── Register commands ─────────────────────────────────────────────────────────

require('./commands/page.cjs')(program)
require('./commands/component.cjs')(program)
require('./commands/store.cjs')(program)
require('./commands/api.cjs')(program)
require('./commands/hook.cjs')(program)

program.parse(process.argv)
