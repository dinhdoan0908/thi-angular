import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Service } from '../service';
import { ToastService } from '../toast.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  form: FormGroup;
  private formBuilder = inject(FormBuilder);
  constructor(
    private service: Service,
    private toast: ToastService,
    private router: Router
  ) {
    this.form = this.formBuilder.group({
      password: [''],
      email: [''],
    });
  }
  onSubmit() {
    this.service.Login(this.form.value).subscribe({
      next: (data: any) => {
        localStorage.setItem('token', data.accessToken);
        this.router.navigateByUrl('/event');
        this.toast.success('Đang nhập thành công');
      },
    });
  }
}
