let darkmode = document.getElementById("darkmode")

let isDark = false

function changeToDarkMode() {
    let darkBtnEle = document.getElementById("darkBtn")
    if (isDark) {
        darkmode.style.backgroundColor = "#E5E7EB"
        darkBtnEle.textContent = "Dark Mode"
        isDark = false;
    } else {
        darkmode.style.backgroundColor = "black"
        darkBtnEle.textContent = "Light Mode"
        isDark = true;
    }

}

// Form Details
let formEle = document.getElementById("form");

function addEvent() {
    let nameEle = document.getElementById("name").value;
    let dateEle = document.getElementById("date").value;
    let colorEle = document.getElementById("color").value;
    let imageUrlEle = document.getElementById("imageUrl").value;
    let timeZone = document.getElementById("time-zone").value;

    let eventDetails = {
        name: nameEle,
        dateTime: dateEle,
        color: colorEle,
        imgUrl: imageUrlEle,
        timezone: timeZone
    }

    function saveDataToLocalStorage() {
        let formDetails = localStorage.getItem("eventDetails")
        let arrayData = formDetails ? JSON.parse(formDetails) : []
        arrayData.push(eventDetails)
        localStorage.setItem("eventDetails", JSON.stringify(arrayData))
        //     function getDataFromLocalStorage(){
        //     JSON.parse(localStorage.getItem("eventDetails"))
        // }
    }
    saveDataToLocalStorage()

    let upcomingContainer = document.getElementById("upcomingContainer")

    // create new card every time when you click add event button
    let eventCard = document.createElement("div");
    eventCard.classList.add("w-[250px]", "bg-white", "p-4", "rounded", "flex", "flex-col", "mb-5")

    let eventName = document.createElement("h2")
    eventName.textContent = nameEle
    eventName.classList.add("text-lg", "font-bold", "text-canter")

    let eventDate = document.createElement("p")
    eventDate.classList.add("pb-4")
    let uniqueId = setInterval(() => {
        let date = new Date(dateEle) // given date and time to input field
        let now = new Date(); // current date and time

        let diff = date - now;

        if (diff <= 0) {
            clearInterval(uniqueId);
            eventDate.textContent = "Event Started Already"
            // return; // if you use return dont use else 
        } else {
            let seconds = Math.floor((diff / 1000) % 60);
            let minutes = Math.floor((diff / 1000 / 60) % 60);
            let hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
            let days = Math.floor(diff / (1000 * 60 * 60 * 24));

            eventDate.textContent = `Days: ${days}, Hours:${hours}, Minutes: ${minutes}, Seconds: ${seconds}`
        }


    }, 1000)

    let deleteBtn = document.createElement("button")
    deleteBtn.textContent = "Delete"
    deleteBtn.classList.add("py-2", "px-2", "bg-red-400", "text-white", "rounded")
    // append to card
    eventCard.appendChild(eventName)
    eventCard.appendChild(eventDate)
    eventCard.appendChild(deleteBtn)
    // localStorage.getItem("eventDetails")

    // add this card into upcomingContainer
    upcomingContainer.appendChild(eventCard)


    // delete button
    deleteBtn.addEventListener("click", () => {
        eventCard.remove();
    })
}

formEle.addEventListener("submit", (e) => {
    e.preventDefault();
    addEvent();

})