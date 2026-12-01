import { readFileSync } from 'node:fs';

const getFile = (fileName: string) => readFileSync(fileName).toString();

const identifyMostCommonIDs = (fileName: string) => {
    const idList = getFile(fileName).split("\n").map(Number);

    const idCounts: Map<number, number> = new Map();

    for (const id of idList) {
        idCounts.set(id, idCounts.getOrInsert(id, 0) + 1)
    }

    console.log(Array.from(idCounts).sort(([_, countA], [_2, countB]) => countB - countA).slice(0,3).reduce((a, [id, _]) => a * id, 1))
}

const identifyLeastCommonIDs = (fileName: string) => {
    const idList = getFile(fileName).split("\n").map(Number);

    const idCounts: Map<number, number> = new Map();

    for (const id of idList) {
        idCounts.set(id, idCounts.getOrInsert(id, 0) + 1)
    }

    console.log(Array.from(idCounts).sort(([_, countA], [_2, countB]) => countA - countB).slice(0,3).reduce((a, [id, _]) => a * id, 1))
}

identifyMostCommonIDs("./Day 1/Data/example.txt")
identifyMostCommonIDs("./Day 1/Data/data.txt")

identifyLeastCommonIDs("./Day 1/Data/example.txt")
identifyLeastCommonIDs("./Day 1/Data/data.txt")