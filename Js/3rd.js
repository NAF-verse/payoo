// add money btn 
document.getElementById('addMoney').addEventListener('click',function(){
    
    document.getElementById('forCashOut').style.display = 'none';
    document.getElementById('forTransfer').style.display = 'none';
    document.getElementById('forGetBonus').style.display = 'none';
    document.getElementById('forPayBill').style.display = 'none';
    document.getElementById('transactionHistory').style.display = 'none';
    document.getElementById('history').style.display = 'none';

    document.getElementById('forAddMoney').style.display = 'block';
})

// cashout btn 
document.getElementById('cashOut').addEventListener('click',function(){
    
    document.getElementById('forCashOut').style.display = 'block';
    document.getElementById('forTransfer').style.display = 'none';
    document.getElementById('forGetBonus').style.display = 'none';
    document.getElementById('forPayBill').style.display = 'none';
    document.getElementById('transactionHistory').style.display = 'none';
    document.getElementById('history').style.display = 'none';

    document.getElementById('forAddMoney').style.display = 'none';
})

// transfer money btn 
document.getElementById('transferMoney').addEventListener('click',function(){
    
    document.getElementById('forCashOut').style.display = 'none';
    document.getElementById('forTransfer').style.display = 'block';
    document.getElementById('forGetBonus').style.display = 'none';
    document.getElementById('forPayBill').style.display = 'none';
    document.getElementById('transactionHistory').style.display = 'none';
    document.getElementById('history').style.display = 'none';

    document.getElementById('forAddMoney').style.display = 'none';
})

// get bonus btn 
document.getElementById('getBonus').addEventListener('click',function(){
    
    document.getElementById('forCashOut').style.display = 'none';
    document.getElementById('forTransfer').style.display = 'none';
    document.getElementById('forGetBonus').style.display = 'block';
    document.getElementById('forPayBill').style.display = 'none';
    document.getElementById('transactionHistory').style.display = 'none';
    document.getElementById('history').style.display = 'none';

    document.getElementById('forAddMoney').style.display = 'none';
})

//  pay bill btn 
document.getElementById('payBill').addEventListener('click',function(){
    
    document.getElementById('forCashOut').style.display = 'none';
    document.getElementById('forTransfer').style.display = 'none';
    document.getElementById('forGetBonus').style.display = 'none';
    document.getElementById('forPayBill').style.display = 'block';
    document.getElementById('transactionHistory').style.display = 'none';
    document.getElementById('history').style.display = 'none';

    document.getElementById('forAddMoney').style.display = 'none';
})

// transaction btn 
document.getElementById('transaction').addEventListener('click',function(){
    
    document.getElementById('forCashOut').style.display = 'none';
    document.getElementById('forTransfer').style.display = 'none';
    document.getElementById('forGetBonus').style.display = 'none';
    document.getElementById('forPayBill').style.display = 'none';
    document.getElementById('transactionHistory').style.display = 'block';
    document.getElementById('history').style.display = 'none';

    document.getElementById('forAddMoney').style.display = 'none';
})


// add money 

 function getInputValueNumber(id) {
    const inputField = document.getElementById(id);
    const inputFieldValue = inputField.value;
    const inputFieldValueNumber = parseInt(inputFieldValue);
    return inputFieldValueNumber;
}

document.getElementById('addMoney-btn').addEventListener('click',function(e){
    e.preventDefault();

    const pinnumber = 1004;
    
    const bank = document.getElementById('Bank').value;
    const account = (document.getElementById('bank-account-number').value);
   
    const amount = getInputValueNumber('add-amount')

    if(amount <=0){
        alert('Please enter a valid amount');
        return;
    }
    const pin = getInputValueNumber('addMoney-pin')

    if (pinnumber === pin && account.length === 11){
    const availableAmount = parseInt(document.getElementById('available-amount').innerText);
    const totalAmount = availableAmount + amount;

    document.getElementById('available-amount').innerText = totalAmount;
     alert('Money ('+amount+' tk) added successfully')
    document.getElementById('addMoney-form').reset();
    }
    else{
        alert("Please, correct your Pin number and give 11-digit's account number.")
    }

   const data = {
    name : 'Add Money',
    date : new Date().toLocaleTimeString()
   }

   transactionData.push(data);

})

// cashout 

document.getElementById('cashout-btn').addEventListener('click',function(e){
    e.preventDefault();

    const pinnumber = 1004;
    

    const agentNumber = (document.getElementById('agentNumber').value);
    const pinNumber = parseInt(document.getElementById('cashOut-pin').value);
    const withdrawamount = getInputValueNumber('AddAmount');

    if (pinnumber === pinNumber && agentNumber.length===11){
         const availableAmount = parseInt(document.getElementById('available-amount').innerText||0);

         if(withdrawamount <=0 || withdrawamount > availableAmount){
            alert('Please, Enter a valid amount.')
            return;
         }

         const totalAmount = availableAmount - withdrawamount;

        document.getElementById('available-amount').innerText = totalAmount;
        alert('Successfully withdrawn '+ withdrawamount +' tk')
    document.getElementById('cashOut-form').reset();
    }
    else{
        alert("Please, Give 11-digit's Account number and correct Pin number")
    }

     const data = {
    name : 'Cash Out',
    date : new Date().toLocaleTimeString()
   }

   transactionData.push(data);
    
})

// transfer 

document.getElementById('transfer-btn').addEventListener('click',function(e){
    e.preventDefault();

    const pinnumber = 1004;
    

    const userNumber = (document.getElementById('userAccount').value);
    const pin_Number = parseInt(document.getElementById('transfer-pin').value);
    const transferamount = parseInt(document.getElementById('AddUserAmount').value);

    if (pinnumber === pin_Number && userNumber.length===11){
         const availableAmount = parseInt(document.getElementById('available-amount').innerText||0);
         const totalAmount = availableAmount - transferamount;

        document.getElementById('available-amount').innerText = totalAmount;
         alert('Successfully transfer '+ transferamount +' tk')
    document.getElementById('transfer-form').reset();
    }
    else{
        alert("Please, Give 11-digit's Account number and correct Pin number")
    }

     const data = {
    name : 'Transfer Money',
    date : new Date().toLocaleTimeString()
   }

   transactionData.push(data);
   
})

// get bonus 

document.getElementById('bonus-btn').addEventListener('click',function(e){
    e.preventDefault();

    alert("There is no bonus.")
})

// pay bill 

document.getElementById('payBill-btn').addEventListener('click',function(e){
    e.preventDefault();

    const pinnumber = 1004;
    
    const billername = document.getElementById('Pay').value;
    const billerNumber = (document.getElementById('billerAccountNumber').value);
    const pin_number = parseInt(document.getElementById('payBill-pin').value);
    const payamount = parseInt(document.getElementById('addBillAmount').value);

    if (pinnumber === pin_number && billerNumber.length===11){
         const availableAmount = parseInt(document.getElementById('available-amount').innerText||0);
         const totalAmount = availableAmount - payamount;

         document.getElementById('available-amount').innerText = totalAmount;
         alert('Successfully transfer '+ payamount +' tk')
         document.getElementById('pay-form').reset();
    }
    else{
        alert("Please, Give 11-digit's Account number and correct Pin number")
    }

     const data = {
    name : billername,
    date : new Date().toLocaleTimeString()
   }

   transactionData.push(data);
   
})

// transaction 
const transactionData = [];

document.getElementById('transaction').addEventListener('click',function(){
    const transactionContainer = document.getElementById('transactionHistory');
    transactionContainer.innerText = ' ';

    for ( const data of transactionData){

        const div = document.createElement('div');
        div.innerHTML = `
        <div class="history-1 flex justify-between items-center rounded-[12px] bg-white py-3 px-4 mt-4">
                <div class="start flex gap-2 justify-center items-center">
                    <img src="../Payoo-MFS-Resources/assets/wallet1.png" class="h-[45.5px] w-[45.5px] p-2 bg-slate-100 rounded-[50%]" alt="">
                    <div class="peragraph">
                        <p class="text-[16px] font-semibold text-[#080808] opacity-70">${data.name}</p>
                        <p class="text-[12px] text-[#080808] opacity-70">${data.date}</p>
                    </div>
                </div>
                <p><i class="fa-solid fa-ellipsis-vertical text-[#080808] opacity-70"></i></p>
            </div>
        `
        transactionContainer.appendChild(div)

    }
})

