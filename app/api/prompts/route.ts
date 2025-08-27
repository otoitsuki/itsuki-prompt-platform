import { NextResponse } from 'next/server'
import { getPromptsFromFiles } from '@/lib/prompts-server'

export async function GET() {
  try {
    const prompts = await getPromptsFromFiles()
    return NextResponse.json(prompts)
  } catch (error) {
    console.error('Error fetching prompts:', error)
    return NextResponse.json({ error: 'Failed to fetch prompts' }, { status: 500 })
  }
}
