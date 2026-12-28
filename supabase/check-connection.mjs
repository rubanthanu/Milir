// Run from the project root with node --env-file=.env.local supabase/check-connection.mjs
const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim()

if (!url || !URL.canParse(url) || new URL(url).protocol !== 'https:' ||
    !key?.startsWith('sb_publishable_') || key.includes('REPLACE_ME')) {
  console.error('Set the HTTPS Project URL and sb_publishable_ key from Supabase Connect in .env.local.')
  process.exitCode = 1
} else {
  try {
    const response = await fetch(new URL('/rest/v1/live_offers?select=id&limit=1', url), {
      headers: { apikey: key },
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
    })
    if (!response.ok) {
      const help = response.status === 401
        ? 'Check the publishable key and project URL.'
        : 'Check the Data API, migration and public read permissions.'
      throw new Error(`HTTP ${response.status}. ${help}`)
    }
    const offers = await response.json()
    if (!Array.isArray(offers)) throw new Error('Expected an array of live offers.')
    console.log('Connected to live_offers.', offers.length ? 'A live offer is visible.' : 'No current offers.')
  } catch (error) {
    console.error('Supabase check failed.', error.message)
    process.exitCode = 1
  }
}
