import { NextResponse } from 'next/server';import { getTournament } from '@/lib/services/game';export async function GET(){return NextResponse.json(await getTournament())}
