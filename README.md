# Sofi

Asistente web experimental, diseñada para funcionar desde Chrome en Android sin instalar una aplicación.

## Estado actual

Primera prueba de interfaz y audio:
- Interfaz adaptable a teléfonos.
- Conversación de prueba por texto.
- Reconocimiento de voz del navegador, cuando está disponible.
- Síntesis de voz del navegador, cuando está disponible.
- Sin claves API ni servicios de pago.

## Pendiente

- Integrar un modelo de lenguaje local mediante WebGPU (evaluar rendimiento real en el dispositivo).
- Mejorar la conversación y la memoria local.
- Incorporar un avatar hiperrealista y estudiar opciones viables de animación y sincronización labial.
- Probar interrupciones y comportamiento de voz en el teléfono real.
- Publicar mediante GitHub Pages una vez habilitado y comprobado.

## Cómo probar la primera pantalla

Abre `index.html` mediante un servidor web seguro (HTTPS). El reconocimiento de voz puede no funcionar al abrir el archivo directamente o en navegadores que no implementen Web Speech API. Concede permiso de micrófono cuando Chrome lo solicite.

Esta versión es un prototipo técnico: las respuestas son demostrativas y no representan todavía un asistente conectado a un modelo de IA.
