const form = document.getElementById('input-form');
const apikey= "1b8b5a57889b270c185892b6";



form.addEventListener('submit',function(event){
event.preventDefault();
const amount = document.getElementById('input').value;
const fromCurrency= document.getElementById('Currency-from').value;
const toCurrency= document.getElementById('to-currency').value;

console.log(amount,fromCurrency,toCurrency);

convertCurrency(amount,fromCurrency,toCurrency);
})

 async function convertCurrency(amount,fromCurrency,toCurrency){
  const  url = `https://v6.exchangerate-api.com/v6/${apikey}/latest/${fromCurrency}`;

  try{
    const response =  await fetch(url);
    if(!response.ok){
      throw new Error("there is a Error");
      
    }
    const data = await response.json();
    console.log(data)
    console.log((amount *data.conversion_rates.USD).toFixed(2));
  }
  catch{

  }
}