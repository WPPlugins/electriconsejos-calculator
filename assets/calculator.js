/**
 * <electriconsejos-calculator>: the Electriconsejos electric car vs gasoline savings
 * calculator, for any website. https://electriconsejos.com
 *
 *   <electriconsejos-calculator lang="es-es" model="byd-dolphin" color="0a7d5a">
 *     <a href="https://electriconsejos.com/es-es/herramientas/calculadora-coche-electrico-vs-gasolina/">Calculadora de Electriconsejos</a>
 *   </electriconsejos-calculator>
 *
 * Attributes, all optional:
 *   lang    Edition: es-es, es-mx, es-uy, pt-pt or pt-br. Defaults to the language of the page.
 *   model   Car it opens with: the last part of its URL on electriconsejos.com (byd-dolphin).
 *   color   Accent color, six-digit hex (0a7d5a).
 *
 * Renders the calculator in an iframe, so your CSS and its CSS never clash, and adjusts the
 * height to the content. Anything inside the tag is shown below it. No dependencies.
 *
 * Works as a classic <script> and as a module (`import 'electriconsejos-calculator'`).
 * MIT license.
 */
(() => {
  const TAG = 'electriconsejos-calculator';
  // On the server (SSR) there are no elements to register: importing the module must not fail.
  if (typeof customElements === 'undefined' || customElements.get(TAG)) return;

  const ORIGIN = 'https://electriconsejos.com';
  const EDITIONS = ['es-es', 'es-mx', 'es-uy', 'pt-pt', 'pt-br'];

  /** Edition for a language code: the exact one, the first for its language, or Spain's. */
  const editionFor = (lang) => {
    const code = (lang || '').toLowerCase();
    return EDITIONS.find((edition) => edition === code) ?? EDITIONS.find((edition) => edition.startsWith(`${code.slice(0, 2)}-`)) ?? EDITIONS[0];
  };

  class Calculator extends HTMLElement {
    static observedAttributes = ['lang', 'model', 'color'];

    #iframe;

    #onMessage = (event) => {
      const height = event.data?.electriconsejosHeight;
      if (event.source === this.#iframe?.contentWindow && event.origin === this.#origin && height > 0) {
        this.#iframe.style.height = `${Math.ceil(height)}px`;
      }
    };

    /** `data-origin` is only for testing against a local server. */
    get #origin() {
      return this.dataset.origin || ORIGIN;
    }

    get #src() {
      // The fragment uses `modelo`, like the links on the site's car pages.
      const params = new URLSearchParams();
      const model = this.getAttribute('model') ?? '';
      if (/^[a-z0-9-]+$/.test(model)) params.set('modelo', model);
      const color = (this.getAttribute('color') ?? '').replace(/^#/, '');
      if (/^[0-9a-f]{6}$/i.test(color)) params.set('color', color.toLowerCase());
      const hash = params.toString();
      const edition = editionFor(this.getAttribute('lang') || this.closest('[lang]')?.lang);
      return `${this.#origin}/${edition}/embed/calculator/${hash ? `#${hash}` : ''}`;
    }

    connectedCallback() {
      if (!this.shadowRoot) {
        const style = document.createElement('style');
        style.textContent = ':host{display:block}iframe{display:block;width:100%;border:0}';
        this.attachShadow({ mode: 'open' }).append(style, document.createElement('slot'));
      }
      addEventListener('message', this.#onMessage);
      this.#render();
    }

    disconnectedCallback() {
      removeEventListener('message', this.#onMessage);
    }

    attributeChangedCallback() {
      if (this.#iframe) this.#render();
    }

    /** The embedded page reads its options on load: when they change, it needs a new iframe. */
    #render() {
      const src = this.#src;
      if (this.#iframe?.src === src) return;
      const iframe = document.createElement('iframe');
      iframe.src = src;
      iframe.title = this.textContent.trim() || 'Calculadora de coche eléctrico';
      iframe.loading = 'lazy';
      iframe.setAttribute('part', 'frame');
      // Starting height close to the real one (a single column on mobile), so the host page
      // barely shifts when the exact measurement arrives.
      iframe.style.height = this.#iframe?.style.height || (this.offsetWidth < 640 ? '1600px' : '1000px');
      if (this.#iframe) this.#iframe.replaceWith(iframe);
      else this.shadowRoot.querySelector('slot').before(iframe);
      this.#iframe = iframe;
    }
  }

  customElements.define(TAG, Calculator);
})();
