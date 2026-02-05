import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="top-bar">
      <div class="container">
        <span>Board of Education</span>
        <div class="top-links">
          <a href="#">Help</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </div>

    <header class="header">
      <div class="container">
        <h1>BoardDocs<sup>&reg;</sup></h1>
        <div class="search-box">
          <input type="text" placeholder="Search..." />
          <button>Go</button>
        </div>
      </div>
    </header>

    <nav class="main-nav">
      <div class="container">
        <div class="nav-item dropdown">
          <a href="#">About Us &#9662;</a>
          <div class="dropdown-menu">
            <a routerLink="/board-members">Board Members</a>
          </div>
        </div>
        <a routerLink="/meetings" routerLinkActive="active">Meetings</a>
        <a routerLink="/policies" routerLinkActive="active">Policies</a>
        <a routerLink="/planning" routerLinkActive="active">Planning</a>
        <a routerLink="/evaluation" routerLinkActive="active">Evaluation</a>
        <a routerLink="/communications" routerLinkActive="active">Communications</a>
        <a routerLink="/documents" routerLinkActive="active">Documents</a>
      </div>
    </nav>

    <div class="breadcrumb">
      <div class="container">
        Home &gt; Meetings
      </div>
    </div>

    <main class="content">
      <div class="container">
        <aside class="sidebar">
          <div class="filter-box">
            <h3>Filter By</h3>
            <div class="filter-group">
              <label>Meeting Type</label>
              <select>
                <option>All Meetings</option>
                <option>Regular</option>
                <option>Special</option>
              </select>
            </div>
            <div class="filter-group">
              <label>Year</label>
              <select>
                <option>2026</option>
                <option>2025</option>
                <option>2024</option>
              </select>
            </div>
            <button class="apply-btn">Apply Filters</button>
          </div>

          <div class="quick-links">
            <h3>Quick Links</h3>
            <a href="#">Board Calendar</a>
            <a href="#">Meeting Archives</a>
            <a href="#">Subscribe to Updates</a>
          </div>
        </aside>

        <section class="main-content">
          <router-outlet></router-outlet>
        </section>
      </div>
    </main>

    <footer class="footer">
      <div class="container">
        <p>&copy; 2026 Board of Education. Powered by BoardDocs&reg;</p>
      </div>
    </footer>
  `,
  styles: [`
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: Arial, Helvetica, sans-serif; color: #333; background: #f5f5f5; }
    .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
    
    .top-bar { background: #2c3e50; color: white; padding: 8px 0; font-size: 12px; }
    .top-bar .container { display: flex; justify-content: space-between; }
    .top-links { display: flex; gap: 15px; }
    .top-links a { color: white; text-decoration: none; }
    
    .header { background: #34495e; color: white; padding: 20px 0; }
    .header .container { display: flex; justify-content: space-between; align-items: center; }
    .header h1 { font-size: 32px; font-weight: normal; }
    .search-box { display: flex; }
    .search-box input { padding: 8px 12px; border: none; width: 250px; }
    .search-box button { padding: 8px 20px; background: #3498db; color: white; border: none; cursor: pointer; }
    
    .main-nav { background: #3498db; }
    .main-nav .container { display: flex; }
    .main-nav a { padding: 15px 20px; color: white; text-decoration: none; border-bottom: 3px solid transparent; display: block; }
    .main-nav a:hover, .main-nav a.active { background: #2980b9; border-bottom-color: white; }
    
    .nav-item.dropdown { position: relative; }
    .dropdown-menu { display: none; position: absolute; top: 100%; left: 0; background: white; min-width: 200px; box-shadow: 0 4px 8px rgba(0,0,0,0.2); z-index: 1000; }
    .dropdown-menu a { color: #333; padding: 12px 20px; border-bottom: 1px solid #eee; }
    .dropdown-menu a:hover { background: #f8f9fa; color: #3498db; }
    .nav-item.dropdown:hover .dropdown-menu { display: block; }
    
    .breadcrumb { background: white; padding: 10px 0; font-size: 13px; color: #666; border-bottom: 1px solid #ddd; }
    
    .content { padding: 30px 0; }
    .content .container { display: flex; gap: 30px; }
    
    .sidebar { width: 250px; }
    .filter-box, .quick-links { background: white; padding: 20px; margin-bottom: 20px; border: 1px solid #ddd; }
    .filter-box h3, .quick-links h3 { font-size: 16px; margin-bottom: 15px; color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 8px; }
    .filter-group { margin-bottom: 15px; }
    .filter-group label { display: block; margin-bottom: 5px; font-size: 13px; font-weight: bold; }
    .filter-group select { width: 100%; padding: 8px; border: 1px solid #ddd; }
    .apply-btn { width: 100%; padding: 10px; background: #3498db; color: white; border: none; cursor: pointer; }
    .quick-links a { display: block; padding: 8px 0; color: #3498db; text-decoration: none; font-size: 14px; }
    .quick-links a:hover { text-decoration: underline; }
    
    .main-content { flex: 1; background: white; padding: 30px; border: 1px solid #ddd; }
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
    
    .footer { background: #2c3e50; color: white; padding: 20px 0; text-align: center; margin-top: 40px; }
  `]
})
export class AppComponent {}
