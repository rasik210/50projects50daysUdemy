window.addEventListener('load',function(){
    var img = document.getElementsByClassName('img-menu')[0];
    var containerDiv = document.getElementById('main-div');
    img.addEventListener('click', function(){
        if(img.src.includes('assets/menu.svg')){
            img.src = 'assets/close.svg';
            // tilt the page
           containerDiv.style.transform = "rotate(-17deg)";
        }
        else{
            img.src = 'assets/menu.svg';
            // reset the tilt
            containerDiv.style.transform = "rotate(0deg)";
        }
    });
});