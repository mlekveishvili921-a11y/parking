const formatPrice = (amount)=>`${amount} ₾`;
const isValidHours = (hours)=> hours >= 1 && hours <= 24

function calculateFee(hours){
    let calculateHours = hours * 3;
    if(calculateHours > 20){
        return 20;
    }
    return calculateHours;
}
function applyDiscount(price, percent){
    return price - (price * percent) / 100;
}
const answerQuestion = prompt(`რამდენი საათი იდგა მანქანა? (1–24)`);
const hours = Number(answerQuestion);
if (!isValidHours(hours)){
    console.log('საათები არასწორია');
    alert('ჩაწერე რიცხვი 1-დან 24-მდე');
}else{
    const fee = calculateFee(hours);
    const isResident = confirm('ამ უბნის მცხოვრები ხარ?');
    const finalAnswer = isResident ? applyDiscount(fee,50):fee;
    console.log(`საათები: ${hours}, ტარიფით: ${formatPrice(fee)}, გადასახდელი: ${formatPrice(finalAnswer)}`);
    alert(`გადასახდელია ${formatPrice(finalAnswer)}`);
}


