// =========================================
// HAMBURGER MENU
// =========================================

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const icon = hamburger.querySelector("i");

    if(navLinks.classList.contains("active")){

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

    }

    else{

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});


// =========================================
// POPUP
// =========================================

const popupOverlay = document.getElementById("popupOverlay");

const popupIcon = document.getElementById("popupIcon");

const popupTitle = document.getElementById("popupTitle");

const popupMessage = document.getElementById("popupMessage");

const closePopup = document.getElementById("closePopup");

function showPopup(icon,title,message){

    popupIcon.innerHTML = icon;

    popupTitle.innerHTML = title;

    popupMessage.innerHTML = message;

    popupOverlay.style.display="flex";

}

closePopup.addEventListener("click",()=>{

    popupOverlay.style.display="none";

});

window.addEventListener("click",(e)=>{

    if(e.target===popupOverlay){

        popupOverlay.style.display="none";

    }

});


// =========================================
// LOGIN
// =========================================

const loginForm = document.getElementById("loginForm");

const loginCard = document.getElementById("loginCard");

const dashboard = document.getElementById("dashboard");

loginForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    loginCard.style.display="none";

    dashboard.classList.remove("hidden");

    dashboard.scrollIntoView({

        behavior:"smooth"

    });

    showPopup(

        "🔐",

        "Welcome to Maintain Pro",

        "✅ Login Successful.<br><br>Welcome to your Secure AMC Client Portal."

    );

});
// =========================================
// DOCUMENT BUTTONS
// =========================================

document.getElementById("agreementBtn").addEventListener("click",()=>{

    showPopup(
        "📄",
        "AMC Agreement",
        "🎉 Your Annual Maintenance Contract agreement is ready for download.<br><br>Contract No: <b>AMC-2026-1048</b>"
    );

});

document.getElementById("invoiceBtn").addEventListener("click",()=>{

    showPopup(
        "🧾",
        "Invoice Details",
        "✅ Latest invoice generated successfully.<br><br>Invoice No: <b>INV-45871</b>"
    );

});

document.getElementById("historyBtn").addEventListener("click",()=>{

    showPopup(
        "📑",
        "Service History",
        "🛠 Total Visits: <b>18</b><br>✅ Completed: <b>16</b><br>⏳ Pending: <b>2</b>"
    );

});

document.getElementById("certificateBtn").addEventListener("click",()=>{

    showPopup(
        "🏆",
        "AMC Certificate",
        "🎖 Your AMC Compliance Certificate is available and verified."
    );

});


// =========================================
// QUICK ACTIONS
// =========================================

document.getElementById("supportBtn").addEventListener("click",()=>{

    showPopup(
        "🛠",
        "Support Request Submitted",
        "🎉 Ticket Created Successfully.<br><br><b>Ticket ID:</b> MP-2026-7821<br>⏰ Response Time: 30 Minutes."
    );

});

document.getElementById("trackBtn").addEventListener("click",()=>{

    showPopup(
        "🚚",
        "Engineer Tracking",
        "👨‍🔧 Rahul Sharma<br><br>📍 Distance: 4.3 km<br>🚗 Status: Travelling<br>⏳ ETA: 22 Minutes"
    );

});

document.getElementById("visitBtn").addEventListener("click",()=>{

    showPopup(
        "📅",
        "Visit Scheduled",
        "✅ Preventive Maintenance Visit has been booked.<br><br>📆 Date: 15 Aug 2026"
    );

});

document.getElementById("renewBtn").addEventListener("click",()=>{

    showPopup(
        "♻",
        "AMC Renewal",
        "🎉 Your renewal request has been received.<br><br>Our team will contact you within 24 hours."
    );

});

document.getElementById("managerBtn").addEventListener("click",()=>{

    showPopup(
        "📞",
        "Account Manager",
        "👤 Priya Sharma<br>📧 manager@maintainpro.com<br>☎ +91 98765 43210"
    );

});


// =========================================
// RATING
// =========================================

document.getElementById("ratingBtn").addEventListener("click",()=>{

    showPopup(
        "⭐",
        "Thank You!",
        "😊 Thank you for rating Maintain Pro.<br><br>Your feedback helps us improve our services."
    );

});


// =========================================
// LOGOUT
// =========================================

document.getElementById("logoutBtn").addEventListener("click",()=>{

    showPopup(
        "👋",
        "Logged Out",
        "You have been logged out successfully.<br><br>Thank you for choosing <b>Maintain Pro</b>."
    );

    setTimeout(()=>{

        popupOverlay.style.display="none";

        dashboard.classList.add("hidden");

        loginCard.style.display="block";

        loginForm.reset();

        window.scrollTo({
            top:0,
            behavior:"smooth"
        });

    },2500);

});


