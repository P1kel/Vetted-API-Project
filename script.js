const button = document.getElementById('generateButton');
const dateInput = document.getElementById('dateInput');
const pictureTitle = document.getElementById('pictureTitle');
const pictureDate = document.getElementById('pictureDate');
const pictureExplanation = document.getElementById('pictureExplanation');

button.addEventListener("click", async function () {
    const dateValue = dateInput.value;
    const url = "https://api.nasa.gov/planetary/apod?api_key=H0d1knClzLGrodSPJhX8CcrMcd30Pv9rTgbfxUgu&date=" + dateValue;
    const response = await fetch(url);
    const data = await response.json();
    
pictureTitle.textContent = "Picture Title: " + data.title;
pictureDate.textContent = "Picture Date: " + data.date;
pictureExplanation.textContent = "Picture Explanation: " + data.explanation;
document.getElementById('spaceImage').src = data.url;

    console.log("Button Clicked");
    console.log("Date Value:", dateValue);
    console.log("API URL:", url);
    console.log("API Response:", data);
});
