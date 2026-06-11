// ==UserScript==
// @name         BOSS tool copy button
// @namespace    http://tampermonkey.net/
// @version      2025-07-29
// @description  Copies the first entry from the list of actioned offers
// @author       Jesus + amrohtm
// @downloadURL  https://axzile.corp.amazon.com/-/carthamus/download_script/boss-tool-copy-button.user.js
// @updateURL    https://axzile.corp.amazon.com/-/carthamus/download_script/boss-tool-copy-button.user.js
// @match        https://boss.amazon.com/ui/myJobs.jsp
// @icon         https://www.google.com/s2/favicons?sz=64&domain=amazon.com
// @grant        GM_setClipboard
// ==/UserScript==

(function() {
    function copyAllActionedOffers() {
        const jobs = document.querySelectorAll("#jobsTable tbody tr");
        const regX = /amazon\.com\/([A-Z]\d{1,13}|([a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}))(\/communication)?/;
        const firstOffer = jobs[0].innerText
        const firstTicket = firstOffer.match(regX)[1]

        if(!firstTicket) alert('There\'s an error');

        let finalString = firstOffer
        for(let i = 1; i < jobs.length; i++) {
            let presentOffer = jobs[i].innerText;
            if(presentOffer.includes(firstTicket)) {
                finalString += '\n\n' + presentOffer
            } else {
                break
            }
        }
        addCopyButton(finalString);
    }

    function addCopyButton(x) {
        const btn = document.createElement('button');
        btn.style.transform = 'scale(1.8)'
        btn.onclick = () => {
            GM_setClipboard(x)
            btn.innerText = ' Copied ';
            btn.style.backgroundColor = 'green';
            window.close();
        }
        btn.style.backgroundColor = 'red';
        btn.innerText = ' Copy ';
        btn.style.margin = '0 50px 0 200px';
        btn.style.fontSize = '30px';
        btn.style.color = 'white';
        btn.style.borderRadius = '8px';
        btn.style.borderColor = 'white';
        document.querySelector('.title h2').append(btn);
    }

    setTimeout(copyAllActionedOffers,4000)
})();