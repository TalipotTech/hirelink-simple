/**
 * API Service
 * ===========
 * 
 * This file contains all the functions to communicate with our backend API.
 * We use Axios - a popular HTTP client library.
 * 
 * WHY USE A SEPARATE API FILE?
 * - Centralizes all API calls in one place
 * - Easy to maintain and modify
 * - Reusable across components
 * - Single point for error handling
 */
import axios from 'axios'

/**
 * Create an Axios instance with default configuration
 * 
 * baseURL: All requests will be prefixed with this URL
 * headers: Default headers for all requests
 */
const api = axios.create({
  baseURL: '/api',  // Vite proxy will forward this to localhost:8080
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * Booking API Functions
 * =====================
 * 
 * Each function corresponds to a backend endpoint.
 * They all return Promises that resolve to the response data.
 */
export const bookingApi = {
  
  /**
   * Get all bookings
   * ----------------
   * HTTP: GET /api/bookings
   */
  getAll: async () => {
    const response = await api.get('/bookings')
    return response.data
  },
  
  /**
   * Get a single booking by ID
   * --------------------------
   * HTTP: GET /api/bookings/{id}
   */
  getById: async (id) => {
    const response = await api.get(`/bookings/${id}`)
    return response.data
  },
  
  /**
   * Get bookings by customer ID
   * ---------------------------
   * HTTP: GET /api/bookings/customer/{customerId}
   */
  getByCustomer: async (customerId) => {
    const response = await api.get(`/bookings/customer/${customerId}`)
    return response.data
  },
  
  /**
   * Get bookings by status
   * ----------------------
   * HTTP: GET /api/bookings/status/{status}
   */
  getByStatus: async (status) => {
    const response = await api.get(`/bookings/status/${status}`)
    return response.data
  },
  
  /**
   * Create a new booking
   * --------------------
   * HTTP: POST /api/bookings
   * 
   * @param {Object} bookingData - The booking data to create
   */
  create: async (bookingData) => {
    const response = await api.post('/bookings', bookingData)
    return response.data
  },
  
  /**
   * Update an existing booking
   * --------------------------
   * HTTP: PUT /api/bookings/{id}
   */
  update: async (id, bookingData) => {
    const response = await api.put(`/bookings/${id}`, bookingData)
    return response.data
  },
  
  /**
   * Update booking status
   * ---------------------
   * HTTP: PATCH /api/bookings/{id}/status
   */
  updateStatus: async (id, status) => {
    const response = await api.patch(`/bookings/${id}/status`, { status })
    return response.data
  },
  
  /**
   * Delete a booking
   * ----------------
   * HTTP: DELETE /api/bookings/{id}
   */
  delete: async (id) => {
    const response = await api.delete(`/bookings/${id}`)
    return response.data
  },
  
  /**
   * Search bookings
   * ---------------
   * HTTP: GET /api/bookings/search?keyword={keyword}
   */
  search: async (keyword) => {
    const response = await api.get(`/bookings/search?keyword=${keyword}`)
    return response.data
  },
}

/**
 * Users API (for loading customers and providers)
 */
export const userApi = {
  getAll: async () => {
    const response = await api.get('/users')
    return response.data
  },
}

/**
 * Services API (for loading available services)
 */
export const serviceApi = {
  getAll: async () => {
    const response = await api.get('/services')
    return response.data
  },
}

export default api
