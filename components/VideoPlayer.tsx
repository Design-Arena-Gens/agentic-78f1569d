'use client'

interface VideoPlayerProps {
  videoUrl: string | null
  isGenerating: boolean
}

export default function VideoPlayer({ videoUrl, isGenerating }: VideoPlayerProps) {
  return (
    <div className="h-full flex flex-col">
      <h2 className="text-2xl font-bold text-white mb-4">Preview</h2>

      <div className="flex-1 bg-slate-900/50 rounded-lg border border-slate-700 overflow-hidden flex items-center justify-center min-h-[400px]">
        {isGenerating ? (
          <div className="text-center space-y-4">
            <div className="relative w-20 h-20 mx-auto">
              <div className="absolute inset-0 border-4 border-blue-500/30 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-blue-500 rounded-full border-t-transparent animate-spin"></div>
            </div>
            <p className="text-slate-400">Creating your video...</p>
          </div>
        ) : videoUrl ? (
          <div className="w-full h-full flex flex-col">
            <video
              key={videoUrl}
              controls
              autoPlay
              className="w-full h-full object-contain"
              src={videoUrl}
            >
              Your browser does not support the video tag.
            </video>
            <div className="p-4 bg-slate-800/50 border-t border-slate-700">
              <a
                href={videoUrl}
                download
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
                Download Video
              </a>
            </div>
          </div>
        ) : (
          <div className="text-center space-y-3">
            <svg
              className="w-24 h-24 mx-auto text-slate-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
              />
            </svg>
            <p className="text-slate-500">Your generated video will appear here</p>
          </div>
        )}
      </div>
    </div>
  )
}
