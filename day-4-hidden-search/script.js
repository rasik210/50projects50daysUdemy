window.addEventListener('load', function(){
    var input = document.getElementsByTagName('input')[0];
    input.addEventListener('click', function(){
        input.placeholder = "Search..."
        input.style.backgroundImage = "none";
        input.style.left = "35%";
        input.style.width = "200px";
        input.style.cursor = "text";
    })
})