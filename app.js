const dialog=document.querySelector('#image-dialog');
document.querySelectorAll('.screen-button').forEach(button=>button.addEventListener('click',()=>{
  const source=button.querySelector('img');
  const target=dialog.querySelector('img');
  target.src=source.dataset.full||source.src;target.alt=source.alt;
  dialog.querySelector('p').textContent=button.closest('figure').querySelector('figcaption').textContent.trim().replace(/\s+/g,' ');
  dialog.showModal();
}));
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
const topButton=document.querySelector('#top');
window.addEventListener('scroll',()=>{topButton.hidden=window.scrollY<800;},{passive:true});
topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
