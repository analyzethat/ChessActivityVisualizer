const FENParser = (function() {
    'use strict';

    const DEFAULT_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

    function createPieceObject(char, rank, file) {
        const isWhite = char === char.toUpperCase();
        const type = char.toLowerCase();

        return {
            type: type,
            color: isWhite ? 'w' : 'b',
            position: { rank: rank, file: file }
        };
    }

    function expandRank(rankString, rankIndex) {
        const squares = [];
        let fileIndex = 0;

        for (let i = 0; i < rankString.length; i++) {
            const char = rankString[i];

            if (char >= '1' && char <= '8') {
                const emptySquares = parseInt(char);
                for (let j = 0; j < emptySquares; j++) {
                    squares.push(null);
                    fileIndex++;
                }
            } else {
                squares.push(createPieceObject(char, rankIndex, fileIndex));
                fileIndex++;
            }
        }

        return squares;
    }

    function parse(fenString) {
        if (!fenString) {
            fenString = DEFAULT_FEN;
        }

        const parts = fenString.trim().split(' ');
        const position = parts[0];
        const activeColor = parts[1] || 'w';

        const ranks = position.split('/');

        if (ranks.length !== 8) {
            throw new Error('Invalid FEN: must have 8 ranks');
        }

        const board = [];

        for (let i = 0; i < 8; i++) {
            const rankIndex = 7 - i;
            const rank = expandRank(ranks[i], rankIndex);

            if (rank.length !== 8) {
                throw new Error(`Invalid FEN: rank ${i + 1} does not have 8 squares`);
            }

            board[rankIndex] = rank;
        }

        return {
            board: board,
            activeColor: activeColor
        };
    }

    return {
        parse: parse,
        DEFAULT_FEN: DEFAULT_FEN
    };
})();
