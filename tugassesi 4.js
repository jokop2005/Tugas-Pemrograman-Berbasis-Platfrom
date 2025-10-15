const filmInterstellar = {
  judul: "Interstellar",
  tahunRilis: 2014,
  sutradara: "Christopher Nolan", 
  genre: ["sci-fi", "adventure", "drama"] 
};

filmInterstellar.tampilkanDetail = function() {
  return `
    Judul: ${this.judul}
    Tahun Rilis: ${this.tahunRilis}
    Sutradara: ${this.sutradara}
    Genre: ${this.genre.join(', ')}
    `; 
};

console.log("Sutradara:", filmInterstellar.sutradara);
console.log("Genre kedua:", filmInterstellar.genre[1]);
console.log("Detail film:", filmInterstellar.tampilkanDetail());