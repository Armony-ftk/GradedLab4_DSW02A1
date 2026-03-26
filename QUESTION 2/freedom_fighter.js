/*
by: FATAKI NA
on: 03/26/2026 
*/

const picturesArea = document.getElementById("pics");
const favoritesArea = document.getElementById("favorites");
const actionsList = document.getElementById("actions");

const feedbackArea = document.createElement("section");
let feedbackMsg = document.createElement("p");
document.body.appendChild(feedbackArea);

const imageCounter = document.createElement("p");
document.body.insertBefore(imageCounter, favoritesArea);

const tooltip = document.createElement("div");
tooltip.className = "tooltip";
document.body.appendChild(tooltip);

let selectCount = 0;
const totalImages = 6;

const images = document.querySelectorAll("#pics img");
images.forEach((img, index) => {
  img.dataset.index = index;
});

document.addEventListener("mouseover", function (event) {
  if (event.target.tagName === "IMG") {
    let imageName = event.target.src.split("/").pop();
    tooltip.innerHTML = imageName;
    tooltip.style.display = "block";
  }
});

document.addEventListener("mousemove", function (event) {
  tooltip.style.left = event.pageX + 10 + "px";
  tooltip.style.top = event.pageY + 10 + "px";
});

document.addEventListener("mouseout", function (event) {
  if (event.target.tagName === "IMG") {
    tooltip.style.display = "none";
  }
});

picturesArea.addEventListener("click", function (event) {
  if (event.target.tagName != "IMG") return;

  let imageSelected = event.target;
  favoritesArea.appendChild(imageSelected);

  selectCount += 1;
  imageCounter.innerHTML = `Remaining images: ${totalImages - selectCount}`;

  let imageName = imageSelected.src.split("/").pop();

  const listMessage = document.createElement("li");
  listMessage.innerHTML = `Moved ${imageName} to Favorites`;
  actionsList.appendChild(listMessage);

  if (selectCount === totalImages) {
    feedbackMsg.innerHTML = `All images have been selected`;
  } else {
    feedbackMsg.innerHTML = `Image ${imageName.match(/\d+/)[0]} selected as favorite number ${selectCount}`;
  }

  feedbackArea.appendChild(feedbackMsg);
});

favoritesArea.addEventListener("click", function (event) {
  if (event.target.tagName != "IMG") return;

  let imageSelected = event.target;
  let index = Number(imageSelected.dataset.index);

  let currentImages = picturesArea.querySelectorAll("img");

  let inserted = false;

  currentImages.forEach((img) => {
    if (!inserted && Number(img.dataset.index) > index) {
      picturesArea.insertBefore(imageSelected, img);
      inserted = true;
    }
  });

  if (!inserted) {
    picturesArea.appendChild(imageSelected);
  }

  selectCount -= 1;
  imageCounter.innerHTML = `Remaining images: ${totalImages - selectCount}`;

  let imageName = imageSelected.src.split("/").pop();

  const listMessage = document.createElement("li");
  listMessage.innerHTML = `Reverted ${imageName} back to the main list`;
  actionsList.appendChild(listMessage);

  feedbackMsg.innerHTML = `${imageName} removed from favorites`;
});
