(function(){
    function seedStars(){
        var el=document.querySelector('.loader-stars');
        if(!el)return;
        for(var i=0;i<55;i++){
            var s=document.createElement('div');
            s.className='loader-star';
            s.style.cssText='left:'+(Math.random()*100)+'%;top:'+(Math.random()*100)+'%;--d:'+(2+Math.random()*3).toFixed(1)+'s;--dl:'+(Math.random()*3).toFixed(1)+'s;';
            el.appendChild(s);
        }
    }
    function hideLoader(){
        var l=document.getElementById('page-loader');
        if(!l)return;
        setTimeout(function(){
            l.classList.add('hide');
            document.body.classList.add('page-ready');
        },950);
    }
    seedStars();
    if(document.readyState==='complete'){hideLoader();}
    else{window.addEventListener('load',hideLoader);}

    document.addEventListener('click',function(e){
        var a=e.target.closest('a');
        if(!a)return;
        var href=a.getAttribute('href');
        if(!href)return;
        if(href.startsWith('#')||href.startsWith('http')||href.startsWith('//')||href.startsWith('mailto'))return;
        if(href.indexOf('.html')===-1)return;
        e.preventDefault();
        var l=document.getElementById('page-loader');
        if(l){
            l.classList.remove('hide');
            var bar=l.querySelector('.loader-bar');
            if(bar){bar.style.animation='none';void bar.offsetHeight;bar.style.animation='';}
        }
        setTimeout(function(){window.location.href=href;},680);
    });
})();