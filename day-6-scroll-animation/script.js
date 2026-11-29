let lastScrollY = window.scrollY;

window.addEventListener('load', function(){
    var content1 = document.getElementById('content1');
    content1.style.left = '38%';
    var content2 = document.getElementById('content2');
    content2.style.left = '38%';
})

window.addEventListener('scroll',function (){
    const currentScrollY = window.scrollY;
    var allSpans = document.getElementsByTagName('span');
    for (let index = 2; index < 13; index++) {
        var content = allSpans[index];
        var rectContent = content.getBoundingClientRect();

        if (currentScrollY > lastScrollY) {
            //scroll down
            if (window.innerHeight - rectContent.top > 100)
            content.style.left = '38%';
        }
        if (currentScrollY < lastScrollY) {
            //scroll up
            if (window.innerHeight - rectContent.top < 100){
                if(index % 2 == 0)
                    content.style.left = '-100%';
                else
                    content.style.left = '200%';
            }
        }
    }
    lastScrollY = Math.max(0, currentScrollY);
})