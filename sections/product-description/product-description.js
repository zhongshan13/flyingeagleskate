defineModule('product-description', () => {
    class ProductDescription extends HTMLElement {
        #header;
        #body;
        #onClick = this.#toggle.bind(this);
        #onKeydown = this.#keydownHandler.bind(this);

        connectedCallback() {
            this.#header = this.querySelector('.product-description-header');
            this.#body = this.querySelector('.product-description-body');
            if (!this.#header || !this.#body)
                return;

            this.#header.addEventListener('click', this.#onClick);
            this.#header.addEventListener('keydown', this.#onKeydown);
            this.#syncInitialState();
        }

        disconnectedCallback() {
            this.#header?.removeEventListener('click', this.#onClick);
            this.#header?.removeEventListener('keydown', this.#onKeydown);
        }

        #syncInitialState() {
            const isOpen = this.classList.contains('is-open');
            this.#header?.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            if (this.#body) {
                this.#body.style.height = isOpen ? 'auto' : '0px';
            }
        }

        #keydownHandler(event) {
            if (event.key !== 'Enter' && event.key !== ' ')
                return;
            event.preventDefault();
            this.#toggle();
        }

        #toggle() {
            if (this.classList.contains('is-open')) {
                this.#close();
                return;
            }
            this.#open();
        }

        #open() {
            if (!this.#body)
                return;
            this.classList.add('is-open');
            this.#header?.setAttribute('aria-expanded', 'true');
            this.#body.style.height = '0px';
            requestAnimationFrame(() => {
                this.#body.style.height = `${this.#body.scrollHeight}px`;
            });
            this.#body.addEventListener('transitionend', this.#handleOpenEnd);
        }

        #close() {
            if (!this.#body)
                return;
            this.#body.style.height = `${this.#body.scrollHeight}px`;
            requestAnimationFrame(() => {
                this.classList.remove('is-open');
                this.#header?.setAttribute('aria-expanded', 'false');
                this.#body.style.height = '0px';
            });
        }

        #handleOpenEnd = (event) => {
            if (event.propertyName !== 'height' || !this.#body || !this.classList.contains('is-open'))
                return;
            this.#body.style.height = 'auto';
            this.#body.removeEventListener('transitionend', this.#handleOpenEnd);
        };
    }

    if (!customElements.get('product-description')) {
        customElements.define('product-description', ProductDescription);
    }
});
