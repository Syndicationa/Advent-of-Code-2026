import { readFileSync } from 'node:fs';

const getFile = (fileName: string) => readFileSync(fileName).toString().trim();

const findSquares = (grid: string) => {
    const splitGrid = grid.split("\n")
    const colCount = splitGrid[0].length;

    let squareCount = 0;

    for (let y = 0; y < splitGrid.length - 1; y++) {
        for (let x = 0; x < colCount - 1; x++) {
            if (splitGrid[y][x] === ".") continue;
            for (let i = 1; Math.max(i + x, i + y) < colCount; i++) {
                let tl = splitGrid[y][x]
                let tr = splitGrid[y][x + i]
                let bl = splitGrid[y + i][x]
                let br = splitGrid[y + i][x + i]

                if (tl === "#" && tr === "#" && bl === "#" && br === "#") {
                    squareCount++;
                };
            }
        }
    }

    console.log(squareCount);
}

const findRotatedSquares = (grid: string) => {
    const splitGrid = grid.split("\n")
    const colCount = splitGrid[0].length;

    let squareCount = 0;

    for (let y = 0; y < splitGrid.length - 1; y++) {
        for (let x = 0; x < colCount - 1; x++) {
            if (splitGrid[y][x] === ".") continue;
            for (let yOffset = 0; yOffset + y < splitGrid.length; yOffset++) {
                for (let xOffset = 1; x + xOffset < colCount; xOffset++) {
                    let tl = splitGrid[y][x]
                    let tr = splitGrid[y + yOffset]?.[x + xOffset]
                    let bl = splitGrid[y + yOffset + xOffset]?.[x + xOffset - yOffset]
                    let br = splitGrid[y + xOffset]?.[x - yOffset]

                    if (tr === undefined || bl === undefined || br === undefined) continue;

                    if (tl === "#" && tr === "#" && bl === "#" && br === "#") {
                        squareCount++;
                    };
                }
            }
        }
    }

    console.log(squareCount);
}

findSquares(getFile("./Day 3/Data/example1.txt"))
findSquares(getFile("./Day 3/Data/example2.txt"))
findSquares(getFile("./Day 3/Data/example3.txt"))
findSquares(getFile("./Day 3/Data/data.txt"))

findRotatedSquares(getFile("./Day 3/Data/example4.txt"))
findRotatedSquares(getFile("./Day 3/Data/example5.txt"))
findRotatedSquares(getFile("./Day 3/Data/example6.txt"))
findRotatedSquares(getFile("./Day 3/Data/data.txt"))
