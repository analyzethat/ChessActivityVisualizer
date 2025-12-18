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

    function updateViewButton(viewMode) {
        const currentViewSpan = document.getElementById('current-view');
        if (currentViewSpan) {
            currentViewSpan.textContent = viewMode === 'w' ? 'White' : 'Black';
        }
    }

    return {
        attachEventHandlers: attachEventHandlers,
        updateViewButton: updateViewButton
    };
})();
