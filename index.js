const temperatureField = document.querySelector(".weather1");
const cityField = document.querySelector(".weather2 p");
const dateField = document.querySelector(".weather2 span");
const emojiFiel = document.querySelector(".weather3 img");
const weatherField = document.querySelector(".weather3 span");
const searchField = document.querySelector(".SearchField");
const form = document.querySelector("form");

let target = "Delhi,IN";
const fetchData = async (target) => {
  try {
    const url = `https://api.weatherapi.com/v1/current.json?key=4a41ebc5b78e4d79af825106262805&q=${target}&aqi=no`;

    const response = await fetch(url);
    const data = await response.json();

    const {
      current: {
        temp_c,
        condition: { text, icon },
      },
      location: { name, localtime },
    } = data;

    updateDom(temp_c, name, localtime, icon, text);
  } catch (error) {
    alert("Location not found");
  }
};

function updateDom(temperature, city, time, emoji, text) {
  const exactTime = time.split(" ")[1];
  const exactDate = time.split(" ")[0];
  const exactDay = getDayfullName(new Date(exactDate).getDay());

  temperatureField.innerText = temperature + "°C";
  cityField.innerText = city;

  if (emoji) {
    emojiFiel.src = "https:" + emoji;
  }
  dateField.innerText = `${exactTime} - ${exactDay}  ${exactDate}`;

  emojiFiel.src = "https:" + emoji;
  weatherField.innerText = text;
}

fetchData(target);

function getDayfullName(num) {
  switch (num) {
    case 0:
      return "sunday";
      break;

    case 1:
      return "Monday";
      break;

    case 2:
      return "Tuesday";
      break;

    case 3:
      return "Wednesday";
      break;

    case 4:
      return "Thursday";
      break;
    case 5:
      return "Friday";
      break;
    case 6:
      return "Saturday";
      break;

    default:
      return "Don't Know";
  }
}

const search = (e) => {
  e.preventDefault();
  target = searchField.value.trim();
  fetchData(target);
};

form.addEventListener("submit", search);
