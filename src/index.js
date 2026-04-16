
const taskInput     = document.querySelector('#task-input');
const btnAdd        = document.querySelector('#btn-add');
const taskList      = document.querySelector('#task-list');
const emptyState    = document.querySelector('#empty-state');
const errorMsg      = document.querySelector('#error-msg');
const inputWrapper  = document.querySelector('#input-wrapper');
const btnClearDone  = document.querySelector('#btn-clear-done');
const filterBtns    = document.querySelectorAll('.filter-btn');
const countPending  = document.querySelector('#count-pending');
const countDone     = document.querySelector('#count-done');
const countTotal    = document.querySelector('#count-total');
const template      = document.querySelector('#task-template');


let activeFilter = 'all';

function agregarTarea() {
  const texto = taskInput.value.trim();


  if (!texto) {
    mostrarError('⚠ No se puede agregar una tarea vacía');
    return;
  }

  const clone = template.content.cloneNode(true);
  const li = clone.querySelector('.task-item');


  const spanTexto = li.querySelector('.task-text');
  spanTexto.textContent = texto;

  
  li.setAttribute('data-done', 'false');


  const btnCheck = li.querySelector('.task-check');
  btnCheck.addEventListener('click', () => toggleDone(li));


  const btnDelete = li.querySelector('.task-delete');
  btnDelete.addEventListener('click', () => eliminarTarea(li));


  taskList.append(li);


  taskInput.value = '';
  limpiarError();

 
  aplicarFiltroAItem(li);


  actualizarContadores();
  actualizarEstadoVacio();
}


function toggleDone(li) {
  const isDone = li.getAttribute('data-done') === 'true';


  li.setAttribute('data-done', String(!isDone));
  li.classList.toggle('done-item', !isDone);

  const metaLabel = li.querySelector('.task-method');
  metaLabel.textContent = !isDone ? '.classList.add()' : '.textContent';


  aplicarFiltroAItem(li);

  actualizarContadores();
}


function eliminarTarea(li) {
  li.classList.add('removing');

  setTimeout(() => {
    li.remove();
    actualizarContadores();
    actualizarEstadoVacio();
  }, 250); // mismo tiempo que tu transición
}


function limpiarCompletadas() {
  const doneTasks = taskList.querySelectorAll('[data-done="true"]');
  doneTasks.forEach(li => eliminarTarea(li));
}


function actualizarContadores() {
  const todas      = taskList.querySelectorAll('.task-item');
  const completadas = taskList.querySelectorAll('[data-done="true"]');
  const pendientes  = todas.length - completadas.length;

  animarNumero(countPending, pendientes);
  animarNumero(countDone,    completadas.length);
  animarNumero(countTotal,   todas.length);
}

function animarNumero(el, nuevoValor) {
  const valorActual = parseInt(el.textContent, 10);
  if (valorActual === nuevoValor) return;

  el.textContent = nuevoValor;


  el.classList.remove('bump');

  void el.offsetWidth;
  el.classList.add('bump');
  el.addEventListener('animationend', () => el.classList.remove('bump'), { once: true });
}


function actualizarEstadoVacio() {
  const hayTareas = taskList.querySelector('.task-item') !== null;
  emptyState.classList.toggle('visible', !hayTareas);
}


function aplicarFiltro(filtro) {
  activeFilter = filtro;
  const items = taskList.querySelectorAll('.task-item');
  items.forEach(li => aplicarFiltroAItem(li));
}

function aplicarFiltroAItem(li) {
  const isDone = li.getAttribute('data-done') === 'true';
  let visible = true;

  if (activeFilter === 'pending')  visible = !isDone;
  if (activeFilter === 'done')     visible = isDone;


  li.style.display = visible ? '' : 'none';
}


function mostrarError(mensaje) {
  errorMsg.textContent = mensaje;
  errorMsg.classList.add('visible');

  inputWrapper.classList.add('error');
  inputWrapper.addEventListener('animationend', () => {
    inputWrapper.classList.remove('error');
  }, { once: true });

  taskInput.focus();
}

function limpiarError() {
  errorMsg.textContent = '';
  errorMsg.classList.remove('visible');
}



btnAdd.addEventListener('click', agregarTarea);


taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') agregarTarea();
});


taskInput.addEventListener('input', () => {
  if (taskInput.value.trim()) limpiarError();
});


filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    aplicarFiltro(btn.dataset.filter);
  });
});


btnClearDone.addEventListener('click', limpiarCompletadas);


actualizarEstadoVacio();
actualizarContadores();
taskInput.focus();