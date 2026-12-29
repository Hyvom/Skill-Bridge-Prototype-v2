import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BusinessData, CompanyProfile } from '../business-data';

@Component({
  selector: 'app-business-profile',
  imports: [FormsModule],
  templateUrl: './business-profile.html',
  host: { class: 'block' },
})
export class BusinessProfile {
  data = inject(BusinessData);
  form: CompanyProfile = { ...this.data.profile() };

  pct(): number {
    const f = this.form;
    const vals = [f.name, f.industry, f.size, f.website, f.email, f.phone, f.address, f.about];
    return Math.round((vals.filter(v => v.trim()).length / vals.length) * 100);
  }
  canSave() { return !!this.form.name.trim() && !!this.form.email.trim(); }
  save() { if (this.canSave()) this.data.saveProfile({ ...this.form }); }
  reset() { this.form = { ...this.data.profile() }; }
}