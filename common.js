const $=id=>document.getElementById(id);
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n}
function theme(){document.documentElement.classList.toggle('dark',localStorage.getItem('blog-theme')==='dark')}
theme();function toggleTheme(){localStorage.setItem('blog-theme',document.documentElement.classList.contains('dark')?'light':'dark');theme()}
function mediaNode(m,prefix=''){if(!m||!/^media\/[a-zA-Z0-9._-]+$/.test(m.path))return null;const n=document.createElement(m.type==='video'?'video':'img');n.src=prefix+m.path;if(m.type==='video'){n.controls=true;n.preload='metadata'}else{n.loading='lazy';n.alt=m.name||'文章图片'}return n}
