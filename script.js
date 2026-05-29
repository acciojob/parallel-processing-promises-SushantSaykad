const imageUrls = [
  "https://via.placeholder.com/150",
  "https://via.placeholder.com/200",
  "https://via.placeholder.com/250"
];

const output = document.getElementById("output");
const errorDiv = document.getElementById("error");
const loadingDiv = document.getElementById("loading");

// Function to load a single image
function downloadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();

    img.onload = () => resolve(img);
    img.onerror = () => reject(`Failed to load image: ${url}`);

    img.src = url;
  });
}

// Main function
async function downloadImages() {
  // Reset UI
  output.innerHTML = "";
  errorDiv.innerText = "";
  loadingDiv.innerText = "Loading...";

  try {
    // Download all images in parallel
    const images = await Promise.all(imageUrls.map(downloadImage));

    // Hide loading
    loadingDiv.innerText = "";

    // Display images
    images.forEach((img) => {
      output.appendChild(img);
    });

  } catch (err) {
    // Hide loading
    loadingDiv.innerText = "";

    // Show error
    errorDiv.innerText = err;
  }
}

// You can call this function on button click if needed
downloadImages();