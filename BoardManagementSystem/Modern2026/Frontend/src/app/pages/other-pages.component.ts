import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-board-members',
  standalone: true,
  imports: [CommonModule],
  template: `<h2>Board Members</h2><div class="members-grid">@for (member of members(); track member.Id) {<div class="member-card"><h3>{{ member.Name }}</h3><p class="position">{{ member.Position }}</p><p>{{ member.Email }} | {{ member.Phone }}</p></div>} @empty {<p>Loading...</p>}</div>`,
  styles: [`h2{color:#2c3e50;border-bottom:2px solid #3498db;padding-bottom:15px;margin-bottom:25px}.members-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px}.member-card{background:#f9f9f9;padding:20px;border-left:4px solid #3498db}.member-card h3{color:#2c3e50;margin-bottom:10px}.position{font-weight:bold;color:#3498db;margin-bottom:10px}`]
})
export class BoardMembersComponent implements OnInit {
  private http = inject(HttpClient);
  members = signal<any[]>([]);
  ngOnInit() { this.http.get<any[]>('http://localhost:5000/api/aboutus/board-members').subscribe(data => this.members.set(data)); }
}

@Component({ selector: 'app-planning', standalone: true, template: `<h2>Strategic Planning</h2><p>Planning content coming soon...</p>`, styles: [`h2{color:#2c3e50;border-bottom:2px solid #3498db;padding-bottom:15px;margin-bottom:25px}`] })
export class PlanningComponent {}

@Component({ selector: 'app-evaluation', standalone: true, template: `<h2>Evaluation</h2><p>Evaluation content coming soon...</p>`, styles: [`h2{color:#2c3e50;border-bottom:2px solid #3498db;padding-bottom:15px;margin-bottom:25px}`] })
export class EvaluationComponent {}

@Component({ selector: 'app-communications', standalone: true, template: `<h2>Communications</h2><p>Communications content coming soon...</p>`, styles: [`h2{color:#2c3e50;border-bottom:2px solid #3498db;padding-bottom:15px;margin-bottom:25px}`] })
export class CommunicationsComponent {}

@Component({ selector: 'app-documents', standalone: true, template: `<h2>Documents</h2><p>Documents content coming soon...</p>`, styles: [`h2{color:#2c3e50;border-bottom:2px solid #3498db;padding-bottom:15px;margin-bottom:25px}`] })
export class DocumentsComponent {}
