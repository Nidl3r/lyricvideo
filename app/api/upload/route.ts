import { NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { randomUUID } from 'crypto'

export async function POST(req: Request){
  const form = await req.formData()
  const file = form.get('file') as File
  if (!file) return NextResponse.json({ error:'no file' }, { status:400 })
  const data = Buffer.from(await file.arrayBuffer())
  await mkdir('./uploads', { recursive:true })
  const id = randomUUID()
  const ext = (file.name.split('.').pop() || 'bin').toLowerCase()
  const path = `./uploads/${id}.${ext}`
  await writeFile(path, data)
  // For dev: symlink ./uploads -> public/uploads or copy manually
  return NextResponse.json({ url: `/uploads/${id}.${ext}`, duration: 0 })
}
