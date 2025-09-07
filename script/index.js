
console.log("i am js here");

const loadLessons = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
  .then((res) => res.json())
  .then((json) => displayLesson(json.data));
}

const loadLevelWord = (id) => {
  console.log(id);
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  console.log(url);
  fetch(url)
  .then((res) => res.json())
  .then((data) => displayLevelWord(data.data));

};

// {
//     "id": 81,
//     "level": 1,
//     "word": "Ball",
//     "meaning": "বল",
//     "pronunciation": "বল"
// }

const displayLevelWord = (words) => {
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML= "";

  if(words.length == 0){
    wordContainer.innerHTML= `
    <div class="bg-sky-200 text-center col-span-full p-4 ">
      <img class=" mx-auto" src="./assets/alert-error.png" alt="">
      <p>এই লেসনে এখনো Vocabulary যুক্ত করাা হয়নি!!</p>
      <h2 class="text-3xl mt-4 font-bold">পরের লেসনে যাওয়ার জন্য অনুরোধ করা হলো</h2>

     </div>
    
    `;
    return;
  }

// ? word.pronunciation : "pronunciation পাওয়া যায়নি"
// ? word.meaning : "অর্থ পাওয়া যায়নি"
// ? word : "শব্দ পাওয়া যায়নি"


  words.forEach((word) => {
    console.log(word);
    const card = document.createElement("div");
    card.innerHTML =`
     <div class="bg-white py-10 px-5 rounded-xl shadow-sm text-center">
        <h2 class=" text-bold text-2xl text-green-600 ">${word.word ? word.word : "word is not availabe"}</h2>
        <p class=" text-semibold font-bangla">pronounciation/meaning</p>
        <div>${word.pronunciation ? word.pronunciation : " pronunciation পাওয়া যায়নি "} / ${word.meaning ? word.meaning : " অর্থ পাওয়া যায় নি"}</div>

         <div class="flex justify-between items-center mt-3">
        <button class="bg-[#1A91FF10] hover:bg-[#1A91FF80] p-2"><i class="fa-solid fa-circle-info"></i></button>
        <button class="bg-[#1A91FF10] hover:bg-[#1A91FF80] p-2"><i class="fa-solid fa-volume-high"></i></button>
      </div>
      </div>
    `;
    wordContainer.append(card);
  });
  

}

const displayLesson = (lessons) => {
  console.log(lessons);

  const levelContainer = document.getElementById("level-container");
  levelContainer.innerHTML = "";

  for( lesson of lessons){
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `
    <button onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary" >
    <i class="fa-solid fa-book-open"></i>lesson - ${lesson.level_no}  </button>
    `;
    levelContainer.append(btnDiv);
  }


};

loadLessons();