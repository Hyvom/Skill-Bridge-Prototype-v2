import { Routes } from '@angular/router';
import { Register } from '../Authentification/register/register';
import { RegisterStudent } from '../Authentification/register/student/register-student';
import { RegisterBusiness } from '../Authentification/register/business/register-business';
import { Login } from './pages/login/login';
import { PublicLayout } from './shared/public-layout/public-layout';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Projects } from './pages/projects/projects';
import { Contact } from './pages/contact/contact';

import { Premium } from './pages/premium/premium';
import { AdminOverview } from './pages/admin/admin-overview/admin-overview';
import { AdminUsers } from './pages/admin/admin-users/admin-users';
import { AdminProjects } from './pages/admin/admin-projects/admin-projects';
import { AdminTransactions } from './pages/admin/admin-transactions/admin-transactions';
import { AdminReports } from './pages/admin/admin-reports/admin-reports';
import { AdminSettings } from './pages/admin/admin-settings/admin-settings';
import { StudentDashboardComponent } from './pages/student/student-dashboard/student-dashboard.component';
import { MyProjectsComponent } from './pages/student/my-projects/my-projects.component';
import { AddProjectComponent } from './pages/student/add-project/add-project.component';
import { ProjectDetailsComponent } from './pages/student/project-details/project-details.component';
import { MyOrdersComponent } from './pages/student/my-orders/my-orders.component';
import { OrderDetailsComponent } from './pages/student/order-details/order-details.component';
import { MessagesComponent } from './pages/student/messages/messages.component';
import { CalendarComponent } from './pages/student/calendar/calendar.component';
import { EarningsComponent } from './pages/student/earnings/earnings.component';
import { SettingsComponent } from './pages/student/settings/settings.component';
import { AdminLayout } from './pages/admin/admin-layout/admin-layout';

import { BusinessLayout } from './pages/business/business-layout/business-layout';
import { BusinessOverview } from './pages/business/business-overview/business-overview';
import { BusinessProjects } from './pages/business/business-projects/business-projects';
import { BusinessProjectDetails } from './pages/business/business-project-details/business-project-details';
import { BusinessStudents } from './pages/business/business-students/business-students';
import { BusinessStudentProfile } from './pages/business/business-student-profile/business-student-profile';
import { BusinessRequests } from './pages/business/business-requests/business-requests';
import { BusinessProfile } from './pages/business/business-profile/business-profile';


export const routes: Routes = [
  {
    path: '',
    component: PublicLayout,
    children: [
      { path: '', component: Home },
      { path: 'home', component: Home },
      { path: 'about', component: About },
      { path: 'projects', component: Projects },
      { path: 'contact', component: Contact },
      { path: 'premium', component: Premium },
    ],
  },

  // Authentication pages
  { path: 'register', component: Register },
  { path: 'register/student', component: RegisterStudent },
  { path: 'register/business', component: RegisterBusiness },
  { path: 'login', component: Login },

  // Student Pages
  { path: 'student-dashboard', component: StudentDashboardComponent },
  { path: 'my-projects', component: MyProjectsComponent },
  { path: 'add-project', component: AddProjectComponent },
  { path: 'project-details', component: ProjectDetailsComponent },
  { path: 'project-details/:id', component: ProjectDetailsComponent },
  { path: 'my-orders', component: MyOrdersComponent },
  { path: 'order-details/:id', component: OrderDetailsComponent },
  { path: 'messages', component: MessagesComponent },
  { path: 'calendar', component: CalendarComponent },
  { path: 'earnings', component: EarningsComponent },
  { path: 'settings', component: SettingsComponent },

  // Admin dashboard
  {
    path: 'admin',
    component: AdminLayout,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', component: AdminOverview },
      { path: 'users', component: AdminUsers },
      { path: 'projects', component: AdminProjects },
      { path: 'transactions', component: AdminTransactions },
      { path: 'reports', component: AdminReports },
      { path: 'settings', component: AdminSettings },
    ],
  },
    // Business dashboard
  {
    path: 'business',
    component: BusinessLayout,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', component: BusinessOverview },
      { path: 'projects', component: BusinessProjects },
      { path: 'projects/:id', component: BusinessProjectDetails },
      { path: 'students', component: BusinessStudents },
      { path: 'students/:id', component: BusinessStudentProfile },
      { path: 'requests', component: BusinessRequests },
      { path: 'profile', component: BusinessProfile },
    ],
  },

  // Default redirect
  { path: '**', redirectTo: '' },
];