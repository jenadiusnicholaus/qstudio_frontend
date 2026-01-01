import { NextRequest, NextResponse } from 'next/server'

const BACKEND_URL = process.env.BACKEND_API_URL || 'http://localhost:8080/api/v1'

export async function GET(request: NextRequest) {
  return proxyRequest(request, 'GET')
}

export async function POST(request: NextRequest) {
  return proxyRequest(request, 'POST')
}

export async function PUT(request: NextRequest) {
  return proxyRequest(request, 'PUT')
}

export async function DELETE(request: NextRequest) {
  return proxyRequest(request, 'DELETE')
}

export async function PATCH(request: NextRequest) {
  return proxyRequest(request, 'PATCH')
}

async function proxyRequest(request: NextRequest, method: string) {
  try {
    const url = new URL(request.url)
    let path = url.pathname.replace('/api/proxy', '')
    const queryParams = url.search
    
    // Ensure trailing slash is preserved for Django API
    if (!path.endsWith('/') && !path.includes('.')) {
      path += '/'
    }
    
    // Preserve trailing slash if present in original URL
    const backendUrl = `${BACKEND_URL}${path}${queryParams}`
    
    console.log('Proxying request:', {
      method,
      originalPath: url.pathname,
      proxyPath: path,
      backendUrl,
      hasTrailingSlash: path.endsWith('/')
    })
    
    // Get the request body for POST/PUT/PATCH requests
    let body = null
    if (['POST', 'PUT', 'PATCH'].includes(method)) {
      body = await request.text()
    }
    
    // Forward headers (exclude some Next.js specific headers)
    const headers: Record<string, string> = {}
    request.headers.forEach((value, key) => {
      if (!key.startsWith('x-') && !key.startsWith('cf-') && key !== 'host') {
        headers[key] = value
      }
    })
    
    const response = await fetch(backendUrl, {
      method,
      headers,
      body,
    })
    
    const responseText = await response.text()
    
    // Create response with CORS headers
    const nextResponse = new NextResponse(responseText, {
      status: response.status,
      statusText: response.statusText,
    })
    
    // Copy response headers
    response.headers.forEach((value, key) => {
      nextResponse.headers.set(key, value)
    })
    
    // Add CORS headers
    nextResponse.headers.set('Access-Control-Allow-Origin', '*')
    nextResponse.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS')
    nextResponse.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
    
    return nextResponse
    
  } catch (error) {
    console.error('Proxy error:', error)
    return NextResponse.json(
      { error: 'Proxy request failed' },
      { status: 500 }
    )
  }
}

// Handle OPTIONS requests for CORS
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  })
}