import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Register } from './register';

describe('Register Component', () => {
  let fixture: ComponentFixture<Register>;
  let component: Register;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Register], // importa o standalone component diretamente
    }).compileComponents();

    fixture = TestBed.createComponent(Register); // cria o componente no contexto Angular
    component = fixture.componentInstance;
    fixture.detectChanges(); // dispara ngOnInit e binding
  });

  it('should create the form', () => {
    expect(component.form).toBeTruthy();
  });

  it('should have required validators for fullName', () => {
    const fullNameControl = component.form.get('fullName');
    expect(fullNameControl?.valid).toBeFalse();
  });
  it('should log form data when form is valid', () => {
    spyOn(console, 'log');

    component.form.setValue({
      fullName: 'Jorge Attie',
      email: 'jorge@example.com',
      password: '123456',
      confirmPassword: '123456',
    });

    component.submit();
    expect(console.log).toHaveBeenCalledWith('Register data: ', component.form.value);
  });

  it('should not log form data when form is invalid', () => {
    spyOn(console, 'log');

    component.form.setValue({
      fullName: '',
      email: 'invalid-email',
      password: '',
      confirmPassword: '',
    });

    component.submit();
    expect(console.log).not.toHaveBeenCalled();
  });
});
