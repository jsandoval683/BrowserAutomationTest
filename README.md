# Automatización Cypress – Outlet Rental Cars

## Descripción

Proyecto de automatización end-to-end para validar el flujo de búsqueda de alquiler de autos en:

https://www.outletrentalcars.com/

Las pruebas están desarrolladas con Cypress, Cucumber (BDD) y Page Object Model (POM).

---

## Tecnologías

- Cypress
- Cucumber (Gherkin)
- TypeScript

---

## Escenarios Automatizados

- Búsqueda de autos con ubicación, fecha y hora válidas
- Visualización de resultados
- Validación de que todos los resultados muestran precio
- Aplicación de filtro y validación de cambio en la cantidad de resultados

---

## Ejecución

Instalar dependencias:
npm install

Ejecutar pruebas:
npx cypress open

o en modo headless:
npx cypress run

---

## Notas

- Fechas calculadas dinámicamente (sin hardcodear)
- Uso de Page Object Model

---

Autor: Jaime Sandoval