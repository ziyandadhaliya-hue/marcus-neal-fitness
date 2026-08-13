const OWNER_KEY="MNF-OWNER-2026"; // DEMO ONLY — replace with real server-side auth for production
const ownerModal=document.getElementById("ownerModal");
document.querySelector(".owner-launch").onclick=()=>ownerModal.classList.add("open");
document.getElementById("closeOwner").onclick=()=>ownerModal.classList.remove("open");
document.querySelector(".menu").onclick=()=>document.querySelector(".nav nav").classList.toggle("open");

const loginView=document.getElementById("loginView"),panelView=document.getElementById("panelView");
document.getElementById("unlock").onclick=()=>{
 if(document.getElementById("ownerKey").value===OWNER_KEY){
   loginView.hidden=true;panelView.hidden=false;
 }else document.getElementById("loginMsg").textContent="Incorrect owner key.";
};

const slots=[...document.querySelectorAll("[data-slot]")];
function applyStored(){
 slots.forEach(el=>{
   const src=localStorage.getItem("mnf_"+el.dataset.slot);
   if(src){el.style.backgroundImage=`url("${src}")`;el.style.backgroundSize="cover";el.style.backgroundPosition="center";const s=el.querySelector("span");if(s)s.style.display="none";}
 });
}
applyStored();

document.getElementById("savePhoto").onclick=()=>{
 const file=document.getElementById("photoFile").files[0], slot=document.getElementById("slot").value;
 if(!file){document.getElementById("saveMsg").textContent="Choose a photo first.";return}
 const reader=new FileReader();
 reader.onload=()=>{
   try{localStorage.setItem("mnf_"+slot,reader.result);applyStored();document.getElementById("saveMsg").textContent="Photo saved on this browser."}
   catch(e){document.getElementById("saveMsg").textContent="Photo too large for browser demo storage. Use smaller image."}
 };
 reader.readAsDataURL(file);
};

document.getElementById("clearPhotos").onclick=()=>{
 slots.forEach(el=>localStorage.removeItem("mnf_"+el.dataset.slot));location.reload();
};

document.getElementById("contactForm").addEventListener("submit",e=>{
 e.preventDefault();alert("Demo submission received. Connect this form to the client's real booking/contact workflow.");
});
document.addEventListener("keydown",e=>{
 const m=document.getElementById("ownerModal");
 if(e.key==="Escape" && m?.classList.contains("open"))m.classList.remove("open");
});
document.getElementById("photoFile")?.addEventListener("change",e=>{
 const file=e.target.files?.[0],msg=document.getElementById("saveMsg");
 if(!file)return;
 if(!file.type.startsWith("image/")){msg.textContent="Please choose an image file.";e.target.value="";return}
 if(file.size>4*1024*1024){msg.textContent="Please use an image under 4 MB for this demo.";e.target.value="";return}
 msg.textContent="Selected: "+file.name;
});
