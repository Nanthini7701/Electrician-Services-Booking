 // Auto-scrolling effect
    const scrollContainer = document.getElementById('scrolling-cards');
    let scrollStep = 1;

    function autoScroll() {
      scrollContainer.scrollLeft += scrollStep;
      if (scrollContainer.scrollLeft + scrollContainer.clientWidth >= scrollContainer.scrollWidth) {
        scrollStep = -1;
      } else if (scrollContainer.scrollLeft <= 0) {
        scrollStep = 1;
      }
    }
    setInterval(autoScroll, 30);