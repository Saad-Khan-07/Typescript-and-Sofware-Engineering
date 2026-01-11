// Security.ts
export function validateAccess(userRole: string, age: number, isBanned: boolean): string {
    if (isBanned) {
        return "Denied: Banned";
    }

    if (userRole === "admin" || userRole === "super_user") {
        return "Access Granted: Full";
    } else if (userRole === "guest") {
        if (age >= 18) {
            return "Access Granted: Limited";
        } else {
            return "Denied: Underage";
        }
    }

    return "Denied: Unknown Role";
}