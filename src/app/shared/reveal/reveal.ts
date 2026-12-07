import { Directive, ElementRef, OnDestroy, afterNextRender, inject, input } from '@angular/core';

@Directive({
  selector: '[reveal]',
  host: { class: 'reveal' },
})
export class Reveal implements OnDestroy {
  revealDelay = input(0);
  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;

  constructor() {
    afterNextRender(() => {
      const node = this.el.nativeElement;
      node.style.setProperty('--reveal-delay', `${this.revealDelay()}ms`);
      if (!('IntersectionObserver' in window)) {
        node.classList.add('is-visible');
        return;
      }
      this.observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            node.classList.add('is-visible');
            this.observer?.disconnect();
          }
        },
        { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
      );
      this.observer.observe(node);
    });
  }

  ngOnDestroy() { this.observer?.disconnect(); }
}