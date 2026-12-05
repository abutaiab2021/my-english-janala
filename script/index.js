const loadLessons = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all")//promise korte lessons response dibe
        .then(res => res.json())//promise korse vai ami tomke json level divo
        .then(json => {
            dispalyLessons(json.data);
        })
};

const loadLevelWord = (id) => {
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    fetch(url)
        .then(res => res.json())
        .then(json => displayLevelWord(json.data));
}

// {
//     "id": 1,
//     "level": 1,
//     "word": "Apple",
//     "meaning": "আপেল",
//      "pronunciation": "অ্যাপল"
// }

const displayLevelWord = (words) => {
    // 1. get the container & empty
    const wordContainer = document.getElementById("word-container");
    wordContainer.innerHTML = "";

    if (words.length === 0) {
        // alert("no word detekted");
        wordContainer.innerHTML = `
        <div class=" text-center col-span-full py-10 space-y-6 font-bangla">
            <img class="mx-auto" src="./assets/alert-error.png" alt="">
            <p class="font-semibold">আপনি এখনো কোন Lesson Select করেন নি</p>
            <h2 class="text-4xl font-bold">একটি Lesson Select করুন।</h2>
        </div>
        `
        return;
    }

    // 2. get into every word
    for (const word of words) {
        // console.log(word);
        // 3. create element
        const card = document.createElement("div");
        card.innerHTML = `
            <div class="bg-white text-center py-10 px-5 rounded-xl shadow-sm space-y-3">
                <h2 class="text-4xl font-bold">${word.word ? word.word : "শব্দ পাওয়া যায় নি"}</h2>
                <p class="text-2xl font-medium">Meaning /Pronounciation</p>
                <div class="text-2xl font-semibold font-bangla">"${word.meaning ? word.meaning : "অর্থ পাওয়া যায় নি"} / ${word.pronunciation ? word.pronunciation : "উচ্চারন পাওয়া যায় নি"}"</div>
                <div class="flex justify-between items-center">
                <button onclick="my_modal_5.showModal()" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-circle-info"></i></button>
                <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-volume"></i></button>
                </div>
            </div>
        `;
        // console.log(card);
        // 4.append child into container
        wordContainer.appendChild(card);
    }
}

const dispalyLessons = (lessons) => {
    // 1. get the container & empty
    const levelContainer = document.getElementById("level-container");
    levelContainer.innerHTML = "";

    // 2. get into every lessons
    lessons.forEach(lesson => {
        // 3. create element
        const btnDiv = document.createElement("div");
        btnDiv.innerHTML = `
            <button onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary">
            <i class="fa-solid fa-book-open"></i>Lesson -${lesson.level_no}
            </button>
        `
        // 4.append into container
        levelContainer.append(btnDiv);
    })
}

// call load function
loadLessons();