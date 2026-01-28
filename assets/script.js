function yesClicked(){
    document.body.innerHTML=`
    <div style="text-align:center; color:white;">
    <h1>YAAAAAAAAY</h1>
    <p>You have made me so so so happy ngl</p>
    </div>
    `;
}
function moveNo(){
    const btn=document.getElementByld("noBtn");
    btn.style.left= Math.random() *200 - 100 +"px";
    btn.style.top= Math.random() *200 - 100 +"px";
}