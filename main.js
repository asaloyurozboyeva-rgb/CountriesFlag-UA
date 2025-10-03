let request = new XMLHttpRequest
let ul = document.getElementById('ul')
let btn = document.getElementById('btn')
let inp = document.getElementById('inp')

request.addEventListener('readystatechange', ()=>{
    if(request.readyState == 4){
    let data = JSON.parse(request.responseText)
    data.forEach((item)=>{
    ul.innerHTML += `
    
    <li class="card">
    <img src=${item.flags.png} />
    <h1>${item.name.common}</h1>
    </li>`
    })
    }
})
inp.addEventListener('input', ()=>{
    let card = document.querySelectorAll('.card')
    let val = inp.value 

    card.forEach((item)=>{
        if(item.lastElementChild.textContent.toLowerCase().includes(val)){
            item.classList.remove('hidden')
        }else{
            item.classList.add('hidden')
        }
    })
})

request.open('GET', 'https://restcountries.com/v3.1/all?fields=name,flags')
request.send()