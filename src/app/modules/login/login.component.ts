import { Component, Input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize, Observable } from 'rxjs';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRippleModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../shared/services/auth.service';
import { ApiAuthProvider, ApiAuthSession } from '../../root/apis/cheaply/dto/api-auth';

type SocialProvider = Exclude<ApiAuthProvider, 'email'>;
type Mode = 'signin' | 'signup';

const passwordRule = (control: AbstractControl): ValidationErrors | null =>
  (control.value ?? '').length >= 6 ? null : { short: true };

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    NgTemplateOutlet, ReactiveFormsModule, MatIconModule, MatButtonModule, MatCheckboxModule, MatRippleModule,
    MatProgressSpinnerModule, MatSnackBarModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  /** Where to go after signing in (query param set by the auth guard). */
  @Input() returnUrl?: string;

  mode: Mode = 'signin';
  showPassword = false;
  submitting = false;
  error: string | null = null;

  /** Provider whose (simulated) OAuth hand-off is in progress. */
  connecting: SocialProvider | null = null;

  readonly providers: { id: SocialProvider, label: string }[] = [
    { id: 'google', label: 'Google' },
    { id: 'apple', label: 'Apple' },
    { id: 'facebook', label: 'Facebook' }
  ];

  readonly form = new FormGroup({
    fullName: new FormControl('', { nonNullable: true }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required, passwordRule] }),
    remember: new FormControl(true, { nonNullable: true })
  });

  constructor(
    private readonly _auth: AuthService,
    private readonly _router: Router,
    private readonly _snackBar: MatSnackBar
  ) {}

  get busy() {
    return this.submitting || !!this.connecting;
  }

  get providerLabel() {
    return this.providers.find(p => p.id === this.connecting)?.label ?? '';
  }

  showError(name: 'fullName' | 'email' | 'password') {
    const control = this.form.controls[name];
    return control.invalid && control.touched;
  }

  switchMode() {
    this.mode = this.mode === 'signin' ? 'signup' : 'signin';
    this.error = null;
    const fullName = this.form.controls.fullName;
    fullName.setValidators(this.mode === 'signup' ? [Validators.required, Validators.minLength(2)] : []);
    fullName.updateValueAndValidity();
    this.form.markAsUntouched();
  }

  submit() {
    this.error = null;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { fullName, email, password, remember } = this.form.getRawValue();
    this.submitting = true;
    const request$ = this.mode === 'signin'
      ? this._auth.login({ email, password }, remember)
      : this._auth.register({ fullName, email, password });
    this._handle(request$, () => this.submitting = false);
  }

  continueWith(provider: SocialProvider) {
    if (this.busy) {
      return;
    }
    this.error = null;
    this.connecting = provider;
    this._handle(this._auth.loginWithProvider(provider), () => this.connecting = null);
  }

  forgotPassword() {
    const email = this.form.controls.email;
    this._snackBar.open(
      email.valid ? `We sent a password reset link to ${email.value.trim()}` : 'Enter your email first, then tap “Forgot password?”',
      'OK',
      { duration: 3500 }
    );
  }

  private _handle(request$: Observable<ApiAuthSession>, done: () => void) {
    request$.pipe(finalize(done)).subscribe({
      next: () => this._router.navigateByUrl(this.returnUrl || '/', { replaceUrl: true }),
      error: (e: Error) => this.error = e?.message || 'Something went wrong. Please try again.'
    });
  }

}
