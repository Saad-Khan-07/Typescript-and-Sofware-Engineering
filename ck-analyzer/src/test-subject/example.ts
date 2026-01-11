class Account {
    protected balance: number = 0;

    deposit(amount: number): void {
        if (amount <= 0) return;
        this.balance += amount;
    }
}

class SavingsAccount extends Account {
    addInterest(): void {
        this.balance += this.balance * 0.05;
    }
}

class PremiumAccount extends SavingsAccount {
    withdraw(amount: number): void {
        if (amount > this.balance) return;
        this.balance -= amount;
    }
}
