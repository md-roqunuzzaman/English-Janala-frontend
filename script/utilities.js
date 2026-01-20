
// custom function ja 2ta perameter nibe 
const removeClass=(id,className)=>{
    const classRemove=document.getElementById(id)
    classRemove.classList.remove(className)
}
const addClass=(id,className)=>{
    const classAdd=document.getElementById(id)
    classAdd.classList.add(className)
}

const removeActiveclass=()=>{
   const activeBtn= document.getElementsByClassName('active')
   for(let btn of activeBtn){
    btn.classList.remove('active')
   }
    
}

const showLoader = () => {
  removeClass('loader', 'hidden')
}

const hideLoader = () => {
  addClass('loader', 'hidden')
}