document.getElementById('login-btn').addEventListener('click',(event)=>{
event.preventDefault();
const NameBox=document.getElementById('name')
const Name=NameBox.value
console.log(Name)
 const passBox=document.getElementById('password')
 const pass=passBox.value;
 const convertedPass=parseInt(pass)
 if(isNaN(Name)  && Name.trim()!==""){
    
    if(convertedPass===123456){
alert('Login Successful')
removeClass('navbar',"hidden")
addClass('hero','hidden')
NameBox.value=''
passBox.value=''
    }
    else{
       alert('Invalid password contact with admin to get correct password')
    }
 }
 else{
    alert("Invalid Name")
 }
})
//


document.getElementById('logout').addEventListener('click',()=>{
   addClass('navbar','hidden')
   removeClass('hero','hidden')
})




const loadLevel=()=>{
   showLoader()
   fetch('https://openapi.programming-hero.com/api/levels/all')
   .then(res=>res.json())
   .then(data=>{displayLevel(data.data);hideLoader()}
)
   
}
loadLevel()

const displayLevel=(levelNames)=>{
for(let levelName of levelNames ){
   
   const lessonContainer=document.getElementById('lesson-container')
   const div =document.createElement('div')
   div.innerHTML=`
   <button id=${`btn-${levelName.level_no}`} onclick="loadWords(${levelName.level_no})"
            class="lesson-btn btn text-[#422AD5] border-[#422AD5] hover:bg-[#422AD5] hover:text-white font-bold"
          >
            <i class="fa-solid fa-book-open"></i>Lesson-${levelName.level_no}
          </button>
   `
   lessonContainer.appendChild(div)
   div.querySelectorAll('.lesson-btn').forEach(btn=>{
btn.addEventListener('click',()=>{
   addClass('default-container','hidden')
   
})



   })
   
}
}

const loadWords=(id)=>{
   showLoader()
   removeActiveclass()
   fetch(`https://openapi.programming-hero.com/api/level/${id}`)
   .then(res=>res.json())
   .then(data=>{displayLoadWords(data.data); hideLoader()})
  
   addClass(`btn-${id}`,'active')
   
}


const displayLoadWords=(totalwords)=>{
   console.log(totalwords)
   if(totalwords.length==0){
      console.log("kichui nai")
      addClass('word-container','hidden')
      addClass('default-container','hidden')
      removeClass('empty-container','hidden')
   }
   else{
      removeClass('word-container','hidden')
      addClass('empty-container','hidden')
      addClass('default-container','hidden')
   }
   const wordContainer=document.getElementById('word-container')
wordContainer.innerHTML = '';
for(let words of totalwords){
   // console.log(words)
   // console.log(words.word)
   


   const div=document.createElement('div')
   div.innerHTML=`<div class="text-center p-10 bg-white">
            <div>
              <h1>${words.word}</h1>
              <p class="mt-2">Meaning /Pronounciation</p>
              <h2 class="mt-3">${words.meaning}/${words.pronunciation}</h2>
            </div>
            <div class="flex justify-between mt-5">
              <i id='details' onclick="loadWordsDetails(${words.id})" class="fa-solid fa-circle-info p-2 bg-[#1A91FF10]"></i>
              <i class="fa-solid fa-volume-low p-2 bg-[#1A91FF10]"></i>
            </div>
          </div>`
          wordContainer.appendChild(div)
   };
   
}


const loadWordsDetails=(id)=>{
   showLoader()
   fetch(`https://openapi.programming-hero.com/api/word/${id}`)
   .then(res=>res.json())
   .then(data=>{displayLoadWordDetails(data.data);hideLoader()})
   
}

const displayLoadWordDetails=(wordDetails)=>{
   document.getElementById('details-modal').showModal();
console.log(wordDetails)
const detailsContainer=document.getElementById('details-container')
detailsContainer.innerHTML = ''; 

const div =document.createElement('div')
div.innerHTML=`<div class='p-5 border-[#EDF7FF] border border-2'>
<h3 class="text-lg font-bold">${wordDetails.word} ( <i class="fa-solid fa-microphone"></i> : ${wordDetails.pronunciation} )</h3>
<h2 class='font-bold mt-2'>meaning</h2>
<h2>${wordDetails.meaning}</h2>
<h3 class='font-bold'>Example</h3>
<P>${wordDetails.sentence}</p>
<h3>সমার্থক শব্দ গুলো</h3>
<div>
${wordDetails.synonyms.map(syn => `<button class='btn bg-[#1A91FF10] m-1'>${syn}</button>`).join('')}</div></div>
<div class="">
          <form method="dialog">
            <button class="btn bg-[#422AD5] text-white mt-3">Complete learning</button>
          </form>
        </div>`
       
        detailsContainer.appendChild(div)

}





