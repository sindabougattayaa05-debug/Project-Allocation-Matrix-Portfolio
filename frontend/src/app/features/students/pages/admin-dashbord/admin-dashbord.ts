
import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  templateUrl: './admin-dashbord.html',
  styleUrl: './admin-dashbord.css'
})
export class AdminDashboard {

  today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  totalUsers = 120;
  totalJobs = 45;
  totalBids = 86;
  activeJobs = 18;

  recentUsers = [
    {
      id: 1,
      firstname: 'Amira',
      lastname: 'Ben Ali',
      username: 'amira',
      role: 'freelancer'
    },
    {
      id: 2,
      firstname: 'Ahmed',
      lastname: 'Trabelsi',
      username: 'ahmed',
      role: 'client'
    },
    {
      id: 3,
      firstname: 'Sarra',
      lastname: 'Mansour',
      username: 'sarra',
      role: 'freelancer'
    }
  ];

  recentJobs = [
    {
      id: 1,
      title: 'Website Design',
      category: 'Design',
      budget: 150
    },
    {
      id: 2,
      title: 'Angular Development',
      category: 'Development',
      budget: 300
    },
    {
      id: 3,
      title: 'Social Media Content',
      category: 'Marketing',
      budget: 80
    }
  ];

}
