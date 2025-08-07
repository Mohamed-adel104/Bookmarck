let closeBtn = document.querySelector("#closeBtn");
let mas = document.querySelector('.mas');
let regx = {
    bookName : /^\w{3,}$/,
    bookURL : /^(http|https)[:][/][/]\w{0,}[.].{2,}$/,
};
let bookList = [];
let bookmarkName = document.querySelector('#bookmarkName');
let bookmarkURL = document.querySelector('#bookmarkURL');
let submitBtn = document.querySelector('#submitBtn');
let list = document.querySelector('#tableContent');


if (localStorage.getItem('book') != null) {

    bookList = JSON.parse(localStorage.getItem('book'))
       
       displayBook();
   }else{
       bookList = [];
   };


bookmarkName.addEventListener('input' , function (e) {
    
    if (regx.bookName.test(bookmarkName.value)) {
        bookmarkName.classList.add('is-valid')
        bookmarkName.classList.remove('is-invalid')

    }else{
        bookmarkName.classList.add('is-invalid')
        bookmarkName.classList.remove('is-valid')

    };

});

bookmarkURL.addEventListener('input' , function (e) {
    
    if (regx.bookURL.test(bookmarkURL.value)) {
        bookmarkURL.classList.add('is-valid')
        bookmarkURL.classList.remove('is-invalid')

    }else{
        bookmarkURL.classList.add('is-invalid')
        bookmarkURL.classList.remove('is-valid')

    };

});

closeBtn.addEventListener('click', function (e) {

    e.stopPropagation;

    mas.classList.add('d-none');
    
});

function displayBook() {
    
    let books = ``;

    for (let i = 0; i < bookList.length; i++) {
       
        books += `  <tr>
                        <td>${i + 1}</td>
                        <td>${bookList[i].bname}</td>
                        <td>
                            <button class="btn btn-visit" onclick='visit(${i})'  data-index="${i + 1}">
                              <i class="fa-solid fa-eye pe-2"></i>Visit
                            </button>
                        </td>
                        <td>
                            <button class="btn btn-delete pe-2" onclick='delet(${i})'  data-index="${i + 1}">
                                <i class="fa-solid fa-trash-can"></i>
                                Delete
                            </button>
                        </td>
                    </tr>`
        
    };

    list.innerHTML = books;

}


submitBtn.addEventListener('click' , function () {
    
   let bookData = {
    bname : bookmarkName.value,
    burl : bookmarkURL.value,
   };


    if (regx.bookName.test(bookmarkName.value)&&regx.bookURL.test(bookmarkURL.value)) {
        bookList.push(bookData);
        displayBook();
        localStorage.setItem('book' , JSON.stringify(bookList))
 
        bookData = {
        bname : bookmarkName.value = null,
        burl : bookmarkURL.value = null,
    }
    }else{
        mas.classList.remove('d-none');
    };
   
});

function visit(i) {
    
    window.open(`${bookList[i].burl}`,"_blank")
};
function delet(i) {
    bookList.splice(i,1);
    localStorage.setItem('book' , JSON.stringify(bookList))
    displayBook();

};
