document.addEventListener('DOMContentLoaded', function () {
  var hamburger = document.getElementById('hamburger');
  var mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      mobileMenu.classList.toggle('open');
    });
  }

  // ---- Lightbox (click any .site-photo image to view full size) ----
  var overlay = document.createElement('div');
  overlay.id = 'lightboxOverlay';
  overlay.innerHTML = '<span id="lightboxClose">&times;</span><img id="lightboxImg" src="">';
  document.body.appendChild(overlay);

  var lightboxImg = document.getElementById('lightboxImg');

  document.querySelectorAll('.site-photo').forEach(function (img) {
    img.addEventListener('click', function () {
      lightboxImg.src = img.src;
      overlay.classList.add('open');
    });
  });

  overlay.addEventListener('click', function () {
    overlay.classList.remove('open');
  });
});
