const UIController = (function() {
    'use strict';

    let app = null;

    function attachEventHandlers(appInstance) {
        app = appInstance;

        const boardElement = document.getElementById('chess-board');
        if (boardElement) {
            boardElement.addEventListener('click', handleBoardClick);
        }

        const toggleButton = document.getElementById('toggle-view');
        if (toggleButton) {
            toggleButton.addEventListener('click', handleViewToggle);
        }

        const loadFenButton = document.getElementById('load-fen');
        if (loadFenButton) {
            loadFenButton.addEventListener('click', handleLoadFen);
        }

        const fenInput = document.getElementById('fen-input');
        if (fenInput) {
            fenInput.addEventListener('keypress', function(event) {
                if (event.key === 'Enter') {
                    handleLoadFen();
                }
            });
        }

        const excludeCheckbox = document.getElementById('exclude-starting');
        if (excludeCheckbox) {
            excludeCheckbox.addEventListener('change', handleExcludeStartingToggle);
        }
    }

    function handleExcludeStartingToggle() {
        if (app && typeof app.handleExcludeStartingToggle === 'function') {
            app.handleExcludeStartingToggle();
        }
    }

    function handleBoardClick(event) {
        const square = event.target.closest('.chess-board__square');
        if (!square) {
            return;
        }

        const rank = parseInt(square.dataset.rank);
        const file = parseInt(square.dataset.file);

        if (app && typeof app.handlePieceClick === 'function') {
            app.handlePieceClick(rank, file);
        }
    }

    function handleViewToggle() {
        if (app && typeof app.handleViewToggle === 'function') {
            app.handleViewToggle();
        }
    }

    function handleLoadFen() {
        const fenInput = document.getElementById('fen-input');
        if (!fenInput) {
            return;
        }

        const fenString = fenInput.value.trim();
        if (!fenString) {
            alert('Please enter a FEN string');
            return;
        }

        if (app && typeof app.handleLoadFen === 'function') {
            try {
                app.handleLoadFen(fenString);
                fenInput.value = '';
            } catch (error) {
                alert('Invalid FEN string: ' + error.message);
            }
        }
    }

    function updateViewButton(viewMode) {
        const currentViewSpan = document.getElementById('current-view');
        if (currentViewSpan) {
            currentViewSpan.textContent = viewMode === 'w' ? 'Black' : 'White';
        }
    }

    return {
        attachEventHandlers: attachEventHandlers,
        updateViewButton: updateViewButton
    };
})();
