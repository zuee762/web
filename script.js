const roles=['AI & Machine Learning Enthusiast','Computer Science Undergraduate','Aspiring ML Engineer','Creative Technologist'];
const typing=document.getElementById('typing');let roleIndex=0,letter=0,deleting=false;
function typeRole(){if(!typing)return;const role=roles[roleIndex];typing.textContent=role.slice(0,letter);if(!deleting&&letter<role.length){letter++;setTimeout(typeRole,72);return}if(!deleting){deleting=true;setTimeout(typeRole,1350);return}if(letter>0){letter--;setTimeout(typeRole,32);return}deleting=false;roleIndex=(roleIndex+1)%roles.length;setTimeout(typeRole,250)}typeRole();
function openImage(image){const modal=document.getElementById('imageModal'),enlarged=document.getElementById('enlargedImage');if(!modal||!enlarged||!image)return;enlarged.src=image.currentSrc||image.src;enlarged.alt=image.alt||'Expanded image';modal.style.display='flex';document.body.style.overflow='hidden'}
function closeImage(){const modal=document.getElementById('imageModal');if(!modal)return;modal.style.display='none';document.body.style.overflow=''}
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeImage()});
