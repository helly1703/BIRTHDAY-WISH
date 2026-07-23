/* =================================
   PAGE 2 BIRTHDAY SCRIPT
================================= */


/* Get Elements */

const wishButton =
    document.getElementById(
        "wishButton"
    );


const countdown =
    document.getElementById(
        "countdown"
    );


const wishText =
    document.getElementById(
        "wishText"
    );


const finalMessage =
    document.getElementById(
        "finalMessage"
    );


const candles =
    document.querySelectorAll(
        ".candle"
    );


/* Turn Lights On */

document.body.classList.add(
    "lights-on"
);


/* Wish Button */

wishButton.addEventListener(

    "click",

    function () {


        wishButton.disabled =
            true;


        wishButton.style.opacity =
            "0.5";


        wishText.innerText =
            "Close your eyes and make a wish... ✨";


        let number = 3;


        countdown.innerText =
            number;


        const timer =
            setInterval(

                function () {


                    number--;


                    if (number > 0) {

                        countdown.innerText =
                            number;

                    }


                    else {


                        clearInterval(
                            timer
                        );


                        countdown.innerText =
                            "💨 BLOW!";


                        blowCandles();


                    }


                },

                1000

            );

    }

);


/* Blow Candles */

function blowCandles() {


    candles.forEach(

        function (candle, index) {


            setTimeout(

                function () {


                    candle.classList.add(
                        "off"
                    );


                },

                index * 80

            );

        }

    );


    setTimeout(

        function () {


            wishText.innerText =
                "Wish made ✨";


            countdown.innerText =
                "";


            finalMessage.classList.add(
                "show"
            );


            wishButton.style.display =
                "none";


            createConfetti();


        },

        2200

    );

}


/* Confetti */

function createConfetti() {


    const colors = [

        "#d9b26f",

        "#f4e2c1",

        "#c58b68",

        "#ffffff",

        "#e8b7a5"

    ];


    for (

        let i = 0;

        i < 100;

        i++

    ) {


        const piece =
            document.createElement(
                "div"
            );


        piece.classList.add(
            "confetti-piece"
        );


        piece.style.left =
            Math.random() *
            100 +
            "vw";


        piece.style.background =
            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ];


        piece.style.animationDuration =
            Math.random() *
            3
            + 2
            + "s";


        piece.style.animationDelay =
            Math.random()
            * 1
            + "s";


        document.body.appendChild(
            piece
        );


        setTimeout(

            function () {

                piece.remove();

            },

            6000

        );

    }

}