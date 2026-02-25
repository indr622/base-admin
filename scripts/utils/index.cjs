const fs = require('fs')
const path = require('path')

/** kebab-case → PascalCase */
function toPascal(str) {
    return str.split(/[-_]/).map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join('')
}

/** kebab-case → camelCase */
function toCamel(str) {
    const pascal = toPascal(str)
    return pascal.charAt(0).toLowerCase() + pascal.slice(1)
}

/** Write file, create dirs if needed. Skip if exists unless --force */
function writeFile(filePath, content, force = false) {
    if (fs.existsSync(filePath) && !force) {
        console.log(`  ⚠  skipped   ${path.relative(process.cwd(), filePath)}  (already exists, use --force to overwrite)`)
        return false
    }
    fs.mkdirSync(path.dirname(filePath), { recursive: true })
    fs.writeFileSync(filePath, content)
    console.log(`  ✔  created   ${path.relative(process.cwd(), filePath)}`)
    return true
}

/** Parse comma-separated list from CLI arg */
function parseList(value) {
    return value.split(',').map((v) => v.trim()).filter(Boolean)
}

module.exports = { toPascal, toCamel, writeFile, parseList }
