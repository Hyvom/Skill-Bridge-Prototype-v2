import { Component, computed, inject, signal } from '@angular/core';
import { BusinessData } from '../business-data';
import { BusinessProjectCard } from '../business-project-card/business-project-card';

type Sort = 'newest' | 'price-asc' | 'price-desc' | 'popular' | 'rating';

@Component({
  selector: 'app-business-projects',
  imports: [BusinessProjectCard],
  templateUrl: './business-projects.html',
  host: { class: 'block' },
})
export class BusinessProjects {
  data = inject(BusinessData);

  query = signal('');
  category = signal('All');
  sort = signal<Sort>('newest');
  onlySaved = signal(false);

  sorts: { value: Sort; label: string }[] = [
    { value: 'newest', label: 'Newest first' },
    { value: 'popular', label: 'Most viewed' },
    { value: 'rating', label: 'Best rated' },
    { value: 'price-asc', label: 'Price: low to high' },
    { value: 'price-desc', label: 'Price: high to low' },
  ];
  categories = computed(() => ['All', ...this.data.categories]);

  filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    const list = this.data.projects().filter(p => {
      const student = this.data.studentById(p.studentId)?.name ?? '';
      const haystack = `${p.title} ${student} ${p.category} ${p.tech.join(' ')}`.toLowerCase();
      return (
        haystack.includes(q) &&
        (this.category() === 'All' || p.category === this.category()) &&
        (!this.onlySaved() || this.data.isSaved(p.id))
      );
    });
    const by: Record<Sort, (a: typeof list[0], b: typeof list[0]) => number> = {
      newest: (a, b) => b.published.localeCompare(a.published),
      popular: (a, b) => b.views - a.views,
      rating: (a, b) => b.rating - a.rating,
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
    };
    return [...list].sort(by[this.sort()]);
  });

  onSearch(e: Event) { this.query.set((e.target as HTMLInputElement).value); }
  onSort(e: Event) { this.sort.set((e.target as HTMLSelectElement).value as Sort); }
  clear() { this.query.set(''); this.category.set('All'); this.onlySaved.set(false); }
}