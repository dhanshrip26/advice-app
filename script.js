async function getadvice(){
   let call= await fetch("https://api.adviceslip.com/advice")
    console.log(call);
    let data = await call.json()
    console.log(data)
    let advice = data.slip.advice

    let div = document.getElementById('advice')
    advice.innertext = advice
    div.append(advice)
    advice.innertext = " "
}