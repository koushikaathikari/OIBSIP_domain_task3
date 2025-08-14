function convertTemperature() {
    const temp = parseFloat(document.getElementById("temperature").value);
    const fromUnit = document.getElementById("fromUnit").value;
    const toUnit = document.getElementById("toUnit").value;
    const resultDiv = document.getElementById("result");

    if (isNaN(temp)) {
        resultDiv.innerHTML = "⚠ Please enter a valid number.";
        return;
    }

    let result;

    // Convert to Celsius first
    let tempInCelsius;
    if (fromUnit === "Celsius") {
        tempInCelsius = temp;
    } else if (fromUnit === "Fahrenheit") {
        tempInCelsius = (temp - 32) * (5/9);
    } else if (fromUnit === "Kelvin") {
        tempInCelsius = temp - 273.15;
    }

    // Convert from Celsius to target unit
    if (toUnit === "Celsius") {
        result = tempInCelsius;
    } else if (toUnit === "Fahrenheit") {
        result = (tempInCelsius * 9/5) + 32;
    } else if (toUnit === "Kelvin") {
        result = tempInCelsius + 273.15;
    }

    resultDiv.innerHTML = `✅ ${temp}° ${fromUnit} = ${result.toFixed(2)}° ${toUnit}`;
}
