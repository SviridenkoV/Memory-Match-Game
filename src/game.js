class MemoryGame {
    constructor(boardSize = 4) {
        this.boardSize = boardSize;
        this.totalCards = boardSize * boardSize;
        this.totalPairs = this.totalCards / 2;
        this.cards = [];
        this.openedCards = [];
        this.moves = 0;
        this.lockBoard = false;
        this.gameCompleted = false;
        
        this.colors = [
            '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4',
            '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7B731'
        ];
        
        this.init();
    }
    
    init() {
        this.createCards();
        this.shuffleCards();
        this.render();
        this.updateStats();
    }
    
    createCards() {
        this.cards = [];
        for (let i = 0; i < this.totalPairs; i++) {
            const color = this.colors[i % this.colors.length];
            this.cards.push({ id: i * 2, pairId: i, color: color, isMatched: false, isFlipped: false });
            this.cards.push({ id: i * 2 + 1, pairId: i, color: color, isMatched: false, isFlipped: false });
        }
    }
    
    shuffleCards() {
        for (let i = this.cards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
        }
    }
    
    render() {
        const board = document.getElementById('gameBoard');
        if (!board) return;
        
        board.innerHTML = '';
        this.cards.forEach((card, index) => {
            const cardElement = this.createCardElement(card, index);
            board.appendChild(cardElement);
        });
    }
    
    createCardElement(card, index) {
    const div = document.createElement('div');
    div.className = `relative aspect-square rounded-xl cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-2xl`;
    
    const inner = document.createElement('div');
    inner.className = 'relative w-full h-full transition-all duration-500';
    inner.style.transformStyle = 'preserve-3d';
    
    // Лицевая сторона (открытая карта)
    const front = document.createElement('div');
    front.className = `absolute inset-0 rounded-xl shadow-md flex items-center justify-center`;
    front.style.backgroundColor = card.color;
    front.style.backfaceVisibility = 'hidden';
    front.style.transform = 'rotateY(180deg)';  // Важно: лицевая сторона повернута
    front.style.borderRadius = '0.75rem';
    
    const icon = document.createElement('span');
    icon.className = 'text-3xl md:text-4xl opacity-80';
    icon.textContent = this.getIconForColor(card.color);
    front.appendChild(icon);
    
    // Задняя сторона (закрытая карта)
    const back = document.createElement('div');
    back.className = `absolute inset-0 rounded-xl shadow-md flex items-center justify-center card-back`;
    back.style.backgroundColor = '#2d3748';
    back.style.backgroundImage = 'repeating-linear-gradient(45deg, #4a5568 0px, #4a5568 10px, #2d3748 10px, #2d3748 20px)';
    back.style.backfaceVisibility = 'hidden';
    back.style.transform = 'rotateY(0deg)';  // Задняя сторона видна по умолчанию
    back.style.borderRadius = '0.75rem';
    
    const questionMark = document.createElement('span');
    questionMark.className = 'text-4xl md:text-5xl text-white opacity-70';
    questionMark.textContent = '?';
    back.appendChild(questionMark);
    
    inner.appendChild(front);
    inner.appendChild(back);
    div.appendChild(inner);
    
    // Устанавливаем правильную трансформацию в зависимости от состояния
    if (card.isMatched) {
        inner.style.transform = 'rotateY(180deg)';  // Показываем лицевую сторону
        div.style.opacity = '0.6';
        div.style.cursor = 'default';
    } else if (card.isFlipped) {
        inner.style.transform = 'rotateY(180deg)';  // Открыта - показываем лицевую сторону
    } else {
        inner.style.transform = 'rotateY(0deg)';    // Закрыта - показываем заднюю сторону
    }
    
    if (!card.isMatched && !this.lockBoard && !this.gameCompleted) {
        div.addEventListener('click', () => this.onCardClick(index));
    }
    
    return div;
}
    
    getIconForColor(color) {
        const colorMap = {
            '#FF6B6B': '❤️',
            '#4ECDC4': '💧',
            '#45B7D1': '🌊',
            '#96CEB4': '🍃',
            '#FFEAA7': '⭐',
            '#DDA0DD': '🌸',
            '#98D8C8': '💎',
            '#F7B731': '🔥'
        };
        return colorMap[color] || '🎴';
    }
    
    onCardClick(index) {
        if (this.lockBoard) return;
        
        const card = this.cards[index];
        
        if (card.isFlipped || card.isMatched) return;
        
        card.isFlipped = true;
        this.openedCards.push(index);
        
        this.addFlipAnimation(index);
        
        if (this.openedCards.length === 2) {
            this.moves++;
            this.updateStats();
            this.checkMatch();
        }
        
        this.render();
    }
    
    addFlipAnimation(index) {
        const board = document.getElementById('gameBoard');
        if (board && board.children[index]) {
            board.children[index].classList.add('card-flip');
            setTimeout(() => {
                if (board.children[index]) {
                    board.children[index].classList.remove('card-flip');
                }
            }, 200);
        }
    }
    
    checkMatch() {
        const [index1, index2] = this.openedCards;
        const card1 = this.cards[index1];
        const card2 = this.cards[index2];
        
        if (card1.pairId === card2.pairId) {
            card1.isMatched = true;
            card2.isMatched = true;
            card1.isFlipped = false;
            card2.isFlipped = false;
            
            this.addMatchEffect(index1);
            this.addMatchEffect(index2);
            
            this.openedCards = [];
            this.checkVictory();
        } else {
            this.lockBoard = true;
            setTimeout(() => {
                card1.isFlipped = false;
                card2.isFlipped = false;
                this.openedCards = [];
                this.lockBoard = false;
                this.render();
            }, 800);
        }
        
        this.render();
    }
    
    addMatchEffect(index) {
        const board = document.getElementById('gameBoard');
        if (board && board.children[index]) {
            board.children[index].classList.add('match-glow');
            setTimeout(() => {
                if (board.children[index]) {
                    board.children[index].classList.remove('match-glow');
                }
            }, 500);
        }
    }
    
    checkVictory() {
        const allMatched = this.cards.every(card => card.isMatched === true);
        if (allMatched && !this.gameCompleted) {
            this.gameCompleted = true;
            this.showVictoryMessage();
        }
    }
    
    showVictoryMessage() {
        const victoryDiv = document.getElementById('victoryMessage');
        const finalMovesSpan = document.getElementById('finalMoves');
        if (victoryDiv && finalMovesSpan) {
            finalMovesSpan.textContent = this.moves;
            victoryDiv.classList.remove('hidden');
        }
    }
    
    updateStats() {
        const movesSpan = document.getElementById('moves');
        const matchesSpan = document.getElementById('matchesFound');
        if (movesSpan) movesSpan.textContent = this.moves;
        if (matchesSpan) {
            const matchedCount = this.cards.filter(card => card.isMatched).length / 2;
            matchesSpan.textContent = matchedCount;
        }
    }
    
    reset() {
        this.openedCards = [];
        this.moves = 0;
        this.lockBoard = false;
        this.gameCompleted = false;
        this.createCards();
        this.shuffleCards();
        this.render();
        this.updateStats();
        
        const victoryDiv = document.getElementById('victoryMessage');
        if (victoryDiv) victoryDiv.classList.add('hidden');
    }
}

let game;

document.addEventListener('DOMContentLoaded', () => {
    game = new MemoryGame(4);
    
    const resetBtn = document.getElementById('resetBtn');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => game.reset());
    }
    
    const playAgainBtn = document.getElementById('playAgainBtn');
    if (playAgainBtn) {
        playAgainBtn.addEventListener('click', () => {
            game.reset();
        });
    }
});