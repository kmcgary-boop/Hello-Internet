
// ========================================
// THE SEVEN REALMS
// Interactive Great Houses Filter
// ========================================

"use strict";


// STEP 1: Find the filter panel

const panel = document.querySelector("#filter-panel");


// STEP 2: Make sure we are on the Great Houses page

if (panel) {

    // Select all filter buttons

    const buttons = [
        ...panel.querySelectorAll("button[data-filter]")
    ];


    // Select all house cards

    const cards = [
        ...document.querySelectorAll(".house-card")
    ];


    // Select the result count message

    const status = document.querySelector("#filter-status");


    // Display the filter when JavaScript is available

    panel.hidden = false;


    // STEP 3: Add an event listener to each button

    buttons.forEach(button => {

        button.addEventListener("click", () => {


            // Get the selected region

            const selected = button.dataset.filter;


            // Start the visible house count at zero

            let count = 0;


            // STEP 4: Check each house card

            cards.forEach(card => {


                // Determine if the house matches the filter

                const matches =
                    selected === "all" ||
                    card.dataset.region === selected;


                // Show or hide the house card

                card.hidden = !matches;


                // Count the visible house cards

                if (matches) {

                    count++;

                }

            });


            // STEP 5: Update accessible button states

            buttons.forEach(item => {

                item.setAttribute(
                    "aria-pressed",
                    String(item === button)
                );

            });


            // STEP 6: Update the result count

            status.textContent =
                "Showing " + count +
                " of " + cards.length +
                " houses.";

        });

    });

}
}
