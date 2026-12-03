# Diez repeticiones marcan el límite del 1RM fiable

Una calculadora de 1RM acierta más por las repeticiones que acepta que por la fórmula que usa. En press banca, Epley, Brzycki, Lander, Mayhew, Wathen y Lombardi quedan a menos de un 6 % entre sí de 3 a 6 repeticiones y tienen un sesgo medio de solo ±1–4 % hasta 10. A partir de ahí se separan: un 22 % a las 15 repeticiones y un 45 % a las 20. Con cualquiera de ellas, el error de una persona concreta ronda ±10 %. La sentadilla se predice peor: en series de unas 10 repeticiones, Epley y Brzycki sobreestimaron el 1RM entre un 8 y un 12 %. Por eso conviene tratarla con confianza normal solo hasta 6 repeticiones y usar una fórmula más conservadora de 7 a 10. En dominadas, todos los estudios calculan el 1RM sobre la masa del sistema: peso corporal más lastre, con la asistencia en negativo. Aplicada a esa masa, Epley se desvía solo entre +1 y +6 % hasta unas 20 repeticiones, mientras que Brzycki se dispara. Del peso muerto rumano no hay ninguna validación publicada, y en el peso muerto convencional todas las ecuaciones subestimaron el 1RM un 9–14 %. Allí la métrica principal debe ser una tabla de récords por repeticiones. El RPE basado en repeticiones en reserva (RIR) permite aprovechar series que no llegaron al fallo sumando repeticiones + RIR. El coste es que la gente falla en torno a una repetición cuando está cerca del fallo y en 3–5 repeticiones cuando está lejos, así que solo deben aceptarse valores de RPE 7 o más. La propuesta final es un único motor con cuatro piezas: una curva de %1RM por «repeticiones efectivas» (tabla RPE de Tuchscherer hasta 10 y Epley por encima), topes por ejercicio, márgenes de ±4, ±7 o ±10 % según la confianza, y cargas planificadas con esa misma curva, redondeadas a 2,5 kg y hacia abajo por encima del 90 %.

## Las fórmulas clásicas coinciden hasta seis repeticiones y se separan pasadas diez

Casi todas las ecuaciones populares nacieron fuera del laboratorio. Epley sale de una tabla de cargas de un manual de entrenamiento de la Universidad de Nebraska (1985). Brzycki procede de un artículo divulgativo de 1993 que no declara muestra. Ambas se apoyan sobre todo en hombres jóvenes entrenados que hacían press banca ([Marzagao 2026, preprint](https://arxiv.org/pdf/2603.17495)). Mayhew y colaboradores advierten de que la mayoría de ecuaciones no documentan la población con la que se construyeron y de que **solo 5 de 14 incluían mujeres** ([Mayhew et al. 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf)). Todas comparten la misma estructura: multiplican la carga `w` por un factor que crece con las repeticiones `r`. Los estudios comparativos las tabulan así ([Mayhew et al. 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf); [Ribeiro et al. 2024](https://journal.iusca.org/index.php/Journal/article/download/327/417); [Reynolds et al. 2006](https://www.unm.edu/~rrobergs/478RMStrengthPrediction.pdf)):

| Ecuación | Fórmula del 1RM |
|---|---|
| Epley | `w × (1 + r/30)` |
| Brzycki | `w × 36 / (37 − r)` |
| Lander | `w / (1.013 − 0.0267123·r)` |
| Lombardi | `w × r^0.10` |
| Mayhew | `100·w / (52.2 + 41.9·e^(−0.055·r))` |
| Wathen | `100·w / (48.8 + 53.8·e^(−0.075·r))` |
| O'Conner | `w × (1 + 0.025·r)` |

Si se calculan los multiplicadores (1RM ÷ carga) de cada fórmula, el patrón que importa para programar salta a la vista:

| Reps | Epley | Brzycki | Lander | Lombardi | Mayhew | O'Conner | Wathen | Dispersión |
|---|---|---|---|---|---|---|---|---|
| 1 | 1,033 | 1,000 | 1,014 | 1,000 | 1,089 | 1,025 | 1,013 | 8,6 % |
| 3 | 1,100 | 1,059 | 1,072 | 1,116 | 1,140 | 1,075 | 1,090 | 7,4 % |
| 5 | 1,167 | 1,125 | 1,137 | 1,175 | 1,190 | 1,125 | 1,166 | 5,6 % |
| 6 | 1,200 | 1,161 | 1,173 | 1,196 | 1,215 | 1,150 | 1,203 | 5,5 % |
| 8 | 1,267 | 1,242 | 1,251 | 1,231 | 1,263 | 1,200 | 1,277 | 6,2 % |
| 10 | 1,333 | 1,334 | 1,341 | 1,259 | 1,309 | 1,250 | 1,347 | 7,4 % |
| 12 | 1,400 | 1,441 | 1,444 | 1,282 | 1,354 | 1,300 | 1,415 | 11,8 % |
| 15 | 1,500 | 1,637 | 1,633 | 1,311 | 1,417 | 1,375 | 1,509 | 22,0 % |
| 20 | 1,667 | 2,120 | 2,089 | 1,349 | 1,512 | 1,500 | 1,645 | 45,4 % |

*Multiplicadores calculados con las fórmulas anteriores; la dispersión es (máximo − mínimo) / media de las siete.*

La tabla obliga a dos correcciones mecánicas. Epley y Mayhew devuelven más que la carga con una sola repetición (×1,033 y ×1,089), así que con `r = 1` el 1RM debe ser la carga sin más. Además, los denominadores de Brzycki y Lander llegan a cero hacia las 37 repeticiones y ya se desbocan mucho antes: Brzycki multiplica por 2,12 a las 20. Lombardi es la más plana a muchas repeticiones, aunque de las más altas entre 2 y 5. Por debajo de 10 repeticiones Brzycki queda por debajo de Epley y por encima de 10 la supera; a 10 exactas coinciden.

### En press banca el error depende de las repeticiones, no de la fórmula

El estudio más completo sobre press banca evaluó 14 ecuaciones en 103 universitarias no entrenadas. Cada una hizo repeticiones al fallo con un 60–90 % de su 1RM. Con **10 repeticiones o menos**, los errores medios fueron:

| Ecuación | Error medio (± DE) |
|---|---|
| Epley | +0,5 ± 10,2 % |
| Wathen | +0,7 ± 10,6 % |
| Mayhew | +1,6 ± 9,4 % |
| Lombardi | −0,9 ± 9,2 % |
| Lander | −1,1 ± 10,5 % |
| Brzycki | −2,0 ± 10,5 % |
| O'Conner | −3,7 ± 9,1 % |

Con todo el rango de repeticiones (de 2 a 20 en la evaluación inicial), Brzycki pasó a un error de **+26,7 ± 101,7 %**, con una concordancia (ICC) de 0,24 ([Mayhew et al. 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf)). En adultos de 18 a 69 años, el 5RM fue la mejor base de predicción. El error estándar creció de **2,98 kg con 5RM a 5,38 kg con 10RM y 7,36 kg con 20RM**, es decir, de un 4 % a un 8 % y a un 11 % sobre un 1RM medio de 67 kg. Los autores concluyen que en ecuaciones lineales no deben usarse más de 10 repeticiones. Añadir antropometría, sexo, edad o volumen de entrenamiento no mejoró la predicción respecto a la carga del 5RM ([Reynolds et al. 2006](https://www.unm.edu/~rrobergs/478RMStrengthPrediction.pdf)). En hombres jóvenes que hicieron una serie al fallo con el 80 %, todas las ecuaciones quedaron cerca: Lombardi −0,4 %, O'Conner −2,3 %, Brzycki +2,2 %, Mayhew +2,6 %, Epley +3,5 % y Wathen +4,5 % ([Ribeiro et al. 2024](https://journal.iusca.org/index.php/Journal/article/download/327/417)).

Las correlaciones superiores a 0,95 que se suelen citar engañan, porque esconden errores absolutos importantes. Para la app, el error relevante es la dispersión individual de unos **±9–10 %**, que en un press de 100 kg son ±7–10 kg. Ni siquiera los perfiles carga-velocidad individualizados bajan de un error típico cercano al 9,8 % del 1RM, según un metaanálisis de 434 participantes ([citado en Marzagao 2026](https://arxiv.org/pdf/2603.17495)). El metaanálisis de Nuzzo permite comprobarlo de forma independiente: en press banca la persona media hace **8,8 repeticiones con el 80 %** ([Nuzzo et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10933212/)). Epley interpreta 8,8 repeticiones como un 77,3 % y Brzycki como un 78,3 %, así que sobreestiman a esa persona media un 3,5 % y un 2 % respectivamente. Es la misma magnitud que mostró Ribeiro.

### En sentadilla las series largas inflan el 1RM

El ejercicio es lo único que cambia de forma clara cuántas repeticiones salen con un porcentaje dado. Sexo, edad y estado de entrenamiento apenas influyen. En prensa de piernas salen **13,1 repeticiones con el 80 % frente a 8,8 en press banca**, y 19,0 frente a 14,1 con el 70 % ([Nuzzo et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10933212/)). Con cargas del 60–75 % también se hacen más repeticiones en media sentadilla que en press banca ([Izquierdo et al. 2006](https://pubmed.ncbi.nlm.nih.gov/16944400/)), y lo mismo ocurre en sentadilla completa al 60 % ([Shimano et al. 2006, citado en Marzagao 2026](https://arxiv.org/pdf/2603.17495)). Una ecuación pensada para press banca lee «muchas repeticiones» como «carga ligera respecto al máximo» y por eso infla el 1RM. Aplicada a la media de la prensa (13,1 repeticiones con el 80 %), Epley sobreestima un 15 %.

Los únicos datos completos de una sentadilla con barra lo confirman, con un matiz importante: proceden de una máquina Smith y de jóvenes no entrenados ([Ribeiro et al. 2024](https://journal.iusca.org/index.php/Journal/article/download/327/417)). Los hombres hicieron unas 10 repeticiones con el 80 % y las ecuaciones se desviaron así:

| Ecuación | Sesgo en hombres (~10 repeticiones) |
|---|---|
| Epley | +8,1 % |
| Wathen | +8,7 % |
| Lander | +9,7 % |
| Brzycki | +12,3 % |
| Mayhew | +5,4 % |
| O'Conner | +1,1 % |
| Lombardi | +0,3 % |

Los límites de acuerdo individuales fueron enormes: de +18,6 a −37,0 kg con Epley y de +38,2 a −66,4 kg con Brzycki, frente a +9,3 a −10,7 kg con Lombardi. Las mujeres hicieron menos de 10 repeticiones y todas las ecuaciones quedaron dentro de ±4 %: Epley +1,2 %, Brzycki +0,2 %, Lombardi −3,6 % y O'Conner −4,1 %. Los autores resumen que el sesgo es menor en press banca que en sentadilla. Un trabajo con jugadores universitarios de fútbol americano usó Lombardi para estimar la sentadilla a partir del 80 % ([Brechue y Mayhew 2012, resumen](https://journals.lww.com/nsca-jscr/fulltext/2012/02000/lower_body_work_capacity_and_one_repetition.7.aspx)). Una tesis no revisada por pares encontró que Epley y Brzycki acertaban la sentadilla de jugadores de primera división con un margen de unos 3 kg a partir de un 3RM o un 5RM ([DiStasio 2014](https://opensiuc.lib.siu.edu/cgi/viewcontent.cgi?article=1744&context=gs_rp)). Esa cifra no pudo verificarse. Lo honesto es reconocer el hueco: **no existe ninguna validación revisada por pares para la sentadilla libre con barra en levantadores entrenados** que informe del error por número de repeticiones.

Promediar varias ecuaciones no resuelve el problema. Ningún estudio ha evaluado un promedio, y con los datos publicados la media de las siete fórmulas da un sesgo casi nulo en press banca femenino, pero un **+6,5 % en la sentadilla masculina**, peor que Lombardi sola. Promediar protege frente a elegir mal la ecuación, no gana precisión. La fórmula nueva que depende del peso, ajustada con 303.494 series de una app comercial, mejoró la coherencia interna un 17–22 % en general pero solo un 8 % en press banca con barra. Además nunca se contrastó con 1RM medidos ([Marzagao 2026, preprint](https://arxiv.org/pdf/2603.17495)). No debe ser la opción por defecto.

## En dominadas se levanta el cuerpo entero, no solo el lastre

Todos los estudios que midieron un 1RM de dominadas lo definieron como masa del sistema. En 52 hombres entrenados, el 1RM se calculó «como la suma del peso máximo levantado y la masa corporal»: alguien de 90 kg que sube con 20 kg tiene un 1RM de 110 kg ([Sánchez-Moreno et al. 2017](https://rio.upo.es/entities/publication/aa878d47-664f-4a4d-9e4f-0f1bc4d8ecc1/full)). En universitarios se añadió lastre o contrapeso hasta lograr una sola repetición. El 1RM relativo fue **1,16 veces el peso corporal en hombres y 0,73 en mujeres**, es decir, las mujeres necesitaban de media asistencia para completar una repetición ([Johnson et al. 2009](https://europepmc.org/article/MED/19387371)). Contar repeticiones sin escalar por la masa no refleja la fuerza. En nadadoras de élite, la masa corporal se correlacionó negativamente con las dominadas a peso corporal (r = −0,48), y el producto repeticiones × masa predijo el 1RM en jalón (r = 0,86) mejor que cualquiera de los dos por separado ([Halet et al. 2009](https://pubmed.ncbi.nlm.nih.gov/19620915/)). El riesgo de diseño es real. El mayor análisis de datos de una app excluyó las dominadas porque solo se registraba el lastre, no la resistencia total ([Marzagao 2026](https://arxiv.org/abs/2603.17495)). Algunos conjuntos de datos llaman «1RM» solo al lastre añadido ([Bayonas 2025](https://data.mendeley.com/datasets/yf5xvycdn2/1)). La app debe calcular siempre `sistema = peso corporal + lastre`, con el lastre negativo cuando hay asistencia.

No existe una ecuación de 1RM validada para dominadas, pero los datos de grupo encajan con las curvas genéricas. En los hombres entrenados, el peso corporal suponía el **68,3 ± 7,0 % del 1RM del sistema** y permitía **15,1 ± 4,2 repeticiones**. Los tercios más débil, medio y más fuerte hicieron 11,4, 16,6 y 19,8 repeticiones ([Sánchez-Moreno et al. 2017](https://rio.upo.es/entities/publication/aa878d47-664f-4a4d-9e4f-0f1bc4d8ecc1/full)). Con el 80 % del sistema salieron 8,1 repeticiones en hombres y 10,5 en mujeres ([Johnson et al. 2009](https://europepmc.org/article/MED/19387371)), cifras parecidas a las 8,8 del press banca. Aplicar las ecuaciones a esas medias de grupo da este resultado:

| Ecuación | Error frente al 1RM medido (medias de grupo) |
|---|---|
| Epley | entre +0,6 y +5,7 % |
| Wathen | prácticamente igual que Epley |
| Brzycki | entre +6,6 y +27,0 % |
| Lombardi | entre −3,4 y −18,3 % |

Son errores de grupo; los individuales serán mayores. La evidencia en ejercicios de tracción no es uniforme. En jalón y remo sentado, Mayhew y Wathen *subestimaron* el 1RM entre 2,1 y 6,7 kg a partir de una serie con el 80 % ([Pérez-Castilla et al. 2019](https://read.qxmd.com/read/30741875/validity-of-different-velocity-based-methods-and-repetitions-to-failure-equations-for-predicting-the-1-repetition-maximum-during-2-upper-body-pulling-exercises)). El margen de error, por tanto, es necesario.

El resultado que más entiende un usuario es el **lastre a 1RM**, `e1RM del sistema − peso corporal de hoy`, acompañado de la fuerza relativa, `e1RM del sistema / peso corporal`. Si el valor es negativo, significa «necesitas X kg de asistencia». Los PR deben ordenarse por el e1RM del sistema y no por el lastre. Si no, adelgazar parecería perder fuerza, y subir de peso manteniendo el mismo lastre ocultaría una ganancia real. Las repeticiones altas son normales en dominadas, porque el tercio más fuerte de hombres entrenados promedió casi 20. Pero la dispersión entre personas crece al bajar la carga: pasa de **2,51 repeticiones al 80 % a 4,36 al 60 %** ([Nuzzo et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10933212/)). Lo razonable es estimar con normalidad hasta 10 repeticiones y marcar como «aproximado» el tramo de 11 a 20. Por encima de 20, la app debería guardar un récord de repeticiones en lugar de un e1RM y animar al usuario a añadir lastre hasta quedar en 3–10 repeticiones.

Conviene registrar por separado dominadas pronas y supinas, porque ningún estudio cuantifica su diferencia. También conviene mostrar el estándar técnico de los estudios: desde colgado con brazos extendidos hasta la barbilla por encima de la barra. Las repeticiones con kipping o parciales inflan el recuento. Para las gomas elásticas no hay datos sobre cuánto ayudan a lo largo del recorrido. Para las máquinas de contrapeso, nadie ha comprobado que el número de la placa equivalga a kilos reales de ayuda.

## El peso muerto rumano merece récords por repeticiones, no un 1RM

No existe ningún estudio sobre repeticiones por %1RM ni sobre la validez de las ecuaciones en el peso muerto rumano. El dato más cercano es el peso muerto convencional en 67 universitarios no entrenados. Allí **las siete ecuaciones subestimaron el 1RM una media de 9–14 %** (22,2–33,7 lb), pese a correlaciones altas ([LeSuer et al. 1997, según Eston y Evans 2009](https://pmc.ncbi.nlm.nih.gov/articles/PMC3761544/)). El sesgo va en dirección contraria a la de la sentadilla: el peso muerto se comporta como si salieran menos repeticiones de las que las fórmulas suponen. El análisis de datos de apps más grande incluye expresamente las variantes de peso muerto entre los ejercicios que carecen de ecuaciones validadas ([Marzagao 2026](https://arxiv.org/abs/2603.17495)). Nuzzo solo pudo construir tablas específicas para press banca y prensa de piernas ([Nuzzo et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10933212/)). La velocidad tampoco salva el hueco. En el peso muerto convencional, las ecuaciones generales de velocidad explican el 91–93 % de la varianza del %1RM. Sin embargo, uno de los estudios previos, con solo 11–12 participantes, desaconsejaba usar los perfiles individuales para predecir el 1RM ([estudio carga-velocidad en peso muerto, JSSM 2020](https://www.jssm.org/jssm-19-452.xml-Fulltext)). En diez ejercicios de tren inferior, las predicciones por velocidad erraron entre un 8,6 y un 35,2 % ([Simonsen et al.](https://vbn.aau.dk/da/publications/analyzing-one-repetition-max-predictions-load-velocity-relationsh/)).

Un 1RM de rumano puede medirse, y un estudio de electromiografía con 21 hombres lo hizo ([estudio peso muerto convencional vs rumano](https://pubmed.ncbi.nlm.nih.gov/30662500/)). Aun así es un objetivo débil para una calculadora. El rumano suele entrenarse como accesorio a repeticiones moderadas. Con pocas repeticiones, lo que limita puede ser el agarre o la posición lumbar, y el recorrido lo elige cada uno («hasta que estiran los isquios»), de modo que un «1RM» queda mal estandarizado. Esto es razonamiento propio, no un hallazgo publicado, pero se apoya en la falta total de curvas validadas. La métrica principal defendible es una **tabla de récords por repeticiones**: la mejor carga levantada para exactamente 5, 6, 8, 10, 12 y 15 repeticiones. No necesita ecuación y no puede sesgarse. El e1RM puede conservarse como cifra secundaria de tendencia, calculado solo con series de 10 repeticiones o menos y etiquetado como estimación. Si el sesgo del peso muerto se traslada al rumano, ese e1RM será conservador. Hay dos cosas que conviene evitar: proponer tests de 1RM en rumano y usar el tonelaje de la serie (carga × repeticiones) para elegir la «mejor serie». Ese criterio premia las repeticiones altas: 60 kg × 20 (1.200 kg) superaría a 100 kg × 10 (1.000 kg). Un interruptor de «con straps» evita comparar series limitadas por el agarre con series sin esa limitación.

## Las repeticiones en reserva convierten cualquier serie en una serie al fallo

La escala RPE basada en repeticiones en reserva asigna RPE 10 a 0 repeticiones en reserva, RPE 9 a 1 y así sucesivamente. En sentadilladores experimentados, esa escala se correlacionó fuertemente con la velocidad de la barra (r = −0,88) ([Zourdos et al. 2016](https://openrepository.aut.ac.nz/items/efef3b25-6701-4fb5-bb82-55fcd2a26027/full); [Helms et al. 2016](https://openrepository.aut.ac.nz/items/92cefeac-7c32-44f1-bfbc-f48f4a5dd8cf/full)). La tabla de Mike Tuchscherer (Reactive Training Systems) convierte repeticiones y RPE en %1RM. Es material de entrenador, no de una revista revisada por pares, y su propio autor la presenta como una guía aproximada, más fiable con pocas repeticiones y RPE alto, y no como herramienta para deducir un máximo ([Tuchscherer, EliteFTS](https://www.elitefts.com/education/rate-of-perceived-exertion-rpe)). Su versión en medios puntos se divulga reproducida en webs de entrenamiento ([FitnessVolt](https://fitnessvolt.com/rpe-training/guides/tuchscherer-chart-explained)). Un detalle histórico importa al escribir los textos de ayuda. En la escala original de Tuchscherer, RPE 8 significaba «quedan 2–4», y las tablas modernas lo anclan en exactamente 2 RIR.

La tabla esconde una simplificación muy útil para programar. El valor para `r` repeticiones a RPE `x` es idéntico al de `r + (10 − x)` repeticiones a RPE 10. Por ejemplo, 3 repeticiones a RPE 8 equivalen a 86,3 %, lo mismo que 5 al fallo. Toda la matriz se reduce así a **una sola curva de %1RM frente a repeticiones efectivas** `n = reps + RIR`. Por ejemplo, 100 kg × 5 a RPE 8 da n = 7, que corresponde al 81,1 %, y el e1RM resulta 100 / 0,811 = **123,3 kg**. La curva verificada va de n = 1 (100 %) a n = 10 (73,9 %). Entre 5 y 10 repeticiones prácticamente coincide con la inversa de Epley; entre 1 y 4 queda entre Epley y Brzycki. En 15 powerlifters, el RPE se correlacionó con el %1RM entre r = 0,88 y 0,91 en sentadilla, press banca y peso muerto. El 1RM real se valoró de media en RPE 9,6–9,7, no en 10 ([Helms et al. 2017](https://pubmed.ncbi.nlm.nih.gov/27243918/)). Por tanto, una repetición individual registrada a RPE 9,5 por alguien experimentado suele ser ya un máximo.

La debilidad del método es la autopercepción. Un metaanálisis de 12 estudios y 414 participantes halló que la gente **subestima en 0,95 repeticiones (IC 95 % 0,17–1,73)** lo que le queda, con una heterogeneidad extrema (I² = 97,9 %). La precisión mejora cerca del fallo y en series cortas, y el estado de entrenamiento no la modera ([Halperin et al. 2022](https://pubmed.ncbi.nlm.nih.gov/34542869/)). En 25 hombres entrenados que hicieron sentadilla al 70 % hasta el fallo, el error fue de **2,05 repeticiones cuando creían estar en RPE 9, 3,65 en RPE 7 y 5,15 en RPE 5** ([Zourdos et al. 2021](https://pubmed.ncbi.nlm.nih.gov/30747900/)). Sobre si la experiencia ayuda, la evidencia es mixta. Un estudio vio solo una tendencia a mejorar ([Steele et al. 2017](https://peerj.com/articles/4105)) y otro ningún efecto ([Hackett et al. 2017](https://eld.bl.uk/catalog/100052757032_0x000001)). Llevado a kilos, la pendiente de la curva indica que una repetición de error mueve el porcentaje entre 3,3 y 4,5 puntos cuando n está entre 1 y 3, y entre 2,3 y 2,6 puntos cuando n está entre 6 y 10. Eso supone entre un 2,5 y un 4,5 % de e1RM por cada repetición mal juzgada. En RPE 7, el error típico de 3,65 repeticiones equivale a un 9 %, y por debajo pasa del 12 %. Dos consecuencias para el diseño se siguen de aquí. Como la gente subestima lo que le queda, el e1RM calculado con RIR tiende a quedar **por debajo** del real, que es la dirección segura. Y las valoraciones por debajo de RPE 7 no deben usarse para estimar. Cuando el usuario no indica RPE, lo coherente es suponer que fue al fallo (RIR 0), como hacen todas las ecuaciones, y presentar el resultado como el valor «si fue al fallo». Las series registradas en apps a menudo se quedan cortas del fallo, lo que también desplaza la estimación hacia abajo ([Marzagao 2026](https://arxiv.org/pdf/2603.17495)).

## Una sola curva sirve para estimar y para planificar cargas

La tabla clásica del manual de la NSCA, reproducida por Nuzzo, la fila RPE 10 de Tuchscherer y las inversas de Epley y Brzycki quedan a unos 3 puntos entre sí hasta 10 repeticiones y divergen después ([Nuzzo et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10933212/); [FitnessVolt](https://fitnessvolt.com/rpe-training/guides/tuchscherer-chart-explained)). El metaanálisis de Nuzzo (952 tests, 7.289 personas, 269 estudios) muestra además que en la práctica salen **más repeticiones de las que dicen las tablas** con cargas moderadas: unas 5 con el 90 % y unas 15 con el 70 %, frente a las 4 y 11 de la tabla de la NSCA. Si se interpola entre sus medias de press banca (8,8 repeticiones al 80 % y 14,1 al 70 %), un 12RM real está en torno al 74 %, no en el 67–68 % que dan la NSCA o Tuchscherer. Por eso, a partir de 10 repeticiones, el motor propuesto usa la inversa de Epley, más alta y más realista. Esa elección hace a la vez la estimación más conservadora y la planificación más acertada.

| Reps al fallo | NSCA | Tuchscherer RPE 10 | Epley⁻¹ | Brzycki⁻¹ | **Motor propuesto** |
|---|---|---|---|---|---|
| 1 | 100 | 100 | 100* | 100 | **100** |
| 2 | 95 | 95,5 | 93,8 | 97,2 | **95,5** |
| 3 | 93 | 92,2 | 90,9 | 94,4 | **92,2** |
| 4 | 90 | 89,2 | 88,2 | 91,7 | **89,2** |
| 5 | 87 | 86,3 | 85,7 | 88,9 | **86,3** |
| 6 | 85 | 83,7 | 83,3 | 86,1 | **83,7** |
| 7 | 83 | 81,1 | 81,1 | 83,3 | **81,1** |
| 8 | 80 | 78,6 | 78,9 | 80,6 | **78,6** |
| 9 | 77 | 76,2 | 76,9 | 77,8 | **76,2** |
| 10 | 75 | 73,9 | 75,0 | 75,0 | **73,9** |
| 12 | 67 | 68,0 | 71,4 | 69,4 | **71,4** |
| 15 | 65 | — | 66,7 | 61,1 | **66,7** |

*\*Epley da 96,8 % con 1 repetición; por convención se fuerza a 100. Los valores de Epley y Brzycki y el 68,0 de Tuchscherer a 12 repeticiones (deducido de la equivalencia entre RPE y repeticiones) son cálculos propios.*

Nuzzo también fija el límite de cualquier tabla. La desviación entre personas es de 2,51 repeticiones al 80 % y de 4,36 al 60 %, lo que equivale a unos **±6 % de 1RM al 80 % y más de ±10 % al 60 %**. Esa variación supera la diferencia entre Epley, Brzycki y Tuchscherer. El historial de entrenamiento también desplaza la curva: con cargas del 70–80 %, corredores de fondo hicieron más repeticiones que halterófilos en prensa, pero no con el 90 % ([Richens y Cleather 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC4042664)). Hay una consecuencia de diseño que se deduce de la propia matemática. Si la app usa la misma curva para estimar (`e1RM = carga / pct(n)`) y para prescribir (`carga = e1RM × pct(n)`), el error de la curva se cancela cuando se planifica a un número de repeticiones cercano al de la serie de referencia. Por ejemplo, 100 kg × 5 siempre devuelve 100 kg para 5, sea cual sea la fórmula. El error crece con la distancia entre las repeticiones de la estimación y las de la prescripción. Por eso conviene anclar cada sugerencia de carga en la serie reciente con el n más parecido al objetivo.

Para planificar con RPE, la carga objetivo es `e1RM × pct(reps + 10 − RPE)`. Con el motor propuesto, la matriz queda así (en %1RM):

| Reps | RPE 10 | RPE 9 | RPE 8 | RPE 7 |
|---|---|---|---|---|
| 1 | 100,0 | 95,5 | 92,2 | 89,2 |
| 2 | 95,5 | 92,2 | 89,2 | 86,3 |
| 3 | 92,2 | 89,2 | 86,3 | 83,7 |
| 4 | 89,2 | 86,3 | 83,7 | 81,1 |
| 5 | 86,3 | 83,7 | 81,1 | 78,6 |
| 6 | 83,7 | 81,1 | 78,6 | 76,2 |
| 7 | 81,1 | 78,6 | 76,2 | 73,9 |
| 8 | 78,6 | 76,2 | 73,9 | 72,7† |
| 9 | 76,2 | 73,9 | 72,7† | 71,4† |
| 10 | 73,9 | 72,7† | 71,4† | 69,8† |
| 12 | 71,4† | 69,8† | 68,2† | 66,7† |

*† Casillas con n > 10. Aquí el motor se separa a propósito de la tabla de Tuchscherer, que en las casillas verificadas (n de 11 a 13) da entre 2 y 4,5 puntos menos, para acercarse a los datos de Nuzzo.*

El redondeo a discos tiene una base física clara. El material de competición usa barra de 20 kg (15 kg la femenina de halterofilia), collarines de 2,5 kg y discos de 25, 20, 15, 10, 5 y 2,5 kg, más discos de cambio de 2, 1,5, 1 y 0,5 kg en halterofilia ([IWF](https://iwf.sport/weightlifting_/equipment/)). Un reglamento de powerlifting admite discos de 25 a 1,25 kg ([reglamento de powerlifting de Special Olympics 2024](https://media.specialolympics.org/resources/sports-essentials/sport-rules/Sports-Essentials-Powerlifting-Rules-2024.pdf)), aunque los juegos de competición IPF incluyen además discos de cambio de 0,5 y 0,25 kg ([Eleiko](https://cdn.shopify.com/s/files/1/0262/8157/4456/files/3085758_product-sheet-eleiko-ipf-powerlifting-competition-set-185-kg.pdf)). El salto mínimo es el doble del disco más pequeño disponible: **2,5 kg con discos de 1,25, 1 kg con discos de 0,5 y 0,5 kg con discos de 0,25**. Con saltos de 2,5 kg el error máximo es de ±1,25 kg, es decir, ±1,25 % a 100 kg pero ±2,5 % a 50 kg. En un levantamiento de 50 kg, un salto de 2,5 kg (5 %) equivale aproximadamente a un punto entero de RPE. Por eso los discos fraccionales importan mucho más en press banca y dominadas lastradas que en sentadilla. No se encontró ninguna guía revisada por pares sobre el sentido del redondeo. Redondear al valor alcanzable más cercano, y hacia abajo en objetivos pesados, es una convención práctica.

## Reglas concretas para programar la calculadora

Lo que sigue traduce la evidencia anterior en parámetros. Los topes, la curva de sentadilla y los márgenes son propuestas de diseño derivadas de los datos citados, no métodos validados como tales. Los márgenes de ±4, ±7 y ±10 % salen de combinar el error de las ecuaciones validadas (2,7 % con 5RM, 5,4 % con 10RM y 7–11 % con 20RM en [Reynolds et al. 2006](https://www.unm.edu/~rrobergs/478RMStrengthPrediction.pdf); 9–10,5 % de desviación en [Mayhew et al. 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf)) con el error del RIR: unas 1–1,5 repeticiones cerca del fallo, a 2,5–4 % por repetición. Corresponden aproximadamente a una desviación típica, de modo que unas dos de cada tres estimaciones caerán dentro.

| | Press banca | Sentadilla | Dominadas | Peso muerto rumano |
|---|---|---|---|---|
| Carga de cálculo | barra + discos | barra + discos | peso corporal + lastre (asistencia < 0) | barra + discos |
| Curva | general | general hasta n = 6; media de Epley y Lombardi de 7 a 10 | general | general |
| n máximo para e1RM | 12 | 10 | 20 | 10 |
| Confianza alta (±4 %) | n ≤ 6 y RPE ≥ 9 | n ≤ 6 y RPE ≥ 9 | n ≤ 6 y RPE ≥ 9 | nunca |
| Confianza media (±7 %) | n ≤ 10 y RPE ≥ 8 | n ≤ 6 y RPE 8–8,5 | n ≤ 10 y RPE ≥ 8 | n ≤ 8 y RPE ≥ 8 |
| Confianza baja (±10 %) | n 10,5–12 o RPE 7–7,5 | n 6,5–10 o RPE 7–7,5 | n 10,5–20 o RPE 7–7,5 | n 8,5–10 o RPE 7–7,5 |
| PR principal | e1RM + PR real | e1RM + PR real | e1RM del sistema, lastre a 1RM y récord de repeticiones | tabla de récords por repeticiones; e1RM secundario |

Con RPE por debajo de 7, o con n por encima del tope, no se calcula e1RM: se guarda solo el récord de repeticiones. Sin RPE introducido se asume RPE 10 (RIR 0) y el resultado se etiqueta «si fue al fallo». Los valores de la curva de sentadilla en n = 7, 8, 9 y 10 (81,7, 80,1, 78,6 y 77,2 %) proceden de promediar los multiplicadores de Epley y Lombardi. Con hombres que hacían unas 10 repeticiones, esta media habría reducido el sesgo de Epley de +8 % a aproximadamente +4–5 %, y en mujeres lo dejaría en torno a −1 %.

```js
// %1RM según repeticiones efectivas n = reps + RIR (RIR = 10 − RPE)
// n 1–10: fila RPE 10 de Tuchscherer · n 11: puente lineal · n 12–20: Epley inversa 30/(30+n)
const PCT = {1:100.0, 2:95.5, 3:92.2, 4:89.2, 5:86.3, 6:83.7, 7:81.1, 8:78.6, 9:76.2, 10:73.9,
             11:72.7, 12:71.4, 13:69.8, 14:68.2, 15:66.7, 16:65.2, 17:63.8, 18:62.5, 19:61.2, 20:60.0};
// Sentadilla: para n > 6, media de los multiplicadores de Epley y Lombardi (más conservadora)
const PCT_SENTADILLA = { ...PCT, 7:81.7, 8:80.1, 9:78.6, 10:77.2 };
const N_MAX = { banca: 12, sentadilla: 10, dominadas: 20, rumano: 10 };
const MARGEN = { alta: 0.04, media: 0.07, baja: 0.10 };

function pct(n, tabla) {                       // interpolación lineal; admite medios puntos
  const a = Math.floor(n), b = Math.ceil(n);
  return (a === b ? tabla[a] : tabla[a] + (tabla[b] - tabla[a]) * (n - a)) / 100;
}

function confianza(ej, n, rpe) {
  if (rpe < 8) return 'baja';                  // RPE 7–7.5
  if (ej === 'rumano') return n <= 8 ? 'media' : 'baja';
  if (n <= 6 && rpe >= 9) return 'alta';
  if (ej === 'sentadilla') return n <= 6 ? 'media' : 'baja';
  return n <= 10 ? 'media' : 'baja';
}

// carga: kg en la barra; en dominadas, lastre (negativo si es asistida)
function estimar1RM({ ej, carga, reps, rpe = 10, pesoCorporal = 0, factorPersonal = 1 }) {
  const n = reps + (10 - rpe);
  if (rpe < 7 || n > N_MAX[ej]) return { soloRecordReps: true };
  const sistema = ej === 'dominadas' ? pesoCorporal + carga : carga;
  const tabla = ej === 'sentadilla' ? PCT_SENTADILLA : PCT;
  const base = (reps === 1 && rpe >= 9.5) ? sistema : sistema / pct(n, tabla); // individual ≥ 9,5 = máximo
  const e1rm = Math.round(base * factorPersonal * 2) / 2;                      // mostrar a 0,5 kg
  const conf = confianza(ej, n, rpe);
  const r = {
    e1rm, conf,
    rango: [Math.round(e1rm * (1 - MARGEN[conf])), Math.round(e1rm * (1 + MARGEN[conf]))],
  };
  if (ej === 'dominadas') {
    r.lastreA1RM = +(e1rm - pesoCorporal).toFixed(1);    // < 0 => «necesitas X kg de asistencia»
    r.relativo = +(e1rm / pesoCorporal).toFixed(2);      // p. ej. 1,45 × peso corporal
  }
  return r;
}

function redondear(x, paso, haciaAbajo) {
  const k = x / paso;
  return (haciaAbajo ? Math.floor(k + 1e-9) : Math.round(k)) * paso;
}

// carga para hacer `reps` a un `rpe` dado; paso = 2 × disco más pequeño (2,5 por defecto)
function cargaObjetivo({ ej, e1rm, reps, rpe, pesoCorporal = 0, barra = 20, paso = 2.5 }) {
  const p = pct(reps + (10 - rpe), ej === 'sentadilla' ? PCT_SENTADILLA : PCT);
  const abajo = p >= 0.90;                     // ≥ 90 %: redondear hacia abajo
  const total = e1rm * p;
  if (ej === 'dominadas') return { lastre: redondear(total - pesoCorporal, paso, abajo) };
  return { total: barra + redondear(total - barra, paso, abajo) };
}

function discosPorLado(total, barra = 20, collarines = 0,
                       discos = [25, 20, 15, 10, 5, 2.5, 1.25]) {   // añadir 0.5/0.25 si los tiene
  let resto = (total - barra - collarines) / 2;
  const lado = [];
  for (const d of discos) while (resto >= d - 1e-9) { lado.push(d); resto -= d; }
  return { lado, sobra: +resto.toFixed(2) };   // sobra > 0 => no alcanzable con esos discos
}
```

Algunos ejemplos comprobados con este código. Press banca de 100 kg × 5 a RPE 8: n = 7, e1RM de 123,3 kg (se muestra como 123,5), confianza media, rango de 115 a 132 kg. Con un e1RM de banca de 117 kg, 5 repeticiones a RPE 8 dan 94,9 kg, que se redondean a 95 kg. Una individual a RPE 9 da 111,7 kg, que se redondea hacia abajo a 110 kg: 45 kg por lado, es decir, 25 + 20. Para un usuario de 80 kg, las dominadas salen así:

| Serie | e1RM del sistema | Lastre a 1RM | Relativo | Confianza |
|---|---|---|---|---|
| +20 kg × 5 | 116,0 kg | +36,0 kg | 1,45 | alta |
| peso corporal × 12 | 112,0 kg | +32,0 kg | 1,40 | baja |
| peso corporal × 20 | 133,5 kg | +53,5 kg | 1,67 | baja |
| −20 kg (asistida) × 8 | 76,5 kg | −3,5 kg | 0,96 | media |
| peso corporal × 25 | — | — | — | solo récord de repeticiones |

Partiendo del e1RM de 116 kg, 6 repeticiones a RPE 8 piden un sistema de 91,2 kg, es decir, +10 kg de lastre. En el rumano, con un 8RM de 100 kg, 10 repeticiones a RPE 8 son 100 × 71,4 / 78,6 = 90,8 kg, que se redondean a 90 kg.

Cinco reglas de almacenamiento cierran el diseño:

| Regla | Qué hacer |
|---|---|
| Datos de cada serie | Guardar carga, repeticiones, RPE, variante (prona o supina), un interruptor de straps para el rumano y, en dominadas, el peso corporal del último pesaje en o antes de la fecha de la sesión. |
| PR real separado del estimado | Registrar como «PR real» toda individual a RPE 9,5 o más. El «PR estimado» se corona solo con series de confianza alta o media; si un ejercicio solo tiene series de confianza baja, se muestra su mejor e1RM con la etiqueta «aprox.». |
| Récords por repeticiones en todos los ejercicios | Guardar la mejor carga para 1, 3, 5, 6, 8, 10, 12, 15 y 20 repeticiones. En el rumano es la métrica principal y en dominadas cubre las series de más de 20 repeticiones. |
| Calibración personal | Cuando el usuario registre un PR real, calcular `f = PR real / mejor e1RM de confianza alta o media de los 14 días previos`, actualizar `f = 0,5·f_anterior + 0,5·f_observado`, limitarlo a [0,90, 1,10] y aplicarlo a ese ejercicio. Absorbe la variación individual que ninguna fórmula captura. |
| Sugerencias de carga ancladas | Basar cada sugerencia en la serie reciente cuyo n esté más cerca de las repeticiones objetivo, no en el e1RM máximo histórico. En el rumano: `carga = carga_ancla × pct(n_objetivo) / pct(n_ancla)`. |

## Conclusión

La investigación cambia la pregunta de partida. Elegir entre Epley, Brzycki o Lombardi es un problema de segundo orden, porque por debajo de 6–10 repeticiones todas caben dentro del ±10 % que impone la diferencia entre personas. El trabajo útil está en tres sitios: limitar qué series se aceptan, decir con honestidad cuánto se puede equivocar la cifra y aprender del propio usuario. El sesgo, además, no tiene una sola dirección. Con series largas, las fórmulas inflan la sentadilla, desinflan el peso muerto, aciertan razonablemente en press banca y se pasan ligeramente en dominadas. Una única fórmula global se equivoca de forma distinta en cada ejercicio, y por eso un factor de calibración por ejercicio vale más que cualquier promedio de ecuaciones.

La consecuencia menos evidente es que el 1RM estimado funciona mejor como moneda de cambio interna que como titular. Si se estima y se prescribe con la misma curva, las cargas sugeridas para repeticiones parecidas a las ya hechas son casi inmunes al error de la fórmula. Lo arriesgado es extrapolar de un 12RM a una individual, o al revés. Mostrar el e1RM con su margen, coronar los PR solo con series fiables y respetar los récords por repeticiones allí donde la ciencia no llega (el rumano y las dominadas de más de 20) hace la calculadora más honesta sin hacerla menos útil. Quedan abiertas cuatro lagunas que un futuro ajuste con datos propios de la app podría cerrar: una curva validada para la sentadilla libre en personas entrenadas, cualquier dato sobre el rumano, la diferencia entre dominadas pronas y supinas, y el comportamiento de las dominadas lastradas en mujeres.
