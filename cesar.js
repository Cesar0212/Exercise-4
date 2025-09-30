function checkBalance(amount) {
  return new Promise((resolve, reject) => {
    const balance = 500; 
    if (balance >= amount) {
      resolve(balance);
    } else {
      reject("Insufficient funds");
    }
  });
}

function deductAmount(balance, amount) {
  return new Promise((resolve, reject) => {
    if (amount > 0) {
      const newBalance = balance - amount;
      resolve(newBalance);
    } else {
      reject("Invalid deduction amount");
    }
  });
}

function confirmTransaction(newBalance) {
  return new Promise((resolve, reject) => {
    const success = true; 
    if (success) {
      resolve("Transaction complete. New balance: " + newBalance);
    } else {
      reject("Transaction confirmation failed");
    }
  });
}

function transferMoney(amount) {
  return checkBalance(amount)
    .then(balance => deductAmount(balance, amount))
    .then(newBalance => confirmTransaction(newBalance))
    .catch(error => Promise.reject(error));
}

transferMoney(200)
  .then(result => console.log(result))   
  .catch(error => console.error(error)); 