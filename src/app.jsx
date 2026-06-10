import React, { useState, useEffect } from 'react'
import GameBoard from './components/GameBoard'
import GameInfo from './components/GameInfo'

const App = () => {
  const [gridSize, setGridSize] = useState(4) // 4x4 по умолчанию
  const [moves, setMoves] = useState(0)
  const [gamesPlayed, setGamesPlayed] = useState(0)
  const [isGameComplete, setIsGameComplete] = useState(false)
  const [key, setKey] = useState(0) // для сброса игры

  const handleMove = () => {
    setMoves(prev => prev + 1)
  }

  const handleGameComplete = () => {
    setIsGameComplete(true)
    setGamesPlayed(prev => prev + 1)
  }

  const resetGame = () => {
    setMoves(0)
    setIsGameComplete(false)
    setKey(prev => prev + 1)
  }

  const changeGridSize = (size) => {
    setGridSize(size)
    resetGame()
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="text-center mb-8">
        <h1 className="text-5xl font-bold text-white mb-2 drop-shadow-lg">
          🎮 Найди пару
        </h1>
        <p className="text-purple-200 text-lg">Найди две плитки одинакового цвета</p>
      </div>

      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-2xl">
        <GameInfo
          moves={moves}
          gamesPlayed={gamesPlayed}
          gridSize={gridSize}
          onReset={resetGame}
          onGridSizeChange={changeGridSize}
          isGameComplete={isGameComplete}
        />

        <GameBoard
          key={key}
          gridSize={gridSize}
          onMove={handleMove}
          onGameComplete={handleGameComplete}
        />
      </div>

      <footer className="text-center mt-8 text-purple-200 text-sm">
        <p>Выберите две плитки одинакового цвета, чтобы они исчезли</p>
      </footer>
    </div>
  )
}

export default App