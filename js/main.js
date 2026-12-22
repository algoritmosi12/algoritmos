import consignas from "./consignas.js";
import Swal from '../node_modules/sweetalert2/dist/sweetalert2.esm.all.js'
const divSolucion = document.getElementById("divSolucion");
const form = document.getElementById("form");
const consigna = document.getElementById("consigna");
const solucion = document.getElementById("solucion");
hljs.highlightAll();
form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.ejercicio.value) {
        Swal.fire({
            title:"Elija un número de ejercicio",
            confirmButtonColor: "#988383",
            background: "#f8adad",


        });
    } else {
        solucion.removeAttribute('data-highlighted');
        solucion.className = `language-javascript p-3`;
        form.ejercicio.max = consignas.length;
        let num = parseInt(form.ejercicio.value) - 1;
        consigna.innerHTML = `<strong>Consigna:</strong> ${consignas[num].consigna} `
        divSolucion.hidden =false;
        solucion.textContent = consignas[num].solucion
        hljs.highlightElement(solucion);
    }
});