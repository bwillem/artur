import { AuroraBackground } from "@/components/aurora-background";
import Container from "@/components/container";
import { cloudinaryUrl } from "@/util/cloudinary";
import { getImageByPublicId } from "@/util/fetch";
import Image from "next/image";

const get = getImageByPublicId('not-for-profit')

export default async function GearRental() {
    // const image = await get()
    // const { blurDataURL, public_id, format } = image

    return (
        <Container height='100vh'>
            <AuroraBackground>
                Gear rental
            </AuroraBackground>
        </Container>
    )
}
