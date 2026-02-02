import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../auth/services/auth';

@Component({
  selector: 'app-header',
  imports: [RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  constructor(private auth: AuthService, private router: Router) {}

  changePassword() {
    const currentPassword = prompt('Current password:');
    if (!currentPassword) return;

    const newPassword = prompt(
      'New password:\n- Min 8 chars\n- Uppercase + lowercase\n- Number\n- Special character (@$!%*?&)'
    );
    if (!newPassword) return;

    if (newPassword.length < 8) {
      alert('Password must be at least 8 characters.');
      return;
    }

    const strongPass =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/;

    if (!strongPass.test(newPassword)) {
      alert(
        'Password must contain uppercase, lowercase, number, and special character.'
      );
      return;
    }

    const confirmPassword = prompt('Confirm new password:');
    if (confirmPassword !== newPassword) {
      alert('Passwords do not match.');
      return;
    }

    this.auth.changeOwnPassword(currentPassword, newPassword).subscribe({
      next: () => {
        alert('Password changed successfully.');
      },
      error: (err) => {
        alert(err?.error?.message || 'Failed to change password');
      },
    });
  }

  logout() {
    const confirmed = window.confirm('Are you sure you want to log out?');
    if (!confirmed) return;

    this.auth.logout().subscribe({
      next: () => this.router.navigate(['/login']),
      error: () => {
        this.auth.clearTokens();
        this.router.navigate(['/login']);
      },
    });
  }
}
