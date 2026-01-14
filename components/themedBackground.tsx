'use client'
import { Box } from '@/components/chakra'
import { BoxProps } from '@chakra-ui/react'

const ThemedBackground = (props: BoxProps) => {
    return <Box background='white' {...props} />
}

export default ThemedBackground
