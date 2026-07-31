import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../../services/auth/auth.service';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterCComponent implements OnInit {
  registerForm!: FormGroup; // Declare o FormGroup

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    // Inicialização do FormGroup usando FormBuilder
    this.registerForm = this.formBuilder.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      password: ['', [Validators.required,]],
      address: this.formBuilder.group({
        street: ['', Validators.required],
        city: ['', Validators.required],
        country: ['', Validators.required],
        postalCode: ['', Validators.required]
      })
    });
  }

  // Método para submeter o formulário
  register(): void {
    // Verifica se o formulário é válido antes de enviar
    if (this.registerForm.invalid) {
      return;
    }

    // Chama o serviço para registrar o cliente
    this.authService.registerClient(this.registerForm.value).subscribe(
      (res) => {
        console.log(res);  // Trata a resposta de registro bem-sucedida
        // Redireciona ou mostra mensagem de sucesso
      },
      (error) => {
        console.error(error);  // Trata a resposta de erro
        // Mostra mensagem de erro
      }
    );
  }
}