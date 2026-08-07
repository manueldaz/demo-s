document.addEventListener("DOMContentLoaded", () => {
  const books = [
    {title: "The Quantum World", author: "Brian Cox", category: "Science", desc: "A fascinating journey into quantum mechanics.", img:"images/quantum.jpg"},
    {title: "Pride and Prejudice", author: "Jane Austen", category: "Literature", desc: "A timeless romantic classic exploring social class and love.", img:"images/pride.jpg"},
    {title: "Modern Algebra Essentials", author: "Oluwaseun Ade", category: "Mathematics", desc: "Comprehensive coverage of algebraic formulas and equations.", img:"images/algebra.jpg"},
    {title: "African History Unveiled", author: "Ngozi Nwosu", category: "History", desc: "Exploring Africa’s heritage and historical civilizations.", img:"images/history.jpg"},
    // Add more books as needed
  ];

  let currentPage = 1;
  const perPage = 2;
  let filteredBooks = [...books];

  const libraryGrid = document.getElementById("libraryGrid");
  const searchInput = document.getElementById("librarySearch");
  const categoryFilter = document.getElementById("categoryFilter");
  const pageInfo = document.getElementById("pageInfo");
  const prevBtn = document.getElementById("prevPage");
  const nextBtn = document.getElementById("nextPage");

  function renderBooks() {
    libraryGrid.innerHTML = "";
    const start = (currentPage - 1) * perPage;
    const end = start + perPage;
    const pageBooks = filteredBooks.slice(start, end);

    if(pageBooks.length === 0) {
      libraryGrid.innerHTML = "<p style='text-align:center;'>No books found.</p>";
      return;
    }

    pageBooks.forEach(book => {
      const card = document.createElement("div");
      card.className = "book-card";
      card.innerHTML = `
        <img src="${book.img}" alt="${book.title}"/>
        <h4>${book.title}</h4>
        <p><strong>Author:</strong> ${book.author}</p>
        <p><strong>Category:</strong> ${book.category}</p>
        <button class="view-book">View Details</button>
      `;
      card.querySelector(".view-book").addEventListener("click", () => openBookModal(book));
      libraryGrid.appendChild(card);
    });

    pageInfo.textContent = `Page ${currentPage} of ${Math.ceil(filteredBooks.length / perPage)}`;
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === Math.ceil(filteredBooks.length / perPage);
  }

  searchInput.addEventListener("input", filterBooks);
  categoryFilter.addEventListener("change", filterBooks);

  function filterBooks() {
    const searchText = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    filteredBooks = books.filter(b => 
      b.title.toLowerCase().includes(searchText) &&
      (category ? b.category === category : true)
    );
    currentPage = 1;
    renderBooks();
  }

  prevBtn.addEventListener("click", () => { currentPage--; renderBooks(); });
  nextBtn.addEventListener("click", () => { currentPage++; renderBooks(); });

  // Modal Logic
  const bookModal = document.getElementById("bookModal");
  const closeBookModal = document.getElementById("closeBookModal");
  const borrowModal = document.getElementById("borrowModal");
  const closeBorrowModal = document.getElementById("closeBorrowModal");
  const openBorrowModalBtn = document.getElementById("openBorrowModal");
  const borrowBookTitleSpan = document.getElementById("borrowBookTitle");
  const borrowForm = document.getElementById("borrowForm");
  const backToBookBtn = document.getElementById("backToBook");
  const borrowedGrid = document.getElementById("borrowedBooks");

  let selectedBook = null;
  let borrowedBooks = [];

  function openBookModal(book) {
    selectedBook = book;
    document.getElementById("bookTitle").textContent = book.title;
    document.getElementById("bookAuthor").textContent = book.author;
    document.getElementById("bookCategory").textContent = book.category;
    document.getElementById("bookDesc").textContent = book.desc;
    document.getElementById("bookImage").src = book.img;
    bookModal.classList.add("active");
  }

  closeBookModal.addEventListener("click", () => bookModal.classList.remove("active"));
  bookModal.addEventListener("click", e => { if(e.target === bookModal) bookModal.classList.remove("active"); });

  openBorrowModalBtn.addEventListener("click", () => {
    borrowModal.classList.add("active");
    borrowBookTitleSpan.textContent = selectedBook.title;
    bookModal.classList.remove("active");
  });

  backToBookBtn.addEventListener("click", () => {
    borrowModal.classList.remove("active");
    bookModal.classList.add("active");
  });

  borrowForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("borrowerName").value;
    const days = parseInt(document.getElementById("borrowDays").value);
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + days);

    borrowedBooks.push({...selectedBook, borrower:name, days, due: dueDate.toLocaleDateString(), returned:false});
    renderBorrowedBooks();

    borrowModal.classList.remove("active");
    borrowForm.reset();
    alert(`"${selectedBook.title}" borrowed successfully!`);
  });

  function renderBorrowedBooks() {
    borrowedGrid.innerHTML = "";
    if(borrowedBooks.length === 0) {
      borrowedGrid.innerHTML = "<p>No books borrowed yet.</p>";
      return;
    }
    borrowedBooks.forEach(b => {
      const card = document.createElement("div");
      card.className = "borrowed-card";
      card.innerHTML = `
        <img src="${b.img}" alt="${b.title}" />
        <h4>${b.title}</h4>
        <p><strong>Borrower:</strong> ${b.borrower}</p>
        <p><strong>Due Date:</strong> ${b.due}</p>
        <p><strong>Status:</strong> ${b.returned ? 'Returned' : 'Borrowed'}</p>
        ${!b.returned ? `<button class="return-btn">Return</button>` : ''}
      `;
      if(!b.returned) {
        card.querySelector(".return-btn").addEventListener("click", () => {
          b.returned = true;
          renderBorrowedBooks();
        });
      }
      borrowedGrid.appendChild(card);
    });
  }

  renderBooks();
});
