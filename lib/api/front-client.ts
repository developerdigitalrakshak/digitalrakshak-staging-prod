import { useState, useEffect } from "react"
import { Country, InquiryOption, ApiResponse } from "@/lib/types/front-api"
import {
  FALLBACK_COUNTRIES,
  FALLBACK_INQUIRY_OPTIONS,
} from "@/lib/api/config"

export function getFlagEmoji(iso2: string | null | undefined): string {
  if (!iso2 || iso2.length !== 2) return "🌐"
  return iso2
    .toUpperCase()
    .split("")
    .map((char) => String.fromCodePoint(127397 + char.charCodeAt(0)))
    .join("")
}

/**
 * Hook to fetch active countries and inquiry options through this site's own routes,
 * which add the API token on the server (see lib/api/server.ts).
 */
export function useFrontApiData(platform: "com" | "io" = "com", inquiryType?: string) {
  const [countries, setCountries] = useState<Country[]>([])
  const [inquiryOptions, setInquiryOptions] = useState<InquiryOption[]>([])
  const [isLoadingCountries, setIsLoadingCountries] = useState(true)
  const [isLoadingOptions, setIsLoadingOptions] = useState(true)
  const [defaultCountryId, setDefaultCountryId] = useState<number | undefined>(undefined)

  useEffect(() => {
    let isMounted = true

    async function loadCountries() {
      const url = "/api/countries"
      try {
        const res = await fetch(url, {
          method: "GET",
        })

        const json: ApiResponse<Country[]> = await res.json()

        if (isMounted && res.status === 200 && json.status && Array.isArray(json.data) && json.data.length > 0) {
          setCountries(json.data)
          const defaultC =
            json.data.find((c) => c.is_default === 1) ||
            json.data.find((c) => c.iso_code_2 === "IN") ||
            json.data[0]
          if (defaultC) {
            setDefaultCountryId(defaultC.id)
          }
          return
        }

        // Fallback if token not yet authorized
        if (isMounted) {
          setCountries(FALLBACK_COUNTRIES)
          setDefaultCountryId(2)
        }
      } catch (err) {
        console.warn(`Request to ${url} encountered an issue, using fallback list:`, err)
        if (isMounted) {
          setCountries(FALLBACK_COUNTRIES)
          setDefaultCountryId(2)
        }
      } finally {
        if (isMounted) setIsLoadingCountries(false)
      }
    }

    loadCountries()

    return () => {
      isMounted = false
    }
  }, [])

  useEffect(() => {
    let isMounted = true
    setIsLoadingOptions(true)

    async function loadOptions() {
      const params = new URLSearchParams({ platform })
      if (inquiryType) {
        params.set("type", inquiryType)
      }
      const url = `/api/inquiry-options?${params.toString()}`
      try {
        const res = await fetch(url, {
          method: "GET",
        })

        const json: ApiResponse<InquiryOption[]> = await res.json()

        if (isMounted && res.status === 200 && json.status && Array.isArray(json.data) && json.data.length > 0) {
          setInquiryOptions(json.data)
          return
        }

        // Fallback if token not yet authorized
        if (isMounted) {
          setInquiryOptions(FALLBACK_INQUIRY_OPTIONS)
        }
      } catch (err) {
        console.warn(`Request to ${url} encountered an issue, using fallback list:`, err)
        if (isMounted) {
          setInquiryOptions(FALLBACK_INQUIRY_OPTIONS)
        }
      } finally {
        if (isMounted) setIsLoadingOptions(false)
      }
    }

    loadOptions()

    return () => {
      isMounted = false
    }
  }, [platform, inquiryType])

  return {
    countries,
    inquiryOptions,
    isLoadingCountries,
    isLoadingOptions,
    defaultCountryId,
  }
}

export { submitInquiry } from "@/lib/api/submit-form"
