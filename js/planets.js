// API: 
// https://api.visibleplanets.dev/v3?latitude=12&longitude=-981

// Card Template:
    // <div class="entry" id="">
    // 	<figure>
    //         <img src="" alt="" />
    // 	<figcaption></figcaption>
    // 	</figure>
    // </div>


function addPlanetDiv(planet, id) {
    var containerDiv = $('.entry-container');

    containerDiv.append(
        `
        <div class="entry" id=${id}>
            <figure>
                <img src="./images/${planet.name.toLowerCase()}.png" alt=${planet.name} />
            <figcaption>${planet.name.toLowerCase()}</figcaption>
            </figure>
        </div>
        `
    )
}



$(document).ready(function() {
    var bootstrapButton = $.fn.button.noConflict(); 
	$.fn.bootstrapBtn = bootstrapButton;

    // 1. Hide dialog box
    $("#dialog").attr("hidden", true)

    // Write your code here
    // 2. Retrieve data from API
    // fetch("https://api.visibleplanets.dev/v3?latitude=12&longitude=-981")
    //     .then((response) => response.json())
    //     .then((planets) => {
    //         console.log(planets)
    //         // Add individual planets
    //         planets.data.forEach((planet, id) => {
    //             addPlanetDiv(planet, id);
    //         });
    //     });

    // Get all planets
    fetch("./data/planets.json")
        .then((response) => response.json())
        .then((planets) => {
            console.log(planets)
            // Add individual planets
            planets.data.forEach((planet, id) => {
                addPlanetDiv(planet, id);
            });
        });
    
    
    // Create event handler for dialog

    // Use .on b/c you need to det when click handler is attacked to DOM 

    $(document).on("click", ".entry", function () {
        // main dialog div
        var dialog = $("#dialog");

        // Get ID from entry
        var id = $(this).attr("id");

        // Fetch data from json

        fetch("./data/planets.json")
            .then(response => response.json())
            .then((planets) => {
                
                // Get planet that was clicked
                var planet = planets.data[id]
                // update content from dialog
                dialog.find(".name").html(planet.name)
                dialog.find(".constellation").html(planet.constellation)
                dialog.find(".altitude").html(planet.altitude)
                dialog.find(".azimuth").html(planet.azimuth)
                
                // unhide dialog content
                $("#dialog").attr("hidden", false)
            })
        
        

        // unhide the dialog and show data 
        $("#dialog").dialog();

    })



});