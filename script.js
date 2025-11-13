document.getElementById('fertilizerForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const crop = document.getElementById('crop').value.trim().toLowerCase();
    const soil = document.getElementById('soil').value.trim().toLowerCase();
    const temp = Number(document.getElementById('temp').value);
    const humidity = Number(document.getElementById('humidity').value);
    const moisture = Number(document.getElementById('moisture').value);

    let recommendation = "N/A";
    let tip = "";

    // Very basic demo logic (expand as needed)
    if (crop === "rice" && soil === "clay" && temp >= 28 && humidity > 70 && moisture >= 50) {
        recommendation = "Urea";
        tip = "Apply 100 kg/ha before irrigation for best results.";
    } else if (crop === "wheat" && soil === "loam") {
        recommendation = "DAP";
        tip = "Apply at sowing time for best effect.";
    } else {
        recommendation = "10-26-26";
        tip = "Apply as a basal dose, adjust as per soil test.";
    }

    document.getElementById('result').innerHTML =
      `<strong>Recommended Fertilizer:</strong> ${recommendation}<br>
       <strong>Usage Tip:</strong> ${tip}`;
    document.getElementById('result').style.display = 'block';
});
