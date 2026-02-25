const apiTpl = (_name) => {
  return `import { NextRequest, NextResponse } from 'next/server'

export async function GET(_req: NextRequest) {
  return NextResponse.json({ data: [] })
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  return NextResponse.json({ data: body }, { status: 201 })
}
`;
};

module.exports = { apiTpl };
