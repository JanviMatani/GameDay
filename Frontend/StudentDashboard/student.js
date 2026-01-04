let tabley = document.querySelector('.tabley')
let namey = document.querySelector('.name')
let marks = document.querySelector('.marks')
let btn = document.querySelector('.btn')
let sort = document.querySelector('.sort')
let search = document.querySelector('.search')
let input = document.querySelector('.input')

//Array for storing objects of name and marks
let arr = []

// for pushing objects in teh array
function fetchDetails() {
    let obj = {
        name:namey.value,
        marks:marks.value
    }

    arr.push(obj)
    renderMarks(arr)

    namey.value = ''
    marks.value = ''
}

//for appending in the table

function renderMarks(arr) {
    tabley.innerHTML = `
        <tr>
            <th>Name</th>
            <th>Marks</th>
        </tr>
    `

    arr.forEach(student => {
        let tr = document.createElement('tr')
        let td1 = document.createElement('td')
        let td2 = document.createElement('td')

        td1.textContent = student.name
        td2.textContent = student.marks

        tr.appendChild(td1)
        tr.appendChild(td2)
        tabley.appendChild(tr)
    })
}

//sorting the array
function sortMarks() {
    arr.sort((a, b) => b.marks - a.marks)
    renderMarks(arr)
}


//for searching by name
search.addEventListener('click', ()=>{
    let searchy = input.value

    let filteredStudents = arr.filter(student =>
        student.name.includes(searchy)
    )

    renderMarks(filteredStudents)
})


btn.addEventListener('click', fetchDetails)

sort.addEventListener('click', sortMarks)
