export const generate4DigitPin = (): number => {
    return Math.floor(1000 + Math.random() * 9000)
}