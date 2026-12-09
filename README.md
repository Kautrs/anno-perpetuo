# ☀️ Anno Perpetuo • Tiempo Universal Heliocéntrico & Horario Solar Real

**Anno Perpetuo** es un sistema cronométrico y astronómico ultraligero (< 20 KB, 100% offline) diseñado para medir el tiempo humano en sincronía directa con la mecánica orbital de la Tierra, eliminando los años bisiestos y los husos horarios políticos arbitrarios.

Funciona como la puerta de entrada ligera e intuitiva dentro de un ecosistema astronómico y geofísico unificado junto con **Calendario Heliocéntrico**, **Rooster** y **Magneto 1:1**.

🌐 **Abrir aplicación en vivo:** [https://kautrs.github.io/anno-perpetuo/]

---

## 🧭 Pilares del Sistema

### 1. Calendario Perpetuo de 365 Días (Época 1919)
* **Punto Cero Astronómico:** Toma como referencia el equinoccio de otoño de **1919** (año de fundación de la Unión Astronómica Internacional - IAU).
* **Simetría Decimal:** Estructura el año en 12 meses regulares de 30 días divididos en 3 décadas de 10 días (*Unario* a *Duodenario*) más una *Péntada* de cierre de 5 días, eliminando el 29 de febrero y los saltos de fecha.

### 2. Tiempo Universal Heliocéntrico (`TUH`)
* En lugar de anclar el reloj mundial a un meridiano político fijo (Greenwich `0°`), el **TUH** se ancla dinámicamente al **meridiano terrestre exacto donde ocurre el Equinoccio de Otoño**, interpolado de forma continua a lo largo de toda la órbita terrestre mediante series **VSOP87**.

### 3. Horario Solar Real Local
* Calcula el mediodía verdadero (`12:00:00`) en el instante exacto en que el Sol cruza el meridiano del observador (mediante ubicación regional o chip GNSS/GPS).
* Incorpora la **Ecuación del Tiempo** completa, perturbaciones gravitacionales de N-cuerpos (Venus, Marte, Júpiter, Saturno), nutación lunar, dilatación relativista (`TDB - TT`), mareas terrestres sólidas (IERS) y refracción atmosférica ajustada por altitud y barómetro local.

### 4. Husos Topológicos Globales (24 Franjas Geodésicas)
* Agrupa el planeta en **24 regiones topológicas** continuas espaciadas cada `15°` de longitud.
* Muestra en tiempo real el desfase exacto (`Δ ±HH:MM:SS`) respecto al meridiano del equinoccio (`TUH`), un indicador de actividad circadiana (`🟢` / `🔴`) y la fase solar local ordenada cronológicamente desde el atardecer hasta la tarde junto con su ángulo de elevación (`📐`).

---

## 🔗 Ecosistema Conectado
* **[Anno Perpetuo](https://github.io):** Reloj perpetuo, TUH, horario solar local y husos topológicos (PWA instalable).
* **[Calendario Heliocéntrico (Kernel)](https://github.io):** Almanaque completo de jornadas, carta astral 9:16, efemérides lunares en 3D y geodesia.
* **[Rooster](https://github.io):** Despertador circadiano sincronizado con el crepúsculo solar real.
* **[Magneto 1:1](https://github.io):** Simulación magnetosférica 3D en tiempo real (WMM2025 + viento solar NOAA).

---

## 🛠️ Arquitectura Técnica
* **Zero Dependencias:** Escrito íntegramente en HTML5, CSS3 y JavaScript puro (`Float64`), sin frameworks ni librerías externas.
* **Offline-First (PWA):** Incluye `manifest.json` y Service Worker (`sw.js`) con actualización automática de caché para funcionar sin conexión a internet.
