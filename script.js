document.addEventListener("mousemove",parallax);
function parallax(e){
    this.querySelectorAll('.layer').forEach(layer => {
        const speed=layer.getAttribute('data-speed')

        const x = (window.innerWidth-e.pageX*speed)/100
        const y = (window.innerHeight-e.pageY*speed)/100
        layer.style.transform=`translateX({x}px) translateY{y}px`
    });
}
const scaleBox = document.getElementById('scaleBox');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    
  
    const scale = Math.min(3, 1 + scrollTop / 4500);

    scaleBox.style.transform = `scale(${scale})`;
  });


   window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const movingDiv = document.getElementById('movingDiv');


  movingDiv.style.transform = `translateY(${scrollY * -0.5}px)`;
});
 const boxes = document.querySelectorAll('.box4');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, { threshold: 0.2 });

    boxes.forEach(box => observer.observe(box));