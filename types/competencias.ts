export interface Competencia {
  id: number;
  nombre: string;
  capacidades: string[];
  desempenos: {
    "3": string[];
    "4": string[];
    "5": string[];
  };
}

export interface Area {
  codigo: string;
  nombre: string;
  competencias: Competencia[];
}

export type RowData = {
  key: number;
  edad: "3" | "4" | "5";
  area: string;
  competencia: string;
  capacidad: string;
  desempeno: string;
  criterios: string;
  evidencia: string;
};
export const areas: Area[] = [
  {
    codigo: "PS",
    nombre: "Personal Social",
    competencias: [
      {
        id: 1,
        nombre: "Construye su identidad",
        capacidades: ["Se valora a sí mismo", "Autorregula sus emociones"],
        desempenos: {
          "3": [
            "Reconoce sus necesidades, sensaciones, intereses y preferencias; las diferencia de las de los otros a través de palabras, acciones, gestos o movimientos.",
            "Se reconoce como miembro de su familia y grupo de aula. Identifica a los integrantes de ambos grupos.",
            "Toma la iniciativa para realizar actividades cotidianas y juegos desde sus intereses. Realiza acciones de cuidado personal, hábitos de alimentación e higiene.",
            "Expresa sus emociones; utiliza para ello gestos, movimientos corporales y palabras. Identifica sus emociones y las que observa en los demás cuando el adulto las nombra.",
            "Busca la compañía y consuelo del adulto en situaciones en las que lo necesita para sentirse seguro. Tolera algunos tiempos de espera anticipados por el adulto.",
          ],
          "4": [
            "Reconoce sus intereses, preferencias y características; las diferencia de las de los otros a través de palabras o acciones, dentro de su familia o grupo de aula.",
            "Se reconoce como miembro de su familia y grupo de aula. Comparte hechos importantes de su historia familiar.",
            "Toma la iniciativa para realizar acciones de cuidado personal, de alimentación e higiene de manera autónoma. Explica la importancia de estos hábitos para su salud. Busca realizar con otros algunas actividades cotidianas y juegos según sus intereses.",
            "Expresa sus emociones; utiliza palabras, gestos y movimientos corporales. Reconoce las emociones en los demás, y muestra su simpatía o trata de ayudar.",
            "Busca la compañía y consuelo del adulto en situaciones en las que lo necesita para sentirse seguro o contenido. Da razón de lo que le sucedió.",
          ],
          "5": [
            "Reconoce sus intereses, preferencias, características físicas y cualidades, las diferencia de las de los otros a través de palabras o acciones.",
            "Participa de diferentes acciones de juego o de la vida cotidiana asumiendo distintos roles, sin hacer distinciones de género.",
            "Se reconoce como parte de su familia, grupo de aula e IE. Comparte hechos y momentos importantes de su historia familiar.",
            "Toma la iniciativa para realizar acciones de cuidado personal, de manera autónoma, y da razón sobre las decisiones que toma. Se organiza con sus compañeros y realiza algunas actividades cotidianas y juegos según sus intereses.",
            "Expresa sus emociones; utiliza palabras, gestos y movimientos corporales e identifica las causas que las originan. Reconoce las emociones de los demás, y muestra su simpatía, desacuerdo o preocupación.",
            "Busca la compañía y consuelo del adulto en situaciones en que lo requiere. Utiliza la palabra para expresar y explicar lo que le sucede. Reconoce los límites establecidos para su seguridad y contención.",
          ],
        },
      },
      {
        id: 2,
        nombre:
          "Convive y participa democráticamente en la búsqueda del bien común",
        capacidades: [
          "Interactúa con todas las personas",
          "Construye normas, y asume acuerdos y leyes.",
          "Participa en acciones que promueven el bienestar común",
        ],
        desempenos: {
          "3": [
            "Se relaciona con adultos y niños de su entorno en diferentes actividades del aula y juega en pequeños grupos.",
            "Participa en actividades grupales poniendo en práctica las normas de convivencia y los límites que conoce.",
            "Colabora en el cuidado del uso de recursos, materiales y espacios compartidos.",
          ],
          "4": [
            "Se relaciona con adultos de su entorno, juega con otros niños y se integra en actividades grupales del aula. Propone ideas de juego y las normas del mismo, sigue las reglas de los demás de acuerdo con sus intereses.",
            "Realiza actividades cotidianas con sus compañeros y se interesa por conocer sus costumbres, así como los lugares de los que proceden. Realiza preguntas acerca de lo que le llamó la atención.",
            "Participa en la construcción colectiva de acuerdos y normas, basados en el respeto y el bienestar de todos, en situaciones que lo afectan o incomodan a él o a alguno de sus compañeros. Muestra, en las actividades que realiza, comportamientos de acuerdo con las normas de convivencia asumidos.",
            "Colabora en actividades colectivas orientadas al cuidado de los recursos, materiales y espacios compartidos.",
          ],
          "5": [
            "Se relaciona con adultos de su entorno, juega con otros niños y se integra en actividades grupales del aula. Propone ideas de juego y sus normas. Se pone de acuerdo con el grupo para elegir un juego y las reglas del mismo.",
            "Realiza actividades cotidianas con sus compañeros, y se interesa por compartir las costumbres de su familia y conocer los lugares de donde proceden. Muestra interés por conocer las costumbres de las familias de sus compañeros. Realiza preguntas para obtener más información.",
            "Participa en la construcción colectiva de acuerdos y normas basadas en el respeto y el bienestar de todos considerando las situaciones que afectan o incomodan a todo el grupo. Muestra en las actividades que realiza comportamientos de acuerdo con las normas de convivencia asumidos.",
            "Asume responsabilidades en su aula para colaborar con el orden, limpieza y bienestar de todos.",
            "Propone y colabora en actividades colectivas –en el nivel de aula e IE– orientadas al cuidado de recursos, materiales y espacios compartidos.",
          ],
        },
      },
      {
        id: 3,
        nombre:
          "Construye su identidad, como persona humana, amada por dios, digna, libre y trascendente, comprendiendo la doctrina de su propia religión, abierto al diálogo con las que le son cercanas.",
        capacidades: [
          "Conoce a Dios y asume su identidad religiosa y espiritual como persona digna, libre y trascendente.",
          "Cultiva y valora las manifestaciones religiosas de su entorno argumentando su fe de manera comprensible y respetuosa ",
        ],
        desempenos: {
          "3": [
            "Reconoce de manera espontánea, a través de sus acciones diarias, el amor y cuidado que le brinda su familia, como un indicio del amor de Dios, y da inicio a acciones como colaborar, saludar, despedirse y agradecer por propia iniciativa.  ",
            "Participa en las prácticas de la confesión religiosa de sus padres y lo comenta a sus compa- ñeros de aula.",
            "Disfruta por iniciativa propia de la naturaleza creada por Dios con amor.",
          ],
          "4": [
            "Expresa, por propia iniciativa, el amor y cuidado que recibe de su entorno (padres, docentes y compañeros) como un indicio del amor de Dios. Lo hace a través de la interacción con los otros, y da inicio a acciones como compartir, ayudar y colaborar. ",
            "Participa en las prácticas de la confesión religiosa de sus padres y lo comenta a sus compañeros de aula y comunidad educativa. ",
            "Participa por iniciativa propia del cuidado de la Creación en el lugar en donde se encuentra.",
          ],
          "5": [
            "Expresa por propia iniciativa el amor y cuidado que recibe de su entorno, como un indicio del amor de Dios. Lo hace a través de la interacción con los otros, al realizar acciones como compartir, ayudar y colaborar.",
            "Participa en las prácticas de la confesión religiosa de sus padres o comunidad como rituales y fiestas, y lo comparte con sus compañeros.  ",
            " Participa del uso responsable de los recursos creados por Dios en su entorno. ",
          ],
        },
      },
    ],
  },
  {
    codigo: "SICO",
    nombre: "Psicomotricidad",
    competencias: [
      {
        id: 1,
        nombre: "Se desenvuelve de manera autónoma a través de su motricidad",
        capacidades: ["Comprende su cuerpo", "Se expresa corporalmente"],
        desempenos: {
          "3": [
            "Realiza acciones y movimientos como correr, saltar desde pequeñas alturas, trepar, rodar, deslizarse –en los que expresa sus emociones– explorando las posibilidades de su cuerpo con relación al espacio, la superficie y los objetos. ",
            "Realiza acciones y movimientos de coordinación óculo-manual y óculo-podal en diferentes situaciones cotidianas y de juego según sus intereses.",
            "Reconoce sus sensaciones corporales, e identifica algunas de las necesidades y cambios en el estado de su cuerpo, como la respiración después de una actividad física. Reconoce las partes de su cuerpo al relacionarlas con sus acciones y nombrarlas espontáneamente en diferentes situaciones cotidianas. Representa su cuerpo (o los de otros) a su manera y utilizando diferentes materiales.",
          ],
          "4": [
            "Realiza acciones y juegos de manera autónoma, como correr, saltar, trepar, rodar, deslizarse, hacer giros, patear y lanzar pelotas, etc. –en los que expresa sus emociones–explorando las posibilidades de su cuerpo con relación al espacio, la superficie y los objetos, regulando su fuerza, velocidad y con cierto control de su equilibrio. ",
            "Realiza acciones y movimientos de coordinación óculo-manual y óculo-podal, acorde con sus necesidades e intereses, y según las características de los objetos o materiales que emplea en diferentes situaciones cotidianas de exploración y juego.",
            "Reconoce sus sensaciones corporales, e identifica las necesidades y cambios en el estado de su cuerpo, como la respiración y sudoración después de una actividad física. Reconoce las partes de su cuerpo al relacionarlas con sus acciones y nombrarlas espontáneamente en diferentes situaciones cotidianas. Representa su cuerpo (o los de otros) a su manera, utilizando diferentes materiales y haciendo evidentes algunas partes, como la cabeza, los brazos, las piernas y algunos elementos del rostro.",
          ],
          "5": [
            "Realiza acciones y juegos de manera autónoma combinando habilidades motrices básicas como correr, saltar, trepar, rodar, deslizarse, hacer giros y volteretas en los que expresa sus emociones– explorando las posibilidades de su cuerpo con relación al espacio, el tiempo, la superficie y los objetos; en estas acciones, muestra predominio y mayor control de un lado de su cuerpo.",
            "Realiza acciones y movimientos de coordinación óculomanual y óculo-podal que requieren mayor precisión. Lo hace en diferentes situaciones cotidianas, de juego o de representación gráfico-plástica, ajustándose a los límites espaciales y a las características de los objetos, materiales y/o herramientas que utilizan, según sus necesidades, intereses y posibilidades.",
            "Reconoce sus sensaciones corporales, e identifica las necesidades y cambios en el estado de su cuerpo, como la respiración y sudoración. Reconoce las partes de su cuerpo al relacionarlas con sus acciones y nombrarlas espontáneamente en diferentes situaciones cotidianas. Representa su cuerpo (o el de otro) a su manera, incorporando más detalles de la figura humana, e incluyendo algunas características propias (cabello corto, largo, lacio, rizado, etc.). ",
          ],
        },
      },
    ],
  },
  {
    codigo: "COMU",
    nombre: "Comunicación",
    competencias: [
      {
        id: 1,
        nombre: "Se comunica oralmente en su lengua materna",
        capacidades: [
          "Obtiene información del texto oral",
          "Infiere e interpreta información del texto oral",
          "Adecúa, organiza y desarrolla el texto de forma coherente y cohesionada",
          "Utiliza recursos no verbales y paraverbales de forma estratégica",
          "Interactúa estratégicamente con distintos interlocutores",
          "Reflexiona y evalúa la forma, el contenido y contexto del texto oral",
        ],
        desempenos: {
          "3": [
            "Expresa sus necesidades, emociones, intereses y da cuenta de algunas experiencias al interactuar con personas de su entorno familiar, escolar o local. Utiliza palabras de uso frecuente, sonrisas, miradas, señas, gestos, movimientos corporales y diversos volúmenes de voz con la intención de lograr su propósito: informar, pedir, convencer o agradecer. ",
            "Participa en conversaciones o escucha cuentos, leyendas y otros relatos de la tradición oral. Formula preguntas sobre lo que le interesa saber o responde a lo que le preguntan.",
            "Recupera información explícita de un texto oral. Menciona el nombre de personas y personajes, sigue indicaciones orales o vuelve a contar con sus propias palabras los sucesos que más le gustaron.",
            "Deduce características de personas, personajes, animales y objetos en anécdotas, cuentos y rimas orales.",
            "Comenta lo que le gusta o le disgusta de personas, personajes, hechos o situaciones de la vida cotidiana a partir de sus experiencias y del contexto en que se desenvuelve.",
          ],
          "4": [
            "Expresa sus necesidades, emociones, intereses y da cuenta de sus experiencias al interactuar con personas de su entorno familiar, escolar o local. Utiliza palabras de uso frecuente, sonrisas, miradas, señas, gestos, movimientos corporales y diversos volúmenes de voz según su interlocutor y propósito: informar, pedir, convencer o agradecer.",
            "Participa en conversaciones o escucha cuentos, leyendas, adivinanzas y otros relatos de la tradición oral. Formula preguntas sobre lo que le interesa saber o lo que no ha comprendido o responde a lo que le preguntan.",
            "Recupera información explícita de un texto oral. Menciona algunos hechos, el nombre de personas y personajes. Sigue indicaciones orales o vuelve a contar con sus propias palabras los sucesos que más le gustaron.",
            "Deduce relaciones de causa-efecto, así como características de personas, personajes, animales y objetos en anécdotas, cuentos, leyendas y rimas orales.",
            "Comenta lo que le gusta o le disgusta de personas, personajes, hechos o situaciones de la vida cotidiana a partir de sus experiencias y del contexto en que se desenvuelve.",
          ],
          "5": [
            "Expresa sus necesidades, emociones, intereses y da cuenta de sus experiencias al interactuar con personas de su entorno familiar, escolar o local. Utiliza palabras de uso frecuente y, estratégicamente, sonrisas, miradas, señas, gestos, movimientos corporales y diversos volúmenes de voz, según su interlocutor y propósito: informar, pedir, convencer, agradecer. Desarrolla sus ideas en torno a un tema, aunque en ocasiones puede salirse de este. Ejemplo: Sergio comenta que las vacas que vio en el paseo del salón eran muy grandes, algunas tenían cachos y olían horrible, mientras se tapa la nariz con su mano”.",
            "Participa en conversaciones, diálogos o escucha cuentos, leyendas, rimas, adivinanzas y otros relatos de la tradición oral. Espera su turno para hablar, escucha mientras su interlocutor habla, pregunta y responde sobre lo que le interesa saber o lo que no ha comprendido con la intención de obtener información.",
            "Recupera información explícita de un texto oral. Menciona algunos hechos y lugares, el nombre de personas y personajes. Sigue indicaciones orales o vuelve a contar con sus propias palabras los sucesos que más le gustaron.",
            "Deduce relaciones de causa-efecto, así como características de personas, personajes, animales y objetos en anécdotas, cuentos, leyendas y rimas orales.",
            "Comenta sobre lo que le gusta o disgusta de personas, personajes, hechos o situaciones de la vida cotidiana dando razones sencillas a partir de sus experiencias y del contexto en que se desenvuelve.",
          ],
        },
      },
      {
        id: 2,
        nombre: "Lee diversos tipos de textos en su lengua materna",
        capacidades: [
          "Obtiene información del texto escrito",
          "Infiere e interpreta información del texto escrito",
          "Reflexiona y evalúa la forma, el contenido y contexto del texto escrito",
        ],
        desempenos: {
          "3": [
            "Identifica características de personas, personajes, animales u objetos a partir de lo que observa en las ilustraciones cuando explora cuentos, etiquetas, carteles, que se presenta en variados soportes.",
            "Dice de qué tratará, cómo continuará o cómo terminará el texto a partir de las ilustraciones o imágenes que observa antes y durante la lectura que realiza (por sí mismo o a través de un adulto).",
            "Comenta las emociones que le generó el texto leído (por sí mismo o a través de un adulto), a partir de sus intereses y experiencias.",
          ],
          "4": [
            "Identifica características de personas, personajes, animales, objetos o acciones a partir de lo que observa en ilustraciones cuando explora cuentos, etiquetas, carteles, que se presentan en variados soportes.",
            "Dice de qué tratará, cómo continuará o cómo terminará el texto a partir de las ilustraciones o imágenes que observa antes y durante la lectura que realiza (por sí mismo o a través de un adulto).",
            "Comenta las emociones que le generó el texto leído (por sí mismo o a través de un adulto), a partir de sus intereses y experiencias.",
          ],
          "5": [
            "Identifica características de personas, personajes, animales, objetos o acciones a partir de lo que observa en las ilustraciones, así como de algunas palabras conocidas por él: su nombre o el de otros, palabras que aparecen frecuentemente en los cuentos, canciones, rondas, rimas, anuncios publicitarios o carteles del aula (calendario, cumpleaños, acuerdos de convivencia) que se presentan en variados soportes.",
            "Dice de qué tratará, cómo continuará o cómo terminará el texto a partir de algunos indicios, como el título, las ilustraciones, palabras, expresiones o sucesos significativos, que observa o escucha antes y durante la lectura que realiza (por sí mismo o a través de un adulto).",
            "Opina dando razones sobre algún aspecto del texto leído (por sí mismo o a través de un adulto), a partir de sus intereses y experiencia.",
          ],
        },
      },
      {
        id: 3,
        nombre: "Escribe diversos tipos de textos en su lengua materna",
        capacidades: [
          "Adecúa el texto a la situación comunicativa",
          "Organiza y desarrolla las ideas de forma coherente y cohesionada",
          "Utiliza convenciones del lenguaje escrito de forma pertinente",
          "Reflexiona y evalúa la forma, el contenido y contexto del texto escrito",
        ],
        desempenos: {
          "3": ["No se evidencian  desempeños en esta edad "],
          "4": [
            "Escribe por propia iniciativa y a su manera sobre lo que le interesa. Utiliza trazos, grafismos u otras formas para expresar sus ideas y emociones a través de una nota, para relatar una vivencia o un cuento.",
          ],
          "5": [
            "Escribe por propia iniciativa y a su manera sobre lo que le interesa: considera a quién le escribirán y para qué lo escribirá; utiliza trazos, grafismos, letras ordenadas de izquierda a derecha y sobre una línea imaginaria para expresar sus ideas o emociones en torno a un tema a través de una nota o carta, para relatar una vivencia o un cuento.  • Revisa el escrito que ha dictado, en función de lo que quiere comunicar.",
          ],
        },
      },
      {
        id: 4,
        nombre: "Crea proyectos desde los lenguajes artísticos",
        capacidades: [
          "Explora y experimenta los lenguajes del arte",
          "Aplica procesos creativos",
          "Socializa sus procesos y proyectos",
        ],
        desempenos: {
          "3": [
            "Explora por iniciativa propia diversos materiales de acuerdo con sus necesidades e intereses. Descubre las posibilidades expresivas de sus movimientos y de los materiales con los que trabaja.",
            "Representa sus ideas acerca de sus vivencias personales usando diferentes lenguajes artísticos (el dibujo, la pintura, la danza o el movimiento, el teatro, la música, los títeres, etc.).",
            "Muestra y comenta de forma espontánea, a compañeros y adultos de su entorno, lo que ha realizado al jugar y crear proyectos a través de los lenguajes artísticos.",
          ],
          "4": [
            "Explora por iniciativa propia diversos materiales de acuerdo con sus necesidades e intereses. Descubre los efectos que se producen al combinar un material con otro.",
            "Representa ideas acerca de sus vivencias personales usando diferentes lenguajes artísticos (el dibujo, la pintura, la danza o el movimiento, el teatro, la música, los títeres, etc.).",
            "Muestra y comenta de forma espontánea a compañeros y adultos de su entorno, lo que ha realizado, al jugar y crear proyectos a través de los lenguajes artísticos.",
          ],
          "5": [
            "Explora de manera individual y/o grupal diversos materiales de acuerdo con sus necesidades e intereses. Descubre los efectos que se producen al combinar un material con otro.",
            "Representa ideas acerca de sus vivencias personales y del contexto en el que se desenvuelve usando diferentes lenguajes artísticos (el dibujo, la pintura, la danza o el movimiento, el teatro, la música, los títeres, etc.).",
            "Muestra sus creaciones y observa las creaciones de otros. Describe lo que ha creado. A solicitud de la docente, manifiesta lo que le gusta de la experiencia, o de su proyecto y del proyecto de otros..",
          ],
        },
      },
    ],
  },
  {
    codigo: "MATE",
    nombre: "Matemática",
    competencias: [
      {
        id: 1,
        nombre: "Resuelve problemas de cantidad",
        capacidades: [
          "Traduce cantidades a expresiones numéricas",
          "Comunica su comprensión sobre los números y las operaciones",
          "Usa estrategias y procedimientos de estimación y cálculo",
        ],
        desempenos: {
          "3": [
            "Establece relaciones entre los objetos de su entorno según sus características perceptuales al comparar y agrupar aquellos objetos similares que le sirven para algún fin, y dejar algunos elementos sueltos.",
            "Usa algunas expresiones que muestran su comprensión acerca de la cantidad, peso y el tiempo –“muchos”, “pocos”, “pesa mucho”, “pesa poco”, “un ratito”– en situaciones cotidianas.",
            "Utiliza el conteo espontáneo en situaciones cotidianas siguiendo un orden no convencional respecto de la serie numérica.",
          ],
          "4": [
            "Establece relaciones entre los objetos de su entorno según sus características perceptuales al comparar y agrupar aquellos objetos similares que le sirven para algún fin, y dejar algunos elementos sueltos.",
            "Realiza seriaciones por tamaño de hasta tres objetos.",
            "Establece correspondencia uno a uno en situaciones cotidianas.",
            "Usa algunas expresiones que muestran su comprensión acerca de la cantidad, el tiempo y el peso –“muchos”, “pocos”, “pesa mucho”, “pesa poco”, “antes” o “después”– en situaciones cotidianas.",
            "Utiliza el conteo hasta 5, en situaciones cotidianas en las que requiere contar, empleando material concreto o su propio cuerpo.",
            "Utiliza los números ordinales “primero”, “segundo” y “tercero” para establecer la posición de un objeto o persona en situaciones cotidianas, empleando, en algunos casos, materiales concreto.",
          ],
          "5": [
            "Establece relaciones entre los objetos de su entorno según sus características perceptuales al comparar y agrupar, y dejar algunos elementos sueltos. El niño dice el criterio que usó para agrupar.",
            "Realiza seriaciones por tamaño, longitud y grosor hasta con cinco objetos.",
            "Establece correspondencia uno a uno en situaciones cotidianas.",
            "Usa diversas expresiones que muestran su comprensión sobre la cantidad, el peso y el tiempo –“muchos”, “pocos”,“ninguno”, “más que”, “menos que”, “pesa más”, “pesa menos”, “ayer”, “hoy” y “mañana”–, en situaciones cotidianas.",
            "Utiliza el conteo hasta 10, en situaciones cotidianas en las que requiere contar, empleando material concreto o su propio cuerpo.",
            "Utiliza los números ordinales “primero”, “segundo”, “tercero”, “cuarto” y “quinto” para establecer el lugar o posición de un objeto o persona, empleando material concreto o su propio cuerpo.",
            "Utiliza el conteo en situaciones cotidianas en las que requiere juntar, agregar o quitar hasta cinco objetos.",
          ],
        },
      },
      {
        id: 2,
        nombre: "Resuelve problemas de forma, movimiento y localización",
        capacidades: [
          "Modela objetos con formas geométricas y sus transformaciones",
          "Comunica su comprensión sobre las formas y relaciones geométricas",
          "Usa estrategias y procedimientos para orientarse en el espacio",
        ],
        desempenos: {
          "3": [
            "Establece relaciones de medida en situaciones cotidianas. Expresa con su cuerpo o mediante algunas acciones cuando algo es grande o pequeño.",
            "Se ubica a sí mismo y ubica objetos en el espacio en el que se encuentra; a partir de ello, organiza sus movimientos y acciones para desplazarse. Utiliza expresiones como “arriba”, “abajo”, “dentro” y “fuera”, que muestran las relaciones que establece entre su cuerpo, el espacio y los objetos que hay en el entorno.",
            "Prueba diferentes formas de resolver una determinada situación relacionada con la ubicación, desplazamiento en el espacio y la construcción de objetos con material concreto.",
          ],
          "4": [
            "Establece relaciones entre las formas de los objetos que están en su entorno.",
            "Establece relaciones de medida en situaciones cotidianas. Expresa con su cuerpo o mediante algunas palabras cuando algo es grande o pequeño.",
            "Se ubica a sí mismo y ubica objetos en el espacio en el que se encuentra; a partir de ello, organiza sus movimientos y acciones para desplazarse. Utiliza expresiones como “arriba”, “abajo”, “dentro”, “fuera”, “delante de”, “detrás de”, “encima”, “debajo”, “hacia adelante” y “hacia atrás”, que muestran las relaciones que establece entre su cuerpo, el espacio y los objetos que hay en el entorno.",
            "Expresa con material concreto y dibujos sus vivencias, en los que muestra relaciones espaciales entre personas y objetos.",
            "Prueba diferente formas de resolver una determinada situación relacionada con la ubicación, desplazamiento en el espacio y la construcción de objetos con material concreto, y elige una para lograr su propósito.",
          ],
          "5": [
            "Establece relaciones, entre las formas de los objetos que están en su entorno y las formas geométricas que conoce, utilizando material concreto.",
            "Establece relaciones de medida en situaciones cotidianas y usa expresiones como “es más largo”, “es más corto”.",
            "Se ubica a sí mismo y ubica objetos en el espacio en el que se encuentra; a partir de ello, organiza sus movimientos y acciones para desplazarse. Establece relaciones espaciales al orientar sus movimientos y acciones al desplazarse, ubicarse y ubicar objetos en situaciones cotidianas. Las expresa con su cuerpo o algunas palabras –como “cerca de” “lejos de”, “al lado de”; “hacia adelante” “hacia atrás”, “hacia un lado”, “hacia el otro lado”– que muestran las relaciones que establece entre su cuerpo, el espacio y los objetos que hay en el entorno.",
            "Expresa con material concreto y dibujos sus vivencias, en los que muestra relaciones espaciales y de medida entre personas y objetos.",
          ],
        },
      },
    ],
  },
  {
    codigo: "CT",
    nombre: "Ciencia y Tecnología",
    competencias: [
      {
        id: 1,
        nombre:
          "Indaga mediante métodos científicos para construir sus conocimientos",
        capacidades: [
          "Problematiza situaciones para hacer indagación",
          "Diseña estrategias para hacer indagación",
          "Genera y registra datos o información",
          "Analiza datos e información",
          "Evalúa y comunica el proceso y resultado de su indagación",
        ],
        desempenos: {
          "3": [
            "Hace preguntas que expresan su curiosidad sobre los objetos, seres vivos, hechos o fenómenos que acontecen en su ambiente. ",
            "Obtiene información sobre las características de los objetos y materiales que explora a través de sus sentidos. Usa algunos objetos y herramientas en su exploración.",
            "Comunica los descubrimientos que hace cuando explora. Utiliza gestos o señas, movimientos corporales o lo hace oralmente.",
          ],
          "4": [
            "Hace preguntas que expresan su curiosidad sobre los objetos, seres vivos, hechos o fenómenos que acontecen en su ambiente; y, al responder, da a conocer lo que sabe acerca de ellos.",
            "Propone acciones, y el uso de materiales e instrumentos para buscar información del objeto, ser vivo o hecho de interés que le genera interrogantes.",
            "Obtiene información sobre las características de los objetos, seres vivos o fenómenos naturales que observa y/o explora, y establece relaciones entre ellos. Registra la información de diferentes formas (dibujos, fotos, modelados).",
            "Compara su respuesta inicial con respecto al objeto, ser vivo o hecho de interés, con la información obtenida posteriormente.",
            "Comunica las acciones que realizó para obtener información y comparte sus resultados. Utiliza sus registros (dibujos, fotos u otras formas de representación, como el modelado) o lo hace verbalmente.",
          ],
          "5": [
            "Hace preguntas que expresan su curiosidad sobre los objetos, seres vivos, hechos o fenómenos que acontecen en su ambiente; da a conocer lo que sabe y las ideas 33 que tiene acerca de ellos. Plantea posibles explicaciones y/o alternativas de solución frente a una pregunta o situación problemática.",
            "Propone acciones, y el uso de materiales e instrumentos para buscar información del objeto, ser vivo o hecho de interés que genera interrogantes, o para resolver un problema planteado.",
            "Obtiene información sobre las características de los objetos, seres vivos, hechos y fenómenos de la naturaleza, y establece relaciones entre ellos a través de la observación, experimentación y otras fuentes proporcionadas (libros, noticias, videos, imágenes, entrevistas). Describe sus características, necesidades, funciones, relaciones o cambios en su apariencia física. Registra la información de diferentes formas (con fotos, dibujos, modelado o de acuerdo con su nivel de escritura).",
            "Compara sus explicaciones y predicciones con los datos e información que ha obtenido, y participa en la construcción de las conclusiones.",
            "Comunica –de manera verbal, a través de dibujos, fotos, modelado o según su nivel de escritura– las acciones que realizó para obtener información. Comparte sus resultados y lo que aprendió.",
          ],
        },
      },
    ],
  },
];
