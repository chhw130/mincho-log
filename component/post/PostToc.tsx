'use client'

import useToc from '@/hooks/useToc'
import { Box, List, Text } from '@chakra-ui/react'
import { PropsWithChildren } from 'react'
import type { TocHeading } from '@/util/post'

interface PostTocProps {
  titleList: TocHeading[]
}

const PostToc = ({ titleList }: PropsWithChildren<PostTocProps>) => {
  const { activeTitle } = useToc()

  return (
    <Box
      display={['none', 'none', 'block']}
      pos={'sticky'}
      top={'120px'}
      as={'aside'}
      w={'220px'}
      minW={'220px'}
      flexShrink={0}
      alignSelf={'flex-start'}
      padding={'5px'}
      margin={'20px 0px'}
    >
      <List.Root>
        {titleList.map(({ level, text }) => {
          const ref = text
            .toLocaleLowerCase()
            .replace(/[^\w\sㄱ-힣-]/g, ' ')
            .trimStart()
            .replaceAll(' ', '-')

          return (
            <List.Item
              key={`${level}-${text}`}
              listStyle={'none'}
              paddingY={'1px'}
              paddingRight={'1px'}
              paddingLeft={`${(level - 1) * 12}px`}
            >
              <a href={`#${ref}`}>
                <Text
                  fontWeight={level === 1 ? 'bold' : 'medium'}
                  fontSize={level === 1 ? '13px' : '12px'}
                  wordBreak={'keep-all'}
                  overflowWrap={'anywhere'}
                  opacity={
                    ref === activeTitle.replace(/[^\w\sㄱ-힣-]/g, '') ? 1 : 0.5
                  }
                >
                  {text}
                </Text>
              </a>
            </List.Item>
          )
        })}
      </List.Root>
    </Box>
  )
}

export default PostToc
