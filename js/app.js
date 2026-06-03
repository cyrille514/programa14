//  PRIMERO SE ENLAZAN LAS CLASES (MOLDES)

class ValidadorNombre {
    constructor() {
        // Expresión regular Unicode (u) estricta: Solo letras y apóstrofes. Cero espacios.
        this.patronEstricto = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ']+$/u;
    }

    // FUNCIÓN FLECHA: Valida la cadena de texto y devuelve verdadero (true) o falso (false)
    comprobarTexto = (cadena) => {
        // .trim() elimina los espacios vacíos accidentales que puedan quedar en los extremos externos
        const textoLimpio = cadena.trim();
        
        // .test() verifica si cumple estrictamente con la regla sin espacios
        return this.patronEstricto.test(textoLimpio);
    };
}
// Objeto global vacío para resguardar las referencias con nombre de las funciones flecha de escucha
const accionesValidador = {};

const activarEcosistemaValidador = (validador) => {
    const formulario = document.getElementById("validador-form");
    const inputNombre = document.getElementById("input-nombre");
    const boxResultado = document.getElementById("resultado-validacion");
    const txtResultado = document.getElementById("texto-validacion");

    if (!formulario || !inputNombre || !boxResultado || !txtResultado) return;

    // A. ESCUCHADOR NATIVO 'input': Limpia y oculta el panel de alertas en tiempo real mientras el usuario escribe
    inputNombre.addEventListener("input", () => {
        boxResultado.className = "hidden";
        txtResultado.textContent = "";
    });

    // B. FUNCIÓN FLECHA CON NOMBRE: Procesa la validación al enviar el formulario
    accionesValidador.ejecutarVerificacion = (evento) => {
        // Frenar el reinicio automático del navegador en smartphones y pantallas móviles
        evento.preventDefault();

        // Extraer el valor original del cuadro de texto escrito por el usuario
        const textoIngresado = inputNombre.value;

        // Validación UX: Si el usuario presiona el botón con el cuadro totalmente vacío
        if (textoIngresado.trim() === "") {
            txtResultado.textContent = "⚠️ Por favor, introduce un texto para verificar.";
            boxResultado.className = "mt-8 p-5 rounded-2xl border-4 bg-amber-50 border-amber-200 block animate-fade-in";
            txtResultado.className = "text-lg sm:text-xl font-black text-center text-amber-800";
            return;
        }

        // Ejecutar el método de comprobación de la clase pasando el texto original
        const esNombreValido = validador.comprobarTexto(textoIngresado);

        // C. RENDERIZADO DE ALTO CONTRASTE PANORÁMICO: Aplica estilos gigantes (Verde = verdadero, Rojo = falso)
        if (esNombreValido) {
            txtResultado.textContent = `verdadero | "${textoIngresado}" es un nombre válido.`;
            boxResultado.className = "mt-8 p-5 rounded-2xl border-4 bg-emerald-50 border-emerald-200 block animate-fade-in";
            txtResultado.className = "text-xl sm:text-2xl font-black text-center text-emerald-800";
        } else {
            txtResultado.textContent = `falso | "${textoIngresado}" contiene espacios, números o caracteres inválidos.`;
            boxResultado.className = "mt-8 p-5 rounded-2xl border-4 bg-red-50 border-red-200 block animate-fade-in";
            txtResultado.className = "text-xl sm:text-2xl font-black text-center text-red-800";
        }
    };

    // D. ESCUCHADOR NATIVO 'submit': Captura de forma independiente el envío del formulario
    formulario.addEventListener("submit", accionesValidador.ejecutarVerificacion);
};

//  DISPARADOR GLOBAL (ESCUCHADOR NATIVO DE ARRANQUE)

document.addEventListener("DOMContentLoaded", () => {
    // Fabricamos la instancia real del objeto usando el Molde del Bloque 1
    const miValidadorEstricto = new ValidadorNombre();

    // Lanzar las operaciones de escucha inyectando el objeto creado
    activarEcosistemaValidador(miValidadorEstricto);
});
