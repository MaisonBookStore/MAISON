const books = [
  {
    title: "Trash of The Count Family",
    author: "Antoine de Saint-Exupéry",
    category: "fiction",
    price: 750000,
    image: "cale.img"
  },
  {
    title: "Got Dropped Into a Ghost Story and Still Gotta Work",
    author: "Jane Austen",
    category: "romance",
    price: 250000,
    image: "GSGW.img"
  },
  {
    title: "Lord Of The Mysteries",
    author: "J.R.R. Tolkien",
    category: "fantasy",
    price: 230000,
    image: "klein.img"
  },
  {
    title: "Omniscient Reader View point",
    author: "Charlotte Brontë",
    category: "classic",
    price: 300000,
    image: "orvbook.img"
  },
  {
    title: "My Beloved Oppressor",
    author: "Louisa May Alcott",
    category: "fiction",
    price: 235000,
    image: "mybelovedoppressor.img"
  },
  {
    title: "How To Get My Husband On My Side",
    author: "Jane Austen",
    category: "romance",
    price: 400000,
    image: "ruby.img"
  },
  {
    title: "A stepmother marcheen",
    author: "Frances Hodgson Burnett",
    category: "romance,fantasy",
    price: 190000,
    image: "shuri.img"
  },
  {
    title: "Villains Are Destined to Die ",
    author: "Patrick Rothfuss",
    category: "fantasy",
    price: 500000,
    image: "penelope.img"
  }

];



let cart = [];
let favorites = [];
let currentCategory = "all";
let favoriteMode = false;

function renderBooks(data) {
  const container = document.getElementById("book-list");

  container.innerHTML = data.length ? data.map(book => {
    const index = books.indexOf(book);
    const liked = favorites.includes(index);

    return `
      <div class="book-card">
        <img src="${book.image}" alt="${book.title}"
        onerror="this.src='https://placehold.co/300x400/e8ded0/634638?text=MAISON'">
        <h3>${book.title}</h3>
        <p>${book.author}</p>
        <p class="price">Rp ${book.price.toLocaleString("id-ID")}</p>
        <button onclick="addToCart(${index})">Add to Bag</button>
        <button class="favorite" onclick="toggleFavorite(${index})">
          ${liked ? "♥" : "♡"}
        </button>
      </div>
    `;
  }).join("") : "<p>No books found.</p>";
}

function filterBooks(category, button) {
  currentCategory = category;
  favoriteMode = false;

  document.querySelectorAll(".categories button")
    .forEach(btn => btn.classList.remove("active"));

  button.classList.add("active");
  updateBooks();
}

function updateBooks() {
  let result = books.filter(book =>
    currentCategory === "all" ||
    book.category === currentCategory
  );

  if (favoriteMode) {
    result = result.filter(book =>
      favorites.includes(books.indexOf(book))
    );
  }

  const keyword = document.getElementById("search")
    .value.toLowerCase();

  result = result.filter(book =>
    book.title.toLowerCase().includes(keyword) ||
    book.author.toLowerCase().includes(keyword)
  );

  renderBooks(result);
}

function addToCart(index) {
  cart.push(books[index]);
  document.getElementById("cart-count").textContent = cart.length;
  alert("Book added to your bag!");
}

function toggleFavorite(index) {
  if (favorites.includes(index)) {
    favorites = favorites.filter(item => item !== index);
  } else {
    favorites.push(index);
  }
  updateBooks();
}

function showFavorites() {
  favoriteMode = !favoriteMode;
  updateBooks();
  document.getElementById("books").scrollIntoView();
}

function showCart() {
  if (cart.length === 0) {
    alert("Your bag is still empty!");
    return;
  }

  const total = cart.reduce((sum, book) => sum + book.price, 0);
  const items = cart.map(book => book.title).join("\n");

  alert(
    "YOUR MAISON BAG\n\n" + items +
    "\n\nTotal: Rp " + total.toLocaleString("id-ID")
  );
}

document.getElementById("search")
  .addEventListener("input", updateBooks);

renderBooks(books);

function kirimWhatsApp(event) {
        event.preventDefault();

        // GANTI NOMOR WHATSAPP DI BAWAH INI (Gunakan kode negara 62 tanpa tanda + atau 0 di depan)
        const nomorWA = "6282314562300"; 

        const nama = document.getElementById("nama").value;
        const pesan = document.getElementById("pesan").value;

        const teksPesan = `Halo Admin, perkenalkan saya *${nama}*.\n\n${pesan}`;
        const urlWA = `https://wa.me/${nomorWA}?text=${encodeURIComponent(teksPesan)}`;

        window.open(urlWA, "_blank");
    }