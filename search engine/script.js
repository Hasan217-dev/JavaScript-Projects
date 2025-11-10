const searchForm = document.getElementById('Search-form')
const searchBox = document.getElementById('Search-box')
const searchResult = document.getElementById('search-result')
const showMorebtn = document.getElementById('show-more-btn')


const accessKey = 'JW4kAS9Nz1Nm3ms4gsVsX5ILfpsO-zPrHFDcnrhDE34'
let keyword = "";
let page = 1;

async function searchImages() {
    keyword = searchBox.value;
    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accessKey}&per_page=12`;

    const response = await fetch(url);
    const data = await response.json()


    if(page === 1){
        searchResult.innerHTML = '';

    }

    const results = data.results

    results.map(function(result){
        const image  = document.createElement('img')
        image.src = result.urls.small;

        const ImageLink = document.createElement('a');
        ImageLink.href = result.links.html;
        ImageLink.target = '_blank';

        ImageLink.appendChild(image)

        searchResult.appendChild(ImageLink)
    })
    showMorebtn.style.display = 'block'
    
}

searchForm.addEventListener('submit' , function(e){
    e.preventDefault()
    page = 1
    searchImages()
})

showMorebtn.addEventListener('click' , function(){
    page++;
    searchImages()
})