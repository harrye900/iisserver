import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

interface Meeting {
  id: number;
  title: string;
  meetingDate: string;
  location: string;
  status: string;
}

@Component({
  selector: 'app-meetings',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-header">
      <h2>Board Meetings</h2>
      <div class="view-options">
        <button class="active">List View</button>
        <button>Calendar View</button>
      </div>
    </div>

    <div class="meeting-table">
      <div class="table-header">
        <div class="col-date">Date</div>
        <div class="col-title">Meeting</div>
        <div class="col-status">Status</div>
        <div class="col-docs">Documents</div>
      </div>

      @for (meeting of meetings(); track meeting.id) {
      <div class="table-row">
        <div class="col-date">
          <div class="date-box">
            <div class="month">{{ meeting.meetingDate | date:'MMM' | uppercase }}</div>
            <div class="day">{{ meeting.meetingDate | date:'dd' }}</div>
            <div class="year">{{ meeting.meetingDate | date:'yyyy' }}</div>
          </div>
        </div>
        <div class="col-title">
          <h4>{{ meeting.title }}</h4>
          <p>{{ meeting.location }}</p>
        </div>
        <div class="col-status">
          <span class="badge" [class.upcoming]="meeting.status === 'Scheduled'" [class.completed]="meeting.status === 'Completed'">{{ meeting.status }}</span>
        </div>
        <div class="col-docs">
          <a href="#" class="doc-link">Agenda</a>
          <a href="#" class="doc-link">Minutes</a>
          <button class="print-btn" onclick="window.print()">🖨️ Print</button>
        </div>
      </div>
      } @empty {
      <div class="table-row">
        <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: #999;">Loading meetings...</div>
      </div>
      }
    </div>
  `,
  styles: [`
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px; border-bottom: 2px solid #3498db; padding-bottom: 15px; }
    .page-header h2 { font-size: 24px; color: #2c3e50; }
    .view-options button { padding: 8px 15px; border: 1px solid #ddd; background: white; cursor: pointer; margin-left: 5px; }
    .view-options button.active { background: #3498db; color: white; border-color: #3498db; }
    .meeting-table { }
    .table-header { display: grid; grid-template-columns: 120px 1fr 120px 200px; gap: 15px; padding: 12px 15px; background: #ecf0f1; font-weight: bold; font-size: 13px; border-bottom: 2px solid #bdc3c7; }
    .table-row { display: grid; grid-template-columns: 120px 1fr 120px 200px; gap: 15px; padding: 20px 15px; border-bottom: 1px solid #ecf0f1; align-items: center; }
    .table-row:hover { background: #f8f9fa; }
    .date-box { text-align: center; background: #3498db; color: white; padding: 10px; border-radius: 4px; }
    .date-box .month { font-size: 11px; font-weight: bold; }
    .date-box .day { font-size: 24px; font-weight: bold; }
    .date-box .year { font-size: 11px; }
    .col-title h4 { font-size: 16px; color: #2c3e50; margin-bottom: 5px; }
    .col-title p { font-size: 13px; color: #7f8c8d; }
    .badge { padding: 5px 12px; border-radius: 3px; font-size: 12px; font-weight: bold; }
    .badge.upcoming { background: #f39c12; color: white; }
    .badge.completed { background: #27ae60; color: white; }
    .doc-link { display: inline-block; padding: 5px 12px; margin-right: 8px; background: #ecf0f1; color: #2c3e50; text-decoration: none; font-size: 13px; border-radius: 3px; }
    .doc-link:hover { background: #3498db; color: white; }
    .print-btn { padding: 5px 12px; background: #27ae60; color: white; border: none; border-radius: 3px; font-size: 13px; cursor: pointer; }
    .print-btn:hover { background: #229954; }
  `]
})
export class MeetingsComponent implements OnInit {
  private http = inject(HttpClient);
  meetings = signal<Meeting[]>([]);
  
  ngOnInit() {
    this.http.get<Meeting[]>('http://localhost:5000/api/meetings')
      .subscribe({
        next: (data) => this.meetings.set(data),
        error: (err) => console.error('Error:', err)
      });
  }
}
