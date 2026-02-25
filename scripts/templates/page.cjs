const { toPascal } = require("../utils/index.cjs");

const pageTpl = (name) => {
  const pascal = toPascal(name);
  return `export default function ${pascal}Page() {
  return (
    <div>
      <h1 className="text-2xl font-semibold">${pascal}</h1>
      <p className="text-muted-foreground mt-1">${pascal} page content goes here.</p>
    </div>
  )
}
`;
};

const loadingTpl = (name) => {
  const pascal = toPascal(name);
  return `export default function ${pascal}Loading() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
    </div>
  )
}
`;
};

module.exports = { pageTpl, loadingTpl };
