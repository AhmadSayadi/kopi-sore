"use client"

import { useState, useEffect } from "react"

interface ApiState<T> {
  data: T | null
  loading: boolean
  error: string | null
}

interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

class ApiClient {
  private baseUrl: string
  private token: string | null = null

  constructor(baseUrl = "/api") {
    this.baseUrl = baseUrl
    if (typeof window !== "undefined") {
      this.token = localStorage.getItem("auth_token")
    }
  }

  setToken(token: string) {
    this.token = token
    if (typeof window !== "undefined") {
      localStorage.setItem("auth_token", token)
    }
  }

  clearToken() {
    this.token = null
    if (typeof window !== "undefined") {
      localStorage.removeItem("auth_token")
    }
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`

    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...options.headers,
    }

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Request failed")
      }

      return data
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : "Network error")
    }
  }

  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: "GET" })
  }

  async post<T>(endpoint: string, data: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async put<T>(endpoint: string, data: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: "DELETE" })
  }

  // Auth methods
  async login(username: string, password: string) {
    const response = await this.post<{ user: any; token: string }>("/auth/login", {
      username,
      password,
    })

    if (response.success && response.data?.token) {
      this.setToken(response.data.token)
    }

    return response
  }

  async logout() {
    this.clearToken()
  }
}

export const apiClient = new ApiClient()

export function useApi<T>(endpoint: string, dependencies: any[] = []) {
  const [state, setState] = useState<ApiState<T>>({
    data: null,
    loading: true,
    error: null,
  })

  useEffect(() => {
    let isMounted = true

    const fetchData = async () => {
      try {
        setState((prev) => ({ ...prev, loading: true, error: null }))
        const response = await apiClient.get<T>(endpoint)

        if (isMounted) {
          if (response.success) {
            setState({
              data: response.data || null,
              loading: false,
              error: null,
            })
          } else {
            setState({
              data: null,
              loading: false,
              error: response.error || "Failed to fetch data",
            })
          }
        }
      } catch (error) {
        if (isMounted) {
          setState({
            data: null,
            loading: false,
            error: error instanceof Error ? error.message : "Unknown error",
          })
        }
      }
    }

    fetchData()

    return () => {
      isMounted = false
    }
  }, dependencies)

  const refetch = () => {
    setState((prev) => ({ ...prev, loading: true, error: null }))
    // Re-trigger the effect
  }

  return { ...state, refetch }
}

export function useMutation<T, P = any>() {
  const [state, setState] = useState<ApiState<T>>({
    data: null,
    loading: false,
    error: null,
  })

  const mutate = async (method: "post" | "put" | "delete", endpoint: string, data?: P) => {
    try {
      setState({ data: null, loading: true, error: null })

      let response: ApiResponse<T>

      switch (method) {
        case "post":
          response = await apiClient.post<T>(endpoint, data)
          break
        case "put":
          response = await apiClient.put<T>(endpoint, data)
          break
        case "delete":
          response = await apiClient.delete<T>(endpoint)
          break
      }

      if (response.success) {
        setState({
          data: response.data || null,
          loading: false,
          error: null,
        })
        return response
      } else {
        setState({
          data: null,
          loading: false,
          error: response.error || "Mutation failed",
        })
        throw new Error(response.error || "Mutation failed")
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error"
      setState({
        data: null,
        loading: false,
        error: errorMessage,
      })
      throw error
    }
  }

  return { ...state, mutate }
}
