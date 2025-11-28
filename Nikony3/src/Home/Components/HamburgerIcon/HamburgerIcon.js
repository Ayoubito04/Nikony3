

const HamburgerIcon=()=>{
    //Vamos hacer la lógica del icono hamburgesa
    const showMenu=document.querySelector('.navbar-list');
    const MenuHamburger=document.querySelector('.hamburger-icon');
    const icono=document.querySelector('.hamburger-icon i');
    if(MenuHamburger&&showMenu){
    MenuHamburger.addEventListener('click',()=>{
        showMenu.classList.toggle('open');
        MenuHamburger.classList.toggle('active');
        icono.classList.toggle('fa-bars');
        icono.classList.toggle('fa-times');
        
        

        

    })
}
else{
    
 
}
}
HamburgerIcon();
