import { Component, inject,ChangeDetectorRef } from '@angular/core';
import { UserService } from '../../services/user';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-all-users',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './all-users.html',
  styleUrl: './all-users.css'
})
export class AllUsers {

  users: any[] = [];

  private userService = inject(UserService);
  private cdr = inject(ChangeDetectorRef);

  // Edit variables
  showEditForm = false;
  selectedUserId: string = '';

  editData: any = {
    firstname: '',
    lastname: '',
    username: '',
    password: ''
  };

    showAddForm = false;

    newUser: any = {
    firstname: '',
    lastname: '',
    username: '',
    password: '',
    role: 'client',
    bio: ''
    };

  constructor() {
    this.loadUsers();
  }
  loadUsers() {
    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users = Array.isArray(data) ? data : data?.data ?? [];
        this.cdr.detectChanges();

        console.log('All users:', this.users);
        console.log('Total users:', this.users.length);
      },
      error: (error) => {
        console.error('Error loading users:', error);
      }
    });
  }
  addUser() {
  this.newUser = {
    firstname: '',
    lastname: '',
    username: '',
    password: '',
    role: 'client',
    bio: ''
  };

  this.showAddForm = true;
    }   
    saveNewUser() {
  this.userService.createUser(this.newUser).subscribe({
    next: () => {
      alert('User created successfully!');

      this.showAddForm = false;
      this.loadUsers();
    },
    error: (error) => {
      console.error('Error creating user:', error);
      alert(error.error?.message || 'Error creating user');
    }
  });
}
cancelAdd() {
  this.showAddForm = false;
}

editUser(user: any) {
   this.selectedUserId = user.id;

    this.editData = {
      firstname: user.firstname,
      lastname: user.lastname,
      username: user.username,
      password: ''
    };

    this.showEditForm = true;
  }

  saveEdit() {
    this.userService.updateUser(this.selectedUserId, this.editData).subscribe({
      next: () => {
        alert('User updated successfully!');

        this.showEditForm = false;
        this.loadUsers();
      },
      error: (error) => {
        console.error('Error updating user:', error);
        alert(error.error?.message || 'Error updating user');
      }
    });
  }

  cancelEdit() {
    this.showEditForm = false;
  }



deleteUser(user: any) {
  const confirmDelete = confirm(
    `Are you sure you want to delete ${user.firstname} ${user.lastname}?`
  );

  if (!confirmDelete) {
    return;
  }

  this.userService.deleteUser(user.id).subscribe({
    next: (response) => {
      alert('User deleted successfully!');

      // Remove user from the displayed list
      this.users = this.users.filter(u => u.id !== user.id);

      console.log(response);
    },
    error: (error) => {
      console.error('Error deleting user:', error);
      alert('Error deleting user');
    }
  });
}
}