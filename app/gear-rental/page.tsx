import { AuroraBackground } from "@/components/aurora-background";
import Container from "@/components/container";
// import { cloudinaryUrl } from "@/util/cloudinary";
// import { getImageByPublicId } from "@/util/fetch";
// const get = getImageByPublicId('not-for-profit')

import {
    Heading,
    Text,
    Tabs,
    TabList,
    TabPanels,
    Tab,
    TabPanel,
    Stack,
} from '@/components/chakra'

const StyledTab = props =>
    <Tab
        color='gray.500'
        py='1'
        px='4'
        fontSize='sm'
        fontWeight='normal'
        _selected={{
            color: 'black',
            bg: 'gray.100',
            fontWeight: 'semibold',
        }}
        _hover={{
            color: 'black',
            bg: 'gray.100',
        }}
        {...props} />

const Headline = props => <Heading fontSize='6xl' as='h1' fontWeight='bold' {...props} />

export default async function GearRental() {
    // const image = await get()
    // const { blurDataURL, public_id, format } = image

    return (
        <Container>
            <AuroraBackground>
                <Stack
                    pt='32'
                    alignItems='center'
                >
                    <Stack
                        alignItems='center'
                    >
                        <Headline>
                            Production Rentals
                        </Headline>
                        <Text textAlign='center'>Five-ton truck servicing the Okanagan-Similkameen, Thompson-Nicola, and Kootenay regions.</Text>
                    </Stack>
                </Stack>
                <Stack
                    pt='16'
                >
                    <Tabs variant='soft-rounded'>
                        <TabList>
                            <StyledTab>Lighting</StyledTab>
                            <StyledTab>Modifiers</StyledTab>
                            <StyledTab>Stands</StyledTab>
                            <StyledTab>Grips</StyledTab>
                            <StyledTab>Electrical & locations</StyledTab>
                            <StyledTab>Expendable</StyledTab>
                        </TabList>
                        <TabPanels
                            mt='4'
                            border='1px solid'
                            borderColor='gray.100'
                            borderRadius='lg'
                        >
                            <TabPanel>L</TabPanel>
                            <TabPanel>M</TabPanel>
                            <TabPanel>S</TabPanel>
                            <TabPanel>G</TabPanel>
                            <TabPanel>E</TabPanel>
                            <TabPanel>E</TabPanel>
                        </TabPanels>
                    </Tabs>
                </Stack>
            </AuroraBackground>
        </Container>
    )
}
