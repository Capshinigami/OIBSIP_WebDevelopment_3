document.getElementById('convertBtn').addEventListener('click', function() {
    const tempInput = document.getElementById('tempInput').value;
    const selectedUnit = document.getElementById('unitSelect').value;
    
    if (tempInput === '' || isNaN(tempInput)) {
        alert("Whoops! Please enter a valid number for the temperature.");
        return;
    }
    
    const tempValue = parseFloat(tempInput);
    let celsius, fahrenheit, kelvin;

    if (selectedUnit === 'celsius') {
        celsius = tempValue;
        fahrenheit = (celsius * 9/5) + 32;
        kelvin = celsius + 273.15;
    } else if (selectedUnit === 'fahrenheit') {
        fahrenheit = tempValue;
        celsius = (fahrenheit - 32) * 5/9;
        kelvin = celsius + 273.15;
    } else if (selectedUnit === 'kelvin') {
        kelvin = tempValue;
        celsius = kelvin - 273.15;
        fahrenheit = (celsius * 9/5) + 32;
    }
    
    document.getElementById('celsiusValue').textContent = `${celsius.toFixed(2)} °C`;
    document.getElementById('fahrenheitValue').textContent = `${fahrenheit.toFixed(2)} °F`;
    document.getElementById('kelvinValue').textContent = `${kelvin.toFixed(2)} K`;
    
    displayAviationFact(celsius);
});

function displayAviationFact(celsius) {
    const factText = document.getElementById('factText');
    let fact = '';

    if (celsius <= -56.5) {
        fact = "We're at the tropopause, the cruising altitude for commercial jets. The air up here is dangerously thin and frigid.";
    } else if (celsius <= 0) {
        fact = "Heads up, it's freezing. Watch for icing conditions—ice on the wings can kill our lift and ruin the mission.";
    } else if (celsius <= 15) {
        fact = "This is the International Standard Atmosphere at sea level. It's the perfect day for flying, and how all aircraft performance is measured.";
    } else if (celsius >= 30) {
        fact = "It's hot out there, which means the air is less dense. Our engines will produce less thrust and we'll need a longer runway to get airborne.";
    } else if (celsius >= 50) {
        fact = "Extreme heat. We're pushing the limits of the aircraft. Some airports might even ground flights until things cool off.";
    } else {
        fact = "A standard temperature for low-altitude operations. All systems are green. Enjoy the flight.";
    }

    factText.textContent = fact;
}