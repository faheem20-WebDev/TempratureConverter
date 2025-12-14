function convertTemp() {
    var temp = document.getElementById("temp").value;
    var baseunit = document.getElementById("baseunit").value;
    var requiredunit = document.getElementById("requiredunit").value;
    var result = document.getElementById("result");

    temp = parseFloat(temp);
    if(baseunit === requiredunit){
        result.innerHTML = "Please select different units for conversion";
        return;
    }
    else{

    if (baseunit === "c") {
        if (requiredunit === "k") {
            var convertedTemp = temp + 273.15;
            result.innerHTML = temp + "°C = " + convertedTemp + " K";
        }
        else if (requiredunit === "f") {
            var convertedTemp = (temp * 9 / 5) + 32;
            result.innerHTML = temp + "°C = " + convertedTemp + " °F";
        }

    }

    else if (baseunit === "f") {
        if (requiredunit === "k") {
            var convertedTemp = (temp - 32) * 5 / 9 + 273.15;
            result.innerHTML = temp + "°F = " + convertedTemp + " K";
        }
        else if (requiredunit === "c") {
            var convertedTemp = (temp - 32) * 5 / 9;
            result.innerHTML = temp + "°F = " + convertedTemp + " °C";
        }

    }

    else if (baseunit === "k") {
        if (requiredunit === "f") {
            var convertedTemp = (temp - 273.15) * 9 / 5 + 32;
            result.innerHTML = temp + " K = " + convertedTemp + " °F";
        }
        else if (requiredunit === "c") {
            var convertedTemp = temp - 273.15;
            result.innerHTML = temp + " K = " + convertedTemp + " °C";
        }

    }

    else {
        result.innerHTML = "Please select a valid unit";
    }
 }
}
