import { createHash, timingSafeEqual } from 'node:crypto'
import { get, put, BlobPreconditionFailedError } from '@vercel/blob'

// One private, encrypted save per deployment. No client-selected path or public creation endpoint.
const path = 'calcos/progress-v1.bin'
const maxBytes = 3_500_000
const reply = (status: number, body?: BodyInit, etag?: string) =>
  new Response(body, {
    status,
    headers: {
      'Cache-Control': 'private, no-store',
      'Content-Type': 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff',
      ...(etag ? { 'X-CalcOS-Version': etag } : {}),
    },
  })

export default {
  async fetch(request: Request) {
    if (!['GET', 'PUT'].includes(request.method)) return reply(405)
    const expected = process.env.CALCOS_SYNC_VERIFIER?.trim()
    if (!expected || !/^[0-9a-f]{64}$/.test(expected)) return reply(503)
    const token = request.headers.get('Authorization')?.match(/^Bearer ([0-9a-f]{64})$/)?.[1]
    if (!token || !timingSafeEqual(Buffer.from(expected, 'hex'), createHash('sha256').update(token).digest()))
      return reply(401)
    const version = request.headers.get('X-CalcOS-Version')
    if (version && !/^[\w.:"-]{1,150}$/.test(version)) return reply(400)
    try {
      if (request.method === 'GET') {
        const value = await get(path, {
          access: 'private',
          useCache: false,
          ifNoneMatch: version ?? undefined,
        })
        if (!value) return reply(404)
        if (value.statusCode === 304) return reply(204)
        return reply(200, value.stream, value.blob.etag)
      }
      if (!version) return reply(428)
      if (Number(request.headers.get('Content-Length')) > maxBytes) return reply(413)
      const bytes = await request.text()
      if (bytes.length > maxBytes) return reply(413)
      if (bytes.length < 42 || !/^1\.[A-Za-z0-9+/]+=*$/.test(bytes)) return reply(400)
      const create = version === 'new'
      const result = await put(path, bytes, {
        access: 'private',
        contentType: 'application/octet-stream',
        addRandomSuffix: false,
        allowOverwrite: !create,
        ...(create ? {} : { ifMatch: version }),
      })
      return reply(200, undefined, result.etag)
    } catch (error) {
      if (
        error instanceof BlobPreconditionFailedError ||
        (error instanceof Error && /already exists/i.test(error.message))
      )
        return reply(409)
      return reply(503)
    }
  },
}
