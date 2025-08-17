import { Service } from './../service';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ToastService } from '../toast.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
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
    this.service.Register(this.form.value).subscribe({
      next: () => {
        this.router.navigateByUrl('/login');
        this.toast.success('Đang ký thành công');
      },
    });
  }
}
