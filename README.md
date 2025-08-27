# FinanzasApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.6.


# Configuracion Proyecto angular Monderno
Instalaciones Librerias
1. Instalar Angular Material
    ng add @angular/material

/*----------------*/

2.  Instalar Tailwind CSS  
    Version 4.1 (Ver pagina oficial)
    npm install tailwindcss @tailwindcss/postcss postcss --forcenpx tailwindcss init 

/*----------------*/

3. Install daisyUI as a Node package:
    npm i -D daisyui@latest

      Configar Tailwind.config.js
      /** @type {import('tailwindcss').Config} */
      export default {
      >   content: ["./src/**/*.{html,js}"],
      theme: {
        extend: {},
      },
      plugins: [],
      }

   •	Luego pegar esto en el archivo style.css 

  @tailwind base;
  @tailwind components;
  @tailwind utilities;

/*----------------*/

4. Instalación de  @angular/animations (Para generar algunas animationes)
    npm install @angular/animations

/*----------------*/

5. Instalar SweetAlert2 (Si lo voy a usar)
    npm install sweetalert2




