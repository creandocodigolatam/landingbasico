const cursos = [
  { nombre: 'HTML Básico', categoria: 'programacion' },
  { nombre: 'CSS Intermedio', categoria: 'diseño' },
  { nombre: 'JavaScript Avanzado', categoria: 'programacion' },
  { nombre: 'Diseño UX', categoria: 'diseño' }
];


const cursosGrid = document.getElementById('cursos-grid'); 
const filtros = document.querySelectorAll('.filtro');      


function mostrarCursos(filtro) {
  cursosGrid.innerHTML = ''; 

   // si el filtro es todos 
  const filtrados = filtro === 'todos'
    ? cursos
    : cursos.filter(c => c.categoria === filtro);

  // crear elementos html para cada curso y se agregan al DOM
  filtrados.forEach(curso => {
    const div = document.createElement('div');
    div.className = 'curso';
    div.textContent = curso.nombre;
    cursosGrid.appendChild(div);  
  });
}


filtros.forEach(boton => {
  boton.addEventListener('click', () => {
    mostrarCursos(boton.dataset.categoria); 
  });
});


mostrarCursos('todos');


let index = 0;
setInterval(()=>{
    const slides = document.querySelectorAll('.slide');

    slides.forEach(s => s.classList.remove('activo'));

    index = (index +1) % slides.length;
    slides[index].classList.add('activo');
}, 3000)


// contador

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            document.querySelectorAll('.numero').forEach(el =>{
                const objetivo= +el.dataset.num;
                let actual =0;
                const paso = objetivo / 100;

                const intervalo = setInterval(()=>{
                    actual += paso;
                    if(actual>= objetivo) {
                        el.textContent = objetivo;
                        clearInterval(intervalo);
                    }else {
                        el.textContent = Math.floor(actual);
                    }
                },30);
            })
        }
    })
}, {threshold: 0.5});

observer.observe(document.getElementById('contador'));


document.querySelectorAll('.faq-pregunta').forEach(btn => {
    btn.addEventListener('click', () =>{
        btn.parentElement.classList.toggle('active')
    });
});

document.getElementById('formulario').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Formulario guardado con éxito');
});