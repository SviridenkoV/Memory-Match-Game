import React, { useState, useEffect, useCallback, useRef } from 'react'
import Tile from './Tile'

const GameBoard = ({ gridSize, onMove, onGameComplete }) => {
  const [tiles, setTiles] = useState([])
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [isLocked, setIsLocked] = useState(false)
  const gameCompletedRef = useRef(false)

  const generateColors = useCallback(() => {
    const totalTiles = gridSize * gridSize
    const numPairs = totalTiles / 2
    
    const colors = []
    for (let i = 0; i < numPairs; i++) {
      const hue = (i * 360 / numPairs) % 360
      const color = `hsl(${hue}, 70%, 60%)`
      colors.push(color, color)
    }
    
    for (let i = colors.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[colors[i], colors[j]] = [colors[j], colors[i]]
    }
    
    return colors.map((color, index) => ({
      id: index,
      color: color,
      isFlipped: false,
      isMatched: false
    }))
  }, [gridSize])

  useEffect(() => {
    setTiles(generateColors())
    setSelectedIndex(null)
    setIsLocked(false)
    gameCompletedRef.current = false
  }, [gridSize, generateColors])

  useEffect(() => {
    if (!gameCompletedRef.current && tiles.length > 0) {
      const allMatched = tiles.every(tile => tile.isMatched)
      if (allMatched) {
        gameCompletedRef.current = true
        onGameComplete()
      }
    }
  }, [tiles, onGameComplete])

  const handleTileClick = (index) => {
    if (isLocked) return
    if (tiles[index].isMatched) return
    if (selectedIndex === index) return

    if (selectedIndex === null) {
      const newTiles = [...tiles]
      newTiles[index].isFlipped = true
      setTiles(newTiles)
      setSelectedIndex(index)
    } else {
      onMove()
      setIsLocked(true)
      
      const newTiles = [...tiles]
      newTiles[index].isFlipped = true
      setTiles(newTiles)
      
      const firstTile = tiles[selectedIndex]
      const secondTile = tiles[index]
      
      if (firstTile.color === secondTile.color) {
        // Совпали - запускаем анимацию исчезновения
        setTimeout(() => {
          const updatedTiles = [...tiles]
          updatedTiles[selectedIndex].isMatched = true
          updatedTiles[index].isMatched = true
          updatedTiles[selectedIndex].isFlipped = false
          updatedTiles[index].isFlipped = false
          setTiles(updatedTiles)
          setSelectedIndex(null)
          setIsLocked(false)
        }, 500)
      } else {
        // Не совпали - просто закрываем
        setTimeout(() => {
          const updatedTiles = [...tiles]
          updatedTiles[selectedIndex].isFlipped = false
          updatedTiles[index].isFlipped = false
          setTiles(updatedTiles)
          setSelectedIndex(null)
          setIsLocked(false)
        }, 1000)
      }
    }
  }

  const getTileSize = () => {
    const baseSize = 80
    const minSize = 60
    const size = Math.max(minSize, baseSize - (gridSize - 4) * 5)
    return `${size}px`
  }

  return (
    <div className="flex justify-center items-center py-6">
      <div 
        className="grid gap-3"
        style={{
          gridTemplateColumns: `repeat(${gridSize}, minmax(${getTileSize()}, auto))`
        }}
      >
        {tiles.map((tile, index) => (
          <Tile
            key={tile.id}
            color={tile.color}
            isFlipped={tile.isFlipped}
            isMatched={tile.isMatched}
            onClick={() => handleTileClick(index)}
            size={getTileSize()}
          />
        ))}
      </div>
    </div>
  )
}

export default GameBoard