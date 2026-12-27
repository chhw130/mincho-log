import { Post } from '@/types/post'

/**
 * post목록에서 검색하는 함수
 */
export const searchPost = (keyword: string, postList: Post[]) => {
  return postList.filter(
    (post) =>
      post.title.includes(keyword) || post.description.includes(keyword),
  )
}

/**
 * 게시글 내용 중 해시태그(제목,부제목)을 찾아내는 함수
 * @param content
 * @returns
 */
export interface TocHeading {
  level: number
  text: string
}

export const generateTitle = (content: string): TocHeading[] => {
  const headings: TocHeading[] = []
  let inCodeBlock = false

  content.split('\n').forEach((line) => {
    // 코드 블록 안의 `#` 주석은 제목이 아니므로 건너뛴다
    if (line.trimStart().startsWith('```')) {
      inCodeBlock = !inCodeBlock
      return
    }
    if (inCodeBlock) return

    const match = line.match(/^(#{1,3})\s+(.+)/)
    if (!match) return

    headings.push({ level: match[1].length, text: match[2].trim() })
  })

  return headings
}
