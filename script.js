const transitionButton = document.getElementById('next-page-button');
const transitionLayer = document.querySelector('.transition-layer');

transitionButton.addEventListener('click', () => {
    document.body.classList.add('start-transition');
    transitionLayer.addEventListener('transitionend', () => {
    window.location.href = 'dua.html';
      });
    });

const triggerElement = document.getElementById('redirect-trigger');

    // 2. Tambahkan "pendengar" yang akan menunggu event 'animationend'
    triggerElement.addEventListener('animationend', () => {
      // 3. Setelah animasi pada elemen pemicu selesai, pindah ke halaman tiga.html
      console.log("Animasi selesai, pindah halaman...");
      window.location.href = 'tiga.html';
    });