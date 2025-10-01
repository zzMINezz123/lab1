
let buttons = document.querySelectorAll('header nav button');
let sections = document.querySelectorAll('main section');
buttons.forEach(btn=>{
btn.addEventListener('click',()=>{
sections.forEach(s=>s.classList.remove('active'));
document.getElementById(btn.dataset.target).classList.add('active');
});
});



function parseSet(str){
return Array.from(new Set(str.split(',').map(s=>s.trim()).filter(Boolean)));
}
function setEquals(a,b){
return a.length===b.length && a.every(x=>b.includes(x));
}
function isSubset(a,b){
return a.every(x=>b.includes(x));
}


// task1
function runTask1(){
let A=parseSet(document.getElementById('t1a').value);
let B=parseSet(document.getElementById('t1b').value);
let out=`A={${A}}\nB={${B}}\n`;
if(setEquals(A,B)) out+='Множини рівні';
else{
if(isSubset(A,B)) out+='A ⊆ B\n';
if(isSubset(B,A)) out+='B ⊆ A';
}
document.getElementById('res1').textContent=out;
}


// task2
function powerSet(arr){
let res=[];
for(let mask=0;mask<(1<<arr.length);mask++){
let subset=[];
for(let i=0;i<arr.length;i++) if(mask&(1<<i)) subset.push(arr[i]);
res.push(subset);
}
return res;
}
function runTask2(){
let A=parseSet(document.getElementById('t2a').value);
let ps=powerSet(A);
document.getElementById('res2').innerHTML=ps.map(s=>`{${s}}`).join('<br>');
}


// task3
function cartesian(A,B){
let res=[];
for(let a of A) for(let b of B) res.push(`(${a},${b})`);
return res;
}
function runTask3(){
let A=parseSet(document.getElementById('t3a').value);
let B=parseSet(document.getElementById('t3b').value);
document.getElementById('res3').innerHTML=`A×B: ${cartesian(A,B)}<br>B×A: ${cartesian(B,A)}`;
}


// task4
function union(a,b){return [...new Set([...a,...b])];}

function inter(a,b){return a.filter(x=>b.includes(x));}

function diff(a,b){return a.filter(x=>!b.includes(x));}

function sym(a,b){return union(diff(a,b),diff(b,a));}

function clearHighlights(){document.getElementById('highlights').innerHTML='';}

function drawCircle(x,color){
let p=document.createElementNS('http://www.w3.org/2000/svg','circle');
p.setAttribute('cx',x);p.setAttribute('cy',110);p.setAttribute('r',80);
p.setAttribute('fill',color);p.setAttribute('fill-opacity','0.25');
document.getElementById('highlights').appendChild(p);
}

function showVenn(op){
let A=parseSet(document.getElementById('t4a').value);
let B=parseSet(document.getElementById('t4b').value);
clearHighlights();
let result;

if(op==='union')
  {
    drawCircle(150,'orange');
    drawCircle(270,'orange');
    result=union(A,B);

  }
else if(op==='inter')
  {
    drawCircle(210,'orange');
    result=inter(A,B);
  }
else if(op==='diff')
  {
    drawCircle(150,'orange');
    result=diff(A,B);
  }
else{
  drawCircle(150,'orange');
  drawCircle(270,'orange');
  result=sym(A,B);
}
document.getElementById('res4').textContent=`Результат: {${result}}`;
}