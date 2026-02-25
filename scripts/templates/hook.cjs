const hookTpl = (name) => {
  return `'use client'

import { useState } from 'react'

export function ${name}() {
  const [data, setData] = useState(null)

  return { data, setData }
}
`;
};

module.exports = { hookTpl };
