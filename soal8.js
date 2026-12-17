let teks = ''
let hasil = 50
for(let a = 50; a >= 10; a-=10) {
    teks += a + (a > 10 ? ' - ' : ' ')
    if(a < 50) hasil -= a
}
console.log(teks + ' = ' + hasil)