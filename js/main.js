const App = (function() {
    'use strict';

    const state = {
        boardState: null,
        viewMode: 'w',
        selectedPiece: null,
        excludeStarting: true
    };

    const STARTING_POSITIONS = {
        'w': {
            'p': [{ rank: 1, file: 0 }, { rank: 1, file: 1 }, { rank: 1, file: 2 }, { rank: 1, file: 3 },
                  { rank: 1, file: 4 }, { rank: 1, file: 5 }, { rank: 1, file: 6 }, { rank: 1, file: 7 }],
            'r': [{ rank: 0, file: 0 }, { rank: 0, file: 7 }],
            'n': [{ rank: 0, file: 1 }, { rank: 0, file: 6 }],
            'b': [{ rank: 0, file: 2 }, { rank: 0, file: 5 }],
            'q': [{ rank: 0, file: 3 }],
            'k': [{ rank: 0, file: 4 }]
        },
        'b': {
            'p': [{ rank: 6, file: 0 }, { rank: 6, file: 1 }, { rank: 6, file: 2 }, { rank: 6, file: 3 },
                  { rank: 6, file: 4 }, { rank: 6, file: 5 }, { rank: 6, file: 6 }, { rank: 6, file: 7 }],
            'r': [{ rank: 7, file: 0 }, { rank: 7, file: 7 }],
            'n': [{ rank: 7, file: 1 }, { rank: 7, file: 6 }],
            'b': [{ rank: 7, file: 2 }, { rank: 7, file: 5 }],
            'q': [{ rank: 7, file: 3 }],
            'k': [{ rank: 7, file: 4 }]
        }
    };

    function isInStartingPosition(piece) {
        if (!piece) return false;

        const startingPositions = STARTING_POSITIONS[piece.color][piece.type];
        if (!startingPositions) return false;

        return startingPositions.some(pos =>
            pos.rank === piece.position.rank && pos.file === piece.position.file
        );
    }

    function init() {
        BoardManager.init(FENParser.DEFAULT_FEN);
        state.boardState = BoardManager.getBoardState();

        Renderer.createBoard();
        Renderer.renderPieces(state.boardState);

        UIController.attachEventHandlers(App);
        UIController.updateViewButton(state.viewMode);

        updateHighlights();
    }

    function handlePieceClick(rank, file) {
        const piece = BoardManager.getPieceAt(rank, file);

        if (state.selectedPiece &&
            state.selectedPiece.rank === rank &&
            state.selectedPiece.file === file) {
            state.selectedPiece = null;
            Renderer.clearSelectedPiece();
        } else if (piece && piece.color === state.viewMode) {
            state.selectedPiece = { rank: rank, file: file };
            Renderer.clearSelectedPiece();
            Renderer.highlightSelectedPiece(rank, file);
        } else {
            state.selectedPiece = null;
            Renderer.clearSelectedPiece();
        }

        updateHighlights();
    }

    function handleViewToggle() {
        state.viewMode = state.viewMode === 'w' ? 'b' : 'w';
        state.selectedPiece = null;

        Renderer.clearSelectedPiece();
        UIController.updateViewButton(state.viewMode);

        updateHighlights();
    }

    function handleLoadFen(fenString) {
        BoardManager.init(fenString);
        state.boardState = BoardManager.getBoardState();
        state.selectedPiece = null;

        Renderer.clearSelectedPiece();
        Renderer.renderPieces(state.boardState);

        updateHighlights();
    }

    function handleExcludeStartingToggle() {
        state.excludeStarting = !state.excludeStarting;
        updateHighlights();
    }

    function updateHighlights() {
        Renderer.clearHighlights();

        let attackedSquares = [];

        if (state.selectedPiece) {
            const piece = BoardManager.getPieceAt(
                state.selectedPiece.rank,
                state.selectedPiece.file
            );

            if (piece && (!state.excludeStarting || !isInStartingPosition(piece))) {
                attackedSquares = PieceAttacks.getPieceAttacks(piece, state.boardState.board);
            }
        } else {
            const allPieces = BoardManager.getAllPieces(state.viewMode);
            const piecesToConsider = state.excludeStarting
                ? allPieces.filter(p => !isInStartingPosition(p))
                : allPieces;

            const attackSet = new Set();
            piecesToConsider.forEach(piece => {
                const attacks = PieceAttacks.getPieceAttacks(piece, state.boardState.board);
                attacks.forEach(attack => {
                    const key = `${attack.rank},${attack.file}`;
                    if (!attackSet.has(key)) {
                        attackSet.add(key);
                        attackedSquares.push(attack);
                    }
                });
            });
        }

        Renderer.highlightSquares(attackedSquares);
        updateCounter(attackedSquares.length);
    }

    function updateCounter(count) {
        const counterElement = document.getElementById('square-count');
        if (counterElement) {
            counterElement.textContent = count;
        }
    }

    document.addEventListener('DOMContentLoaded', init);

    return {
        handlePieceClick: handlePieceClick,
        handleViewToggle: handleViewToggle,
        handleLoadFen: handleLoadFen,
        handleExcludeStartingToggle: handleExcludeStartingToggle
    };
})();
