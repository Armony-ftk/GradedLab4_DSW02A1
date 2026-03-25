// by: FATAKI NA
// on: 03/26/2026


function compareText() {
    let expectedText = document.getElementById("expected").value;
    let actualText = document.getElementById("actual").value;
    let result = document.getElementById("result");

    result.innerHTML = "";
    result.className = "";

    if (expectedText.trim() === "" && actualText.trim() === "") {
        let li = document.createElement("li");
        li.textContent = "Please enter text in both areas.";
        result.appendChild(li);
        return;
    }

    let expectedLines = expectedText.split("\n");
    let actualLines = actualText.split("\n");

    let differencesFound = false;

    let ol = document.createElement("ol");
    ol.id = "differences";

    let maxLength = Math.max(expectedLines.length, actualLines.length);

    for (let i = 0; i < maxLength; i++) {
        if (expectedLines[i] !== actualLines[i]) {
            differencesFound = true;

            let li = document.createElement("li");
            li.textContent =
                "Line " + (i + 1) + ":\n" +
                "< " + (expectedLines[i] || "") + "\n" +
                "> " + (actualLines[i] || "");

            ol.appendChild(li);
        }
    }

    if (expectedLines.length !== actualLines.length) {
        differencesFound = true;

        let li = document.createElement("li");
        li.textContent =
            "Lengths differ: < " + expectedLines.length +
            " > " + actualLines.length;

        ol.appendChild(li);
    }

    if (differencesFound) {
        ol.classList.add("change");
        result.classList.add("change");

        let message = document.createElement("li");
        message.textContent = ol.firstChild;
    } 
    else {
        let li = document.createElement("li");
        li.textContent = "No differences found";
        ol.appendChild(li);

        ol.classList.add("nochange");
        result.classList.add("nochange");
    }

    result.appendChild(ol);
}

function clearText() {
    document.getElementById("expected").value = "";
    document.getElementById("actual").value = "";

    let result = document.getElementById("result");
    result.innerHTML = "";
    result.className = "";
}

document.getElementById("compare-btn").addEventListener("click", compareText);
document.getElementById("clear-btn").addEventListener("click", clearText);