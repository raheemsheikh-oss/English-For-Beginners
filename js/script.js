// ==========================================
// WORD BANK — SEARCH
// ==========================================

const searchInput = document.getElementById("wordSearch");

if (searchInput) {
    searchInput.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        const rows = document.querySelectorAll(".vocab-table tr");

        rows.forEach(function (row) {

            if (row.querySelector("th")) {
                return;
            }

            row.style.display =
                row.innerText.toLowerCase().includes(value)
                    ? ""
                    : "none";

        });
    });
}


// ==========================================
// WORD BANK — ACCORDION
// ==========================================

const accordionButtons =
    document.querySelectorAll(".accordion-btn");

accordionButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const content = this.nextElementSibling;

        document.querySelectorAll(".accordion-content")
            .forEach(function (item) {

                if (item !== content) {
                    item.style.display = "none";
                }

            });

        if (content.style.display === "block") {

            content.style.display = "none";

        } else {

            content.style.display = "block";

        }

    });

});


// ==========================================
// FINAL TEST — SUBMIT
// ==========================================

const submitTest =
    document.getElementById("submitTest");

const testResult =
    document.getElementById("testResult");

const retakeTest =
    document.getElementById("retakeTest");


if (submitTest && testResult) {

    submitTest.addEventListener("click", function () {

        const answers = {

            q1: "goes",
            q2: "did",
            q3: "Book",
            q4: "an",
            q5: "are",
            q6: "Easy",
            q7: "Went",
            q8: "on",
            q9: "has learned",
            q10: "He doesn't like tea."

        };

        let score = 0;


        for (const question in answers) {

            const selected =
                document.querySelector(
                    'input[name="' + question + '"]:checked'
                );

            if (selected) {

                const selectedAnswer =
                    selected.parentElement.innerText.trim();

                if (selectedAnswer === answers[question]) {
                    score++;
                }

            }

        }


        const percentage =
            Math.round((score / 10) * 100);


        let message;


        if (percentage >= 80) {

            message =
                "🎉 Excellent! Your English is very good.";

        } else if (percentage >= 60) {

            message =
                "👍 Good job! Keep practicing.";

        } else {

            message =
                "💪 Keep practicing. You can improve!";

        }


        testResult.innerHTML =

            "<h3>Your Score: " +
            score +
            "/10</h3>" +

            "<p>" +
            percentage +
            "%</p>" +

            "<p>" +
            message +
            "</p>";


        testResult.style.display = "block";


        if (retakeTest) {
            retakeTest.style.display = "inline-block";
        }


        testResult.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

}


// ==========================================
// FINAL TEST — RETAKE
// ==========================================

if (retakeTest) {

    retakeTest.addEventListener("click", function () {


        document.querySelectorAll(
            'input[type="radio"]'
        ).forEach(function (input) {

            input.checked = false;

        });


        document.querySelectorAll(
            ".answer-input"
        ).forEach(function (input) {

            input.value = "";

        });


        if (testResult) {

            testResult.style.display = "none";

            testResult.innerHTML = "";

        }


        retakeTest.style.display = "none";


        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}