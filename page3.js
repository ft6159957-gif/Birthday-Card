const wishes = [
"May all your dreams come true and may god bless you with everything your heart desires",
"May every dream you hold come true one day",
"I wish I could be a part of your special day, but some wishes are meant to be sent from afar",
"Some dates never feel ordinary, no matter how much time passes.",
"May your life be filled with the happiness that your heart has quietly waited for.",
"May every broken dream find a new beginning in the year ahead.", 
];


function showWish(number) {

    const wish = document.getElementById("wish" + number);

    wish.innerText = wishes[number];

    wish.classList.add("show");
}


function goNext() {

    window.location.href = "page4.html";

}