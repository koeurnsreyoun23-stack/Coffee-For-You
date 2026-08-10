 const slider = document.getElementById("slider");
        const totalSlides = slider.children.length;

        let index = 0;

        function updateSlider() {
            slider.style.transform = `translateX(-${index * 100}%)`;
        }

        function nextSlide() {
            index = (index + 1) % totalSlides;
            updateSlider();
        }

        function prevSlide() {
            index = (index - 1 + totalSlides) % totalSlides;
            updateSlider();
        }

        // Auto Slide
        setInterval(nextSlide, 4000);