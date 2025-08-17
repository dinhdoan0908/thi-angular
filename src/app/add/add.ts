import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Service } from '../service';
import { ToastService } from '../toast.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add',
  imports: [ReactiveFormsModule],
  templateUrl: './add.html',
  styleUrl: './add.scss',
})
export class Add {
  form: FormGroup;
  submitted = false;
  private formBuilder = inject(FormBuilder);
  constructor(
    private service: Service,
    private toast: ToastService,
    private router: Router
  ) {
    this.form = this.formBuilder.group({
      name: ['', [Validators.required, Validators.minLength(5)]],
      price: ['', [Validators.required, Validators.min(0)]],
      brand: ['', [Validators.required]],

      note: ['', [Validators.required]],
    });
  }
  get name() {
    return this.form.get('name');
  }

  get price() {
    return this.form.get('price');
  }

  get note() {
    return this.form.get('note');
  }
  get brand() {
    return this.form.get('brand');
  }
  onSubmit() {
    this.submitted = true; // Thêm dòng này
    if (this.form.invalid) {
      return; // Không gửi nếu form lỗi
    }
    this.service.add(this.form.value).subscribe({
      next: () => {
        this.router.navigateByUrl('/event');
        this.toast.success('Thêm thành công');
      },
    });
  }
}
