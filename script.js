const dummyData = [
    'Geralt','Yennefer','Triss','Ciri','Dixon',
    'Zelda','Jason','Kratos','Arthur','Michel',
    'Trevor','Franklin','Lester','Lucia','Kribby',
    'Crane','Lara','Cloud','Tifa','Pac-Man',
    'Mario','Sonic','Nathan','Kazama','Heihachi'
]
const pages = ['1','2','3','4','5']


const pageURL = new URL(window.location.href)
const page = pageURL.searchParams.get('page')||1
const totalPage = Math.ceil(dummyData.length/5)
const start = (page-1)*5
const end = page*5

const url = pageURL.origin+pageURL.pathname+"?page="

console.log(pageURL)

dummyData.slice(start,end).forEach((index) => {
    const paraCreation = document.createElement('p')

    paraCreation.textContent = index

    document.body.append(paraCreation)
})

const pageDiv = document.createElement('div')
pageDiv.classList.add('nav')
pages.forEach((index) => {
    const navBtn = document.createElement('a')
    navBtn.setAttribute('href', url+index)
    navBtn.textContent = index

    pageDiv.append(navBtn)
    document.body.append(pageDiv)
})