    // Array con los productos del menú
    const menu = [
      {id:1,name:'Carne Clásica',cat:'Carne',price:1.8,desc:'Carne vacuna, cebolla y especias',img:'/productos/carne.png'},
      {id:2,name:'Carne Picante',cat:'Carne',price:1.9,desc:'Con un toque de picante',img:'/productos/carne.png'},
      {id:3,name:'Pollo al Curry',cat:'Pollo',price:1.7,desc:'Pollo desmenuzado y especias',img:'productos/pollo.png'},
      {id:4,name:'Jamón y Queso',cat:'Jamón y queso',price:1.6,desc:'Clásica e irresistible',img:'productos/jamon y queso.png'},
      {id:5,name:'Humita',cat:'Vegetarianas',price:1.5,desc:'Maíz cremoso y cebolla',img:'productos/choclo cebolla y queso.png'},
      {id:6,name:'Dulce de Leche',cat:'Dulces',price:1.4,desc:'Dulce tradicional',img:'productos/dulce_de_leche.jpg'},
    ];

    // Categorías del menú
    const categories = ['Todas','Carne','Pollo','Jamón y queso','Vegetarianas','Dulces'];

    // Carrito vacío al inicio
    const cart = [];

    // Número de WhatsApp para enviar pedido
    const waNumber = '59899946914';

    // Elementos del DOM que usaremos
    const categoriesEl = document.getElementById('categories');
    const itemsEl = document.getElementById('items');
    const cartListEl = document.getElementById('cart-list');
    const totalEl = document.getElementById('total');
    const verMenuBtn = document.getElementById('ver-menu');

    // Inicialización
    function init(){
      // Renderizar botones de categorías
      categories.forEach((c,i)=>{
        const btn = document.createElement('button');
        btn.className='chip'+(i===0?' active':''); // La primera categoría activa
        btn.innerText=c;
        // Al hacer click, cambia la categoría activa y renderiza productos
        btn.onclick=()=>{
          document.querySelectorAll('.chip').forEach(x=>x.classList.remove('active'));
          btn.classList.add('active');
          renderItems(c);
        };
        categoriesEl.appendChild(btn);
      });

      renderItems('Todas'); // Mostrar todos los productos inicialmente
      renderCart(); // Mostrar carrito vacío

      // Botón que hace scroll al menú
      verMenuBtn.onclick=()=>{document.getElementById('menu').scrollIntoView({behavior:'smooth'})}

      // Botón de enviar pedido a WhatsApp
      document.getElementById('sendWa').onclick=sendToWhatsApp;
    }

    // Función para renderizar productos según categoría
    function renderItems(filter){
      itemsEl.innerHTML=''; // Limpiar productos
      const filtered = menu.filter(m=> filter==='Todas' || m.cat===filter);
      filtered.forEach(m=>{
        const card = document.createElement('div'); card.className='card';
        card.innerHTML=`<img src="${m.img}" alt="${m.name}"><div class="meta"><h4>${m.name}</h4><p>${m.desc}</p><div class='price'>USD ${m.price.toFixed(2)}</div></div><div style='padding:.8rem'><button class="add">Agregar</button></div>`;
        // Agregar producto al carrito al hacer click
        card.querySelector('.add').onclick=()=>{addToCart(m)};
        itemsEl.appendChild(card);
      });
    }

    // Agregar producto al carrito
    function addToCart(item){
      const found = cart.find(c=>c.id===item.id);
      if(found) found.qty++; // Si ya está, aumentar cantidad
      else cart.push({id:item.id,name:item.name,price:item.price,qty:1}); // Si no, agregar con qty 1
      renderCart();
    }

    // Agregar promociones (docenas, combos)
    function addPromo(name,price){
      cart.push({id:'promo-'+Date.now(),name,price,qty:1});
      renderCart();
    }

    // Renderizar carrito
    function renderCart(){
      cartListEl.innerHTML='';
      if(cart.length===0){
        cartListEl.innerHTML='<p class="small">No hay productos aún.</p>';
        totalEl.innerText='USD 0.00';
        return;
      }
      cart.forEach((c,idx)=>{
        const div = document.createElement('div'); div.className='cart-item';
        div.innerHTML=`<div style="flex:1"><strong>${c.name}</strong> x ${c.qty}</div><div>USD ${(c.price*c.qty).toFixed(2)} <button onclick="changeQty(${idx},1)">+</button> <button onclick="changeQty(${idx},-1)">-</button></div>`;
        cartListEl.appendChild(div);
      });
      const total = cart.reduce((s,i)=>s + i.price*i.qty,0);
      totalEl.innerText = 'USD '+total.toFixed(2);
    }

    // Cambiar cantidad de producto en carrito
    function changeQty(idx,delta){
      cart[idx].qty += delta;
      if(cart[idx].qty<=0) cart.splice(idx,1); // Si qty <=0, eliminar producto
      renderCart();
    }

    // Vaciar carrito
    function clearCart(){
      if(!confirm('Vaciar carrito?')) return;
      cart.length=0;
      renderCart();
    }

    // Enviar pedido a WhatsApp
    function sendToWhatsApp(e){
      e.preventDefault();
      if(cart.length===0){alert('El carrito está vacío');return}
      const direccion = document.getElementById('direccion').value.trim();
      if(!direccion){alert('Por favor ingresá tu dirección de entrega');return}
      const lines = cart.map(i=>`${i.qty} x ${i.name} (USD ${ (i.price*i.qty).toFixed(2) })`);
      const total = cart.reduce((s,i)=>s + i.price*i.qty,0);
      const message = `Hola! Quisiera hacer este pedido:\n${lines.join('\n')}\nTotal: USD ${total.toFixed(2)}\nDirección: ${direccion}`;
      const encoded = encodeURIComponent(message);
      const waUrl = `https://wa.me/${waNumber}?text=${encoded}`;
      window.open(waUrl,'_blank'); // Abrir WhatsApp Web en nueva pestaña
    }

    // Exponer funciones globalmente para que botones inline puedan usarlas
    window.addToCart=addToCart;
    window.addPromo=addPromo;
    window.changeQty=changeQty;
    window.clearCart=clearCart;
    window.sendToWhatsApp=sendToWhatsApp;

    // Ejecutar inicialización
    init();
