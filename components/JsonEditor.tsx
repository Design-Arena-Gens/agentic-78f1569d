'use client'

import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'

interface JsonEditorProps {
  value: string
  onChange: (value: string) => void
}

export default function JsonEditor({ value, onChange }: JsonEditorProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-slate-300">
        JSON Request Payload
      </label>
      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="json-editor w-full h-64 px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-green-400 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm"
          placeholder='{\n  "model": "sora-2-standard",\n  "prompt": "...",\n  "duration": 10\n}'
          spellCheck={false}
        />
      </div>
      <div className="text-xs text-slate-400">
        Edit the JSON payload directly. Changes here override the UI settings.
      </div>
    </div>
  )
}
