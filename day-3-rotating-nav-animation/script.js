window.addEventListener('load',function(){
    var imgMenu = document.getElementsByClassName('img-menu')[0];
    var imgClose = document.getElementsByClassName('img-close')[0];
    var containerDiv = document.getElementById('main-div');
    imgMenu.addEventListener('click', function(){
        // tilt the page
        imgMenu.style.transform = "translateX(40px) translateY(-60px) rotate(-75deg)";
        imgClose.style.transform = "translateX(50px) translateY(-10px) rotate(0deg)";
        containerDiv.style.transform = "rotate(-17deg)";
    });
    imgClose.addEventListener('click', function(){
        // reset the tilt
        imgMenu.style.transform = "translateX(0) translateY(0) rotate(0deg)";
        imgClose.style.transform = "translateX(0) translateY(0) rotate(50deg)";
        containerDiv.style.transform = "rotate(0deg)";
    });
});