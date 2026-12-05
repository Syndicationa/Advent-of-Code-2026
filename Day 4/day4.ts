import { readFileSync } from 'node:fs';

const getFile = (fileName: string) => readFileSync(fileName).toString().trim();

const restructureBarCode = (code: string) => {
    const encodings = new Array(code.length - 1).fill(0).map((_, i) => new Array(i + 1).fill("?"));

    for (let i = 0; i < code.length; i++) {
        for (let encodingIndex = 0; encodingIndex < encodings.length; encodingIndex++) {
            const encoding = encodings[encodingIndex]
            const innerIndex = i % encoding.length;

            if (encoding[innerIndex] === "?") {
                encoding[innerIndex] = code[i];
            } else if (code[i] !== "?" && encoding[innerIndex] !== code[i]) {
                encodings.splice(encodingIndex, 1);
                encodingIndex--;
            }
        }
    }

    if (encodings.length === 0) return code.length;
    return encodings[0].length;
}

const restructureBarCodes = (codes: string) => codes.split("\n").reduce((lengths, code) => lengths + restructureBarCode(code), 0);
const restructureLongBarCode = (codes: string) => restructureBarCode(codes.replaceAll("\n", ""));

console.log(restructureBarCodes(getFile("./Day 4/Data/example1.txt")));
console.log(restructureBarCodes(getFile("./Day 4/Data/data.txt")));
console.log(restructureLongBarCode(getFile("./Day 4/Data/example2.txt")));
console.log(restructureLongBarCode(getFile("./Day 4/Data/data.txt")));
