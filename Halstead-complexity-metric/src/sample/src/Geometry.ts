// Geometry.ts
export class Geometry {
    calculateEllipseArea(majorAxis: number, minorAxis: number): number {
        const PI = 3.14159;
        let area = PI * majorAxis * minorAxis;
        return area;
    }

    calculateCylinderVolume(radius: number, height: number): number {
        const PI = 3.14159;
        return PI * (radius * radius) * height;
    }
}