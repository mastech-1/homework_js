/*
Написать 2 функции:

    шифратор пароля - функция принимает пароль, разбивает по символам, 
    меняет местами какие-то буквы по заданному алгоритму и возвращает строку.

    проверка пароля - принимает зашифрованный пароль и второй пароль. 
    Воспроизводит алгоритм назад на зашифрованном пароле и возвращает true, 
    если он совпадает со втором паролем и false, если нет.

crypto(‘password’) -> ssapdorw
check(‘ssapdorw’, ‘password’) -> true
check(‘ssapdorw’, ‘wrong’) -> false
*/
const password = 'password';

function crypto(password) {
    const massPw = password.split('');
    switch (true) {
        case true:
            massPw.push(massPw.shift());
        case true:
            massPw.push(massPw.shift());
        case true:
            massPw.push(massPw.shift());
        case true:
            massPw.reverse(); 
            break;  
    }
    return massPw.join('');
}

function check(cryptoPW, twoPW) {
    const massCryptoPW = cryptoPW.split('');
    switch (true) {
        case true:
            massCryptoPW.reverse();
        case true:
            massCryptoPW.unshift(massCryptoPW.pop());
        case true:
            massCryptoPW.unshift(massCryptoPW.pop());
        case true:
            massCryptoPW.unshift(massCryptoPW.pop());
            break;
    }
    if (massCryptoPW.join('') === twoPW) {
        return true;
    }
    return false;
}

console.log(crypto(password));
console.log(check('sapdrows', password));
console.log(check('sapdrows', 'wrong'));