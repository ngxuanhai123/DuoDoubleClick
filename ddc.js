// ==UserScript==
// @name         Duolingo - Double Click = Enter
// @namespace    http://tampermonkey.net/
// @version      1.2
// @description  Bấm đúp chuột trái trên Duolingo để giả lập phím Enter (không gửi trùng hành động)
// @author       You
// @match        https://www.duolingo.com/*
// @noframes
// @grant        none
// @updateURL    https://raw.githubusercontent.com/ngxuanhai123/DuoDoubleClick/main/ddc.js
// @downloadURL  https://raw.githubusercontent.com/ngxuanhai123/DuoDoubleClick/main/ddc.js
// ==/UserScript==

(function () {
    'use strict';

    document.addEventListener('dblclick', function (e) {
        const targetEl = e.target instanceof Element ? e.target : null;
        if (targetEl && (targetEl.closest('input, textarea, select, [contenteditable="true"], [role="textbox"]') || targetEl.isContentEditable)) {
            return;
        }

        const eventTarget = document.activeElement || document.body || document;
        const enterDown = new KeyboardEvent('keydown', {
            key: 'Enter',
            code: 'Enter',
            keyCode: 13,
            which: 13,
            bubbles: true,
            cancelable: true
        });
        const enterUp = new KeyboardEvent('keyup', {
            key: 'Enter',
            code: 'Enter',
            keyCode: 13,
            which: 13,
            bubbles: true,
            cancelable: true
        });

        eventTarget.dispatchEvent(enterDown);
        eventTarget.dispatchEvent(enterUp);

        // Chỉ fallback sang click nút nếu app chưa xử lý Enter để tránh nhảy 2 bước cùng lúc
        if (enterDown.defaultPrevented) return;

        const buttonSelectors = [
            'button[data-test="player-next"]',
            'button[aria-label="Continue"]',
            'button[data-test="submit-section"]'
        ];

        for (const sel of buttonSelectors) {
            const btn = document.querySelector(sel);
            if (btn && !btn.disabled && btn.getAttribute('aria-disabled') !== 'true' && btn.offsetParent !== null) {
                btn.click();
                break;
            }
        }
    });

})();
