const num = document.getElementById('num').value
const finalResults = document.getElementById('results')

form.addEventListener('submit', (e) =>{
    function printRangeNumbers(num){
        for (let i=1; i <= num; i++)
        {
            if (i==num){
                finalResults.innerHTML +=i;
            }
            else{
                finalResults.innerHTML +=i + ",";
            }
        }
    }

    printRangeNumbers(num)

})