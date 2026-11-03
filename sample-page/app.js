const slides=[...document.querySelectorAll('.hero-slide')];let activeSlide=0;let cart=0;let wishCount=0;let toastTimer;
function showSlide(index){activeSlide=(index+slides.length)%slides.length;slides.forEach((slide,i)=>slide.classList.toggle('is-active',i===activeSlide));document.querySelector('.slide-number b').textContent=String(activeSlide+1).padStart(2,'0');document.querySelector('.hero-progress i').style.width=`${((activeSlide+1)/slides.length)*100}%`;}
document.querySelector('.slide-next').addEventListener('click',()=>showSlide(activeSlide+1));document.querySelector('.slide-prev').addEventListener('click',()=>showSlide(activeSlide-1));
document.querySelectorAll('.hero-add-cart').forEach(button=>button.addEventListener('click',()=>{cart++;document.querySelector('.cart-count').textContent=cart;notify(`${button.dataset.name} added to your bag`);}));
setInterval(()=>showSlide(activeSlide+1),7000);
const announcements=[...document.querySelectorAll('.announcement-message')];let announcementIndex=0;
if(announcements.length>1)setInterval(()=>{announcements[announcementIndex].classList.remove('is-active');announcementIndex=(announcementIndex+1)%announcements.length;announcements[announcementIndex].classList.add('is-active');},5000);
document.querySelector('.menu-toggle').addEventListener('click',e=>{const nav=document.querySelector('.main-nav');const open=nav.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('.main-nav a').forEach(link=>link.addEventListener('click',()=>{document.querySelector('.main-nav').classList.remove('open');document.querySelector('.menu-toggle').setAttribute('aria-expanded','false');}));
const navItems=[...document.querySelectorAll('.nav-item')];
function closeSubmenus(){navItems.forEach(item=>{item.classList.remove('open');item.querySelector('.submenu-toggle')?.setAttribute('aria-expanded','false');});}
document.querySelectorAll('.submenu-toggle').forEach(button=>button.addEventListener('click',event=>{event.stopPropagation();const item=button.closest('.nav-item');const willOpen=!item.classList.contains('open');closeSubmenus();if(willOpen){item.classList.add('open');button.setAttribute('aria-expanded','true');}}));
document.addEventListener('click',event=>{if(!event.target.closest('.main-nav'))closeSubmenus();});
document.querySelectorAll('.main-nav a').forEach(link=>link.addEventListener('click',closeSubmenus));
document.querySelector('.menu-toggle').addEventListener('click',closeSubmenus);
document.querySelector('.search-toggle').addEventListener('click',()=>{const panel=document.querySelector('.search-panel');panel.classList.toggle('open');if(panel.classList.contains('open'))panel.querySelector('input').focus();});
document.querySelector('#search-form').addEventListener('submit',e=>{e.preventDefault();const query=e.currentTarget.querySelector('input').value.trim();if(query)notify(`Showing pieces for “${query}”`);});
function notify(message){const toast=document.querySelector('.toast');toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2400);}
document.querySelectorAll('.add-cart').forEach(button=>button.addEventListener('click',()=>{cart++;document.querySelector('.cart-count').textContent=cart;notify(`${button.dataset.name} added to your bag`);}));
const productModal=document.querySelector('#productModal');
document.querySelectorAll('.quick-view').forEach(button=>button.addEventListener('click',()=>{productModal.querySelector('.modal-product-name').textContent=button.dataset.name;productModal.querySelector('.modal-product-price').textContent=button.dataset.price;productModal.querySelector('.modal-product-image').src=button.dataset.image;productModal.querySelector('.modal-add-cart').dataset.name=button.dataset.name;productModal.showModal();}));
productModal.querySelector('.modal-close').addEventListener('click',()=>productModal.close());
productModal.querySelector('.modal-add-cart').addEventListener('click',event=>{cart++;document.querySelector('.cart-count').textContent=cart;productModal.close();notify(`${event.currentTarget.dataset.name} added to your bag`);});
productModal.addEventListener('click',event=>{if(event.target===productModal)productModal.close();});
document.querySelectorAll('.wish').forEach(button=>button.addEventListener('click',()=>{button.classList.toggle('selected');wishCount+=button.classList.contains('selected')?1:-1;document.querySelector('.wish-count').textContent=wishCount;notify(button.classList.contains('selected')?'Saved to your wishlist':'Removed from your wishlist');}));
document.querySelectorAll('.collection-tabs button').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.collection-tabs button').forEach(item=>item.classList.remove('selected'));button.classList.add('selected');}));
const quotes=[['Proposal made perfect! The solitaire engagement ring exceeded every expectation. Jewlfy\'s team helped me customize the band and even expedited shipping. She said YES — and the ring is stunning.','Consuelo Crews'],['The craftsmanship is unreal. My anniversary pendant arrived beautifully packaged and felt far more luxurious than the price suggested. I\'ve already recommended Jewlfy to half my friends.','Marisol Vega'],['From the first message to delivery, the service was flawless. They resized my mother\'s vintage ring and restored it to better than new. A heartfelt experience.','Priya Nair']];let quoteIndex=0;
function showQuote(index){quoteIndex=(index+quotes.length)%quotes.length;document.querySelector('#quote').textContent=quotes[quoteIndex][0];document.querySelector('#quote-author').textContent=quotes[quoteIndex][1];document.querySelectorAll('.quote-dots i').forEach((dot,i)=>dot.classList.toggle('active',i===quoteIndex));}
document.querySelector('.quote-next').addEventListener('click',()=>showQuote(quoteIndex+1));document.querySelector('.quote-prev').addEventListener('click',()=>showQuote(quoteIndex-1));
document.querySelector('#newsletter').addEventListener('submit',e=>{e.preventDefault();const status=document.querySelector('.newsletter-status');status.textContent='You’re on the list. Look out for a little sparkle soon.';e.currentTarget.reset();});
const categoryTrack=document.querySelector('.category-track');
if(categoryTrack){
  const categoryPrev=document.querySelector('.category-prev');
  const categoryNext=document.querySelector('.category-next');
  const categoryProgress=document.querySelector('.category-progress i');
  const updateCategoryCarousel=()=>{
    const maxScroll=Math.max(0,categoryTrack.scrollWidth-categoryTrack.clientWidth);
    const progress=maxScroll?categoryTrack.scrollLeft/maxScroll:0;
    const card=categoryTrack.querySelector('.category-card');
    const gap=parseFloat(getComputedStyle(categoryTrack).gap)||0;
    const step=(card?.getBoundingClientRect().width||1)+gap;
    const steps=Math.max(1,Math.ceil(maxScroll/step)+1);
    const visible=100/steps;
    categoryProgress.style.width=`${visible}%`;
    categoryProgress.style.marginLeft=`${(100-visible)*progress}%`;
    categoryPrev.disabled=categoryTrack.scrollLeft<=2;
    categoryNext.disabled=categoryTrack.scrollLeft>=maxScroll-2;
  };
  const moveCategoryCarousel=direction=>{
    const card=categoryTrack.querySelector('.category-card');
    const gap=parseFloat(getComputedStyle(categoryTrack).gap)||0;
    categoryTrack.scrollBy({left:direction*((card?.getBoundingClientRect().width||0)+gap),behavior:'smooth'});
  };
  categoryPrev.addEventListener('click',()=>moveCategoryCarousel(-1));
  categoryNext.addEventListener('click',()=>moveCategoryCarousel(1));
  categoryTrack.addEventListener('scroll',updateCategoryCarousel,{passive:true});
  window.addEventListener('resize',updateCategoryCarousel);
  updateCategoryCarousel();
}
