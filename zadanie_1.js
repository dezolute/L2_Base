function hasTwoCubeSums(n) {
    let max = Math.floor(Math.cbrt(n)) + 1;
    let cubes = new Set();
    for (let i = 1; i <= max; i++) {
        cubes.add(Math.pow(i, 3));
    }
    
    let count = 0;
    for (let a = 1; a <= max; a++) {
        let a3 = Math.pow(a, 3);
        if (a3 > n / 2) break;
        let b3 = n - a3;
        if (cubes.has(b3)) {
            count++;
        }
    }
    
    return count >= 2;
}