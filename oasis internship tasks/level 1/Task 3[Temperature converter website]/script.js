const degreeInput = document.getElementById("degree");
const typeSelect = document.getElementById("type");
const resultDiv = document.getElementById("result");
const errorText = document.getElementById("error");
const convertBtn = document.getElementById("convertBtn");

convertBtn.addEventListener("click", () => {
  const value = degreeInput.value.trim();

  // validation: check number
  if (value === "" || isNaN(value)) {
    errorText.textContent = "Please enter a valid number.";
    resultDiv.textContent = "--";
    return;
  }

  errorText.textContent = "";
  const inputTemp = parseFloat(value);
  const type = typeSelect.value;
  let result = "";
  
  if (type === "celsius") {
    // convert C -> F and K
    const f = (inputTemp * 9) / 5 + 32;
    const k = inputTemp + 273.15;
    result = `${f.toFixed(2)} °F  |  ${k.toFixed(2)} K`;
  } else if (type === "fahrenheit") {
    // convert F -> C and K
    const c = ((inputTemp - 32) * 5) / 9;
    const k = c + 273.15;
    result = `${c.toFixed(2)} °C  |  ${k.toFixed(2)} K`;
  } else if (type === "kelvin") {
    // convert K -> C and F
    const c = inputTemp - 273.15;
    const f = (c * 9) / 5 + 32;
    result = `${c.toFixed(2)} °C  |  ${f.toFixed(2)} °F`;
  }

  resultDiv.textContent = result;
});
