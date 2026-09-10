// ==UserScript==
// @name         Duolingo - Double Click = Enter
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Bấm đúp chuột trái trên Duolingo để giả lập phím Enter
// @author       You
// @match        https://www.duolingo.com/*
// @grant        none
// @updateURL    https://raw.githubusercontent.com/ngxuanhai123/DuoDoubleClick/refs/heads/main/ddc.js
// @downloadURL  https://raw.githubusercontent.com/ngxuanhai123/DuoDoubleClick/refs/heads/main/ddc.js
// ==/UserScript==

(function () {
    'use strict';

    document.addEventListener('dblclick', function (e) {
        // Bỏ qua nếu đang click vào ô nhập liệu (textarea, input)
        const tag = e.target.tagName.toLowerCase();
        if (tag === 'input' || tag === 'textarea' || e.target.isContentEditable) {
            return;
        }

        // Tạo và gửi sự kiện keydown Enter
        const enterDown = new KeyboardEvent('keydown', {
            key: 'Enter',
            code: 'Enter',
            keyCode: 13,
            which: 13,
            bubbles: true,
            cancelable: true
        });

        // Tạo và gửi sự kiện keyup Enter
        const enterUp = new KeyboardEvent('keyup', {
            key: 'Enter',
            code: 'Enter',
            keyCode: 13,
            which: 13,
            bubbles: true,
            cancelable: true
        });

        document.dispatchEvent(enterDown);
        document.dispatchEvent(enterUp);

        // Tìm nút "Check" / "Continue" / "Skip" đang active và click trực tiếp (backup)
        const buttonSelectors = [
            'button[data-test="player-next"]',
            'button[aria-label="Continue"]',
            'button[data-test="submit-section"]',
            'button[aria-disabled="false"]._2Hqkq',
        ];

        for (const sel of buttonSelectors) {
            const btn = document.querySelector(sel);
            if (btn && !btn.disabled) {
                btn.click();
                break;
            }
        }
    });

})();
