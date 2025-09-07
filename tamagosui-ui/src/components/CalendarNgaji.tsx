import { useState } from "react"
import { Card } from "@/components/ui/card"

const TOTAL_DAYS = 30

export default function CalendarNgaji() {
  const [claimed, setClaimed] = useState<number[]>([])

  const claimReward = (day: number) => {
    if (!claimed.includes(day)) {
      setClaimed([...claimed, day])
      alert(`Hadiah hari ke-${day} berhasil diambil! 🎁`)
    }
  }

  return (
    <Card className="p-7">
      <h2 className="text-xl font-bold mb-4 text-center text-white">📆 Kalender Ngaji</h2>
      <div className="grid grid-cols-5 gap-3">
        {Array.from({ length: TOTAL_DAYS }, (_, i) => {
          const day = i + 1
          const isClaimed = claimed.includes(day)
          return (
            <div
              key={day}
              onClick={() => claimReward(day)}
              className={`
                flex items-center justify-center h-16 w-16 rounded-lg cursor-pointer
                border text-sm font-semibold transition-all
                ${isClaimed 
                  ? "bg-green-500 text-white border-green-600 shadow-md scale-95" 
                  : "bg-white/80 text-foreground hover:bg-primary/20 hover:scale-105"}
              `}
            >
              {isClaimed ? "✅" : day}
            </div>
          )
        })}
      </div>
      <p className="mt-4 text-center text-muted-foreground text-sm text-white">
        Login setiap hari untuk mendapatkan hadiah unik ✨
      </p>
    </Card>
  )
}
