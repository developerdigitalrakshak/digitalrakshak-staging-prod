"use client"

import React, { createContext, useContext, useEffect, useCallback } from "react"
import { usePathname, useRouter } from "next/navigation"

interface RegisterModalContextType {
    isOpen: boolean
    openRegisterModal: () => void
    closeRegisterModal: () => void
    toggleRegisterModal: () => void
}

const RegisterModalContext = createContext<RegisterModalContextType | null>(null)

export function RegisterModalProvider({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const router = useRouter()

    const openRegisterModal = useCallback(() => {
        if (pathname !== "/register") {
            router.push("/register")
        }
    }, [pathname, router])

    const closeRegisterModal = useCallback(() => {
        if (pathname === "/register") {
            router.back()
        }
    }, [pathname, router])

    const toggleRegisterModal = useCallback(() => {
        openRegisterModal()
    }, [openRegisterModal])

    // Global event listeners & link interceptor: always navigate to /register page instead of opening a popup
    useEffect(() => {
        const handleOpen = () => openRegisterModal()

        window.addEventListener("open-register-modal", handleOpen)

        const handleDocumentClick = (e: MouseEvent) => {
            const target = (e.target as HTMLElement | null)?.closest("a, button")
            if (target) {
                const href = target.getAttribute("href")
                if (href === "#register" || href?.includes("register=true")) {
                    e.preventDefault()
                    e.stopPropagation()
                    openRegisterModal()
                }
            }
        }
        document.addEventListener("click", handleDocumentClick, true)

        return () => {
            window.removeEventListener("open-register-modal", handleOpen)
            document.removeEventListener("click", handleDocumentClick, true)
        }
    }, [openRegisterModal])

    // Redirect legacy ?register=true or #register URLs to /register page
    useEffect(() => {
        if (typeof window !== "undefined" && pathname !== "/register") {
            const url = new URL(window.location.href)
            if (url.searchParams.get("register") === "true" || window.location.hash === "#register") {
                router.replace("/register")
            }
        }
    }, [pathname, router])

    return (
        <RegisterModalContext.Provider
            value={{
                isOpen: false,
                openRegisterModal,
                closeRegisterModal,
                toggleRegisterModal,
            }}
        >
            {children}
        </RegisterModalContext.Provider>
    )
}

export function useRegisterModal() {
    const context = useContext(RegisterModalContext)
    if (!context) {
        throw new Error("useRegisterModal must be used within a RegisterModalProvider")
    }
    return context
}

export function openGlobalRegisterModal() {
    if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("open-register-modal"))
    }
}

export function closeGlobalRegisterModal() {
    if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("close-register-modal"))
    }
}
