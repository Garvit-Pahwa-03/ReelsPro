"use client"
import React from 'react'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'

function Header() {

    const { data: session } = useSession();

    const handleSignOut = async () => {
        try {
            await signOut();
        }
        catch (error) {

        }
    }

    return (
        <div>
            <button onClick={handleSignOut} >Signout</button>
            {session ? (
                <Link href="/login">Login</Link>
            ) : (
                <Link href="/register">Register</Link>
            )}
        </div>
    )
}

export default Header
