// let demo = document.querySelector("#btn")
// demo.onclick = (e) => {
//     // console.log("click me 1 time")
//     console.log(e)
//     console.log(e.type)
//     console.log(e.target)
// }

// let demo2 = document.querySelector("#btn1")
// demo2.onblclick = () => {
//     // console.log("click me 2 times")
// }
 
// let test = document.querySelector("#para")
// test.onmouseover = () => {
//     console.log("i am inside the box")
// }
const toggleBtn = document.getElementById("toggleBtn");

toggleBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        toggleBtn.textContent = "Light Mode";
    } else {
        toggleBtn.textContent = "Dark Mode";
    }
});