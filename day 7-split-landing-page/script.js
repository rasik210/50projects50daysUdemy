window.addEventListener('load', function (){
    var btnLeft = document.getElementsByClassName('input-left')[0];
    var btnRight = document.getElementsByClassName('input-right')[0];
    var divLeft = document.getElementsByClassName('div-left-section')[0];
    var divRight = document.getElementsByClassName('div-right-section')[0];
    var divContentLeft = document.getElementById('div-content-left');
    var divContentRight = document.getElementById('div-content-right');

    //left div resizing
    divLeft.addEventListener('mouseenter', function (){
        divLeft.style.width = '73%';
        divRight.style.width = '27%';
        divContentLeft.style.left = '35%';
        divContentRight.style.left = '8%';
    })

    divLeft.addEventListener('mouseleave', function (){
        divLeft.style.width = '50%';
        divRight.style.width = '50%';
        divContentLeft.style.left = '25%';
        divContentRight.style.left = '25%';
    })

    //right div resizing
    divRight.addEventListener('mouseenter', function (){
        divRight.style.width = '70%';
        divLeft.style.width = '30%';
        divContentRight.style.left = '35%';
        divContentLeft.style.left = '10%';
    })

    divRight.addEventListener('mouseleave', function (){
        divLeft.style.width = '50%';
        divRight.style.width = '50%';
        divContentLeft.style.left = '25%';
        divContentRight.style.left = '25%';
    })

    //button hover animation
    btnLeft.addEventListener('mouseenter', function (){
        btnLeft.style.backgroundColor = 'rgb(0 0 255 / 40%)';
        btnLeft.style.border = '0';
    })

    btnLeft.addEventListener('mouseleave', function (){
        btnLeft.style.backgroundColor = 'rgb(0 0 255 / 10%)';
        btnLeft.style.border = '3px solid white';
    })

    btnRight.addEventListener('mouseenter', function (){
        btnRight.style.backgroundColor = 'rgb(0 255 0 / 40%)';
        btnRight.style.border = '0';
    })

    btnRight.addEventListener('mouseleave', function (){
        btnRight.style.backgroundColor = 'rgb(0 0 0 / 10%)';
        btnRight.style.border = '3px solid white';
    })
})