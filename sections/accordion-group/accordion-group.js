defineModule('accordion-group', () => {
  class AccordionGroup extends HTMLElement {
    connectedCallback() {
      this.accordions = Array.from(this.querySelectorAll('.accordion'));
      this.buttons = this.accordions
        .map((accordion) => accordion.querySelector('.accordion-header'))
        .filter(Boolean);

      this.bindEvents();
      this.openAccordion(this.accordions[0]);
    }

    disconnectedCallback() {
      this.unbindEvents?.();
    }

    bindEvents() {
      const onClick = (event) => {
        const accordion = event.currentTarget.closest('.accordion');
        if (!accordion) return;

        if (accordion.classList.contains('is-open')) {
          this.closeAccordion(accordion);
          return;
        }

        this.openAccordion(accordion);
      };

      this.buttons.forEach((button) => {
        button.addEventListener('click', onClick);
      });

      this.unbindEvents = () => {
        this.buttons.forEach((button) => {
          button.removeEventListener('click', onClick);
        });
      };
    }

    openAccordion(targetAccordion) {
      if (!targetAccordion) return;

      this.accordions.forEach((accordion) => {
        const isOpen = accordion === targetAccordion;
        const button = accordion.querySelector('.accordion-header');

        accordion.classList.toggle('is-open', isOpen);
        button?.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    }

    closeAccordion(targetAccordion) {
      if (!targetAccordion) return;

      const button = targetAccordion.querySelector('.accordion-header');
      targetAccordion.classList.remove('is-open');
      button?.setAttribute('aria-expanded', 'false');
    }
  }

  if (!customElements.get('accordion-group')) {
    customElements.define('accordion-group', AccordionGroup);
  }
});
