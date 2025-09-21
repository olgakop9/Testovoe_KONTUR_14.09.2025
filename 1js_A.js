// Входные данные 
const width = 3;
const height = 2;

// Таблица 1 - коты (1=рыжий, 0=не рыжий)
const cats = ["001", "010"];

// Таблица 2 - кошки (1=рыжий, 0=не рыжий)  
const koshki = ["001", "110"];

// Создаем таблицу для котят
const kittens = [];

// Проходим по всем ячейкам
for (let i = 0; i < height; i++) {
    let row = "";
    
    for (let j = 0; j < width; j++) {
        const cat = cats[i][j];
        const female = koshki[i][j];
        
        // Котенок рыжий ТОЛЬКО если оба родителя рыжие
        if (cat === "1" && female === "1") {
            row += "1";  // оба рыжие - котенок рыжий
        } else {
            row += "0";  // в остальных случаях - не рыжий
        }
    }
    
    kittens.push(row);
}

// Выводим результат
console.log("Таблица котят:");
for (let row of kittens) {
    console.log(row);
}