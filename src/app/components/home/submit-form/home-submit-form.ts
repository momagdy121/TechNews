import { Component, EventEmitter, Output } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { Post } from '../post.model';

@Component({
  selector: 'app-home-submit-form',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './home-submit-form.html',
  styleUrl: './home-submit-form.css',
})
export class HomeSubmitForm {
  @Output() postSubmitted = new EventEmitter<Post>();

  postForm = new FormGroup({
    title: new FormControl<string | null>(null, [Validators.required, Validators.minLength(3)]),
    description: new FormControl<string | null>(null, [
      Validators.required,
      Validators.minLength(10),
    ]),
  });

  readonly imageText = 'Choose a file or drag and drop';

  get titleRequired(): boolean {
    return !!this.postForm.get('title')?.hasError('required');
  }

  get titleMinlength(): boolean {
    return !!this.postForm.get('title')?.hasError('minlength');
  }

  get descriptionRequired(): boolean {
    return !!this.postForm.get('description')?.hasError('required');
  }

  get descriptionMinlength(): boolean {
    return !!this.postForm.get('description')?.hasError('minlength');
  }

  send() {
    const titleCtrl = this.postForm.get('title');
    const descCtrl = this.postForm.get('description');
    if (!titleCtrl || !descCtrl) {
      return;
    }

    titleCtrl.setValue((titleCtrl.value ?? '').toString().trim());
    descCtrl.setValue((descCtrl.value ?? '').toString().trim());

    if (this.postForm.invalid) {
      this.postForm.markAllAsTouched();
      return;
    }

    const title = titleCtrl.value ?? '';
    const description = descCtrl.value ?? '';
    this.postSubmitted.emit({ title, description });
    this.postForm.reset();
  }
}
