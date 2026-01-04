let btn = document.querySelector(".btn");
let city1 = document.querySelector("#city1");
let city2 = document.querySelector("#city2");
let amount = document.querySelector(".input");
let conv = document.querySelector(".conv");
let parent = document.querySelector(".parent");

//arary for storing conversion_rates
let allDetails = [];

async function fetchDetails() {
  let response = await fetch("Plss update with api key");
  let value = await response.json();

  allDetails = value.conversion_rates;

  let arr = Object.keys(allDetails);

  for (let i = 0; i < arr.length; i++) {
    let option1 = document.createElement("option");
    option1.textContent = arr[i];
    city1.append(option1);

    let option2 = document.createElement("option");
    option2.textContent = arr[i];
    city2.append(option2);
  }

  conv.addEventListener("click", () => {
    conversion();
  });
}

//to bringout the currency data
fetchDetails();
function conversion() {
  let amountVal = amount.value;
  let val1 = city1.value;
  let val2 = city2.value;

  console.log(allDetails[val1]);

  let ans = `${amountVal} ${val1} = ${
    amountVal * (allDetails[val2] / allDetails[val1])
  } ${val2};`;
  console.log(ans);
  let p1 = document.createElement("h3");
  p1.append(ans);
  parent.appendChild(p1);
}
