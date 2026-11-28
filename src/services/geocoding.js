// OpenStreetMap Nominatim public search API. Submit only on user action (not each keystroke).
export async function geocodeAddress(address) {
  const query = address.trim()
  if (!query) throw new Error('Enter an address or place to search.')
  const url = new URL('https://nominatim.openstreetmap.org/search')
  url.search = new URLSearchParams({ q: query, format: 'jsonv2', limit: '1' }).toString()
  const response = await fetch(url, { headers: { Accept: 'application/json' } })
  if (!response.ok) throw new Error('Location search is temporarily unavailable. Please try again.')
  const results = await response.json()
  if (!results.length) throw new Error('No matching location was found. Try a more specific address.')
  return {
    displayName: results[0].display_name,
    latitude: Number(results[0].lat),
    longitude: Number(results[0].lon),
  }
}
