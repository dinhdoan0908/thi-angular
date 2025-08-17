import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Service } from '../service';
import { ToastService } from '../toast.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-update',
  imports: [ReactiveFormsModule],
  templateUrl: './update.html',
  styleUrl: './update.scss',
})
export class Update {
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
      price: [''],

      note: [''],
      brand: [''],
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
  ngOnInit() {
    this.id = this.route.snapshot.params['id'];
    console.log(this.id);
    this.service.getDetail(this.id).subscribe({
      next: (data) => {
        console.log(data);
        this.form.patchValue(data);
      },
    });
  }
  onSubmit() {
    this.service.update(this.id, this.form.value).subscribe({
      next: (data) => {
        console.log('API data:', data);
        this.router.navigateByUrl('/event');
        this.toast.success('Update thành công');
      },
    });
  }
}
