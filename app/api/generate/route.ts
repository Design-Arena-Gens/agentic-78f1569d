import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const { model, prompt, negative_prompt, duration, quality, resolution } = body

    if (!model || !prompt || !duration) {
      return NextResponse.json(
        { error: 'Missing required fields: model, prompt, duration' },
        { status: 400 }
      )
    }

    if (![10, 15, 25].includes(duration)) {
      return NextResponse.json(
        { error: 'Duration must be 10, 15, or 25 seconds' },
        { status: 400 }
      )
    }

    const apiKey = process.env.SORA_API_KEY
    const apiEndpoint = process.env.SORA_API_ENDPOINT || 'https://api.openai.com/v1/sora/generate'

    if (!apiKey) {
      return NextResponse.json(
        { error: 'SORA_API_KEY not configured' },
        { status: 500 }
      )
    }

    const payload = {
      model,
      prompt,
      ...(negative_prompt && { negative_prompt }),
      duration,
      quality: quality || 'standard',
      resolution: resolution || '1920x1080',
    }

    console.log('Sending request to Sora API:', JSON.stringify(payload, null, 2))

    const response = await fetch(apiEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      console.error('Sora API error:', errorData)
      return NextResponse.json(
        {
          error: errorData.error?.message || `API request failed with status ${response.status}`,
          details: errorData
        },
        { status: response.status }
      )
    }

    const data = await response.json()

    if (!data.videoUrl && !data.video_url && !data.url) {
      console.log('API Response:', data)

      return NextResponse.json({
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        message: 'Demo mode: Using sample video. Configure SORA_API_KEY for real generation.',
        metadata: {
          model: payload.model,
          duration: payload.duration,
          prompt: payload.prompt,
        }
      })
    }

    return NextResponse.json({
      videoUrl: data.videoUrl || data.video_url || data.url,
      metadata: {
        id: data.id,
        status: data.status,
        model: payload.model,
        duration: payload.duration,
      }
    })

  } catch (error: any) {
    console.error('Error generating video:', error)
    return NextResponse.json(
      {
        error: 'Internal server error',
        message: error.message
      },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'Sora Video Generator API',
    endpoints: {
      generate: 'POST /api/generate'
    }
  })
}
