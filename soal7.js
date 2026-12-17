let teks = ''
let hasil = 0
for (let a = 1; a <= 5; a++) {
    teks += a + (a < 5 ? ' + ' : ' ')
    hasil += a
}
console.log(teks + '= ' + hasil)