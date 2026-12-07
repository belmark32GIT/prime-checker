function isPrime(n) {
  if (n < 2) return false;
  for (let i=2; i <= n**0.5; i++) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
}

module.exports = {
  isPrime: isPrime,
};
