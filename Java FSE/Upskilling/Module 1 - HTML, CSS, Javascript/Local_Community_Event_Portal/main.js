console.log("Welcome to the Community Portal");

window.onload = function () {
    alert("Page Fully Loaded");
};

const eventName = "Music Night";
const eventDate = "2026-06-20";
let seats = 50;

console.log(`${eventName} on ${eventDate}`);

seats--;

class Event {
    constructor(name, category, seats) {
        this.name = name;
        this.category = category;
        this.seats = seats;
    }

    checkAvailability() {
        return this.seats > 0;
    }
}

let events = [
    new Event("Music Night", "Music", 20),
    new Event("Sports Day", "Sports", 15),
    new Event("Baking Workshop", "Workshop", 10)
];

events.push(
    new Event("Dance Show", "Music", 12)
);

const eventContainer =
document.getElementById("eventContainer");

function displayEvents(eventList) {

    if (!eventContainer) return;

    eventContainer.innerHTML = "";

    eventList.forEach(event => {

        let card =
        document.createElement("div");

        card.className = "eventCard";

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p>${event.category}</p>
            <p>Seats: ${event.seats}</p>
            <button type="button" class="cardButton" onclick="registerUser('${event.name}')">
                Register
            </button>
        `;

        eventContainer.appendChild(card);
    });
}

displayEvents(events);

function registerUser(name) {

    try {

        let event =
        events.find(e => e.name === name);

        if (!event) {
            throw "Event Not Found";
        }

        if (event.seats <= 0) {
            throw "No Seats Available";
        }

        event.seats--;

        displayEvents(events);

        alert("Registration Successful");

    } catch (error) {

        console.log(error);
    }
}

const categoryFilter =
document.getElementById("categoryFilter");

if (categoryFilter) {

    categoryFilter.onchange = function () {

        if (this.value === "All") {

            displayEvents(events);

        } else {

            let filtered =
            events.filter(
                e => e.category === this.value
            );

            displayEvents(filtered);
        }
    };
}

const searchBox =
document.getElementById("searchBox");

if (searchBox) {

    searchBox.onkeyup = function () {

        let value =
        this.value.toLowerCase();

        let filtered =
        events.filter(event =>
            event.name
            .toLowerCase()
            .includes(value)
        );

        displayEvents(filtered);
    };
}

const form =
document.getElementById("registrationForm");

if (form) {

    form.addEventListener("submit",

    function (e) {

        e.preventDefault();

        let name =
        form.elements[0].value;

        let email =
        form.elements[1].value;

        if (name === "" || email === "") {

            document.getElementById("status")
            .innerHTML =
            "Please fill all fields";

            return;
        }

        document.getElementById("status")
        .innerHTML =
        "Registration Successful";

        sendRegistration({
            name,
            email
        });
    });
}

function sendRegistration(user) {

    setTimeout(() => {

        fetch(
            "https://jsonplaceholder.typicode.com/posts",
            {
                method: "POST",
                headers: {
                    "Content-Type":
                    "application/json"
                },
                body:
                JSON.stringify(user)
            }
        )

        .then(response => response.json())

        .then(data => {

            console.log(data);

        })

        .catch(error => {

            console.log(error);

        });

    }, 2000);
}

async function loadEvents() {

    try {

        const response =
        await fetch(
        "https://jsonplaceholder.typicode.com/posts"
        );

        const data =
        await response.json();

        console.log(
        "Data Loaded",
        data.length
        );

    } catch (error) {

        console.log(error);
    }
}

loadEvents();

const clonedEvents = [...events];

const { name, category } = events[0];

console.log(name, category);

/*
jQuery Example

$("#registerBtn").click(function(){
    $(".eventCard").fadeOut();
});

React/Vue Benefit:
Reusable Components and Better State Management
*/