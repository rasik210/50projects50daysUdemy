var button;
var textBox;
window.addEventListener('load', function(){
    button = document.getElementsByTagName('input')[1];
    textBox = document.getElementsByTagName('input')[0];
    window.addEventListener('resize', setupResponsiveLayout);
    button.addEventListener('click', function(){
        if (getComputedStyle(textBox).width == "0px") {
            textBox.style.width = "230px";
            setupExpandedLayout();
        }
        else{
            textBox.style.width = "0";
            setupCollapsedLayout();
        }
    });
})

function setupResponsiveLayout(){
    if (getComputedStyle(textBox).width == "0px") {
        //viewport resizing has occurred and textbox is in collapsed state
        setupCollapsedLayout();
    }
    else{
        //viewport resizing has occurred and textbox is in expanded state
        setupExpandedLayout();
    }
}

function setupCollapsedLayout(){
    button.style.left = textBox.style.left = "42%";
}

function setupExpandedLayout(){
    if(window.innerHeight > 600){
        //larger viewport
        textBox.style.left = "38%";
        button.style.left = "48%";
    }
    else{
        //smaller viewport
        textBox.style.left = "38%";
        button.style.left = "58%";
    }
}