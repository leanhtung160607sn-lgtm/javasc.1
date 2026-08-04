/* JavaScript for Accessible Interactive Photo Gallery */

function upDate(previewPic) {
    console.log("upDate triggered for image:", previewPic.alt);

    var imageDiv = document.getElementById("image");

    // Update text and background image
    imageDiv.innerHTML = previewPic.alt;
    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
    console.log("unDo triggered - resetting display");

    var imageDiv = document.getElementById("image");

    // Reset background image and default text
    imageDiv.style.backgroundImage = "url('')";
    imageDiv.innerHTML = "Hover or tab to an image below to display here.";
}

function initializeGallery() {
    console.log("initializeGallery triggered on page load");

    // Select all preview images
    var images = document.querySelectorAll(".preview");

    // Loop through each image and set tabindex="0" for keyboard access
    for (var i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
        console.log("Added tabindex attribute to image " + (i + 1));
    }
}