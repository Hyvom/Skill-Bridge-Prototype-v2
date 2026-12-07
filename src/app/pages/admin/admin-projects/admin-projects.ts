import { Component, computed, inject, signal } from '@angular/core';
import { AdminData, AdminProject } from '../admin-data';

type ProjectFilter = 'All' | 'Published' | 'Under review' | 'Hidden';

@Component({
  selector: 'app-admin-projects',
  imports: [],
  templateUrl: './admin-projects.html',
  host: {
    class: 'block',
    '(document:keydown.escape)': 'preview.set(null)',
  },
})
export class AdminProjects {
  data = inject(AdminData);
  tabs: ProjectFilter[] = ['All', 'Published', 'Under review', 'Hidden'];
  filter = signal<ProjectFilter>('All');

  /** project opened in the large preview */
  preview = signal<AdminProject | null>(null);

  filtered = computed(() => this.data.projects().filter(p => this.filter() === 'All' || p.status === this.filter()));
  count(t: ProjectFilter) { return t === 'All' ? this.data.projects().length : this.data.projects().filter(p => p.status === t).length; }

  image(p: AdminProject) { return `/images/admin_project_${p.id}.jpg`; }
  onImgError(e: Event) { (e.target as HTMLImageElement).style.display = 'none'; }
}