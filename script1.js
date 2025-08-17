document.addEventListener('DOMContentLoaded', function() {
    let web = document.querySelector('.destinations');
    let pro = [
        { id: 1, name: "Ooty", image: "https://www.travelandleisureasia.com/wp-content/uploads/sites/2/2020/07/Feature-image-Ooty-Hidden-Spots.jpg" },
        { id: 2, name: "Kodaikanal", image: "https://assets-news.housing.com/news/wp-content/uploads/2022/07/15014935/Places-To-Visit-In-Kodaikanal-feature-compressed.jpg" },
        { id: 3, name: "Kanchipuram", image: "https://travelogyindia.b-cdn.net/blog/wp-content/uploads/2018/05/Muttukadu-Boating.jpg" },
        { id: 4, name: "Kanniyakumari", image: "https://media-cdn.tripadvisor.com/media/photo-c/1280x250/0d/bb/cf/09/thiruvalluvar-statue.jpg" },
        { id: 5, name: "Mahabalipuram", image: "https://miro.medium.com/v2/resize:fit:768/1*zwCJD4_QWcC_QC-FyLd21w.jpeg" },
        { id: 6, name: "Chennai", image: "https://www.fabhotels.com/blog/wp-content/uploads/2023/01/Marina-Beach-min.jpg" },
        { id: 7, name: "Thanjavur", image: "https://i0.wp.com/www.tusktravel.com/blog/wp-content/uploads/2021/01/Best-Tourist-Places-to-Visit-in-Tanjore.jpg?fit=1076%2C715&ssl=1" },
        { id: 8, name: "Madurai", image: "https://miro.medium.com/v2/resize:fit:1400/1*clugctmZ9JjxcaQ6ESsk9g.jpeg" },
       
    ];

    for (let val of pro) {
        web.innerHTML += `
            <div class="product">
                <img src='${val.image}' alt='${val.name}'>
                <div class="product-info">
                    <p>${val.name}</p>
                    <button onclick="addToVisit(${val.id})">Add to visit</button>
                    <button onclick="learnMore(${val.id})">More Details</button>
                </div>
            </div>
        `;
    }

    let arrLocal = [];
    let arrSession = [];

    if (localStorage.getItem('product-ids')) {
        arrLocal = JSON.parse(localStorage.getItem('product-ids'));
    }

    if (sessionStorage.getItem('product-ids')) {
        arrSession = JSON.parse(sessionStorage.getItem('product-ids'));
    }

    window.addToVisit = (id) => {
        let item = pro.find(p => p.id === id);
        if (item) {
            if (!arrLocal.some(p => p.id === id)) {
                arrLocal.push(item);
                localStorage.setItem("product-ids", JSON.stringify(arrLocal));
            }

            if (!arrSession.some(p => p.id === id)) {
                arrSession.push(item);
                sessionStorage.setItem("product-ids", JSON.stringify(arrSession));
            }
        }
    };

    window.learnMore = (id) => {
        window.location.href = `site${id}.html`;
    };
});
