import { describe, expect, it } from 'vitest'
import { z } from 'zod'
import { compareApiFields } from '../../../src/runtime/domains/api/compare-fields'

const query = z.strictObject({
  page: z.number(),
  enabled: z.boolean().optional(),
  old: z.string()
})

describe('OpenAPI 字段核对', () => {
  it('区分缺失、多余、必填性变化，排除其他位置的同名参数', () => {
    expect(compareApiFields(query, [
      { in: 'header', name: 'page' },
      { in: 'query', name: 'page', required: true },
      { in: 'query', name: 'enabled', required: true },
      { in: 'query', name: 'team' }
    ], 'query')).toEqual([
      { field: 'enabled', issue: 'required', expected: true },
      { field: 'old', issue: 'extra' },
      { field: 'team', issue: 'missing', expected: false }
    ])
  })

  it('对照 JSON 请求体及可空必填字段', () => {
    const body = z.object({ name: z.string().nullable(), enabled: z.boolean().optional() })
    expect(compareApiFields(body, {
      type: 'object', properties: { name: {}, enabled: {} }, required: ['name']
    }, 'body')).toEqual([])
  })

  it('请求头忽略大小写，路径参数必填，输入默认值可省略', () => {
    const headers = z.object({ 'X-Page': z.number().default(1) })
    const field = { in: 'header', name: 'x-page' }
    expect(compareApiFields(headers, [field], 'header')).toEqual([])
    expect(() => compareApiFields(headers, [field, field], 'header')).toThrow('重复')
    expect(compareApiFields(z.object({ id: z.string() }), [{ in: 'path', name: 'id' }], 'path')).toEqual([])
    expect(() => compareApiFields(query, { properties: {}, required: ['id'] }, 'body')).toThrow('id')
  })

  it('拒绝未展开的引用和组合定义，避免误报一致', () => {
    expect(() => compareApiFields(query, [{ $ref: '#/components/parameters/Page' }], 'query')).toThrow()
    expect(() => compareApiFields(query, { properties: {}, allOf: [] }, 'body')).toThrow()
  })
})
