const readline = require("readline");

const palabrasConPistas = [
  {
    palabra: "ELEFANTE",
    pistas: [
      "Es un animal",
      "Tiene una trompa larga",
      "Es el animal terrestre más grande",
      "Vive en África y Asia",
      "Tiene grandes orejas y colmillos",
    ],
  },
  {
    palabra: "GUITARRA",
    pistas: [
      "Es un objeto",
      "Se usa para hacer música",
      "Tiene cuerdas",
      "Puede ser eléctrica o acústica",
      "Tiene 6 cuerdas normalmente",
    ],
  },
  {
    palabra: "PIRAMIDE",
    pistas: [
      "Es una construcción",
      "Tiene forma geométrica",
      "Fue construida hace miles de años",
      "Se encuentra en Egipto",
      "Es la tumba de los faraones",
    ],
  },
  {
    palabra: "DINOSAURIO",
    pistas: [
      "Es un ser vivo",
      "Ya no existe en la actualidad",
      "Vivió hace millones de años",
      "Algunos eran carnívoros y otros herbívoros",
      "El más famoso es el Tiranosaurio Rex",
    ],
  },
  {
    palabra: "CHOCOLATE",
    pistas: [
      "Es comestible",
      "Es dulce",
      "Se obtiene de una planta tropical",
      "Viene del cacao",
      "Puede ser negro, con leche o blanco",
    ],
  },
];

class JuegoAdivinanzas {
  constructor() {
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    this.palabraActual = null;
    this.pistasMostradas = 0;
    this.intentos = 0;
    this.puntos = 2000;
    this.juegoTerminado = false;
  }

  seleccionarPalabraAleatoria() {
    const indice = Math.floor(Math.random() * palabrasConPistas.length);
    this.palabraActual = palabrasConPistas[indice];
    this.pistasMostradas = 0;
    this.intentos = 0;
  }

  mostrarBienvenida() {
    console.log("\n╔═══════════════════════════════════════════════╗");
    console.log("║   🎮 JUEGO DE ADIVINANZAS CON PISTAS 🎮      ║");
    console.log("╚═══════════════════════════════════════════════╝\n");
    console.log("📋 INSTRUCCIONES:");
    console.log("  • Recibirás pistas progresivas");
    console.log("  • Escribe tu respuesta cuando creas saberla");
    console.log('  • Escribe "pista" para recibir otra pista');
    console.log('  • Escribe "salir" para terminar el juego\n');
    console.log("💯 PUNTUACIÓN:");
    console.log("  • 1 pista: 100 puntos");
    console.log("  • 2 pistas: 80 puntos");
    console.log("  • 3 pistas: 60 puntos");
    console.log("  • 4 pistas: 40 puntos");
    console.log("  • 5 pistas: 20 puntos\n");
    console.log("─────────────────────────────────────────────────\n");
  }

  mostrarPista() {
    if (this.pistasMostradas < this.palabraActual.pistas.length) {
      const pista = this.palabraActual.pistas[this.pistasMostradas];
      console.log(`\n💡 Pista ${this.pistasMostradas + 1}: ${pista}\n`);
      this.pistasMostradas++;

      if (this.pistasMostradas === this.palabraActual.pistas.length) {
        console.log("⚠️  ¡No quedan más pistas!\n");
      }
    } else {
      console.log("\n⚠️  Ya has visto todas las pistas disponibles.\n");
    }
  }

  calcularPuntos() {
    const pistasUsadas = this.pistasMostradas;
    const puntosBase = 20 * pistasUsadas;

    return this.puntos - puntosBase;
  }

  verificarRespuesta(respuesta) {
    this.intentos++;
    const respuestaNormalizada = respuesta.trim().toUpperCase();
    const palabraSecreta = this.palabraActual.palabra.toUpperCase();

    if (respuestaNormalizada === palabraSecreta) {
      const puntosGanados = this.calcularPuntos();
      this.puntos += puntosGanados;

      console.log("\n✨════════════════════════════════════════✨");
      console.log(`   🎉 ¡CORRECTO! La palabra era: ${palabraSecreta}`);
      console.log(`   📊 Pistas usadas: ${this.pistasMostradas}`);
      console.log(`   🎯 Intentos: ${this.intentos}`);
      console.log(`   ➕ Puntos ganados: ${puntosGanados}`);
      console.log(`   💰 Puntos totales: ${this.puntos}`);
      console.log("✨════════════════════════════════════════✨\n");

      return true;
    } else {
      console.log(
        `\n❌ Incorrecto. "${respuesta}" no es la palabra correcta.\n`,
      );
      return false;
    }
  }

  preguntarJugarOtraVez() {
    this.rl.question("¿Quieres jugar otra ronda? (si/no): ", (respuesta) => {
      if (respuesta.toLowerCase() === "si" || respuesta.toLowerCase() === "s") {
        this.iniciarRonda();
      } else {
        this.finalizarJuego();
      }
    });
  }

  iniciarRonda() {
    this.seleccionarPalabraAleatoria();
    console.log("\n🎯 Nueva ronda iniciada!\n");
    this.mostrarPista();
    this.jugar();
  }

  jugar() {
    this.rl.question(
      'Tu respuesta (o "pista" para más ayuda, "salir" para terminar): ',
      (respuesta) => {
        const respuestaLower = respuesta.toLowerCase().trim();

        if (respuestaLower === "salir") {
          this.finalizarJuego();
          return;
        }

        if (respuestaLower === "pista") {
          if (this.pistasMostradas === 0) {
            console.log(
              "\n⚠️  Ya tienes la primera pista. Intenta adivinar o pide otra pista.\n",
            );
            this.jugar();
          } else if (this.pistasMostradas < this.palabraActual.pistas.length) {
            this.mostrarPista();
            this.jugar();
          } else {
            console.log(
              "\n⚠️  No hay más pistas disponibles. ¡Intenta adivinar!\n",
            );
            this.jugar();
          }

          console.log(this.calcularPuntos() + "\n⚠️  Puntos!\n" + this.puntos);
          return;
        }

        if (respuesta.trim() === "") {
          console.log("\n⚠️  Por favor escribe una respuesta.\n");
          this.jugar();
          return;
        }

        const esCorrecta = this.verificarRespuesta(respuesta);

        if (esCorrecta) {
          this.preguntarJugarOtraVez();
        } else {
          this.jugar();
        }
      },
    );
  }

  finalizarJuego() {
    console.log("\n╔═══════════════════════════════════════════════╗");
    console.log("║          🏁 FIN DEL JUEGO 🏁                 ║");
    console.log("╚═══════════════════════════════════════════════╝");
    console.log(`\n   🏆 Puntuación final: ${this.puntos} puntos\n`);
    console.log("   ¡Gracias por jugar! 👋\n");
    this.rl.close();
  }

  iniciar() {
    this.mostrarBienvenida();
    this.iniciarRonda();
  }
}

const juego = new JuegoAdivinanzas();
juego.iniciar();
