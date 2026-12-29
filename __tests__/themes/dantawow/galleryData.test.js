import {
  getGalleryPageId,
  parseGalleryPhotos
} from '@/themes/dantawow/galleryData'

// notion-utils 只提供 ESM，jest 不能直接加载
jest.mock('notion-utils', () => ({
  getTextContent: text => (text || []).map(([value]) => value).join(''),
  idToUuid: id => id
}))

const PAGE = '1804c8e8-8c54-80d7-9638-d1475864523b'
const HEX = PAGE.replace(/-/g, '')

const createRecordMap = (rows, { wrapped = false } = {}) => {
  const wrap = value => (wrapped ? { value: { value } } : { value })
  const block = {
    [PAGE]: wrap({ id: PAGE, type: 'page', content: ['db'] }),
    posts: wrap({
      id: 'posts',
      type: 'collection_view_page',
      collection_id: 'postsCol',
      view_ids: ['postsView']
    }),
    db: wrap({
      id: 'db',
      type: 'collection_view',
      collection_id: 'col',
      view_ids: ['view']
    })
  }
  rows.forEach(([title, url, caption, order, shown], index) => {
    block[`row${index}`] = wrap({
      id: `row${index}`,
      type: 'page',
      properties: {
        title: [[title]],
        u: [[url]],
        c: [[caption]],
        ...(order === null ? {} : { o: [[String(order)]] }),
        s: [[shown]]
      }
    })
  })
  return {
    block,
    collection: {
      postsCol: wrap({ schema: { title: { name: 'title', type: 'title' } } }),
      col: wrap({
        schema: {
          title: { name: 'Name', type: 'title' },
          u: { name: '图片URL', type: 'url' },
          c: { name: '文案', type: 'text' },
          o: { name: '排序', type: 'number' },
          s: { name: '是否上墙', type: 'checkbox' }
        }
      })
    },
    collection_query: {
      col: {
        view: {
          collection_group_results: {
            blockIds: rows.map((_, index) => `row${index}`)
          }
        }
      }
    }
  }
}

describe('getGalleryPageId', () => {
  it.each([
    `https://www.notion.so/${HEX}`,
    `https://www.notion.so/me/照片墙-${HEX}?pvs=4`,
    `https://app.notion.com/p/${HEX}?v=2054c8e88c5480ec91b8c8303b211351`,
    `https://app.notion.com/p/2054c8e88c5480ec91b8c8303b211351?v=1804c8e88c54818ea7b9000c3c71a0cf&p=${HEX}&pm=s`,
    PAGE
  ])('reads the page id from %s', value => {
    expect(getGalleryPageId({ DANTAWOW_GALLERY: value })).toBe(PAGE)
  })

  it.each([undefined, '', '‣', 'https://www.notion.so/'])(
    'returns null for %s',
    value => {
      expect(getGalleryPageId({ DANTAWOW_GALLERY: value })).toBeNull()
    }
  )
})

describe('parseGalleryPhotos', () => {
  const url = name => `https://img.example.com/${name}.webp`

  it.each([false, true])('filters and sorts rows (wrapped: %s)', wrapped => {
    const recordMap = createRecordMap(
      [
        ['无序号', url('z'), '', null, 'Yes'],
        ['二', url('b'), '第二', 20, 'Yes'],
        ['隐藏', url('h'), '', 1, 'No'],
        ['一', url('a'), '第一', 3, 'Yes'],
        ['重复', url('a'), '', 5, 'Yes'],
        ['坏链接', 'javascript:alert(1)', '', 1, 'Yes'],
        ['空', '', '', 1, 'Yes']
      ],
      { wrapped }
    )
    expect(parseGalleryPhotos(recordMap)).toEqual([
      { src: url('a'), alt: '一', caption: '第一' },
      { src: url('b'), alt: '二', caption: '第二' },
      { src: url('z'), alt: '无序号', caption: '无序号' }
    ])
  })

  it('returns an empty list when nothing can be read', () => {
    expect(parseGalleryPhotos(null)).toEqual([])
    expect(parseGalleryPhotos({ block: {} })).toEqual([])
    expect(parseGalleryPhotos(createRecordMap([]))).toEqual([])
  })
})
