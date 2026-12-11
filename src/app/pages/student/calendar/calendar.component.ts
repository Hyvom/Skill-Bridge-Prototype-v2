import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface CalendarEvent {
  date: number;
  title: string;
  color: string;
}

interface CalendarDay {
  date: number;
  isCurrentMonth: boolean;
  events: CalendarEvent[];
}

type ViewMode = 'Month' | 'Week' | 'Day';

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './calendar.component.html',
  //styleUrls: ['./calendar.component.css']
})
export class CalendarComponent {
  constructor(private router: Router) {
    this.generateCalendar();
  }

  currentDate = new Date(2026, 10, 1); // November 2026
  viewMode: ViewMode = 'Month';
  modes: ViewMode[] = ['Month', 'Week', 'Day'];   // <- new line
  weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  calendarDays: CalendarDay[] = [];

  events: CalendarEvent[] = [
    { date: 18, title: 'Project Deadline', color: '#374151' },
    { date: 20, title: 'Delivery', color: '#D1D5DB' },
    { date: 27, title: 'Meeting', color: '#D1D5DB' }
  ];

  get monthYear(): string {
    return this.currentDate.toLocaleString('en-US', { month: 'long', year: 'numeric' });
  }

  generateCalendar(): void {
    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startingDayOfWeek = firstDay.getDay();
    const totalDays = lastDay.getDate();

    this.calendarDays = [];

    // Previous month days
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      this.calendarDays.push({
        date: prevMonthLastDay - i,
        isCurrentMonth: false,
        events: []
      });
    }

    // Current month days
    for (let date = 1; date <= totalDays; date++) {
      const dayEvents = this.events.filter(e => e.date === date);
      this.calendarDays.push({
        date,
        isCurrentMonth: true,
        events: dayEvents
      });
    }

    // Next month days to fill the grid
    const remainingDays = 42 - this.calendarDays.length;
    for (let date = 1; date <= remainingDays; date++) {
      this.calendarDays.push({
        date,
        isCurrentMonth: false,
        events: []
      });
    }
  }

  previousMonth(): void {
    this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() - 1, 1);
    this.generateCalendar();
  }

  nextMonth(): void {
    this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 1);
    this.generateCalendar();
  }

  setViewMode(mode: ViewMode): void {
    this.viewMode = mode;
  }

  // Navigation methods
  navigateToHome(): void {
    this.router.navigate(['/student-dashboard']);
  }

  navigateToProjects(): void {
    this.router.navigate(['/my-projects']);
  }

  navigateToRequests(): void {
    console.log('Navigate to requests');
  }

  navigateToMessages(): void {
    console.log('Navigate to messages');
  }

  navigateToCalendar(): void {
    this.router.navigate(['/calendar']);
  }

  navigateToOrders(): void {
    this.router.navigate(['/my-orders']);
  }

  navigateToEarnings(): void {
    this.router.navigate(['/earnings']);
  }

  navigateToSettings(): void {
    this.router.navigate(['/settings']);
  }

  logout(): void {
    console.log('Logout');
    this.router.navigate(['/login']);
  }
}
