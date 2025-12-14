let temperatureField = document.querySelector(".temperature p");
let locationField = document.querySelectorAll(".time_location p")[0];
let dateandTimeField = document.querySelectorAll(".time_location p")[1];
let conditionField = document.querySelector(".condition p:last-child");
let searchField = document.querySelector(".search_area");
let form = document.querySelector("form");

let target = "Mumbai";

form.addEventListener("submit", searchforlocation);

const fetchResults = async (targetLocation) => {
  let url = `https://api.weatherapi.com/v1/current.json?key=55f5080eb74e42aeb37134211251412&q=${targetLocation}&aqi=no`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("City not found");

    const data = await res.json();

    let locationName = data.location.name;
    let time = data.location.localtime;
    let temperature = data.current.temp_c;
    let condition = data.current.condition.text;

    updateDetails(temperature, locationName, time, condition);
  } catch (error) {
    alert(error.message);
  }
};

function updateDetails(temperature, locationName, time, condition) {
  let splitDate = time.split(" ")[0];
  let splitTime = time.split(" ")[1];

  let currentDay = getDayName(new Date(splitDate).getDay());

  temperatureField.innerText = `${temperature}°C`;
  locationField.innerText = locationName;
  dateandTimeField.innerText = `${splitTime} - ${currentDay} ${splitDate}`;
  conditionField.innerText = condition;
}

function searchforlocation(e) {
  e.preventDefault();
  target = searchField.value.trim();
  if (target) {
    fetchResults(target);
    searchField.value = "";
  }
}

fetchResults(target);

function getDayName(number) {
  switch (number) {
    case 0: return "Sunday";
    case 1: return "Monday";
    case 2: return "Tuesday";
    case 3: return "Wednesday";
    case 4: return "Thursday";
    case 5: return "Friday";
    case 6: return "Saturday";
  }
}
