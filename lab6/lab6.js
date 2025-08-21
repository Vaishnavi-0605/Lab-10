
document.getElementById("btn").addEventListener("click", 
    function()
    {
        document.getElementById('color-change').style.color="red";
    }
)

let count = 0; 
function incr() {
    count++;
    document.getElementById('counter').innerText = count;
}
function decr() {
    count--;
    document.getElementById('counter').innerText = count;
}