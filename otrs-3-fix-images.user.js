// ==UserScript==
// @name         Fix ticket images
// @namespace    http://redacted.de/
// @version      0.1
// @description  Fixes images in OTRS tickets of OTRS 3.0.22 - This script is not used anymore, consider it deprecated
// @author       Wissididom
// @match        http://host/otrs/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // Function to modify or remove <base> tag inside iframe
    function modifyBaseTagInIframe(iframe) {
        // Access the iframe's document
        var iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
        // Assume it has loaded, since the setTimeout earlier should already wait 10 seconds
        // Find the <base> tag inside the iframe
        var baseTag = iframeDoc.querySelector('base');
        if (baseTag) {
            baseTag.href = "/";
            console.log("Modified <base> tag href to:", baseTag.href);
        } else {
            // If no <base> tag exists, create a new one
            var newBaseTag = iframeDoc.createElement('base');
            newBaseTag.href = "/";
            iframeDoc.head.appendChild(newBaseTag);
            console.log("Created new <base> tag with href:", newBaseTag.href);
        }
        // Find all <img> elements inside the iframe
        var imgs = iframeDoc.querySelectorAll('img');
        imgs.forEach(function(img) {
            // Get the current src attribute
            var currentSrc = img.src;
            // Reload the image by setting the src to null and then back to its original value
            img.src = ''; // Temporarily remove the source
            //img.src = currentSrc + (currentSrc.includes('?') ? '&' : '?') + 'reload=' + new Date().getTime(); // Add a query string to force reload
            img.src = currentSrc;
        });
    }
    setTimeout(() => {
        // Find all <div> elements with the class "ArticleMailContent"
        var articleMailContentDivs = document.querySelectorAll('.ArticleMailContent');
        // Loop through each div and find iframes inside it
        articleMailContentDivs.forEach(function(div) {
            // Find all iframes inside the div with class "ArticleMailContent"
            var iframes = div.querySelectorAll('iframe');

            // Loop through each iframe and modify the base tag
            iframes.forEach(function(iframe) {
                modifyBaseTagInIframe(iframe);
            });
        });
    }, 10 * 1000);
})();
