var btnLeft; 
var btnRight;
window.addEventListener('load', function (){
    var divLeft = document.getElementsByClassName('div-left-section')[0];
    var divRight = document.getElementsByClassName('div-right-section')[0];
    var divContentLeft = document.getElementById('div-content-left');
    var divContentRight = document.getElementById('div-content-right');

    //viewport's responsive layout setup
    btnLeft = document.getElementsByClassName('input-left')[0];
    btnRight = document.getElementsByClassName('input-right')[0];
    setupResponsiveLayout();
    window.addEventListener('resize', setupResponsiveLayout)

    //left div expanding
    divLeft.addEventListener('mouseenter', function (){
        divLeft.style.width = '74%';
        divRight.style.width = '26%';
        divContentLeft.style.left = '30%';
        if(window.innerHeight > 600){
            //larger viewport
            divContentRight.style.left = '6%';
        }
        else{
            divContentRight.style.left = '-11%';
        }
    })

    divLeft.addEventListener('mouseleave', function (){
        divLeft.style.width = '50%';
        divRight.style.width = '50%';
        divContentLeft.style.left = '25%';
        divContentRight.style.left = '25%';
    })

    //right div expanding
    divRight.addEventListener('mouseenter', function (){
        divRight.style.width = '74%';
        divLeft.style.width = '26%';
        divContentRight.style.left = '30%';
        if(window.innerHeight > 600){
            //larger viewport
            divContentLeft.style.left = '8%';
        }
        else{
            divContentLeft.style.left = '-5%';
        }
    })

    divRight.addEventListener('mouseleave', function (){
        divLeft.style.width = '50%';
        divRight.style.width = '50%';
        divContentLeft.style.left = '25%';
        divContentRight.style.left = '25%';
    })

    //left button hover animation
    btnLeft.addEventListener('mouseenter', function (){
        btnLeft.style.backgroundColor = 'rgb(0 0 255 / 40%)';
        btnLeft.style.border = '0';
    })

    btnLeft.addEventListener('mouseleave', function (){
        btnLeft.style.backgroundColor = 'rgb(0 0 255 / 10%)';
        btnLeft.style.border = '3px solid white';
    })

    //right button hover animation
    btnRight.addEventListener('mouseenter', function (){
        btnRight.style.backgroundColor = 'rgb(0 255 0 / 40%)';
        btnRight.style.border = '0';
    })

    btnRight.addEventListener('mouseleave', function (){
        btnRight.style.backgroundColor = 'rgb(0 0 0 / 10%)';
        btnRight.style.border = '3px solid white';
    })
})

function setupResponsiveLayout(){
    if(window.innerHeight > 600){
        btnLeft.style.top = 'unset';
        btnRight.style.top = 'unset';
    }
    else{
        btnLeft.style.top = '-50px';
        btnRight.style.top = '-50px';
    }
}