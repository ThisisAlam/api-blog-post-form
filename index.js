let postArray = []

function renderPost(objArray){
    let html =''
    objArray.forEach((obj) => {
        html += 
        `<h3>${obj.title}</h3>
        <p>${obj.body}</p>
        <hr />`
    })
    const blogPostContainer = document.getElementById('blog-post-container')
        blogPostContainer.innerHTML = html
}

fetch(' https://apis.scrimba.com/jsonplaceholder/posts')
    .then(response => response.json())
    .then(data => {
        postArray = data.slice(0,5)
        console.log(postArray)
        renderPost(postArray)
    })
    
const btn = document.getElementById('btn') 
const form = document.getElementById('blog-form') 

form.addEventListener('submit', (e) => {
    e.preventDefault()
    const title = document.getElementById('title-el').value
    const body = document.getElementById('body-el').value
    const formData = {
        title: title,
        body: body
    }
    console.log(formData)
    postArray.unshift(formData)
    console.log(postArray)
    renderPost(postArray)
    document.getElementById('title-el').value = ''
    document.getElementById('body-el').value = ''
})