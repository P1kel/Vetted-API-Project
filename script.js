const button = document.getElementById('generateButton');
const dateInput = document.getElementById('dateInput');
const pictureTitle = document.getElementById('pictureTitle');
const pictureDate = document.getElementById('pictureDate');
const pictureExplanation = document.getElementById('pictureExplanation');


button.addEventListener("click", async function () {
    const dateValue = dateInput.value;
    if (dateValue === "") {
        alert("Please select a date.");
        return;
    }
    button.disabled=true;
    button.textContent = "Loading...";
    
    try {
    const formattedDate = dateValue.slice(2).replaceAll("-", "");
    const url = "https://science.nasa.gov/wp-json/wp/v2/apod-basic/" + formattedDate;
    const response = await fetch(url);
    if (!response.ok) {
    throw new Error("Picture unavailable for the selected date. Please choose a different date.");
    }
    const data = await response.json();
   
 
    pictureTitle.textContent = data.title;
    pictureDate.textContent = data.date;
    pictureExplanation.innerHTML = data.explanation;
    document.getElementById('spaceImage').src = data.hdurl;
    document.getElementById('pictureCard').hidden = false;
    console.log("Button Clicked");
    console.log("Date Value:", dateValue);
    console.log("API URL:", url);
    console.log("API Response:", data);
}

    catch (error) {
        alert(error.message);
    }

    finally {
        button.textContent = "🚀🌌 Explore";
            button.disabled=false;
    }


    });