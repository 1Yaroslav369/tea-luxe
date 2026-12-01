import * as basicLightbox from 'basiclightbox';

const modalBtn = document.querySelector('.modal-btn');

const instance = basicLightbox.create(`
  <div class="modal">
  <button class="modal-close-btn" type="button">X</button>
      <div class="modal-content">
        <ul class="modal-list">
          <li class="modal-item">Black</li>
          <li class="modal-item">Green</li>
          <li class="modal-item">White</li>
          <li class="modal-item">Oolong</li>
          <li class="modal-item">Pu-erh</li>
        </ul>
      </div>
  </div>
  `);

  const modalCloseBtn = instance.element().querySelector('.modal-close-btn');


modalBtn.addEventListener('click', () => {
  instance.show();
});

modalCloseBtn.addEventListener('click', () => {
  instance.close();
});
