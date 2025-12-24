'use client'

import { useState } from 'react'
import axios from 'axios'
import JsonEditor from './JsonEditor'

interface VideoGeneratorFormProps {
  onVideoGenerated: (url: string) => void
  isGenerating: boolean
  setIsGenerating: (generating: boolean) => void
}

type ModelType = 'standard' | 'pro'
type Duration = 10 | 15 | 25

export default function VideoGeneratorForm({
  onVideoGenerated,
  isGenerating,
  setIsGenerating,
}: VideoGeneratorFormProps) {
  const [model, setModel] = useState<ModelType>('standard')
  const [duration, setDuration] = useState<Duration | null>(null)
  const [prompt, setPrompt] = useState('')
  const [negativePrompt, setNegativePrompt] = useState('')
  const [devMode, setDevMode] = useState(false)
  const [jsonPayload, setJsonPayload] = useState('')
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState('')

  const generatePayload = () => {
    return {
      model: model === 'standard' ? 'sora-2-standard' : 'sora-2-pro',
      prompt: prompt,
      negative_prompt: negativePrompt || undefined,
      duration: duration,
      quality: model === 'pro' ? 'high' : 'standard',
      resolution: '1920x1080',
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!duration) {
      setError('Please select a video duration')
      return
    }

    if (!prompt.trim() && !devMode) {
      setError('Please enter a video description')
      return
    }

    setIsGenerating(true)
    setProgress(0)

    const progressInterval = setInterval(() => {
      setProgress((prev) => Math.min(prev + 1, 95))
    }, 500)

    try {
      let payload
      if (devMode && jsonPayload) {
        try {
          payload = JSON.parse(jsonPayload)
        } catch {
          setError('Invalid JSON format')
          clearInterval(progressInterval)
          setIsGenerating(false)
          return
        }
      } else {
        payload = generatePayload()
        setJsonPayload(JSON.stringify(payload, null, 2))
      }

      const response = await axios.post('/api/generate', payload)

      clearInterval(progressInterval)
      setProgress(100)

      if (response.data.videoUrl) {
        onVideoGenerated(response.data.videoUrl)
      } else {
        setError('No video URL returned from API')
      }
    } catch (err: any) {
      clearInterval(progressInterval)
      setError(err.response?.data?.error || 'Failed to generate video')
    } finally {
      setIsGenerating(false)
      setTimeout(() => setProgress(0), 1000)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-3">
          Model Selection
        </label>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setModel('standard')}
            className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all ${
              model === 'standard'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            <div className="text-sm">Sora 2 Standard</div>
            <div className="text-xs opacity-75">Optimized for speed</div>
          </button>
          <button
            type="button"
            onClick={() => setModel('pro')}
            className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all ${
              model === 'pro'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            <div className="text-sm">Sora 2 Pro</div>
            <div className="text-xs opacity-75">Maximum quality</div>
          </button>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-3">
          Duration <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-3 gap-3">
          {[10, 15, 25].map((dur) => (
            <button
              key={dur}
              type="button"
              onClick={() => setDuration(dur as Duration)}
              className={`px-4 py-3 rounded-lg font-medium transition-all ${
                duration === dur
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/50'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {dur}s
            </button>
          ))}
        </div>
      </div>

      {!devMode && (
        <>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Video Description <span className="text-red-500">*</span>
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the video you want to generate... Be specific and detailed."
              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              rows={4}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Negative Prompt (Optional)
            </label>
            <textarea
              value={negativePrompt}
              onChange={(e) => setNegativePrompt(e.target.value)}
              placeholder="What should NOT appear in the video..."
              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              rows={2}
            />
          </div>
        </>
      )}

      <div className="flex items-center justify-between py-3 border-t border-slate-700">
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="checkbox"
            checked={devMode}
            onChange={(e) => {
              setDevMode(e.target.checked)
              if (e.target.checked && !jsonPayload) {
                setJsonPayload(JSON.stringify(generatePayload(), null, 2))
              }
            }}
            className="w-4 h-4 text-blue-600 bg-slate-700 border-slate-600 rounded focus:ring-blue-500"
          />
          <span className="text-sm font-medium text-slate-300">
            Developer Mode (JSON Editor)
          </span>
        </label>
      </div>

      {devMode && (
        <JsonEditor value={jsonPayload} onChange={setJsonPayload} />
      )}

      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm">
          {error}
        </div>
      )}

      {isGenerating && (
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-slate-400">
            <span>Generating video...</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={isGenerating}
        className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
      >
        {isGenerating ? 'Generating...' : 'Generate Video'}
      </button>
    </form>
  )
}
