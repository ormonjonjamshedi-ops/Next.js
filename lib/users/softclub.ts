const softClubOrigin = 'https://to-dos-api.softclub.tj'
const noStore = { 'Cache-Control': 'no-store' }

export function invalidUserRequest() {
  return Response.json({ title: 'Invalid users request' }, { status: 400, headers: noStore })
}

export async function readUserJson(request: Request): Promise<unknown> {
  const mediaType = request.headers.get('content-type')?.split(';')[0].trim().toLowerCase()
  return mediaType === 'application/json' ? request.json().catch(() => null) : null
}

export async function forwardUsersRequest(request: Request, path: string, body?: unknown) {
  const timeout = AbortSignal.timeout(12_000)

  try {
    const url = new URL(path, process.env.SOFTCLUB_API_BASE_URL || softClubOrigin)
    const headers = new Headers({ Accept: 'application/json' })
    if (body !== undefined) headers.set('Content-Type', 'application/json')

    const upstream = await fetch(url, {
      method: request.method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.any([request.signal, timeout]),
      cache: 'no-store',
      redirect: 'error',
    })

    if (upstream.status === 204) return new Response(null, { status: 204, headers: noStore })

    const data: unknown = await upstream.json().catch((error: unknown) => {
      if (upstream.ok || timeout.aborted || request.signal.aborted) throw error
      return { title: 'SoftClub rejected the users request' }
    })
    return Response.json(data, { status: upstream.status, headers: noStore })
  } catch {
    return Response.json({ title: 'Could not reach SoftClub' }, {
      status: timeout.aborted ? 504 : 502,
      headers: noStore,
    })
  }
}
