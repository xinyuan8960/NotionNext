jest.mock('@/lib/cache/cache_manager', () => ({
  getOrSetDataWithCache: jest.fn()
}))

jest.mock('@/lib/db/notion/getPostBlocks', () => ({
  fetchInBatches: jest.fn(),
  fetchNotionPageBlocks: jest.fn(),
  formatNotionBlock: jest.fn()
}))

jest.mock('notion-utils', () => ({
  idToUuid: jest.fn(id => id)
}))

jest.mock('@/lib/db/notion/getNotionAPI', () => ({
  __esModule: true,
  default: {
    getPage: jest.fn(),
    getBlocks: jest.fn()
  }
}))

jest.mock('@/lib/db/notion/getNotionPost', () => ({
  fetchPageFromNotion: jest.fn()
}))

const { getOrSetDataWithCache } = require('@/lib/cache/cache_manager')
const { fetchNotionPageBlocks } = require('@/lib/db/notion/getPostBlocks')
const { getSiteDataByPageId } = require('@/lib/db/SiteDataApi')

describe('Notion fetch failure fallback', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    getOrSetDataWithCache.mockImplementation((_key, loader) => loader())
    fetchNotionPageBlocks.mockResolvedValue(null)
    jest.spyOn(console, 'error').mockImplementation(() => {})
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('returns empty collections rather than a synthetic post', async () => {
    const data = await getSiteDataByPageId({ pageId: 'test-page' })

    expect(data.allPages).toEqual([])
    expect(data.postCount).toBe(0)
    expect(data.pageIds).toEqual([])
  })
})
