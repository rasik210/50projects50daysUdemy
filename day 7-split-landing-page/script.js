window.addEventListener('load', function (){
    var btnleft = document.getElementsByClassName('inputleft')[0];
    var btnright = document.getElementsByClassName('inputright')[0];
    btnleft.addEventListener('mouseenter', function (){
        btnleft.style.backgroundColor = 'rgb(0 0 255 / 40%)';
        btnleft.style.border = '0';
    })

    btnleft.addEventListener('mouseleave', function (){
        btnleft.style.backgroundColor = 'rgb(0 0 255 / 10%)';
        btnleft.style.border = '3px solid white';
    })

    btnright.addEventListener('mouseenter', function (){
    btnright.style.backgroundColor = 'rgb(0 255 0 / 40%)';
    btnright.style.border = '0';
    })

    btnright.addEventListener('mouseleave', function (){
        btnright.style.backgroundColor = 'rgb(0 0 0 / 10%)';
        btnright.style.border = '3px solid white';
    })
})
