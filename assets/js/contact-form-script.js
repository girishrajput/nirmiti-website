/*==============================================================*/
// Nirmiti Infosystems Contact Form JS
/*==============================================================*/
(function ($) {
    "use strict";

    $("#contactForm").validator().on("submit", function (event) {
        if (event.isDefaultPrevented()) {
            formError();
            submitMSG(false, "Please fill in all required fields accurately.");
        } else {
            event.preventDefault();
            submitForm();
        }
    });

    function submitForm() {
        var payload = {
            name: $("#name").val().trim(),
            email: $("#email").val().trim(),
            msg_subject: $("#msg_subject").val().trim(),
            phone_number: $("#phone_number").val().trim(),
            message: $("#message").val().trim()
        };

        $.ajax({
            type: "POST",
            url: "assets/php/form-process.php",
            data: payload,
            dataType: "json",
            success: function (resp) {
                if (resp && resp.status === "success") {
                    formSuccess(resp.message || "Message submitted! We will get back to you shortly.");
                } else {
                    formError();
                    submitMSG(false, (resp && resp.message) ? resp.message : "Something went wrong. Please try again.");
                }
            },
            error: function (xhr) {
                var msg = "Could not reach the mail server. Please email info@nirmitiinfosystems.com or call +91 6352945251.";
                if (xhr.responseJSON && xhr.responseJSON.message) {
                    msg = xhr.responseJSON.message;
                }
                formError();
                submitMSG(false, msg);
            }
        });
    }

    function formSuccess(msg) {
        $("#contactForm")[0].reset();
        submitMSG(true, msg);
    }

    function formError() {
        $("#contactForm")
            .removeClass("shake animated")
            .addClass("shake animated")
            .one("webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend", function () {
                $(this).removeClass("shake animated");
            });
    }

    function submitMSG(valid, msg) {
        var msgClasses = valid ? "h4 tada animated text-success" : "h4 text-danger";
        $("#msgSubmit").removeClass().addClass(msgClasses).text(msg);
    }
}(jQuery));
