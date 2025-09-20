const letters = [
  'A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z',
  'a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z',
  '1','2','3','4','5','6','7','8','9','10',
  '!','@','#','$','%','^','&','*','(',')','-','_','+','=','[',']','{','}','|',';',':','"',',','.','<','>','/','?'
]


let select = document.querySelector('.selector')

document.querySelector('.generate')
  .addEventListener('click', () => {
    if (select.value === 'Weak') {
      let word = Math.floor(Math.random() * letters.length);
      let word2 = Math.floor(Math.random() * letters.length);
      let word3 = Math.floor(Math.random() * letters.length);
      let word4 = Math.floor(Math.random() * letters.length);
      let word5 = Math.floor(Math.random() * letters.length);
      let word6 = Math.floor(Math.random() * letters.length);
      
      let randomElement = letters[word];
      let randomElement2 = letters[word2];
      let randomElement3 = letters[word3];
      let randomElement4 = letters[word4];
      let randomElement5 = letters[word5];
      let randomElement6 = letters[word6];
      let password = randomElement += randomElement2 += randomElement3 += randomElement4 += randomElement5 += randomElement6
      
      document.querySelector('.password').innerHTML = password;
    } else if(select.value === 'Normal'){
      let word = Math.floor(Math.random() * letters.length);
      let word2 = Math.floor(Math.random() * letters.length);
      let word3 = Math.floor(Math.random() * letters.length);
      let word4 = Math.floor(Math.random() * letters.length);
      let word5 = Math.floor(Math.random() * letters.length);
      let word6 = Math.floor(Math.random() * letters.length);
      let word7 = Math.floor(Math.random() * letters.length);
      let word8 = Math.floor(Math.random() * letters.length);
      
      let randomElement = letters[word];
      let randomElement2 = letters[word2];
      let randomElement3 = letters[word3];
      let randomElement4 = letters[word4];
      let randomElement5 = letters[word5];
      let randomElement6 = letters[word6];
      let randomElement7 = letters[word7];
      let randomElement8 = letters[word8];
      let password = randomElement += randomElement2 += randomElement3 += randomElement4 += randomElement5 += randomElement6 += randomElement7 += randomElement8
      document.querySelector('.password').innerHTML = password;
    } else if(select.value === 'Strong'){
      let word = Math.floor(Math.random() * letters.length);
      let word2 = Math.floor(Math.random() * letters.length);
      let word3 = Math.floor(Math.random() * letters.length);
      let word4 = Math.floor(Math.random() * letters.length);
      let word5 = Math.floor(Math.random() * letters.length);
      let word6 = Math.floor(Math.random() * letters.length);
      let word7 = Math.floor(Math.random() * letters.length);
      let word8 = Math.floor(Math.random() * letters.length);
      let word9 = Math.floor(Math.random() * letters.length);
      let word10 = Math.floor(Math.random() * letters.length);
      let word11 = Math.floor(Math.random() * letters.length);
      let word12 = Math.floor(Math.random() * letters.length);
      
      let randomElement = letters[word];
      let randomElement2 = letters[word2];
      let randomElement3 = letters[word3];
      let randomElement4 = letters[word4];
      let randomElement5 = letters[word5];
      let randomElement6 = letters[word6];
      let randomElement7 = letters[word7];
      let randomElement8 = letters[word8];
      let randomElement9 = letters[word9];
      let randomElement10 = letters[word10];
      let randomElement11 = letters[word11];
      let randomElement12 = letters[word12];
      
      let password = randomElement += randomElement2 += randomElement3 += randomElement4 += randomElement5 += randomElement6 += randomElement7 += randomElement8 += randomElement9 += randomElement10 += randomElement11 += randomElement12
      document.querySelector('.password').innerHTML = password;
    } else  if(select.value === 'Very strong'){
      let word = Math.floor(Math.random() * letters.length);
      let word2 = Math.floor(Math.random() * letters.length);
      let word3 = Math.floor(Math.random() * letters.length);
      let word4 = Math.floor(Math.random() * letters.length);
      let word5 = Math.floor(Math.random() * letters.length);
      let word6 = Math.floor(Math.random() * letters.length);
      let word7 = Math.floor(Math.random() * letters.length);
      let word8 = Math.floor(Math.random() * letters.length);
      let word9 = Math.floor(Math.random() * letters.length);
      let word10 = Math.floor(Math.random() * letters.length);
      let word11 = Math.floor(Math.random() * letters.length);
      let word12 = Math.floor(Math.random() * letters.length);
      let word13 = Math.floor(Math.random() * letters.length);
      let word14 = Math.floor(Math.random() * letters.length);
      let word15 = Math.floor(Math.random() * letters.length);
      let word16 = Math.floor(Math.random() * letters.length);
      
      let randomElement = letters[word];
      let randomElement2 = letters[word2];
      let randomElement3 = letters[word3];
      let randomElement4 = letters[word4];
      let randomElement5 = letters[word5];
      let randomElement6 = letters[word6];
      let randomElement7 = letters[word7];
      let randomElement8 = letters[word8];
      let randomElement9 = letters[word9];
      let randomElement10 = letters[word10];
      let randomElement11 = letters[word11];
      let randomElement12 = letters[word12];
      let randomElement13 = letters[word13];
      let randomElement14 = letters[word14];
      let randomElement15 = letters[word15];
      let randomElement16 = letters[word16];
      
      let password = randomElement += randomElement2 += randomElement3 += randomElement4 += randomElement5 += randomElement6 += randomElement7 += randomElement8 += randomElement9 += randomElement10 += randomElement11 += randomElement12 += randomElement13 +=randomElement14 += randomElement15 += randomElement16
      document.querySelector('.password').innerHTML = password;
    }
})