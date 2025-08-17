import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { Service } from '../service';
import { ToastService } from '../toast.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-category',
  imports: [ReactiveFormsModule],
  templateUrl: './add-category.html',
  styleUrl: './add-category.scss',
})
export class AddCategory {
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

      note: ['', [Validators.required]],
    });
  }
  get name() {
    return this.form.get('name');
  }

  get note() {
    return this.form.get('note');
  }

  onSubmit() {
    this.submitted = true; // Thêm dòng này
    if (this.form.invalid) {
      return; // Không gửi nếu form lỗi
    }
    this.service.addCategory(this.form.value).subscribe({
      next: () => {
        this.router.navigateByUrl('/category');
        this.toast.success('Thêm thành công');
      },
    });
  }
}
