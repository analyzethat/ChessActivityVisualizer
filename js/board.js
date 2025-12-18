const BoardManager = (function() {
    'use strict';

    let currentBoardState = null;

    function init(fenString) {
        currentBoardState = FENParser.parse(fenString);
        return currentBoardState;
    }

    function getPieceAt(rank, file) {
        if (!currentBoardState || !isValidPosition(rank, file)) {
            return null;
        }
        return currentBoardState.board[rank][file];
    }

    function getAllPieces(color) {
        if (!currentBoardState) {
            return [];
        }

        const pieces = [];
        for (let rank = 0; rank < 8; rank++) {
            for (let file = 0; file < 8; file++) {
                const piece = currentBoardState.board[rank][file];
                if (piece && (!color || piece.color === color)) {
                    pieces.push(piece);
                }
            }
        }
        return pieces;
    }

    function isValidPosition(rank, file) {
        return rank >= 0 && rank < 8 && file >= 0 && file < 8;
    }

    function algebraicToCoords(algebraic) {
        if (!algebraic || algebraic.length !== 2) {
            return null;
        }

        const file = algebraic.charCodeAt(0) - 'a'.charCodeAt(0);
        const rank = parseInt(algebraic[1]) - 1;

        if (!isValidPosition(rank, file)) {
            return null;
        }

        return { rank: rank, file: file };
    }

    function coordsToAlgebraic(rank, file) {
        if (!isValidPosition(rank, file)) {
            return null;
        }

        const fileChar = String.fromCharCode('a'.charCodeAt(0) + file);
        const rankChar = (rank + 1).toString();

        return fileChar + rankChar;
    }

    function getBoardState() {
        return currentBoardState;
    }

    return {
        init: init,
        getPieceAt: getPieceAt,
        getAllPieces: getAllPieces,
        isValidPosition: isValidPosition,
        algebraicToCoords: algebraicToCoords,
        coordsToAlgebraic: coordsToAlgebraic,
        getBoardState: getBoardState
    };
})();
