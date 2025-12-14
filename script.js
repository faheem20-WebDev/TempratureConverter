function convertTemp() {
    var temp = document.getElementById("temp").value;
    var baseunit = document.getElementById("baseunit").value;
    var requiredunit = document.getElementById("requiredunit").value;
    var result = document.getElementById("result");

    temp = parseFloat(temp);
    if(baseunit === requiredunit){

        result.style.color = "red";
        result.innerHTML = "Please select different units for conversion";
        return;
    }
    else{
        result.style.color = "green";

    if (baseunit === "c") {
        if (requiredunit === "k") {
            var convertedTemp = temp + 273.15;
            convertedTemp = parseFloat(convertedTemp.toFixed(2));
            result.innerHTML = temp + "°C = " + convertedTemp + " K";
        }
        else if (requiredunit === "f") {
            var convertedTemp = (temp * 9 / 5) + 32;
            convertTempedTemp = parseFloat(convertedTemp.toFixed(2));
            result.innerHTML = temp + "°C = " + convertedTemp + " °F";
        }

    }

    else if (baseunit === "f") {
        if (requiredunit === "k") {
            var convertedTemp = (temp - 32) * 5 / 9 + 273.15;
            convertTempedTemp = parseFloat(convertedTemp.toFixed(2));
            result.innerHTML = temp + "°F = " + convertedTemp + " K";
        }
        else if (requiredunit === "c") {
            var convertedTemp = (temp - 32) * 5 / 9;
            convertTempedTemp = parseFloat(convertedTemp.toFixed(2));
            result.innerHTML = temp + "°F = " + convertedTemp + " °C";
        }

    }

    else if (baseunit === "k") {
        if (requiredunit === "f") {
            var convertedTemp = (temp - 273.15) * 9 / 5 + 32;
            convertTempedTemp = parseFloat(convertedTemp.toFixed(2));
            result.innerHTML = temp + " K = " + convertedTemp + " °F";
        }
        else if (requiredunit === "c") {
            var convertedTemp = temp - 273.15;
            convertTempedTemp = parseFloat(convertedTemp.toFixed(2));
            result.innerHTML = temp + " K = " + convertedTemp + " °C";
        }

    }

 }
}
