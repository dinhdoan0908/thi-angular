import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Service } from '../service';
import { ToastService } from '../toast.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-update-category',
  imports: [ReactiveFormsModule],
  templateUrl: './update-category.html',
  styleUrl: './update-category.scss',
})
export class UpdateCategory {
  form: FormGroup;
  id: any;

  private formBuilder = inject(FormBuilder);
  constructor(
    private service: Service,
    private toast: ToastService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.form = this.formBuilder.group({
      name: [''],

      note: [''],
    });
  }
  get name() {
    return this.form.get('name');
  }

  get note() {
    return this.form.get('note');
  }

  ngOnInit() {
    this.id = this.route.snapshot.params['id'];
    console.log(this.id);
    this.service.getDetailCategory(this.id).subscribe({
      next: (data) => {
        console.log(data);
        this.form.patchValue(data);
      },
    });
  }
  onSubmit() {
    this.service.UpdateCategory(this.id, this.form.value).subscribe({
      next: (data) => {
        console.log('API data:', data);
        this.router.navigateByUrl('/category');
        this.toast.success('Update danh mục thành công');
      },
    });
  }
}
