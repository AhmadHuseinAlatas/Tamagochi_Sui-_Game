import * as React from "react"

type MosqueLevelProps = {
  level: number
}

export function MosqueBackground({ level }: MosqueLevelProps) {
  return (
    <div className="relative w-full h-40 flex items-center justify-center rounded-lg overflow-hidden">
      {/* background dasar */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-100 to-white" />

      {/* masjid sesuai level */}
      {level === 1 && (
        <div className="text-gray-500">🕌 Masjid sederhana</div>
      )}
      {level === 2 && (
        <div className="text-yellow-600">🕌 Masjid lebih terang ✨</div>
      )}
      {level === 3 && (
        <div className="text-yellow-400">🕌 Masjid mewah 🌟</div>
      )}
      {level >= 4 && (
        <div className="text-yellow-300 animate-pulse">
          🕌 Masjid bercahaya penuh ✨🌌
        </div>
      )}
    </div>
  )
}
