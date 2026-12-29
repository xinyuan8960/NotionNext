jest.mock('@/lib/config', () => ({
  siteConfig: jest.fn((_key, defaultValue) => defaultValue)
}))

jest.mock('@/lib/db/SiteDataApi', () => ({
  fetchGlobalAllData: jest.fn()
}))

jest.mock('@/themes/theme', () => ({
  DynamicLayout: () => null
}))

const { fetchGlobalAllData } = require('@/lib/db/SiteDataApi')
const {
  getStaticPaths,
  getStaticProps
} = require('@/pages/category/[category]/index')

describe('category routes with missing Notion data', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('returns no category paths when category data is missing', async () => {
    fetchGlobalAllData.mockResolvedValue({})

    await expect(getStaticPaths()).resolves.toEqual({
      paths: [],
      fallback: true
    })
  })

  it('returns an empty post list when page data is missing', async () => {
    fetchGlobalAllData.mockResolvedValue({})

    const result = await getStaticProps({
      params: { category: '摄影' },
      locale: 'zh-CN'
    })

    expect(result.props.posts).toEqual([])
    expect(result.props.postCount).toBe(0)
    expect(result.props.category).toBe('摄影')
  })
})
