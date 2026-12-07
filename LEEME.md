# Mi Agenda en el móvil

Mi Agenda como app instalable: la página se publica gratis en **GitHub Pages** y tus datos se guardan en **Firebase** (plan gratuito), con tu correo y contraseña.

## Qué hay en esta carpeta

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La app entera |
| `firebase-config.js` | Los datos de conexión con tu proyecto de Firebase (hay que rellenarlo) |
| `firestore.rules` | Las reglas que hacen que solo tú y tus amigos invitados podáis entrar, cada uno en lo suyo |
| `mi-agenda.html` | La versión antigua de Claude, solo de referencia. No se sube a GitHub |
| `manifest.webmanifest`, `sw.js`, `icons/` | Para instalarla en el móvil y abrirla sin conexión |
| `alimentos.json` | Productos de supermercado para la calculadora de menús |
| `mis-datos.json` | **Tus datos** sacados de la versión de Claude. No se sube a GitHub (está en `.gitignore`) |
| `avisos/`, `.github/workflows/avisos.yml` | El proceso que manda los avisos al móvil |
| `NO-SUBIR-clave-avisos.txt` | Clave privada de los avisos, para pegarla en GitHub. No se sube (está en `.gitignore`) |

---

## 1. Crear Firebase (10 minutos, una sola vez)

1. Entra en <https://console.firebase.google.com> con tu cuenta de Google y pulsa **Crear un proyecto**. Nombre: `mi-agenda`. Google Analytics: desactívalo.
2. **Inicio de sesión**: menú de la izquierda › *Compilación* › **Authentication** › *Comenzar* › **Correo electrónico/contraseña** › activa el primer interruptor › *Guardar*.
3. **Base de datos**: *Compilación* › **Firestore Database** › *Crear base de datos* › ubicación `eur3 (europe-west)` › **modo de producción** › *Crear*.
4. **Reglas**: en Firestore, pestaña **Reglas**. Borra lo que haya, pega el contenido de `firestore.rules` y pulsa **Publicar**.
5. **Conectar la app**: rueda dentada (arriba a la izquierda) › *Configuración del proyecto* › abajo, en *Tus apps*, pulsa el icono **`</>`** (web). Apodo: `Mi Agenda`. **No** marques Firebase Hosting. Pulsa *Registrar app*.
6. Te enseña un bloque con `const firebaseConfig = { apiKey: "...", ... }`. Copia esos valores en `firebase-config.js` (o pégaselos a Claude y lo rellena por ti).

> Esos valores no son una contraseña: cualquier app web de Firebase los lleva a la vista. Lo que protege tus datos son las reglas del paso 4 y tu contraseña.

### Cómo queda protegida

- **Solo con invitación:** la **primera cuenta** que entra se queda como dueña (`config/owner`). Desde **Mi cuenta › Invitar a un amigo** puedes invitar a otras personas por su correo.
- Un amigo invitado crea su cuenta con ese mismo correo y lo confirma con el enlace que le llega. Después entra y **solo ve lo suyo**: las reglas del servidor no dejan a nadie leer ni guardar los datos de otro.
- Si alguien sin invitación crea una cuenta, la app la borra al momento. Si quedara alguna, puedes borrarla en *Authentication › Users*.
- Si quitas una invitación, esa persona deja de poder entrar, pero sus datos no se borran. Ojo: quien administra el proyecto de Firebase puede ver desde la consola los datos de todas las cuentas; la app no los enseña.
- La contraseña de tu cuenta debe tener **8 caracteres o más**.
- Para cambiar la contraseña o borrar la cuenta, la app te pide la contraseña actual.

## 2. Publicar en GitHub Pages (5 minutos, una sola vez)

1. Abre **GitHub Desktop** › *File* › **Add local repository** › elige esta carpeta. Te dirá que no es un repositorio: pulsa **create a repository** › nombre `mi-agenda` › *Create repository*.
2. En la lista de cambios comprueba que **no** aparece `mis-datos.json`. Abajo a la izquierda escribe `Primera versión` y pulsa **Commit to main**.
3. Pulsa **Publish repository**. **Desmarca** *Keep this code private* (GitHub Pages gratis necesita que el código sea público; tus datos no están en él) › *Publish*.
4. En el navegador ve a `github.com/TU_USUARIO/mi-agenda` › **Settings** › **Pages**. En *Branch* elige `main` y `/ (root)` › **Save**.
5. Espera 1 o 2 minutos y recarga: arriba saldrá la dirección, del tipo `https://TU_USUARIO.github.io/mi-agenda/`.

## 3. Primer uso

**En el ordenador**
1. Abre la dirección de GitHub Pages.
2. Escribe tu correo y una contraseña nueva (8 caracteres o más) y pulsa **Crear mi cuenta**. Desde ese momento la agenda es solo tuya.
3. Baja del todo, pulsa **Mi cuenta y copias de seguridad** y luego **Importar una copia** › elige `mis-datos.json`. Saldrá «Importado: … elementos».
4. En esa misma pantalla, pulsa **Enviarme el correo de verificación** y abre el enlace que te llegue.

**En el iPhone**
1. Abre la dirección en **Safari** (tiene que ser Safari).
2. Botón **Compartir** › **Añadir a pantalla de inicio** › *Añadir*.
3. Ábrela desde el icono del sol y entra con el mismo correo y contraseña.

A partir de aquí usa solo esta versión: lo que apuntes en la de Claude ya no pasa a esta.

---

## Cuando cambie algo de la app

1. Se edita `index.html` (o el archivo que toque) en esta carpeta.
2. En `sw.js` sube el número de `VERSION` (`v1` → `v2`…), para que el móvil coja todo lo nuevo.
3. GitHub Desktop › escribe qué has cambiado › **Commit to main** › **Push origin**. En un par de minutos está en el móvil (ciérrala y vuelve a abrirla).

## Mi cuenta

Abajo del todo, en cualquier pestaña: **Mi cuenta y copias de seguridad**. Ahí tienes:

- el correo con el que has entrado, y si está verificado;
- **Descargar una copia** (en el iPhone abre el menú de compartir: elige *Guardar en Archivos*) e **Importar una copia**;
- **Cambiar la contraseña**;
- **Cerrar sesión**;
- **Borrar mi cuenta y todos mis datos**. No se puede deshacer. Si se borra la cuenta dueña, `config/owner` se queda como está, para que nadie más pueda adueñarse de la agenda.

Si olvidas la contraseña, pulsa **He olvidado la contraseña** en la pantalla de entrada.

## Avisos en el móvil

Te llegan aunque la app esté cerrada: **antes de empezar** algo, **«¿Has ido?»** al acabar un entreno o una tarea con hora, y un **resumen del día** a tu hora de levantarte (una hora antes de lo primero que tengas). Cada uno se puede apagar en *Mi cuenta*.

Cómo funciona:

- La app prepara la lista de avisos de los próximos 3 días y la guarda en tu Firebase.
- Un proceso gratuito de GitHub (`.github/workflows/avisos.yml` y `avisos/enviar.js`) mira si toca mandar alguno o encender la bombilla.
- Lo hace para la cuenta dueña y para cada amigo invitado que haya confirmado su correo. Si quitas una invitación, esa persona deja de recibir avisos. Cada aviso solo llega a los móviles de su propia cuenta, y los registros de GitHub (que son públicos) no muestran correos ni identificadores.
- Lo lanza **cron-job.org cada 5 minutos** (cronjob «Avisos Mi Agenda»: POST a `https://api.github.com/repos/maiquesabacucc/mi-agenda/actions/workflows/avisos.yml/dispatches` con el cuerpo `{"ref":"main"}` y una clave de GitHub de grano fino con permiso *Actions: Read and write* solo en mi-agenda). GitHub, por su cuenta, solo lo lanza cada pocas horas.
- Si un día dejan de llegar avisos, mira en cron-job.org que el cronjob siga activo y responda 204.
- Si pasas 3 días sin abrir la app, se acaban los avisos preparados. Al abrirla se preparan otra vez.

### Puesta en marcha (una sola vez)

1. **Firebase › Configuración › Cuentas de servicio › Generar nueva clave privada.** Se descarga un archivo `.json`: guárdalo **fuera** de esta carpeta.
2. **GitHub › tu repositorio › Settings › Secrets and variables › Actions › New repository secret.** Crea dos:
   - `FIREBASE_SERVICE_ACCOUNT`: todo el contenido del `.json` del paso 1 (ábrelo con el Bloc de notas y cópialo entero).
   - `VAPID_PRIVATE_KEY`: el contenido de `NO-SUBIR-clave-avisos.txt`.
3. Cuando estén guardados, puedes borrar el `.json` descargado y `NO-SUBIR-clave-avisos.txt`.
4. En el iPhone, abre la app desde el icono › *Mi cuenta* › **Activar avisos en este dispositivo** › *Permitir*.
5. Pulsa **Mandarme un aviso de prueba** y cierra la app. Si en unos 10 minutos te llega «Aviso de prueba desde el servidor», todo funciona.

Para comprobarlo a mano: GitHub › pestaña **Actions** › *Avisos* › **Run workflow**.

## Apple Salud (Apple Watch o Amazfit con la app Zepp)

Un Atajo del iPhone manda cada noche a la app tus kcal activas y en reposo, tus pasos y tus minutos de ejercicio. En *Hoy* verás los del día. Cuando haya 3 días completos, *Menús* calculará tu reparto con tu gasto real en vez de con la fórmula.

Los pasos para crear el Atajo están en la propia app: *Mi cuenta* › **Conectar Apple Salud**. Ahí tienes el texto y la dirección listos para copiar.

Con la Amazfit, activa en la app Zepp *Perfil › Añadir cuentas › Apple Salud*: el mismo Atajo sirve.

El atajo también puede mandar el **pulso del día** (solo lo que pasa de 90 lpm): con él la app calcula tu esfuerzo. Los pasos están en la misma guía.

### Sueño y recuperación (atajo «Mi Agenda Noche»)

Un segundo atajo manda cada mañana las fases de la noche, el pulso en reposo, la variabilidad, la respiración, la temperatura de la muñeca y el oxígeno. Con eso, la pestaña **Sueño** enseña:

- la noche con sus ciclos y si te despertaste al final de uno;
- la recuperación, comparando cada dato con lo normal en ti (necesita 7 noches; completa a partir de 14);
- el esfuerzo de hoy frente al recomendado, la carga de la semana frente a tu mes y la deuda de sueño de las últimas 14 noches;
- a qué hora acostarte, el último café y si te conviene una siesta.

Los pasos para crear el atajo están en la pestaña Sueño › *Configurar el atajo «Mi Agenda Noche»*. Los valores y las fuentes de cada cálculo están en `reports/Parámetros de sueño y esfuerzo.md`. No es un diagnóstico médico.

Importante: después de actualizar `firestore.rules` (el buzón ahora acepta mensajes más largos), vuelve a pegarlas en Firebase › Firestore Database › Reglas y pulsa Publicar.

## Alarma (despertador por ciclos de sueño)

La pestaña **Alarma** calcula a qué hora despertarte según cuándo te acuestas:
- Desde que te acuestas, más lo que tardas en dormirte (15 min de inicio), cuenta ciclos de sueño de 90 minutos.
- Elige el mayor número de ciclos completos que acaba antes de tu hora límite (60 min antes de lo primero que tengas).
- En *Ajustes* cambias el tiempo para dormirte, el margen, los días libres y el mínimo y máximo de ciclos.
- Para un día concreto puedes poner una hora fija o dejarlo sin alarma.

**Quién pone la alarma: el iPhone.** Al activarse el modo Dormir, el atajo «Me voy a dormir» mira la hora y busca en una tabla que prepara la app (`users/<tú>/atajo/<clave>`, solo legible con tu clave) a qué hora tiene que sonar. Después crea la alarma «Mi Agenda» en el Reloj, que suena aunque el móvil esté bloqueado o en silencio. También avisa a la app («Últimas noches»). Los pasos para crear el atajo están en la propia pestaña, con los textos listos para copiar.

La tabla se actualiza cada vez que abres la app y cubre las noches cercanas.

**Sin atajo también funciona:** la app dice en Hoy y en Descanso a qué hora poner la alarma, y a la hora de acostarse manda un aviso «Antes de dormir, pon la alarma a las…» (se puede apagar en *Mi cuenta › Avisos*). La alarma la pone cada uno a mano.

**Sin reloj ni bombilla:** en la bienvenida (y en *Yo › Qué usas*) cada persona dice si tiene un reloj que mide el sueño o una bombilla Govee. Sin reloj, Descanso no enseña la luna, las lunas de 14 días, el esfuerzo, la recuperación ni las guías del reloj; con el atajo de dormir enseña las horas en la cama. Sin bombilla, no sale su apartado.

### Plantilla del atajo para los amigos (se hace una vez)

Los amigos no montan el atajo a mano: abren un enlace de iCloud, pulsan *Añadir atajo* y pegan **su código** (en la app: *Descanso › Que la alarma se ponga sola › Crear mi código*). El código es la dirección de su tabla de alarmas; la tabla también lleva la dirección de su buzón y el texto que hay que mandar, así que la plantilla no lleva datos de nadie.

Cómo crear la plantilla en el iPhone (app Atajos, **+**, llámalo *Me voy a dormir*). En negrita, el nombre de cada acción:

1. **Texto**: escribe `PEGA-AQUI-TU-CODIGO`.
2. **Obtener contenido de URL**: como URL, la variable *Texto*. Déjalo en GET.
3. **Ajustar variable**: nombre `Ficha`, con *Contenido de URL*.
4. **Obtener valor del diccionario**: clave `fields.tabla.stringValue`, en *Ficha*.
5. **Obtener diccionario de la entrada** (o «Obtener diccionario de»): con *Valor del diccionario*.
6. **Aplicar formato a fecha**: *Fecha actual*, formato *Personalizado* `yyyy-MM-dd HH:mm`.
7. **Obtener valor del diccionario**: clave *Fecha formateada*, en *Diccionario*.
8. **Ajustar variable**: nombre `Alarma`, con *Valor del diccionario*.
9. **Si** *Alarma* *tiene algún valor*. Dentro del «Si»:
10. **Crear alarma**: a la hora *Alarma*, etiqueta `Mi Agenda`.
11. **Obtener valor del diccionario**: clave `fields.cuerpo.stringValue`, en *Ficha*.
12. **Reemplazar texto**: busca `FECHA` y cámbialo por *Fecha actual* (toca la variable: *Formato de fecha › ISO 8601* y activa *Incluir hora ISO 8601*), en el *Valor del diccionario* del paso 11.
13. **Reemplazar texto**: busca `ALARMA` y cámbialo por *Alarma*, en *Texto actualizado*.
14. **Obtener valor del diccionario**: clave `fields.buzon.stringValue`, en *Ficha*.
15. **Obtener contenido de URL**: como URL, el *Valor del diccionario* del paso 14. Toca la flecha: *Método* POST, cabecera `Content-Type` = `application/json`, *Cuerpo de la solicitud* › *Archivo* › el *Texto actualizado* del paso 13.

Para probarla: pega en el paso 1 tu propio código (es la *Dirección 1* de *Descanso › Configurar el atajo «Me voy a dormir»*), pulsa *Probar el atajo ahora* en la app y ▶ en el atajo. Tiene que salir una alarma «Mi Agenda» para dentro de 2 minutos. **Luego vuelve a dejar `PEGA-AQUI-TU-CODIGO` en el paso 1**, para no compartir tu código.

Para compartirla: abre los detalles del atajo (ⓘ) › *Configurar* › *Preguntas de importación* › **Añadir pregunta** y toca el texto del paso 1. Escribe la pregunta: «Pega tu código de orbital (Descanso › Que la alarma se ponga sola)». Después, *Compartir* › **Copiar enlace de iCloud**, y pon ese enlace en `SLEEP_SHORTCUT_URL` (en `index.html`). Hasta entonces, la app no enseña esta guía a quien no tenga clave.

### Bombilla (opcional)

*Alarma › Bombilla inteligente*: pegas la clave de Govee (Govee Home › Perfil › ⚙ › Solicitar clave API) y activas el amanecer. La bombilla se enciende al 1 % muy cálida y llega al 100 % neutro justo cuando suena la alarma. Si la apagas mientras sube, se queda apagada. Lo hace el proceso de GitHub de los avisos.

Cada cuenta usa su propia bombilla y su propia clave. La clave guardada en GitHub (`GOVEE_API_KEY`) solo sirve para la cuenta dueña; un amigo que quiera el amanecer tiene que pegar la suya en su app.

El interruptor de la pared tiene que quedarse encendido para que la bombilla tenga wifi.
