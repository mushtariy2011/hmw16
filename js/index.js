// splice(startNum, deletedCount, put)
// let arr = [1, 2, 3, 4, 5, 6, 7]
// console.log(arr.splice(2, 3, 4, 'ji'));
// console.log(arr);

let name = ["durdona", "madina", "ziyoda", "mushtariy", "mubina", "zulayho"]
console.log(name.splice(1, 1,  "jinnilar"));
console.log(name);

let year = [2011, 2012, 2010, 2009, 2000]
console.log(year.splice(1, 1, 1999));
console.log(year);

let animals =["rabbit", "tiger", "lion", "fish", "bear"]
console.log(animals.splice(3, 1, "pumpkins"));
console.log(animals);



// indexOf() - valueni joylashagan indexini qaytaradi
// let nums = ['salom', 'lorem', 'qwerty']
// console.log(nums.indexOf('lorem'));

  console.log(name.indexOf("ziyoda"));

  console.log(year.indexOf(2011))

  console.log(animals.indexOf("tiger"));
  
  
  // includes() - valuelar har biri shartga mos bolsa true aks holda false qaytadi => && bilan bir hil

  console.log(name.every(count => count.length > 5));


  console.log(year.every(day => day.length < 4));


  console.log(animals.every(pet => pet.length > 3));

  // some() - valuelardan birortasi shartga mos bolsa doim true qaytadi => \\ bilan bir hil
  // let pumpkins = students.some(pumpkin => pumpkin.includes('i'))
// console.log(pumpkins);



  
  
  

