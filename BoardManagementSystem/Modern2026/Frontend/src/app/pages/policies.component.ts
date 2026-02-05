import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-policies',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Board Policies</h2>
    <div class="policies-grid">
      @for (policy of policies(); track policy.Id) {
      <div class="policy-card">
        <span class="policy-number">{{ policy.PolicyNumber }}</span>
        <h3>{{ policy.Title }}</h3>
        <p>Category: {{ policy.Category }}</p>
        <p>Effective: {{ policy.EffectiveDate | date }}</p>
        <button class="view-btn">View Policy</button>
      </div>
      } @empty {
      <p>Loading policies...</p>
      }
    </div>
  `,
  styles: [`
    h2 { color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 15px; margin-bottom: 25px; }
    .policies-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; }
    .policy-card { background: #f9f9f9; padding: 20px; border-left: 4px solid #3498db; }
    .policy-number { display: inline-block; background: #3498db; color: white; padding: 5px 12px; border-radius: 3px; font-size: 12px; margin-bottom: 10px; }
    .policy-card h3 { color: #2c3e50; margin: 10px 0; }
    .policy-card p { color: #7f8c8d; font-size: 14px; margin: 5px 0; }
    .view-btn { margin-top: 15px; padding: 8px 20px; background: #3498db; color: white; border: none; border-radius: 3px; cursor: pointer; }
    .view-btn:hover { background: #2980b9; }
  `]
})
export class PoliciesComponent implements OnInit {
  private http = inject(HttpClient);
  policies = signal<any[]>([]);
  
  ngOnInit() {
    this.http.get<any[]>('http://localhost:5000/api/policies')
      .subscribe(data => this.policies.set(data));
  }
}
