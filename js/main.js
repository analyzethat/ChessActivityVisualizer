const App = (function() {
    'use strict';

    const state = {
        boardState: null,
        viewMode: 'w',
        selectedPiece: null
    };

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

    function updateHighlights() {
        Renderer.clearHighlights();

        let attackedSquares = [];

        if (state.selectedPiece) {
            const piece = BoardManager.getPieceAt(
                state.selectedPiece.rank,
                state.selectedPiece.file
            );

            if (piece) {
                attackedSquares = PieceAttacks.getPieceAttacks(piece, state.boardState.board);
            }
        } else {
            attackedSquares = PieceAttacks.getAllAttacks(state.boardState.board, state.viewMode);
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
        handleLoadFen: handleLoadFen
    };
})();
