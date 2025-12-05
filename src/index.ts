function main() {
    const puzzle =
        "@.@...@@.@.@@@@@@.@@@@.@..@@..@.@@@.@@@@@..@@@.@.@@...@@..@@@@.@@@@@@@@@@@@@..@.@@@@.@.@.@@@.@@.@.@.@..@@@@@@@....@@@@...@@...@.@@@.@@@.@.";
    let solution = solvePuzzle(puzzle);

    console.log(`The solutions is ${solution}`);
}

/**
 * If a "roll of paper/@" is surrounded by other @ it is not accessible.  Count how many @ are accessible
 * If one of the neighbors are a "." then it is accessible.
 * @param puzzle
 * @returns Number of @ that are not surrounded by .
 */
function solvePuzzle(puzzle: string) {
    let solution = 0;
    // convert the string into an array
    const puzzleArray: string[] = [...puzzle];
    const paper = "@";
    const empty = ".";

    for (let i = 0; i < puzzleArray.length; i++) {
        let current = puzzleArray[i];
        if (current === empty) {
            continue;
        }

        let prev = puzzleArray[i - 1];
        // If previous is empty or an edge space (like the first one) then current is accessible
        if (!prev || prev === empty) {
            solution++;
            continue;
        }
        let next = puzzleArray[i + 1];
        if (!next || next === empty) {
            solution++;
            continue;
        }
    }

    return solution;
}
main();
