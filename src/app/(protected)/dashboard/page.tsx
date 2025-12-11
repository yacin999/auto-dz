import { SignOutButton } from '@clerk/nextjs'
import React from 'react'

type Props = {}

const Page = async (props: Props) => {



    return (
        <>
            <div>dashboard</div>
            <SignOutButton />
        </>
    )
}

export default Page