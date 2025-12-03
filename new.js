const images = ['1.jpg', '2.jpeg', '3.jpeg']; // Укажи свои изображения
let currentIndex = 0;
const imgElement = document.getElementById('slider-img');
const nextButton = document.getElementById('next-btn');

nextButton.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % images.length;
  imgElement.src = images[currentIndex];
});