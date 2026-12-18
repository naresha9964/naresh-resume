
$(document).ready(function () {

    // Welcome message
    $("#welcome").hide().fadeIn(1500);

    // Appointment form validation
    $("#appointmentForm").submit(function (event) {
        event.preventDefault();

        let name = $("#name").val().trim();
        let phone = $("#phone").val().trim();
        let date = $("#date").val();

        if (name === "" || phone === "" || date === "") {
            alert("Please fill all required fields.");
            return;
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            alert("Enter a valid 10-digit phone number.");
            return;
        }

        alert("Appointment form submitted successfully!");

        this.reset();
    });

    // Contact form
    $("#contactForm").submit(function (event) {
        event.preventDefault();
        alert("Thank you for contacting our hospital!");
        this.reset();
    });

    // Smooth navigation
    $("a[href^='#']").on("click", function (event) {
        let target = $(this.getAttribute("href"));

        if (target.length) {
            event.preventDefault();
            $("html, body").animate({
                scrollTop: target.offset().top
            }, 600);
        }
    });

});
