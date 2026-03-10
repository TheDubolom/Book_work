import { catalog } from './catalog.js'

const century = 20;
const search = 'Иван'

//console.log(catalog)

//Задание 1
console.log("")
let langs = []
for(let i = 0; i < catalog.length; i++){
    let book_lang = catalog[i].language
    if(!langs.includes(book_lang)){
        langs.push(book_lang)
    }
}
console.log("Языки, встречающиеся в каталоге:", langs)

//Задание 2
console.log("")
function get_century(catalog, n){
    return Number(String(catalog[n].year).slice(0,2)) + 1
}

let str
for(let i = 0; i < catalog.length; i++){
    if(get_century(catalog, i) == century){
        str = `Книга "${catalog[i].title}", написана в ${catalog[i].year} году.`
        console.log(str)
    }
}

//Задание 3
console.log("")
console.log(`По вашему запросу "${search}" были найдены следующие результаты:`)
for(let i = 0; i < catalog.length; i++){
    let To_Search = (catalog[i].title + " " + catalog[i].author).toLowerCase()
    if(To_Search.includes(search.toLowerCase())){
        str = `Книга "${catalog[i].title}", от автора ${catalog[i].author}.`
        console.log(str)
    }
}