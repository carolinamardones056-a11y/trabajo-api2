 class GhibliAPI {
      constructor(baseUrl = "https://ghibliapi.vercel.app/films") {
        this.baseUrl = baseUrl;
        this.cache = null; 
      }

      async getFilms() {
        if (this.cache) return this.cache;

        const res = await fetch(this.baseUrl);
        if (!res.ok) throw new Error("Error al obtener films");

        const data = await res.json();
        this.cache = data;
        return data;
      }

    
      async listarTitulosYDirectores() {
        const peliculas = await this.getFilms();
        const salida = peliculas.map(p => ({
          title: p.title,
          director: p.director
        }));

        console.table(salida);
        return salida.map(x => `${x.title} - Director: ${x.director}`).join("\n");
      }

      async listarTitulosYAnio() {
        const peliculas = await this.getFilms();
        const salida = peliculas.map(p => ({
          title: p.title,
          release_date: p.release_date
        }));

        console.table(salida);
        return salida.map(x => `${x.title} - Año: ${x.release_date}`).join("\n");
      }

      async filtrarPorAnio() {
        const anio = parseInt(prompt("Ingrese un año (YYYY):"), 10);

        if (Number.isNaN(anio)) {
          console.warn("Año inválido");
          return "⚠️ Año inválido.";
        }

        const peliculas = await this.getFilms();
        const filtradas = peliculas.filter(p => parseInt(p.release_date, 10) === anio);

        if (filtradas.length === 0) {
          return `No hay películas del año ${anio}.`;
        }

        console.table(filtradas.map(p => ({ title: p.title, release_date: p.release_date })));
        return filtradas.map(p => `${p.title} (${p.release_date})`).join("\n");
      }

 
      async listarTitulosYDescripcion() {
        const peliculas = await this.getFilms();
        const salida = peliculas.map(p => ({
          title: p.title,
          description: p.description
        }));

        console.log("Títulos y descripción:", salida);
        return salida.map(x => `${x.title}\n- ${x.description}\n`).join("\n");
      }

   
      async listarIds() {
        const peliculas = await this.getFilms();
        const ids = peliculas.map(p => p.id);

        console.log("IDs:", ids);
        return ids.join("\n");
      }
    }


    const api = new GhibliAPI();
    const salidaEl = document.getElementById("salida");

    function imprimir(texto) {
      salidaEl.textContent = texto;
    }

    async function ejecutar(metodo) {
      try {
        const resultado = await metodo();
        imprimir(resultado);
      } catch (e) {
        console.error(e.message);
        imprimir("❌ Error: " + e.message);
      }
    }

    document.getElementById("btn1").addEventListener("click", () => ejecutar(() => api.listarTitulosYDirectores()));
    document.getElementById("btn2").addEventListener("click", () => ejecutar(() => api.listarTitulosYAnio()));
    document.getElementById("btn3").addEventListener("click", () => ejecutar(() => api.filtrarPorAnio()));
    document.getElementById("btn4").addEventListener("click", () => ejecutar(() => api.listarTitulosYDescripcion()));
    document.getElementById("btn5").addEventListener("click", () => ejecutar(() => api.listarIds()));

    document.getElementById("btnClear").addEventListener("click", () => {
      imprimir("Salida aquí...");
      console.clear();
    });