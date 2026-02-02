$(document).ready(function () {
    $("#btnCalculate").click(function () {
        // 1. Get values from inputs
        var hours = parseFloat($("#hours").val());
        var rate = parseFloat($("#hourlyRate").val());
        var errorSpan = $("#error");

        // 2. Validation: Check if it's a positive number
        if (isNaN(hours) || hours <= 0) {
            errorSpan.show();
            $("#totalOutput").val(""); // Clear previous total
        } else {
            errorSpan.hide();

            // 3. Calculation
            var total = hours * rate;

            // 4. Output the result formatted to 2 decimal places
            $("#totalOutput").val(total.toFixed(2));
        }
    });
});// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.
