import { Component, EventEmitter, Input, Output, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import { MatSidenav } from '@angular/material/sidenav';

interface MenuItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-toolbar',
  templateUrl: './tool-bar.component.html',
  styleUrls: ['./tool-bar.component.css'],
})
export class ToolbarComponent implements OnInit {
  @Input() showMenuButton: boolean = true;
  @Output() menuButtonClick: EventEmitter<void> = new EventEmitter<void>();
  @Output() logoutButtonClick: EventEmitter<void> = new EventEmitter<void>();

  @ViewChild('sidenav') sidenav!: MatSidenav;  // "!" asserts that sidenav will be defined after view initialization
  menuItems: MenuItem[] = [];
  menuItemsVisible: boolean = false;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.setMenuItems();
  }

  setMenuItems(): void {
    const userType = localStorage.getItem('userType');
    if (userType === 'employee') {
      this.menuItems = [
        { label: 'Extras', icon: 'add_circle', route: '/extras/list' },
        { label: 'Hotels', icon: 'hotel', route: '/hotels/list' },
        { label: 'Clients', icon: 'person', route: '/clients/list'},
        { label: 'Packages', icon: 'card_giftcard', route: '/packages/list' },
        { label: 'Bedrooms', icon: 'local_hotel', route: '/bedrooms/list' },
        { label: 'Employees', icon: 'supervisor_account', route: '/employees/list'},
        { label: 'DashBoard', icon: 'dashboard', route:'/home'},
        { label: 'Reservations', icon: 'event', route: '/reservations/list' },
        { label: 'Room Features', icon: 'meeting_room', route: '/features/list' },
      ];
    } else if (userType === 'client') {
      this.menuItems = [
        { label: 'Home', icon:'home', route: '/home' },
        { label: 'Histórico', icon: 'history', route: '/client/history' },
        { label: 'Reservas', icon: 'event', route: '/client/reservations' },
      ];
    }
  }

  toggleMenu(): void {
    this.menuItemsVisible = !this.menuItemsVisible;
  }
  

  logout(): void {
    const userType=localStorage.getItem('userType');
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userId');
    localStorage.removeItem('userType');
    if(userType==='client'){
      this.router.navigate(['/login/client']);
    }else{
    this.router.navigate(['/login/employee']);
  }
}

  isLoggedIn(): boolean {
    return this.authService.loggedIn();
  }
  navigateToProfile() {
    const id=localStorage.getItem('userId');
    const userType=localStorage.getItem('userType');
    if(userType==='client'){
    this.router.navigate(['client/client/details', id]);
    }else{
    this.router.navigate(['employee/details', id]);
  }
}

navigateToLogin() {
  this.router.navigate(['login/client']);
  }

navigateToRegister() {
  this.router.navigate(['register/client']);
  }
}
