const Renderer = (function() {
    'use strict';

    const PIECE_UNICODE = {
        'wk': '♔', 'wq': '♕', 'wr': '♖', 'wb': '♗', 'wn': '♘', 'wp': '♙',
        'bk': '♚', 'bq': '♛', 'br': '♜', 'bb': '♝', 'bn': '♞', 'bp': '♟'
    };

    let boardElement = null;

    function createBoard() {
        boardElement = document.getElementById('chess-board');
        if (!boardElement) {
            console.error('Chess board element not found');
            return;
        }

        boardElement.innerHTML = '';

        for (let rank = 7; rank >= 0; rank--) {
            for (let file = 0; file < 8; file++) {
                const square = document.createElement('div');
                square.className = 'chess-board__square';

                const isLight = (rank + file) % 2 !== 0;
                square.classList.add(isLight ? 'chess-board__square--light' : 'chess-board__square--dark');

                square.dataset.rank = rank;
                square.dataset.file = file;

                if (rank === 0) {
                    const fileLabel = document.createElement('span');
                    fileLabel.className = 'square-label square-label--file';
                    fileLabel.textContent = String.fromCharCode(97 + file);
                    square.appendChild(fileLabel);
                }

                if (file === 0) {
                    const rankLabel = document.createElement('span');
                    rankLabel.className = 'square-label square-label--rank';
                    rankLabel.textContent = rank + 1;
                    square.appendChild(rankLabel);
                }

                boardElement.appendChild(square);
            }
        }
    }

    function renderPieces(boardState) {
        if (!boardElement || !boardState) {
            return;
        }

        const squares = boardElement.querySelectorAll('.chess-board__square');

        squares.forEach(square => {
            const rank = parseInt(square.dataset.rank);
            const file = parseInt(square.dataset.file);
            const piece = boardState.board[rank][file];

            const existingPieces = square.querySelectorAll('.chess-piece');
            existingPieces.forEach(p => p.remove());

            square.classList.remove('chess-board__square--has-piece');

            if (piece) {
                const pieceElement = document.createElement('span');
                pieceElement.className = 'chess-piece';
                pieceElement.classList.add(`chess-piece--${piece.color === 'w' ? 'white' : 'black'}`);

                const pieceKey = piece.color + piece.type;
                pieceElement.textContent = PIECE_UNICODE[pieceKey] || '?';

                square.appendChild(pieceElement);
                square.classList.add('chess-board__square--has-piece');
            }
        });
    }

    function highlightSquares(squareSet) {
        if (!boardElement) {
            return;
        }

        squareSet.forEach(coord => {
            const square = getSquareElement(coord.rank, coord.file);
            if (square) {
                square.classList.add('chess-board__square--highlighted');
            }
        });
    }

    function clearHighlights() {
        if (!boardElement) {
            return;
        }

        const highlightedSquares = boardElement.querySelectorAll('.chess-board__square--highlighted');
        highlightedSquares.forEach(square => {
            square.classList.remove('chess-board__square--highlighted');
        });
    }

    function highlightSelectedPiece(rank, file) {
        clearSelectedPiece();

        const square = getSquareElement(rank, file);
        if (square) {
            square.classList.add('chess-board__square--selected');
        }
    }

    function clearSelectedPiece() {
        if (!boardElement) {
            return;
        }

        const selectedSquares = boardElement.querySelectorAll('.chess-board__square--selected');
        selectedSquares.forEach(square => {
            square.classList.remove('chess-board__square--selected');
        });
    }

    function getSquareElement(rank, file) {
        if (!boardElement) {
            return null;
        }

        return boardElement.querySelector(`[data-rank="${rank}"][data-file="${file}"]`);
    }

    return {
        createBoard: createBoard,
        renderPieces: renderPieces,
        highlightSquares: highlightSquares,
        clearHighlights: clearHighlights,
        highlightSelectedPiece: highlightSelectedPiece,
        clearSelectedPiece: clearSelectedPiece,
        getSquareElement: getSquareElement
    };
})();
