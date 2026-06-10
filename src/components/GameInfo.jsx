import React from 'react'

const GameInfo = ({ moves, gamesPlayed, gridSize, onReset, onGridSizeChange, isGameComplete }) => {
  return (
    <div className="mb-6">
      {/* Сообщение о победе */}
      {isGameComplete && (
        <div className="mb-4 p-4 bg-green-500 rounded-xl text-white text-center animate-bounce">
          <span className="text-2xl mr-2">🎉</span>
          Поздравляю! Вы нашли все пары!
          <span className="text-2xl ml-2">🎉</span>
        </div>
      )}

      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="flex gap-6">
          <div className="text-center">
            <p className="text-purple-200 text-sm">Ходы</p>
            <p className="text-white text-3xl font-bold">{moves}</p>
          </div>
          <div className="text-center">
            <p className="text-purple-200 text-sm">Сыграно игр</p>
            <p className="text-white text-3xl font-bold">{gamesPlayed}</p>
          </div>
        </div>

        <div className="flex gap-3">
          <select
            value={gridSize}
            onChange={(e) => onGridSizeChange(Number(e.target.value))}
            className="bg-purple-700 text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-purple-600 transition"
          >
            <option value={4}>4x4 (легко)</option>
            <option value={6}>6x6 (средне)</option>
            <option value={8}>8x8 (сложно)</option>
          </select>

          <button
            onClick={onReset}
            className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-lg font-semibold transition transform hover:scale-105"
          >
            Новая игра
          </button>
        </div>
      </div>
    </div>
  )
}

export default GameInfo