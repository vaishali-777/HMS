// Simple fake database
let rooms = [
    { number: 101, type: "Single", price: 100 },
    { number: 102, type: "Double", price: 150 }
];

let bookings = [];

function login() {
    let email = document.getElementById("loginEmail").value;
    let pass = document.getElementById("loginPass").value;

    if (email === "admin@hotel.com" && pass === "123") {
        alert("Login Successful!");
    } else {
        alert("Wrong email or password");
    }
}

function showRooms() {
    let roomDiv = document.getElementById("roomList");
    roomDiv.innerHTML = "";

    rooms.forEach(r => {
        roomDiv.innerHTML += `<div>Room ${r.number} - ${r.type} - $${r.price}</div>`;
    });
}

function bookRoom() {
    let room = document.getElementById("roomNum").value;
    let guest = document.getElementById("guestName").value;

    if (room === "" || guest === "") {
        alert("Please enter room and guest name");
        return;
    }

    bookings.push({ room, guest });
    alert("Room booked!");
}

function sendMsg() {
    let name = document.getElementById("contactName").value;
    let msg = document.getElementById("contactMsg").value;

    if (name === "" || msg === "") {
        alert("Please fill all fields");
        return;
    }

    alert("Message sent!");
}
