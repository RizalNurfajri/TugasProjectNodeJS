const Book = require('../book');
const BookManager = require('../bookManager');

describe('BookManager', () => {
  let bookManager;

  beforeEach(() => {
    bookManager = new BookManager();
  });

  test('Test menambahkan buku', () => {
    const book = new Book("Test Book", "Test Author", 2023);
    bookManager.addBook(book);
    expect(bookManager.getBookCount()).toBe(1);
  });

  test('Test menghapus buku yang ada', () => {
    const book = new Book("To Remove", "Author", 2023);
    bookManager.addBook(book);

    const removed = bookManager.removeBook("To Remove");
    expect(removed).toBe(true);
    expect(bookManager.getBookCount()).toBe(0);
  });

  //Lengkapi Unit Test dibawah untuk buku yang memang tidak terdapat pada list
  test('Test menghapus buku yang tidak ada', () => {
    // tidak ada buku apa pun
    let removed = bookManager.removeBook("Tidak Ada");
    expect(removed).toBe(false);
    expect(bookManager.getBookCount()).toBe(0);

    // tambahkan satu buku lain, tetap gagal saat hapus judul berbeda
    const b = new Book("Algoritma", "Andi", 2020);
    bookManager.addBook(b);
    removed = bookManager.removeBook("Basis Data");
    expect(removed).toBe(false);
    expect(bookManager.getBookCount()).toBe(1);
  });

  //Lengkapi Unit Test dibawah untuk bmencari buku berdasarkan penulis
  test('Test mencari buku berdasarkan author', () => {
    const b1 = new Book("Algoritma", "Andi", 2020);
    const b2 = new Book("Struktur Data", "Andi", 2021);
    const b3 = new Book("Jaringan", "Budi", 2022);
    bookManager.addBook(b1);
    bookManager.addBook(b2);
    bookManager.addBook(b3);

    const result = bookManager.findBooksByAuthor("Andi");
    expect(result.length).toBe(2);
    // objek yang sama (referensi) dikembalikan, jadi bisa dibandingkan langsung
    expect(result).toEqual([b1, b2]);
  });

  //Lengkapi Unit Test dibawah untuk seluruh buku yang ada di dalam list
  test('Test mendapatkan semua buku', () => {
    const b1 = new Book("Pemrograman Dasar", "Caca", 2019);
    const b2 = new Book("Basis Data", "Dedi", 2020);
    bookManager.addBook(b1);
    bookManager.addBook(b2);

    const all = bookManager.getAllBooks();
    expect(all.length).toBe(2);
    expect(all).toEqual([b1, b2]);

    // pastikan yang dikembalikan adalah salinan (bukan referensi internal)
    all.pop();
    expect(bookManager.getBookCount()).toBe(2);
  });

  test('Test mencari buku berdasarkan author', () => {
    const b1 = new Book("Algoritma", "Andi", 2020);
    const b2 = new Book("Struktur Data", "Andi", 2021);
    bookManager.addBook(b1);
    bookManager.addBook(b2);

    const result = bookManager.findBooksByAuthor("Andi");

    // Seharusnya 2, tapi di expect 3 biar FAIL
    expect(result.length).toBe(3);
  });

});
