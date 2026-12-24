# Sofi

Asistente web experimental para Chrome en Android, sin instalar una aplicación.

## Estado implementado

- Interfaz adaptable a teléfonos.
- Conversación por texto.
- Reconocimiento de voz con Web Speech API, sujeto al soporte del navegador.
- Modelo de lenguaje local **Qwen2.5 1.5B** mediante WebLLM/WebGPU.
- Síntesis de voz neural local **Piper TTS**: voz femenina Daniela, español rioplatense/argentino.
- Si la voz neural no logra cargarse, se conserva la voz de respaldo del navegador.
- No se usa una API de pago ni se necesita una clave de ElevenLabs.

## Primera carga de la voz

La voz Daniela descarga aproximadamente 140 MB entre el modelo y los componentes de ejecución. Se recomienda Wi-Fi. La síntesis se ejecuta en el navegador; no se envía el texto a una API de voz ni se cobra por carácter.

**Importante:** Daniela tiene acento argentino, no chileno. No es la voz personalizada «Sofi – Chilena Vitacura» de ElevenLabs. Esa voz exacta todavía no está integrada.

## Primera carga de la IA

El modelo Qwen se descarga al dispositivo y requiere un navegador compatible con WebGPU, memoria disponible y conexión para la descarga inicial. El rendimiento real depende del teléfono.

## Privacidad y costes

- No se incorporan claves secretas ni credenciales de ElevenLabs en el repositorio.
- La generación de voz Piper se ejecuta localmente.
- El reconocimiento de voz depende del servicio que proporcione el navegador.
- No hay suscripción ni API de pago incorporada.

## Créditos de voz

La voz Daniela procede de **Piper / rhasspy/piper-voices**, modelo `es_AR-daniela-high`. Su ficha identifica el conjunto de datos OpenSLR 61 y la licencia **CC BY-SA 4.0**. Conserva la atribución y las condiciones de esa licencia si redistribuyes o adaptas el modelo.

## Probar Sofi

Abre https://jcakel.github.io/Sofi/ con Chrome en Android y concede permiso al micrófono cuando lo solicite. En el primer uso, envía un mensaje o pulsa «Hablar» para iniciar la descarga de la voz neural.
