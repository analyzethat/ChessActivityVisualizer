const PieceAttacks = (function() {
    'use strict';

    function isOnBoard(rank, file) {
        return rank >= 0 && rank < 8 && file >= 0 && file < 8;
    }

    function getPawnAttacks(piece, board) {
        const attacks = [];
        const { rank, file } = piece.position;
        const direction = piece.color === 'w' ? 1 : -1;

        const leftAttack = { rank: rank + direction, file: file - 1 };
        if (isOnBoard(leftAttack.rank, leftAttack.file)) {
            attacks.push(leftAttack);
        }

        const rightAttack = { rank: rank + direction, file: file + 1 };
        if (isOnBoard(rightAttack.rank, rightAttack.file)) {
            attacks.push(rightAttack);
        }

        return attacks;
    }

    function getKnightAttacks(piece, board) {
        const attacks = [];
        const { rank, file } = piece.position;

        const offsets = [
            [-2, -1], [-2, 1], [-1, -2], [-1, 2],
            [1, -2], [1, 2], [2, -1], [2, 1]
        ];

        offsets.forEach(([dr, df]) => {
            const newRank = rank + dr;
            const newFile = file + df;

            if (isOnBoard(newRank, newFile)) {
                attacks.push({ rank: newRank, file: newFile });
            }
        });

        return attacks;
    }

    function getKingAttacks(piece, board) {
        const attacks = [];
        const { rank, file } = piece.position;

        const offsets = [
            [-1, -1], [-1, 0], [-1, 1],
            [0, -1],           [0, 1],
            [1, -1],  [1, 0],  [1, 1]
        ];

        offsets.forEach(([dr, df]) => {
            const newRank = rank + dr;
            const newFile = file + df;

            if (isOnBoard(newRank, newFile)) {
                attacks.push({ rank: newRank, file: newFile });
            }
        });

        return attacks;
    }

    function getRayAttacks(piece, board, directions) {
        const attacks = [];
        const { rank, file } = piece.position;

        directions.forEach(([dr, df]) => {
            let currentRank = rank + dr;
            let currentFile = file + df;

            while (isOnBoard(currentRank, currentFile)) {
                attacks.push({ rank: currentRank, file: currentFile });

                if (board[currentRank][currentFile] !== null) {
                    break;
                }

                currentRank += dr;
                currentFile += df;
            }
        });

        return attacks;
    }

    function getBishopAttacks(piece, board) {
        const diagonalDirections = [
            [-1, -1], [-1, 1],
            [1, -1], [1, 1]
        ];

        return getRayAttacks(piece, board, diagonalDirections);
    }

    function getRookAttacks(piece, board) {
        const orthogonalDirections = [
            [-1, 0], [1, 0],
            [0, -1], [0, 1]
        ];

        return getRayAttacks(piece, board, orthogonalDirections);
    }

    function getQueenAttacks(piece, board) {
        const allDirections = [
            [-1, -1], [-1, 0], [-1, 1],
            [0, -1],           [0, 1],
            [1, -1],  [1, 0],  [1, 1]
        ];

        return getRayAttacks(piece, board, allDirections);
    }

    function getPieceAttacks(piece, board) {
        if (!piece || !board) {
            return [];
        }

        switch (piece.type) {
            case 'p':
                return getPawnAttacks(piece, board);
            case 'n':
                return getKnightAttacks(piece, board);
            case 'b':
                return getBishopAttacks(piece, board);
            case 'r':
                return getRookAttacks(piece, board);
            case 'q':
                return getQueenAttacks(piece, board);
            case 'k':
                return getKingAttacks(piece, board);
            default:
                return [];
        }
    }

    function getAllAttacks(board, color) {
        const allAttacks = [];
        const attackSet = new Set();

        for (let rank = 0; rank < 8; rank++) {
            for (let file = 0; file < 8; file++) {
                const piece = board[rank][file];

                if (piece && piece.color === color) {
                    const attacks = getPieceAttacks(piece, board);

                    attacks.forEach(attack => {
                        const key = `${attack.rank},${attack.file}`;
                        if (!attackSet.has(key)) {
                            attackSet.add(key);
                            allAttacks.push(attack);
                        }
                    });
                }
            }
        }

        return allAttacks;
    }

    return {
        getPieceAttacks: getPieceAttacks,
        getAllAttacks: getAllAttacks,
        isOnBoard: isOnBoard
    };
})();
