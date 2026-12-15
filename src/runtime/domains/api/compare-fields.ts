import { z } from 'zod'

const parameter = z.object({
  in: z.enum(['query', 'header', 'path', 'cookie']),
  name: z.string().min(1),
  required: z.boolean().default(false),
  $ref: z.never().optional()
})

const objectSchema = z.object({
  type: z.literal('object').optional(),
  properties: z.record(z.string(), z.unknown()),
  required: z.array(z.string()).default([]),
  $ref: z.never().optional(),
  allOf: z.never().optional(),
  oneOf: z.never().optional(),
  anyOf: z.never().optional()
})

type Location = z.infer<typeof parameter>['in'] | 'body'
type Difference = { field: string, issue: 'extra' } | { field: string, issue: 'missing' | 'required', expected: boolean }

function bodyFields(input: unknown) {
  const { properties, required } = objectSchema.parse(input)
  const names = new Set(required)
  for (const key of names) {
    if (!Object.hasOwn(properties, key)) throw new Error(`OpenAPI properties 缺少必填字段 ${key}`)
  }
  return new Map(Object.keys(properties).map(key => [key, names.has(key)]))
}

function parameterFields(input: unknown, location: Location) {
  const fields = new Map<string, boolean>()
  for (const item of parameter.array().parse(input)) {
    if (item.in !== location) continue
    const key = location === 'header' ? item.name.toLowerCase() : item.name
    if (fields.has(key)) throw new Error(`请先合并重复的 OpenAPI 参数 ${key}`)
    fields.set(key, location === 'path' || item.required)
  }
  return fields
}

/** 对照已展开的 OpenAPI 参数列表或 JSON 对象定义，仅核对顶层名称与输入必填性。 */
export function compareApiFields(schema: z.ZodObject, input: unknown, location: Location): Difference[] {
  const expected = location === 'body' ? bodyFields(input) : parameterFields(input, location)
  const actual = bodyFields(z.toJSONSchema(schema, { io: 'input' }))
  const result: Difference[] = []
  for (const [name, required] of actual) {
    const field = location === 'header' ? name.toLowerCase() : name
    const wanted = expected.get(field)
    if (wanted === undefined) result.push({ field, issue: 'extra' })
    else if (wanted !== required) result.push({ field, issue: 'required', expected: wanted })
    expected.delete(field)
  }
  for (const [field, required] of expected) result.push({ field, issue: 'missing', expected: required })
  return result
}
