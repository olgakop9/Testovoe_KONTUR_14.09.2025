// Входные данные (мелодия кота)
const musicTema = "101";

// Длина мелодии
const n = musicTema.length;

// Если мелодия из одного символа
if (n === 1) {
    console.log(1);
} else {
    let found = 0;
    
    // находим каждый символ по очереди
    for (let i = 0; i < n; i++) {
        // Создаем новую мелодию без i-го символа
        let newMusic = musicTema.slice(0, i) + musicTema.slice(i + 1);
        
        // Считаем единицы на четных и нечетных позициях
        let evenNum = 0; // четные позиции (2,4,6...)
        let oddNum = 0;  // нечетные позиции (1,3,5...)
        
        for (let j = 0; j < newMusic.length; j++) {
            if (newMusic[j] === '1') {
                if ((j + 1) % 2 === 0) {
                    evenNum++; // четная позиция
                } else {
                    oddNum++;  // нечетная позиция
                }
            }
        }
        
        // Если стало поровну - нашли ответ
        if (evenNum === oddNum) {
            found = i + 1; // +1 потому что нумерация с 1
            break;
        }
    }
    
    console.log(found);
}