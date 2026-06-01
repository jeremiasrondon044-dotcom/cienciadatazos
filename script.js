
const data=[
{cat:'Espacio',title:'Venus y su extraño día',text:'Un día venusiano dura más que su año.'},
{cat:'Historia',title:'La Torre Eiffel temporal',text:'Originalmente iba a desmontarse.'},
{cat:'Tecnología',title:'El primer disco duro',text:'Pesaba más de una tonelada.'},
{cat:'Animales',title:'Los pulpos',text:'Tienen tres corazones.'},
{cat:'Ciencia',title:'Efecto Mpemba',text:'A veces el agua caliente se congela antes.'},
{cat:'Geografía',title:'Rusia',text:'Tiene 11 zonas horarias.'}
];

const grid=document.getElementById('grid');
const chips=document.getElementById('chips');

function render(list){
grid.innerHTML='';
list.forEach(i=>{
grid.innerHTML+=`
<article class="card">
<div class="thumb"></div>
<div class="content">
<div class="tag">${i.cat}</div>
<h2>${i.title}</h2>
<p>${i.text}</p>
</div>
</article>`;
});
}

['Todas',...new Set(data.map(x=>x.cat))].forEach(c=>{
const b=document.createElement('button');
b.className='chip';
b.textContent=c;
b.onclick=()=>render(c==='Todas'?data:data.filter(x=>x.cat===c));
chips.appendChild(b);
});

document.getElementById('search').oninput=e=>{
const q=e.target.value.toLowerCase();
render(data.filter(x=>(x.title+x.text).toLowerCase().includes(q)));
};

document.getElementById('theme').onclick=()=>document.body.classList.toggle('dark');

render(data);
