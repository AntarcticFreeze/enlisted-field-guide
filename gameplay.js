const imageViewer = document.getElementById("image-viewer");
    const enlargedImage = document.getElementById("enlarged-image");
    const closeImage = document.getElementById("close-image");

    const screenshotLinks = document.querySelectorAll(
        ".gameplay-section figure a"
    );

    screenshotLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const screenshot = link.querySelector("img");

            if (!screenshot) {
                return;
            }

            event.preventDefault();
            enlargedImage.src = link.href;
            enlargedImage.alt = screenshot.alt;
            imageViewer.showModal();
        });
    });

    closeImage.addEventListener("click", function () {
        imageViewer.close();
    });

    imageViewer.addEventListener("click", function (event) {
        if (event.target === imageViewer) {
            imageViewer.close();
        }
    });