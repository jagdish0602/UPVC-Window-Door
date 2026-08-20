// Home page enhancements
const title=document.querySelector('#heroTitleTarget');
if(title){title.animate([{opacity:0,transform:'translateY(25px)'},{opacity:1,transform:'none'}],{duration:900,delay:250,fill:'forwards',easing:'cubic-bezier(.2,.8,.2,1)'});}
