// This page doubles as a status JSON endpoint for polling during demo.
// In a production app, replace with a proper API + queue.
import 'server-only'
import { NextResponse } from 'next/server'
export const dynamic = 'force-dynamic'
export async function GET(_:Request,{params}:{params:{id:string}}){
  const fs = await import('fs/promises')
  try {
    const raw = await fs.readFile(`./.tmp/${params.id}.json`, 'utf8')
    return NextResponse.json(JSON.parse(raw))
  } catch {
    return NextResponse.json({ status: 'queued' })
  }
}
export default function Page(){ return null }
