document.addEventListener('DOMContentLoaded',()=>{
  document.getElementById('year').textContent = new Date().getFullYear();
  const navToggle = document.getElementById('navToggle');
  navToggle.addEventListener('click', ()=>{
    const nav = document.querySelector('.main-nav');
    nav.style.display = nav.style.display === 'flex' ? '' : 'flex';
  });
  const sampleMenu=[
    {id:1,name:'Margherita Pizza',desc:'Classic cheese & tomato',price:'₹229',img:'https://images.unsplash.com/photo-1548365328-8b0b3b8a4a3b?q=80&w=800&auto=format&fit=crop'},
    {id:2,name:'Veggie Burger',desc:'Grilled patty with greens',price:'₹179',img:'https://images.unsplash.com/photo-1550317138-10000687a72b?q=80&w=800&auto=format&fit=crop'},
    {id:3,name:'Pasta Alfredo',desc:'Creamy white sauce pasta',price:'₹249',img:'https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=800&auto=format&fit=crop'},
    {id:4,name:'Caesar Salad',desc:'Fresh leaves & parmesan',price:'₹149',img:'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?q=80&w=800&auto=format&fit=crop'},
    {id:5,name:'Chocolate Brownie',desc:'Warm chocolate fudge',price:'₹99',img:'https://images.unsplash.com/photo-1559628233-6fb3a1a7b20e?q=80&w=800&auto=format&fit=crop'}
  ];
  const menuGrid=document.getElementById('menuGrid');
  sampleMenu.forEach(item=>{
    const card=document.createElement('div');
    card.className='menu-card';
    card.innerHTML=`<img src="${item.img}" alt="${item.name}"><div class="card-body"><h4>${item.name}</h4><p>${item.desc}</p><div style='display:flex;justify-content:space-between;align-items:center'><div class='price'>${item.price}</div><button class='btn-primary' onclick='addToCart(${item.id})'>Add</button></div></div>`;
    menuGrid.appendChild(card);
  });
  document.getElementById('findBtn').addEventListener('click',()=>{
    const loc=document.getElementById('zipInput').value.trim();
    if(!loc){alert('Please enter a ZIP code or city (demo).');return;}
    alert('Searching restaurants near: '+loc+' (demo)');
  });
});
function addToCart(id){alert('Added item '+id+' to cart (demo).');}