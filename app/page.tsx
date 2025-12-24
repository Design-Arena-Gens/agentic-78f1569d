'use client'

import { useState } from 'react'
import VideoGeneratorForm from '@/components/VideoGeneratorForm'
import VideoPlayer from '@/components/VideoPlayer'

export default function Home() {
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent mb-4">
            Sora Video Generator
          </h1>
          <p className="text-slate-400 text-lg">
            Create stunning AI-generated videos with Sora 2
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-slate-700 p-6">
            <VideoGeneratorForm
              onVideoGenerated={setGeneratedVideo}
              isGenerating={isGenerating}
              setIsGenerating={setIsGenerating}
            />
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-slate-700 p-6">
            <VideoPlayer videoUrl={generatedVideo} isGenerating={isGenerating} />
          </div>
        </div>

        <footer className="mt-16 text-center text-slate-500 text-sm">
          <p>Powered by Sora 2 AI • Built with Next.js & TypeScript</p>
        </footer>
      </div>
    </main>
  )
}
