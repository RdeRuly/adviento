const order=[16,7,22,4,13,1,19,8,24,3,15,10,21,5,12,18,2,23,9,14,6,20,11,17];
const colors=[['#823339','#f2d4a1'],['#274b3e','#e6c58c'],['#cba459','#523627'],['#f1dbad','#8a383b'],['#37584c','#f3dbac']];

const reasons=["Porque cualquier viaje contigo es especial, da igual si es en coche o en avión, da igual si es Nastasi o Vichi, da igual si es Córdoba o Londres, da igual si es Los Angeles o Punta Cana. Porque cualquier viaje, juntos o separados, es un motivo para volver y seguir a tu lado.", "Porque cualquier beso no dado, es un día perdido, porque vencería cualquier miedo por tener uno de tus besos, y porque hay que reconocer que una escapada a un hotel romántico, a solas, merece una foto para recordarlo.", "Porque tu compañía se ha convertido en necesaria, porque hay que agradecer que una persona comparta su tiempo contigo, y tu lo has hecho siempre, y es imposible olvidarse de todas las veces que me has acompañado a infinidad de lugares.", "Porque hasta un viaje en ascensor a tu lado se convierte en una conversación única, beso inolvidable, final de un viaje, pero comienzo de otro. Porque un viaje contigo en ascensor significa que algo bueno vamos a hacer juntos.", "Porque cada vez que me la pongo me acuerdo de este día, porque me ha acompañado en mi día a día, en la tele, en actuaciones, en el trabajo, por la calle sin más. Y porque cada vez que me la pongo me acuerdo de nuestro viaje a Andorra. ¿Repetimos?", "Porque ir al teatro a ver danza me gusta, porque estar en familia me gusta, porque salir de la zona de confort me gusta, porque reírme por tonterías me gusta, porque estar contigo en todo ello me gusta, porque me gustas.", "Porque volar me da igual, pero no me da igual ir a Mallorca, Londres, Ámsterdam, Santander, porque lo he hecho contigo y porque volaría al fin del mundo si lo hiciéramos juntos.", "Porque de los sitios pequeños haces grandes momentos, porque los ratos cortos los haces infinitos, porque un simple paseo se hace único cuando existe un motivo para que así sea.", "Porque hacer tonterías alrededor del mundo si es para hacerte sonreír las haría una y mil veces, porque lo típico deja de serlo cuando tu eres la persona que me mira y a quien puedo mirar siempre que quiera.", "Porque verte hacer tonterías me llena el alma, me hace reír, me hace pasar un buen rato, me hace pensar que te has contagiado de las mías, y eso solo puede demostrar lo unidos que estamos.", "Porque tus tradiciones son las mías, porque tu mundo es el mío. Da igual el “equipo” y la bandera, porque lo hice por primera vez contigo y gracias a ti se ha convertido en algo importante para mí.", "Porque sí, porque ponerse guapos y besarse no tiene porque ser tu boda, tu cumpleaños o una fiesta, porque cualquier celebración siempre va a tener un motivo extra para hacerse, estar contigo.", "Porque cada rincón del mundo, al que viajemos y descubramos, siempre va a tener un lugar que para nosotros es nuevo, especial y bonito, porque las ganas de descubrirlo no deben acabarse nunca.", "Porque me vuelven loco tus morritos, y no los soltaría jamás…", "Porque compartir momentos con tu familia siempre es especial, pero estar creando tu propia familia y que los tuyos puedan disfrutar de ella, lo es aún más.", "Porque verte cuidarlo es especial, porque verle necesitarte es especial, porque veros juntos lo es aún más.", "Porque hay rincones aún más especiales cuando ya no somos dos, hay zonas de confort que no hay que perder, y porque no se necesita mucho para tenerlo todo.", "Porque ya no somos tu y yo, ahora somos nosotros y no es siendo dos. Porque ahora todo lo que hemos aprendido juntos, lo que nos hemos querido, cobra un nuevo sentido que tenemos que saber transmitir.", "Porque en esta foto no sales tú, pero eres el motivo de ella, eres el motivo de haberme hecho la persona más feliz del mundo una vez más. Desde Agosto de 2016 siempre había soñado que mis hijos me estirarían de la barba.", "Porque él merecía estar delante, porque tu madre y tu padre tenían que ser los primeros en enterarse. Porque fue la mejor manera, el mejor momento, para crear el mejor recuerdo.", "Porque si ya nos gustaba la Navidad, ahora más. Estas tradiciones me encantan, ya sea un pijama todos igual, ir cada año a ver a Papa Noel o que vengan los elfos, porque es un juego también para mí y jugar a vuestro lado es vivir.", "Porque el año 22 es especial, porque tu eres el motivo por el que así sea. Porque “sí quiero” una y mil veces más. Te quiero.", "Porque el año 23 también es especial, porque gracias a ser la mejor madre posible para nuestros hijos, me has convertido en el padre más feliz del mundo.", "Porque tu eres la estrella de nuestro particular árbol de Navidad, porque eres la que nos guía, porque eres la que siempre esta, y porque vosotros sois el mejor regalo de Navidad que pueda pedirle a la vida.\n\nFeliz Navidad cariño. Te quiero."];
const tree='<path d="M54 8 39 30h7L29 50h10L18 72h72L69 50h10L62 30h7Z" fill="currentColor" opacity=".9"/><path d="M54 26v54m0-36-10-6m10 16 14-9m-14 19-18-8" stroke="var(--bg)" fill="none"/>';
const bell='<g transform="rotate(14 57 43)"><path d="M35 53q6-7 6-19c0-23 31-23 31 0q0 12 7 19l4 6H30Z" fill="currentColor"/><path d="M49 63q6 13 13 0" fill="currentColor"/><path d="M50 21q5-18 12 0M33 54h46" fill="none" stroke="var(--bg)" stroke-width="2"/></g>';
const ornament='<path d="M58 0v25m-6 2h12v6H52z" fill="none" stroke="currentColor"/><circle cx="58" cy="51" r="22" fill="currentColor"/><path d="m37 49 7 5 7-7 7 7 7-7 7 7 7-5m-38 13h33" fill="none" stroke="var(--bg)" stroke-width="2"/>';
const house='<path d="m21 45 32-28 32 28h-8v28H29V45Z" fill="currentColor"/><path d="M40 50h10v11H40zm20 0h10v23H60z" fill="var(--bg)"/><path d="m16 46 37-34 38 34" stroke="currentColor" stroke-width="3" fill="none"/>';
const bow='<path d="M31 40h52v31H31zm-4-10h60v8H27z" fill="currentColor"/><path d="M55 31v41" stroke="var(--bg)" stroke-width="5"/><path d="M56 29Q22 25 38 13q11-5 18 16Zm1 0Q83 0 81 17q1 11-24 12Z" fill="none" stroke="currentColor" stroke-width="3"/>';
const flake='<g stroke="currentColor" fill="none" stroke-width="2">'+Array.from({length:6},(_,i)=>'<path transform="rotate('+i*60+' 55 43)" d="M55 43V10m0 14-9-8m9 15 11-9"/>').join('')+'</g>';
const motifs=[tree,bell,ornament,house,bow,flake];
const stars='<path d="m18 20 1.3 4L23 25l-3.7 1.4L18 30l-1.3-3.6L13 25l3.7-1zm76 26 1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="currentColor"/>';
const sky=document.querySelector('#sky');
sky.setAttribute('viewBox','0 0 1000 230');sky.setAttribute('preserveAspectRatio','xMidYMid slice');
sky.innerHTML=Array.from({length:85},(_,i)=>{const x=(i*167)%997,y=(i*93)%229;return '<circle cx="'+x+'" cy="'+y+'" r="'+(i%4===0?1.7:.8)+'" fill="#edcc92" opacity=".65"/>'}).join('');
const grid=document.querySelector('.grid'),panel=document.querySelector('dialog'),locked=document.querySelector('#locked');
let active;
function storageKey(day){return 'adviento-asiporquesi-diciembre-2026-'+day}
function markOpened(slot,day){
 const door=slot.querySelector('button');
 door.classList.add('seen');
 door.setAttribute('aria-label','Volver a abrir el recuerdo del día '+day);
}

const dateFormat=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit'});
function available(day,date=new Date()){return dateFormat.format(date)>='2026-12-'+String(day).padStart(2,'0')}
function openDoor(day,slot){
 if(active)return;
 if(!available(day)){locked.showModal();return}
 active=slot;slot.classList.add('opening');
 const photo=panel.querySelector('img');
photo.src = 'fotos/' + String(day).padStart(2, '0') + '.webp';
 photo.alt='Foto del recuerdo del día '+day;
 document.querySelector('#reason').textContent='Razón '+day;
 document.querySelector('#note').textContent=reasons[day-1];
 setTimeout(()=>{panel.showModal();markOpened(slot,day);try{localStorage.setItem(storageKey(day),'1')}catch{}},matchMedia('(prefers-reduced-motion: reduce)').matches?0:510);
}
order.forEach((day,i)=>{
 const position=i%8;
 if(position===0){
  const block=document.createElement('div');block.className='block';grid.append(block);
 }
 const slot=document.createElement('div');
 slot.className='slot'+([0,7].includes(position)?' wide':[1,4].includes(position)?' tall':'');
 slot.style.gridArea='abcdefgh'[position];
 const button=document.createElement('button');button.className='door';button.setAttribute('aria-label','Abrir recuerdo del día '+day);button.setAttribute('aria-haspopup','dialog');
 const [bg,ink]=colors[i%colors.length];button.style.setProperty('--bg',bg);button.style.setProperty('--ink',ink);
 button.innerHTML='<strong>'+day+'</strong><svg viewBox="0 0 110 85" aria-hidden="true">'+stars+motifs[i%6]+'</svg>';
 button.onclick=()=>openDoor(day,slot);slot.append(button);grid.lastElementChild.append(slot);
 try{if(available(day)&&localStorage.getItem(storageKey(day))==='1')markOpened(slot,day)}catch{}
});
panel.querySelector('button').onclick=()=>panel.close();
panel.addEventListener('click',e=>{if(e.target===panel&&!e.target.getBoundingClientRect().toJSON)return; if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}});
panel.onclose=()=>{active.classList.remove('opening');active.querySelector('button').focus({preventScroll:true});active=null};

const welcome=document.querySelector('#welcome');
document.querySelector('#read-letter').onclick=()=>welcome.showModal();
