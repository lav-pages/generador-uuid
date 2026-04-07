# Plan: Generador de UUID/GUID

## Objetivo
Generar identificadores únicos (UUID v4) con un clic.

## Alcance MVP (una sola página)
- Botón "Generar UUID".
- Campo de salida.
- Botón copiar.
- Opción de cantidad (1–20) para lotes rápidos.

## Flujo de usuario (1 paso)
1. El usuario hace clic en generar.
2. Obtiene uno o varios UUID listos para copiar.

## Requisitos funcionales
- Generar UUID v4 válido.
- Permitir lote opcional.
- Copiar un valor o lista completa.

## Requisitos no funcionales
- Sin dependencias cuando sea posible.
- Generación instantánea.
- Formato consistente.

## Implementación sugerida
- Usar `crypto.randomUUID()` como vía principal.
- Fallback explícito solo si el entorno no lo soporta.
- Validar cantidad y limitar rango.

## Criterios de aceptación
- UUID coincide con patrón v4.
- Lote genera exactamente N elementos.
- Copiar funciona correctamente.

## Tareas de ejecución
1. Construir UI de generación.
2. Implementar función de UUID.
3. Agregar modo lote con validación.
4. Integrar copiar.
5. Validar formato con regex.
