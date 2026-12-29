'use strict';

/**
 * Creates the initial counter state.
 * @returns {{count: number}}
 */
function createState() {
  return { count: 0 };
}

/**
 * Increments the counter by one and returns the new count.
 * @param {{count: number}} state
 * @returns {number}
 */
function increment(state) {
  state.count += 1;
  return state.count;
}

/**
 * Resets the counter to zero and returns the new count.
 * @param {{count: number}} state
 * @returns {number}
 */
function reset(state) {
  state.count = 0;
  return state.count;
}

/**
 * Returns the label text for the counter button.
 * @param {number} count
 * @returns {string}
 */
function getButtonLabel(count) {
  return 'Count: ' + count;
}

/**
 * Returns the page title.
 * @returns {string}
 */
function getTitle() {
  return 'Counter Demo';
}

/**
 * Renders the full HTML document for the static page.
 * @param {number} [count=0]
 * @returns {string}
 */
function renderHtml(count) {
  var current = typeof count === 'number' ? count : 0;
  return [
    '<!DOCTYPE html>',
    '<html lang="en">',
    '<head>',
    '  <meta charset="UTF-8">',
    '  <meta name="viewport" content="width=device-width, initial-scale=1.0">',
    '  <title>' + getTitle() + '</title>',
    '  <style>',
    '    body { font-family: system-ui, sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; margin: 0; background: #f5f7fa; color: #1f2937; }',
    '    h1 { margin-bottom: 1rem; }',
    '    button { font-size: 1rem; padding: 0.6rem 1.2rem; border: none; border-radius: 0.5rem; background: #2563eb; color: #fff; cursor: pointer; }',
    '    button:hover { background: #1d4ed8; }',
    '  </style>',
    '</head>',
    '<body>',
    '  <h1>' + getTitle() + '</h1>',
    '  <button id="counter-button" type="button">' + getButtonLabel(current) + '</button>',
    '  <script>',
    '    (function () {',
    '      var count = ' + current + ';',
    '      var button = document.getElementById("counter-button");',
    '      button.addEventListener("click", function () {',
    '        count += 1;',
    '        button.textContent = "Count: " + count;',
    '      });',
    '    })();',
    '  </script>',
    '</body>',
    '</html>'
  ].join('\n');
}

module.exports = {
  createState: createState,
  increment: increment,
  reset: reset,
  getButtonLabel: getButtonLabel,
  getTitle: getTitle,
  renderHtml: renderHtml
};
