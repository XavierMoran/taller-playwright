import { Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput;
  readonly passwordInput;
  readonly loginButton;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async login(username: string, password: string) {
    // Asegurar que el input esté visible antes de interactuar
    await this.usernameInput.waitFor({ state: 'visible' });

    // Rellenar el campo de usuario limpiando primero
    await this.usernameInput.fill('');
    await this.usernameInput.fill(username);

    // Rellenar el campo de contraseña limpiando primero
    await this.passwordInput.fill('');
    await this.passwordInput.fill(password);

    // Esperar a que el botón esté listo antes de hacer clic
    await this.loginButton.waitFor({ state: 'attached' });
    await this.loginButton.click();

    // Esperar a que la navegación esté completa después del login
    await this.page.waitForLoadState('networkidle');
  }
}
