import React, { useState, useEffect, useMemo } from 'react'

const Tile = ({ color, isFlipped, isMatched, onClick, size }) => {
  const [shouldRender, setShouldRender] = useState(true)
  const [isExiting, setIsExiting] = useState(false)

  // Генерируем фиксированные позиции для блёсток при создании плитки
  const sparkles = useMemo(() => {
    const positions = []
    const numSparkles = 8 // Больше блёсток, но они меньше
    
    for (let i = 0; i < numSparkles; i++) {
      positions.push({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 0.8 + Math.random() * 1.5,
        type: Math.random() > 0.6 ? 'small' : 'normal' // 40% маленьких блёсток
      })
    }
    return positions
  }, []) // Пустой массив зависимостей - генерируется только один раз при создании плитки

  useEffect(() => {
    if (isMatched && !isExiting) {
      setIsExiting(true)
      const timer = setTimeout(() => {
        setShouldRender(false)
      }, 400)
      return () => clearTimeout(timer)
    }
  }, [isMatched, isExiting])

  if (!shouldRender) {
    return <div style={{ width: size, height: size }} />
  }

  // Выбираем цвет блёстки
    const getSparkleColor = () => {
    const colors = ['#FFA500', '#FF8C00', '#FF7F50', '#FF6347', '#FF4500']
    return colors[Math.floor(Math.random() * colors.length)]
    }

  return (
    <div
      onClick={!isExiting ? onClick : undefined}
      style={{ width: size, height: size, position: 'relative' }}
      className={`cursor-pointer ${isExiting ? 'tile-exit' : ''} ${!isExiting && !isFlipped ? 'tile-sparkle' : ''}`}
    >
      <div
        className="relative w-full h-full transition-transform duration-500"
        style={{ 
          transform: !isExiting && isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          transformStyle: 'preserve-3d'
        }}
      >
        {/* Лицевая сторона (цвет) */}
        <div
          className="absolute w-full h-full rounded-xl shadow-lg"
          style={{ 
            backgroundColor: color,
            transform: 'rotateY(180deg)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden'
          }}
        />
        
        {/* Обратная сторона (закрыто) */}
        <div
          className="absolute w-full h-full rounded-xl shadow-lg flex items-center justify-center overflow-hidden"
          style={{
            backgroundColor: '#4F46E5',
            backgroundImage: 'radial-gradient(circle at 30% 40%, rgba(255,255,255,0.2) 2%, transparent 2.5%), radial-gradient(circle at 70% 85%, rgba(255,255,255,0.2) 1.5%, transparent 2%)',
            backgroundSize: '30px 30px, 35px 35px',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden'
          }}
        >
          <span className="text-3xl text-white">?</span>
          
          {/* Блёстки только на закрытых плитках - фиксированные позиции */}
          {!isFlipped && !isExiting && sparkles.map((sparkle) => (
            <div
              key={sparkle.id}
              className={sparkle.type === 'small' ? 'sparkle-small' : 'sparkle'}
              style={{
                top: `${sparkle.top}%`,
                left: `${sparkle.left}%`,
                animationDelay: `${sparkle.delay}s`,
                animationDuration: `${sparkle.duration}s`,
                backgroundColor: getSparkleColor(),
                boxShadow: `0 0 ${sparkle.type === 'small' ? '1px' : '2px'} ${getSparkleColor()}, 0 0 ${sparkle.type === 'small' ? '2px' : '4px'} yellow`
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Tile