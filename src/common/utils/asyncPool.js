export async function mapPool(items, mapper, concurrency = 3) {
  const list = Array.isArray(items) ? items : []
  const results = new Array(list.length)
  let nextIndex = 0

  async function worker() {
    while (nextIndex < list.length) {
      const index = nextIndex
      nextIndex += 1

      try {
        results[index] = {
          status: 'fulfilled',
          value: await mapper(list[index], index),
        }
      } catch (reason) {
        results[index] = { status: 'rejected', reason }
      }
    }
  }

  const workerCount = Math.min(Math.max(concurrency, 1), list.length)
  await Promise.all(Array.from({ length: workerCount }, () => worker()))
  return results
}
