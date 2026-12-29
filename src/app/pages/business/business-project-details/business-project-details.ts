import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { BusinessData } from '../business-data';

@Component({
  selector: 'app-business-project-details',
  imports: [RouterLink, FormsModule],
  templateUrl: './business-project-details.html',
  host: { class: 'block', '(document:keydown.escape)': 'modalOpen.set(false)' },
})
export class BusinessProjectDetails {
  data = inject(BusinessData);
  private route = inject(ActivatedRoute);

  id = toSignal(this.route.paramMap.pipe(map(p => Number(p.get('id')))), { initialValue: 0 });
  project = computed(() => this.data.projectById(this.id()));
  student = computed(() => { const p = this.project(); return p ? this.data.studentById(p.studentId) : undefined; });
  existing = computed(() => { const p = this.project(); return p ? this.data.requestFor(p.id) : undefined; });

  shot = signal(0);
  modalOpen = signal(false);
  today = new Date().toISOString().slice(0, 10);
  form = { message: '', budget: 0, deadline: '' };

  go(i: number) { this.shot.set(i); }
  next() { const n = this.project()?.screenshots.length ?? 1; this.shot.update(i => (i + 1) % n); }
  prev() { const n = this.project()?.screenshots.length ?? 1; this.shot.update(i => (i - 1 + n) % n); }

  openRequest() {
    const p = this.project();
    if (!p) return;
    this.form = { message: '', budget: p.price, deadline: '' };
    this.modalOpen.set(true);
  }
  valid() { return this.form.message.trim().length >= 10 && this.form.budget > 0 && !!this.form.deadline; }
  submit() {
    const p = this.project();
    if (!p || !this.valid()) return;
    this.data.sendRequest(p.id, this.form.message.trim(), this.form.budget, this.form.deadline);
    this.modalOpen.set(false);
  }
  hide(e: Event) { (e.target as HTMLImageElement).style.display = 'none'; }
}