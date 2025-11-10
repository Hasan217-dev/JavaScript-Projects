// const box = document.getElementById('box')

// const listcontainer= document.getElementById('list-container')

// function addtask(){
//     if (box.value === '') {
//         alert("you must write something");   
//     }
//     else{
//         let li = document.createElement("li");
//         li.innerHTML = box.value;
//         listcontainer.appendChild(li);
//         let span = document.createElement('span')
//         span.innerHTML ='\u00d7'
//         li.appendChild(span)
//     }
//     box.value =''
//     savaData()
// }

// listcontainer.addEventListener('click' , function(e){
//     if (e.target.tagName === 'LI') {
//         e.target.classList.toggle("checked")  
//         savaData()
//     }else{
//         e.target.tagName ==='Span'
//         e.target.parentElement.remove();
//         savaData()
//     }
    
// })
// function savaData() {
    
//     localStorage.setItem("data" , listcontainer.innerHTML)
// }
// function showData(){
//     listcontainer.innerHTML = localStorage.getItem("data")
// }
// showData()
