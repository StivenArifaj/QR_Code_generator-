let imgBox = document.getElementById("imgBox");
let qrImage = document.getElementById("qrImage");
let qrText = document.getElementById("qrText");
let downloadBtn = document.getElementById("downloadBtn");
let loadingSpinner = document.getElementById("loadingSpinner");

function generateQR() {
    if (qrText.value.length > 0) {
        // Show loading state
        loadingSpinner.style.display = "block";
        qrImage.style.display = "none";
        imgBox.classList.remove("show-img");
        downloadBtn.style.display = "none";

        // Generate QR code URL
        // Using a safe resolution (400x400) that is supported by the API and looks good
        let qrUrl = "https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=" + encodeURIComponent(qrText.value);

        // Reset and assign new source
        qrImage.src = ""; // Clear previous

        qrImage.onload = function () {
            loadingSpinner.style.display = "none";
            qrImage.style.display = "block";
            imgBox.classList.add("show-img");
            downloadBtn.style.display = "block";
        };

        qrImage.onerror = function () {
            alert("Error generating QR Code. Please check your internet connection.");
            loadingSpinner.style.display = "none";
        };

        // Trigger load
        qrImage.src = qrUrl;

    } else {
        qrText.classList.add('error');
        setTimeout(() => {
            qrText.classList.remove('error');
        }, 1000);
    }
}

async function downloadQR() {
    if (qrImage.src) {
        try {
            const response = await fetch(qrImage.src);
            const blob = await response.blob();
            const downloadLink = document.createElement("a");
            downloadLink.href = URL.createObjectURL(blob);
            downloadLink.download = "qr-code.png";
            document.body.appendChild(downloadLink);
            downloadLink.click();
            document.body.removeChild(downloadLink);
        } catch (error) {
            console.error("Download failed:", error);
            alert("Failed to download image. Try right-clicking and 'Save Image As'.");
        }
    }
}

// Allow pressing "Enter" to trigger generation
qrText.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        generateQR();
    }
});


