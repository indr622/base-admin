const { toPascal, toCamel } = require("../utils/index.cjs");

const storeTpl = (name) => {
  const pascal = toPascal(name);
  return `import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

type ${pascal}State = {
  // define state here
}

export const use${pascal}Store = create<${pascal}State>()(
  devtools(
    (_set, _get) => ({
      // define actions here
    }),
    { name: '${toCamel(name)}-store' }
  )
)
`;
};

module.exports = { storeTpl };
