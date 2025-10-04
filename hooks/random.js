
const MIN = 1000000000;
const MAX = 9999999999;

export default function Random() {
    const randomNumber = Math.floor(
        Math.random() * (MAX - MIN + 1)
    ) + MIN;

    return String(randomNumber);
}
