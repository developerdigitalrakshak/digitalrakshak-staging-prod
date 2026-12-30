import { useState, useEffect } from "react"
import { Country, InquiryOption, InquiryPayload, ApiResponse, InquiryData } from "@/lib/types/front-api"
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

/**
 * Submit an inquiry through /api/inquiries, which forwards it to the front API.
 */
export async function submitInquiry(payload: InquiryPayload): Promise<{
  success: boolean
  status: number
  data?: InquiryData
  message: string
  errors?: Record<string, string[]>
}> {
  const url = "/api/inquiries"

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    })

    let result: any
    try {
      result = await res.json()
    } catch (parseErr) {
      result = {
        status: false,
        message: `Response parse error: ${res.statusText}`,
      }
    }

    if ((res.status === 200 || res.status === 201) && result.status) {
      return {
        success: true,
        status: res.status,
        data: result.data,
        message: result.message || "Inquiry submitted successfully.",
      }
    }

    if (res.status === 422) {
      return {
        success: false,
        status: 422,
        message: result.message || "Validation error",
        errors: result.errors || {},
      }
    }

    if (res.status === 401) {
      return {
        success: false,
        status: 401,
        message: result.message || "We could not send your inquiry right now. Please try again later.",
      }
    }

    return {
      success: false,
      status: res.status,
      message: result.message || `Request failed with status ${res.status}`,
      errors: result.errors,
    }
  } catch {
    return {
      success: false,
      status: 500,
      message: "We could not send your inquiry. Please check your connection and try again.",
    }
  }
}
