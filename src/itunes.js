// iTunes Search API 로 검색어에 맞는 곡 목록을 가져와요.
export async function searchTracks(term, signal) {
  const params = new URLSearchParams({
    term,
    media: 'music',
    entity: 'song',
    limit: '12',
    country: 'KR',
  })

  const res = await fetch(`https://itunes.apple.com/search?${params}`, { signal })
  if (!res.ok) throw new Error('검색에 실패했어요')

  const data = await res.json()

  // API 응답을 우리 앱에서 쓰기 편한 모양으로 바꿔요.
  return data.results.map((t) => ({
    id: t.trackId,
    title: t.trackName,
    artist: t.artistName,
    artwork: t.artworkUrl100?.replace('100x100', '300x300'),
    preview: t.previewUrl,
  }))
}
