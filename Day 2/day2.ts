import { readFileSync } from 'node:fs';

const getFile = (fileName: string) => readFileSync(fileName).toString();

const pairMap = <T, N>(arr: T[], fn: (a: T, b: T) => N): N[] => {
    if (arr.length === 0) return [];
    const returnArray = new Array(arr.length - 1);

    for (let i = 0; i < arr.length - 1; i++) {
        returnArray[i] = fn(arr[i], arr[i + 1])
    }

    return returnArray;
}

const sum = (a: number, b: number): number => a + b;

const processRobotProgram = (programStr: string) => {
    const program = programStr.split("").map((s) => "roygbv".indexOf(s));
    program.unshift(0)

    const steps = pairMap(program, (previous, current) => {
        if (current > previous) return current - previous;
        return 6 + current - previous
    })

    console.log(steps.reduce(sum, 0) + program[0])
}

const readFileAndRunProgram = (fileName: string) => {
    const program = getFile(fileName)
    processRobotProgram(program);
}

const readFileReorderProgramAndRun = (fileName: string) => {
    const initialProgram = getFile(fileName)

    const programMap: Map<string, number> = new Map();

    for (const s of initialProgram) {
        programMap.set(s, programMap.getOrInsert(s, 0) + 1)
    }

    let newProgramStr = ""

    for (const letter of "rvbgyo") {
        newProgramStr += letter.repeat(programMap.getOrInsert(letter, 0));
    }

    processRobotProgram(newProgramStr);
}

readFileAndRunProgram("./Day 2/Data/example1.txt")
readFileAndRunProgram("./Day 2/Data/example2.txt")
readFileAndRunProgram("./Day 2/Data/example3.txt")
readFileAndRunProgram("./Day 2/Data/data.txt")

readFileReorderProgramAndRun("./Day 2/Data/example4.txt")
readFileReorderProgramAndRun("./Day 2/Data/example5.txt")
readFileReorderProgramAndRun("./Day 2/Data/example6.txt")
readFileReorderProgramAndRun("./Day 2/Data/data.txt")