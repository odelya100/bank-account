class BankAccount {
    constructor(id, balance) {
        this.setId(id);
        this.setBalance(balance);
    }

    setId(id) {
        if (/^\d{9}$/.test(id)) {
            this._id = id;
        } else {
            throw new Error("ID must contain exactly 9 digits");
        }
    }

    getId() {
        return this._id;
    }

    setBalance(balance) {
        if (balance >= 0) {
            this._balance = balance;
        } else {
            throw new Error("Balance cannot be negative");
        }
    }

    getBalance() {
        return this._balance;
    }

    deposit(amount) {
        if (amount > 0) {
            this._balance += amount;
        } else {
            alert("Deposit amount must be positive");
        }
    }

    withdraw(amount) {
        if (amount > 0 && amount <= this._balance) {
            this._balance -= amount;
        } else {
            alert("Insufficient funds or invalid amount");
        }
    }
}

let account = null;

function createAccount() {
    try {
        const id = document.getElementById("id").value;
        const balance = Number(document.getElementById("balance").value);
        account = new BankAccount(id, balance);
        document.getElementById("status").innerText =
            "Account created! Current balance: " + account.getBalance();
    } catch (err) {
        alert(err.message);
    }
}

function deposit() {
    if (account) {
        const amount = Number(document.getElementById("amount").value);
        account.deposit(amount);
        document.getElementById("status").innerText =
            "New balance: " + account.getBalance();
    } else {
        alert("Please create an account first");
    }
}

function withdraw() {
    if (account) {
        const amount = Number(document.getElementById("amount").value);
        account.withdraw(amount);
        document.getElementById("status").innerText =
            "New balance: " + account.getBalance();
    } else {
        alert("Please create an account first");
    }
}
