const top = document.querySelector('');
if (top) {
    window.addEventListener('scroll', function() {
        const x = this.pageYOffset;
        if (x > 1) {
            top.classList.add('active');
        } else {
            top.classList.remove('active');
        }
    });
}
const items = document.querySelectorAll('.cartegory-left li');
items.forEach(function(menu, _index){
    menu.addEventListener('click', function(){
        menu.classList.toggle('block');
    })
})