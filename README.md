# Summa · Gestión

[![Abrir demo de Summa](.github/abrir-demo.svg)](https://andresdemattei.github.io/summa-gestion/)

[Ver en el navegador](https://andresdemattei.github.io/summa-gestion/) · Sin instalación ni inicio de sesión.

Propuesta independiente de demostración para Junín, Buenos Aires. No es el sitio oficial. No procesa transacciones.

## Demo pública

Abrí el enlace de arriba. También podés abrir index.html en el navegador. Para alojar la demo estática copiá solo index.html, style.css, app.js y assets. Nunca sirvas la raíz de una instalación que contenga una base de datos.

Los cambios se guardan en el navegador. Usá solo datos ficticios. Podés restablecerlos desde Configuración. Probá buscar un socio con Ctrl K, registrar su ingreso, renovar su cuota, consultar el historial de asistencias o crear y editar un plan. Los cobros son anotaciones, sin pasarela de pago. Quitar un socio borra su ficha activa (incluido el teléfono) y conserva su nombre y número para identificar sus ingresos y cobros históricos. Los planes se cuentan por socios asignados, con un recuento aparte de cuotas al día. Si quitás un plan con socios asignados, elegí otro para reasignarlos: no se cambian sus pagos ni vencimientos.

## Panel privado en tu computadora

Requiere Node.js 24. No instala paquetes. Ejecutá desde la raíz del proyecto en Bash.

```bash
read -rs -p 'Clave de administración (14 caracteres como mínimo): ' SUMMA_ADMIN
export SUMMA_ADMIN
node privado/servidor.mjs
```

Abrí http://127.0.0.1:3100 y seleccioná Administración. La base empieza vacía con tres tarifas de ejemplo que podés editar en Planes. Para habilitar Solo consulta, definí también SUMMA_CONSULTA con otra contraseña de al menos 14 caracteres antes de iniciar el servidor. Este perfil puede ver y exportar datos, pero el servidor rechaza sus escrituras. Las sesiones vencen a las ocho horas o al reiniciar. Cerrá la sesión con Salir. Después de detener el servidor, ejecutá `unset SUMMA_ADMIN SUMMA_CONSULTA`.

La base SQLite se guarda en privado/summa.sqlite. Podés cambiar su ubicación con SUMMA_DB. El servidor comparte los datos entre sesiones de la misma instalación. Recargá para ver cambios de otra sesión. Si dos sesiones modifican la misma versión, se rechaza la segunda escritura. La tabla registro guarda revisión, cuenta y hora de cada guardado. El límite es de 4 MB de JSON por estado. Para realizar un respaldo apagá el servidor y guardá una copia de la base fuera del repositorio, con permisos restringidos. Probá la restauración en una ruta separada con SUMMA_DB.

### Pruebas del servidor

```bash
node --test privado/pruebas.mjs
```

### Alcance

Prototipo privado para evaluación local con datos de prueba. Escucha solo en 127.0.0.1. No lo expongas a Internet. Para uso operativo se requieren cuentas individuales, revisión de privacidad y seguridad, respaldos automáticos, auditoría por operación y validación del flujo contable. Para acceso por red también hace falta HTTPS. Cada rol usa una sola cuenta. No ingreses claves en el código ni subas bases, exportaciones o contraseñas a GitHub.

## Fuentes

https://www.instagram.com/summa_entrenamiento/

Solo la identidad, dirección y espacios provienen del perfil. Personas, actividades, horarios y tarifas de ejemplo son ficticios.

- https://www.instagram.com/p/Dg2unHZByln/
- https://www.instagram.com/p/DgX8nAkBU3d/
- https://www.instagram.com/p/DgTl3i_CAgd/
- https://www.instagram.com/p/DgRC8BYticO/
- https://www.instagram.com/p/DgNsNUhhPnW/
- https://www.instagram.com/p/DgGo6rZtDzx/

Los derechos de la marca y las fotografías pertenecen a sus respectivos titulares. Verificar autorizaciones y datos comerciales antes del lanzamiento oficial. Tipografías y Lucide con sus licencias en assets.
