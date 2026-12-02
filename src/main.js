import * as basicLightbox from 'basiclightbox';

const modalBtn = document.querySelector('.modal-btn');

const instance = basicLightbox.create(`
  <div class="modal">
  <button class="modal-close-btn" type="button">
    <svg class="icon icon-close" width="20" height="20">
      <use href="/sprite.svg#icon-close"></use>
    </svg>
  </button>
      <div class="modal-content">
        <ul class="modal-list">
          <li class="modal-item">
          <a href="#" class="modal-link">Black</a>
          </li>
          <li class="modal-item">
          <a href="#" class="modal-link">Green</a>
          </li>
          <li class="modal-item">
          <a href="#" class="modal-link">White</a>
          </li>
          <li class="modal-item">
          <a href="#" class="modal-link">Oolong</a>
          </li>
          <li class="modal-item">
          <a href="#" class="modal-link">Pu-erh</a>
          </li>
        </ul>

        <span class="modal-line"></span>

        <ul class="modal-contact-list">
          <li class="modal-contact-item">
            <a class="modal-contact-link" href="#">Contact Us</a>
          </li>
          <li class="modal-contact-item">
            <a class="modal-contact-link" href="#">Our Blog</a>
          </li>
          <li class="modal-contact-item">
            <a class="modal-contact-link" href="#">Shipping and Delivery</a>
          </li>
        </ul>

        <div class="modal-footer">
          <ul class="modal-footer-list">
            <li class="modal-footer-item">
              <a class="modal-footer-link" href="#">
                <svg class="icon-modal" width="22" height="22">
                  <use href="/sprite.svg#icon-shop"></use>
                </svg>
              </a>
            </li>
            <li class="modal-footer-item">
              <a class="modal-footer-link" href="#">
                <svg class="icon-modal" width="18" height="22">
                  <use href="/sprite.svg#icon-person"></use>
                </svg>
              </a>
            </li>
            <li class="modal-footer-item">
              <a class="modal-footer-link" href="#">
                <svg class="icon-modal" width="22" height="22">
                  <use href="/sprite.svg#icon-search"></use>
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>
  </div>
  `);

const modalCloseBtn = instance.element().querySelector('.modal-close-btn');

if (modalBtn) {
  modalBtn.addEventListener('click', () => {
    instance.show();
  });
}

if (modalCloseBtn) {
  modalCloseBtn.addEventListener('click', () => {
    instance.close();
  });
}
