// Al cargar la letra el texto se acomoda: vuelve a dejar la sección pedida justo bajo el menú.
{
let libre=true;
for(const e of ['wheel','touchstart','keydown'])addEventListener(e,()=>libre=false,{once:true,passive:true});
const poner=()=>{const s=document.getElementById(location.hash.slice(1));if(s&&libre)s.scrollIntoView({behavior:'instant'})};
document.fonts.ready.then(poner);
addEventListener('load',()=>document.fonts.ready.then(poner));
}
