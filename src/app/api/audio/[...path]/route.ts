import { NextRequest, NextResponse } from 'next/server'

const BACKEND_URL = process.env.BACKEND_API_URL?.replace('/api/v1', '') || 'http://localhost:8080'

export async function GET(
  request: NextRequest,
  { params }: { params: { path: string[] } }
) {
  try {
    const path = params.path.join('/')
    const backendUrl = `${BACKEND_URL}/media/${path}`
    
    console.log('Proxying audio file:', {
      originalPath: request.url,
      backendUrl,
    })

    const response = await fetch(backendUrl, {
      method: 'GET',
      headers: {
        'Accept': 'audio/*',
      },
    })

    if (!response.ok) {
      console.error('Backend audio fetch failed:', {
        status: response.status,
        statusText: response.statusText,
      })
      return new NextResponse('Audio file not found', { status: response.status })
    }

    const audioBuffer = await response.arrayBuffer()
    const contentType = response.headers.get('content-type') || 'audio/mpeg'

    return new NextResponse(audioBuffer, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Content-Length': audioBuffer.byteLength.toString(),
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'public, max-age=31536000',
      },
    })
  } catch (error) {
    console.error('Error proxying audio file:', error)
    return new NextResponse('Error fetching audio file', { status: 500 })
  }
}
