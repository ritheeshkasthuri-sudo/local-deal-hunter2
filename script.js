const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".card");
const buttons = document.querySelectorAll(".filter-btn");

searchInput.addEventListener("keyup", () => {

    const value = searchInput.value.toLowerCase();

    cards.forEach(card => {

        const name = card.dataset.name.toLowerCase();

        if(name.includes(value)){
            card.style.display="block";
        }else{
            card.style.display="none";
        }

    });

});

buttons.forEach(button=>{

    button.addEventListener("click",()=>{

        buttons.forEach(btn=>btn.classList.remove("active"));

        button.classList.add("active");

        const filter = button.dataset.filter;

        cards.forEach(card=>{

            if(filter==="all"){

                card.style.display="block";

            }else{

                if(card.dataset.name===filter){

                    card.style.display="block";

                }else{

                    card.style.display="none";

                }

            }

        });

    });

});
// Claim Deal Popup

const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");
const claimButtons = document.querySelectorAll(".card button");

claimButtons.forEach(button => {

    button.addEventListener("click", () => {

        popup.style.display = "flex";

    });

});

closePopup.addEventListener("click", () => {

    popup.style.display = "none";

});
// ===== FAVORITES WITH LOCAL STORAGE =====

const favorites = document.querySelectorAll(".favorite");

// Load saved favorites
favorites.forEach((icon,index)=>{

    if(localStorage.getItem("favorite"+index)==="true"){

        icon.classList.add("active");
        icon.textContent="♥";

    }

});

// Save when clicked
favorites.forEach((icon,index)=>{

    icon.addEventListener("click",()=>{

        icon.classList.toggle("active");

        if(icon.classList.contains("active")){

            icon.textContent="♥";
            localStorage.setItem("favorite"+index,"true");

        }else{

            icon.textContent="♡";
            localStorage.setItem("favorite"+index,"false");

        }

    });

});
// Animated Counters

function counter(id, target, speed){

    let count = 0;

    const element = document.getElementById(id);

    const interval = setInterval(()=>{

        count += Math.ceil(target/100);

        if(count >= target){

            count = target;

            clearInterval(interval);

        }

        element.innerText = count.toLocaleString();

    }, speed);

}

counter("mealCount",12500,20);
counter("moneyCount",350000,20);
counter("foodCount",5000,20);
counter("storeCount",250,20);
// ===== DARK MODE WITH LOCAL STORAGE =====

const themeBtn = document.getElementById("themeBtn");

// Load saved theme
if(localStorage.getItem("theme") === "dark"){

    document.body.classList.add("dark");
    themeBtn.innerHTML = "☀️";

}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        themeBtn.innerHTML = "☀️";
        localStorage.setItem("theme","dark");

    }else{

        themeBtn.innerHTML = "🌙";
        localStorage.setItem("theme","light");

    }

});
// Detect User Location

const locationBtn = document.getElementById("locationBtn");
const locationResult = document.getElementById("locationResult");

locationBtn.addEventListener("click", () => {

    if(navigator.geolocation){

        navigator.geolocation.getCurrentPosition(showPosition, showError);

    }else{

        locationResult.innerHTML="Geolocation is not supported.";

    }

});

function showPosition(position){

    locationResult.innerHTML=
    `
    ✅ Location Detected<br><br>

    Latitude: ${position.coords.latitude.toFixed(4)}<br>

    Longitude: ${position.coords.longitude.toFixed(4)}
    `;

}

function showError(){

    locationResult.innerHTML=
    "❌ Permission denied or location unavailable.";

}
// AI Recommendation

const recommendBtn = document.getElementById("recommendBtn");

recommendBtn.addEventListener("click", () => {

    const category = document.getElementById("categorySelect").value;

    const result = document.getElementById("recommendationResult");

    if(category === ""){

        result.innerHTML = "⚠ Please select a category.";

        return;

    }

    let recommendation = "";

    switch(category){

        case "bread":
            recommendation = "🥖 Fresh Mart - 50% OFF Fresh Bread (1.2 km away)";
            break;

        case "fruits":
            recommendation = "🍎 Green Grocery - 40% OFF Fresh Fruits (800 m away)";
            break;

        case "milk":
            recommendation = "🥛 Daily Dairy - 30% OFF Milk Products (1.5 km away)";
            break;

        case "vegetables":
            recommendation = "🥦 Green Grocery - 60% OFF Organic Vegetables (800 m away)";
            break;

        case "cake":
            recommendation = "🎂 City Bakery - 45% OFF Cakes (2.5 km away)";
            break;

    }

    result.innerHTML = recommendation;

});
// Scroll Animation

const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

hiddenElements.forEach(element => {

    observer.observe(element);

});
// Contact Form

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event){

    event.preventDefault();

    const name = document.getElementById("name").value;

    alert("✅ Thank you, " + name + "! Your message has been received.");

    contactForm.reset();

});
// ===== RESET SAVED SETTINGS =====

const resetBtn = document.getElementById("resetBtn");

resetBtn.addEventListener("click",()=>{

    localStorage.clear();

    alert("Preferences cleared successfully!");

    location.reload();

});