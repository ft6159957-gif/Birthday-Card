// =========================
// Birthday Website Passcode
// =========================

// YAHAN APNA 4-DIGIT NUMBER LIKHO
const correctPasscode = "2003";

let enteredCode = "";


// Number add karna
function addNumber(number) {

    if (enteredCode.length < 4) {
        enteredCode += number;
        showCode();
    }
}


// Passcode boxes mein number show karna
function showCode() {

    document.getElementById("box1").value = enteredCode[0] || "";
    document.getElementById("box2").value = enteredCode[1] || "";
    document.getElementById("box3").value = enteredCode[2] || "";
    document.getElementById("box4").value = enteredCode[3] || "";
}


// Code clear karna
function clearCode() {

    enteredCode = "";
    showCode();

    document.getElementById("message").innerText = "";
}


// Unlock karna
function unlockBirthday() {

    if (enteredCode === correctPasscode) {

        document.getElementById("message").innerText =
            "💕 Correct! Your surprise is opening...";

        setTimeout(function () {

            // Abhi second page nahi banaya,
            // isliye filhaal message show hoga.

            window.location.href = "birthday.html";

        }, 700);

    } else {

        document.getElementById("message").innerText =
            "❌ Wrong passcode! Try again.";

        enteredCode = "";
        showCode();
    }
}