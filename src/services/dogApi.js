const BASE_URL = 'https://dog.ceo/api'

export async function fetchBreeds() {
  const response = await fetch(`${BASE_URL}/breeds/list/all`)

  if (!response.ok) {
    throw new Error('Failed to fetch dog breeds')
  }

  const data = await response.json()

  return Object.keys(data.message)
}

export async function fetchRandomBreedImage(breed) {
  const response = await fetch(`${BASE_URL}/breed/${breed}/images/random`)

  if (!response.ok) {
    throw new Error('Failed to fetch breed image')
  }

  const data = await response.json()

  return data.message
}

export async function fetchBreedDescription(breed) {
  try {
    const response = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${breed}`
    )

    if (!response.ok) {
      return 'This breed is known for its unique personality and appearance.'
    }

    const data = await response.json()

    return (
      data.extract ||
      'This breed is known for its unique personality and appearance.'
    )
  } catch {
    return 'This breed is known for its unique personality and appearance.'
  }
}