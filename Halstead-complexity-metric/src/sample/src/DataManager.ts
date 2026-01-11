// DataManager.ts
export class DataManager {
    processScores(scores: number[]): number[] {
        let threshold = 50;
        
        // Filter out low scores and double the remaining
        let results = scores
            .filter(score => score > threshold)
            .map(score => score * 2);
            
        return results;
    }
}