 

 // ================= BOOKING STORAGE =================
let bookings = JSON.parse(localStorage.getItem("bookings")) || [];


// ================= BOOKING FORM =================
document.getElementById("bookingForm")?.addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let destination = document.getElementById("destination").value;
    let price = document.getElementById("package").value;

    if(name === "" || phone === "" || destination === "" || price === ""){
        alert("⚠ Fill all details");
        return;
    }

    if(phone.length !== 10){
        alert("⚠ Phone number must be exactly 10 digits");
        return;
    }

// AUTO SELECT PACKAGE
window.addEventListener("DOMContentLoaded", () => {
    let selected = localStorage.getItem("selectedPackage");

    if(selected){
        document.getElementById("package").value = selected;
    }
});

    //  SAVE BOOKING
    let booking = {name, phone, destination, price};
    bookings.push(booking);
    localStorage.setItem("bookings", JSON.stringify(bookings));

    //  SHOW RESULT
    let resultBox = document.getElementById("resultBox");
    resultBox.classList.remove("hidden");

    resultBox.innerHTML = `
        <h2>✅ Booking Confirmed</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Destination:</b> ${destination}</p>
        <p><b>Price:</b> ₹${price}</p>
    `;

    document.getElementById("feedbackBox").classList.remove("hidden");
});


// ================= FEEDBACK =================
 function submitFeedback(){
    let rating = document.getElementById("rating").value;

    let box = document.getElementById("feedbackBox");

    box.innerHTML = `<h3>🙏 Thank you! Rating: ${rating}</h3>`;

    setTimeout(() => {
        window.location.href = "index.html";
    }, 1500);
}


// ================= PACKAGE =================
function showPackage(type, price, members){

    let perPerson = price / members;
    let features = "";

    if(type === "basic"){
        features = "✔ Visit Places Only";
    }
    else if(type === "premium"){
        features = "✔ Shelter + Visit Places";
    }
    else if(type === "luxury"){
        features = "✔ Food + Shelter + Visit Places";
    }

    let box = document.getElementById("priceBox");

    if(box){
        box.classList.remove("hidden");

        box.innerHTML = `
            <h2>Package Details✅</h2>
            <p><b>Type:</b> ${type.toUpperCase()}</p>
            <p><b>Total Price:</b> ₹${price}</p>
            <p><b>Members:</b> ${members}</p>
            <p><b>Per Person:</b> ₹${perPerson}</p>
            <p><b>Features:</b> ${features}</p>
        `;
    }
}


// ================= PHONE LIMIT =================
function limitDigits(input) {
    input.value = input.value.replace(/\D/g, '').slice(0, 10);
}


// ================= DESTINATION PLACES =================
function showPlaces(place){

    let data = {
        goa: "Baga Beach, Calangute Beach, Fort Aguada",
        hyderabad: "Charminar, Golconda Fort, Ramoji Film City",
        kashmir: "Srinagar, Gulmarg, Pahalgam",
        maldives: "Male City, Hulhumale Beach, Resorts",
        agra: "Taj Mahal, Agra Fort, Mehtab Bagh",
        kerala: "Munnar, Alleppey, Kochi",
        tamilnadu: "Ooty, Kodaikanal, Chennai"
    };

    let box = document.getElementById("placesBox");

    if(box){
        box.classList.remove("hidden");

        box.innerHTML = `
            <h2>📍 Places to Visit</h2>
            <p>${data[place]}</p>
        `;
    }
}

function selectAndBook(type, price){

    //  save selected package
    localStorage.setItem("selectedPackage", price);

    //  redirect to booking page
    window.location.href = "booking.html";
}