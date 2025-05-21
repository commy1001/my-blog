import { NextResponse } from 'next/server';
import { mock, Random } from 'mockjs';

export function GET() {
  const data = mock({
    'list|1-10': [
      {
        'name|1': [Random.cname(), Random.cname(), Random.cname()],
        birthday: Random.date('yyyy-MM-dd'),
        address: Random.county(true),
      },
    ],
  });

  return NextResponse.json(data);
}
