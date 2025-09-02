document.getElementById ('logOut').addEventListener('click',function(){
    const logout = document.getElementById('logOut');
    logout.style.color = '#0874F2';

    window.location.href="../HTML/index.html"
})


    
    document.getElementById('forCashOut').style.display = 'none';
    document.getElementById('forTransfer').style.display = 'none';
    document.getElementById('forGetBonus').style.display = 'none';
    document.getElementById('forPayBill').style.display = 'none';
    document.getElementById('transactionHistory').style.display = 'none';
    document.getElementById('history').style.display = 'block';
    
    document.getElementById('forAddMoney').style.display = 'none';


