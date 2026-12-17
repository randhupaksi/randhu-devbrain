function retryDelay(result) {
  return result.retryAfterMs / 2;
}

module.exports = { retryDelay };
