
// =====================================
// BEK TEMIR YO'L KASSASI
// JAVASCRIPT
// =====================================


// SAHIFALAR

const pages = [
    "homePage",
    "authPage",
    "otpPage",
    "resultsPage",
    "bookingPage",
    "ticketPage",
    "checkPage"
];

function showPage(pageName) {
    pages.forEach(function(id) {
        document.getElementById(id).classList.add("hidden");
    });

    document.getElementById(pageName).classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// HEADERGA KIRISH TUGMASI

const header = document.querySelector(".header");

const authButton = document.createElement("button");
authButton.className = "theme-btn";
authButton.textContent = "Hisobga kirish";

header.appendChild(authButton);

authButton.addEventListener("click", function() {
    showPage("authPage");
});


// TUNGI VA KUNDUZGI REJIM

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}


// BOSHLANG'ICH SANA

const dateInput = document.getElementById("date");

const today = new Date();
const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localDate;
dateInput.value = localDate;


// POYEZD MA'LUMOTLARI

const trains = [
    {
        name: "Afrosiyob 768",
        from: "Toshkent",
        to: "Samarqand",
        departure: "07:40",
        arrival: "09:50",
        duration: "2 soat 10 daq",
        price: 195000
    },
    {
        name: "Sharq 010",
        from: "Toshkent",
        to: "Samarqand",
        departure: "08:30",
        arrival: "12:25",
        duration: "3 soat 55 daq",
        price: 176000
    },
    {
        name: "Afrosiyob 770",
        from: "Toshkent",
        to: "Samarqand",
        departure: "16:30",
        arrival: "18:40",
        duration: "2 soat 10 daq",
        price: 195000
    },
    {
        name: "Nasaf 046",
        from: "Toshkent",
        to: "Samarqand",
        departure: "21:10",
        arrival: "01:10",
        duration: "4 soat",
        price: 168000
    }
];


// PULNI FORMATLASH

function formatPrice(price) {
    return price.toLocaleString("uz-UZ") + " so'm";
}


// QIDIRUV FORMASI

const searchForm = document.getElementById("searchForm");

searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const from = document.getElementById("from").value;
    const to = document.getElementById("to").value;
    const date = document.getElementById("date").value;
    const passengers = Number(
        document.getElementById("passengers").value
    );

    if (from === to) {
        alert("Qayerdan va qayerga bir xil bo'lishi mumkin emas!");
        return;
    }

    if (!date || date < localDate) {
        alert("To'g'ri sanani tanlang!");
        return;
    }

    if (passengers < 1 || passengers > 6) {
        alert("Yo'lovchilar soni 1 dan 6 gacha bo'lishi kerak!");
        return;
    }

    searchTrains(from, to, date, passengers);
});


// REYSLARNI QIDIRISH

let currentTrains = [];
let selectedTrain = null;
let selectedClass = "Ekonom";
let passengerCount = 1;
let selectedDate = "";
let currentSort = "time";

function searchTrains(from, to, date, passengers) {

    passengerCount = passengers;
    selectedDate = date;

    document.getElementById("resultFrom").value = from;
    document.getElementById("resultTo").value = to;
    document.getElementById("resultDate").value = date;
    document.getElementById("resultPassengers").value = passengers;

    currentTrains = trains.filter(function(train) {
        return train.from === from && train.to === to;
    });

    document.getElementById("resultTitle").textContent =
        from + " → " + to + ", " + date;

    currentSort = "time";

    renderTrains();

    showPage("resultsPage");
}


// NATIJALARNI CHIQARISH

function renderTrains() {

    const resultList = document.getElementById("resultList");

    resultList.innerHTML = "";

    let sortedTrains = [...currentTrains];

    if (currentSort === "price") {
        sortedTrains.sort((a, b) => a.price - b.price);
    }

    if (currentSort === "time") {
        sortedTrains.sort((a, b) =>
            a.departure.localeCompare(b.departure)
        );
    }

    if (currentSort === "duration") {
        sortedTrains.sort((a, b) => {
            return parseDuration(a.duration) - parseDuration(b.duration);
        });
    }

    if (sortedTrains.length === 0) {
        resultList.innerHTML =
            "<p style='padding:25px'>Bu yo'nalishda hozircha reys topilmadi.</p>";
        return;
    }

    sortedTrains.forEach(function(train) {

        const index = trains.indexOf(train);

        const item = document.createElement("div");
        item.className = "result-item";

        item.innerHTML = `
            <div>
                <h3>${train.name}</h3>
                <p>${train.from} → ${train.to}</p>
            </div>

            <h2>${train.departure}</h2>

            <h2>${train.arrival}</h2>

            <div>
                <p>${train.duration}</p>
                <p>Yo'lda</p>
            </div>

            <div>
                <div class="result-price">
                    ${formatPrice(train.price)}
                </div>
                <p>Ekonom</p>
            </div>

            <button class="yellow-btn" data-train="${index}">
                Tanlash
            </button>
        `;

        resultList.appendChild(item);
    });
}


function parseDuration(duration) {
    const parts = duration.match(/\d+/g).map(Number);
    return (parts[0] || 0) * 60 + (parts[1] || 0);
}


// SARALASH TUGMALARI

const filterButtons = document.querySelectorAll(".filter-buttons button");

filterButtons[0].addEventListener("click", function() {
    currentSort = "time";
    renderTrains();
});

filterButtons[1].addEventListener("click", function() {
    currentSort = "price";
    renderTrains();
});

filterButtons[2].addEventListener("click", function() {
    currentSort = "duration";
    renderTrains();
});


// REYS TANLASH

document.getElementById("resultList").addEventListener("click", function(event) {

    const button = event.target.closest("[data-train]");

    if (!button) return;

    const index = Number(button.dataset.train);

    selectedTrain = trains[index];

    selectedClass = "Ekonom";

    document.querySelectorAll(".class-options button").forEach(function(btn) {
        btn.classList.remove("active");
    });

    document.querySelector('[data-class="Ekonom"]').classList.add("active");

    document.getElementById("bookingTrain").textContent =
        selectedTrain.name;

    document.getElementById("bookingRoute").textContent =
        selectedTrain.from + " → " + selectedTrain.to;

    document.getElementById("bookingTime").textContent =
        selectedTrain.departure + " - " + selectedTrain.arrival;

    updateTotal();

    showPage("bookingPage");
});


// VAGON SINFINI TANLASH

const classPrices = {
    Ekonom: 1,
    Premium: 1.5,
    VIP: 2
};

document.querySelectorAll(".class-options button").forEach(function(button) {

    button.addEventListener("click", function() {

        document.querySelectorAll(".class-options button").forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedClass = button.dataset.class;

        updateTotal();
    });

});


// CHIPTA NARXINI HISOBLASH

function updateTotal() {

    if (!selectedTrain) return;

    const price = selectedTrain.price * classPrices[selectedClass];
    const total = price * passengerCount;

    document.getElementById("totalPrice").textContent =
        formatPrice(total);
}


// CHIPTA RASMIYLASHTIRISH

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!selectedTrain) {
        alert("Avval poyezd tanlang!");
        return;
    }

    const inputs = bookingForm.querySelectorAll("input");

    const name = inputs[0].value.trim();
    const phone = inputs[1].value.trim();
    const passport = inputs[2].value.trim();

    if (!name || !phone || !passport) {
        alert("Barcha ma'lumotlarni to'ldiring!");
        return;
    }

    const total = selectedTrain.price *
        classPrices[selectedClass] * passengerCount;

    const code = "UTY-" +
        Math.random().toString(36).substring(2, 7).toUpperCase();

    const ticket = {
        code: code,
        name: name,
        phone: phone,
        passport: passport,
        train: selectedTrain.name,
        from: selectedTrain.from,
        to: selectedTrain.to,
        date: selectedDate,
        time: selectedTrain.departure + "-" + selectedTrain.arrival,
        travelClass: selectedClass,
        price: total
    };

    // BUYURTMANI SAQLASH

    const bookings = JSON.parse(
        localStorage.getItem("bookings") || "[]"
    );

    bookings.push(ticket);

    localStorage.setItem("bookings", JSON.stringify(bookings));

    // CHIPTA MA'LUMOTLARI

    document.getElementById("ticketRoute").textContent =
        ticket.from + " → " + ticket.to;

    document.getElementById("ticketTrain").textContent =
        ticket.train + " | " + ticket.travelClass;

    document.getElementById("ticketDate").textContent =
        ticket.date + " | " + ticket.time;

    document.getElementById("ticketPassenger").textContent =
        ticket.name;

    document.getElementById("ticketPrice").textContent =
        formatPrice(ticket.price);

    document.getElementById("ticketCode").textContent =
        ticket.code;

    bookingForm.reset();

    showPage("ticketPage");

});


// YANGI QIDIRUV

document.getElementById("newSearchBtn").addEventListener("click", function() {
    showPage("homePage");
});


// TEZKOR YO'NALISHLAR

document.querySelectorAll(".route-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        const cities = button.textContent.split("-");

        document.getElementById("from").value = cities[0];
        document.getElementById("to").value = cities[1];

        document.getElementById("search").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// YO'NALISHNI ALMASHTIRISH

document.querySelector(".change-route").addEventListener("click", function() {

    const from = document.getElementById("from");
    const to = document.getElementById("to");

    const oldFrom = from.value;

    from.value = to.value;
    to.value = oldFrom;

});


// NATIJALAR SAHIFASIDA QAYTA QIDIRISH

document.getElementById("resultSearchForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const from = document.getElementById("resultFrom").value;
    const to = document.getElementById("resultTo").value;
    const date = document.getElementById("resultDate").value;
    const passengers = Number(
        document.getElementById("resultPassengers").value
    );

    if (from === to || !date || date < localDate) {
        alert("Qidiruv ma'lumotlarini tekshiring!");
        return;
    }

    if (passengers < 1 || passengers > 6) {
        alert("Yo'lovchilar soni 1 dan 6 gacha bo'lishi kerak!");
        return;
    }

    searchTrains(from, to, date, passengers);

});


// RO'YXATDAN O'TISH VA KIRISH

const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");

function showRegister() {
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
}

function showLogin() {
    registerForm.classList.add("hidden");
    loginForm.classList.remove("hidden");
}

document.getElementById("registerTab").addEventListener("click", showRegister);
document.getElementById("loginTab").addEventListener("click", showLogin);

document.getElementById("goLogin").addEventListener("click", function(event) {
    event.preventDefault();
    showLogin();
});

document.getElementById("goRegister").addEventListener("click", function(event) {
    event.preventDefault();
    showRegister();
});


// RO'YXATDAN O'TISH

registerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const inputs = registerForm.querySelectorAll("input");

    const password = inputs[4].value;
    const confirmPassword = inputs[5].value;

    if (password.length < 8) {
        alert("Parol kamida 8 ta belgidan iborat bo'lishi kerak!");
        return;
    }

    if (password !== confirmPassword) {
        alert("Parollar bir xil emas!");
        return;
    }

    const user = {
        name: inputs[0].value,
        surname: inputs[1].value,
        phone: inputs[2].value,
        passport: inputs[3].value,
        password: password
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Hisob yaratildi! Endi tizimga kirishingiz mumkin.");

    showLogin();

});


// TIZIMGA KIRISH

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const inputs = loginForm.querySelectorAll("input");

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
        alert("Avval ro'yxatdan o'ting!");
        showRegister();
        return;
    }

    if (
        inputs[0].value !== savedUser.phone ||
        inputs[1].value !== savedUser.password
    ) {
        alert("Telefon yoki parol noto'g'ri!");
        return;
    }

    alert("Muvaffaqiyatli kirdingiz!");

    showPage("homePage");

});


// TELEFON KODI

const otpInputs = document.querySelectorAll(".otp-inputs input");

otpInputs.forEach(function(input, index) {

    input.addEventListener("input", function() {

        input.value = input.value.replace(/\D/g, "");

        if (input.value && index < otpInputs.length - 1) {
            otpInputs[index + 1].focus();
        }

    });

    input.addEventListener("keydown", function(event) {

        if (event.key === "Backspace" && !input.value && index > 0) {
            otpInputs[index - 1].focus();
        }

    });

});

document.getElementById("verifyBtn").addEventListener("click", function() {

    const code = Array.from(otpInputs)
        .map(input => input.value)
        .join("");

    if (code.length !== 4) {
        alert("4 xonali kodni to'liq kiriting!");
        return;
    }

    alert("Demo: Telefon tasdiqlash oynasi ishladi!");

    showPage("homePage");

});


// BUYURTMANI TEKSHIRISH

const checkForm = document.getElementById("checkForm");

checkForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const inputs = checkForm.querySelectorAll("input");

    const code = inputs[0].value.trim().toUpperCase();
    const phone = inputs[1].value.trim();

    const bookings = JSON.parse(
        localStorage.getItem("bookings") || "[]"
    );

    const found = bookings.find(function(ticket) {
        return ticket.code === code && ticket.phone === phone;
    });

    const result = document.getElementById("checkResult");

    if (found) {

        result.innerHTML = `
            <div class="ticket-box">
                <div>
                    <h2>${found.from} → ${found.to}</h2>
                    <p>${found.train}</p>
                    <p>${found.date} | ${found.time}</p>
                    <p>${found.name} | ${found.travelClass}</p>
                    <h3>${formatPrice(found.price)}</h3>
                </div>

                <div class="ticket-code">
                    <p>Bron kodi</p>
                    <h2>${found.code}</h2>
                </div>
            </div>

            <p class="success-message">Buyurtma topildi!</p>
        `;

    } else {

        result.innerHTML = `
            <p style="color:red; margin-top:15px;">
                Buyurtma topilmadi. Bron kodi va telefon raqamini tekshiring.
            </p>
        `;

    }

});


// NAVIGATION

document.querySelectorAll(".navigation a").forEach(function(link) {

    link.addEventListener("click", function(event) {

        if (link.textContent.includes("Buyurtmani")) {
            event.preventDefault();
            showPage("checkPage");
        }

    });

});


// DASTUR TAYYOR

console.log("Bek temir yo'l kassasi ishga tushdi!");
