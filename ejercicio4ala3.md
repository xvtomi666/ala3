# APLICANDO LO APRENDIDO 3

## Ejercicio 2 - ALA3

En este ejercicio apliqué el concepto de **modularización**, lo cual se puede observar dentro del módulo `operaciones.ts` de la calculadora.  
Siguiendo las reglas del **tipado fuerte de TypeScript**, **encapsulé** las funciones correspondientes a cada operador matemático (suma, resta, multiplicación y división).  

Además, utilicé el principio de **abstracción** dentro del archivo principal (`index.ts`), ya que el usuario no interactúa directamente con la lógica interna de las funciones, sino que únicamente ve las operaciones disponibles y pasa los valores necesarios como argumentos.  
De esta forma, el código se mantiene **ordenado, legible y seguro**, cumpliendo los principios básicos de la Programación Orientada a Objetos.

---

## Ejercicio 3 - ALA3

En este ejercicio implementé la **Programación Orientada a Objetos basada en prototipos**, característica propia de JavaScript.  

Apliqué las siguientes características de la OOP:

### Encapsulamiento
Cada función y propiedad está contenida dentro del prototipo `Tarea`. Esto permite proteger la estructura interna y evitar accesos directos desde el exterior.

### Herencia (prototípica)
Los métodos fueron definidos mediante `Tarea.prototype`, permitiendo que todas las instancias de tareas compartan las mismas funciones sin duplicar código.

### Abstracción
Se puede observar especialmente en la función `mostrarDetalles()` y en el menú principal (`ToDoList.js`), donde el usuario interactúa con un sistema simple de opciones sin conocer la implementación interna del código.  
Dentro del bucle `do-while` y el `switch-case`, se aplican llamadas a métodos abstractos, simplificando la experiencia de uso.

### Polimorfismo
Lo implementé en los métodos compartidos, como `mostrar()`, que es utilizado en distintos contextos dentro de la estructura de tareas y en las enumeraciones `ESTADO` y `DIFICULTAD`.  
Este método adopta diferentes comportamientos según el contexto en el que se use (por ejemplo, al mostrar detalles o listar tareas).

### Modularización
Fue un aspecto clave en este ejercicio. Separé el código en distintos módulos (`tareastruct.js`, `funciones.js`, `enums.js`, `ToDoList.js`), lo que facilita la lectura, mantenimiento y reutilización del código.  
En comparación con el *Aplicando lo Aprendido 1*, la modularización fue más profunda y organizada.

---

## Características no implementadas

No utilicé **clases tradicionales** ni **interfaces explícitas**, ya que el objetivo del ejercicio era practicar la POO mediante **prototipos y módulos**.  
Considero que no era necesario aplicar clases, dado que el enfoque prototípico cumple la misma función dentro del paradigma de JavaScript, permitiendo representar la herencia y el comportamiento compartido de forma más directa y didáctica.

---

## Conclusión

A lo largo de ambos ejercicios se aplicaron los principios fundamentales de la Programación Orientada a Objetos:  
**encapsulamiento, abstracción, herencia, polimorfismo y modularización.**  

Mientras que en el Ejercicio 2 estos principios se aplicaron en un contexto más funcional y tipado (TypeScript), en el Ejercicio 3 se abordaron desde una perspectiva más estructurada y dinámica mediante **prototipos y modularización**, demostrando cómo ambos lenguajes pueden expresar los mismos conceptos de la OOP con enfoques distintos.
