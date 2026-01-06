export class CollapsibleWidget {
  constructor(element, options = {}) {
    this.element = element;
    this.options = {
      duration: 300,
      easing: 'ease-in-out',
      initiallyExpanded: false,
      ...options
    };
    
    this.header = element.querySelector('.collapsible-header');
    this.content = element.querySelector('.collapsible-content');
    this.isExpanded = this.options.initiallyExpanded;
    
    this.init();
  }

  init() {
    if (!this.header || !this.content) {
      console.error('CollapsibleWidget: Required elements not found');
      return;
    }

    // Set initial state
    this.content.style.maxHeight = this.isExpanded ? this.content.scrollHeight + 'px' : '0';
    this.content.style.overflow = 'hidden';
    this.content.style.transition = `max-height ${this.options.duration}ms ${this.options.easing}`;
    
    // Add arrow indicator
    this.createArrow();
    
    // Set initial arrow state
    this.updateArrow();
    
    // Bind click event
    this.header.addEventListener('click', () => this.toggle());
    
    // Add hover effect
    this.header.style.cursor = 'pointer';
  }

  createArrow() {
    if (!this.header.querySelector('.collapsible-arrow')) {
      const arrow = document.createElement('span');
      arrow.className = 'collapsible-arrow';
      arrow.innerHTML = '▼';
      this.header.appendChild(arrow);
    }
    this.arrow = this.header.querySelector('.collapsible-arrow');
  }

  updateArrow() {
    if (this.arrow) {
      this.arrow.style.transform = this.isExpanded ? 'rotate(180deg)' : 'rotate(0deg)';
      this.arrow.style.transition = `transform ${this.options.duration}ms ${this.options.easing}`;
    }
  }

  expand() {
    if (this.isExpanded) return;
    
    this.isExpanded = true;
    this.content.style.maxHeight = this.content.scrollHeight + 'px';
    this.updateArrow();
    
    // Emit custom event
    this.element.dispatchEvent(new CustomEvent('collapsible:expanded', {
      detail: { widget: this }
    }));
  }

  collapse() {
    if (!this.isExpanded) return;
    
    this.isExpanded = false;
    this.content.style.maxHeight = '0';
    this.updateArrow();
    
    // Emit custom event
    this.element.dispatchEvent(new CustomEvent('collapsible:collapsed', {
      detail: { widget: this }
    }));
  }

  toggle() {
    if (this.isExpanded) {
      this.collapse();
    } else {
      this.expand();
    }
  }

  destroy() {
    this.header.removeEventListener('click', () => this.toggle());
    this.content.style.transition = '';
    this.content.style.maxHeight = '';
    this.content.style.overflow = '';
    
    if (this.arrow) {
      this.arrow.remove();
    }
  }

  // Static method to initialize all collapsible widgets
  static initAll(selector = '.collapsible', options = {}) {
    const elements = document.querySelectorAll(selector);
    const widgets = [];
    
    elements.forEach(element => {
      widgets.push(new CollapsibleWidget(element, options));
    });
    
    return widgets;
  }
}
