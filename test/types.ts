// The index.d.ts (content-disposition 2.0.1's own declarations) and the
// implementation's types must describe the same functions: each is
// assignable to the other.
import contentDisposition = require('..')
import implementation = require('../src/index')

const create1: typeof implementation.create = contentDisposition.create
const create2: typeof contentDisposition.create = implementation.create
const parse1: typeof implementation.parse = contentDisposition.parse
const parse2: typeof contentDisposition.parse = implementation.parse
const format1: typeof implementation.format = contentDisposition.format
const format2: typeof contentDisposition.format = implementation.format
const decode1: typeof implementation.decodeExtended = contentDisposition.decodeExtended
const decode2: typeof contentDisposition.decodeExtended = implementation.decodeExtended
const encode1: typeof implementation.encodeExtended = contentDisposition.encodeExtended
const encode2: typeof contentDisposition.encodeExtended = implementation.encodeExtended
void [create1, create2, parse1, parse2, format1, format2, decode1, decode2, encode1, encode2]

const d1: implementation.ContentDisposition = {} as contentDisposition.ContentDisposition
const d2: contentDisposition.ContentDisposition = {} as implementation.ContentDisposition
const o1: implementation.CreateOptions = {} as contentDisposition.CreateOptions
const o2: contentDisposition.CreateOptions = {} as implementation.CreateOptions
void [d1, d2, o1, o2]

// what code typed against content-disposition 2.0.1 writes (Express among it)
const header: string = contentDisposition.create('résumé.pdf')
const inline: string = contentDisposition.create('a.txt', { type: 'inline', fallback: false })
const parsed: contentDisposition.ContentDisposition = contentDisposition.parse(header)
const name: string | undefined = parsed.parameters.filename
const again: string = contentDisposition.format(parsed, { extended: false })
const decoded: string | undefined = contentDisposition.decodeExtended("UTF-8''%C3%A9")
void [inline, name, again, decoded]

// @ts-expect-error the file name is a string
contentDisposition.create(42)
// @ts-expect-error parse takes a string
contentDisposition.parse({ type: 'attachment' })
// @ts-expect-error fallback is a string or a boolean
contentDisposition.create('a', { fallback: 1 })
