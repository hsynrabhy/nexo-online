const orderForm=document.getElementById("orderForm");
orderForm.addEventListener("submit",async e=>{
 e.preventDefault();const out=document.getElementById("formResult");out.className="";out.textContent="در حال ثبت سفارش...";
 try{const r=await fetch("/api/orders",{method:"POST",body:new FormData(orderForm)});const data=await r.json();if(!r.ok)throw new Error(data.error||"ثبت سفارش ناموفق بود.");out.textContent=`${data.message} کد پیگیری شما: ${data.order_id}`;orderForm.reset();}
 catch(err){out.className="error";out.textContent=err.message;}
});
document.getElementById("trackForm").addEventListener("submit",async e=>{
 e.preventDefault();const out=document.getElementById("trackResult");out.className="";out.textContent="در حال بررسی...";
 try{const id=new FormData(e.target).get("id").trim();const r=await fetch("/api/orders/"+encodeURIComponent(id)+"/status");const d=await r.json();if(!r.ok)throw new Error(d.error);out.textContent=`وضعیت سفارش ${d.id}: ${d.status}`;}
 catch(err){out.className="error";out.textContent=err.message;}
});
