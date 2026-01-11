// --- MOCK DATA ---
interface User {
    isValid: boolean;
    hasBalance: boolean;
}

// --- POOR: High WMC (Concentrated Complexity) ---
// This class is harder to read because the logic is nested.
class Processor {
    private user: User = { isValid: true, hasBalance: true };

    process(): void {
        console.log("Starting Processor...");
        // This is a "nested" path which increases cyclomatic complexity
        if (this.user.isValid) {
            if (this.user.hasBalance) {
                console.log("Payment processed in nested logic.");
            } else {
                console.log("Insufficient balance.");
            }
        } else {
            console.log("User invalid.");
        }
    }
}

// --- GOOD: Low WMC (Distributed Complexity) ---
// This class uses "Guard Clauses" to keep the flow flat and readable.
class CleanProcessor {
    private user: User = { isValid: true, hasBalance: true };

    public process(): void {
        console.log("Starting CleanProcessor...");
        
        // Use guard clauses to exit early
        if (!this.validateUser()) return;
        if (!this.checkBalance()) return;

        this.processPayment();
    }

    private validateUser(): boolean {
        if (!this.user.isValid) {
            console.log("User invalid.");
            return false;
        }
        return true;
    }

    private checkBalance(): boolean {
        if (!this.user.hasBalance) {
            console.log("Insufficient balance.");
            return false;
        }
        return true;
    }

    private processPayment(): void {
        console.log("Payment processed via clean methods.");
    }
}

// --- EXECUTION ---
console.log("--- Running Poor WMC Example ---");
const legacy = new Processor();
legacy.process();

console.log("\n--- Running Good WMC Example ---");
const clean = new CleanProcessor();
clean.process();