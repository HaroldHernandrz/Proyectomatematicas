const pantallas=document.querySelectorAll(".pantalla");
const enlaces=document.querySelectorAll("nav a");
const btnComenzar=document.getElementById("btnComenzar");

function mostrarPantalla(id){
    pantallas.forEach(pantalla=>{
        pantalla.classList.remove("activa");
    });

    document.getElementById(id).classList.add("activa");
    window.scrollTo(0,0);
}

enlaces.forEach(enlace=>{
    enlace.addEventListener("click",e=>{
        e.preventDefault();
        mostrarPantalla(enlace.dataset.seccion);
    });
});

btnComenzar.addEventListener("click",()=>{
    mostrarPantalla("figuras");
});

const figura=document.getElementById("figura");
const imagenFigura=document.getElementById("imagenFigura");
const informacionFigura=document.getElementById("informacionFigura");
const datosFigura=document.getElementById("datosFigura");
const resultadoFigura=document.getElementById("resultadoFigura");
const procedimientoFigura=document.getElementById("procedimientoFigura");

figura.addEventListener("change",()=>{

    imagenFigura.innerHTML="";
    informacionFigura.innerHTML="";
    datosFigura.innerHTML="";
    resultadoFigura.innerHTML="";
    procedimientoFigura.innerHTML="";

    switch(figura.value){

        case "cuadrado":
            cargarCuadrado();
        break;

        case "rectangulo":
            cargarRectangulo();
        break;

        case "triangulo":
            cargarTriangulo();
        break;

        case "rombo":
            cargarRombo();
        break;

        case "trapecio":
            cargarTrapecio();
        break;

    }

});

const solido=document.getElementById("solido");
const imagenSolido=document.getElementById("imagenSolido");
const informacionSolido=document.getElementById("informacionSolido");
const datosSolido=document.getElementById("datosSolido");
const resultadoSolido=document.getElementById("resultadoSolido");
const procedimientoSolido=document.getElementById("procedimientoSolido");

solido.addEventListener("change",()=>{
    imagenSolido.innerHTML="";
    informacionSolido.innerHTML="";
    datosSolido.innerHTML="";
    resultadoSolido.innerHTML="";
    procedimientoSolido.innerHTML="";

    switch(solido.value){
        case "cubo": cargarCubo(); break;
        case "cilindro": cargarCilindro(); break;
        case "cono": cargarCono(); break;
        case "esfera": cargarEsfera(); break;
        case "prisma": cargarPrisma(); break;
    }

});

const btnCalcularFigura=document.getElementById("calcularFigura");
const btnCalcularSolido=document.getElementById("calcularSolido");

btnCalcularFigura.addEventListener("click",()=>{
    calcularFigura();
});

btnCalcularSolido.addEventListener("click",()=>{
    calcularSolido();
});

function inputHTML(label, id, placeholder="", type="number"){
    return `\n        <label for="${id}">${label}</label>\n        <input type="${type}" id="${id}" placeholder="${placeholder}">\n    `;
}

function format(n){
    if(isNaN(n)) return "--";
    return Number(n).toFixed(2);
}

function cargarCuadrado(){
    imagenFigura.innerHTML = '<img src="img/cuadrado.jpg" alt="Cuadrado"/>';
    informacionFigura.innerHTML = '<p>Un cuadrado tiene 4 lados iguales.</p>';
    datosFigura.innerHTML = inputHTML('Lado (a)','cu_a','Ej: 5');
}

function cargarRectangulo(){
    imagenFigura.innerHTML = '<img src="img/rectangulo.jpg" alt="Rectángulo"/>';
    informacionFigura.innerHTML = '<p>Rectángulo: dos lados iguales por pares.</p>';
    datosFigura.innerHTML = inputHTML('Base (b)','rec_b','Ej: 8') + inputHTML('Altura (h)','rec_h','Ej: 4');
}

function cargarTriangulo(){
    imagenFigura.innerHTML = '<img src="img/triangulo.jpg" alt="Triángulo"/>';
    informacionFigura.innerHTML = '<p>Triángulo: puede requerir base y altura para el área.</p>';
    datosFigura.innerHTML = inputHTML('Base (b)','tri_b','Ej: 6') + inputHTML('Altura (h)','tri_h','Ej: 4') + inputHTML('Lado a','tri_a','Ej: 5') + inputHTML('Lado b','tri_c','Ej: 5') + inputHTML('Lado c','tri_d','Ej: 6');
}

function cargarRombo(){
    imagenFigura.innerHTML = '<img src="img/rombo.jpg" alt="Rombo"/>';
    informacionFigura.innerHTML = '<p>Rombo: área = (d1 · d2) / 2.</p>';
    datosFigura.innerHTML = inputHTML('Diagonal mayor (d1)','rom_d1','Ej: 10') + inputHTML('Diagonal menor (d2)','rom_d2','Ej: 6') + inputHTML('Lado (l)','rom_l','Ej: 5');
}

function cargarTrapecio(){
    imagenFigura.innerHTML = '<img src="img/trapecio.jpg" alt="Trapecio"/>';
    informacionFigura.innerHTML = '<p>Trapecio: dos bases paralelas de distinta longitud.</p>';
    datosFigura.innerHTML = inputHTML('Base mayor (B)','tra_B','Ej: 10') + inputHTML('Base menor (b)','tra_b','Ej: 6') + inputHTML('Altura (h)','tra_h','Ej: 4') + inputHTML('Lado 1','tra_l1','Ej: 5') + inputHTML('Lado 2','tra_l2','Ej: 5');
}

function cargarCubo(){
    imagenSolido.innerHTML = '<img src="img/cubo.jpg" alt="Cubo"/>';
    informacionSolido.innerHTML='<p>Cubo: volumen = a³</p>';
    datosSolido.innerHTML = inputHTML('Lado (a)','cub_a','Ej: 3');
}

function cargarCilindro(){
    imagenSolido.innerHTML = '<img src="img/cilindro.jpg" alt="Cilindro"/>';
    informacionSolido.innerHTML='<p>Cilindro: volumen = π·r²·h</p>';
    datosSolido.innerHTML = inputHTML('Radio (r)','cil_r','Ej: 2') + inputHTML('Altura (h)','cil_h','Ej: 5');
}

function cargarCono(){
    imagenSolido.innerHTML = '<img src="img/cono.jpg" alt="Cono"/>';
    informacionSolido.innerHTML='<p>Cono: volumen = (1/3)·π·r²·h</p>';
    datosSolido.innerHTML = inputHTML('Radio (r)','con_r','Ej: 2') + inputHTML('Altura (h)','con_h','Ej: 6');
}

function cargarEsfera(){
    imagenSolido.innerHTML = '<img src="img/esfera.jpg" alt="Esfera"/>';
    informacionSolido.innerHTML='<p>Esfera: volumen = (4/3)·π·r³</p>';
    datosSolido.innerHTML = inputHTML('Radio (r)','esf_r','Ej: 3');
}

function cargarPrisma(){
    imagenSolido.innerHTML = '<img src="img/prisma.jpg" alt="Prisma"/>';
    informacionSolido.innerHTML='<p>Prisma rectangular: volumen = l·w·h</p>';
    datosSolido.innerHTML = inputHTML('Largo (l)','pri_l','Ej: 4') + inputHTML('Ancho (w)','pri_w','Ej: 3') + inputHTML('Altura (h)','pri_h','Ej: 2');
}

function calcularFigura(){
    const tipo = figura.value;
    let area, perimetro, proc='';

    if(!tipo) return alert('Seleccione una figura');

    switch(tipo){
        case 'cuadrado':{
            const a = parseFloat(document.getElementById('cu_a').value);
            if(isNaN(a) || a<=0) return alert('Ingrese un lado válido');
            area = a*a; perimetro = 4*a;
            proc = `Área = a² = ${a}² = ${format(area)} cm<sup>2</sup>\nPerímetro = 4·a = 4·${a} = ${format(perimetro)} cm`;
        }break;
        case 'rectangulo':{
            const b = parseFloat(document.getElementById('rec_b').value);
            const h = parseFloat(document.getElementById('rec_h').value);
            if(isNaN(b)||isNaN(h)|| b<=0||h<=0) return alert('Ingrese base y altura válidas');
            area = b*h; perimetro = 2*(b+h);
            proc = `Área = b·h = ${b}·${h} = ${format(area)} cm<sup>2</sup>\nPerímetro = 2(b+h) = 2(${b}+${h}) = ${format(perimetro)} cm`;
        }break;
        case 'triangulo':{
            const b = parseFloat(document.getElementById('tri_b').value);
            const h = parseFloat(document.getElementById('tri_h').value);
            const a = parseFloat(document.getElementById('tri_a').value);
            const c = parseFloat(document.getElementById('tri_c').value);
            const d = parseFloat(document.getElementById('tri_d').value);
            if(isNaN(b)||isNaN(h)|| b<=0||h<=0) return alert('Ingrese base y altura válidas');
            area = (b*h)/2;
            if(!isNaN(a)&&!isNaN(c)&&!isNaN(d)) perimetro = a+c+d; else perimetro = NaN;
            proc = `Área = (b·h)/2 = (${b}·${h})/2 = ${format(area)} cm<sup>2</sup>\n` + (isNaN(perimetro)? 'Perímetro: ingrese los 3 lados para calcularlo.' : `Perímetro = a+b+c = ${a}+${c}+${d} = ${format(perimetro)} cm`);
        }break;
        case 'rombo':{
            const d1 = parseFloat(document.getElementById('rom_d1').value);
            const d2 = parseFloat(document.getElementById('rom_d2').value);
            const l = parseFloat(document.getElementById('rom_l').value);
            if(isNaN(d1)||isNaN(d2)|| d1<=0||d2<=0) return alert('Ingrese las diagonales válidas');
            area = (d1*d2)/2; perimetro = isNaN(l)? NaN : 4*l;
            proc = `Área = (d1·d2)/2 = (${d1}·${d2})/2 = ${format(area)} cm<sup>2</sup>\n` + (isNaN(perimetro)? 'Perímetro: ingrese el lado para calcularlo.' : `Perímetro = 4·l = 4·${l} = ${format(perimetro)} cm`);
        }break;
        case 'trapecio':{
            const B = parseFloat(document.getElementById('tra_B').value);
            const b = parseFloat(document.getElementById('tra_b').value);
            const h = parseFloat(document.getElementById('tra_h').value);
            const l1 = parseFloat(document.getElementById('tra_l1').value);
            const l2 = parseFloat(document.getElementById('tra_l2').value);
            if(isNaN(B)||isNaN(b)||isNaN(h)|| B<=0||b<=0||h<=0) return alert('Ingrese las bases y la altura válidas');
            area = ((B+b)/2)*h; perimetro = (isNaN(l1)||isNaN(l2))? NaN : (B+b+l1+l2);
            proc = `Área = ((B+b)/2)·h = ((${B}+${b})/2)·${h} = ${format(area)} cm<sup>2</sup>\n` + (isNaN(perimetro)? 'Perímetro: ingrese ambos lados no paralelos para calcularlo.' : `Perímetro = B+b+l1+l2 = ${B}+${b}+${l1}+${l2} = ${format(perimetro)} cm`) ;
        }break;
    }

    resultadoFigura.innerHTML=`
    <h3>Resultado</h3>
    <p><strong>Área:</strong> ${format(area)} cm<sup>2</sup></p>
    <p><strong>Perímetro:</strong> ${isNaN(perimetro)?'No calculado':format(perimetro)+' cm'}</p>`  ;

    procedimientoFigura.innerHTML=`<h3>Procedimiento</h3>
    <pre>${proc}</pre>`;
}

function calcularSolido(){
    const tipo = solido.value;
    let vol, proc='';
    if(!tipo) return alert('Seleccione un sólido');
    switch(tipo){
        case 'cubo':{
            const a = parseFloat(document.getElementById('cub_a').value);
            if(isNaN(a)||a<=0) return alert('Ingrese un lado válido');
            vol = Math.pow(a,3);
            proc = `V = a³ = ${a}³ = ${format(vol)} cm³`;
        }break;
        case 'cilindro':{
            const r = parseFloat(document.getElementById('cil_r').value);
            const h = parseFloat(document.getElementById('cil_h').value);
            if(isNaN(r)||isNaN(h)|| r<=0||h<=0) return alert('Ingrese radio y altura válidos');
            vol = Math.PI * r * r * h;
            proc = `V = π·r²·h = π·${r}²·${h} = ${format(vol)} cm³`;
        }break;
        case 'cono':{
            const r = parseFloat(document.getElementById('con_r').value);
            const h = parseFloat(document.getElementById('con_h').value);
            if(isNaN(r)||isNaN(h)|| r<=0||h<=0) return alert('Ingrese radio y altura válidos');
            vol = (Math.PI * r * r * h)/3;
            proc = `V = (1/3)·π·r²·h = (1/3)·π·${r}²·${h} = ${format(vol)} cm³`;
        }break;
        case 'esfera':{
            const r = parseFloat(document.getElementById('esf_r').value);
            if(isNaN(r)|| r<=0) return alert('Ingrese un radio válido');
            vol = (4/3) * Math.PI * Math.pow(r,3);
            proc = `V = (4/3)·π·r³ = (4/3)·π·${r}³ = ${format(vol)} cm³`;
        }break;
        case 'prisma':{
            const l = parseFloat(document.getElementById('pri_l').value);
            const w = parseFloat(document.getElementById('pri_w').value);
            const h = parseFloat(document.getElementById('pri_h').value);
            if(isNaN(l)||isNaN(w)||isNaN(h)|| l<=0||w<=0||h<=0) return alert('Ingrese dimensiones válidas');
            vol = l*w*h;
            proc = `V = l·w·h = ${l}·${w}·${h} = ${format(vol)} cm³`;
        }break;
    }

    resultadoSolido.innerHTML = `<strong>Resultado:</strong> Volumen = ${format(vol)} cm<sup>3</sup> `;
    procedimientoSolido.innerHTML = `<pre>${proc}</pre>`;
}

const tFiguras = document.getElementById('irFiguras');
const tSolidos = document.getElementById('irSolidos');
const tAlg = document.getElementById('irAlgoritmo');
const tIrr = document.getElementById('irIrregular');

if(tFiguras) tFiguras.addEventListener('click',()=> mostrarPantalla('figuras'));
if(tSolidos) tSolidos.addEventListener('click',()=> mostrarPantalla('solidos'));
if(tAlg) tAlg.addEventListener('click',()=> mostrarPantalla('algoritmo'));
if(tIrr) tIrr.addEventListener('click',()=> mostrarPantalla('irregular'));


